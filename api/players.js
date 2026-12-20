// Counts how many different players have opened the game.
// A player is a random browser id. For new browsers, count each onboarding milestone once.
// Nicknames (every player's, since 2026-12-20) are visible only on the key-protected stats page.
const nameKey = 'players:nicknames';
const steps = ['opened', 'tutorialStarted', 'tutorialRingReached', 'tutorialRingMade', 'tutorialGuardBroken', 'tutorialFinished', 'tutorialSkipped', 'firstRunStarted', 'firstRunFinished', 'firstRunWon'];
const stepKey = step => 'players:onboarding:' + step;
//
// Storage is a Redis database from the Vercel Marketplace (Upstash, free tier). Connecting one to the
// project sets KV_REST_API_URL and KV_REST_API_TOKEN (or the UPSTASH_REDIS_REST_* pair), which is all this needs.
//
// To see the count, open /api/players?key=<STATS_KEY> on the live site, where STATS_KEY is an
// environment variable you pick in Vercel. Without STATS_KEY set, the count stays private (403).
const hits = new Map(), WINDOW = 10 * 60 * 1000, PER_IP = 6;
// Allow the same six browsers per address to report progress without each step
// consuming a new player's slot. Bound retries per browser within the same window.
function limited(ip, id) {
  const now = Date.now();
  let bucket = hits.get(ip);
  if (!bucket || bucket.until <= now) {
    for (const [key, item] of hits) if (item.until <= now) hits.delete(key);
    bucket = { until: now + WINDOW, counts: new Map() };
    hits.set(ip, bucket);
  }
  const count = bucket.counts.get(id) || 0;
  if ((!count && bucket.counts.size >= PER_IP) || count >= steps.length + 2) return true;
  bucket.counts.set(id, count + 1);
  return false;
}
const sameSite = req => { try { return new URL(req.headers.origin).host === req.headers.host; } catch (e) { return false; } };
const day = d => d.toISOString().slice(0, 10);

async function redis(cmds) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const r = await fetch(url.replace(/\/$/, '') + '/pipeline', {
    method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds),
  }).catch(() => null);
  if (!r || !r.ok) return null;
  const rows = await r.json().catch(() => null);
  if (!Array.isArray(rows) || rows.length !== cmds.length || rows.some(x => x.error)) return null;
  return rows.map(x => x.result);
}

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    const key = process.env.STATS_KEY;
    if (!key || req.query.key !== key) return res.status(403).json({ error: 'Not for you' });
    const days = [...Array(14)].map((_, i) => day(new Date(Date.now() - i * 864e5)));
    const out = await redis([['SCARD', 'players'], ...days.map(d => ['GET', 'players:new:' + d]), ...steps.map(k => ['SCARD', stepKey(k)]), ['HVALS', nameKey]]);
    if (!out) return res.status(503).json({ error: 'Player count is not set up yet' });
    res.setHeader('Cache-Control', 'no-store');
    const onboarding = Object.fromEntries(steps.map((k, i) => [k, Number(out[days.length + 1 + i]) || 0]));
    const percent = (n, total) => total ? Math.round(1000 * n / total) / 10 : null;
    onboarding.tutorialCompletionPct = percent(onboarding.tutorialFinished, onboarding.tutorialStarted);
    onboarding.firstRunCompletionPct = percent(onboarding.firstRunFinished, onboarding.firstRunStarted);
    onboarding.openToFirstFinishPct = percent(onboarding.firstRunFinished, onboarding.opened);
    const names = (out.at(-1) || []).sort((a, b) => a.localeCompare(b));
    return res.status(200).json({ onboarding, names, players: out[0] || 0, newByDay: Object.fromEntries(days.map((d, i) => [d, Number(out[i + 1]) || 0])) });
  }
  if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'GET or POST only' }); }
  if (!sameSite(req)) return res.status(403).json({ error: 'Not from the game' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  const id = b && typeof b.id === 'string' ? b.id : '';
  if (!/^[a-z0-9]{16,40}$/.test(id)) return res.status(400).json({ error: 'Bad id' });
  if (limited(ip, id)) return res.status(429).json({ error: 'Slow down a little' });
  const events = Array.isArray(b.milestones) ? steps.filter(k => b.milestones.includes(k)) : [];
  const has = k => events.includes(k);
  if ((has('tutorialRingReached') && !has('tutorialStarted')) || (has('tutorialRingMade') && !has('tutorialRingReached')) ||
      (has('tutorialGuardBroken') && !has('tutorialRingMade')) || (has('tutorialFinished') && !has('tutorialGuardBroken')) ||
      (events.length && !has('opened')) || ((has('tutorialFinished') || has('tutorialSkipped')) && !has('tutorialStarted')) ||
      (has('tutorialFinished') && has('tutorialSkipped')) || (has('firstRunFinished') && !has('firstRunStarted')) ||
      (has('firstRunWon') && !has('firstRunFinished'))) return res.status(400).json({ error: 'Bad milestones' });
  const commands = [['SADD', 'players', id], ...events.map(k => ['SADD', stepKey(k), id])];
  if (b.nickname !== undefined) {
    const name = b.nickname;
    if (name === '') commands.push(['HDEL', nameKey, id]);
    else if (typeof name === 'string' && name === name.trim() && name.length >= 2 && name.length <= 16 && /^[\p{L}\p{N} _.'-]+$/u.test(name)) commands.push(['HSET', nameKey, id, name]);
    else return res.status(400).json({ error: 'Bad nickname' });
  }
  const added = await redis(commands);
  if (!added) return res.status(503).json({ error: 'Player count is not set up yet' });
  if (added[0] === 1) await redis([['INCR', 'players:new:' + day(new Date())], ['EXPIRE', 'players:new:' + day(new Date()), 400 * 86400]]);
  return res.status(200).json({ ok: true });
};

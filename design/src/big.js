// ---------- big stations and scenery for the walkable Hollow ----------
const blob = (g, pts, r0, r1, ch) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; for (let t = 0; t <= 1; t += .02) { const k = (i + t) / (pts.length - 1), r = r0 + (r1 - r0) * k; ell(g, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, r, r, ch); } } };
const bez = (p0, p1, p2, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; });
const sprinkle = (g, ch, onto, n, seed) => { reseed(seed); let k = 0; for (let i = 0; i < n * 40 && k < n; i++) { const x = (rnd() * g[0].length) | 0, y = (rnd() * g.length) | 0; if (g[y][x] === onto) { g[y][x] = ch; k++; } } };

// the Lantern Gate: a tall stone lantern with a living flame. Step into its light to fly out.
function bigGate(f) {
  const g = pg(52, 82);
  for (let y = 0; y <= 13; y++) { const h = 3 + y * 1.55 + (y > 9 ? (y - 9) * 1.3 : 0); rect(g, Math.round(26 - h), y + 3, Math.round(25 + h), y + 3, 'R'); }
  for (let y = 5; y <= 16; y += 3) for (let x = 0; x < 52; x++) if (g[y][x] === 'R' && x % 2) g[y][x] = 'r';
  rect(g, 24, 0, 27, 3, 'S'); ell(g, 26, 1.5, 2.6, 2, 'S');
  rect(g, 6, 17, 45, 18, 'D');
  rect(g, 10, 19, 41, 44, 'S'); rect(g, 13, 22, 38, 41, 'g'); // the fire chamber
  rect(g, 25, 22, 26, 41, 'S'); rect(g, 13, 31, 38, 31, 'S'); for (const x of [13, 38]) rect(g, x, 22, x, 41, 's');
  const fl = [[[19, 39], [17, 33], [20, 27], [22, 33], [24, 25], [23, 39]], [[18, 39], [19, 31], [21, 26], [23, 31], [24, 27], [24, 39]], [[18, 39], [17, 34], [21, 28], [21, 33], [24, 28], [23, 39]]][f];
  polyFill(g, fl, 'F'); polyFill(g, fl.map(([x, y]) => [x, y + 3]).map(([x, y], i) => [x + (i < 3 ? 1 : -1), y]), 'W');
  polyFill(g, fl.map(([x, y]) => [52 - x - 1, y]), 'F'); polyFill(g, fl.map(([x, y]) => [52 - x - 1, y + 3]).map(([x, y], i) => [x + (i < 3 ? -1 : 1), y]), 'W');
  rect(g, 7, 45, 44, 47, 'R'); for (let x = 8; x < 44; x += 3) put(g, x, 47, 'r');
  rect(g, 19, 48, 32, 69, 'S'); for (const y of [53, 54, 62]) rect(g, 19, y, 32, y, 's'); rect(g, 23, 56, 28, 59, 'd'); put(g, 25, 57, 'g'); put(g, 26, 57, 'g'); put(g, 25, 58, 'g'); put(g, 26, 58, 'g');
  rect(g, 13, 70, 38, 73, 'S'); rect(g, 6, 74, 45, 81, 'B'); rect(g, 6, 74, 45, 74, 's');
  for (const [x0, y0, x1, y1] of [[22, 20, 20, 25], [36, 62, 34, 68], [10, 78, 14, 80]]) line(g, x0, y0, x1, y1, 'd');
  sprinkle(g, 'm', 'R', 26, 3); sprinkle(g, 'M', 'B', 14, 4); sprinkle(g, 'm', 'S', 8, 5);
  return g;
}
const BIG_GATE = [0, 1, 2].map(f => bake({ R: P.mossStone, r: '#1e2c26', S: P.stone, s: '#262a32', D: '#0e1014', B: P.mossStone, d: '#121418', g: '#ffb83a', F: '#ffe066', W: '#fff8d0', m: '#4a7a46', M: '#2e5a32' }, bigGate(f)));

// the Elder Root: a great root arch hung with amber pods. Old Glim tends it. This is the skill tree.
function elderRoot(f) {
  const g = pg(104, 90);
  ell(g, 52, 56, 22, 30, 'h');
  for (const pts of [bez([20, 89], [6, 30], [52, 12]), bez([84, 89], [100, 30], [52, 12])]) blob(g, pts, 10, 6, 'B');
  for (const [a, b, c] of [[[20, 86], [2, 88], [0, 80]], [[24, 88], [34, 82], [40, 89]], [[84, 86], [100, 88], [103, 80]], [[80, 88], [70, 82], [64, 89]], [[16, 70], [4, 66], [2, 58]], [[88, 68], [100, 62], [102, 54]]]) blob(g, bez(a, b, c, 8), 3.4, 1.6, 'B');
  for (const side of [-1, 1]) { const pts = bez([52 + side * 32, 88], [52 + side * 48, 32], [52, 18]); for (const [x, y] of pts) { put(g, Math.round(x + side * 3), Math.round(y), 'd'); put(g, Math.round(x - side * 4), Math.round(y + 2), 'd'); } }
  for (const [x, y, r] of [[52, 32, 1], [43, 44, 2], [60, 40, 1.5], [37, 58, 1], [66, 56, 2], [50, 62, 1], [57, 72, 1.5], [44, 74, 1]]) { ell(g, x, y, r + .4, r + .4, 'y'); }
  for (const [x, y] of [[36, 24], [68, 24], [26, 36], [79, 38], [52, 19], [45, 20]]) { line(g, x, y, x, y + 5, 'k'); ell(g, x + .5, y + 9, 3.2, 4.2, 'A'); put(g, x - 1, y + 7, f ? 'G' : 'w'); }
  sprinkle(g, 'm', 'B', 70, 11); sprinkle(g, 'n', 'B', 30, 12);
  for (const [x, y] of [[30, 13], [33, 12], [72, 14], [60, 10]]) { ell(g, x, y, 2.4, 1.6, 'c'); put(g, x, y + 2, 'C'); }
  return g;
}
const ELDER = [0, 1].map(f => bake({ B: P.bark, d: '#0c0706', h: '#07090a', y: '#c88a2a', k: '#2a1a10', A: P.amber, w: '#fff6d8', G: '#ffffff', m: '#3a6a3a', n: '#264a2a', c: '#7fd6c2', C: '#d8d0bc' }, elderRoot(f)));

// the Roost: three big mushrooms, one per bug
// the Roost: one domed mushroom per bug, low enough that its bug can perch on top of the cap
function bigShroom(cap, spot) {
  const g = pg(38, 34);
  ell(g, 19, 13, 18, 12, 'C', (x, y) => y <= 14); // a dome, not a box
  ell(g, 19, 14, 17.4, 3, 'C');
  ell(g, 19, 15.4, 15, 2.4, 'G'); for (let x = 6; x < 33; x += 3) line(g, x, 15, 19 + (x - 19) * .7, 17, 'g'); // the gills underneath
  ell(g, 19, 24, 5.4, 9, 'T', (x, y) => y >= 16); ell(g, 19, 31, 7, 2.4, 'T'); for (const [x, y] of [[17, 20], [21, 25], [18, 29]]) put(g, x, y, 't');
  ell(g, 19, 32.6, 12, 1.8, 'm');
  for (const [x, y, r] of [[9, 9, 2.2], [19, 4.4, 2.8], [29, 9, 2.2], [14, 12.6, 1.4], [25, 12.4, 1.6]]) ell(g, x, y, r, r * .85, 'w');
  return bake({ C: cap, G: '#1a1208', g: '#3a2418', T: P.cream, t: '#8a7050', m: P.leaf, w: spot }, g);
}
// gold for the Firefly, sky blue for the Moth, pink for the Beetle (the colours of the bugs themselves)
const BIG_SHROOMS = [bigShroom(P.brass, '#fff3c8'), bigShroom(P.blue, '#e8f4ff'), bigShroom(P.pink, '#ffe8f6')];

// the Moonstone: today's run, the same for everyone
function moonstone(f) {
  const g = pg(36, 62);
  polyFill(g, [[8, 61], [6, 18], [11, 4], [19, 0], [27, 5], [30, 20], [29, 61]], 'S');
  ell(g, 18, 19, 8, 8, 'o'); ell(g, 18, 19, 6.4, 6.4, 'M'); ell(g, 21, 17, 5.6, 5.6, 'S'); ell(g, 18, 19, 8, 8, 'o', (x, y) => g[y][x] === 'o');
  for (let y = 31; y <= 52; y += 4) { put(g, 17, y, f ? 'M' : 'r'); put(g, 19, y + 2, f ? 'r' : 'M'); }
  for (const [x0, y0, x1, y1] of [[10, 10, 12, 16], [26, 40, 24, 48]]) line(g, x0, y0, x1, y1, 'd');
  rect(g, 2, 57, 33, 61, 'B'); ell(g, 4, 58, 3.4, 2.6, 'B'); ell(g, 32, 58, 3.4, 2.6, 'B');
  for (const x of [3, 33]) { rect(g, x, 53, x + 1, 56, 'c'); put(g, x, 52, f ? 'F' : 'f'); put(g, x + 1, 51, 'f'); }
  sprinkle(g, 'm', 'S', 22, 21); sprinkle(g, 'm', 'B', 10, 22);
  return g;
}
const MOONSTONE = [0, 1].map(f => bake({ S: P.mossStone, B: P.stone, o: '#2a4a40', M: f ? '#c8fff2' : '#7fd6c2', r: '#3a6a5a', d: '#121a16', c: '#e8e0c8', f: '#ffd86a', F: '#fff3a0', m: '#4a7a46' }, moonstone(f)));

// the Records board: Wick's board, pinned with your real nights. d (from the game, all optional): times and wins of the
// last eight runs, oldest first; best, your longest night in seconds; dawns; badges, the share of badges earned; runs.
// Left sheet: a bar per night, gold if it saw the dawn, the newest marked with a red tick, mint dashes at six minutes
// (the third boss). Right sheet: the longest night in digits and a sun per dawn (up to five). Below it a disc per eighth
// of the badges, and a tally card of every run hanging underneath (five to a gate, thirty at most).
const DIGITS = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001011001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111' };
function records(d = {}) {
  const g = pg(64, 50), times = (d.times || []).slice(-8), wins = (d.wins || []).slice(-8);
  rect(g, 7, 13, 10, 49, 'P'); rect(g, 53, 13, 56, 49, 'P'); // posts
  polyFill(g, [[0, 9], [32, 0], [63, 9], [60, 12], [32, 4], [3, 12]], 'R'); sprinkle(g, 'm', 'R', 12, 31); // mossy roof
  rect(g, 3, 12, 60, 41, 'W'); for (const y of [22, 30]) rect(g, 4, y, 59, y, 'd'); // backboard planks
  // the chart
  rect(g, 6, 14, 34, 39, 'p'); rect(g, 35, 15, 35, 40, 'd'); rect(g, 7, 40, 35, 40, 'd'); rect(g, 19, 13, 20, 14, 'n'); put(g, 19, 13, 'o');
  rect(g, 9, 17, 9, 36, 'k'); rect(g, 9, 36, 32, 36, 'k'); put(g, 8, 18, 'k'); put(g, 8, 27, 'k');
  const top = Math.max(420, ...times), hOf = t => Math.max(1, Math.round(t / top * 18));
  const dawnY = 35 - hOf(360) + 1; for (let x = 10; x <= 32; x += 2) put(g, x, dawnY, 'g');
  times.forEach((t, i) => {
    const x = 11 + i * 3, h = hOf(t), y0 = 35 - h + 1, last = i === times.length - 1;
    rect(g, x, y0, x + 1, 35, wins[i] ? 'Y' : last ? 'k' : 'b'); if (wins[i]) { put(g, x, y0, 'y'); put(g, x + 1, y0, 'y'); }
    if (last) put(g, x, Math.max(15, y0 - 2), 'n'), put(g, x + 1, Math.max(15, y0 - 2), 'n');
  });
  // the longest night, and a sun for each dawn
  rect(g, 38, 14, 58, 27, 'p'); rect(g, 59, 15, 59, 28, 'd'); rect(g, 39, 28, 59, 28, 'd'); rect(g, 47, 13, 48, 14, 'n'); put(g, 47, 13, 'o');
  const b = Math.round(d.best || 0), str = Math.floor(b / 60) + ':' + String(b % 60).padStart(2, '0'), w = [...str].reduce((a, c) => a + (c === ':' ? 2 : 4), -1);
  let x = Math.round(48.5 - w / 2);
  for (const c of str) { if (c === ':') { put(g, x, 18, 'k'); put(g, x, 20, 'k'); x += 2; continue; } const m = DIGITS[c]; for (let k = 0; k < 15; k++) if (m[k] === '1') put(g, x + k % 3, 17 + Math.floor(k / 3), 'k'); x += 4; }
  for (let i = 0; i < 5; i++) { const sx = 41 + i * 4, lit = i < (d.dawns || 0); put(g, sx + 1, 24, lit ? 'Y' : 'l'); if (lit) { put(g, sx, 24, 'y'); put(g, sx + 2, 24, 'y'); put(g, sx + 1, 23, 'y'); put(g, sx + 1, 25, 'y'); } }
  // badges: one disc per eighth earned
  const lit = Math.round((d.badges || 0) * 8);
  for (let i = 0; i < 8; i++) { const cx = 41.5 + (i % 4) * 5, cy = 33.5 + Math.floor(i / 4) * 4; ell(g, cx, cy, 1.7, 1.7, i < lit ? 'Y' : 'e'); if (i < lit) put(g, Math.floor(cx) - 1, Math.floor(cy) - 1, 'y'); }
  // the tally card
  rect(g, 18, 42, 18, 43, 'k'); rect(g, 45, 42, 45, 43, 'k'); rect(g, 14, 44, 49, 48, 'p'); rect(g, 15, 49, 50, 49, 'd');
  const n = Math.min(30, d.runs || 0);
  for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), k = i % 5, x0 = 16 + grp * 6; if (k < 4) rect(g, x0 + k, 45, x0 + k, 47, 'k'); else line(g, x0 - 1, 47, x0 + 4, 45, 'k'); }
  line(g, 60, 25, 62, 35, 'k'); put(g, 62, 36, 'o'); rect(g, 62, 37, 62, 41, 'Y'); put(g, 62, 42, 'p'); put(g, 62, 43, 'k'); // Wick's pencil, on a string
  return g;
}
const REC_PAL = { P: P.wood, R: P.mossStone, W: P.bark, d: '#120b09', p: '#e8e0c8', l: '#a89a84', k: '#4a3022', n: '#e8604c', o: '#ffb0a0', y: '#fff3a0', Y: '#f2c14e', g: '#5fb8a4', e: '#2e2018', b: '#8a7058', m: '#4a7a46' };
const recordsArt = d => bake(REC_PAL, records(d));
const RECORDS = recordsArt();

// the bestiary: a fat old book open on a wooden lectern beside Glim, with a stub of candle whose flame flickers (two frames)
function lectern(f) {
  const g = pg(26, 30);
  rect(g, 11, 14, 13, 26, 'W'); rect(g, 7, 26, 17, 28, 'W'); rect(g, 5, 28, 19, 29, 'W'); rect(g, 8, 27, 16, 27, 'd'); // post and foot
  polyFill(g, [[1, 10], [24, 10], [25, 15], [0, 15]], 'W'); rect(g, 1, 15, 24, 15, 'd'); // the slanted desk
  rect(g, 1, 8, 23, 12, 'C'); // the leather cover, a little wider than the pages
  polyFill(g, [[2, 4], [11, 5.5], [11, 11], [2, 11]], 'p'); polyFill(g, [[13, 5.5], [22, 4], [22, 11], [13, 11]], 'p'); rect(g, 12, 5, 12, 11, 'd'); // pages and spine
  for (const y of [7, 9]) { rect(g, 3, y, 9, y, 'l'); rect(g, 15, y, 21, y, 'l'); } rect(g, 4, 6, 6, 6, 'n'); rect(g, 16, 6, 19, 6, 'l'); // ink: lines and a red heading
  rect(g, 12, 12, 12, 16, 'n'); put(g, 11, 16, 'n'); // ribbon
  if (f) put(g, 22, 4, '.'), put(g, 21, 3, 'p'); // the top corner of the page lifts
  rect(g, 22, 0, 23, 0, '.'); rect(g, 21, 1, 23, 2, '.'); // keep room for the candle
  rect(g, 22, 5, 24, 9, 'c'); rect(g, 22, 5, 24, 5, 'w'); // candle stub on the desk corner
  if (f) { put(g, 23, 4, 'Y'); put(g, 23, 3, 'y'); put(g, 23, 2, 'Y'); } else { put(g, 23, 4, 'Y'); put(g, 22, 3, 'y'); put(g, 23, 3, 'Y'); }
  return g;
}
const LECTERN = [0, 1].map(f => bake({ W: P.wood, C: P.cloth, d: '#1a0e08', p: '#ecd6a8', l: '#8a7050', n: '#c8283c', c: '#e8e0c8', w: '#fff4d8', y: '#fff3a0', Y: '#f2c14e' }, lectern(f)));

// the Glowworks: the old workbench where every light you fly with gets tinkered on. A pegboard behind it holds a
// moonlance, an acorn, a spark and a pinecone, a lantern hangs off the beam, and three jars of light on the bench
// glow in turn (three frames).
function glowworks(f) {
  const g = pg(54, 50);
  rect(g, 4, 6, 6, 49, 'W'); rect(g, 47, 6, 49, 49, 'W'); rect(g, 1, 3, 52, 6, 'W'); rect(g, 1, 7, 52, 7, 'd'); // posts and the beam
  rect(g, 7, 8, 46, 30, 'B'); for (let y = 10; y < 30; y += 4) for (let x = 9; x < 46; x += 4) put(g, x, y, 'h'); // the pegboard
  // hung on pegs: a crescent moonlance, an acorn on a string, a spark and a pinecone
  ell(g, 13, 17, 4.2, 5.6, 'm'); ell(g, 15.4, 16, 3.6, 5, 'B'); put(g, 13, 10, 'i'); put(g, 13, 11, 'i');
  line(g, 22, 10, 22, 13, 'l'); rect(g, 19, 14, 25, 15, 'k'); put(g, 22, 13, 'k'); ell(g, 22, 19, 3, 3.4, 'a'); put(g, 21, 18, 'w');
  polyFill(g, [[31, 11], [34, 16], [31, 23], [28, 16]], 'y'); rect(g, 31, 14, 31, 18, 'w'); put(g, 31, 10, 'i');
  ell(g, 40, 18, 3.4, 5, 'c'); for (const [x, y] of [[39, 15], [41, 17], [39, 19], [41, 21], [40, 13]]) put(g, x, y, 'k'); put(g, 40, 11, 'l'); put(g, 40, 12, 'l');
  // the lantern off the right end of the beam
  line(g, 51, 8, 51, 10, 'i'); rect(g, 49, 11, 53, 11, 'L'); rect(g, 49, 12, 53, 16, f === 1 ? 'y' : 'Y'); rect(g, 50, 13, 52, 15, 'w'); rect(g, 49, 17, 53, 17, 'L');
  // the bench: top, legs, a stretcher, and a hammer lying on it
  rect(g, 0, 33, 53, 36, 'W'); rect(g, 0, 37, 53, 37, 'd'); rect(g, 3, 38, 6, 49, 'W'); rect(g, 47, 38, 50, 49, 'W'); rect(g, 7, 44, 46, 45, 'W'); rect(g, 7, 46, 46, 46, 'd');
  rect(g, 30, 31, 41, 32, 'l'); rect(g, 41, 29, 44, 32, 'S');
  // three jars of light, each brighter on its own frame
  for (const [i, x] of [[0, 8], [1, 19]]) {
    const on = f === i, ins = i ? (on ? 'g' : 'q') : (on ? 'y' : 'o');
    rect(g, x, 23, x + 7, 32, 'v'); rect(g, x + 1, 24, x + 6, 31, ins); rect(g, x + 1, 22, x + 6, 22, 'L'); rect(g, x + 2, 21, x + 5, 21, 'L');
    put(g, x + 2, 25, 'w'); if (on) { put(g, x + 4, 27, 'w'); put(g, x + 3, 29, 'w'); }
  }
  { const on = f === 2; rect(g, 47, 27, 52, 32, 'v'); rect(g, 48, 28, 51, 31, on ? 'r' : 'e'); rect(g, 48, 26, 51, 26, 'L'); put(g, 49, 29, 'w'); if (on) put(g, 50, 30, 'w'); }
  return g;
}
const GLOWWORKS = [0, 1, 2].map(f => bake({ W: P.wood, B: P.bark, d: '#1a0e08', h: '#0a0605', i: '#7e848c', S: P.stone, L: P.brass, l: '#6a4026', m: '#cfe4ff', a: '#e8b06a', k: '#6a3a18', c: '#b86a34',
  y: '#fff3a0', Y: '#f2c14e', w: '#ffffff', o: '#8a6420', g: '#9ff0e0', q: '#2e6a5e', r: '#ff9ec8', e: '#6a2e4a', v: '#bfe2f4' }, glowworks(f)));

// a short jetty out over the pond, with Pell's spare rod leaning on a post
function jetty() {
  const g = pg(34, 46);
  rect(g, 6, 6, 27, 41, 'W'); for (let y = 9; y < 41; y += 4) rect(g, 6, y, 27, y, 'd'); for (const x of [12, 21]) rect(g, x, 6, x, 41, 'd');
  for (const x of [5, 27]) rect(g, x, 3, x + 2, 45, 'P');
  line(g, 30, 30, 33, 0, 'r'); line(g, 31, 30, 33, 2, 'r'); put(g, 32, 1, 'k'); line(g, 33, 1, 33, 14, 'f');
  rect(g, 8, 36, 11, 39, 'B'); rect(g, 8, 35, 11, 35, 'b'); // a bait tin
  return g;
}
const JETTY = bake({ W: P.wood, d: '#2a160c', P: P.bark, r: '#8f5c36', k: '#1a1208', f: '#cfe8ff', B: P.stone, b: '#7e848c' }, jetty());
// locked: the same jetty before anyone fixed it. One post has snapped, most of the deck has fallen in, and a loose plank
// floats off the end. Water shows through the gaps, so it reads as broken rather than half drawn.
function jettyBroken() {
  const g = pg(34, 46);
  rect(g, 5, 13, 7, 45, 'P'); rect(g, 5, 12, 7, 12, 'p'); // the left post, snapped short with a pale break
  rect(g, 27, 3, 29, 45, 'P');
  for (const y of [34, 38]) { rect(g, 6, y, 27, y + 2, 'W'); rect(g, 6, y + 3, 27, y + 3, 'd'); } // two planks still nailed on by the shore
  rect(g, 6, 42, 27, 43, 'W'); for (const x of [12, 21]) rect(g, x, 34, x, 43, 'd');
  rect(g, 6, 27, 17, 29, 'W'); rect(g, 6, 30, 17, 30, 'd'); put(g, 17, 27, '.'); // half a plank, broken off ragged
  rect(g, 19, 21, 27, 22, 'W'); rect(g, 19, 23, 27, 23, 'd'); // a stub hanging on the far post
  for (let k = 0; k < 3; k++) line(g, 9, 9 + k, 19, 13 + k, k < 2 ? 'W' : 'd'); // the loose plank, drifting crooked
  for (const [x, y] of [[8, 19], [22, 31], [12, 24]]) rect(g, x, y, x + 2, y, 'f'); // ripples in the gaps
  return g;
}
const JETTY_BROKEN = bake({ W: P.wood, d: '#2a160c', P: P.bark, p: '#c8a070', f: '#2e5a7a' }, jettyBroken());
// locked: the Market, a mushroom stall boarded up
function market() {
  const g = pg(70, 62);
  ell(g, 35, 14, 34.5, 14, 'C'); rect(g, 1, 14, 68, 19, 'C'); ell(g, 35, 19, 33, 3, 'G');
  for (const [x, y, r] of [[14, 8, 3], [30, 5, 3.4], [48, 7, 3], [60, 13, 2], [22, 15, 2], [40, 15, 2.2]]) ell(g, x, y, r, r, 'w');
  rect(g, 8, 22, 11, 59, 'P'); rect(g, 58, 22, 61, 59, 'P');
  rect(g, 6, 40, 63, 59, 'W'); for (const y of [45, 50, 55]) rect(g, 7, y, 62, y, 'd');
  rect(g, 12, 22, 57, 39, 'h');
  for (const [y0, y1] of [[24, 36], [36, 25]]) { line(g, 12, y0, 57, y1, 'b'); line(g, 12, y0 + 1, 57, y1 + 1, 'b'); line(g, 12, y0 + 2, 57, y1 + 2, 'b'); }
  for (const [x, y] of [[13, 25], [56, 36], [13, 37], [56, 26]]) put(g, x, y, 'i');
  rect(g, 31, 43, 38, 51, 'L'); rect(g, 32, 39, 37, 42, 'l'); rect(g, 33, 40, 36, 42, '.'); rect(g, 34, 46, 35, 48, 'k');
  for (let i = 0; i < 5; i++) line(g, 12, 22, 12 + i * 3, 30 - i, 'c');
  return g;
}
const MARKET = bake({ C: ['#3a1c10', '#6a3418', '#9a5228', '#c07a40', '#e8a868'], G: '#1a0e08', w: '#e8d8c0', P: P.wood, W: P.wood, d: '#2a160c', h: '#06090a', b: '#6a4026', i: '#7e848c', L: P.brass, l: '#a8701c', k: '#1a1208', c: 'rgba(230,240,240,.5)' }, market());
// open: Shellby's Market, boards down, lamp lit, jars of trail colours on the shelf and hats on the counter
function marketOpen(f) {
  const g = pg(70, 62);
  ell(g, 35, 14, 34.5, 14, 'C'); rect(g, 1, 14, 68, 19, 'C'); ell(g, 35, 19, 33, 3, 'G');
  for (const [x, y, r] of [[14, 8, 3], [30, 5, 3.4], [48, 7, 3], [60, 13, 2], [22, 15, 2], [40, 15, 2.2]]) ell(g, x, y, r, r, 'w');
  for (let x = 3; x < 68; x += 8) ell(g, x + 2, 20.5, 3.4, 1.8, 'C'); // a scalloped edge on the awning
  rect(g, 8, 22, 11, 59, 'P'); rect(g, 58, 22, 61, 59, 'P');
  rect(g, 12, 23, 57, 39, 'q'); rect(g, 12, 23, 57, 24, 'h');
  rect(g, 13, 31, 56, 32, 'P'); // the shelf
  for (const [x, c] of [[15, 'a'], [21, 'b'], [27, 'c'], [41, 'v'], [47, 'e'], [53, 'b']]) { rect(g, x, 26, x + 3, 30, c); rect(g, x, 25, x + 3, 25, 'l'); put(g, x + 1, 27, 'x'); }
  line(g, 35, 23, 35, 24, 'k'); rect(g, 32, 25, 38, 25, 'L'); rect(g, 32, 26, 38, 30, f ? 'y' : 'Y'); rect(g, 35, 26, 35, 30, 'L'); rect(g, 32, 31, 38, 31, 'L');
  rect(g, 6, 40, 63, 59, 'W'); for (const y of [46, 51, 56]) rect(g, 7, y, 62, y, 'd'); rect(g, 6, 40, 63, 41, 'T');
  // on the counter: an acorn cap, a toadstool cap and a little gold crown
  rect(g, 15, 37, 19, 39, 'n'); rect(g, 14, 38, 20, 39, 'N'); put(g, 17, 36, 'N');
  rect(g, 27, 36, 32, 37, 'r'); rect(g, 26, 38, 33, 39, 'r'); put(g, 28, 37, 'x'); put(g, 31, 38, 'x');
  rect(g, 47, 37, 52, 39, 'Y'); put(g, 47, 36, 'y'); put(g, 49, 36, 'y'); put(g, 51, 36, 'y'); put(g, 49, 38, 'r');
  // a little hanging sign on the right post
  line(g, 62, 26, 62, 28, 'k'); line(g, 66, 26, 66, 28, 'k'); rect(g, 61, 29, 67, 35, 'W'); rect(g, 63, 31, 65, 33, 'y');
  return g;
}
const MARKET_OPEN = [0, 1].map(f => bake({ C: ['#3a1c10', '#6a3418', '#9a5228', '#c07a40', '#e8a868'], G: '#1a0e08', w: '#e8d8c0', P: P.wood, W: P.wood, T: '#b88452', d: '#2a160c', q: '#2a1810', h: '#1a0e08', k: '#1a1208',
  L: P.brass, l: '#a8701c', y: '#fff3a0', Y: '#ffd86a', a: '#ffd84a', b: '#ff8ab4', c: '#7fd6c2', v: '#a888ff', e: '#ff8a3a', x: '#fff6e8', n: '#a8703a', N: '#6a4420', r: '#e8604c' }, marketOpen(f)));

// scenery
function bigTree(seed) {
  reseed(seed); const g = pg(48, 72);
  rect(g, 16, 20, 31, 64, 'B'); for (const [a, b, c] of [[[18, 62], [6, 66], [1, 71]], [[29, 62], [40, 66], [46, 71]], [[22, 64], [20, 69], [16, 71]], [[26, 64], [30, 69], [33, 71]]]) blob(g, bez(a, b, c, 8), 3, 1.4, 'B');
  for (let x = 17; x < 31; x += 3) for (let y = 22; y < 62; y++) if (rnd() < .7) put(g, x + ((y >> 3) % 2), y, 'd');
  for (const [x, y, r] of [[24, 14, 15], [12, 20, 10], [36, 20, 10], [24, 4, 9], [14, 8, 8], [34, 9, 8]]) ell(g, x, y, r, r * .85, 'L');
  sprinkle(g, 'l', 'L', 90, seed + 1); sprinkle(g, 'f', 'L', 8, seed + 2); sprinkle(g, 'm', 'B', 16, seed + 3);
  return bake({ B: P.bark, d: '#0c0706', L: ['#081810', '#0f2a1a', '#1a4026', '#2a5a32', '#467a44'], l: '#0c2014', f: '#ffd86a', m: '#3a6a3a' }, g);
}
const TREES = [bigTree(101), bigTree(202), bigTree(303)];
const BIG_LAMP = [0, 1].map(f => { const g = pg(14, 40); rect(g, 6, 12, 7, 38, 't'); rect(g, 3, 38, 10, 39, 't'); rect(g, 7, 12, 11, 12, 't'); rect(g, 1, 1, 12, 2, 'L'); rect(g, 2, 3, 11, 10, 'L'); rect(g, 3, 4, 10, 9, f ? 'h' : 'g'); rect(g, 6, 4, 7, 9, 'L'); put(g, 6, 0, 'L'); put(g, 7, 0, 'L'); return bake({ t: '#2a2018', L: P.brass, g: '#ffd86a', h: '#fff3a0' }, g); });
// the relic garden: a stone plinth per boss, empty until you beat it, then holding something it left behind
function plinthRows() { const g = pg(18, 22); rect(g, 2, 18, 15, 21, 'S'); rect(g, 4, 10, 13, 17, 'S'); rect(g, 3, 8, 14, 9, 'S'); for (const y of [12, 15]) rect(g, 5, y, 12, y, 's'); put(g, 4, 18, 'm'); put(g, 14, 20, 'm'); return g; }
const PLINTH = bake({ S: P.stone, s: '#262a32', m: '#4a7a46' }, plinthRows());
// each relic sits on the plinth's top (rows 0-7 of an 18x22 picture, drawn over the empty plinth)
const RELIC_ROWS = {
  gloom:   g => { ell(g, 8.5, 4, 3.6, 3.6, 'V'); put(g, 7, 3, 'w'); put(g, 10, 2, 'w'); },                                                   // a dark orb, still humming
  maw:     g => { for (let y = 0; y < 7; y++) rect(g, 8 - Math.floor(y / 2.4), y, 9 + Math.floor(y / 2.4), y, 'T'); rect(g, 6, 7, 11, 7, 'R'); }, // one great tooth
  eclipse: g => { ell(g, 8.5, 4, 3.6, 3.6, 'O'); ell(g, 9.6, 3.6, 2.8, 2.8, 'k'); },                                                        // a cold sun, mostly covered
  weaver:  g => { rect(g, 6, 1, 11, 7, 'M'); for (let y = 2; y < 7; y += 2) rect(g, 6, y, 11, y, 'w'); rect(g, 5, 0, 12, 0, 'W'); rect(g, 5, 7, 12, 7, 'W'); }, // a spool of silk
  shade:   g => { ell(g, 8.5, 3.6, 3.4, 3.6, 'B'); put(g, 7, 3, 'k'); put(g, 10, 3, 'k'); rect(g, 7, 5, 10, 5, 'k'); },                      // a mask with no face behind it
  hive:    g => { for (const [x, y] of [[6, 1], [10, 1], [4, 4], [8, 4], [12, 4]]) { rect(g, x, y, x + 2, y + 2, 'H'); put(g, x + 1, y + 1, 'h'); } }, // a chunk of honeycomb
};
const RELIC_PAL = { S: P.stone, s: '#262a32', m: '#4a7a46', V: '#6a3ab0', O: '#ffb347', k: '#0c0a10', T: '#f0e6d0', R: '#ff3b5c', M: '#7de0c0', W: P.wood, w: '#e8e0ff', B: '#8a8cff', H: '#ffc93b', h: '#8a5a10' };
const RELICS = {}; for (const k in RELIC_ROWS) { const g = plinthRows(); RELIC_ROWS[k](g); RELICS[k] = bake(RELIC_PAL, g); }
// a dawn lamp: a short post along the road, dark until you see the dawn
const DAWN_LAMP = [0, 1].map(on => { const g = pg(8, 22); rect(g, 3, 8, 4, 21, 't'); rect(g, 1, 1, 6, 2, 'L'); rect(g, 1, 3, 6, 7, 'L'); rect(g, 2, 4, 5, 6, on ? 'y' : 'd'); if (on) rect(g, 3, 4, 4, 6, 'h'); return bake({ t: '#2a2018', L: P.brass, y: '#ffb347', h: '#fff3a0', d: '#1c1712' }, g); });
const FERN = bake({ L: P.leaf }, (() => { const g = pg(30, 18); for (const [a, c] of [[[15, 17], [2, 4]], [[15, 17], [8, 0]], [[15, 17], [22, 0]], [[15, 17], [28, 5]], [[15, 17], [15, 1]]]) { const pts = bez(a, [(a[0] + c[0]) / 2 + (c[0] < 15 ? -3 : 3), (a[1] + c[1]) / 2], c, 10); blob(g, pts, 1.6, .6, 'L'); for (let i = 2; i < pts.length - 1; i += 2) { const [x, y] = pts[i]; put(g, Math.round(x - 2), Math.round(y), 'L'); put(g, Math.round(x + 2), Math.round(y), 'L'); } } return g; })());
const SHROOM_PATCH = bake({ c: '#7fd6c2', C: '#c8b0ff', h: '#e8fff8', s: '#d8d0bc' }, (() => { const g = pg(22, 14); for (const [x, y, rx, col] of [[5, 6, 4, 'c'], [12, 4, 5, 'C'], [18, 8, 3, 'c'], [9, 10, 2.6, 'C']]) { ell(g, x, y, rx, rx * .6, col); rect(g, x, y + 1, x, y + rx + 1, 's'); put(g, x - 1, y - 1, 'h'); } return g; })(), '#06100e');

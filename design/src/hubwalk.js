// ---------- the walkable Haven ----------
// Stations sit on their own clearings around a central plaza, each with its own light. Everything to do with playing
// (the Lantern Gate and the Moonstone) shares the plaza, so there's one obvious place to go to fly out.
// Places that aren't built yet are paths fading into soft mist at the edges of the map.
const WARM = [255, 200, 110], AMBERL = [255, 170, 60], MINT = [127, 214, 194], ROSE = [255, 150, 170];
// Overlapping crowns with a cool shadow layer, lit leaf tips and hanging vines.
// Bake the whole fringe once onto the ground so it stays behind the player.
function paintWoods(c, w, h) {
  reseed(641);
  const deep = ['#040e10', '#071918', '#0b2420', '#12352c', '#215040'];
  const moss = ['#071812', '#10291a', '#1d432a', '#35623a', '#558650'];
  const crown = i => {
    const g = pg(52, 40);
    ell(g, 26, 16, 20, 10, 'L');
    for (let j = 0; j < 14; j++) {
      const a = TAU * j / 14, r = 5 + rnd() * 6;
      ell(g, 26 + Math.cos(a) * 16, 16 + Math.sin(a) * 8, r, r * .76, j < 7 ? 'L' : 'M');
    }
    for (let j = 0; j < 5; j++) {
      const x = 6 + (rnd() * 39 | 0), end = 25 + (rnd() * 14 | 0);
      for (let y = 21; y < end; y++) if (g[y][x] === '.') {
        put(g, x, y, 'v');
        if (y % 3 === 0) put(g, x + (y % 2 ? 1 : -1), y, 'l');
      }
    }
    for (let j = 0; j < 80; j++) {
      const x = rnd() * 52 | 0, y = rnd() * 30 | 0;
      if ('LM'.includes(g[y][x])) { put(g, x, y, 'd'); if (j % 3 === 0) put(g, x + 1, y - 1, 'l'); }
    }
    const leaves = i % 2 ? moss : deep;
    return bake({ L: deep, M: leaves, v: '#16412c', l: leaves[4], d: leaves[1] }, g, '#050d0c');
  };
  const crowns = Array.from({ length: 8 }, (_, i) => crown(i));
  // Keep the stone path through the south edge open.
  c.fillStyle = '#061411';
  c.fillRect(0, 0, w, 20);
  c.fillRect(0, h - 16, 382, 16);
  c.fillRect(450, h - 16, w - 450, 16);
  const draw = (img, x, y) => c.drawImage(img, Math.round(x - img.width / 2), Math.round(y - img.height / 2));
  const foliage = (x, y) => draw(crowns[rnd() * crowns.length | 0], x, y);
  const floor = (x, y) => draw(rnd() < .72 ? FERN : GLOW_SHROOMS[rnd() * 3 | 0], x, y);
  for (let x = 0; x < w + 25; x += 24 + rnd() * 22) {
    draw(TREES[rnd() * 3 | 0], x, 5 + rnd() * 12);
    if (x < 570) floor(x + 8, 42 + rnd() * 9);
  }
  for (let x = 0; x < w + 20; x += 15 + rnd() * 14) {
    foliage(x, 14 + 6 * Math.sin(x / 32) + rnd() * 8);
    if (x < 365 || x > 466) foliage(x, h - 10 - rnd() * 9);
  }
  for (const side of [-1, 1]) {
    const edge = side < 0 ? w : 0;
    for (let y = 20; y < h + 30; y += 31 + rnd() * 26) {
      draw(TREES[rnd() * 3 | 0], edge + side * (9 + rnd() * 9), y);
      if (side > 0 || y > 180) floor(edge + side * 32, y + 18);
    }
    for (let y = 0; y < h + 30; y += 12 + rnd() * 12) {
      foliage(edge + side * (9 + 8 * Math.sin(y / 41) + rnd() * 9), y);
    }
  }
  for (let x = 26; x < w; x += 20 + rnd() * 32) if (x < 366 || x > 466) floor(x, h - 34 + rnd() * 9);
}
function makeHaven() {
  const TW = 52, TH = 34, W = TW * 16, H = TH * 16;
  reseed(4242);
  const T = Array.from({ length: TH }, () => Array(TW).fill('g'));
  const fill = (x0, y0, x1, y1, t) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (T[y] && T[y][x] !== undefined) T[y][x] = t; };
  const disc = (cx, cy, r, t) => { for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if ((x + .5 - cx) ** 2 + ((y + .5 - cy) * 1.15) ** 2 < r * r) T[y][x] = t; };
  // paths are dirt with a stepping stone every other tile; the plaza is dirt ringed with stones
  const path = (x0, y0, x1, y1) => { fill(x0, y0, x1, y1, 'd'); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if ((x + y) % 2 === 0 && (x0 === x1 || y0 === y1 || (x - x0 + y - y0) % 3 === 0)) T[y][x] = 's'; };
  path(12, 18, 20, 19); path(31, 18, 39, 19); path(25, 24, 26, 33); path(9, 26, 26, 27); path(9, 20, 10, 26); path(32, 22, 35, 23); path(38, 13, 39, 18); path(38, 24, 39, 29); path(40, 18, 43, 19);
  disc(26, 19, 6.2, 'd'); for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) { const d = Math.hypot(x + .5 - 26, (y + .5 - 19) * 1.15); if (d > 4.2 && d < 5.2) T[y][x] = 's'; }
  disc(9, 16.5, 5, 'd'); disc(10, 28.5, 6.4, 'd'); disc(40, 15.5, 3.6, 'd'); disc(45.4, 19.8, 3, 'd'); disc(41, 28, 5, 'd'); disc(35, 24, 3.4, 'd');
  fill(36, 3, 49, 9, 'w'); fill(36, 10, 49, 10, 'S');
  fill(0, 0, TW - 1, 1, 'R'); fill(0, 2, TW - 1, 2, 'F'); fill(0, 0, 1, TH - 1, 'R'); fill(TW - 2, 0, TW - 1, TH - 1, 'R'); fill(0, TH - 2, 23, TH - 1, 'R'); fill(28, TH - 2, TW - 1, TH - 1, 'R');
  const tiles = { g: HUB_TILES.grass, d: HUB_TILES.dirt, s: HUB_TILES.slab, w: HUB_TILES.water, S: HUB_TILES.shore, R: HUB_TILES.rootTop, F: HUB_TILES.rootFace };
  const ground = px(W, H, c => { for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) { const set = tiles[T[y][x]], v = T[y][x] === 'w' || T[y][x] === 'S' ? set[0] : set[(rnd() * set.length) | 0]; c.drawImage(v, x * 16, y * 16); } });
  const gc = ground.getContext('2d');
  for (let i = 0; i < 70; i++) { const x = 40 + rnd() * (W - 80), y = 56 + rnd() * (H - 100), t = T[(y / 16) | 0][(x / 16) | 0]; if (t === 'g') gc.drawImage(rnd() < .75 ? FLOWERS[(rnd() * 3) | 0] : GLOW_SHROOMS[(rnd() * 3) | 0], x | 0, y | 0); }
  for (const [x, y] of [[38, 5], [41, 7], [45, 4], [47, 8], [43, 9]]) gc.drawImage(LILY, x * 16, y * 16);
  paintWoods(gc, W, H);
  // things that stand up: a picture, a position (its feet), an optional solid footprint, station and light
  const props = [];
  const add = (frames, fx, fy, o = {}) => { frames = Array.isArray(frames) ? frames : [frames]; const w = frames[0].width, h = frames[0].height; const p = { frames, x: Math.round(fx * 16 - w / 2), y: Math.round(fy * 16 - h), w, h, foot: fy * 16, ms: o.ms || 400, ...o }; if (o.solid !== false) p.box = o.box || [p.x + w * .2, p.foot - 7, w * .6, 7]; props.push(p); return p; };
  // the plaza: everything to do with playing
  add(BIG_GATE, 26, 15.4, { ms: 140, station: 'gate', label: 'Fly out', light: [26 * 16, 12.2 * 16, 80, WARM], beacon: true });
  add(MOONSTONE, 33.6, 17.6, { ms: 900, station: 'daily', label: 'Daily run', light: [33.6 * 16, 14.8 * 16, 46, MINT] });
  add(SIGNPOST, 22.4, 22.6, { station: 'gate', label: 'Fly out' });
  // the Root Tree and its keeper
  add(ELDER, 9, 16, { ms: 900, station: 'tree', label: 'The Root Tree', box: [9 * 16 - 40, 16 * 16 - 10, 80, 10], light: [9 * 16, 13 * 16, 72, AMBERL] });
  // the residents. Most nights everyone stands at home, but some nights they're somewhere else: two of them chatting by the
  // Market, Wick waiting at the gate with news of a new best, Pell asleep at his post. Each resident has one prop per spot,
  // and only the one at tonight's spot shows (opt.spot(who) says which).
  const NPC = { glim: [GLIM, 500, AMBERL, [0, 1, 0, 0]], wick: [WICK, 260, [255, 225, 130]], pell: [PELL, 700, MINT], shellby: [SHELLBY, 600, WARM], taper: [TAPER, 320, [150, 200, 255]], thatch: [BUGS.beetle, 520, WARM] };
  const NPC_SHOW = { wick: 'meet:wick', pell: 'meet:pell', shellby: 'meet:shellby', taper: 'taper', thatch: 'market' }, NPC_LABEL = { glim: 'Glim', wick: 'Wick', pell: 'Pell', shellby: 'Shellby', taper: 'Taper', thatch: 'Thatch' };
  const resident = (who, spot, fx, fy, o = {}) => { const [frames, ms, col, anim] = NPC[who]; return add(o.frames || frames, fx, fy, { ms, station: 'npc', npc: who, spot, show: NPC_SHOW[who], label: 'Talk to ' + NPC_LABEL[who], anim: o.frames ? undefined : anim, light: [fx * 16, fy * 16 - 12, who === 'glim' && spot === 'home' ? 28 : 26, col], ...o }); };
  // where each of them stands for each kind of night: home, or the place tonight's conversation happens
  const SPOTS = {
    glim: { home: [14, 17], plaza: [23, 19.4], market: [38.8, 28.6], pond: [37.4, 11.9], records: [35.6, 26.3], tree: [14, 17] },
    wick: { home: [37, 24.6], gate: [28.8, 20.8], plaza: [24.6, 21.8], market: [38.8, 28.6], pond: [37.4, 11.9], records: [37, 24.6], tree: [12.2, 18.9] },
    shellby: { home: [36.4, 30.4], plaza: [29.2, 20.6], market: [36.4, 30.4], pond: [37.4, 11.9], records: [35.6, 26.3], tree: [12.2, 18.9] },
    pell: { home: [35.2, 11.2], asleep: [35.2, 11.2], plaza: [28.2, 22.6], pond: [35.2, 11.2] },
    taper: { home: [32.8, 12.2], plaza: [27.2, 17.8], market: [38.8, 28.6], pond: [32.8, 12.2], records: [35.6, 26.3] },
    thatch: { market: [45.4, 31.2] },
  };
  for (const who in SPOTS) for (const spot in SPOTS[who]) { const [fx, fy] = SPOTS[who][spot]; resident(who, spot, fx, fy, who === 'pell' && spot === 'asleep' ? { frames: PELL_SLEEP, ms: 900, label: 'Wake Pell' } : who === 'wick' && spot === 'gate' ? { ms: 200 } : {}); }
  add(LECTERN, 16.4, 17.4, { ms: 420, station: 'book', label: 'The Bestiary', light: [16.4 * 16, 17.4 * 16 - 26, 26, WARM] });
  // the Glowworks: the weapon bench on its own clearing east of the plaza, lit a pale gold by its jars
  add(GLOWWORKS, 45.4, 20.8, { ms: 700, station: 'armory', label: 'The Glowworks', box: [45.4 * 16 - 26, 20.8 * 16 - 7, 52, 7], light: [45.4 * 16, 19 * 16, 44, [255, 214, 140]] });
  // the Roost: one mushroom per bug, each with its bug perched on top
  for (const [i, x, bug] of [[0, 6.4, 'firefly'], [1, 10.4, 'moth'], [2, 14.4, 'beetle']]) add(BIG_SHROOMS[i], x, 29.4, { station: 'roost', label: 'Choose your bug', perch: bug, light: [x * 16, 28.2 * 16, 30, ROSE], show: 'roost' });
  // the Records board and Wick
  // the Haven fills in over your first few nights: `show` keeps a prop out of sight (and out of the way) until its key opens
  // (Wick's board glints with amber when badges are waiting to be claimed)
  add(RECORDS, 34, 23.8, { station: 'records', label: 'Records', light: [34 * 16, 21.8 * 16, 50, WARM], show: 'meet:wick', cue: 'amber' });
  // the relic garden: one plinth per boss, which fills once you've beaten it
  ['gloom', 'maw', 'eclipse', 'weaver', 'shade', 'hive'].forEach((k, i) => { const x = 16.4 + (i % 3) * 1.7, y = 21 + Math.floor(i / 3) * 2; add(PLINTH, x, y, { show: 'road', place: 'relic:' + k, box: [x * 16 - 6, y * 16 - 5, 12, 5], open: { frames: [RELICS[k]], light: [x * 16, y * 16 - 18, 18, WARM], station: 'relic', relic: k, label: 'The ' + k[0].toUpperCase() + k.slice(1) + '\'s relic' } }); });
  // dawn lamps down the road: each night you see the dawn lights one more
  [[24.2, 24.8], [27.6, 24.8], [27.6, 26.6], [24.2, 28.6], [27.6, 28.6], [24.2, 30.4], [27.6, 30.4]].forEach(([x, y], i) => add(DAWN_LAMP[0], x, y, { show: 'road', place: 'dawn:' + i, box: [x * 16 - 2, y * 16 - 3, 4, 3], open: { frames: [DAWN_LAMP[1]], light: [x * 16, y * 16 - 17, 22, AMBERL] } }));
  // the places that aren't built yet, with their neighbours waiting outside
  // the Pond: no gate or fence, just the shore and Pell's jetty, falling to bits until the Pond opens and fixed after.
  // Reeds along the water's edge, none of them solid, so nothing invisible stands in your way.
  for (const [x, y] of [[39.4, 11.2], [41.1, 10.9], [43.8, 11.3], [49.3, 11]]) add(REEDS, x, y, { solid: false });
  // (a float bobs at the end of the jetty when casts are waiting, a price tag hangs off the Market on a deal day,
  // and a fresh note gets pinned to the errand board)
  add(JETTY_BROKEN, 47.2, 11.6, { station: 'locked', label: 'The Pond', place: 'pond', solid: false, cue: 'float', open: { frames: [JETTY], station: 'pond', label: 'Fish for stars', light: [47.2 * 16, 9.6 * 16, 36, MINT] } });
  add(MARKET, 42, 31.6, { station: 'locked', label: 'The Market', place: 'market', cue: 'tag', open: { frames: MARKET_OPEN, ms: 600, station: 'market', label: "Shellby's Market", light: [42 * 16, 28.4 * 16, 54, WARM] } });
  add(SOON_BOARD, 25.5, 31.8, { station: 'locked', label: 'The Old Road', place: 'road', box: [24 * 16, 32 * 16, 4 * 16, 32], cue: 'note',
    open: { frames: [ERRAND_BOARD], station: 'road', label: 'Errand board', light: [25.9 * 16, 30.6 * 16, 40, WARM] } });
  // the lamp by the bench has flickered for a hundred nights, until somebody finally fixes it ('lamp:fixed')
  for (const [x, y] of [[21, 21.8], [31, 21.8], [21, 15.6], [31, 15.6], [16, 25.6], [30, 26.6], [12.5, 21.2]]) add(BIG_LAMP, x, y, { ms: 300, light: [x * 16, y * 16 - 34, 38, WARM], box: [x * 16 - 3, y * 16 - 4, 6, 4], flicker: x === 30 ? 'lamp:fixed' : null });
  for (const [i, x, y] of [[0, 4.6, 8.4], [1, 17, 7.6], [2, 31.5, 8], [0, 48.8, 15.6], [1, 48.6, 24], [2, 3.8, 22.6], [0, 20.6, 32.4], [1, 31.8, 32.6], [2, 48.6, 32]]) add(TREES[i], x, y, { box: [x * 16 - 9, y * 16 - 8, 18, 8] });
  for (const [x, y] of [[19.2, 9.4], [34, 9.6], [3.6, 12.4], [21.8, 30.4], [47.9, 22.6], [15, 22.5], [44, 22]]) add(FERN, x, y, { solid: false });
  for (const [x, y] of [[18, 29], [36.8, 16.2], [6, 20.6]]) add(SHROOM_PATCH, x, y, { solid: false });
  add(BENCH, 29.5, 24.4);
  const solidTile = (tx, ty) => { const t = T[ty] && T[ty][tx]; return t === undefined || t === 'R' || t === 'F' || t === 'w'; };
  const blocked = (x, y) => { if (y > (TH - 2.4) * 16 || solidTile(Math.floor(x / 16), Math.floor(y / 16))) return true; for (const p of props) if (!p.hidden) for (const b of p.boxes || (p.box ? [p.box] : [])) { const [bx, by, bw, bh] = b; if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) return true; } return false; };
  // mist over the unbuilt places: [x, y, w, h] in tiles, and which place it hides
  // and over the Roost until there's a second bug to sleep in it
  const mist = [[39, 2, 13, 11, 'pond'], [38, 26, 14, 8, 'market'], [22, 31, 8, 3, 'road'], [3, 24, 13, 8, 'roost']].map(([x, y, w, h, k]) => [x * 16, y * 16, w * 16, h * 16, k]);
  return { W, H, ground, props, blocked, mist, spawn: [26 * 16, 19.6 * 16], seat: [33.5 * 16, 11.4 * 16], pondPlay: [37.6 * 16, 6.6 * 16] };
}

// soft mist: a feathered patch whose edge fades out over a couple of tiles, in a few pixel steps
function mistPatch(w, h) {
  return px(w, h, c => {
    reseed(w * 7 + h);
    const blobs = Array.from({ length: Math.round(w * h / 1400) + 4 }, () => [rnd() * w, rnd() * h, 18 + rnd() * 30]);
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
      let k = Math.min(1, Math.min(x, y, w - x, h - y) / 34), n = 0;
      for (const [bx, by, r] of blobs) { const d = Math.hypot(x - bx, y - by) / r; if (d < 1) n = Math.max(n, 1 - d); }
      k *= .55 + .45 * n; k = Math.round(k * 5) / 5; if (k > 0) { c.fillStyle = 'rgba(16,22,30,' + (k * .82).toFixed(2) + ')'; c.fillRect(x, y, 2, 2); }
    }
  });
}

function frogRows(f) {
  const g = pg(16, 11);
  ell(g, 7, 7.4, 6, 3.4, 'F'); ell(g, 10.5, 4.4, 4, 3, 'F'); ell(g, 9, 2.2, 1.6, 1.6, 'F'); ell(g, 12.4, 2.2, 1.6, 1.6, 'F');
  put(g, 9, 2, 'e'); put(g, 12, 2, 'e'); line(g, 10, 6, 14, 5, 'm'); ell(g, 8.5, 8.6, 3.4, 1.4, 'b');
  if (f) { line(g, 0, 9, 3, 8, 'F'); line(g, 0, 10, 2, 9, 'F'); } else ell(g, 3.5, 9.4, 3, 1.4, 'F');
  return g;
}
const HOPPER = [0, 1].map(f => bake({ F: ['#1a3a12', '#2e6a1e', '#4e9a2e', '#7cc84a', '#c4f08a'], e: '#1a1208', m: '#1a3a12', b: '#e8e0a8' }, frogRows(f)));
const FLIPPED = {}; for (const k in BUGS) FLIPPED[k] = BUGS[k].map(flipX);
const SILHOUETTE = {}; for (const k in BUGS) SILHOUETTE[k] = BUGS[k].map(f => px(f.width, f.height, c => { c.drawImage(f, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#0e1414'; c.fillRect(0, 0, 99, 99); }));
// opt.keys: where to listen for keys (default: the root). opt.lit(p): is a station open yet. opt.bugOpen(bug): is that bug unlocked.
// opt.placeOpen(key): has the Market, Pond or Old Road opened. opt.news(p): does this resident or board have something new (shows a "!").
// opt.spot(who): where a resident stands tonight ('home' unless the game says otherwise). opt.chat(): the line someone is
// saying out loud right now, { who, text, t }, drawn as a speech bubble over their head.
// opt.board(): what Wick has pinned up on the Records board (see records() in big.js), redrawn each time you come in.
// opt.look(): what you're wearing, { hat, trail }. ui.lifted(key): the mist over a newly opened place has finished lifting.
function mountHaven(root, ui, opt = {}) {
  const world = makeHaven(), lit = opt.lit || (() => true), bugOpen = opt.bugOpen || (() => true), placeOpen = opt.placeOpen || (() => false), news = opt.news || (() => false), look = opt.look || (() => ({})), spotOf = opt.spot || (() => 'home');
  // a place swaps to its open picture, station and light once it opens
  for (const p of world.props) if (p.place) p.shut = { frames: p.frames, ms: p.ms, station: p.station, label: p.label, light: p.light, box: p.box, boxes: p.boxes, hidden: p.hidden };
  const syncPlaces = all => { syncSwap(all); for (const p of world.props) if (p.spot) p.hidden = (p.show ? !placeOpen(p.show) : false) || spotOf(p.npc) !== p.spot; else if (p.show && (all || !p.sticky)) p.hidden = !placeOpen(p.show) || !!(p.place ? (p.isOpen && p.open && 'hidden' in p.open ? p.open.hidden : p.shut.hidden) : false); };
  const syncSwap = all => { for (const p of world.props) if (p.place && (all || !p.sticky)) { const o = !!placeOpen(p.place); if (o === !!p.isOpen) continue; p.isOpen = o; Object.assign(p, o && p.open ? p.open : p.shut); if (o && p.open && p.open.frames) { p.w = p.frames[0].width; p.h = p.frames[0].height; p.x = Math.round(p.x + (p.shut.frames[0].width - p.w) / 2); p.y = Math.round(p.foot - p.h); } } };
  const cv = document.createElement('canvas'); cv.className = 'px hollow-cv'; root.appendChild(cv);
  const ctx = cv.getContext('2d');
  let S = 3, VW = 0, VH = 0, buf = null, bc = null;
  let RW = -1, RH = -1; // the size we last laid out for
  const resize = () => { const r = root.getBoundingClientRect(); RW = root.clientWidth; RH = root.clientHeight; S = r.width < 600 ? 2 : 3; VW = Math.ceil(r.width / S); VH = Math.ceil(r.height / S); cv.width = VW * S; cv.height = VH * S; cv.style.width = VW * S + 'px'; cv.style.height = VH * S + 'px'; buf = px(Math.max(1, VW), Math.max(1, VH), () => {}); bc = buf.getContext('2d'); };
  new ResizeObserver(resize).observe(root); resize();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const me = { x: world.spawn[0], y: world.spawn[1], face: 1, moving: false, trail: [], bug: 'firefly', dash: 0, dvx: 0, dvy: 0, cd: 0, ghosts: [], sitting: 0 };
  let flies = []; // fireflies playing over the pond while you sit with Pell
  let frog = null, frogDone = false; // after half a minute of sitting, a frog hops in, snaps one up and hops off
  const keys = {}; let joy = null, near = null, paused = false, t0 = performance.now(), iris = 1, irisAt = 0, focus = null, cam = null;
  root.tabIndex = 0; const kt = opt.keys || root; let on = true, raf = 0;
  const dash = () => {
    if (paused || me.cd > 0) return;
    let dx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), dy = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
    if (joy) { dx = joy.x - joy.x0; dy = joy.y - joy.y0; }
    const d = Math.hypot(dx, dy); if (d < .1) { dx = me.face; dy = 0; } else { dx /= d; dy /= d; }
    me.dvx = dx; me.dvy = dy; me.dash = .16; me.cd = .45; if (ui.dash) ui.dash();
  };
  kt.addEventListener('keydown', e => {
    if (!on || (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA'))) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault(); keys[e.code] = true;
    if ((e.code === 'KeyE' || e.code === 'Enter') && near && !paused && !e.repeat) ui.open(near);
    else if ((e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) dash();
  });
  kt.addEventListener('keyup', e => { keys[e.code] = false; });
  root.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('pointerdown', e => { root.focus(); if (e.button === 2 || (joy && e.pointerType === 'touch')) { dash(); return; } joy = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (joy && e.pointerId === joy.id) { joy.x = e.clientX; joy.y = e.clientY; } });
  const endJoy = e => { if (joy && e.pointerId === joy.id) joy = null; }; cv.addEventListener('pointerup', endJoy); cv.addEventListener('pointercancel', endJoy);
  const motes = Array.from({ length: 50 }, () => ({ x: rnd() * world.W, y: rnd() * world.H, p: rnd() * TAU, s: .3 + rnd() * .6 }));
  const mists = world.mist.map(([x, y, w, h, key]) => ({ x, y, w, h, key, a: 1, img: mistPatch(w, h), wisps: Array.from({ length: 5 }, () => ({ x: x + rnd() * w, y: y + rnd() * h, p: rnd() * TAU, r: 20 + (rnd() * 14 | 0) })) }));
  const darkness = px(1, 1, () => {});
  let last = performance.now();
  // if one frame ever throws, log it once and keep drawing, instead of leaving the Haven black for good
  let warned = false;
  function frame(now) { try { frameInner(now); } catch (e) { if (!warned) { warned = true; console.error(e); } if (on) raf = requestAnimationFrame(frame); } }
  function frameInner(now) {
    if (!on) { raf = 0; return; }
    // measure every frame rather than waiting for a resize event, which never comes if the Haven was hidden when it mounted
    if (root.clientWidth !== RW || root.clientHeight !== RH) resize();
    if (!VW || !VH) { raf = requestAnimationFrame(frame); return; } // not laid out yet
    const dt = Math.min(.05, (now - last) / 1000); last = now; const T = (now - t0) / 1000;
    syncPlaces();
    // move (dashing is quick and does no harm here)
    let ix = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), iy = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
    if (joy) { const dx = joy.x - joy.x0, dy = joy.y - joy.y0, d = Math.hypot(dx, dy); if (d > 8) { ix = dx / d; iy = dy / d; } }
    const m = Math.hypot(ix, iy);
    if (me.sitting && !paused && (m > 0 || me.dash > 0)) { me.sitting = 0; focus = null; for (const f of flies) { const a = Math.atan2(f.y - world.pondPlay[1], f.x - world.pondPlay[0]) - .6; f.vx = Math.cos(a) * (110 + Math.random() * 90); f.vy = Math.sin(a) * 90 - 70; f.gone = 1.4; } if (ui.rest) ui.rest(false); }
    if (me.sitting) me.sitting += dt;
    if (me.sitting > 30 && !frog && !frogDone && flies.some(f => !f.gone)) { const sx = world.pondPlay[0] + 150; frog = { x: sx, y: world.seat[1] - 4, tx: world.pondPlay[0] + 26, ph: 'in', t: 0, face: -1, hop: 0 }; }
    if (frog) {
      frog.t += dt;
      const hopTo = (x, sp) => { const d = x - frog.x; frog.face = d < 0 ? -1 : 1; frog.hop = (frog.hop + dt * 2.2) % 1; frog.x += Math.sign(d) * Math.min(Math.abs(d), sp * dt * (frog.hop < .55 ? 1 : 0)); return Math.abs(d) < 2; };
      if (!me.sitting && frog.ph !== 'out') { frog.ph = 'out'; frog.ex = frog.x + 200; }
      if (frog.ph === 'in' && hopTo(frog.tx, 46)) { frog.ph = 'eye'; frog.t = 0; frog.hop = 0; }
      else if (frog.ph === 'eye' && frog.t > .8) { const live = flies.filter(f => !f.gone); frog.prey = live.reduce((a, f) => (!a || Math.hypot(f.x - frog.x, f.y - frog.y) < Math.hypot(a.x - frog.x, a.y - frog.y) ? f : a), null); frog.ph = 'tongue'; frog.t = 0; }
      else if (frog.ph === 'tongue') { if (frog.t > .18 && frog.prey && !frog.prey.eaten) { frog.prey.eaten = true; flies = flies.filter(f => f !== frog.prey); frogDone = true; if (ui.frogAte) ui.frogAte(); } if (frog.t > .36) { frog.ph = 'chew'; frog.t = 0; } }
      else if (frog.ph === 'chew' && frog.t > 1) { frog.ph = 'out'; frog.ex = frog.x + 220; }
      else if (frog.ph === 'out' && hopTo(frog.ex, 70)) frog = null;
    }
    me.moving = (m > 0 || me.dash > 0) && !paused && !me.sitting; me.cd -= dt;
    const step = (vx, vy) => { const nx = me.x + vx, ny = me.y + vy; if (!world.blocked(nx, me.y)) me.x = nx; if (!world.blocked(me.x, ny)) me.y = ny; };
    if (me.dash > 0 && !paused) { me.dash -= dt; for (let k = 0; k < 3; k++) step(me.dvx * 300 * dt / 3, me.dvy * 300 * dt / 3); if (me.dvx) me.face = me.dvx > 0 ? 1 : -1; me.ghosts.push({ x: me.x, y: me.y, f: me.face, t: .22 }); me.trail.unshift([me.x, me.y]); }
    else if (m > 0 && !paused && !me.sitting) { ix /= m; iy /= m; step(ix * 78 * dt, iy * 78 * dt); if (ix) me.face = ix > 0 ? 1 : -1; me.trail.unshift([me.x, me.y]); }
    if (me.trail.length > 60) me.trail.length = 60;
    for (const g of me.ghosts) g.t -= dt; me.ghosts = me.ghosts.filter(g => g.t > 0);
    // what's close
    near = null; let bd = 34;
    if (!me.sitting) for (const p of world.props) if (p.station && !p.hidden) { const cx = p.x + p.w / 2, d = Math.hypot(me.x - cx, me.y - p.foot); if (d < bd + p.w * .35) { bd = d - p.w * .35; near = p; } }
    ui.prompt(near && !paused ? near : null);
    if (ui.tick) ui.tick(dt);
    // camera: follows you, or glides to whatever Glim is pointing at
    const tx = Math.max(0, Math.min(world.W - VW, (focus ? focus[0] : me.x) - VW / 2)), ty = Math.max(0, Math.min(world.H - VH + (focus ? VH * .3 : 0), focus ? focus[1] - VH * .38 : me.y - 10 - VH / 2)); // a talk box covers the bottom of the screen, so whatever Glim points at sits higher up
    if (!cam || still) cam = [tx, ty]; else { const k = 1 - Math.exp(-dt * (focus ? 3 : 10)); cam[0] += (tx - cam[0]) * k; cam[1] += (ty - cam[1]) * k; }
    const cx = Math.round(cam[0]), cy = Math.round(cam[1]);
    bc.setTransform(1, 0, 0, 1, 0, 0); bc.fillStyle = '#06090a'; bc.fillRect(0, 0, VW, VH);
    bc.drawImage(world.ground, -cx, -cy);
    for (const g of me.ghosts) { const img = g.f < 0 ? FLIPPED[me.bug][0] : BUGS[me.bug][0]; bc.globalAlpha = g.t / .22 * .4; bc.drawImage(img, Math.round(g.x - img.width / 2 - cx), Math.round(g.y - img.height - 4 - cy)); } bc.globalAlpha = 1;
    // things, sorted by their feet so you can walk behind them
    const list = world.props.map(p => ({ p, foot: p.foot })); list.push({ me: true, foot: me.y });
    list.sort((a, b) => a.foot - b.foot);
    for (const it of list) {
      if (it.me) {
        bc.fillStyle = 'rgba(0,0,0,.35)'; bc.fillRect(Math.round(me.x - 6 - cx), Math.round(me.y - 1 - cy), 12, 2);
        const fi = me.sitting ? 1 : me.moving ? Math.floor(T * 10) % 2 : Math.floor(T * 2) % 2, img = me.face < 0 ? FLIPPED[me.bug][fi] : BUGS[me.bug][fi];
        const bob = me.sitting ? Math.round(Math.min(1, me.sitting / .4) * 3) + (still ? 0 : Math.round(Math.sin(T * 1.2) * .5)) : me.moving ? 0 : Math.round(Math.sin(T * 3));
        const bx = Math.round(me.x - img.width / 2 - cx), by = Math.round(me.y - img.height - 4 + bob - cy); bc.drawImage(img, bx, by);
        const lk = look(), hat = lk.hat && HATS[lk.hat]; if (hat) { const h = me.face < 0 ? hat.flip : hat.img, [hx, hy] = HAT_AT(img, h, me.face < 0); bc.drawImage(h, Math.round(bx + hx), by + hy); }
        continue;
      }
      const p = it.p; if (p.hidden || p.x - cx > VW || p.x + p.w - cx < 0 || p.y - cy > VH + 20 || p.foot - cy < -10) continue;
      const open = lit(p);
      if (p.solid !== false) { bc.fillStyle = 'rgba(0,0,0,.3)'; bc.beginPath(); bc.ellipse(Math.round(p.x + p.w / 2 - cx), Math.round(p.foot - 2 - cy), Math.round(p.w * .4), 4, 0, 0, TAU); bc.fill(); }
      const seq = p.anim || p.frames.map((_, i) => i), f = p.frames[still ? 0 : seq[Math.floor(now / p.ms) % seq.length]] || p.frames[0];
      if (!open) bc.globalAlpha = .55;
      bc.drawImage(f, p.x - cx, p.y - cy); bc.globalAlpha = 1;
      if (p.perch) { const b = p.perch, ok = bugOpen(b), fr = ok && !still ? Math.floor(T * 3 + p.x) % 2 : 0, img = ok ? BUGS[b][fr] : SILHOUETTE[b][0]; bc.drawImage(img, Math.round(p.x + p.w / 2 - img.width / 2 - cx), Math.round(p.y - img.height + 5 - cy)); }
      const arrow = (p === near && open) || (p.beacon && open && !near), ax = Math.round(p.x + p.w / 2 - cx), ay = Math.round(p.y - (p.beacon ? 10 : 6) - cy + Math.sin(T * 5) * 1.5);
      // something new to say: a "!" bubble bobbing over their head (it moves aside for the pointer when you're close)
      if (open && news(p)) {
        if (p.cue) drawCue(p, cx, cy, T);
        else { const by = Math.round(p.y - BUBBLE_DOTS.height - 2 - (arrow ? 6 : 0) - cy + (still ? 0 : Math.round(Math.sin(T * 3 + p.x) * 1.5))); bc.drawImage(BUBBLE_DOTS, ax - 3, by); }
      }
      if (arrow && !(p.cue && news(p))) { bc.fillStyle = p.beacon ? '#ffe066' : '#f2c14e'; bc.fillRect(ax - 3, ay, 7, 1); bc.fillRect(ax - 2, ay + 1, 5, 1); bc.fillRect(ax - 1, ay + 2, 3, 1); bc.fillRect(ax, ay + 3, 1, 1); }
    }
    // your fireflies, trailing behind
    // (while you sit with Pell, your own fireflies are off playing over the pond with the others)
    if (!me.sitting) { const tr = trailOf(look().trail); for (let i = 0; i < 3; i++) { const q = me.trail[(i + 1) * 9] || [me.x - me.face * (8 + i * 7), me.y + 2], t = trailAt(tr, i, T); bc.drawImage(t.frames[Math.floor(T * 8 + i) % 2], Math.round(q[0] - 2 - cx), Math.round(q[1] - 12 - cy + Math.sin(T * 4 + i) * 2)); } }
    if (flies.length) {
      bc.globalCompositeOperation = 'lighter';
      for (const f of flies) {
        if (f.gone) { f.gone -= dt; f.x += f.vx * dt; f.y += f.vy * dt; f.vy -= 30 * dt; }
        else { const k = still ? .3 : 1, cxp = world.pondPlay[0] + Math.sin(T * .35 * k + f.p) * 30, cyp = world.pondPlay[1] + Math.sin(T * .5 * k + f.p * 1.7) * 14, a = T * f.s * k + f.o; f.x = cxp + Math.cos(a) * f.r; f.y = cyp + Math.sin(a * 1.3) * f.r * .7; }
        const al = f.gone ? Math.max(0, f.gone / 1.4) : Math.min(1, me.sitting / 1.5), tw = .7 + .3 * Math.sin(T * 6 + f.o), x = Math.round(f.x - cx), y = Math.round(f.y - cy);
        bc.globalAlpha = al * tw; bc.drawImage(warmOf(12), x - 12, y - 12); bc.drawImage(warmOf(5), x - 5, y - 5);
        // its reflection in the pond
        bc.globalAlpha = al * tw * .45; bc.drawImage(warmOf(7), x - 7, y + 18 + Math.round(Math.sin(T * 3 + f.o)) - 7);
      }
      bc.globalCompositeOperation = 'source-over'; bc.globalAlpha = 1;
      for (const f of flies) { const al = f.gone ? Math.max(0, f.gone / 1.4) : Math.min(1, me.sitting / 1.5); if (al <= 0) continue; bc.globalAlpha = al; bc.drawImage(FIREFLY[Math.floor(T * 8 + f.o) % 2], Math.round(f.x - 2 - cx), Math.round(f.y - 2 - cy)); }
      bc.globalAlpha = 1; flies = flies.filter(f => !f.gone || f.gone > 0);
    }
    if (frog) {
      const img = HOPPER[frog.hop > 0 && frog.hop < .55 ? 1 : 0], fx = Math.round(frog.x - cx), fy = Math.round(frog.y - cy - (frog.hop > 0 && frog.hop < .55 ? Math.sin(frog.hop / .55 * Math.PI) * 7 : 0));
      bc.save(); bc.translate(fx, fy); if (frog.face < 0) bc.scale(-1, 1); bc.drawImage(img, -img.width / 2, -img.height); bc.restore();
      if (frog.ph === 'tongue' && frog.prey) { const k = frog.t < .18 ? frog.t / .18 : Math.max(0, 1 - (frog.t - .18) / .18), mx = fx + frog.face * 5, my = fy - 6, px2 = frog.prey.x - cx, py2 = frog.prey.y - cy; bc.strokeStyle = '#e8708a'; bc.lineWidth = 1; bc.beginPath(); bc.moveTo(mx, my); bc.lineTo(mx + (px2 - mx) * k, my + (py2 - my) * k); bc.stroke(); }
    }
    // the unbuilt places sit in slow, soft mist
    for (const mi of mists) {
      // a place that has opened: its mist lifts over a few seconds the first time you see it, then stays gone
      const goal = placeOpen(mi.key) ? 0 : 1;
      if (mi.a !== goal) { const onScreen = !(mi.x - cx > VW || mi.x + mi.w - cx < 0 || mi.y - cy > VH || mi.y + mi.h - cy < 0); if (goal === 1 || still) mi.a = goal; else if (onScreen && iris >= 1) mi.a = Math.max(0, mi.a - dt / 3); if (mi.a === 0 && ui.lifted) ui.lifted(mi.key); }
      if (mi.a <= 0 || mi.x - cx > VW || mi.x + mi.w - cx < 0 || mi.y - cy > VH || mi.y + mi.h - cy < 0) continue;
      bc.globalAlpha = mi.a; bc.drawImage(mi.img, mi.x - cx, mi.y - cy);
      bc.globalAlpha = .5 * mi.a; for (const w of mi.wisps) { const x = Math.round(w.x + Math.sin(T * .2 + w.p) * 26 - cx), y = Math.round(w.y + Math.cos(T * .15 + w.p) * 10 - cy); bc.drawImage(mistWisp(w.r), x - w.r, y - w.r); }
      bc.globalAlpha = 1;
    }
    // dusk, with warm holes around the open stations and you
    if (darkness.width !== VW || darkness.height !== VH) { darkness.width = VW; darkness.height = VH; }
    const lights = world.props.filter(p => p.light && !p.hidden && lit(p)).map(p => p.flicker && !placeOpen(p.flicker) ? [...p.light, 1] : p.light);
    const dc = darkness.getContext('2d'); dc.globalCompositeOperation = 'source-over'; dc.clearRect(0, 0, VW, VH); const wv = opt.warmth ? opt.warmth() : 0; dc.fillStyle = 'rgba(' + Math.round(4 + 10 * wv) + ',' + Math.round(8 + 2 * wv) + ',' + Math.round(14 - 8 * wv) + ',' + (.5 - .08 * wv).toFixed(3) + ')';
    // darker between features, so the lit stations stand out
    dc.fillRect(0, 0, VW, VH); dc.globalCompositeOperation = 'destination-out';
    for (const [lx, ly, r] of [...lights, [me.x, me.y - 8, 50]]) dc.drawImage(haloOf(r), Math.round(lx - r - cx), Math.round(ly - r - cy));
    bc.drawImage(darkness, 0, 0);
    bc.globalCompositeOperation = 'lighter';
    for (const [lx, ly, r, col, fl] of lights) { const k = fl && !still ? (Math.sin(T * 23) * Math.sin(T * 7.3 + 1) > .35 ? .3 : .95) : .9 + Math.sin(T * 5 + lx) * .08, rr = Math.round(r * .62); bc.globalAlpha = k; bc.drawImage(warmOf(rr, col), Math.round(lx - rr - cx), Math.round(ly - rr - cy)); }
    bc.globalAlpha = 1;
    for (const mo of motes) { const x = Math.round((mo.x + Math.sin(T * mo.s + mo.p) * 12) - cx), y = Math.round((mo.y + Math.cos(T * mo.s * .8 + mo.p) * 8) - cy); if (x < -4 || y < -4 || x > VW + 4 || y > VH + 4) continue; const b = .5 + .5 * Math.sin(T * 2 + mo.p); if (b > .25) { bc.globalAlpha = b; bc.drawImage(warmOf(3), x - 3, y - 3); bc.fillStyle = '#fff3a0'; bc.fillRect(x, y, 1, 1); } }
    bc.globalAlpha = 1; bc.globalCompositeOperation = 'source-over';
    // coming in: a circle of light opens out from your bug
    if (iris < 1) {
      // timed by the clock, so a slow frame rate can't leave it half shut
      // the frame's timestamp can be a hair older than irisAt, so never let the circle go negative
      iris = Math.max(0, Math.min(1, (now - irisAt) / (still ? 250 : 750))); const e = 1 - Math.pow(1 - iris, 3), R = e * Math.hypot(VW, VH);
      bc.fillStyle = '#030405'; bc.beginPath(); bc.rect(0, 0, VW, VH); bc.arc(Math.round(me.x - cx), Math.round(me.y - 10 - cy), Math.max(0, R), 0, TAU, true); bc.fill('evenodd');
      if (iris < .35) { bc.globalAlpha = 1 - iris / .35; bc.fillRect(0, 0, VW, VH); bc.globalAlpha = 1; }
    }
    ctx.imageSmoothingEnabled = false; ctx.drawImage(buf, 0, 0, VW * S, VH * S);
    const say = opt.chat && iris >= 1 ? opt.chat() : null; if (say) speech(say, cx, cy);
    raf = requestAnimationFrame(frame);
  }
  // the routine "something's here" cues, drawn on the thing itself (positions are in the prop's own pixels)
  const CUE_AT = { amber: [.78, .12], float: [.92, .55], tag: [.07, .42], note: [.66, .22] };
  function drawCue(p, cx, cy, T) {
    const [fx, fy] = CUE_AT[p.cue], x = Math.round(p.x + p.w * fx - cx), y = Math.round(p.y + p.h * fy - cy), bob = still ? 0 : Math.round(Math.sin(T * 2.4 + p.x) * 1);
    if (p.cue === 'amber') { bc.drawImage(AMBER_SMALL, x - 3, y - 3 + bob); const tw = (T * .7 + p.x) % 1.6; if (tw < .3 && !still) { bc.fillStyle = '#fff6d8'; bc.fillRect(x + 2, y - 6, 1, 3); bc.fillRect(x + 1, y - 5, 3, 1); } }
    else if (p.cue === 'float') { bc.drawImage(CUE_FLOAT, x - 1, y - 4 + bob); const r = still ? 4 : 2 + ((T * 4) % 6); bc.globalAlpha = still ? .4 : Math.max(0, 1 - r / 8) * .6; bc.strokeStyle = '#cfe8ff'; bc.lineWidth = 1; bc.beginPath(); bc.ellipse(x + .5, y + 1.5, r, r * .4, 0, 0, TAU); bc.stroke(); bc.globalAlpha = 1; }
    else if (p.cue === 'tag') bc.drawImage(CUE_TAG, x - 2 + (still ? 0 : Math.round(Math.sin(T * 1.8) * .8)), y);
    else if (p.cue === 'note') bc.drawImage(CUE_NOTE, x - 2, y - (still ? 0 : Math.floor(T * 1.3 + p.x) % 4 === 0 ? 1 : 0));
  }
  // a cream speech bubble over whoever is talking, in the game's own font at full size
  function speech(say, cx, cy) {
    const p = world.props.find(q => q.npc === say.who && !q.hidden); if (!p) return;
    const fs = S < 3 ? 17 : 20, maxW = Math.min(260, VW * S * .62), pad = 8;
    ctx.font = fs + "px 'Jersey 20', system-ui, sans-serif"; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    const lines = []; let cur = ''; for (const w of String(say.text).split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW - pad * 2 && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur);
    const lh = Math.round(fs * 1.05), bw = Math.ceil(Math.max(...lines.map(l => ctx.measureText(l).width)) + pad * 2), bh = lines.length * lh + pad * 2 - 4;
    const hx = (p.x + p.w / 2 - cx) * S; let bx = Math.round(hx - bw / 2), by = Math.round((p.y - cy) * S - bh - 14); const below = by < 6; if (below) by = Math.round((p.foot - cy) * S + 10);
    bx = Math.max(6, Math.min(VW * S - bw - 6, bx));
    ctx.globalAlpha = Math.min(1, (say.t || 1) * 5);
    ctx.fillStyle = '#1a1208'; ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4); ctx.fillStyle = '#fff4d8'; ctx.fillRect(bx, by, bw, bh);
    const tx = Math.max(bx + 6, Math.min(bx + bw - 12, Math.round(hx - 3))); ctx.fillStyle = '#1a1208'; if (below) ctx.fillRect(tx - 2, by - 8, 10, 6); else ctx.fillRect(tx - 2, by + bh + 2, 10, 6); ctx.fillStyle = '#fff4d8'; if (below) ctx.fillRect(tx, by - 6, 6, 6); else ctx.fillRect(tx, by + bh, 6, 6);
    ctx.fillStyle = '#2a1c10'; lines.forEach((l, i) => ctx.fillText(l, bx + pad, by + pad - 2 + i * lh));
    ctx.globalAlpha = 1;
  }
  const hc = {}, wc = {}, mc = {}; const haloOf = r => hc[r] || (hc[r] = px(r * 2, r * 2, (c, dot) => { for (let y = 0; y < r * 2; y++) for (let x = 0; x < r * 2; x++) { const d = Math.hypot(x + .5 - r, y + .5 - r) / r; if (d < 1) dot(x, y, 'rgba(0,0,0,' + (Math.ceil((1 - d) * 5) / 5).toFixed(2) + ')'); } }));
  const mistWisp = r => mc[r] || (mc[r] = px(r * 2, r * 2, c => { for (let y = 0; y < r * 2; y += 2) for (let x = 0; x < r * 2; x += 2) { const d = Math.hypot(x + 1 - r, y + 1 - r) / r; if (d < 1) { c.fillStyle = 'rgba(70,86,100,' + (Math.ceil((1 - d) * 3) / 3 * .22).toFixed(3) + ')'; c.fillRect(x, y, 2, 2); } } }));
  const warmOf = (r, col = WARM) => wc[r + '' + col] || (wc[r + '' + col] = halo(r, col, 4));
  raf = requestAnimationFrame(frame);
  const stationAt = s => world.props.find(p => p.npc === s && !p.hidden) || world.props.find(p => p.npc === s) || world.props.find(p => p.station === s);
  return {
    active: v => { on = v; if (!v) { for (const k in keys) keys[k] = false; joy = null; } else { resize(); } if (v && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } },
    enter: at => { if (opt.board) { const rp = world.props.find(q => q.station === 'records'); if (rp) rp.frames = [recordsArt(opt.board())]; } syncPlaces(true); for (const mi of mists) mi.a = placeOpen(mi.key) && (!opt.lifting || !opt.lifting(mi.key)) ? 0 : 1; iris = 0; irisAt = performance.now(); focus = null; cam = null; me.ghosts = []; me.trail = []; me.sitting = 0; flies = []; if (ui.rest) ui.rest(false); const p = at && stationAt(at); if (p) { me.x = p.x + p.w / 2 - 14; me.y = p.foot + 16; } else { me.x = world.spawn[0]; me.y = world.spawn[1]; } },
    moveTo: (tx, ty) => { me.x = tx * 16; me.y = ty * 16; me.trail = []; me.ghosts = []; focus = null; }, // dev only: put your bug somewhere
    focusOn: s => { if (!s) { focus = null; return; } if (Array.isArray(s)) { focus = [s[0] * 16, s[1] * 16]; return; } const p = stationAt(s); focus = p ? [p.x + p.w / 2, p.y + p.h / 2] : null; },
    moveTo: (tx, ty, face) => { me.x = tx * 16; me.y = ty * 16; me.trail = []; me.ghosts = []; if (face) me.face = face; }, // tiles
    // sit beside Pell: the UI fades out, the camera settles on the pond, and fireflies come out to play until you move
    sit: () => { frog = null; frogDone = false; me.x = world.seat[0]; me.y = world.seat[1]; me.face = 1; me.sitting = .001; me.trail = []; focus = [world.pondPlay[0] - 20, world.pondPlay[1] + 30]; flies = Array.from({ length: 7 }, (_, i) => ({ p: (i >> 1) * 2.1, o: i * 1.3, s: 1.6 + (i % 3) * .5, r: 6 + (i % 2) * 6 + (i % 3) * 2, x: world.pondPlay[0], y: world.pondPlay[1], gone: 0 })); if (ui.rest) ui.rest(true); },
    get sitting() { return !!me.sitting; },
    npcAt: who => { const p = world.props.find(q => q.npc === who && !q.hidden); return p ? [p.x + p.w / 2, p.foot] : null; }, sync: () => syncPlaces(true),
    step: ms => { const r = raf; frameInner(performance.now() + (ms || 0)); cancelAnimationFrame(raf); raf = r; }, get flyCount() { return flies.length; }, get focus() { return focus; }, // for automated checks
    goto: (tx, ty) => { me.x = tx * 16; me.y = ty * 16; }, setBug: b => { me.bug = b; },
    pause: v => { paused = v; for (const k in keys) keys[k] = false; joy = null; }, get near() { return near; }, get me() { return me; }, get irisDone() { return iris >= 1; },
  };
}
// the names the design page still uses
const makeHollow = makeHaven, mountHollow = mountHaven;

// the whole Haven in one still picture, lit the same way as the walkable version
function hollowOverview() {
  const w = makeHaven(), M = px(w.W, w.H, () => {}), c = M.getContext('2d');
  c.drawImage(w.ground, 0, 0);
  for (const p of [...w.props].filter(q => !q.spot || q.spot === 'home').sort((a, b) => a.foot - b.foot)) { if (p.solid !== false) { c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(Math.round(p.x + p.w / 2), Math.round(p.foot - 2), Math.round(p.w * .4), 4, 0, 0, TAU); c.fill(); } c.drawImage(p.frames[0], p.x, p.y); if (p.perch) { const im = BUGS[p.perch][0]; c.drawImage(im, Math.round(p.x + p.w / 2 - im.width / 2), p.y - im.height + 5); } }
  c.drawImage(BUGS.firefly[0], w.spawn[0] - 8, w.spawn[1] - 16);
  for (const [x, y, ww, hh] of w.mist) c.drawImage(mistPatch(ww, hh), x, y);
  const lights = w.props.filter(p => p.light).map(p => p.light);
  const dark = px(w.W, w.H, dc => { dc.fillStyle = 'rgba(4,8,14,.5)'; dc.fillRect(0, 0, w.W, w.H); dc.globalCompositeOperation = 'destination-out'; for (const [lx, ly, r] of lights) dc.drawImage(px(r * 2, r * 2, (hc, dot) => { for (let y = 0; y < r * 2; y++) for (let x = 0; x < r * 2; x++) { const d = Math.hypot(x + .5 - r, y + .5 - r) / r; if (d < 1) dot(x, y, 'rgba(0,0,0,' + (Math.ceil((1 - d) * 5) / 5).toFixed(2) + ')'); } }), lx - r, ly - r); });
  c.drawImage(dark, 0, 0); c.globalCompositeOperation = 'lighter';
  for (const [lx, ly, r, col] of lights) { const rr = Math.round(r * .62); c.globalAlpha = .9; c.drawImage(halo(rr, col || WARM, 4), lx - rr, ly - rr); }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  return M;
}
// the Haven's residents, for the dialogue box portraits
const NPC_ART = { glim: GLIM, shellby: SHELLBY, wick: WICK, pell: PELL, taper: TAPER, thatch: BUGS.beetle };

const MOON = I(14, 14, g => { ell(g, 7, 7, 6.6, 6.6, 'M'); ell(g, 8.6, 8.4, 1.6, 1.4, 'c'); ell(g, 4.6, 9.8, 1.1, 1, 'c'); put(g, 9, 4, 'c'); }, { M: ['#3e3a5e', '#6e6a96', '#bcb6dc', '#e4e0f4', '#fffdf4'], c: '#9a94c0' });
// a picture for each place the unlock reveals can show
const PLACE_ART = { armory: GLOWWORKS[0], roost: BIG_SHROOMS[1], market: MARKET_OPEN[0], pond: JETTY, road: ERRAND_BOARD, daily: MOONSTONE[0] };

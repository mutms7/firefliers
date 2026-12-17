// ---------- characters ----------
const WING = 'rgba(220,240,255,.55)', WINGS = ['#3a4a5e', '#6a8098', '#a8bfd4', '#d4e4f0', '#f6fbff']; // pale, opaque wings read better than see-through ones on a dark floor
const bugPal = {
  firefly: { W: WINGS, G: ['#8a6a10', '#d8a820', '#ffe066', '#fff3a0', '#ffffe0'], B: ['#1a1028', '#2b2140', '#3d2f5a', '#56447a', '#7a68a0'], H: ['#120a1e', '#20163a', '#2b2140', '#3d2f5a', '#56447a'], e: '#ffffff', w: WING, a: '#4a3a6a', l: '#2b2140' },
  moth: { W: ['#2a3466', '#4a6aa0', '#8fb0e0', '#c4dcff', '#eef6ff'], B: ['#3a4a7a', '#6a84b8', '#a6c4ec', '#d6e8ff', '#ffffff'], H: ['#1e2a50', '#2e3e70', '#4a5e98', '#6a84b8', '#a6c4ec'], e: '#0e1430', a: '#8fb0e0', l: '#2e3e70' },
  beetle: { S: ['#4a0f3a', '#8a1f6a', '#d84aa8', '#ff7ad9', '#ffd0f0'], B: ['#2a0a22', '#4a1a3e', '#6a2a5a', '#8a4a7a', '#b07aa0'], H: ['#1e0818', '#36122c', '#4a1a3e', '#6a2a5a', '#8a4a7a'], e: '#ffffff', k: '#ffd0f0', a: '#6a2a5a', l: '#36122c' },
  lantern: { W: WINGS, G: ['#1e5a20', '#3a9a3a', '#9dff8a', '#d4ffc8', '#ffffff'], B: ['#0e1e14', '#1a3424', '#264a32', '#3a6a48', '#5a9068'], H: ['#0a160e', '#14281a', '#1a3424', '#264a32', '#3a6a48'], d: '#1e5a20', e: '#ffffff', w: WING, a: '#3a6a48', l: '#14281a' },
  wasp: { W: WINGS, A: ['#5a2a08', '#a8501a', '#ff9a4d', '#ffc890', '#fff0d8'], B: ['#1e1208', '#3a2410', '#5a3a1a', '#7a5228', '#a07040'], H: ['#140c06', '#2a1a0c', '#3a2410', '#5a3a1a', '#7a5228'], d: '#2a1208', s: '#2a1208', e: '#ffffff', w: WING, a: '#5a3a1a', l: '#2a1a0c' },
};
const bugRows = {
  firefly: [['....WW..........', '...WWWW....a..a.', '..WWWWWW....aa..', '...WWWWWWBBHH...', 'GGGBBBBBBBHHHH..', 'GGGBBBBBBBHHeH..', 'GGGBBBBBBBHHHH..', '.GGGBBBBBBHHH...', '....l..l..l.....', '...l..l..l......'],
    ['................', '...........a..a.', '............aa..', '.........BBHH...', 'GGGBBBBBBBHHHH..', 'GGGBBWWWWWHHeH..', 'GGGBWWWWWWWHHH..', '.GGGWWWWWWWHH...', '....WWWWW.l.....', '...l..l..l......']],
  moth: [['..WWWW..........', '.WWWWWWW...a..a.', 'WWWWWWWWW...aa..', '.WWWWWWWWWBHH...', '..BBBBBBBBHHHH..', '.BBBBBBBBBHHeH..', '..BBBBBBBBHHHH..', '...BBBBBBBHHH...', '....l..l..l.....', '...l..l..l......'],
    ['................', '...........a..a.', '............aa..', '..........BHH...', '..BBBBBBBBHHHH..', '.BBBWWWWWWHHeH..', '..WWWWWWWWWHHH..', '.WWWWWWWWWHHH...', 'WWWWWWWl..l.....', '.WWWWl..l.......']],
  beetle: [['................', '....SSSSS...a.a.', '..SSSkSSSSS..a..', '.SSSSSSSkSSHH...', 'SSkSSSSSSSSHHH..', 'SSSSSSkSSSSHeH..', 'SSSSSSSSSSHHHH..', '.BBBBBBBBBHHH...', '..l..l..l..l....', '.l..l..l..l.....'],
    ['................', '....SSSSS...a.a.', '..SSSkSSSSS..a..', '.SSSSSSSkSSHH...', 'SSkSSSSSSSSHHH..', 'SSSSSSkSSSSHeH..', 'SSSSSSSSSSHHHH..', '.BBBBBBBBBHHH...', '.l..l..l..l.....', '..l..l..l..l....']],
  lantern: [['....WW..........', '...WWWW....a..a.', '..WWWWWW....aa..', 'GGGGWWWWWBBHH...', 'GGGGGBBBBBHHHH..', 'GGdGGBBBBBHHeH..', 'GGGGGBBBBBHHHH..', 'GGGG.BBBBBHHH...', '....l..l..l.....', '...l..l..l......'],
    ['................', '...........a..a.', '............aa..', 'GGGG.....BBHH...', 'GGGGGBBBBBHHHH..', 'GGdGGWWWWWHHeH..', 'GGGGWWWWWWWHHH..', 'GGGGWWWWWWWHH...', '....WWWWW.l.....', '...l..l..l......']],
  wasp: [['....WW..........', '...WWWW....a..a.', '..WWWWWW....aa..', '...WWWWWWBBHH...', 'sAAdAAdBBBHHHH..', '.AAdAAdBBBHHeH..', '..AdAAdBBBHHHH..', '...AAAABBBHHH...', '.......l.l.l....', '......l.l.l.....'],
    ['................', '...........a..a.', '............aa..', '.........BBHH...', 'sAAdAAdBBBHHHH..', '.AAdAAWWWWWHeH..', '..AdAWWWWWWWHH..', '...AAWWWWWWWH...', '.....WWWWW.l....', '......l.l.l.....']],
};
const BUGS = {}; for (const k in bugRows) BUGS[k] = bugRows[k].map(f => bake(bugPal[k], f));
// the face when your attack lands: the eye squeezes into a happy ^ and a pink blush shows under it
const joyRows = f => f.map((r, y) => { const a = r.split(''); if (y === 4) a[12] = 'e'; if (y === 5) { a[11] = 'e'; a[12] = 'H'; a[13] = 'e'; } if (y === 6) a[11] = 'p'; return a.join(''); });
const BUGS_JOY = {}; for (const k in bugRows) BUGS_JOY[k] = bugRows[k].map(f => bake({ ...bugPal[k], p: '#ff8ab4' }, joyRows(f)));
const BUG_NAMES = { firefly: 'Firefly', moth: 'Moth', beetle: 'Beetle', lantern: 'Lantern', wasp: 'Wasp' };

// Old Glim: an old moth peddler with a jar-pack and a lantern on a staff
function glimRows(f) {
  const g = fromRows([
    '............a...a...', '...........a.a.a.a..', '............aa.aa...', '.............HHH....', '............HHHHH...', '...........HHHeeH..t', '...........HHHHpH..t',
    '..JJJ.......FFFF...t', '.JjJjJ....FFFFFFF..t', '.JJJJJJ..CCCCCCCC.LL', '.JjJjJJCCCCCCCCChhLg', '.JJJJJJCCCCCCCCC.tLL', '..JJJJCCCCCCCCCC..t.',
    '......CCCCCCCCCC..t.', '.....CCCCcCCCCCC..t.', '.....CCCCCCCCcCC..t.', '....CCCcCCCCCCCC..t.', '....CCCCCCCCCCCC..t.', '...CCCCCCCcCCCCC..t.',
    '...CCCCCCCCCCCCC..t.', '....CCCCCCCCCCC...t.', '.....ll....ll.....t.', '.....ll....ll.....t.', '....lll...lll.......']);
  if (f === 1) { g[10][19] = 'k'; g[0] = fromRows(['...........a...a....'])[0]; g[1] = fromRows(['..........a.a.a.a...'])[0]; replace(g, 'j', 'k'); }
  if (f === 2) { g[6][15] = 'm'; g[5][14] = 'e'; } // talking: mouth open
  return g;
}
const GLIM_PAL = { H: P.cream, e: '#1a1208', p: '#fff4d8', m: '#3a1a10', F: ['#6a6a7a', '#a0a0b0', '#d8d8e6', '#f4f4ff', '#ffffff'], C: P.teal, c: '#7ad0b8', J: P.glass, j: '#ffd86a', k: '#fff6c0', L: P.brass, g: '#fff3a0', t: '#4a2a16', h: '#c8aa7a', a: '#8a7050', l: '#2a2018' };
const GLIM = [0, 1, 2].map(f => bake(GLIM_PAL, glimRows(f)));
const GLIM_PORTRAIT = (() => { const g = glimRows(2).slice(0, 13).map(r => r.slice(7, 20)); return bake(GLIM_PAL, g); })();

// Shellby: a snail who runs a shop out of her shell (Mushroom Market, locked for now)
function shellbyRows(f) {
  const g = pg(30, 22);
  ell(g, 12.5, 9.5, 9.5, 9, 'S');
  for (let t = 0; t < 2.6 * TAU; t += .05) { const rr = 8.5 - t * .5; if (rr < 1) break; put(g, Math.round(12.5 + Math.cos(t) * rr), Math.round(9.5 + Math.sin(t) * rr * .95), 'd'); }
  rect(g, 9, 11, 13, 17, 'W'); rect(g, 10, 12, 12, 16, 'w'); put(g, 12, 14, 'k'); // a little door
  rect(g, 15, 5, 17, 7, 'y'); // lit window
  ell(g, 15, 19.5, 15, 2.6, 'B'); rect(g, 22, 13, 27, 19, 'B'); ell(g, 25, 13.5, 3.5, 3, 'B');
  line(g, 24, 11, 23, f ? 3 : 4, 'b'); line(g, 27, 11, 28, f ? 4 : 3, 'b'); put(g, 23, f ? 2 : 3, 'e'); put(g, 28, f ? 3 : 2, 'e');
  put(g, 26, 15, 'm'); put(g, 27, 15, 'm');
  rect(g, 5, 0, 19, 0, 'A'); for (let x = 5; x <= 19; x++) if (x % 3 === 0) put(g, x, 1, 'A'); // awning over the shell
  return g;
}
const SHELLBY_PAL = { S: ['#3a2410', '#6a4420', '#a8703a', '#d8a060', '#ffd8a0'], d: '#4a2c12', W: P.wood, w: '#2a160c', k: '#ffd27a', y: '#ffd86a', B: ['#2a3a24', '#4a6a3a', '#7a9a5a', '#a8c47a', '#d8eaa8'], b: '#4a6a3a', e: '#1a1208', m: '#2a3a24', A: ['#3a1a10', '#8a3a1a', '#c86a30', '#f0a050', '#ffd090'] };
const SHELLBY = [0, 1].map(f => bake(SHELLBY_PAL, shellbyRows(f)));

// Wick: a young firefly with big round glasses who keeps the Records. Frame 1 flaps and glows brighter.
function wickRows(f) {
  const g = pg(18, 22);
  line(g, 7, 4, 5, 0, 'a'); line(g, 10, 4, 12, 0, 'a');
  ell(g, 2.6, 11, 2.4, f ? 2.6 : 4, 'W'); ell(g, 15.4, 11, 2.4, f ? 2.6 : 4, 'W');
  ell(g, 9, 13.5, 4.6, 4, 'B'); ell(g, 9, 18.6, 4, 3.2, 'G');
  ell(g, 9, 7, 5, 4.4, 'H');
  for (const cx of [6.6, 11.4]) { ell(g, cx, 7, 2.2, 2.2, 'o'); ell(g, cx, 7, 1.3, 1.3, 'l'); }
  put(g, 9, 7, 'o'); put(g, 7, 7, 'e'); put(g, 12, 7, 'e'); put(g, 8, 10, 'm'); put(g, 9, 10, 'm');
  rect(g, 12, 12, 16, 16, 'P'); line(g, 12, 12, 16, 12, 'p'); line(g, 12, 16, 16, 16, 'p'); for (const y of [13, 14, 15]) line(g, 13, y, 15, y, y === 14 ? 'q' : 'P');
  return g;
}
const WICK = [0, 1].map(f => bake({ a: '#4a3a6a', W: WINGS, B: ['#1a1028', '#2b2140', '#3d2f5a', '#56447a', '#7a68a0'], H: ['#120a1e', '#20163a', '#2b2140', '#3d2f5a', '#56447a'],
  G: f ? ['#d8a820', '#ffe066', '#fff3a0', '#ffffe0', '#ffffff'] : ['#8a6a10', '#d8a820', '#ffe066', '#fff3a0', '#ffffe0'], o: '#d8a03a', l: '#cfe8ff', e: '#120a1e', m: '#7a68a0', P: P.cream, p: '#8a7050', q: '#4a3a2a' }, wickRows(f)));
// Pell: a sleepy frog who sits by the pond and fishes for the stars reflected in it. The line sways between frames.
function pellRows(f) {
  const g = pg(30, 22);
  ell(g, 6, 17, 4.6, 3.4, 'F'); ell(g, 11, 14, 8.6, 6.4, 'F'); ell(g, 15, 9, 7, 5, 'F');
  for (const cx of [12, 18]) { ell(g, cx, 5, 2.6, 2.5, 'F'); put(g, cx, 5, 'e'); put(g, cx - 1, 5, 'e'); line(g, cx - 2, 4, cx + 1, 4, 'K'); } // heavy lids
  ell(g, 13.5, 16, 5, 4, 'b'); line(g, 15, 11, 21, 10, 'm'); put(g, 20, 8, 'c'); put(g, 21, 9, 'c');
  ell(g, 18.5, 18.5, 2.6, 2, 'F'); ell(g, 7, 20, 4, 1.6, 'F');
  line(g, 19, 15, 28, 1, 'r'); line(g, 28, 1, f ? 29 : 28, 21, 's');
  return g;
}
const PELL = [0, 1].map(f => bake({ F: ['#12301e', '#245a2e', '#3c8a3e', '#6ab85a', '#b0e890'], e: '#1a1208', K: '#245a2e', b: '#d8d0a0', m: '#12301e', c: '#e8a0a0', r: '#8f5c36', s: '#9ab0c4' }, pellRows(f)));
// Pell asleep at his post: lids shut, rod propped, and a small "z" drifting up off him
const PELL_SLEEP = [0, 1].map(f => { const g = pellRows(0); for (const cx of [12, 18]) { put(g, cx, 5, 'K'); put(g, cx - 1, 5, 'K'); line(g, cx - 2, 6, cx + 1, 6, 'm'); }
  const z = f ? [[23, 2], [24, 2], [25, 2], [24, 3], [23, 4], [24, 4], [25, 4]] : [[22, 4], [23, 4], [24, 4], [23, 5], [22, 6], [23, 6], [24, 6]]; for (const [x, y] of z) put(g, x, y, 'z');
  return bake({ F: ['#12301e', '#245a2e', '#3c8a3e', '#6ab85a', '#b0e890'], K: '#245a2e', b: '#d8d0a0', m: '#12301e', c: '#e8a0a0', r: '#8f5c36', s: '#9ab0c4', z: '#cfe8ff' }, g); });
// Taper: Wick's big sister, home from the meadow. No glasses, a calmer face, and the blue tail she used to hate.
function taperRows(f) {
  const g = pg(18, 22);
  line(g, 7, 4, 4, 0, 'a'); line(g, 10, 4, 13, 0, 'a');
  ell(g, 2.6, 11, 2.4, f ? 2.6 : 4, 'W'); ell(g, 15.4, 11, 2.4, f ? 2.6 : 4, 'W');
  ell(g, 9, 13.5, 4.6, 4, 'B'); ell(g, 9, 18.6, 4, 3.2, 'G');
  ell(g, 9, 7, 5, 4.4, 'H');
  put(g, 7, 7, 'e'); put(g, 11, 7, 'e'); put(g, 7, 6, 'l'); put(g, 11, 6, 'l'); put(g, 8, 9, 'm'); put(g, 9, 9, 'm'); put(g, 10, 9, 'm');
  return g;
}
const TAPER = [0, 1].map(f => bake({ a: '#4a3a6a', W: WINGS, B: ['#1a1028', '#2b2140', '#3d2f5a', '#56447a', '#7a68a0'], H: ['#120a1e', '#20163a', '#2b2140', '#3d2f5a', '#56447a'],
  G: f ? ['#3a7ac0', '#7ac8ff', '#c8ecff', '#f0faff', '#ffffff'] : ['#1a3a6a', '#3a7ac0', '#7ac8ff', '#c8ecff', '#f0faff'], l: '#cfe8ff', e: '#120a1e', m: '#7a68a0' }, taperRows(f)));

// the fireflies that trail behind you, and a lost one waiting to be rescued
const FIREFLY = [0, 1].map(f => bake({ G: ['#8a6a10', '#d8a820', '#ffe066', '#fff3a0', '#ffffe0'], w: WING, b: '#3d2f5a' }, f ? ['.w.w.', 'bGGG.', '.GGG.'] : ['ww.ww', 'bGGG.', '.GGG.'], '#1a1208'));
const STRAY = [0, 1].map(f => px(9, 9, (c, dot) => { const pts = f ? [[4, 0], [0, 4], [8, 4], [4, 8]] : [[1, 1], [7, 1], [1, 7], [7, 7]]; for (const [x, y] of pts) dot(x, y, 'rgba(255,233,160,.7)'); c.drawImage(FIREFLY[f], 2, 2); }));

// ---------- cosmetics from Shellby's Market (and the Pond) ----------
// Trails recolour the fireflies that follow you. Each has a five-step ramp for the body, a glow and a rope colour.
const TRAIL_PAL = {
  gold: { G: ['#8a6a10', '#d8a820', '#ffe066', '#fff3a0', '#ffffe0'], glow: '#ffe9a0', rope: '255,215,106' },
  ember: { G: ['#7a2a08', '#c8501a', '#ff8a3a', '#ffc080', '#fff0d8'], glow: '#ffb070', rope: '255,140,70' },
  frost: { G: ['#1a4a6a', '#3a8ac0', '#7ad7ff', '#c8f0ff', '#ffffff'], glow: '#a8e8ff', rope: '140,210,255' },
  rose: { G: ['#6a1a4a', '#c84a8a', '#ff8ac4', '#ffc8e4', '#fff0f8'], glow: '#ffb0d8', rope: '255,140,200' },
  mint: { G: ['#1a5a4a', '#3aa088', '#7fd6c2', '#c0f4e8', '#f0fffa'], glow: '#b0f0e0', rope: '127,214,194' },
  violet: { G: ['#3a2070', '#6040b0', '#a888ff', '#d8c8ff', '#f8f0ff'], glow: '#c8b0ff', rope: '170,140,255' },
  star: { G: ['#3a4a7a', '#8aa0d8', '#e8f0ff', '#ffffff', '#ffffff'], glow: '#e8f0ff', rope: '220,230,255' },
  // Taper's Blue: blue bodies that still glow warm, like hers did
  taper: { G: ['#1a3a6a', '#3a7ac0', '#7ac8ff', '#c8ecff', '#f0faff'], glow: '#ffe2a8', rope: '150,200,255' },
};
const TRAILS = {}; for (const k in TRAIL_PAL) { const t = TRAIL_PAL[k]; TRAILS[k] = { frames: [0, 1].map(f => bake({ G: t.G, w: WING, b: '#3d2f5a' }, f ? ['.w.w.', 'bGGG.', '.GGG.'] : ['ww.ww', 'bGGG.', '.GGG.'], '#1a1208')), glow: t.glow, rope: t.rope }; }
// Prism walks through the others, one colour per firefly, shifting slowly
TRAILS.prism = { cycle: ['ember', 'gold', 'mint', 'frost', 'violet', 'rose'], frames: TRAILS.gold.frames, glow: '#ffe9a0', rope: '255,230,200' };
// Flares recolour the shape that burns when you close a ring: [fill rgb, edge rgb]
const FLARES = { gold: ['255,215,106', '255,240,190'], frost: ['120,200,255', '220,245,255'], ember: ['255,120,50', '255,210,170'], bloom: ['255,120,190', '255,215,235'], void: ['150,100,255', '225,210,255'], star: ['200,215,255', '255,255,255'],
  lamp: ['255,176,92', '255,248,228'], bluebell: ['110,150,240', '232,240,255'] };
// Hats sit on the bug's head. Drawn small, in the bug's own pixel size, with the same dark outline.
const HAT_ROWS = {
  acorn: [['..s..', '.CCC.', 'CcCcC', 'ccccc'], { C: ['#3a2410', '#6a4420', '#a8703a', '#d8a060', '#ffd8a0'], c: '#5a3418', s: '#3a2410' }],
  leaf: [['....L', '..LLL', '.LLL.', 'LLL..', 's....'], { L: P.leaf, s: '#2e5a32' }],
  daisy: [['w.w.w.w', 'wywywyw', 'GGGGGGG'], { w: '#fff6e8', y: '#ffd84a', G: P.leaf }],
  toad: [['..RRR..', '.RwRRR.', 'RRRRwRR', '.sssss.'], { R: P.red, w: '#fff6e8', s: '#e8dcc0' }],
  lamp: [['k....', 'k.LLL', 'kLyyL', '.LyyL', '..LLL'], { k: '#2a2018', L: P.brass, y: '#fff3a0' }],
  crown: [['y.y.y', 'YYYYY', 'YrYbY'], { y: '#fff3a0', Y: ['#6a4a08', '#b88a18', '#ffd84a', '#fff0a0', '#ffffff'], r: '#e8604c', b: '#7ad7ff' }],
  moon: [['..MM', '.M..', 'M...', 'M...', '.M..', '..MM'], { M: ['#3e3a5e', '#6e6a96', '#bcb6dc', '#e4e0f4', '#fffdf4'] }],
  // Thatch's Travelling Pack: a canvas bundle with a strap, the kind Shellby used to carry the whole Market in
  pack: [['.sss.', 'sCCCs', 'CcCcC', 'CCCCC'], { C: ['#3a2a18', '#6a5030', '#a88a5a', '#d8c08a', '#fff0c8'], c: '#5a4024', s: '#2a160c' }],
};
const HATS = {}; for (const k in HAT_ROWS) { const [r, pal] = HAT_ROWS[k], img = bake(pal, r); HATS[k] = { img, flip: flipX(img) }; }
// where a hat sits on a bug sprite (in the baked sprite's pixels): centred over the head, its brim on the head's top row
const HAT_AT = (bugImg, hat, flipped) => { const cx = flipped ? bugImg.width - 13 : 13; return [cx - hat.width / 2, 5 - hat.height]; };
// the "!" over a resident or a board with something new to say
const BUBBLE = bake({ c: '#fff4d8', y: '#b8401a', k: '#3a2410' }, ['.ccccc.', 'cccyccc', 'cccyccc', 'cccyccc', 'ccccccc', 'cccyccc', '.ccccc.', '..cc...', '..c....'], '#1a1208');
// the "..." over a resident with a story to tell you tonight
const BUBBLE_DOTS = bake({ c: '#fff4d8', y: '#b8401a' }, ['.ccccc.', 'ccccccc', 'cycycyc', 'ccccccc', '.ccccc.', '..cc...', '..c....'], '#1a1208');
// quiet cues on the things themselves, for anything routine: a float bobbing at the jetty, a price tag on the Market,
// a fresh note pinned to the errand board (the Records board uses a glint of amber)
const CUE_FLOAT = bake({ r: '#e8604c', w: '#fff4d8', k: '#3a2410' }, ['.k.', 'rrr', 'rrr', 'www', '.w.'], '#1a1208');
const CUE_TAG = bake({ r: '#c8402f', R: '#e8604c', s: '#d8d0b0', h: '#3a1a10' }, ['..s..', '..s..', '.RRR.', 'RRhRR', 'RRRRR', 'rrrrr'], '#1a1208');
const CUE_NOTE = bake({ p: '#fff4d8', l: '#c8bca0', r: '#e8604c' }, ['..r..', 'ppppp', 'plllp', 'ppppp', 'plllp', 'ppppp'], '#3a2410');
const trailOf = id => TRAILS[id] || TRAILS.gold;
// which colour the i-th firefly of a trail is at time t (Prism shifts through its colours)
const trailAt = (tr, i, t) => tr.cycle ? TRAILS[tr.cycle[(i + Math.floor(t * .6)) % tr.cycle.length]] : tr;

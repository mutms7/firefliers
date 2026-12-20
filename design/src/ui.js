// ---------- UI kit: pixel 9-slice pieces, turned into data URIs and used by real HTML controls ----------
const U = 3; // one art pixel = 3 CSS pixels
const uri = cv => cv.toDataURL();
// a framed slab: outline, inner bevel, and optional corner brackets in an accent colour
function frame(w, h, o) {
  return px(w, h, (c, dot, box) => {
    box(0, 0, w, h, o.outline); box(1, 1, w - 2, h - 2, o.fill);
    if (o.hi) { box(1, 1, w - 2, 1, o.hi); box(1, 1, 1, h - 2, o.hi); } if (o.lo) { box(1, h - 2, w - 2, 1, o.lo); box(w - 2, 1, 1, h - 2, o.lo); }
    if (o.bevel) box(1, h - 1 - o.bevel, w - 2, o.bevel, o.lo);
    if (o.corner) for (const [x, y, sx, sy] of [[1, 1, 1, 1], [w - 2, 1, -1, 1], [1, h - 2, 1, -1], [w - 2, h - 2, -1, -1]]) { dot(x, y, o.corner); dot(x + sx, y, o.corner); dot(x + 2 * sx, y, o.corner); dot(x, y + sy, o.corner); dot(x, y + 2 * sy, o.corner); }
    if (o.notch) { dot(0, 0, 'rgba(0,0,0,0)'); c.clearRect(0, 0, 1, 1); c.clearRect(w - 1, 0, 1, 1); c.clearRect(0, h - 1, 1, 1); c.clearRect(w - 1, h - 1, 1, 1); }
  });
}
const KIT = {
  panel: frame(12, 12, { outline: '#030405', fill: '#10161a', hi: '#263030', lo: '#070a0b', corner: '#d8d2c2' }),
  panelGold: frame(12, 12, { outline: '#030405', fill: '#141410', hi: '#3a3220', lo: '#070605', corner: '#f2c14e' }),
  // buttons: 10x10, 3px slices; the bottom bevel moves to the top when pressed
  btn: frame(10, 10, { outline: '#1d1404', fill: '#f0b848', hi: '#fff3c8', lo: '#b4741c', bevel: 2, notch: 1 }),
  btnHover: frame(10, 10, { outline: '#1d1404', fill: '#ffcc60', hi: '#ffffff', lo: '#c8862a', bevel: 2, notch: 1 }),
  btnDown: frame(10, 10, { outline: '#1d1404', fill: '#d89a30', hi: '#8a5a10', lo: '#d89a30', notch: 1 }),
  btnOff: frame(10, 10, { outline: '#0a0c0d', fill: '#2a2e30', hi: '#3a4042', lo: '#1a1e20', bevel: 2, notch: 1 }),
  stone: frame(10, 10, { outline: '#030405', fill: '#1a2122', hi: '#3a4746', lo: '#0c1011', bevel: 2, notch: 1 }),
  stoneHover: frame(10, 10, { outline: '#030405', fill: '#24302f', hi: '#5a6a68', lo: '#121818', bevel: 2, notch: 1 }),
  stoneDown: frame(10, 10, { outline: '#030405', fill: '#141a1b', hi: '#0c1011', lo: '#141a1b', notch: 1 }),
  danger: frame(10, 10, { outline: '#1a0404', fill: '#c8402f', hi: '#ff9a80', lo: '#7a1a14', bevel: 2, notch: 1 }),
  dangerHover: frame(10, 10, { outline: '#1a0404', fill: '#e05440', hi: '#ffc0a8', lo: '#8a2018', bevel: 2, notch: 1 }),
  mint: frame(10, 10, { outline: '#05201a', fill: '#5cbaa4', hi: '#d0fff2', lo: '#2e7a68', bevel: 2, notch: 1 }),
  tab: frame(10, 10, { outline: '#030405', fill: '#10161a', hi: '#3a4746', lo: '#10161a', notch: 1 }),
  tabOff: frame(10, 10, { outline: '#030405', fill: '#0a0e10', hi: '#1a2122', lo: '#0a0e10', notch: 1 }),
  inset: frame(8, 8, { outline: '#030405', fill: '#06090a', hi: '#020303', lo: '#1e2626' }), // grooves for sliders, bars and inputs
  key: frame(9, 10, { outline: '#030405', fill: '#d8d2c2', hi: '#ffffff', lo: '#8d9491', bevel: 2, notch: 1 }),
  bossBar: frame(10, 8, { outline: '#030405', fill: '#06090a', hi: '#020303', lo: '#1e2626', corner: '#d8d2c2' }),
  tip: frame(8, 8, { outline: '#030405', fill: '#1a1a14', hi: '#3a3220', lo: '#0a0a08' }),
  toast: frame(12, 10, { outline: '#030405', fill: '#141410', hi: '#3a3220', lo: '#070605', corner: '#f2c14e' }),
};
// small single images
const IMG = {
  knob: bake({ L: P.brass, g: '#fff3a0', k: '#3a2208' }, ['.LLL.', 'LLLLL', 'LgggL', 'LgggL', 'LgggL', 'LLLLL', '.k.k.']),
  toggleOff: px(22, 12, (c, dot, box) => { c.drawImage(frame(22, 12, { outline: '#030405', fill: '#06090a', hi: '#020303', lo: '#1e2626' }), 0, 0); box(2, 2, 8, 8, '#465150'); box(2, 2, 8, 1, '#8d9491'); box(2, 9, 8, 1, '#283030'); box(14, 5, 4, 2, '#283030'); }),
  toggleOn: px(22, 12, (c, dot, box) => { c.drawImage(frame(22, 12, { outline: '#030405', fill: '#1e4a40', hi: '#123028', lo: '#2e7a68' }), 0, 0); box(12, 2, 8, 8, '#f0b848'); box(12, 2, 8, 1, '#fff3c8'); box(12, 9, 8, 1, '#b4741c'); box(15, 5, 2, 2, '#fff3c8'); box(4, 5, 4, 2, '#7fd6c2'); }),
  boxOff: frame(11, 11, { outline: '#030405', fill: '#06090a', hi: '#020303', lo: '#2a3434' }),
  boxOn: px(11, 11, c => { c.drawImage(frame(11, 11, { outline: '#030405', fill: '#06090a', hi: '#020303', lo: '#2a3434' }), 0, 0); c.drawImage(ICO.check, 1, 1, 9, 9); }),
  radioOff: bake({ o: '#2a3434', i: '#06090a' }, ['..ooooo..', '.oiiiiio.', 'oiiiiiiio', 'oiiiiiiio', 'oiiiiiiio', 'oiiiiiiio', 'oiiiiiiio', '.oiiiiio.', '..ooooo..']),
  radioOn: bake({ o: '#2a3434', i: '#06090a', g: '#f0b848', w: '#fff3c8' }, ['..ooooo..', '.oiiiiio.', 'oiigggiio', 'oiggwggio', 'oigggggio', 'oigggggio', 'oiigggiio', '.oiiiiio.', '..ooooo..']),
  pipOn: bake({ A: P.amber }, ['..A..', '.AAA.', 'AAAAA', '.AAA.', '..A..']),
  pipOff: bake({ o: '#465150', i: '#06090a' }, ['..o..', '.oio.', 'oiiio', '.oio.', '..o..'], '#030405'),
  arrowDown: bake({ w: '#e9e4d6' }, ['wwwww', '.www.', '..w..'], null),
  tipPoint: bake({ f: '#1a1a14' }, ['fffff', '.fff.', '..f..'], '#030405'),
  scrollThumb: frame(6, 10, { outline: '#030405', fill: '#465150', hi: '#8d9491', lo: '#283030' }),
  cursor: bake({ w: '#e9e4d6', g: '#ffe066' }, ['w.......', 'ww......', 'wgw.....', 'wggw....', 'wgggw...', 'wggggw..', 'wgggggw.', 'wggwwww.', 'ww.w....', 'w...w...', '....w...'], '#030405'),
};
// the CSS that turns those images into a working kit
function kitCSS() {
  const b = (img, slice) => 'border-style:solid;border-image:url(' + uri(img) + ') ' + slice + ' fill / ' + (slice * U) + 'px stretch;image-rendering:pixelated;';
  return `
  .k-btn{font:inherit;font-size:20px;font-weight:400;letter-spacing:.06em;text-transform:uppercase;color:#1d1404;padding:6px 18px 9px;${b(KIT.btn, 3)}background:none;cursor:pointer;min-height:42px}
  .k-btn:hover,.k-btn.is-hover{${b(KIT.btnHover, 3)}} .k-btn:active,.k-btn.is-down{${b(KIT.btnDown, 3)}padding:9px 18px 6px}
  .k-btn:disabled,.k-btn.is-off{${b(KIT.btnOff, 3)}color:#5d6563;cursor:not-allowed}
  .k-btn.stone{color:#e9e4d6;${b(KIT.stone, 3)}} .k-btn.stone:hover,.k-btn.stone.is-hover{${b(KIT.stoneHover, 3)}} .k-btn.stone:active,.k-btn.stone.is-down{${b(KIT.stoneDown, 3)}}
  .k-btn.danger{color:#fff0e8;${b(KIT.danger, 3)}} .k-btn.danger:hover,.k-btn.danger.is-hover{${b(KIT.dangerHover, 3)}}
  .k-btn.mint{color:#05201a;${b(KIT.mint, 3)}}
  .k-btn:focus-visible{outline:3px solid #e9e4d6;outline-offset:3px}
  .k-btn.icon{padding:6px 9px 9px;min-width:42px;display:inline-grid;place-items:center}
  .k-panel{${b(KIT.panel, 4)}padding:6px 8px} .k-panel.gold{${b(KIT.panelGold, 4)}}
  .k-inset{${b(KIT.inset, 3)}}
  .k-tabs{display:flex;gap:4px;margin-bottom:-3px;position:relative;z-index:1}
  .k-tab{font:inherit;color:#8d9491;padding:6px 14px 4px;${b(KIT.tabOff, 3)}border-bottom-width:0;background:none;cursor:pointer}
  .k-tab[aria-selected="true"]{color:#e9e4d6;${b(KIT.tab, 3)}border-bottom-width:0}
  .k-key{display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 6px 3px;font-size:18px;color:#1a1e20;${b(KIT.key, 3)}}
  .k-toggle{appearance:none;width:${22 * U}px;height:${12 * U}px;background:url(${uri(IMG.toggleOff)}) 0 0/100% 100%;image-rendering:pixelated;cursor:pointer;margin:0}
  .k-toggle:checked{background-image:url(${uri(IMG.toggleOn)})} .k-toggle:focus-visible,.k-check:focus-visible,.k-radio:focus-visible{outline:3px solid #e9e4d6;outline-offset:3px}
  .k-check{appearance:none;width:${11 * U}px;height:${11 * U}px;background:url(${uri(IMG.boxOff)}) 0 0/100% 100%;image-rendering:pixelated;cursor:pointer;margin:0}
  .k-check:checked{background-image:url(${uri(IMG.boxOn)})}
  .k-radio{appearance:none;width:${11 * U}px;height:${11 * U}px;background:url(${uri(IMG.radioOff)}) 0 0/100% 100%;image-rendering:pixelated;cursor:pointer;margin:0}
  .k-radio:checked{background-image:url(${uri(IMG.radioOn)})}
  .k-slider{position:relative;height:${13 * U}px;min-width:160px}
  .k-slider .tr{position:absolute;left:0;right:0;top:${4 * U}px;height:${5 * U}px;${b(KIT.inset, 2)}border-width:${2 * U}px}
  .k-slider .fi{position:absolute;left:${U}px;top:${5 * U}px;height:${3 * U}px;background:repeating-linear-gradient(90deg,#f0b848 0 ${3 * U}px,#e09a30 ${3 * U}px ${4 * U}px)}
  .k-slider .kn{position:absolute;top:${2 * U}px;width:${7 * U}px;height:${9 * U}px;margin-left:${-3.5 * U}px;background:url(${uri(IMG.knob)}) 0 0/100% 100%;image-rendering:pixelated;pointer-events:none}
  .k-slider input{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer;margin:0}
  .k-slider:has(input:focus-visible){outline:3px solid #e9e4d6;outline-offset:3px}
  .k-select{appearance:none;font:inherit;color:#e9e4d6;padding:6px 40px 7px 12px;${b(KIT.inset, 3)}background:none;cursor:pointer;width:100%}
  .k-selwrap{position:relative;display:block}.k-selwrap::after{content:"";position:absolute;right:14px;top:50%;width:${5 * U}px;height:${3 * U}px;margin-top:${-1.5 * U}px;background:url(${uri(IMG.arrowDown)}) 0 0/100% 100%;image-rendering:pixelated;pointer-events:none}
  .k-bar.boss{${b(KIT.bossBar, 3)}border-width:${3 * U}px}
  .k-bar{position:relative;height:${8 * U}px;${b(KIT.inset, 3)}border-width:${3 * U}px} .k-bar i{position:absolute;inset:0 auto 0 0;display:block}
  .k-tip{position:relative;display:inline-block;padding:6px 10px 7px;font-size:18px;${b(KIT.tip, 3)}}
  .k-tip::after{content:"";position:absolute;left:50%;bottom:${-6 * U}px;width:${7 * U}px;height:${5 * U}px;margin-left:${-3.5 * U}px;background:url(${uri(IMG.tipPoint)}) 0 0/100% 100%;image-rendering:pixelated}
  .k-toast{display:inline-flex;gap:10px;align-items:center;padding:6px 14px 8px;${b(KIT.toast, 4)}}
  .k-pips{display:inline-flex;gap:3px} .k-pips i{width:${7 * U}px;height:${7 * U}px;background:url(${uri(IMG.pipOff)}) 0 0/100% 100%;image-rendering:pixelated}
  .k-pips i.on{background-image:url(${uri(IMG.pipOn)});background-size:${5 * U}px ${5 * U}px;background-position:${U}px ${U}px;background-repeat:no-repeat}
  .k-scroll{max-height:180px;overflow-y:auto;scrollbar-width:auto}
  .k-scroll::-webkit-scrollbar{width:${6 * U}px} .k-scroll::-webkit-scrollbar-track{background:#06090a}
  .k-scroll::-webkit-scrollbar-thumb{border-style:solid;border-image:url(${uri(IMG.scrollThumb)}) 3 fill / ${3 * U}px stretch;image-rendering:pixelated}
  .k-cursor{cursor:url(${(() => { const c = document.createElement('canvas'); c.width = IMG.cursor.width * 2; c.height = IMG.cursor.height * 2; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(IMG.cursor, 0, 0, c.width, c.height); return c.toDataURL(); })()}) 2 2,auto}
  `;
}

// ---------- the Bestiary: an old leather book on cream paper, inked in sepia and red ----------
const BK_HASH = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const LEATHER = ['#160905', '#26110a', '#361a0f', '#4a2616', '#62351f'];
const BOOK = {
  // tiling textures: worn leather, and paper with fibres, flecks and the odd foxing spot
  leather: px(32, 32, (c, dot) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const r = BK_HASH(x, y, 1), g = BK_HASH(x >> 2, y >> 2, 2); dot(x, y, LEATHER[r < .08 ? 1 : r > .93 ? 3 : g > .7 ? 3 : 2]); } }),
  paper: px(48, 48, (c, dot, box) => { box(0, 0, 48, 48, '#ecd6a8');
    for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const r = BK_HASH(x, y, 3); if (r < .05) dot(x, y, '#e2c895'); else if (r > .965) dot(x, y, '#f4e4c0'); }
    for (let i = 0; i < 9; i++) { const x = Math.floor(BK_HASH(i, 0, 4) * 46), y = Math.floor(BK_HASH(i, 1, 4) * 47), l = 2 + Math.floor(BK_HASH(i, 2, 4) * 3); for (let j = 0; j < l; j++) dot((x + j) % 48, y, '#ddc28e'); }
    for (const [x, y] of [[9, 31], [37, 12]]) { dot(x, y, '#d4b27c'); dot(x + 1, y, '#dcbd88'); dot(x, y + 1, '#dcbd88'); } }),
  // the cover's rim: stitching round the edge and brass caps on the corners (a 9-slice, 8px slices)
  cover: px(24, 24, (c, dot, box) => {
    for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) if (x < 8 || x > 15 || y < 8 || y > 15) dot(x, y, LEATHER[BK_HASH(x, y, 5) < .1 ? 1 : 2]);
    box(0, 0, 24, 1, '#0a0403'); box(0, 23, 24, 1, '#0a0403'); box(0, 0, 1, 24, '#0a0403'); box(23, 0, 1, 24, '#0a0403'); box(1, 1, 22, 1, LEATHER[4]); box(1, 1, 1, 22, LEATHER[3]);
    for (let i = 4; i < 20; i += 2) { dot(i, 3, '#b07a44'); dot(i, 20, '#b07a44'); dot(3, i, '#b07a44'); dot(20, i, '#b07a44'); }
    const cap = (ox, oy, fx, fy) => { const P2 = (x, y, col) => dot(ox + x * fx, oy + y * fy, col);
      for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) if (x < 3 || y < 3 || x + y < 7) P2(x, y, x === 0 || y === 0 ? '#ffd27a' : x + y > 7 ? '#6a420e' : '#d8a03a');
      P2(1, 1, '#fff3c8'); P2(2, 2, '#3a2208'); P2(4, 1, '#a8701c'); P2(1, 4, '#a8701c'); };
    cap(0, 0, 1, 1); cap(23, 0, -1, 1); cap(0, 23, 1, -1); cap(23, 23, -1, -1);
  }),
  // a specimen plate: an inked double rule with little squares on the corners (a 9-slice, 4px slices, clear in the middle)
  plate: px(12, 12, (c, dot, box) => { const k = '#5a3a22', r = '#7a1024'; box(1, 1, 10, 1, k); box(1, 10, 10, 1, k); box(1, 1, 1, 10, k); box(10, 1, 1, 10, k); box(3, 3, 6, 1, k); box(3, 8, 6, 1, k); box(3, 3, 1, 6, k); box(8, 3, 1, 6, k);
    for (const [x, y] of [[0, 0], [10, 0], [0, 10], [10, 10]]) { box(x, y, 2, 2, r); } }),
  // ornaments in red and sepia ink
  rule: bake({ k: '#5a3a22', r: '#7a1024' }, ['..kk..............r..............kk..', '.k..kkkkkkkkkkkkkrrrkkkkkkkkkkkkk..k.', '..kk..............r..............kk..'], null),
  corner: bake({ k: '#8a6a48', r: '#7a1024' }, ['kkkkkkk.', 'k.......', 'k.rr....', 'k.r.....', 'k.......', 'k.......', 'k.......', '........'], null),
  weak: bake({ r: '#7a1024', k: '#3a2a1a' }, ['...rrrrr...', '..r..r..r..', '.r...r...r.', 'r....r....r', 'r.........r', 'rrrr.k.rrrr', 'r.........r', 'r....r....r', '.r...r...r.', '..r..r..r..', '...rrrrr...'], null),
  tip: bake({ y: '#f2c14e', o: '#e08a1c', w: '#fff3c8', k: '#5a3a22', c: '#e8e0c8' }, ['....y....', '...yoy...', '...ywy...', '....o....', '...ccc...', '...ccc...', '...ccc...', '...ccc...', '..kkkkk..', '.kkkkkkk.'], null),
  ribbon: px(7, 46, (c, dot, box) => { box(1, 0, 5, 44, '#8a1424'); box(1, 0, 1, 44, '#c8283c'); box(5, 0, 1, 44, '#5a0a14'); for (let y = 4; y < 44; y += 6) dot(3, y, '#a81c30'); box(1, 44, 2, 2, '#8a1424'); box(4, 44, 2, 2, '#8a1424'); dot(0, 0, '#3a0408'); dot(6, 0, '#3a0408'); }),
  mark: bake({ y: '#f2c14e', Y: '#a8701c' }, ['yyyyy', 'yyyyy', 'yyyyy', 'yyyyy', 'yyyyy', 'yY.Yy', 'y...y'], '#3a2208'),
  pipOn: bake({ k: '#5a1c10' }, ['.kkk.', 'kkkkk', 'kkkkk', 'kkkkk', '.kkk.'], null),
  pipOff: bake({ k: '#b89a6e' }, ['.kkk.', 'k...k', 'k...k', 'k...k', '.kkk.'], null),
  edge: px(4, 9, (c, dot, box) => { for (let y = 0; y < 9; y++) box(0, y, 4, 1, y % 2 ? '#c8aa7a' : '#ecd6a8'); box(0, 8, 4, 1, '#2a160c'); }),
};
function bookCSS() {
  const t = (img, k) => 'url(' + uri(img) + ') 0 0/' + img.width * (k || U) + 'px ' + img.height * (k || U) + 'px';
  return `
  .bookPanel{--bk-ink:#3a2a1a;--bk-red:#7a1024;--bk-sep:#8a6a48}
  .bk{display:grid;grid-template-columns:176px minmax(0,1fr);gap:12px;text-align:left}.bk>*{min-width:0}
  .bk-idx{background:${t(BOOK.leather)};image-rendering:pixelated;border-style:solid;border-image:url(${uri(BOOK.cover)}) 8 / 24px round;padding:14px 8px 12px;display:flex;flex-direction:column;min-height:0;max-height:560px}
  .bk-idx h3{margin:0 0 2px;font-size:22px;font-weight:400;color:#f2c14e;text-align:center;letter-spacing:.08em;text-shadow:2px 2px 0 #0a0403}
  .bk-idx .bk-got{text-align:center;color:#c8a070;font-size:16px;margin-bottom:6px}
  .bk-idx-l{position:relative;overflow-y:auto;display:flex;flex-direction:column;gap:2px;padding-right:2px;scrollbar-width:thin;scrollbar-color:#62351f #160905}
  .bk-idx-g{color:#b07a44;font-size:15px;text-transform:uppercase;letter-spacing:.12em;margin:6px 4px 2px}
  .bk-idx button{display:grid;grid-template-columns:26px 1fr;align-items:center;gap:6px;width:100%;background:none;border:0;padding:2px 6px 2px 4px;font:inherit;font-size:17px;color:#ecd6a8;text-align:left;cursor:pointer;position:relative}
  .bk-idx button img{display:block;margin:auto;image-rendering:pixelated}
  .bk-idx button.unk{color:#8a6a48}.bk-idx button:hover,.bk-idx button:focus-visible{background:#4a2616;outline:none}
  .bk-idx button[aria-current="true"]{background:#62351f;color:#fff4d8}
  .bk-idx button[aria-current="true"]::after{content:"";position:absolute;right:-10px;top:50%;width:${5 * U}px;height:${7 * U}px;margin-top:${-3.5 * U}px;background:${t(BOOK.mark)};image-rendering:pixelated}
  .bk-book{position:relative;background:${t(BOOK.leather)};image-rendering:pixelated;border-style:solid;border-image:url(${uri(BOOK.cover)}) 8 / 24px round;padding:12px 12px 22px}
  .bk-book::after{content:"";position:absolute;left:24px;right:24px;bottom:8px;height:${9 * 1.5}px;background:url(${uri(BOOK.edge)}) 0 0/${4 * 1.5}px ${9 * 1.5}px repeat-x;image-rendering:pixelated}
  .bk-rib{position:absolute;top:2px;left:calc(50% - ${3.5 * U}px);width:${7 * U}px;height:${46 * U}px;background:${t(BOOK.ribbon)};image-rendering:pixelated;z-index:3;pointer-events:none;transition:transform .13s cubic-bezier(.2,.9,.3,1.25),opacity .13s}
  .bk-rib.out{transform:translateY(-55%);opacity:0;transition:transform .13s ease-in,opacity .13s ease-in}
  .bk-spread{position:relative;display:grid;grid-template-columns:1fr 1fr;perspective:1800px;z-index:1}
  .bk-page{position:relative;background:#ecd6a8 ${t(BOOK.paper)};background-repeat:repeat;image-rendering:pixelated;color:var(--bk-ink);padding:18px 20px 30px;font-size:18px;line-height:1.25;overflow:hidden;min-height:470px}
  .bk-page::before,.bk-page::after{content:"";position:absolute;width:${8 * U}px;height:${8 * U}px;background:${t(BOOK.corner)};image-rendering:pixelated;opacity:.8}
  .bk-page::before{top:8px;left:8px}.bk-page::after{bottom:8px;right:8px;transform:scale(-1,-1)}
  .bk-r{display:flex;flex-direction:column}.bk-l{box-shadow:inset -18px 0 18px -14px rgba(90,58,34,.7),inset 6px 0 0 -2px #c8aa7a}.bk-r{box-shadow:inset 18px 0 18px -14px rgba(90,58,34,.7),inset -6px 0 0 -2px #c8aa7a}
  .bk-page h3{font-size:32px;font-weight:400;margin:2px 0 0;color:var(--bk-red);text-align:center;letter-spacing:.05em;line-height:1}
  .bk-page h4{display:flex;align-items:center;gap:8px;font-size:20px;font-weight:400;margin:12px 0 3px;color:var(--bk-red);text-transform:uppercase;letter-spacing:.1em}
  .bk-page h4 img{display:block}
  .bk-page p{margin:3px 0;color:var(--bk-ink);font-size:18px}
  .bk-rule{display:block;margin:6px auto;width:${38 * 2}px;height:${3 * 2}px;background:url(${uri(BOOK.rule)}) 0 0/100% 100%;image-rendering:pixelated}
  .bk-plate{position:relative;margin:0 auto;width:250px;height:178px;border-style:solid;border-image:url(${uri(BOOK.plate)}) 4 / 12px stretch;image-rendering:pixelated;cursor:pointer}
  .bk canvas{position:static;inset:auto;touch-action:auto}.bk-plate canvas{display:block;width:100%;height:100%;image-rendering:pixelated}.bk-glim{width:120px;height:120px;image-rendering:pixelated}
  .bk-wpn{display:flex;align-items:center;justify-content:center;cursor:default}.bk-wpn img{image-rendering:pixelated}
  .bk-fig{position:absolute;left:12px;bottom:6px;font-size:15px;color:var(--bk-sep)}
  .bk-acts{display:flex;justify-content:center;gap:4px;margin:6px 0 2px}
  .bk-acts button{background:none;border:0;border-bottom:2px solid transparent;font:inherit;font-size:17px;color:var(--bk-sep);padding:0 6px;cursor:pointer}
  .bk-acts button:hover,.bk-acts button:focus-visible{color:var(--bk-red);border-bottom-color:var(--bk-red);outline:none}
  .bk-kind{display:block;text-align:center;color:var(--bk-sep);font-size:16px}
  .bk-st{margin:6px auto 0;border-collapse:collapse;font-size:18px}.bk-st td{padding:1px 6px;vertical-align:middle}.bk-st td:first-child{color:var(--bk-sep);text-align:right}
  .bk-pips{display:inline-flex;gap:3px;vertical-align:middle;margin-right:6px}.bk-pips i{width:${5 * 2}px;height:${5 * 2}px;background:url(${uri(BOOK.pipOff)}) 0 0/100% 100%;image-rendering:pixelated}.bk-pips i.on{background-image:url(${uri(BOOK.pipOn)})}
  .bk-n2{color:var(--bk-sep);font-size:16px}
  .bk-tally{display:block;image-rendering:pixelated}
  .bk-sketch{margin:auto 6px 22px auto;padding-top:10px;transform:rotate(-4deg);text-align:center}.bk-sketch img{display:block;margin:0 auto;image-rendering:pixelated}.bk-sketch.unk img{opacity:.4}.bk-sketch figcaption{color:var(--bk-sep);font-size:15px;font-style:italic;margin-top:2px}
  .bk-lore{font-style:italic;color:#4a3622 !important}
  .bk-lore::first-letter{float:left;font-size:54px;line-height:.8;color:var(--bk-red);font-style:normal;margin:4px 6px 0 0;text-shadow:2px 2px 0 #d8bc8a}
  .bk-foot{position:absolute;left:0;right:0;bottom:10px;text-align:center;color:var(--bk-sep);font-size:16px}
  .bk-title{display:flex;align-items:center;justify-content:center;height:100%;padding:6px 4px}.bk-frame{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:22px 16px 26px;border-style:solid;border-image:url(${uri(BOOK.plate)}) 4 / 12px stretch;image-rendering:pixelated}.bk-frame .bk-by+.bk-by{font-style:italic;max-width:220px;margin-top:4px}
  .bk-title h3{font-size:42px}.bk-title .bk-by{color:var(--bk-sep);font-size:17px}
  .bk-leaf{position:absolute;top:0;bottom:0;width:50%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.45,.05,.3,1);z-index:2}
  .bk-leaf.fwd{right:0;transform-origin:left center}.bk-leaf.fwd.go{transform:rotateY(-180deg)}
  .bk-leaf.back{left:0;transform-origin:right center}.bk-leaf.back.go{transform:rotateY(180deg)}
  .bk-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}.bk-back{transform:rotateY(180deg)}
  .bk-leaf .bk-face::selection{background:none}
  .bk-leaf.fwd .bk-face:first-child{box-shadow:inset 18px 0 30px -10px rgba(60,30,10,.5)}.bk-leaf.back .bk-face:first-child{box-shadow:inset -18px 0 30px -10px rgba(60,30,10,.5)}
  .bk-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px}.bk-n{color:var(--dim);font-size:18px}
  .bk-fade .bk-page{animation:bkFade .3s ease}@keyframes bkFade{from{opacity:.25}to{opacity:1}}
  @media (max-width:720px){.bk{grid-template-columns:minmax(0,1fr)}.bk-plate{max-width:100%}.bk-idx{max-height:none;padding:10px 8px}.bk-idx-l{flex-direction:row;overflow-x:auto;overflow-y:hidden;gap:4px;padding-bottom:4px}.bk-idx-g{display:none}
    .bk-idx button{grid-template-columns:26px;justify-items:center;width:auto;padding:4px}.bk-idx button span{display:none}.bk-idx button[aria-current="true"]::after{display:none}
    .bk-spread{grid-template-columns:1fr}.bk-page{min-height:0}.bk-rib{display:none}.bk-l{box-shadow:inset 0 -10px 14px -10px rgba(90,58,34,.6)}.bk-r{box-shadow:none}}
  `;
}

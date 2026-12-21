const REALMS = {
  green: { name: 'Emerald Heartland (Main)', bg: '#568730', tileA: '#67a13b', tileB: '#5c9134', tree: '#266117', specName: 'Ironworks', specIcon: '⛓️', specKey: 'iron', specLabel: 'Iron' },
  ice:   { name: 'Frostpeak Citadel (Ice)',  bg: '#cbe3f0', tileA: '#e6f4fa', tileB: '#d9edf7', tree: '#4e89a8', specName: 'Charcoal Burner', specIcon: '⚫', specKey: 'coal', specLabel: 'Coal' },
  sands: { name: 'Scorched Dunes (Sands)',   bg: '#d4b26e', tileA: '#edcf91', tileB: '#e3c382', tree: '#2e7d32', specName: 'Olive Oil Press', specIcon: '🛢️', specKey: 'oil', specLabel: 'Oil' },
  fire:  { name: 'Obsidian Wastes (Fire)',   bg: '#33211c', tileA: '#4a322b', tileB: '#3d2822', tree: '#8c2d19', specName: 'Glassworks', specIcon: '🪟', specKey: 'glass', specLabel: 'Glass' },
  storm: { name: 'The Storm Islands',        bg: '#126896', tileA: '#1c86bf', tileB: '#1678ad', tree: '#1b8a5a', specName: 'Aquamarine Dock', specIcon: '💎', specKey: 'rubies', specLabel: 'Aquamarine' }
};
const GENERALS = [
  { id: 'theron', name: 'General Theron Valen (Lvl 70)', buff: '+60% Courtyard • +50% Front/Flank' },
  { id: 'rowena', name: 'Lady Rowena of Ironwood', buff: '+55% Wall/Gate • +45% Ranged' },
  { id: 'shadow', name: 'Phantom Shadow Lord', buff: '+65% Anonymous Hit • -40% Enemy Wall' }
];
const TROOPS = [
  { id: 'sh_mace', name: 'Shadow Maceman (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🥷' },
  { id: 'sh_xbow', name: 'Shadow Crossbow (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🏹' },
  { id: 'sh_fel', name: 'Shadow Felon (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW ELITE • ANON ATK', icon: '🗡️' },
  { id: 'r_baby', name: 'Rift Hatchling (Baby Wyvern)', role: 'atk', cat: 'rf', tag: 'ATK ONLY • BABY WYVERN', icon: '🐣' },
  { id: 'r_elder', name: 'Great Rift Wyvern (Elder)', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • ELDER DRAKE', icon: '🐉' },
  { id: 'r_spore', name: 'Thorn Spore Gnasher', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • SPORE BEAST', icon: '🍄' },
  { id: 'r_witch', name: 'Rift Mist Enchantress', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • MIST WITCH', icon: '🔮' },
  { id: 'bf_ber', name: 'Frost Berserker (🥩 Beef)', role: 'both', cat: 'bf', tag: 'BARN BEEF • ATK+DEF SWITCH', icon: '🪓' },
  { id: 'bf_shd', name: 'Valkyrie Shield (🥩 Beef)', role: 'both', cat: 'bf', tag: 'BARN BEEF • ATK+DEF SWITCH', icon: '🛡️' },
  { id: 'bf_hnt', name: 'Valkyrie Huntress (🥩 Beef)', role: 'both', cat: 'bf', tag: 'BARN BEEF • ATK+DEF SWITCH', icon: '🎯' },
  { id: 'md_jarl', name: 'Royal Mead Jarl (🍺 Mead)', role: 'both', cat: 'md', tag: 'FOOD+HONEY BREW • ELITE', icon: '🍻' },
  { id: 'hr_dem', name: 'Abyssal Horror (🌾 Food)', role: 'atk', cat: 'hr', tag: 'GRANARY FOOD • MELEE ATK', icon: '👹' },
  { id: 'hr_dth', name: 'Void Horror (🌾 Food)', role: 'atk', cat: 'hr', tag: 'GRANARY FOOD • RANGED ATK', icon: '💀' },
  { id: 'hr_vdm', name: 'Vet Abyssal Horror', role: 'atk', cat: 'hr', tag: 'VET HORROR • MELEE ATK', icon: '🔥' },
  { id: 'hr_vdt', name: 'Vet Void Horror', role: 'atk', cat: 'hr', tag: 'VET HORROR • RANGED ATK', icon: '⚡' }
];
const TOOLS = [
  { id: 'ladder', name: 'Scaffolding Ladder', side: 'atk', eff: '-15% Wall Def', icon: '🪜' },
  { id: 'iron_ram', name: 'Iron Battering Ram', side: 'atk', eff: '-25% Gate Def', icon: '🐏' },
  { id: 'moat_rocks', name: 'Crushing Moat Rocks', side: 'atk', eff: '-20% Moat Def', icon: '🪨' },
  { id: 'steel_mantlet', name: 'Steel Mantlet Shield', side: 'atk', eff: '-20% Ranged Def', icon: '🛡️' },
  { id: 'banner', name: 'War Banner of Glory (+5%)', side: 'atk', eff: '+5% Glory Points', icon: '🚩' },
  { id: 'horsetail', name: 'Horsetail Banner (+10%)', side: 'atk', eff: '+10% Raider Tablets', icon: '🎏' },
  { id: 'shogun_flg', name: 'Shogun Banner (+10%)', side: 'atk', eff: '+10% Shogun Tokens', icon: '🎌' },
  { id: 'black_bombs', name: 'Black Bombs', side: 'def', eff: '+40% Wall Def', icon: '💣' },
  { id: 'arrow_slits', name: 'Reinforced Arrow Slits', side: 'def', eff: '+35% Ranged Wall Def', icon: '🏹' },
  { id: 'portcullis', name: 'Ironclad Castle Gate', side: 'def', eff: '+40% Gate Def', icon: '🚧' },
  { id: 'fire_moat', name: 'Dragonfire Flame Moat', side: 'def', eff: '+40% Moat Def', icon: '🔥' }
];
const COMPS = [
  { id: 'nomads', name: 'Steppe Raider & Khan Invasion', timer: '1d 10h', cur: 'Raider Tablets', pts: 45000, icon: '⛺', x: -175, y: 15, loot: ['oil', 'glass'], lootTxt: '+18,500 Oil & +14,200 Glass' },
  { id: 'samurai', name: 'Eastern Shogunate Invasion', timer: '4d 08h', cur: 'Shogun Tokens', pts: 38000, icon: '⛩️', x: -75, y: -175, loot: ['coal', 'iron'], lootTxt: '+19,000 Coal & +15,500 Iron' },
  { id: 'glory', name: 'Crimson War / Glory Clash', timer: '2d 19h', cur: 'Glory Points', pts: 125000, icon: '⚔️', x: 195, y: 25, loot: ['iron', 'coal', 'oil', 'glass'], lootTxt: '+12,000 Iron, Coal, Oil & Glass' },
  { id: 'tower', name: 'Alliance 400K Token Tower', timer: '4d 00h', cur: 'Alliance Tokens', pts: 400000, icon: '🏛️', x: 145, y: 115, loot: ['iron', 'glass'], lootTxt: '+25,000 Iron & +25,000 Glass' },
  { id: 'rift', name: 'Rift Raid (15-Wave / 99k Cap)', timer: '4d 11h', cur: 'Rift Shards', pts: 14200, icon: '🌋', x: 85, y: -185, loot: ['glass', 'coal'], lootTxt: '+22,000 Glass & +18,000 Coal' },
  { id: 'horizon', name: 'Beyond the Horizon', timer: '02:37:32', cur: 'Horizon Pearls', pts: 9800, icon: '🗿', x: -185, y: -155, loot: ['glass', 'iron'], lootTxt: '+16,000 Glass & +16,000 Iron' },
  { id: 'blade', name: 'Corsair Blade Coast', timer: 'Active', cur: 'Corsair Pearls', pts: 11400, icon: '🏴‍☠️', x: -195, y: 165, loot: ['oil', 'iron'], lootTxt: '+17,500 Oil & +14,000 Iron' },
  { id: 'berimond', name: 'Battle for Sovereign Vale', timer: 'Active', cur: 'Gallantry', pts: 24500, icon: '🦁', x: 0, y: 185, loot: ['coal', 'oil', 'iron'], lootTxt: '+15,000 Coal, Oil & Iron' },
  { id: 'thorn', name: 'The Briar King (Restored)', timer: 'Active', cur: 'Briar Talismans', pts: 8400, icon: '🌿', x: 185, y: 175, loot: ['iron', 'oil'], lootTxt: '+14,500 Iron & +14,500 Oil' },
  { id: 'abyss', name: 'Into the Abyss (Restored)', timer: 'Active', cur: 'Abyssal Runes', pts: 9200, icon: '🕳️', x: 195, y: -165, loot: ['coal', 'glass'], lootTxt: '+16,000 Coal & +16,000 Glass' }
];
const STATE = {
  scene: 'castle', realm: 'green', genIdx: 0,
  gold: 2130930401, rubies: 2429145, beef: 500000, honey: 500000, mead: 500000, food: 500000,
  wood: 100000, stone: 100000, iron: 100000, coal: 100000, oil: 100000, glass: 100000,
  atkFlank: 'f', defFlank: 'l', anon: false, target: { name: 'Steppe Raider & Khan Invasion', x: -175, y: 15, icon: '⛺' },
  waves: Array.from({ length: 4 }, () => ({ l: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] }, f: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }] }, r: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] }, cy: [{ id: null, c: 0 }, { id: null, c: 0 }] })),
  def: { l: 100, f: 0, r: 0, slots: { l: ['black_bombs', 'black_bombs', 'arrow_slits', 'fire_moat', null], f: ['portcullis', 'black_bombs', 'arrow_slits', 'portcullis', 'fire_moat', null], r: ['arrow_slits', 'black_bombs', 'fire_moat', 'arrow_slits', null], k: ['r_elder', 'r_spore', 'r_witch', 'bf_ber', null] } },
  troops: { sh_mace: 25000, sh_xbow: 25000, sh_fel: 15000, r_baby: 15000, r_elder: 10000, r_spore: 8000, r_witch: 8000, bf_ber: 30000, bf_shd: 25000, bf_hnt: 25000, md_jarl: 20000, hr_dem: 20000, hr_dth: 20000, hr_vdm: 15000, hr_vdt: 15000 },
  tools: { ladder: 25000, iron_ram: 25000, moat_rocks: 25000, steel_mantlet: 25000, banner: 50000, horsetail: 50000, shogun_flg: 50000, black_bombs: 25000, arrow_slits: 25000, portcullis: 25000, fire_moat: 25000 },
  marches: new Array(), incomingHorns: new Array(),
  reports: [{ from: 'Royal Herald', subj: 'Full 12-Resource & Comp Loot Active', body: 'Nomads drop Oil & Glass, Samurai drop Coal & Iron, and your Apiary + Brewery mix Food + Honey into Mead!' }]
};
const cvs = document.getElementById('game-canvas'), ctx = cvs.getContext('2d');
let W = cvs.width = window.innerWidth, H = cvs.height = window.innerHeight;
let camX = 0, camY = 0, camZoom = 1, isDrag = false, dragStartX = 0, dragStartY = 0, dragDist = 0;
window.addEventListener('resize', () => { W = cvs.width = window.innerWidth; H = cvs.height = window.innerHeight; });
cvs.addEventListener('pointerdown', e => { isDrag = true; dragStartX = e.clientX - camX; dragStartY = e.clientY - camY; dragDist = 0; });
cvs.addEventListener('pointermove', e => { if (!isDrag) return; const nx = e.clientX - dragStartX, ny = e.clientY - dragStartY; dragDist += Math.hypot(nx - camX, ny - camY); camX = nx; camY = ny; });
cvs.addEventListener('pointerup', e => { isDrag = false; if (dragDist < 10) handleCanvasTap(e.clientX, e.clientY); });
cvs.addEventListener('wheel', e => { camZoom = Math.max(0.65, Math.min(1.65, camZoom - e.deltaY * 0.0008)); });
function isoPt(gx, gy, ox, oy) { return { x: ox + (gx - gy) * 34 * camZoom, y: oy + (gx + gy) * 18 * camZoom }; }
function drawIsoBuilding(gx, gy, w, d, h, wallCol, roofCol, ox, oy, label) {
  const z = camZoom, hh = h * z, p0 = isoPt(gx, gy, ox, oy), p1 = isoPt(gx + w, gy, ox, oy), p2 = isoPt(gx + w, gy + d, ox, oy), p3 = isoPt(gx, gy + d, ox, oy);
  ctx.fillStyle = wallCol; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#4a2e12'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#9c783e'; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = roofCol; ctx.beginPath(); ctx.moveTo(p0.x, p0.y - hh); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (label) { ctx.fillStyle = 'rgba(28,16,6,0.85)'; ctx.fillRect(p2.x - 46, p2.y - hh - 19, 92, 14); ctx.fillStyle = '#ffd970'; ctx.font = 'bold 8.5px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, p2.x, p2.y - hh - 9); }
}
function drawBranchingTree(x, y, col) {
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 12 * camZoom, 6 * camZoom, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5c3a21'; ctx.lineWidth = 3 * camZoom; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, y - 12 * camZoom); ctx.moveTo(x, y - 7 * camZoom); ctx.lineTo(x - 6 * camZoom, y - 13 * camZoom); ctx.moveTo(x, y - 9 * camZoom); ctx.lineTo(x + 6 * camZoom, y - 14 * camZoom); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x - 5 * camZoom, y - 14 * camZoom, 7 * camZoom, 0, Math.PI * 2); ctx.arc(x + 5 * camZoom, y - 14 * camZoom, 7 * camZoom, 0, Math.PI * 2); ctx.arc(x, y - 19 * camZoom, 8 * camZoom, 0, Math.PI * 2); ctx.fill();
}

let castleHitboxes = new Array(), mapHitboxes = new Array();
function renderCastleView() {
  const th = REALMS[STATE.realm]; ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
  const ox = W / 2 + camX, oy = H * 0.27 + camY;
  for (let gx = -4; gx <= 8; gx++) for (let gy = -4; gy <= 8; gy++) {
    const p = isoPt(gx, gy, ox, oy), isYard = gx >= 0 && gx <= 4 && gy >= 0 && gy <= 4;
    ctx.fillStyle = isYard ? th.tileA : th.tileB; ctx.beginPath(); ctx.moveTo(p.x, p.y - 18 * camZoom); ctx.lineTo(p.x + 34 * camZoom, p.y); ctx.lineTo(p.x, p.y + 18 * camZoom); ctx.lineTo(p.x - 34 * camZoom, p.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.stroke();
  }
  drawIsoBuilding(0, 0, 5, 0.35, 22, '#d9b650', '#f7dc88', ox, oy); drawIsoBuilding(0, 0, 0.35, 5, 22, '#d9b650', '#f7dc88', ox, oy);
  drawIsoBuilding(0, 0, 0.7, 0.7, 32, '#d9b650', '#24588a', ox, oy); drawIsoBuilding(4.3, 0, 0.7, 0.7, 32, '#d9b650', '#24588a', ox, oy);
  drawIsoBuilding(0, 4.3, 0.7, 0.7, 32, '#d9b650', '#24588a', ox, oy); drawIsoBuilding(4.3, 4.3, 0.7, 0.7, 34, '#d9b650', '#24588a', ox, oy, '🏰 Gatehouse');
  const buildings = [
    { gx: 0.6, gy: 0.6, w: 1.3, d: 1.3, h: 46, wc: '#d9b650', rc: '#24588a', lbl: '👑 Imperial Keep', act: () => UI.openDefense() },
    { gx: 2.2, gy: 0.6, w: 1.1, d: 1.1, h: 30, wc: '#b89846', rc: '#8c2d23', lbl: '⚔️ Grand Barracks', act: () => UI.openModal('troops') },
    { gx: 3.6, gy: 0.6, w: 1.0, d: 1.0, h: 24, wc: '#a0522d', rc: '#800000', lbl: '🥩 Cattle Barn', act: () => { STATE.beef += 25000; UI.updateHUD(); UI.toast('🥩 Cattle Barn: +25,000 Beef harvested!'); } },
    { gx: 0.6, gy: 2.2, w: 1.1, d: 1.1, h: 28, wc: '#b89846', rc: '#24588a', lbl: '🛠️ Siege Workshop', act: () => UI.openModal('tools') },
    { gx: 2.0, gy: 2.0, w: 0.9, d: 0.9, h: 22, wc: '#eab308', rc: '#ca8a04', lbl: '🍯 Royal Apiary', act: () => { STATE.honey += 25000; UI.updateHUD(); UI.toast('🍯 Royal Apiary: +25,000 Honey harvested!'); } },
    { gx: 3.6, gy: 1.9, w: 1.0, d: 1.0, h: 24, wc: '#b8860b', rc: '#d97706', lbl: '🍺 Royal Brewery', act: () => UI.brewMead() },
    { gx: 0.6, gy: 3.5, w: 1.1, d: 1.0, h: 25, wc: '#475569', rc: '#1e293b', lbl: `${th.specIcon} ${th.specName}`, act: () => { STATE[th.specKey] += 15000; UI.updateHUD(); UI.toast(`${th.specIcon} ${th.specName}: +15,000 ${th.specLabel} produced!`); } },
    { gx: 2.0, gy: 3.2, w: 1.2, d: 1.2, h: 16, wc: '#27ae60', rc: '#9b59b6', lbl: '🌳 Easter Park', act: () => UI.toast('Exalted Easter Park: +33,600 PO & +150k Production/hr') },
    { gx: 1.0, gy: 5.7, w: 1.2, d: 1.2, h: 18, wc: '#4a235a', rc: '#9b59b6', lbl: '🥷 Shadow Tent (∞)', act: () => UI.openModal('shadow') },
    { gx: 2.7, gy: 5.7, w: 1.2, d: 1.2, h: 18, wc: '#935116', rc: '#f39c12', lbl: '🏆 All 10 Comps', act: () => UI.openModal('events') },
    { gx: 4.4, gy: 5.5, w: 1.1, d: 1.1, h: 26, wc: '#922b21', rc: '#e74c3c', lbl: '🏛️ 400K Tower', act: () => UI.openModal('events') }
  ];
  castleHitboxes = new Array();
  buildings.forEach(b => { drawIsoBuilding(b.gx, b.gy, b.w, b.d, b.h, b.wc, b.rc, ox, oy, b.lbl); const c = isoPt(b.gx + b.w / 2, b.gy + b.d / 2, ox, oy); castleHitboxes.push({ x: c.x, y: c.y - b.h * 0.5, act: b.act }); });
  [{ gx: -1.3, gy: 1.5 }, { gx: -1.5, gy: 3.8 }, { gx: 6.1, gy: 1.2 }, { gx: 6.0, gy: 3.6 }, { gx: -0.4, gy: 6.4 }, { gx: 5.4, gy: 6.6 }].forEach(t => { const p = isoPt(t.gx, t.gy, ox, oy); drawBranchingTree(p.x, p.y, th.tree); });
}

function renderMapView() {
  const th = REALMS[STATE.realm]; ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
  const cx = W / 2 + camX, cy = H / 2 + camY;
  for (let gx = -420; gx <= 420; gx += 105) for (let gy = -420; gy <= 420; gy += 105) {
    const px = cx + gx + ((gy / 105) % 2) * 45, py = cy + gy;
    ctx.fillStyle = th.tileA; ctx.beginPath(); ctx.ellipse(px, py + 10, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); drawBranchingTree(px, py + 5, th.tree);
  }
  STATE.marches.forEach((m, idx) => {
    m.progress += 0.0025;
    const sx = cx + m.fromX, sy = cy + m.fromY, ex = cx + m.toX, ey = cy + m.toY, mx = sx + (ex - sx) * m.progress, my = sy + (ey - sy) * m.progress;
    ctx.strokeStyle = m.incoming ? '#ff3b5c' : (m.support ? '#38bdf8' : '#ffd166'); ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m.incoming ? '👹' : (m.support ? '🛡️' : '🐎'), mx, my);
    if (m.progress >= 1) {
      STATE.marches.splice(idx, 1);
      if (m.incoming) { STATE.incomingHorns.pop(); UI.updateHorns(); STATE.gold += 120000; UI.updateHUD(); UI.showReport('HEROIC DEFENSE vs AI Warlord', 'All 4 enemy waves crushed on your walls! Looted +120,000 Gold.'); }
      else if (m.support) { UI.showReport('Garrison Support Arrived', `Support troops arrived at ${m.targetName}!`); }
      else { const c = COMPS.find(x => x.name === m.targetName) || COMPS[0]; STATE.gold += 95000; STATE.wood += 28000; STATE.stone += 28000; c.loot.forEach(k => { STATE[k] += 16500; }); UI.updateHUD(); UI.showReport(`VICTORY vs ${m.targetName}`, `Looted +95,000 Coins, +28,000 Wood, +28,000 Stone & ${c.lootTxt}!`); }
    }
  });
  const nodes = [{ name: 'Sir G Main Castle', x: 0, y: 0, icon: '🏰', type: 'MINE' }, { name: '8-Food Outpost', x: -145, y: -105, icon: '🌾', type: 'MINE' }, { name: 'Cattle Beef Outpost', x: 145, y: -115, icon: '🥩', type: 'MINE' }, { name: 'Royal Apiary Outpost', x: 155, y: -55, icon: '🍯', type: 'MINE' }, { name: 'Lady Rowena (Ally)', x: -145, y: 115, icon: '🛡️', type: 'ALLY' }, ...COMPS.map(c => ({ name: c.name, x: c.x, y: c.y, icon: c.icon, type: 'COMP' }))];
  mapHitboxes = new Array();
  nodes.forEach(n => { const nx = cx + n.x, ny = cy + n.y; ctx.fillStyle = '#f4ead6'; ctx.strokeStyle = n.type === 'MINE' ? '#d4941a' : (n.type === 'ALLY' ? '#2980b9' : '#c0392b'); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(nx, ny, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.font = '19px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(n.icon, nx, ny + 6); ctx.fillStyle = 'rgba(30,18,8,0.85)'; ctx.fillRect(nx - 56, ny + 25, 112, 14); ctx.fillStyle = '#ffd970'; ctx.font = 'bold 8.5px sans-serif'; ctx.fillText(n.name, nx, ny + 35); mapHitboxes.push({ x: nx, y: ny, node: n }); });
}
function handleCanvasTap(px, py) {
  if (STATE.scene === 'castle') { const h = castleHitboxes.find(b => Math.hypot(px - b.x, py - b.y) < 34); if (h) h.act(); }
  else { const h = mapHitboxes.find(m => Math.hypot(px - m.x, py - m.y) < 30); if (h) { const n = h.node; STATE.target = { name: n.name, x: n.x, y: n.y, icon: n.icon }; if (n.type === 'MINE') UI.openDefense(); else if (n.type === 'ALLY') { STATE.marches.push({ fromX: 0, fromY: 0, toX: n.x, toY: n.y, targetName: n.name, support: true, progress: 0 }); UI.toast(`🛡️ Support marching to ${n.name}!`); } else UI.openAttack(); } }
}
function mainLoop() { if (STATE.scene === 'castle') renderCastleView(); else renderMapView(); requestAnimationFrame(mainLoop); }
const GAME = {
  setScene(sc) { STATE.scene = sc; camX = 0; camY = 0; document.getElementById('scene-badge').textContent = sc === 'castle' ? 'CASTLE VIEW' : 'WORLD MAP'; document.getElementById('nav-castle').classList.toggle('active', sc === 'castle'); document.getElementById('nav-map').classList.toggle('active', sc === 'map'); },
  setRealm(r) { STATE.realm = r; document.querySelectorAll('.realm-btn').forEach(b => b.classList.toggle('active', b.dataset.realm === r)); UI.toast('Entered ' + REALMS[r].name); },
  triggerIncomingRaid() { this.setScene('map'); STATE.incomingHorns.push({ attacker: 'Lord Tronclad (PvP)', eta: '04:30' }); STATE.marches.push({ fromX: 195, fromY: 25, toX: 0, toY: 0, incoming: true, progress: 0 }); UI.updateHorns(); UI.toast('📯 INCOMING ATTACK HORN! Lord Tronclad is marching!'); }
};
const UI = {
  fmt(n) { return n >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(0) + 'K' : n; },
  updateHUD() { ['gold','rubies','beef','honey','mead','food','wood','stone','iron','coal','oil','glass'].forEach(k => { const el = document.getElementById('res-' + (k === 'rubies' ? 'ruby' : k)); if (el) el.textContent = this.fmt(STATE[k]); }); },
  brewMead() { if (STATE.food < 25000 || STATE.honey < 25000) return this.toast('⚠️ Need 25,000 Food + 25,000 Honey to brew Mead!'); STATE.food -= 25000; STATE.honey -= 25000; STATE.mead += 25000; this.updateHUD(); this.toast('🍺 Royal Brewery: Mixed 25K Food + 25K Honey -> +25,000 Mead!'); },
  updateHorns() { const c = STATE.incomingHorns.length; document.getElementById('horn-atk-cnt').textContent = c; document.getElementById('horn-atk').classList.toggle('active', c > 0); },
  openHornPanel() { this.openModalRaw('📯 INCOMING ATTACK HORNS', STATE.incomingHorns.length ? STATE.incomingHorns.map(h => `<div class="crd"><b>⚠️ ${h.attacker}</b><span>ETA ${h.eta}</span></div>`).join('') : '<div class="crd"><b>No incoming attacks right now. Tap "Test Horn" on the right!</b></div>'); },
  toggleChat() { const d = document.getElementById('chat-dock'); d.classList.toggle('expanded'); document.getElementById('chat-toggle-lbl').textContent = d.classList.contains('expanded') ? '▼ Collapse' : '▲ Expand'; },
  appendChat(m) { const l = document.getElementById('chat-log'); l.innerHTML += `<div><b style="color:#ffd970">[${m.alliance}] ${m.sender}:</b> ${m.text}</div>`; l.scrollTop = l.scrollHeight; },
  sendChat() { const i = document.getElementById('chat-inp'), t = i.value.trim(); if (!t) return; i.value = ''; this.appendChat({ sender: 'Sir G of Maltby', alliance: 'SIR G', text: t }); },
  closeModal() { document.getElementById('modal-overlay').classList.remove('open'); },
  openModalRaw(t, h) { document.getElementById('modal-title').textContent = t; document.getElementById('modal-body').innerHTML = h; document.getElementById('modal-overlay').classList.add('open'); },
  openAttack() {
    const tg = STATE.target, fk = STATE.atkFlank, gn = GENERALS[STATE.genIdx], uCap = fk === 'f' ? 280 : (fk === 'c' ? 2082 : 134), tCap = fk === 'f' ? 50 : (fk === 'c' ? 0 : 40);
    let h = `<div class="crd" style="background:#5c4332;color:#fff"><div><b>🥷 Sir G vs ${tg.icon} ${tg.name}</b><div style="font-size:10px;color:#ffd970">${gn.name} • ${gn.buff}</div></div><button class="y-btn" onclick="STATE.genIdx=(STATE.genIdx+1)%GENERALS.length;UI.openAttack()">Swap General</button></div><div style="display:flex;gap:4px"><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='l';UI.openAttack()">⬅️ Left (2+2)</button><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='f';UI.openAttack()">⬆️ Front (2+3)</button><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='r';UI.openAttack()">➡️ Right (2+2)</button><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='c';UI.openAttack()">👑 CY (2,082)</button></div><div style="display:flex;gap:4px"><button class="y-btn" style="flex:1" onclick="UI.autoFill()">⚡ Auto-Fill All</button><button class="y-btn" style="flex:1" onclick="UI.copyWave1()">📋 Copy W1 to All</button></div>`;
    if (fk === 'c') { const u = STATE.waves[0].cy.reduce((a, b) => a + b.c, 0); h += `<div class="w-hdr"><span>👑 COURTYARD RESERVE (2 BOXES)</span><span>Units ${u} / 2,082</span></div><div class="w-grid" style="grid-template-columns:1fr"><div class="slots-row">${STATE.waves[0].cy.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('cy',0,${i},2082)">${b.id ? TROOPS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div>`; }
    else { STATE.waves.forEach((w, wi) => { const d = w[fk], uu = d.u.reduce((a, b) => a + b.c, 0), tu = d.t.reduce((a, b) => a + b.c, 0); h += `<div class="w-hdr"><span>${wi + 1} Attack Wave (${fk.toUpperCase()})</span><span>+${(uu * 1028).toLocaleString()} PWR</span></div><div class="w-grid"><div><small>Units ${uu}/${uCap}</small><div class="slots-row">${d.u.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('u',${wi},${i},${uCap})">${b.id ? TROOPS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div><div><small>Tools ${tu}/${tCap}</small><div class="slots-row">${d.t.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('t',${wi},${i},${tCap})">${b.id ? TOOLS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div></div>`; }); }
    h += `<div class="crd"><button class="y-btn" onclick="STATE.anon=!STATE.anon;UI.openAttack()">${STATE.anon ? '🥷 Anonymous Shadow Hit' : '⚔️ Named Attack'}</button><span>🐎 Max Travel: 45:00</span><button class="g-btn" onclick="UI.launchAttack()">🚀 Launch Attack</button></div>`;
    this.openModalRaw(`🔥 ATTACK PLANNING: ${tg.name}`, h);
  },
  autoFill() { STATE.waves.forEach(w => { w.l.u = [{ id: 'sh_mace', c: 67 }, { id: 'r_baby', c: 67 }]; w.l.t = [{ id: 'ladder', c: 20 }, { id: 'banner', c: 20 }]; w.f.u = [{ id: 'bf_ber', c: 140 }, { id: 'md_jarl', c: 140 }]; w.f.t = [{ id: 'iron_ram', c: 18 }, { id: 'steel_mantlet', c: 16 }, { id: 'horsetail', c: 16 }]; w.r.u = [{ id: 'sh_xbow', c: 67 }, { id: 'r_baby', c: 67 }]; w.r.t = [{ id: 'moat_rocks', c: 20 }, { id: 'banner', c: 20 }]; }); STATE.waves[0].cy = [{ id: 'bf_ber', c: 1041 }, { id: 'md_jarl', c: 1041 }]; this.openAttack(); this.toast('Filled Front (2+3), Flanks (2+2) & 2,082 Courtyard!'); },
  copyWave1() { STATE.waves.forEach(w => { w.l = JSON.parse(JSON.stringify(STATE.waves[0].l)); w.f = JSON.parse(JSON.stringify(STATE.waves[0].f)); w.r = JSON.parse(JSON.stringify(STATE.waves[0].r)); }); this.openAttack(); this.toast('Copied Wave 1 to all 4 waves!'); },
  editSlot(k, wi, bi, cap) { const fk = STATE.atkFlank, arr = k === 'cy' ? STATE.waves[0].cy : (k === 'u' ? STATE.waves[wi][fk].u : STATE.waves[wi][fk].t), list = k === 't' ? TOOLS.filter(x => x.side === 'atk') : TROOPS.filter(x => x.role !== 'def'); this.openModalRaw('Select Unit / Tool', `<button class="y-btn" onclick="UI.openAttack()">⬅ Back</button>` + list.map(it => `<div class="crd"><div><b>${it.icon} ${it.name}</b><div style="font-size:10px">${it.tag || it.eff}</div></div><button class="y-btn" onclick="UI.assignSlot('${k}',${wi},${bi},'${it.id}',${cap})">Assign</button></div>`).join('')); },
  assignSlot(k, wi, bi, id, cap) { const fk = STATE.atkFlank, arr = k === 'cy' ? STATE.waves[0].cy : (k === 'u' ? STATE.waves[wi][fk].u : STATE.waves[wi][fk].t); arr[bi].id = id; arr[bi].c = Math.floor(cap / arr.length); this.openAttack(); },
  launchAttack() { this.closeModal(); GAME.setScene('map'); const tg = STATE.target; STATE.marches.push({ fromX: 0, fromY: 0, toX: tg.x, toY: tg.y, targetName: tg.name, progress: 0 }); this.toast(`🚀 4-Wave Army + 2,082 Courtyard Reserve marching to ${tg.name}!`); },
  openDefense() { const df = STATE.defFlank, s = STATE.def.slots[df]; this.openModalRaw('🛡️ CASTLE WALL & KEEP DEFENSE (2,082 CAP)', `<div class="crd"><b>PvP Garrison: 🐉 ${STATE.troops.r_elder} Wyverns • 🍄 ${STATE.troops.r_spore} Spores • 🔮 ${STATE.troops.r_witch} Witch • 🪓 ${STATE.troops.bf_ber} Beef • 🍻 ${STATE.troops.md_jarl} Mead</b></div><div style="display:flex;gap:5px;justify-content:center"><button class="y-btn" onclick="STATE.defFlank='l';UI.openDefense()">◀ Left</button><button class="y-btn" onclick="STATE.defFlank='f';UI.openDefense()">▲ Front</button><button class="y-btn" onclick="STATE.defFlank='k';UI.openDefense()">▼ Keep</button><button class="y-btn" onclick="STATE.defFlank='r';UI.openDefense()">▶ Right</button></div><div class="slots-row" style="justify-content:center;padding:10px;background:#efe3cc;border-radius:6px">${s.map((x, i) => x ? `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]=null;UI.openDefense()">${(TOOLS.find(z => z.id === x) || TROOPS.find(z => z.id === x)).icon}<span>999</span></div>` : `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]='black_bombs';UI.openDefense()">+</div>`).join('')}</div>`); },
  showReport(s, b) { STATE.reports.unshift({ from: '📜 Battle Report', subj: s, body: b }); this.openModalRaw('📜 DETAILED BATTLE REPORT', `<div class="crd" style="flex-direction:column;align-items:stretch"><b>${s}</b><p style="font-size:11.5px;margin:8px 0">${b}</p><button class="g-btn" onclick="UI.closeModal()">Close</button></div>`); },
  openModal(tp) {
    if (tp === 'events') this.openModalRaw('🏆 ALL 10 COMPETITIONS', COMPS.map(c => `<div class="crd"><div><b>${c.icon} ${c.name}</b><div style="font-size:10px">⏳ ${c.timer} • ${c.pts.toLocaleString()} ${c.cur}<br><span style="color:#26731d">Loot: Wood, Stone, Coins + ${c.lootTxt}</span></div></div><button class="g-btn" onclick="STATE.target={name:'${c.name}',x:${c.x},y:${c.y},icon:'${c.icon}'};UI.openAttack()">Attack</button></div>`).join(''));
    else if (tp === 'shadow') this.openModalRaw('🥷 PERMANENT SHADOW TENT (∞)', TROOPS.filter(x => x.cat === 'sh').map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b><div style="font-size:10px">${t.tag}</div></div><button class="y-btn" onclick="STATE.troops['${t.id}']+=5000;UI.openModal('shadow')">+5,000</button></div>`).join(''));
    else if (tp === 'troops') this.openModalRaw('⚔️ BARRACKS: BEEF, MEAD, HORRORS & RIFT', TROOPS.map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b><div style="font-size:10px">${t.tag}</div></div><button class="y-btn" onclick="STATE.troops['${t.id}']+=2500;UI.openModal('troops')">+2,500</button></div>`).join(''));
    else if (tp === 'tools') this.openModalRaw('🛠️ SIEGE & DEFENSE WORKSHOP', TOOLS.map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.tools[t.id].toLocaleString()})</b><div style="font-size:10px">${t.eff}</div></div><button class="y-btn" onclick="STATE.tools['${t.id}']+=500;UI.openModal('tools')">+500</button></div>`).join(''));
    else if (tp === 'gifts') this.openModalRaw('🎁 WELCOME GIFT & ALLIANCE PACK', `<div class="crd"><div><b>🎁 General Welcome Gift</b><div style="font-size:10px">10k Rubies, 50k Coins, 500k Beef/Honey/Mead/Food, 50k Iron/Coal/Oil/Glass</div></div><button class="g-btn" onclick="STATE.rubies+=10000;STATE.gold+=50000;STATE.beef+=500000;STATE.honey+=500000;STATE.mead+=500000;STATE.food+=500000;STATE.iron+=50000;STATE.coal+=50000;STATE.oil+=50000;STATE.glass+=50000;UI.updateHUD();UI.toast('Welcome Gift Claimed!')">Claim</button></div><div class="crd"><div><b>🛡️ Alliance Pack (SIRG-ALLY)</b><div style="font-size:10px">300k Rubies, 200k Coins, 1M Beef/Honey/Mead/Food, 100k Iron/Coal/Oil/Glass</div></div><button class="g-btn" onclick="STATE.rubies+=300000;STATE.gold+=200000;STATE.beef+=1000000;STATE.honey+=1000000;STATE.mead+=1000000;STATE.food+=1000000;STATE.iron+=100000;STATE.coal+=100000;STATE.oil+=100000;STATE.glass+=100000;UI.updateHUD();UI.toast('Alliance Pack Claimed!')">Claim</button></div>`);
    else if (tp === 'cargo') this.openModalRaw('🚢 CROSS-REALM CARGO', Object.keys(REALMS).filter(k => k !== STATE.realm).map(k => `<div class="crd"><div><b>Ship Iron, Coal, Oil, Glass & Troops to ${REALMS[k].name}</b></div><button class="y-btn" onclick="UI.toast('Cargo shipped to ${REALMS[k].name}!')">Send</button></div>`).join(''));
    else if (tp === 'mail') this.openModalRaw('✉️ BATTLE REPORTS', STATE.reports.map(r => `<div class="crd" style="flex-direction:column;align-items:flex-start"><b>${r.from}: ${r.subj}</b><div style="font-size:10.5px">${r.body}</div></div>`).join(''));
    else if (tp === 'shop') this.openModalRaw('🛒 SOVEREIGN WEBSHOP', `<div class="crd"><div><b>👑 Founder Sovereign Mega-Crate (112k Rubies + 8-Wave Dial)</b></div><button class="g-btn" onclick="STATE.rubies+=112000;UI.updateHUD();UI.toast('Purchased Mega-Crate!')">£19.99</button></div><div class="crd"><div><b>💎 Vault of 32,000 Rubies (+20% Bonus)</b></div><button class="g-btn" onclick="STATE.rubies+=38400;UI.updateHUD();UI.toast('+38,400 Rubies!')">£15.99</button></div><div class="crd"><div><b>🎁 Daily Free Sovereign Gift</b></div><button class="g-btn" onclick="STATE.rubies+=500;UI.updateHUD();UI.toast('+500 Free Rubies!')">FREE</button></div>`);
  },
  toast(m) { const el = document.getElementById('toast'); el.textContent = m; el.style.display = 'block'; clearTimeout(this._t); this._t = setTimeout(() => { el.style.display = 'none'; }, 2600); }
};
UI.updateHUD(); UI.appendChat({ alliance: 'SIR G', sender: 'Royal Herald', text: 'All 12 resources, Apiary + Brewery Mead crafting & Comp-specific drops active!' }); mainLoop();

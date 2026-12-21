const REALMS = {
  green: { name: 'Emerald Heartland (Main)', bg: '#4e7d2b', tileA: '#639c38', tileB: '#578c30', tree: '#235915', specName: 'Ironworks', specIcon: '⛓️', specKey: 'iron', specLabel: 'Iron' },
  ice:   { name: 'Everwinter Glacier (Ice)', bg: '#bfd9e8', tileA: '#e3f2fa', tileB: '#d4eaf7', tree: '#3b7696', specName: 'Charcoal Burner', specIcon: '⚫', specKey: 'coal', specLabel: 'Coal' },
  sands: { name: 'Burning Sands (Sands)',    bg: '#cfa963', tileA: '#ebd096', tileB: '#e0c182', tree: '#2e7d32', specName: 'Olive Oil Press', specIcon: '🛢️', specKey: 'oil', specLabel: 'Oil' },
  fire:  { name: 'Fire Peaks (Obsidian)',    bg: '#2e1d18', tileA: '#472f28', tileB: '#3b2620', tree: '#8c2d19', specName: 'Glassworks', specIcon: '🪟', specKey: 'glass', specLabel: 'Glass' },
  storm: { name: 'The Storm Islands',        bg: '#105c85', tileA: '#1a7fb5', tileB: '#1570a1', tree: '#198053', specName: 'Aquamarine Dock', specIcon: '💎', specKey: 'rubies', specLabel: 'Aquamarine' }
};
const TIERS = { easy: { label: 'Easy (Lvl 30)', mult: 0.35 }, normal: { label: 'Normal (Lvl 50)', mult: 0.65 }, hard: { label: 'Hard (Lvl 70)', mult: 1.0 }, master: { label: 'Master (Leg 400)', mult: 1.6 }, legendary: { label: 'Legendary (Leg 950)', mult: 2.5 } };
const GENERALS = [
  { id: 'theron', name: 'General Theron Valen (Lvl 70)', buff: '+60% Courtyard • +50% Front/Flank' },
  { id: 'rowena', name: 'Lady Rowena of Ironwood', buff: '+55% Wall/Gate • +45% Ranged' },
  { id: 'shadow', name: 'Phantom Shadow Lord', buff: '+65% Anonymous Hit • -40% Enemy Wall' }
];
const TROOPS = [
  { id: 'sh_mace', name: 'Shadow Maceman (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🥷' },
  { id: 'sh_xbow', name: 'Shadow Crossbow (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🏹' },
  { id: 'r_baby',  name: 'Rift Hatchling (Baby Wyvern)', role: 'atk', cat: 'rf', tag: 'ATK ONLY • BABY WYVERN', icon: '🐣' },
  { id: 'r_elder', name: 'Great Rift Wyvern (Elder)', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • ELDER DRAKE', icon: '🐉' },
  { id: 'r_spore', name: 'Thorn Spore Gnasher', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • SPORE BEAST', icon: '🍄' },
  { id: 'r_witch', name: 'Rift Mist Enchantress', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • MIST WITCH', icon: '🔮' },
  { id: 'bf_ber',  name: 'Frost Berserker (🥩 Beef)', role: 'both', cat: 'bf', tag: '+1,170 MELEE • BARN BEEF', icon: '🪓' },
  { id: 'bf_shd',  name: 'Shield-maiden (🥩 Beef)', role: 'both', cat: 'bf', tag: '+1,029 MELEE • BARN BEEF', icon: '🛡️' },
  { id: 'bf_rng',  name: 'Valkyrie Ranger (🥩 Beef)', role: 'both', cat: 'bf', tag: '+718 RANGED • BARN BEEF', icon: '🎯' },
  { id: 'gl_arc',  name: 'Glacial Amazon Archer', role: 'both', cat: 'bf', tag: '+815 RANGED • +60 LOOT', icon: '❄️' },
  { id: 'cd_can',  name: 'Candy Cane Protector', role: 'both', cat: 'bf', tag: '+1,050 MELEE • FESTIVE', icon: '🍬' },
  { id: 'md_jarl', name: 'Royal Mead Jarl (🍺 Mead)', role: 'both', cat: 'md', tag: 'FOOD+HONEY BREW • ELITE', icon: '🍻' },
  { id: 'hr_dth',  name: 'Deathly Horror (🌾 Food)', role: 'atk', cat: 'hr', tag: '+355 MELEE • GRANARY FOOD', icon: '💀' }
];
const TOOLS = [
  { id: 'giant_tab', name: 'Giant Nomad Tablet Chest (+11%)', side: 'atk', eff: '+11% Raider Tablets • +28 Spd', icon: '🧰' },
  { id: 'huge_tab',  name: 'Huge Nomad Tablet Chest (+10%)', side: 'atk', eff: '+10% Raider Tablets • +28 Spd', icon: '📦' },
  { id: 'khan_crn',  name: 'Crown of Khan Chest (+8%)', side: 'atk', eff: '+8% Raider Tablets • +28 Spd', icon: '👑' },
  { id: 'rage_ban',  name: 'Rage Banner (+1% Khan Rage)', side: 'atk', eff: '+1% Khan Rage • +28 Spd', icon: '🚩' },
  { id: 'shrapnel',  name: 'Shrapnel Bomb (+10% Loot)', side: 'atk', eff: '+500 Wall/CY • +10% Loot', icon: '💥' },
  { id: 'hand_can',  name: 'Hand Cannon (+10% Loot)', side: 'atk', eff: '+750 Wall/Gate • +10% Loot', icon: '🧨' },
  { id: 'flame_th',  name: 'Assault Flame Thrower (+30%)', side: 'atk', eff: '+30% CY/Moat • +30 Spd', icon: '🔥' },
  { id: 'war_wagon', name: 'War Wagon (+1% Unit Cap)', side: 'atk', eff: '+1% Unit Cap • +30 Spd', icon: '🛒' },
  { id: 'boulders',  name: 'Boulders (-15% Wall/Moat)', side: 'atk', eff: '-15% Wall/Moat Def', icon: '🪨' },
  { id: 'black_bombs', name: 'Black Bombs (+40% Wall)', side: 'def', eff: '+40% Wall Def', icon: '💣' },
  { id: 'arrow_slits', name: 'Reinforced Arrow Slits (+35%)', side: 'def', eff: '+35% Ranged Def', icon: '🏹' },
  { id: 'portcullis',  name: 'Ironclad Castle Gate (+40%)', side: 'def', eff: '+40% Gate Def', icon: '🚧' },
  { id: 'fire_moat',   name: 'Dragonfire Flame Moat (+40%)', side: 'def', eff: '+40% Moat Def', icon: '🔥' }
];
const COMPS = [
  { id: 'nomads', name: 'Nomad Invasion & Khan Camp', timer: '1d 10h', cur: 'Raider Tablets', pts: 45000, icon: '⛺', x: -175, y: 15, loot: ['oil', 'glass'], enterable: true },
  { id: 'samurai', name: 'Eastern Shogunate (Samurai)', timer: '4d 08h', cur: 'Shogun Tokens', pts: 38000, icon: '⛩️', x: -75, y: -175, loot: ['coal', 'iron'], enterable: true },
  { id: 'glory', name: 'Crimson War / Glory Clash', timer: '2d 19h', cur: 'Glory Points', pts: 125000, icon: '⚔️', x: 195, y: 25, loot: ['iron', 'coal', 'oil', 'glass'], enterable: true },
  { id: 'blitz', name: 'Outer Realms (Our Blitz)', timer: '2d 03h', cur: 'Outer Tokens', pts: 2668, icon: '⚡', x: -55, y: 125, loot: ['iron', 'oil'], enterable: true },
  { id: 'tower', name: 'Alliance 400K Token Tower', timer: '4d 00h', cur: 'Alliance Tokens', pts: 400000, icon: '🏛️', x: 145, y: 115, loot: ['iron', 'glass'], enterable: false },
  { id: 'rift', name: 'Rift Raid (Boss #1-#6)', timer: '4d 11h', cur: 'Rift Shards', pts: 14200, icon: '🌋', x: 85, y: -185, loot: ['glass', 'coal'], enterable: true },
  { id: 'horizon', name: 'Beyond the Horizon', timer: '02:37:32', cur: 'Horizon Pearls', pts: 9800, icon: '🗿', x: -185, y: -155, loot: ['glass', 'iron'], enterable: true },
  { id: 'blade', name: 'Corsair Blade Coast', timer: 'Active', cur: 'Corsair Pearls', pts: 11400, icon: '🏴‍☠️', x: -195, y: 165, loot: ['oil', 'iron'], enterable: true },
  { id: 'berimond', name: 'Battle for Sovereign Vale', timer: 'Active', cur: 'Gallantry', pts: 24500, icon: '🦁', x: 0, y: 195, loot: ['coal', 'oil', 'iron'], enterable: true },
  { id: 'thorn', name: 'The Briar King (Restored)', timer: 'Active', cur: 'Briar Talismans', pts: 8400, icon: '🌿', x: 185, y: 175, loot: ['iron', 'oil'], enterable: true },
  { id: 'abyss', name: 'Into the Abyss (Restored)', timer: 'Active', cur: 'Abyssal Runes', pts: 9200, icon: '🕳️', x: 195, y: -165, loot: ['coal', 'glass'], enterable: true }
];
const STATE = {
  scene: 'castle', castleName: 'Sir G of Maltby', realm: 'green', tier: 'hard', genIdx: 0,
  gold: 2130930401, rubies: 2429145, beef: 500000, honey: 500000, mead: 500000, food: 500000,
  wood: 100000, stone: 100000, iron: 100000, coal: 100000, oil: 100000, glass: 100000,
  khanLvl: 112, khanRage: 1440, khanMax: 2340, khanCd: 0, icicles: 500, snowLvl: 1, snowProg: 0,
  skips: { m10: 999, m30: 999, h1: 993, h5: 995, h24: 902 },
  market: { overseers: true, marauder: true, drill: true, gateOpen: false, feast: false, mapSpeed: true },
  hubRewards: [
    { id: 1, title: 'Rift Boss #1 Defeat', desc: '1x Relic Chest + 3,000 Berserkers & 3,000 Valkyries', ber: 3000, shd: 3000, shards: 0, claimed: false },
    { id: 2, title: 'Rift Boss #2 Defeat', desc: '1x Relic Chest + 15,000 Berserkers & 15,000 Valkyries', ber: 15000, shd: 15000, shards: 0, claimed: false },
    { id: 3, title: 'Rift Boss #3 Defeat', desc: '100 Rift Shards + 17,000 Berserkers & 17,000 Valkyries', ber: 17000, shd: 17000, shards: 100, claimed: false },
    { id: 4, title: 'Rift Boss #4 Defeat (Calc)', desc: '750 Rift Shards + 32,500 Berserkers & 32,500 Valkyries + 25 Bear Badges', ber: 32500, shd: 32500, shards: 750, claimed: false },
    { id: 5, title: 'Rift Boss #5 Defeat', desc: '1,750 Rift Shards + 50,000 Berserkers & 50,000 Valkyries + 50 Bear Badges', ber: 50000, shd: 50000, shards: 1750, claimed: false },
    { id: 6, title: 'Rift Boss #6 Defeat', desc: '2,500 Rift Shards + 62,500 Berserkers & 62,500 Valkyries + 65 XP', ber: 62500, shd: 62500, shards: 2500, claimed: false }
  ],
  atkFlank: 'f', defFlank: 'l', anon: false, target: { name: 'Nomad Invasion & Khan Camp', x: -175, y: 15, icon: '⛺' },
  waves: Array.from({ length: 9 }, () => ({ l: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] }, f: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }] }, r: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] } })),
  cyAtk: [{ id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }],
  def: { l: 100, f: 0, r: 0, slots: { l: ['black_bombs', 'black_bombs', 'arrow_slits', 'fire_moat', null], f: ['portcullis', 'black_bombs', 'arrow_slits', 'portcullis', 'fire_moat', null], r: ['arrow_slits', 'black_bombs', 'fire_moat', 'arrow_slits', null], k: ['r_elder', 'r_spore', 'r_witch', 'bf_ber', null] } },
  troops: { sh_mace: 25000, sh_xbow: 25000, r_baby: 15000, r_elder: 10000, r_spore: 8000, r_witch: 8000, bf_ber: 30000, bf_shd: 25000, bf_rng: 25000, gl_arc: 20000, cd_can: 15000, md_jarl: 20000, hr_dth: 20000 },
  tools: { giant_tab: 25000, huge_tab: 25000, khan_crn: 25000, rage_ban: 25000, shrapnel: 25000, hand_can: 25000, flame_th: 25000, war_wagon: 25000, boulders: 25000, black_bombs: 25000, arrow_slits: 25000, portcullis: 25000, fire_moat: 25000 },
  marches: new Array(), incomingHorns: new Array(), radialNode: null,
  reports: [{ from: 'Royal Herald', subj: 'Master Build v2.0 Live!', body: '9-Wave + 2,909 Courtyard Assault, Khan Lvl 112 Rage + Hourglasses, Orange Outbound / Blue Return March Lines, Radial Map Menu, Snowglobe & Outer Realms Blitz active!' }]
};
const cvs = document.getElementById('game-canvas'), ctx = cvs.getContext('2d');
let W = cvs.width = window.innerWidth, H = cvs.height = window.innerHeight, camX = 0, camY = 0, camZoom = 1, isDrag = false, dragStartX = 0, dragStartY = 0, dragDist = 0;
window.addEventListener('resize', () => { W = cvs.width = window.innerWidth; H = cvs.height = window.innerHeight; });
cvs.addEventListener('pointerdown', e => { isDrag = true; dragStartX = e.clientX - camX; dragStartY = e.clientY - camY; dragDist = 0; });
cvs.addEventListener('pointermove', e => { if (!isDrag) return; const nx = e.clientX - dragStartX, ny = e.clientY - dragStartY; dragDist += Math.hypot(nx - camX, ny - camY); camX = nx; camY = ny; });
cvs.addEventListener('pointerup', e => { isDrag = false; if (dragDist < 10) handleCanvasTap(e.clientX, e.clientY); });
cvs.addEventListener('wheel', e => { camZoom = Math.max(0.65, Math.min(1.65, camZoom - e.deltaY * 0.0008)); });
function isoPt(gx, gy, ox, oy) { return { x: ox + (gx - gy) * 34 * camZoom, y: oy + (gx + gy) * 18 * camZoom }; }
function drawDetailedBuilding(gx, gy, w, d, h, wallCol, roofCol, ox, oy, label, style) {
  const z = camZoom, hh = h * z, p0 = isoPt(gx, gy, ox, oy), p1 = isoPt(gx + w, gy, ox, oy), p2 = isoPt(gx + w, gy + d, ox, oy), p3 = isoPt(gx, gy + d, ox, oy);
  ctx.fillStyle = wallCol; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#3d240e'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#8f6b32'; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd970'; ctx.fillRect((p3.x + p2.x) * 0.5 - 3 * z, (p3.y + p2.y) * 0.5 - hh * 0.65, 5 * z, 7 * z);
  ctx.fillStyle = roofCol;
  if (style === 'tent') {
    const ap = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 16 * z };
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y - hh); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(ap.x, ap.y); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(ap.x, ap.y); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.lineTo(ap.x, ap.y); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y - hh); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (style === 'keep' || style === 'hall') {
      const rt = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 14 * z };
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(rt.x, rt.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.lineTo(rt.x, rt.y); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  if (label) { ctx.fillStyle = 'rgba(24,14,5,0.88)'; ctx.fillRect(p2.x - 48, p2.y - hh - 22, 96, 14); ctx.fillStyle = '#ffd970'; ctx.font = 'bold 8.5px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, p2.x, p2.y - hh - 12); }
}
function drawRichTree(x, y, col, kind) {
  const z = camZoom; ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 12 * z, 6 * z, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5c3a21'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, y - 14 * z); ctx.stroke(); ctx.fillStyle = col;
  if (kind === 'pine') { ctx.beginPath(); ctx.moveTo(x, y - 28 * z); ctx.lineTo(x - 10 * z, y - 10 * z); ctx.lineTo(x + 10 * z, y - 10 * z); ctx.closePath(); ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(x - 5 * z, y - 15 * z, 7 * z, 0, Math.PI * 2); ctx.arc(x + 5 * z, y - 15 * z, 7 * z, 0, Math.PI * 2); ctx.arc(x, y - 21 * z, 8 * z, 0, Math.PI * 2); ctx.fill(); }
}
let castleHitboxes = new Array(), mapHitboxes = new Array(), radialHitboxes = new Array();
function renderCastleView() {
  const th = REALMS[STATE.realm]; ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
  const ox = W / 2 + camX, oy = H * 0.27 + camY;
  for (let gx = -4; gx <= 8; gx++) for (let gy = -4; gy <= 8; gy++) {
    const p = isoPt(gx, gy, ox, oy), isMoat = (gx === -1 || gx === 5 || gy === -1 || gy === 5) && gx >= -1 && gx <= 5 && gy >= -1 && gy <= 5, isYard = gx >= 0 && gx <= 4 && gy >= 0 && gy <= 4;
    ctx.fillStyle = isMoat ? '#1d70b8' : (isYard ? th.tileA : th.tileB);
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 18 * camZoom); ctx.lineTo(p.x + 34 * camZoom, p.y); ctx.lineTo(p.x, p.y + 18 * camZoom); ctx.lineTo(p.x - 34 * camZoom, p.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.stroke();
  }
  drawDetailedBuilding(0, 0, 5, 0.35, 22, '#c9a642', '#f7dc88', ox, oy, null, 'wall'); drawDetailedBuilding(0, 0, 0.35, 5, 22, '#c9a642', '#f7dc88', ox, oy, null, 'wall');
  drawDetailedBuilding(0, 0, 0.7, 0.7, 34, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawDetailedBuilding(4.3, 0, 0.7, 0.7, 34, '#d9b650', '#1e4e79', ox, oy, null, 'keep');
  drawDetailedBuilding(0, 4.3, 0.7, 0.7, 34, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawDetailedBuilding(4.3, 4.3, 0.7, 0.7, 36, '#d9b650', '#8c2d23', ox, oy, '🏰 Portcullis Gate', 'keep');
  const blds = [
    { gx: 0.6, gy: 0.6, w: 1.3, d: 1.3, h: 48, wc: '#d9b650', rc: '#1e4e79', lbl: `👑 ${STATE.castleName}`, st: 'keep', act: () => UI.openDefense() },
    { gx: 2.2, gy: 0.6, w: 1.1, d: 1.1, h: 30, wc: '#b89846', rc: '#8c2d23', lbl: '⚔️ Grand Barracks', st: 'hall', act: () => UI.openModal('troops') },
    { gx: 3.6, gy: 0.6, w: 1.0, d: 1.0, h: 24, wc: '#a0522d', rc: '#7f1d1d', lbl: '🥩 Cattle Barn', st: 'hall', act: () => { STATE.beef += 25000; UI.updateHUD(); UI.toast('🥩 Cattle Barn: +25,000 Beef!'); } },
    { gx: 0.6, gy: 2.2, w: 1.1, d: 1.1, h: 28, wc: '#b89846', rc: '#1e4e79', lbl: '🛠️ Siege Workshop', st: 'hall', act: () => UI.openModal('tools') },
    { gx: 2.0, gy: 2.0, w: 0.9, d: 0.9, h: 22, wc: '#eab308', rc: '#b45309', lbl: '🍯 Royal Apiary', st: 'hall', act: () => { STATE.honey += 25000; UI.updateHUD(); UI.toast('🍯 Royal Apiary: +25,000 Honey!'); } },
    { gx: 3.6, gy: 1.9, w: 1.0, d: 1.0, h: 24, wc: '#b8860b', rc: '#d97706', lbl: '🍺 Royal Brewery', st: 'hall', act: () => UI.brewMead() },
    { gx: 0.6, gy: 3.5, w: 1.1, d: 1.0, h: 25, wc: '#475569', rc: '#1e293b', lbl: `${th.specIcon} ${th.specName}`, st: 'hall', act: () => { STATE[th.specKey] += 15000; UI.updateHUD(); UI.toast(`${th.specIcon} ${th.specName}: +15,000 ${th.specLabel}!`); } },
    { gx: 2.0, gy: 3.2, w: 1.2, d: 1.2, h: 16, wc: '#27ae60', rc: '#9b59b6', lbl: '🌳 Easter Park', st: 'park', act: () => UI.toast('Exalted Easter Park: +33,600 PO') },
    { gx: 0.2, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#4a235a', rc: '#9b59b6', lbl: '🥷 Shadow Tent (∞)', st: 'tent', act: () => UI.openModal('shadow') },
    { gx: 1.7, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#b45309', rc: '#f59e0b', lbl: `⛺ Khan Lvl ${STATE.khanLvl}`, st: 'tent', act: () => UI.openKhanCamp() },
    { gx: 3.2, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#0284c7', rc: '#38bdf8', lbl: '⛄ Snowglobe', st: 'tent', act: () => UI.openModal('snowglobe') },
    { gx: 4.8, gy: 6.0, w: 1.0, d: 1.0, h: 24, wc: '#d97706', rc: '#facc15', lbl: '🦅 Griffin Statue', st: 'keep', act: () => UI.toast('Winged Griffin Monument: +50% Glory & Loot!') }
  ];
  castleHitboxes = new Array();
  blds.forEach(b => { drawDetailedBuilding(b.gx, b.gy, b.w, b.d, b.h, b.wc, b.rc, ox, oy, b.lbl, b.st); const c = isoPt(b.gx + b.w / 2, b.gy + b.d / 2, ox, oy); castleHitboxes.push({ x: c.x, y: c.y - b.h * 0.5, act: b.act }); });
  [{ gx: -2.1, gy: 1.2, k: 'pine' }, { gx: -2.2, gy: 3.8, k: 'oak' }, { gx: 6.4, gy: 1.0, k: 'pine' }, { gx: 6.3, gy: 3.5, k: 'oak' }].forEach(t => { const p = isoPt(t.gx, t.gy, ox, oy); drawRichTree(p.x, p.y, th.tree, t.k); });
}
function renderMapView() {
  const th = REALMS[STATE.realm]; ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
  const cx = W / 2 + camX, cy = H / 2 + camY;
  for (let gx = -420; gx <= 420; gx += 105) for (let gy = -420; gy <= 420; gy += 105) {
    const px = cx + gx + ((gy / 105) % 2) * 45, py = cy + gy;
    ctx.fillStyle = th.tileA; ctx.beginPath(); ctx.ellipse(px, py + 10, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); drawRichTree(px, py + 5, th.tree, (gx + gy) % 2 === 0 ? 'pine' : 'oak');
  }
  STATE.marches.forEach((m, idx) => {
    m.progress += (m.returning && STATE.market.mapSpeed) ? 0.008 : 0.003;
    const sx = cx + m.fromX, sy = cy + m.fromY, ex = cx + m.toX, ey = cy + m.toY, mx = sx + (ex - sx) * m.progress, my = sy + (ey - sy) * m.progress;
    ctx.strokeStyle = m.incoming ? '#ef4444' : (m.returning ? '#38bdf8' : (m.support ? '#22c55e' : '#f97316'));
    ctx.lineWidth = 3.5; ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.font = '15px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(m.incoming ? '👹⚔️👹' : (m.returning ? '💰🛡️🐎' : (m.support ? '🛡️🐎🛡️' : '🚩⚔️🛡️⚔️')), mx, my);
    if (m.progress >= 1) {
      STATE.marches.splice(idx, 1);
      if (m.incoming) {
        STATE.incomingHorns.pop(); UI.updateHorns();
        const wt = [...STATE.def.slots.l, ...STATE.def.slots.f, ...STATE.def.slots.r].filter(Boolean).length;
        const dt = (STATE.troops.r_elder || 0) + (STATE.troops.r_spore || 0) + (STATE.troops.r_witch || 0) + (STATE.troops.bf_ber || 0) + (STATE.troops.md_jarl || 0);
        const dp = (wt * 45000) + (dt * 12), ep = 480000;
        if (dp >= ep) { STATE.gold += 120000; STATE.khanRage += 200; COMPS[2].pts += 8500; UI.updateHUD(); UI.showReport('HEROIC DEFENSE VICTORY!', `Defense Power (${dp.toLocaleString()}) crushed ${ep.toLocaleString()}! Earned +120,000 Coins, +200 Khan Rage & +8,500 Glory!`); }
        else { STATE.gold = Math.max(0, STATE.gold - 25000); UI.updateHUD(); UI.showReport('DEFEAT vs Warlord', `Defense Power (${dp.toLocaleString()}) overwhelmed by ${ep.toLocaleString()}. Equip Wall Tools or claim Gifts!`); }
      } else if (m.returning) {
        UI.toast(`💰 Returning army arrived home with loot from ${m.targetName}!`);
      } else if (m.support) {
        UI.showReport('Garrison Support Arrived', `Your chosen defenders reinforced ${m.targetName}!`);
      } else {
        const comp = COMPS.find(x => x.name === m.targetName), mult = TIERS[STATE.tier].mult * (STATE.market.marauder ? 1.9 : 1), coins = Math.round(31031 * mult), wd = Math.round(166280 * mult);
        STATE.gold += coins; STATE.wood += wd; STATE.stone += wd; STATE.food += Math.round(151060 * mult);
        let extra = '';
        if (comp) {
          const ptsWon = Math.round(25696 * mult); comp.pts += ptsWon;
          comp.loot.forEach(k => { STATE[k] += Math.round(143450 * mult); });
          if (comp.id === 'nomads') { STATE.khanRage += 200; STATE.khanCd = 720; if (STATE.khanRage >= STATE.khanMax) { STATE.khanLvl++; STATE.khanRage = 0; STATE.khanMax += 500; } }
          extra = ` • +${ptsWon.toLocaleString()} ${comp.cur} & +200 Khan Rage!`;
        } else { const rbs = Math.round(150 * mult); STATE.rubies += rbs; extra = ` • +${rbs} Rubies & Hero Relic Gear!`; }
        STATE.marches.push({ fromX: m.toX, fromY: m.toY, toX: 0, toY: 0, targetName: m.targetName, returning: true, progress: 0 });
        UI.updateHUD();
        UI.showReport(`VICTORY vs ${m.targetName} [${TIERS[STATE.tier].label}]`, `9 Waves + 2,909 Courtyard breached the walls! Looted +${coins.toLocaleString()} Coins, +${wd.toLocaleString()} Wood/Stone${extra} (Blue return line active!)`);
      }
    }
  });
  const nodes = [
    { name: 'Sir G Main Castle', x: 0, y: 0, icon: '🏰', type: 'OUTPOST' },
    { name: '8-Food Outpost', x: -145, y: -105, icon: '🌾', type: 'OUTPOST' },
    { name: 'Cattle Beef Outpost', x: 145, y: -115, icon: '🥩', type: 'OUTPOST' },
    { name: 'Royal Apiary Outpost', x: 155, y: -55, icon: '🍯', type: 'OUTPOST' },
    { name: 'Robber Baron (Lvl 81)', x: -85, y: -55, icon: '🏴', type: 'BARON' },
    { name: 'Alliance Glory Monument', x: 95, y: -35, icon: '🗿', type: 'MONUMENT' },
    { name: 'Lady Rowena (Ally)', x: -145, y: 115, icon: '🛡️', type: 'ALLY' },
    ...COMPS.map(c => ({ name: c.name, x: c.x, y: c.y, icon: c.icon, type: 'COMP' }))
  ];
  mapHitboxes = new Array();
  nodes.forEach(n => { const nx = cx + n.x, ny = cy + n.y; ctx.fillStyle = '#f4ead6'; ctx.strokeStyle = n.type === 'OUTPOST' ? '#d4941a' : (n.type === 'ALLY' ? '#2980b9' : '#c0392b'); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(nx, ny, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.font = '19px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(n.icon, nx, ny + 6); ctx.fillStyle = 'rgba(30,18,8,0.85)'; ctx.fillRect(nx - 58, ny + 25, 116, 14); ctx.fillStyle = '#ffd970'; ctx.font = 'bold 8.5px sans-serif'; ctx.fillText(n.name, nx, ny + 35); mapHitboxes.push({ x: nx, y: ny, node: n }); });
  radialHitboxes = new Array();
  if (STATE.radialNode) {
    const rn = STATE.radialNode, rx = cx + rn.x, ry = cy + rn.y;
    ctx.strokeStyle = '#ffd970'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(rx, ry, 52, 0, Math.PI * 2); ctx.stroke();
    const btns = rn.type === 'OUTPOST' ? [{ ico: '🏰', lbl: 'Visit', a: () => { STATE.castleName = rn.name; GAME.setScene('castle'); } }, { ico: '🛡️', lbl: 'Defend', a: () => UI.openDefense() }]
      : (rn.type === 'ALLY' ? [{ ico: '🛡️', lbl: 'Support', a: () => UI.openSupport(rn.name, rn.x, rn.y) }, { ico: '📦', lbl: 'Cargo', a: () => UI.toast(`Resources sent to ${rn.name}!`) }]
      : [{ ico: '🎯', lbl: 'Attack', a: () => { STATE.target = rn; UI.openAttack(); } }, { ico: '🔥', lbl: 'Taunt', a: () => UI.tauntKhan() }, { ico: '🥷', lbl: 'Spy', a: () => UI.toast(`Espionage: 17,931 Defenders • ${TIERS[STATE.tier].label}`) }]);
    btns.forEach((b, i) => { const ang = -Math.PI / 2 + (i - (btns.length - 1) / 2) * 1.1, bx = rx + Math.cos(ang) * 52, by = ry + Math.sin(ang) * 52; ctx.fillStyle = '#3d2510'; ctx.strokeStyle = '#ffd970'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.font = '14px sans-serif'; ctx.fillText(b.ico, bx, by + 5); radialHitboxes.push({ x: bx, y: by, act: b.a }); });
  }
}
function handleCanvasTap(px, py) {
  if (STATE.scene === 'castle') { const h = castleHitboxes.find(b => Math.hypot(px - b.x, py - b.y) < 34); if (h) h.act(); }
  else {
    const rh = radialHitboxes.find(r => Math.hypot(px - r.x, py - r.y) < 22);
    if (rh) { STATE.radialNode = null; return rh.act(); }
    const h = mapHitboxes.find(m => Math.hypot(px - m.x, py - m.y) < 30);
    STATE.radialNode = h ? h.node : null;
  }
}
function mainLoop() { if (STATE.scene === 'castle') renderCastleView(); else renderMapView(); document.getElementById('move-cnt').textContent = STATE.marches.length; requestAnimationFrame(mainLoop); }
const GAME = {
  setScene(sc) { STATE.scene = sc; camX = 0; camY = 0; STATE.radialNode = null; document.getElementById('scene-badge').textContent = sc === 'castle' ? 'CASTLE VIEW' : 'WORLD MAP'; document.getElementById('nav-castle').classList.toggle('active', sc === 'castle'); document.getElementById('nav-map').classList.toggle('active', sc === 'map'); },
  setRealm(r) { STATE.realm = r; STATE.castleName = REALMS[r].name; document.querySelectorAll('.realm-btn').forEach(b => b.classList.toggle('active', b.dataset.realm === r)); UI.toast('Entered ' + REALMS[r].name); },
  triggerIncomingRaid() { this.setScene('map'); STATE.incomingHorns.push({ attacker: 'Lord Tronclad (PvP)', eta: '04:30' }); STATE.marches.push({ fromX: 195, fromY: 25, toX: 0, toY: 0, incoming: true, progress: 0 }); UI.updateHorns(); UI.toast('📯 INCOMING ATTACK HORN! Lord Tronclad is marching!'); }
};
const UI = {
  fmt(n) { return n >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(0) + 'K' : n; },
  updateHUD() { ['gold','rubies','beef','honey','mead','food','wood','stone','iron','coal','oil','glass'].forEach(k => { const el = document.getElementById('res-' + (k === 'rubies' ? 'ruby' : k)); if (el) el.textContent = this.fmt(STATE[k]); }); document.getElementById('hub-cnt').textContent = STATE.hubRewards.filter(x => !x.claimed).length; },
  brewMead() { if (STATE.food < 25000 || STATE.honey < 25000) return this.toast('⚠️ Need 25K Food + 25K Honey!'); STATE.food -= 25000; STATE.honey -= 25000; STATE.mead += 25000; this.updateHUD(); this.toast('🍺 Royal Brewery: +25,000 Mead brewed!'); },
  updateHorns() { const c = STATE.incomingHorns.length; document.getElementById('horn-atk-cnt').textContent = c; document.getElementById('horn-atk').classList.toggle('active', c > 0); },
  openHornPanel() { this.openModalRaw('📯 INCOMING HORNS', STATE.incomingHorns.length ? STATE.incomingHorns.map(h => `<div class="crd"><b>⚠️ ${h.attacker}</b><span>ETA ${h.eta}</span></div>`).join('') : '<div class="crd"><b>No incoming attacks. Tap "Test Horn" on the right!</b></div>'); },
  toggleChat() { const d = document.getElementById('chat-dock'); d.classList.toggle('expanded'); document.getElementById('chat-toggle-lbl').textContent = d.classList.contains('expanded') ? '▼ Collapse' : '▲ Expand'; },
  appendChat(m) { const l = document.getElementById('chat-log'); l.innerHTML += `<div><b style="color:#ffd970">[${m.alliance}] ${m.sender}:</b> ${m.text}</div>`; l.scrollTop = l.scrollHeight; },
  sendChat() { const i = document.getElementById('chat-inp'), t = i.value.trim(); if (!t) return; i.value = ''; this.appendChat({ sender: 'Sir G of Maltby', alliance: 'SIR G', text: t }); },
  closeModal() { document.getElementById('modal-overlay').classList.remove('open'); },
  openModalRaw(t, h) { document.getElementById('modal-title').textContent = t; document.getElementById('modal-body').innerHTML = h; document.getElementById('modal-overlay').classList.add('open'); },
  tauntKhan() { GAME.setScene('map'); STATE.incomingHorns.push({ attacker: `Khan Revenge (Lvl ${STATE.khanLvl})`, eta: '01:30' }); STATE.marches.push({ fromX: -175, fromY: 15, toX: 0, toY: 0, incoming: true, progress: 0 }); this.updateHorns(); this.toast(`🔥 Khan Taunted! Revenge army marching on your castle!`); },
  openKhanCamp() { this.openModalRaw(`⛺ KHAN CAMP LEVEL ${STATE.khanLvl}`, `<div class="crd"><div><b>Khan Rage: ${STATE.khanRage} / ${STATE.khanMax}</b><div style="font-size:10px">Cooldown: ${STATE.khanCd > 0 ? STATE.khanCd + 's' : 'Ready!'} • Hourglasses: 10m x${STATE.skips.m10}, 30m x${STATE.skips.m30}, 1h x${STATE.skips.h1}</div></div><button class="y-btn" onclick="STATE.khanCd=0;STATE.skips.m30--;UI.openKhanCamp();UI.toast('⏱️ 30m Time-Skip used!')">Skip CD</button></div><div class="crd"><b>Taunt the Khan (+200 Rage • Triggers Revenge Attack)</b><button class="g-btn" onclick="UI.closeModal();UI.tauntKhan()">🔥 Taunt Khan</button></div>`); },
  openAttack() {
    const tg = STATE.target, fk = STATE.atkFlank, gn = GENERALS[STATE.genIdx], uCap = fk === 'f' ? 280 : 137, tCap = fk === 'f' ? 50 : 40, cyUsed = STATE.cyAtk.reduce((a, b) => a + b.c, 0);
    let h = `<div class="crd" style="background:#5c4332;color:#fff"><div><b>🥷 Sir G vs ${tg.icon} ${tg.name}</b><div style="font-size:10px;color:#ffd970">${gn.name} • Tier: ${TIERS[STATE.tier].label}</div></div><button class="y-btn" onclick="STATE.genIdx=(STATE.genIdx+1)%GENERALS.length;UI.openAttack()">Swap Gen</button></div><div style="display:flex;gap:4px"><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='l';UI.openAttack()">⬅️ Left (137)</button><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='f';UI.openAttack()">⬆️ Front (280)</button><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='r';UI.openAttack()">➡️ Right (137)</button><button class="y-btn" style="flex:1" onclick="UI.autoFill()">⚡ Auto-Fill 9W+CY</button></div>`;
    STATE.waves.slice(0, 4).forEach((w, wi) => { const d = w[fk], uu = d.u.reduce((a, b) => a + b.c, 0), tu = d.t.reduce((a, b) => a + b.c, 0); h += `<div class="w-hdr"><span>Wave ${wi + 1} (${fk.toUpperCase()}) • Waves 5–9 Synced</span><span>+${(uu * 1028).toLocaleString()} PWR</span></div><div class="w-grid"><div><small>Units ${uu}/${uCap}</small><div class="slots-row">${d.u.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('u',${wi},${i},${uCap})">${b.id ? TROOPS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div><div><small>Tools ${tu}/${tCap}</small><div class="slots-row">${d.t.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('t',${wi},${i},${tCap})">${b.id ? TOOLS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div></div>`; });
    h += `<div class="w-hdr" style="background:linear-gradient(180deg,#60a5fa,#2563eb);color:#fff"><span>★ COURTYARD ASSAULT (4 BOXES)</span><span>Units ${cyUsed} / 2,909 (+4.65M PWR)</span></div><div class="w-grid" style="grid-template-columns:1fr"><div class="slots-row">${STATE.cyAtk.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('cy',0,${i},2909)">${b.id ? TROOPS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div><div class="crd"><button class="y-btn" onclick="STATE.anon=!STATE.anon;UI.openAttack()">${STATE.anon ? '🥷 Shadow Hit' : '⚔️ Named Attack'}</button><span>🟠 Outbound: 00:03:00</span><button class="g-btn" onclick="UI.launchAttack()">🚀 Attack</button></div>`;
    this.openModalRaw(`🔥 9-WAVE + 2,909 COURTYARD: ${tg.name}`, h);
  },
  autoFill() { STATE.waves.forEach(w => { w.l.u = [{ id: 'bf_ber', c: 69 }, { id: 'gl_arc', c: 68 }]; w.l.t = [{ id: 'giant_tab', c: 20 }, { id: 'shrapnel', c: 20 }]; w.f.u = [{ id: 'bf_ber', c: 140 }, { id: 'md_jarl', c: 140 }]; w.f.t = [{ id: 'flame_th', c: 18 }, { id: 'hand_can', c: 16 }, { id: 'war_wagon', c: 16 }]; w.r.u = [{ id: 'bf_shd', c: 69 }, { id: 'bf_rng', c: 68 }]; w.r.t = [{ id: 'huge_tab', c: 20 }, { id: 'rage_ban', c: 20 }]; }); STATE.cyAtk = [{ id: 'bf_ber', c: 728 }, { id: 'md_jarl', c: 727 }, { id: 'gl_arc', c: 727 }, { id: 'cd_can', c: 727 }]; this.openAttack(); this.toast('Auto-filled all 9 Waves + 2,909 Courtyard Assault!'); },
  editSlot(k, wi, bi, cap) { const fk = STATE.atkFlank, arr = k === 'cy' ? STATE.cyAtk : (k === 'u' ? STATE.waves[wi][fk].u : STATE.waves[wi][fk].t), list = k === 't' ? TOOLS.filter(x => x.side === 'atk') : TROOPS.filter(x => x.role !== 'def'); this.openModalRaw('Select Unit / Tool', `<button class="y-btn" onclick="UI.openAttack()">⬅ Back</button>` + list.map(it => `<div class="crd"><div><b>${it.icon} ${it.name}</b><div style="font-size:10px">${it.tag || it.eff}</div></div><button class="y-btn" onclick="UI.assignSlot('${k}',${wi},${bi},'${it.id}',${cap})">Assign</button></div>`).join('')); },
  assignSlot(k, wi, bi, id, cap) { const fk = STATE.atkFlank, arr = k === 'cy' ? STATE.cyAtk : (k === 'u' ? STATE.waves[wi][fk].u : STATE.waves[wi][fk].t); arr[bi].id = id; arr[bi].c = Math.floor(cap / arr.length); if (k === 'u' || k === 't') STATE.waves.forEach(w => { w[fk][k][bi] = { id, c: arr[bi].c }; }); this.openAttack(); },
  launchAttack() { this.closeModal(); GAME.setScene('map'); const tg = STATE.target; STATE.marches.push({ fromX: 0, fromY: 0, toX: tg.x, toY: tg.y, targetName: tg.name, progress: 0 }); this.toast(`🟠 Outbound 9-Wave + 2,909 Courtyard squad marching to ${tg.name}!`); },
  openSupport(ally, ax, ay) {
    if (!STATE.supPick) STATE.supPick = { r_elder: 500, r_spore: 400, r_witch: 400, bf_ber: 500, md_jarl: 282 };
    const tot = Object.values(STATE.supPick).reduce((a, b) => a + b, 0);
    const rows = TROOPS.filter(t => t.role !== 'atk').map(t => `<div class="crd"><div><b>${t.icon} ${t.name}</b><div style="font-size:10px">Selected: <b>${STATE.supPick[t.id] || 0}</b></div></div><div><button class="y-btn" onclick="STATE.supPick['${t.id}']=Math.max(0,(STATE.supPick['${t.id}']||0)-200);UI.openSupport('${ally}',${ax},${ay})">-200</button> <button class="y-btn" onclick="STATE.supPick['${t.id}']=(STATE.supPick['${t.id}']||0)+200;UI.openSupport('${ally}',${ax},${ay})">+200</button></div></div>`).join('');
    this.openModalRaw(`🛡️ SEND GARRISON SUPPORT TO ${ally}`, `<div class="crd" style="background:#1e3a8a;color:#fff"><b>Selected: ${tot.toLocaleString()} / 2,082 Cap</b><span>Stay: 6h</span></div>` + rows + `<div class="crd"><b>Reinforce ${ally}?</b><button class="g-btn" onclick="UI.closeModal();STATE.marches.push({fromX:0,fromY:0,toX:${ax},toY:${ay},targetName:'${ally} (${tot} Defenders)',support:true,progress:0});UI.toast('🛡️ Sent ${tot} chosen defenders to ${ally}!')">🚀 Send Support</button></div>`);
  },
  openDefense() {
    const df = STATE.defFlank, s = STATE.def.slots[df], isCY = df === 'k';
    this.openModalRaw('🛡️ WALL & COURTYARD DEFENSE (2,082 CAP)', `<div class="crd"><b>Courtyard Garrison: 🐉 ${STATE.troops.r_elder} Wyverns • 🍄 ${STATE.troops.r_spore} Spores • 🔮 ${STATE.troops.r_witch} Witch • 🪓 ${STATE.troops.bf_ber} Beef • 🍻 ${STATE.troops.md_jarl} Mead</b></div><div style="display:flex;gap:5px;justify-content:center"><button class="y-btn" onclick="STATE.defFlank='l';UI.openDefense()">◀ Left</button><button class="y-btn" onclick="STATE.defFlank='f';UI.openDefense()">▲ Front</button><button class="y-btn" onclick="STATE.defFlank='r';UI.openDefense()">▶ Right</button><button class="y-btn" onclick="STATE.defFlank='k';UI.openDefense()">🏰 Courtyard (2,082)</button></div><div class="slots-row" style="justify-content:center;padding:10px;background:#efe3cc;border-radius:6px">${s.map((x, i) => x ? `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]=null;UI.openDefense()">${(TOOLS.find(z => z.id === x) || TROOPS.find(z => z.id === x)).icon}<span>${isCY ? '520' : '999'}</span></div>` : `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]='${isCY ? 'r_elder' : 'black_bombs'}';UI.openDefense()">+</div>`).join('')}</div>`);
  },
  showReport(s, b) { STATE.reports.unshift({ from: '📜 Battle Report', subj: s, body: b }); this.openModalRaw('📜 DETAILED BATTLE REPORT', `<div class="crd" style="flex-direction:column;align-items:stretch"><b>${s}</b><p style="font-size:11.5px;margin:8px 0">${b}</p><button class="g-btn" onclick="UI.closeModal()">Close</button></div>`); },
  openModal(tp) {
    if (tp === 'events') {
      const tb = `<div class="crd" style="background:#4a2e16;color:#ffd970;flex-wrap:wrap"><b>Tier:</b>` + Object.keys(TIERS).map(k => `<button class="y-btn" style="opacity:${STATE.tier===k?1:0.55}" onclick="STATE.tier='${k}';UI.openModal('events')">${TIERS[k].label}</button>`).join('') + `</div>`;
      this.openModalRaw('🏆 EVENTS & OUTER REALMS BLITZ', tb + COMPS.map(c => `<div class="crd"><div><b>${c.icon} ${c.name}</b><div style="font-size:10px">⏳ ${c.timer} • <b>${c.pts.toLocaleString()} ${c.cur}</b></div></div><div style="display:flex;gap:4px">${c.enterable ? `<button class="y-btn" onclick="STATE.castleName='${c.name}';GAME.setScene('castle');UI.closeModal();UI.toast('Journeyed to ${c.name}!')">Enter</button>` : ''}<button class="g-btn" onclick="STATE.target={name:'${c.name}',x:${c.x},y:${c.y},icon:'${c.icon}'};UI.openAttack()">Attack</button></div></div>`).join(''));
    } else if (tp === 'snowglobe') this.openModalRaw('⛄ THE ENCHANTED SNOWGLOBE', `<div class="crd"><div><b>❄️ Icicles: ${STATE.icicles} • Snowglobe Level ${STATE.snowLvl} (${STATE.snowProg}/5)</b><div style="font-size:10px">Offer 100 Icicles to unlock festive milestone chests & Relic gear!</div></div><button class="g-btn" onclick="if(STATE.icicles>=100){STATE.icicles-=100;STATE.snowProg++;if(STATE.snowProg>=5){STATE.snowLvl++;STATE.snowProg=0;}UI.openModal('snowglobe');UI.toast('🎁 Snowglobe Milestone Unlocked!');}">GIVE 100 ❄️</button></div>`);
    else if (tp === 'hub') this.openModalRaw('💰 REWARD HUB (RIFT BOSSES #1–#6)', STATE.hubRewards.map((r, i) => `<div class="crd"><div><b>${r.title}</b><div style="font-size:10px">${r.desc}</div></div><button class="g-btn" onclick="if(!STATE.hubRewards[${i}].claimed){STATE.hubRewards[${i}].claimed=true;STATE.troops.bf_ber+=${r.ber};STATE.troops.bf_shd+=${r.shd};COMPS[5].pts+=${r.shards};UI.updateHUD();UI.openModal('hub');UI.toast('Collected ${r.title}!');}">${r.claimed ? 'Collected ✓' : 'Collect'}</button></div>`).join(''));
    else if (tp === 'market') this.openModalRaw("👑 THE KING'S MARKET & HEROES", `<div class="crd"><b>⚔️ Marauder (+90% Loot/Glory) & Drill Instructor (+80% Speed)</b><button class="g-btn" onclick="STATE.market.marauder=true;STATE.market.drill=true;UI.toast('Marauder & Drill Instructor Active!')">Active ✓</button></div><div class="crd"><b>🗺️ Buy Maps (+1,000% Blue Return Line Speed)</b><button class="g-btn" onclick="STATE.market.mapSpeed=true;UI.toast('+1,000% Return Speed Active!')">Active ✓</button></div><div class="crd"><b>🏰 Open Castle Gate (6 Hours • 450 Rubies)</b><button class="y-btn" onclick="STATE.rubies-=450;STATE.market.gateOpen=true;UI.updateHUD();UI.toast('Castle Gate Opened for 6h!')">450 💎</button></div>`);
    else if (tp === 'movements') this.openModalRaw('🐎 MOVEMENTS (ORANGE OUTBOUND / BLUE RETURN)', STATE.marches.length ? STATE.marches.map(m => `<div class="crd"><b>${m.returning ? '🔵 Returning from' : (m.incoming ? '🔴 Incoming:' : '🟠 Outbound to')} ${m.targetName}</b><span>${Math.round(m.progress * 100)}%</span></div>`).join('') : '<div class="crd"><b>No active movements right now.</b></div>');
    else if (tp === 'shadow') this.openModalRaw('🥷 PERMANENT SHADOW TENT (∞)', TROOPS.filter(x => x.cat === 'sh').map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b></div><button class="y-btn" onclick="STATE.troops['${t.id}']+=5000;UI.openModal('shadow')">+5,000</button></div>`).join(''));
    else if (tp === 'troops') this.openModalRaw('⚔️ BARRACKS: BEEF, MEAD & RIFT', TROOPS.map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b><div style="font-size:10px">${t.tag}</div></div><button class="y-btn" onclick="STATE.troops['${t.id}']+=2500;UI.openModal('troops')">+2,500</button></div>`).join(''));
    else if (tp === 'tools') this.openModalRaw('🛠️ SIEGE & DEFENSE WORKSHOP', TOOLS.map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.tools[t.id].toLocaleString()})</b><div style="font-size:10px">${t.eff}</div></div><button class="y-btn" onclick="STATE.tools['${t.id}']+=500;UI.openModal('tools')">+500</button></div>`).join(''));
    else if (tp === 'mail') this.openModalRaw('✉️ BATTLE REPORTS', STATE.reports.map(r => `<div class="crd" style="flex-direction:column;align-items:flex-start"><b>${r.from}: ${r.subj}</b><div style="font-size:10.5px">${r.body}</div></div>`).join(''));
    else if (tp === 'shop') this.openModalRaw('🛒 SOVEREIGN WEBSHOP', `<div class="crd"><div><b>👑 Founder Sovereign Mega-Crate (112k Rubies + 9-Wave Dial)</b></div><button class="g-btn" onclick="STATE.rubies+=112000;UI.updateHUD();UI.toast('Purchased Mega-Crate!')">£19.99</button></div><div class="crd"><div><b>🎁 Daily Free Sovereign Gift</b></div><button class="g-btn" onclick="STATE.rubies+=500;UI.updateHUD();UI.toast('+500 Free Rubies!')">FREE</button></div>`);
  },
  toast(m) { const el = document.getElementById('toast'); el.textContent = m; el.style.display = 'block'; clearTimeout(this._t); this._t = setTimeout(() => { el.style.display = 'none'; }, 2600); }
};

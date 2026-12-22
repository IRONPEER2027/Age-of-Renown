const REALMS = {
  green: { name: 'Emerald Heartland (Main)', bg: '#4e7d2b', tileA: '#639c38', tileB: '#578c30', tree: '#235915', specName: 'Ironworks', specIcon: '⛓️', specKey: 'iron', specLabel: 'Iron', nodes: [{ name: 'Sir G Main Castle', x: 0, y: 0, icon: '🏰', type: 'OUTPOST' }, { name: '8-Food Outpost', x: -145, y: -95, icon: '🌾', type: 'OUTPOST' }, { name: 'Cattle Beef Outpost', x: 145, y: -105, icon: '🥩', type: 'OUTPOST' }, { name: 'Royal Apiary Outpost', x: 155, y: -40, icon: '🍯', type: 'OUTPOST' }, { name: 'Robber Baron (Lvl 81)', x: -85, y: -45, icon: '🏴', type: 'BARON' }, { name: 'Alliance Monument', x: 95, y: -25, icon: '🗿', type: 'MONUMENT' }, { name: 'Lady Rowena (Ally)', x: -135, y: 95, icon: '🛡️', type: 'ALLY' }] },
  ice:   { name: 'Everwinter Glacier (Ice)', bg: '#bfd9e8', tileA: '#e3f2fa', tileB: '#d4eaf7', tree: '#3b7696', specName: 'Charcoal Burner', specIcon: '⚫', specKey: 'coal', specLabel: 'Coal', nodes: [{ name: 'Frostpeak Citadel', x: 0, y: 0, icon: '❄️', type: 'OUTPOST' }, { name: 'Coal Village', x: -120, y: -75, icon: '⚫', type: 'BARON' }, { name: 'Barbarian Tower (Lvl 51)', x: 115, y: 65, icon: '🪓', type: 'BARON' }] },
  sands: { name: 'Burning Sands (Sands)', bg: '#cfa963', tileA: '#ebd096', tileB: '#e0c182', tree: '#2e7d32', specName: 'Olive Oil Press', specIcon: '🛢️', specKey: 'oil', specLabel: 'Oil', nodes: [{ name: 'Scorched Dunes Keep', x: 0, y: 0, icon: '🏜️', type: 'OUTPOST' }, { name: 'Olive Oil Village', x: -125, y: -65, icon: '🛢️', type: 'BARON' }, { name: 'Desert Tower (Lvl 61)', x: 110, y: 70, icon: '🦂', type: 'BARON' }] },
  fire:  { name: 'Fire Peaks (Obsidian)', bg: '#2e1d18', tileA: '#472f28', tileB: '#3b2620', tree: '#8c2d19', specName: 'Glassworks', specIcon: '🪟', specKey: 'glass', specLabel: 'Glass', nodes: [{ name: 'Obsidian Spire Keep', x: 0, y: 0, icon: '🌋', type: 'OUTPOST' }, { name: 'Glass Village', x: -115, y: -80, icon: '🪟', type: 'BARON' }, { name: 'Dragon Fortress (Lvl 81)', x: 120, y: 60, icon: '🐉', type: 'BARON' }] },
  storm: { name: 'The Storm Islands', bg: '#105c85', tileA: '#1a7fb5', tileB: '#1570a1', tree: '#198053', specName: 'Aquamarine Dock', specIcon: '💎', specKey: 'rubies', specLabel: 'Aquamarine', nodes: [{ name: 'Storm Harbor Castle', x: 0, y: 0, icon: '⚓', type: 'OUTPOST' }, { name: 'Aquamarine Island', x: -120, y: -70, icon: '💎', type: 'BARON' }, { name: 'Storm Fort (Lvl 80)', x: 115, y: 75, icon: '🏴‍☠️', type: 'BARON' }] }
};
const COMPS = [
  { id: 'nomads', name: 'Nomad Invasion & Khan Camp', timer: '07:17:49', cur: 'Khan Tablets', pts: 952464, allyPts: 16159516, icon: '⛺', loot: ['oil', 'glass'], bg: '#b88b4a', targets: [{ name: 'Khan Camp (Lvl 112)', x: 0, y: -90, icon: '👑', type: 'COMP' }, { name: 'Nomad Camp (Lvl 90)', x: -115, y: 40, icon: '⛺', type: 'COMP' }] },
  { id: 'samurai', name: 'Eastern Shogunate (Samurai)', timer: '4d 08h', cur: 'Shogun Tokens', pts: 38000, allyPts: 4200000, icon: '⛩️', loot: ['coal', 'iron'], bg: '#4b6b3c', targets: [{ name: 'Shogun Daimyo Camp', x: 0, y: -90, icon: '⛩️', type: 'COMP' }] },
  { id: 'glory', name: 'Crimson War / Glory Clash', timer: '2d 19h', cur: 'Glory Points', pts: 125000, allyPts: 9850000, icon: '⚔️', loot: ['iron', 'coal', 'oil', 'glass'], bg: '#5a382e', targets: [{ name: 'Bloodcrow Warlord (Lvl 70)', x: 0, y: -90, icon: '🦅', type: 'COMP' }] },
  { id: 'blitz', name: 'Outer Realms (Our Blitz)', timer: '2d 03h', cur: 'Outer Tokens', pts: 2668, allyPts: 185000, icon: '⚡', loot: ['iron', 'oil'], bg: '#2f5d62', targets: [{ name: 'Blitz Citadel Rank #1', x: 0, y: -90, icon: '⚡', type: 'COMP' }] },
  { id: 'rift', name: 'Rift Raid (Boss #1-#6)', timer: '4d 11h', cur: 'Rift Shards', pts: 14200, allyPts: 640000, icon: '🌋', loot: ['glass', 'coal'], bg: '#3b1f2b', targets: [{ name: 'Rift Elder Boss #6', x: 0, y: -90, icon: '🐉', type: 'COMP' }] },
  { id: 'berimond', name: 'Battle for Sovereign Vale', timer: 'Active', cur: 'Gallantry', pts: 24500, allyPts: 1250000, icon: '🦁', loot: ['coal', 'oil', 'iron'], bg: '#4e7d2b', targets: [{ name: 'Red Lion Capital', x: 0, y: -90, icon: '🦁', type: 'COMP' }] }
];
const TROOPS = [
  { id: 'sh_mace', name: 'Shadow Maceman (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🥷' },
  { id: 'sh_xbow', name: 'Shadow Crossbow (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🏹' },
  { id: 'r_baby', name: 'Rift Hatchling (Baby Wyvern)', role: 'atk', cat: 'rf', tag: 'ATK ONLY • BABY WYVERN', icon: '🐣' },
  { id: 'r_elder', name: 'Great Rift Wyvern (Elder)', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • ELDER DRAKE', icon: '🐉' },
  { id: 'r_spore', name: 'Thorn Spore Gnasher', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • SPORE BEAST', icon: '🍄' },
  { id: 'r_witch', name: 'Rift Mist Enchantress', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • MIST WITCH', icon: '🔮' },
  { id: 'bf_ber', name: 'Frost Berserker (🥩 Beef)', role: 'both', cat: 'bf', tag: '+1,170 MELEE • BARN BEEF', icon: '🪓' },
  { id: 'bf_shd', name: 'Shield-maiden (🥩 Beef)', role: 'both', cat: 'bf', tag: '+1,029 MELEE • BARN BEEF', icon: '🛡️' },
  { id: 'gl_arc', name: 'Glacial Amazon Archer', role: 'both', cat: 'bf', tag: '+815 RANGED • +60 LOOT', icon: '❄️' },
  { id: 'md_jarl', name: 'Royal Mead Jarl (🍺 Mead)', role: 'both', cat: 'md', tag: 'FOOD+HONEY BREW • ELITE', icon: '🍻' },
  { id: 'hr_dth', name: 'Deathly Horror (🌾 Food)', role: 'atk', cat: 'hr', tag: '+355 MELEE • GRANARY FOOD', icon: '💀' }
];
const TOOLS = [
  { id: 'nomad_t', name: 'Nomad Siege Tools', side: 'atk', eff: '-25% Nomad Wall/Gate', icon: '🪜' },
  { id: 'nomad_c', name: 'Giant Nomad Tablet Chest (+11%)', side: 'atk', eff: '+11% Raider Tablets', icon: '🧰' },
  { id: 'sam_t', name: 'Samurai Siege Tools', side: 'atk', eff: '-25% Samurai Def', icon: '🗡️' },
  { id: 'sam_c', name: 'Samurai Daimyo Chest (+11%)', side: 'atk', eff: '+11% Shogun Tokens', icon: '⛩️' },
  { id: 'glory_t', name: 'Glory Assault Tools', side: 'atk', eff: '-30% Enemy Wall/Moat', icon: '💥' },
  { id: 'glory_f', name: 'Heroic Glory Banner (+15%)', side: 'atk', eff: '+15% Glory Points', icon: '🚩' },
  { id: 'rift_t', name: 'Rift Abyssal Tools', side: 'atk', eff: '+30% Rift Boss Damage', icon: '🌋' },
  { id: 'beri_t', name: 'Berimond Tools & Gallantry Flags', side: 'atk', eff: '+15% Gallantry & Wall', icon: '🦁' },
  { id: 'pvp_atk', name: 'PvP Assault Flame & Shield', side: 'atk', eff: '+30% CY & -25% Ranged', icon: '🔥' },
  { id: 'pvp_def', name: 'PvP Black Bombs & Fire Moat', side: 'def', eff: '+40% Wall, Gate & Moat', icon: '💣' }
];
const STATE = {
  scene: 'castle', activeCompId: null, castleName: 'Sir G of Maltby', realm: 'green', genIdx: 0, modRarity: 'orange',
  gold: 2130930401, rubies: 2429145, beef: 500000, honey: 500000, mead: 500000, food: 791288,
  wood: 1225000, stone: 1195000, iron: 100000, coal: 100000, oil: 100000, glass: 100000,
  khanLvl: 112, khanRage: 1440, khanMax: 2340, icicles: 500, snowLvl: 1, snowProg: 0, sundials: 5,
  generals: [
    { id: 'toril', name: 'General Toril (Lvl 100 • 6★)', eff: '+750 Final Assault • +175% CY & Flank • +172 Hospital' },
    { id: 'tizi', name: 'General Tizi (Lvl 100 • 6★)', eff: '+750 Final Assault • +174.5% Melee Def • +171% Ranged Def' },
    { id: 'horatio', name: 'General Horatio (Lvl 100 • 6★)', eff: '+750 Final Assault • +175% Front & Siege Assault' },
    { id: 'theron', name: 'General Theron Valen (Lvl 90)', eff: '+60% Courtyard • +50% Front/Flank' },
    { id: 'rowena', name: 'Lady Rowena (Lvl 80)', eff: '+55% Wall/Gate • +45% Ranged' }
  ],
  presets: [
    { name: 'Preset 1: Nomad Khan Max', lU: 'bf_ber', lT: 'nomad_c', fU: 'md_jarl', fT: 'nomad_t', rU: 'gl_arc', rT: 'nomad_c', cy: 'bf_ber' },
    { name: 'Preset 2: Samurai Max', lU: 'bf_ber', lT: 'sam_c', fU: 'md_jarl', fT: 'sam_t', rU: 'gl_arc', rT: 'sam_c', cy: 'md_jarl' },
    { name: 'Preset 3: Glory War Max', lU: 'bf_ber', lT: 'glory_f', fU: 'md_jarl', fT: 'glory_t', rU: 'gl_arc', rT: 'glory_f', cy: 'bf_ber' },
    { name: 'Preset 4: Rift Boss Max', lU: 'r_baby', lT: 'rift_t', fU: 'md_jarl', fT: 'rift_t', rU: 'gl_arc', rT: 'rift_t', cy: 'md_jarl' },
    { name: 'Preset 5: PvP Shadow Hit', lU: 'sh_mace', lT: 'pvp_atk', fU: 'sh_xbow', fT: 'pvp_atk', rU: 'sh_mace', rT: 'pvp_atk', cy: 'bf_ber' }
  ],
  hubRewards: [
    { id: 1, title: 'Rift Boss #1 Defeat', desc: '1x Relic Chest + 3,000 Berserkers & Shield-maidens', ber: 3000, shd: 3000, shards: 0, claimed: false },
    { id: 2, title: 'Rift Boss #2 Defeat', desc: '1x Relic Chest + 15,000 Berserkers & Shield-maidens', ber: 15000, shd: 15000, shards: 0, claimed: false },
    { id: 3, title: 'Rift Boss #3 Defeat', desc: '100 Rift Shards + 17,000 Berserkers & Shield-maidens', ber: 17000, shd: 17000, shards: 100, claimed: false },
    { id: 4, title: 'Rift Boss #4 Defeat (Calc)', desc: '750 Rift Shards + 32,500 Berserkers & Shield-maidens + 25 Bear Badges', ber: 32500, shd: 32500, shards: 750, claimed: false },
    { id: 5, title: 'Rift Boss #5 Defeat', desc: '1,750 Rift Shards + 50,000 Berserkers & Shield-maidens', ber: 50000, shd: 50000, shards: 1750, claimed: false },
    { id: 6, title: 'Rift Boss #6 Defeat', desc: '2,500 Rift Shards + 62,500 Berserkers & Shield-maidens + 65 XP', ber: 62500, shd: 62500, shards: 2500, claimed: false }
  ],
  atkFlank: 'f', defFlank: 'l', target: { name: 'Khan Camp (Lvl 112)', x: 0, y: -90, icon: '👑' },
  waves: Array.from({ length: 8 }, () => ({ l: { u: [{ id: 'bf_ber', c: 103 }, { id: 'gl_arc', c: 102 }], t: [{ id: 'nomad_c', c: 20 }, { id: 'nomad_t', c: 20 }] }, f: { u: [{ id: 'bf_ber', c: 210 }, { id: 'md_jarl', c: 210 }], t: [{ id: 'nomad_t', c: 18 }, { id: 'pvp_atk', c: 16 }, { id: 'nomad_c', c: 16 }] }, r: { u: [{ id: 'bf_shd', c: 103 }, { id: 'gl_arc', c: 102 }], t: [{ id: 'nomad_c', c: 20 }, { id: 'nomad_t', c: 20 }] } })),
  cyAtk: [{ id: 'bf_ber', c: 10164 }, { id: 'md_jarl', c: 10164 }, { id: 'gl_arc', c: 10163 }, { id: 'bf_shd', c: 10163 }],
  def: { slots: { l: ['pvp_def', 'pvp_def', 'pvp_def', 'pvp_def', null], f: ['pvp_def', 'pvp_def', 'pvp_def', 'pvp_def', 'pvp_def', null], r: ['pvp_def', 'pvp_def', 'pvp_def', 'pvp_def', null], k: ['r_elder', 'r_spore', 'r_witch', 'bf_ber', 'md_jarl', null] } },
  troops: { sh_mace: 50000, sh_xbow: 50000, r_baby: 25000, r_elder: 25000, r_spore: 20000, r_witch: 20000, bf_ber: 60000, bf_shd: 50000, gl_arc: 40000, md_jarl: 40000, hr_dth: 30000 },
  tools: { nomad_t: 50000, nomad_c: 50000, sam_t: 50000, sam_c: 50000, glory_t: 50000, glory_f: 50000, rift_t: 50000, beri_t: 50000, pvp_atk: 50000, pvp_def: 50000 },
  marches: new Array(), incomingHorns: new Array(), radialNode: null,
  reports: [{ from: 'Royal Herald', subj: 'v3.0 Master Build Live!', body: '5x 8-Wave Sundials, Maxed Toril/Tizi/Horatio, 12 Building Buffs, Orange +80% Mod, 10x 500k Ruby Packs & Owner-Only Gold Gacha Sets active!' }]
};
const cvs = document.getElementById('game-canvas'), ctx = cvs.getContext('2d');
let W = cvs.width = window.innerWidth, H = cvs.height = window.innerHeight, camX = 0, camY = 0, camZoom = 1, isDrag = false, dragStartX = 0, dragStartY = 0, dragDist = 0;
window.addEventListener('resize', () => { W = cvs.width = window.innerWidth; H = cvs.height = window.innerHeight; });
cvs.addEventListener('pointerdown', e => { isDrag = true; dragStartX = e.clientX - camX; dragStartY = e.clientY - camY; dragDist = 0; });
cvs.addEventListener('pointermove', e => { if (!isDrag) return; const nx = e.clientX - dragStartX, ny = e.clientY - dragStartY; dragDist += Math.hypot(nx - camX, ny - camY); camX = nx; camY = ny; });
cvs.addEventListener('pointerup', e => { isDrag = false; if (dragDist < 10) handleCanvasTap(e.clientX, e.clientY); });
cvs.addEventListener('wheel', e => { camZoom = Math.max(0.65, Math.min(1.65, camZoom - e.deltaY * 0.0008)); });
function isoPt(gx, gy, ox, oy) { return { x: ox + (gx - gy) * 34 * camZoom, y: oy + (gx + gy) * 18 * camZoom }; }
function drawBox(gx, gy, w, d, h, wc, rc, ox, oy, lbl, st) {
  const z = camZoom, hh = h * z, p0 = isoPt(gx, gy, ox, oy), p1 = isoPt(gx + w, gy, ox, oy), p2 = isoPt(gx + w, gy + d, ox, oy), p3 = isoPt(gx, gy + d, ox, oy);
  ctx.fillStyle = wc; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#3d240e'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#8f6b32'; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffe58f'; ctx.fillRect((p3.x + p2.x) * 0.5 - 2.5 * z, (p3.y + p2.y) * 0.5 - hh * 0.65, 4 * z, 6 * z);
  ctx.fillStyle = rc;
  if (st === 'tent') { const ap = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 15 * z }; [[p0,p1],[p1,p2],[p2,p3]].forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y - hh); ctx.lineTo(b.x, b.y - hh); ctx.lineTo(ap.x, ap.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }); }
  else { ctx.beginPath(); ctx.moveTo(p0.x, p0.y - hh); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke(); if (st === 'keep' || st === 'hall') { const rt = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 13 * z }; [[p1,p2],[p2,p3]].forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y - hh); ctx.lineTo(b.x, b.y - hh); ctx.lineTo(rt.x, rt.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }); } }
  if (lbl) { ctx.fillStyle = 'rgba(24,14,5,0.88)'; ctx.fillRect(p2.x - 50, p2.y - hh - 21, 100, 13); ctx.fillStyle = '#ffd970'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(lbl, p2.x, p2.y - hh - 11); }
}
function drawTree(x, y, col, k) {
  const z = camZoom; ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 11 * z, 5 * z, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5c3a21'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, y - 13 * z); ctx.stroke(); ctx.fillStyle = col;
  if (k === 'pine') { ctx.beginPath(); ctx.moveTo(x, y - 26 * z); ctx.lineTo(x - 9 * z, y - 9 * z); ctx.lineTo(x + 9 * z, y - 9 * z); ctx.closePath(); ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(x - 4 * z, y - 14 * z, 6 * z, 0, Math.PI * 2); ctx.arc(x + 4 * z, y - 14 * z, 6 * z, 0, Math.PI * 2); ctx.arc(x, y - 19 * z, 7 * z, 0, Math.PI * 2); ctx.fill(); }
}
let castleHitboxes = new Array(), mapHitboxes = new Array(), radialHitboxes = new Array();
function renderCastleView() {
  const th = REALMS[STATE.realm]; ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
  const ox = W / 2 + camX, oy = H * 0.26 + camY;
  for (let gx = -4; gx <= 8; gx++) for (let gy = -4; gy <= 8; gy++) {
    const p = isoPt(gx, gy, ox, oy), isMoat = (gx === -1 || gx === 5 || gy === -1 || gy === 5) && gx >= -1 && gx <= 5 && gy >= -1 && gy <= 5, isYard = gx >= 0 && gx <= 4 && gy >= 0 && gy <= 4;
    ctx.fillStyle = isMoat ? '#1d70b8' : (isYard ? th.tileA : th.tileB);
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 18 * camZoom); ctx.lineTo(p.x + 34 * camZoom, p.y); ctx.lineTo(p.x, p.y + 18 * camZoom); ctx.lineTo(p.x - 34 * camZoom, p.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.stroke();
  }
  drawBox(0, 0, 5, 0.35, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall'); drawBox(0, 0, 0.35, 5, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall');
  drawBox(0, 4.65, 5, 0.35, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall'); drawBox(4.65, 0, 0.35, 5, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall');
  drawBox(0, 0, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawBox(4.25, 0, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep');
  drawBox(0, 4.25, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawBox(4.25, 4.25, 0.75, 0.75, 38, '#d9b650', '#8c2d23', ox, oy, '🏰 Gatehouse', 'keep');
  const blds = [
    { gx: 0.6, gy: 0.6, w: 1.3, d: 1.3, h: 50, wc: '#d9b650', rc: '#1e4e79', lbl: `👑 ${STATE.castleName}`, st: 'keep', act: () => UI.openDefense() },
    { gx: 2.2, gy: 0.6, w: 1.1, d: 1.1, h: 30, wc: '#b89846', rc: '#8c2d23', lbl: '⚔️ Barracks (+400%)', st: 'hall', act: () => UI.openModal('troops') },
    { gx: 3.6, gy: 0.6, w: 1.0, d: 1.0, h: 24, wc: '#a0522d', rc: '#7f1d1d', lbl: '🥩 Cattle Barn', st: 'hall', act: () => { STATE.beef += 25000; UI.updateHUD(); UI.toast('+25,000 Beef!'); } },
    { gx: 0.6, gy: 2.2, w: 1.1, d: 1.1, h: 28, wc: '#b89846', rc: '#1e4e79', lbl: '🛠️ Workshops (+50%)', st: 'hall', act: () => UI.openModal('tools') },
    { gx: 2.0, gy: 2.0, w: 0.9, d: 0.9, h: 22, wc: '#eab308', rc: '#b45309', lbl: '🍯 Apiary', st: 'hall', act: () => { STATE.honey += 25000; UI.updateHUD(); UI.toast('+25,000 Honey!'); } },
    { gx: 3.6, gy: 1.9, w: 1.0, d: 1.0, h: 24, wc: '#b8860b', rc: '#d97706', lbl: '🍺 Brewery', st: 'hall', act: () => UI.brewMead() },
    { gx: 0.6, gy: 3.5, w: 1.1, d: 1.0, h: 25, wc: '#475569', rc: '#1e293b', lbl: `${th.specIcon} ${th.specName}`, st: 'hall', act: () => { STATE[th.specKey] += 15000; UI.updateHUD(); UI.toast(`+15,000 ${th.specLabel}!`); } },
    { gx: 2.0, gy: 3.2, w: 1.2, d: 1.2, h: 22, wc: '#7c2d12', rc: '#ea580c', lbl: '🎖️ Generals Inn', st: 'hall', act: () => UI.openModal('generals') },
    { gx: 3.5, gy: 3.3, w: 0.9, d: 0.9, h: 20, wc: '#b45309', rc: '#f59e0b', lbl: '🏛️ Granary (+37k CY)', st: 'hall', act: () => UI.openModal('build') },
    { gx: 0.2, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#4a235a', rc: '#9b59b6', lbl: '🥷 Shadow Tent', st: 'tent', act: () => UI.openModal('shadow') },
    { gx: 1.7, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#b45309', rc: '#f59e0b', lbl: '⛺ Events Overview', st: 'tent', act: () => UI.openModal('events') },
    { gx: 3.2, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#0284c7', rc: '#38bdf8', lbl: '⛄ Snowglobe', st: 'tent', act: () => UI.openModal('snowglobe') },
    { gx: 4.8, gy: 6.0, w: 1.0, d: 1.0, h: 24, wc: '#d97706', rc: '#facc15', lbl: '🦅 Griffin Statue', st: 'keep', act: () => UI.toast('Griffin Monument: +50% Glory!') }
  ];
  castleHitboxes = new Array();
  blds.forEach(b => { drawBox(b.gx, b.gy, b.w, b.d, b.h, b.wc, b.rc, ox, oy, b.lbl, b.st); const c = isoPt(b.gx + b.w / 2, b.gy + b.d / 2, ox, oy); castleHitboxes.push({ x: c.x, y: c.y - b.h * 0.5, act: b.act }); });
  [{ gx: -2.2, gy: 1.2, k: 'pine' }, { gx: -2.2, gy: 3.8, k: 'oak' }, { gx: 6.4, gy: 1.0, k: 'pine' }, { gx: 6.3, gy: 3.5, k: 'oak' }].forEach(t => { const p = isoPt(t.gx, t.gy, ox, oy); drawTree(p.x, p.y, th.tree, t.k); });
}
function renderMapView() {
  const comp = STATE.activeCompId ? COMPS.find(c => c.id === STATE.activeCompId) : null, th = REALMS[STATE.realm];
  ctx.fillStyle = comp ? comp.bg : th.bg; ctx.fillRect(0, 0, W, H);
  const cx = W / 2 + camX, cy = H / 2 + camY;
  for (let gx = -420; gx <= 420; gx += 105) for (let gy = -420; gy <= 420; gy += 105) { const px = cx + gx + ((gy / 105) % 2) * 45, py = cy + gy; ctx.fillStyle = th.tileA; ctx.beginPath(); ctx.ellipse(px, py + 10, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); drawTree(px, py + 5, th.tree, (gx + gy) % 2 === 0 ? 'pine' : 'oak'); }
  STATE.marches.forEach((m, idx) => {
    m.progress += m.returning ? 0.008 : 0.003;
    const sx = cx + m.fromX, sy = cy + m.fromY, ex = cx + m.toX, ey = cy + m.toY, mx = sx + (ex - sx) * m.progress, my = sy + (ey - sy) * m.progress;
    ctx.strokeStyle = m.incoming ? '#ef4444' : (m.returning ? '#38bdf8' : (m.support ? '#22c55e' : '#f97316'));
    ctx.lineWidth = 3.5; ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m.incoming ? '👹⚔️👹' : (m.returning ? '💰🛡️🐎' : (m.support ? '🛡️🐎🛡️' : '🚩⚔️🛡️⚔️')), mx, my);
    if (m.progress >= 1) {
      STATE.marches.splice(idx, 1);
      if (m.incoming) { STATE.incomingHorns.pop(); UI.updateHorns(); STATE.gold += 120000; UI.updateHUD(); UI.showReport('HEROIC DEFENSE!', 'Flour Mill (+285%) & Barracks (+400%) Flank Defense + Tizi/Wyverns crushed the raid!'); }
      else if (m.returning) UI.toast(`💰 Returning army arrived home from ${m.targetName}!`);
      else if (m.support) UI.showReport('Support Arrived', `Defenders reinforced ${m.targetName}!`);
      else {
        const modMult = STATE.modRarity === 'orange' ? 1.8 : (STATE.modRarity === 'purple' ? 1.5 : 1.2);
        const coins = Math.round(31031 * modMult), wd = Math.round(166280 * modMult); STATE.gold += coins; STATE.wood += wd; STATE.stone += wd;
        let extra = '';
        if (comp) { const ptsWon = Math.round(25696 * modMult); comp.pts += ptsWon; comp.allyPts += ptsWon * 2; comp.loot.forEach(k => { STATE[k] += Math.round(143450 * modMult); }); extra = ` • +${ptsWon.toLocaleString()} ${comp.cur}!`; }
  openSupport(ally, ax, ay) {
    if (!STATE.supPick) STATE.supPick = { r_elder: 1000, r_spore: 800, r_witch: 800, bf_ber: 1000, md_jarl: 1000 };
    const tot = Object.values(STATE.supPick).reduce((a, b) => a + b, 0);
    this.openModalRaw(`🛡️ SUPPORT ${ally}`, `<div class="crd" style="background:#1e3a8a;color:#fff"><b>Selected Defenders: ${tot.toLocaleString()}</b></div>` + TROOPS.filter(t => t.role !== 'atk').map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.supPick[t.id] || 0})</b></div><div><button class="y-btn" onclick="STATE.supPick['${t.id}']=Math.max(0,(STATE.supPick['${t.id}']||0)-500);UI.openSupport('${ally}',${ax},${ay})">-500</button> <button class="y-btn" onclick="STATE.supPick['${t.id}']=(STATE.supPick['${t.id}']||0)+500;UI.openSupport('${ally}',${ax},${ay})">+500</button></div></div>`).join('') + `<div class="crd"><b>Send to ${ally}?</b><button class="g-btn" onclick="UI.closeModal();STATE.marches.push({fromX:0,fromY:0,toX:${ax},toY:${ay},targetName:'${ally}',support:true,progress:0});UI.toast('🛡️ Sent ${tot} defenders!')">🚀 Send</button></div>`);
  },
  openDefense() {
    const df = STATE.defFlank, s = STATE.def.slots[df], isCY = df === 'k';
    this.openModalRaw('🛡️ WALL & COURTYARD DEFENSE', `<div style="display:flex;gap:5px;justify-content:center"><button class="y-btn" onclick="STATE.defFlank='l';UI.openDefense()">◀ Left</button><button class="y-btn" onclick="STATE.defFlank='f';UI.openDefense()">▲ Front</button><button class="y-btn" onclick="STATE.defFlank='r';UI.openDefense()">▶ Right</button><button class="y-btn" onclick="STATE.defFlank='k';UI.openDefense()">🏰 Courtyard</button></div><div class="slots-row" style="justify-content:center;padding:10px;background:#efe3cc;border-radius:6px">${s.map((x, i) => x ? `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]=null;UI.openDefense()">${(TOOLS.find(z => z.id === x) || TROOPS.find(z => z.id === x)).icon}<span>${isCY ? '2.5K' : '999'}</span></div>` : `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]='${isCY ? 'r_elder' : 'pvp_def'}';UI.openDefense()">+</div>`).join('')}</div>`);
  },
  showReport(s, b) { STATE.reports.unshift({ from: '📜 Battle Report', subj: s, body: b }); this.openModalRaw('📜 BATTLE REPORT', `<div class="crd" style="flex-direction:column;align-items:stretch"><b>${s}</b><p style="font-size:11.5px;margin:8px 0">${b}</p><button class="g-btn" onclick="UI.closeModal()">Close</button></div>`); },
  openModal(tp) {
    if (tp === 'generals') this.openModalRaw('🎖️ GENERALS INN (TORIL, TIZI & HORATIO MAXED)', STATE.generals.map((g, i) => `<div class="crd"><div><b>${g.name}</b><div style="font-size:10px">${g.eff}</div></div><button class="g-btn" onclick="STATE.genIdx=${i};UI.openModal('generals');UI.toast('Selected ${g.name}!')">${STATE.genIdx===i?'Active ✓':'Select'}</button></div>`).join(''));
    else if (tp === 'build' || tp === 'effects') {
      const mods = `<div class="crd" style="background:#4a2e16;color:#ffd970;flex-wrap:wrap"><b>Relic Mod Bonus:</b><button class="g-btn" onclick="STATE.modRarity='green';UI.openModal('build')">🟢 Green +20%</button><button class="y-btn" style="background:#a855f7;color:#fff" onclick="STATE.modRarity='purple';UI.openModal('build')">🟣 Purple +50%</button><button class="y-btn" style="background:#f97316;color:#fff" onclick="STATE.modRarity='orange';UI.openModal('build')">🟠 Orange +80%</button></div>`;
      const bList = ['👑 Keep: +30% Courtyard Attack', '🏥 Hospital: +30% Flank Unit Attack', '📦 Storehouse: +30% Front Unit Attack', '🎯 Drillground: +80% Flank Unit Power', '🪚 Sawmill: +80% Front Attack', '🔬 Research Tower: +30% Final Assault', '🌾 Flour Mill: +285% Flank Unit Defense', '⚔️ Barracks: +400% Flank Defense', '🏛️ Granary: +37,000 CY Cap', '🛡️ Defense Workshop: +50% Ranged Attack', '🛠️ Siege Workshop: +50% Melee Attack', '⛺ Encampment: +50% Ranged, Melee, CY, Flank & Front'];
      this.openModalRaw(`🏛️ BUILDINGS & MODS (${STATE.modRarity.toUpperCase()})`, mods + bList.map(x => `<div class="crd"><b>${x}</b><span>Active ✓</span></div>`).join(''));
    } else if (tp === 'events') this.openModalRaw('🏆 EVENTS OVERVIEW (DUAL CONTESTS)', COMPS.map(c => `<div class="crd"><div><b>${c.icon} ${c.name}</b><div style="font-size:10px">⏳ ${c.timer} • Indiv: <b>${c.pts.toLocaleString()}</b> • Alliance: <b>${c.allyPts.toLocaleString()}</b></div></div><button class="g-btn" onclick="GAME.enterComp('${c.id}')">Find Camp</button></div>`).join(''));
    else if (tp === 'alliance') this.openModalRaw('🤝 [The Twisted Ark] • 1,505,184,560 MIGHT', `<div class="crd"><div><b>👑 Sir G of Maltby (Leader • 149.05M)</b></div><span>Online ✓</span></div><div class="crd"><div><b>⚔️ king zguns (128.7M • Lvl 70|950)</b></div><button class="y-btn" onclick="UI.openSupport('king zguns',-90,70)">Support</button></div><div class="crd"><div><b>🛡️ Ledwards2002 (20.39M)</b></div><button class="y-btn" onclick="UI.openSupport('Ledwards2002',90,70)">Support</button></div>`);
    else if (tp === 'market') {
      const packs = [['nomad_t', '500,000 All Nomad Tools'], ['nomad_c', '500,000 All Nomad Chests'], ['sam_t', '500,000 All Samurai Tools'], ['sam_c', '500,000 All Samurai Chests'], ['glory_t', '500,000 All Glory Tools'], ['glory_f', '500,000 All Glory Flags'], ['rift_t', '500,000 All Rift Tools'], ['beri_t', '500,000 All Berimond Tools & Flags'], ['pvp_atk', '500,000 All PvP Attack Tools'], ['pvp_def', '500,000 All PvP Defense Equipment']];
      const goldSets = `<div class="crd" style="background:#5c4332;color:#ffd970"><div><b>👑 Exclusive Gold Commander & Castellan Vault (Owner: Sir G Only)</b><div style="font-size:10px">20x Gold Rift + 10x Gems + 5x Heroes • 20x Gold Glory + 10x Gems + 5x Heroes • 20x Owner-Only Gold Gacha Cmd + 10x Gems + 5x Heroes • 20x Owner-Only Gold Gacha Castellan + 10x Gems + 5x Heroes • 5x 8-Wave Sundials</div></div><span>Equipped ✓</span></div>`;
      this.openModalRaw("👑 KING'S MARKET • 500K RUBY PACKS & GOLD VAULT", goldSets + packs.map(([k, lbl]) => `<div class="crd"><b>${lbl}</b><button class="g-btn" onclick="if(STATE.rubies>=100000){STATE.rubies-=100000;STATE.tools['${k}']+=500000;UI.updateHUD();UI.toast('Bought ${lbl}!');}">100,000 💎</button></div>`).join(''));
    } else if (tp === 'snowglobe') this.openModalRaw('⛄ ENCHANTED SNOWGLOBE', `<div class="crd"><div><b>❄️ Icicles: ${STATE.icicles} • Lvl ${STATE.snowLvl} (${STATE.snowProg}/5)</b></div><button class="g-btn" onclick="if(STATE.icicles>=100){STATE.icicles-=100;STATE.snowProg++;if(STATE.snowProg>=5){STATE.snowLvl++;STATE.snowProg=0;}UI.openModal('snowglobe');UI.toast('🎁 Snowglobe Upgraded!');}">GIVE 100 ❄️</button></div>`);
    else if (tp === 'patronage') this.openModalRaw('🏛️ IMPERIAL PATRONAGE', `<div class="crd"><div><b>🔥 Blazing Dragon Scale Mead District (Lvl 4)</b><div style="font-size:10px">+4% Flank/Front Def • +2,250 PO</div></div><button class="g-btn" onclick="UI.toast('Blazing Mead District Equipped!')">Equip</button></div>`);
    else if (tp === 'hub') this.openModalRaw('💰 REWARD HUB (RIFT #1–#6)', STATE.hubRewards.map((r, i) => `<div class="crd"><div><b>${r.title}</b><div style="font-size:10px">${r.desc}</div></div><button class="g-btn" onclick="if(!STATE.hubRewards[${i}].claimed){STATE.hubRewards[${i}].claimed=true;STATE.troops.bf_ber+=${r.ber};STATE.troops.bf_shd+=${r.shd};COMPS[4].pts+=${r.shards};UI.updateHUD();UI.openModal('hub');UI.toast('Collected ${r.title}!');}">${r.claimed ? 'Collected ✓' : 'Collect'}</button></div>`).join(''));
    else if (tp === 'movements') this.openModalRaw('🐎 MOVEMENTS', STATE.marches.length ? STATE.marches.map(m => `<div class="crd"><b>${m.returning ? '🔵 Returning' : (m.incoming ? '🔴 Incoming' : '🟠 Outbound')}: ${m.targetName}</b><span>${Math.round(m.progress * 100)}%</span></div>`).join('') : '<div class="crd"><b>No active movements.</b></div>');
    else if (tp === 'shadow') this.openModalRaw('🥷 SHADOW TENT (∞)', TROOPS.filter(x => x.cat === 'sh').map(t => `<div class="crd"><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b><button class="y-btn" onclick="STATE.troops['${t.id}']+=5000;UI.openModal('shadow')">+5,000</button></div>`).join(''));
    else if (tp === 'troops') this.openModalRaw('⚔️ BARRACKS', TROOPS.map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b><div style="font-size:10px">${t.tag}</div></div><button class="y-btn" onclick="STATE.troops['${t.id}']+=2500;UI.openModal('troops')">+2,500</button></div>`).join(''));
    else if (tp === 'tools') this.openModalRaw('🛠️ WORKSHOP', TOOLS.map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.tools[t.id].toLocaleString()})</b><div style="font-size:10px">${t.eff}</div></div><button class="y-btn" onclick="STATE.tools['${t.id}']+=500;UI.openModal('tools')">+500</button></div>`).join(''));
    else if (tp === 'mail') this.openModalRaw('✉️ BATTLE REPORTS', STATE.reports.map(r => `<div class="crd" style="flex-direction:column;align-items:flex-start"><b>${r.from}: ${r.subj}</b><div style="font-size:10.5px">${r.body}</div></div>`).join(''));
  },
  toast(m) { const el = document.getElementById('toast'); el.textContent = m; el.style.display = 'block'; clearTimeout(this._t); this._t = setTimeout(() => { el.style.display = 'none'; }, 2600); }
};
UI.updateHUD(); UI.appendChat({ alliance: 'The Twisted Ark', sender: 'Royal Herald', text: 'v3.0 Live! Maxed Toril/Tizi/Horatio, 5x 8-Wave Sundials, 5x Presets, 12 Building Buffs, Orange +80% Mod & 500k Ruby Packs active!' }); mainLoop();
const cvs = document.getElementById('game-canvas'), ctx = cvs.getContext('2d');
let W = cvs.width = window.innerWidth, H = cvs.height = window.innerHeight, camX = 0, camY = 0, camZoom = 1, isDrag = false, dragStartX = 0, dragStartY = 0, dragDist = 0;
window.addEventListener('resize', () => { W = cvs.width = window.innerWidth; H = cvs.height = window.innerHeight; });
cvs.addEventListener('pointerdown', e => { isDrag = true; dragStartX = e.clientX - camX; dragStartY = e.clientY - camY; dragDist = 0; });
cvs.addEventListener('pointermove', e => { if (!isDrag) return; const nx = e.clientX - dragStartX, ny = e.clientY - dragStartY; dragDist += Math.hypot(nx - camX, ny - camY); camX = nx; camY = ny; });
cvs.addEventListener('pointerup', e => { isDrag = false; if (dragDist < 10) handleCanvasTap(e.clientX, e.clientY); });
cvs.addEventListener('wheel', e => { camZoom = Math.max(0.65, Math.min(1.65, camZoom - e.deltaY * 0.0008)); });
function isoPt(gx, gy, ox, oy) { return { x: ox + (gx - gy) * 34 * camZoom, y: oy + (gx + gy) * 18 * camZoom }; }
function drawBox(gx, gy, w, d, h, wc, rc, ox, oy, lbl, st) {
  const z = camZoom, hh = h * z, p0 = isoPt(gx, gy, ox, oy), p1 = isoPt(gx + w, gy, ox, oy), p2 = isoPt(gx + w, gy + d, ox, oy), p3 = isoPt(gx, gy + d, ox, oy);
  ctx.fillStyle = wc; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#3d240e'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#8f6b32'; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffe58f'; ctx.fillRect((p3.x + p2.x) * 0.5 - 2.5 * z, (p3.y + p2.y) * 0.5 - hh * 0.65, 4 * z, 6 * z);
  ctx.fillStyle = rc;
  if (st === 'tent') { const ap = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 15 * z }; [[p0,p1],[p1,p2],[p2,p3]].forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y - hh); ctx.lineTo(b.x, b.y - hh); ctx.lineTo(ap.x, ap.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }); }
  else { ctx.beginPath(); ctx.moveTo(p0.x, p0.y - hh); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke(); if (st === 'keep' || st === 'hall') { const rt = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 13 * z }; [[p1,p2],[p2,p3]].forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y - hh); ctx.lineTo(b.x, b.y - hh); ctx.lineTo(rt.x, rt.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }); } }
  if (lbl) { ctx.fillStyle = 'rgba(24,14,5,0.88)'; ctx.fillRect(p2.x - 50, p2.y - hh - 21, 100, 13); ctx.fillStyle = '#ffd970'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(lbl, p2.x, p2.y - hh - 11); }
}
function drawTree(x, y, col, k) {
  const z = camZoom; ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 11 * z, 5 * z, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5c3a21'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, y - 13 * z); ctx.stroke(); ctx.fillStyle = col;
  if (k === 'pine') { ctx.beginPath(); ctx.moveTo(x, y - 26 * z); ctx.lineTo(x - 9 * z, y - 9 * z); ctx.lineTo(x + 9 * z, y - 9 * z); ctx.closePath(); ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(x - 4 * z, y - 14 * z, 6 * z, 0, Math.PI * 2); ctx.arc(x + 4 * z, y - 14 * z, 6 * z, 0, Math.PI * 2); ctx.arc(x, y - 19 * z, 7 * z, 0, Math.PI * 2); ctx.fill(); }
}
let castleHitboxes = new Array(), mapHitboxes = new Array(), radialHitboxes = new Array();
function renderCastleView() {
  const th = REALMS[STATE.realm]; ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
  const ox = W / 2 + camX, oy = H * 0.26 + camY;
  for (let gx = -4; gx <= 8; gx++) for (let gy = -4; gy <= 8; gy++) {
    const p = isoPt(gx, gy, ox, oy), isMoat = (gx === -1 || gx === 5 || gy === -1 || gy === 5) && gx >= -1 && gx <= 5 && gy >= -1 && gy <= 5, isYard = gx >= 0 && gx <= 4 && gy >= 0 && gy <= 4;
    ctx.fillStyle = isMoat ? '#1d70b8' : (isYard ? th.tileA : th.tileB);
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 18 * camZoom); ctx.lineTo(p.x + 34 * camZoom, p.y); ctx.lineTo(p.x, p.y + 18 * camZoom); ctx.lineTo(p.x - 34 * camZoom, p.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.stroke();
  }
  drawBox(0, 0, 5, 0.35, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall'); drawBox(0, 0, 0.35, 5, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall');
  drawBox(0, 4.65, 5, 0.35, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall'); drawBox(4.65, 0, 0.35, 5, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall');
  drawBox(0, 0, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawBox(4.25, 0, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep');
  drawBox(0, 4.25, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawBox(4.25, 4.25, 0.75, 0.75, 38, '#d9b650', '#8c2d23', ox, oy, '🏰 Gatehouse', 'keep');
  const blds = [
    { gx: 0.6, gy: 0.6, w: 1.3, d: 1.3, h: 50, wc: '#d9b650', rc: '#1e4e79', lbl: `👑 ${STATE.castleName}`, st: 'keep', act: () => UI.openDefense() },
    { gx: 2.2, gy: 0.6, w: 1.1, d: 1.1, h: 30, wc: '#b89846', rc: '#8c2d23', lbl: '⚔️ Barracks (+400%)', st: 'hall', act: () => UI.openModal('troops') },
    { gx: 3.6, gy: 0.6, w: 1.0, d: 1.0, h: 24, wc: '#a0522d', rc: '#7f1d1d', lbl: '🥩 Cattle Barn', st: 'hall', act: () => { STATE.beef += 25000; UI.updateHUD(); UI.toast('+25,000 Beef!'); } },
    { gx: 0.6, gy: 2.2, w: 1.1, d: 1.1, h: 28, wc: '#b89846', rc: '#1e4e79', lbl: '🛠️ Workshops (+50%)', st: 'hall', act: () => UI.openModal('tools') },
    { gx: 2.0, gy: 2.0, w: 0.9, d: 0.9, h: 22, wc: '#eab308', rc: '#b45309', lbl: '🍯 Apiary', st: 'hall', act: () => { STATE.honey += 25000; UI.updateHUD(); UI.toast('+25,000 Honey!'); } },
    { gx: 3.6, gy: 1.9, w: 1.0, d: 1.0, h: 24, wc: '#b8860b', rc: '#d97706', lbl: '🍺 Brewery', st: 'hall', act: () => UI.brewMead() },
    { gx: 0.6, gy: 3.5, w: 1.1, d: 1.0, h: 25, wc: '#475569', rc: '#1e293b', lbl: `${th.specIcon} ${th.specName}`, st: 'hall', act: () => { STATE[th.specKey] += 15000; UI.updateHUD(); UI.toast(`+15,000 ${th.specLabel}!`); } },
    { gx: 2.0, gy: 3.2, w: 1.2, d: 1.2, h: 22, wc: '#7c2d12', rc: '#ea580c', lbl: '🎖️ Generals Inn', st: 'hall', act: () => UI.openModal('generals') },
    { gx: 3.5, gy: 3.3, w: 0.9, d: 0.9, h: 20, wc: '#b45309', rc: '#f59e0b', lbl: '🏛️ Granary (+37k CY)', st: 'hall', act: () => UI.openModal('build') },
    { gx: 0.2, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#4a235a', rc: '#9b59b6', lbl: '🥷 Shadow Tent', st: 'tent', act: () => UI.openModal('shadow') },
    { gx: 1.7, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#b45309', rc: '#f59e0b', lbl: '⛺ Events Overview', st: 'tent', act: () => UI.openModal('events') },
    { gx: 3.2, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#0284c7', rc: '#38bdf8', lbl: '⛄ Snowglobe', st: 'tent', act: () => UI.openModal('snowglobe') },
    { gx: 4.8, gy: 6.0, w: 1.0, d: 1.0, h: 24, wc: '#d97706', rc: '#facc15', lbl: '🦅 Griffin Statue', st: 'keep', act: () => UI.toast('Griffin Monument: +50% Glory!') }
  ];
  castleHitboxes = new Array();
  blds.forEach(b => { drawBox(b.gx, b.gy, b.w, b.d, b.h, b.wc, b.rc, ox, oy, b.lbl, b.st); const c = isoPt(b.gx + b.w / 2, b.gy + b.d / 2, ox, oy); castleHitboxes.push({ x: c.x, y: c.y - b.h * 0.5, act: b.act }); });
  [{ gx: -2.2, gy: 1.2, k: 'pine' }, { gx: -2.2, gy: 3.8, k: 'oak' }, { gx: 6.4, gy: 1.0, k: 'pine' }, { gx: 6.3, gy: 3.5, k: 'oak' }].forEach(t => { const p = isoPt(t.gx, t.gy, ox, oy); drawTree(p.x, p.y, th.tree, t.k); });
}
function renderMapView() {
  const comp = STATE.activeCompId ? COMPS.find(c => c.id === STATE.activeCompId) : null, th = REALMS[STATE.realm];
  ctx.fillStyle = comp ? comp.bg : th.bg; ctx.fillRect(0, 0, W, H);
  const cx = W / 2 + camX, cy = H / 2 + camY;
  for (let gx = -420; gx <= 420; gx += 105) for (let gy = -420; gy <= 420; gy += 105) { const px = cx + gx + ((gy / 105) % 2) * 45, py = cy + gy; ctx.fillStyle = th.tileA; ctx.beginPath(); ctx.ellipse(px, py + 10, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); drawTree(px, py + 5, th.tree, (gx + gy) % 2 === 0 ? 'pine' : 'oak'); }
  STATE.marches.forEach((m, idx) => {
    m.progress += m.returning ? 0.008 : 0.003;
    const sx = cx + m.fromX, sy = cy + m.fromY, ex = cx + m.toX, ey = cy + m.toY, mx = sx + (ex - sx) * m.progress, my = sy + (ey - sy) * m.progress;
    ctx.strokeStyle = m.incoming ? '#ef4444' : (m.returning ? '#38bdf8' : (m.support ? '#22c55e' : '#f97316'));
    ctx.lineWidth = 3.5; ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m.incoming ? '👹⚔️👹' : (m.returning ? '💰🛡️🐎' : (m.support ? '🛡️🐎🛡️' : '🚩⚔️🛡️⚔️')), mx, my);
    if (m.progress >= 1) {
      STATE.marches.splice(idx, 1);
      if (m.incoming) { STATE.incomingHorns.pop(); UI.updateHorns(); STATE.gold += 120000; UI.updateHUD(); UI.showReport('HEROIC DEFENSE!', 'Flour Mill (+285%) & Barracks (+400%) Flank Defense + Tizi/Wyverns crushed the raid!'); }
      else if (m.returning) UI.toast(`💰 Returning army arrived home from ${m.targetName}!`);
      else if (m.support) UI.showReport('Support Arrived', `Defenders reinforced ${m.targetName}!`);
      else {
        const modMult = STATE.modRarity === 'orange' ? 1.8 : (STATE.modRarity === 'purple' ? 1.5 : 1.2);
        const coins = Math.round(31031 * modMult), wd = Math.round(166280 * modMult); STATE.gold += coins; STATE.wood += wd; STATE.stone += wd;
        let extra = '';
        if (comp) { const ptsWon = Math.round(25696 * modMult); comp.pts += ptsWon; comp.allyPts += ptsWon * 2; comp.loot.forEach(k => { STATE[k] += Math.round(143450 * modMult); }); extra = ` • +${ptsWon.toLocaleString()} ${comp.cur}!`; }

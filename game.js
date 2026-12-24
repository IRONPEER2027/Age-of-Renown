window.onerror = function(msg, url, line) { const d = document.getElementById('chat-log'); if (d) d.innerHTML += '<div style="color:#ff6b6b">⚠️ JS Line ' + line + ': ' + msg + '</div>'; };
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
  reports: [{ from: 'Royal Herald', subj: 'v3.3 Live!', body: 'All icons, 4-Sided Walls + Moat, Outposts, Generals Inn, 5x Presets, 12 Building Buffs & 500k Ruby Packs active!' }]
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
        STATE.marches.push({ fromX: m.toX, fromY: m.toY, toX: 0, toY: 0, targetName: m.targetName, returning: true, progress: 0 });
        UI.updateHUD(); UI.showReport(`VICTORY vs ${m.targetName}`, `8-Wave Sundial + 40,654 Courtyard Assault (${STATE.modRarity.toUpperCase()}) won! +${coins.toLocaleString()} Coins, +${wd.toLocaleString()} Wood/Stone${extra}`);
      }
    }
  });
  const nodes = comp ? [{ name: `${comp.name} Camp`, x: 0, y: 0, icon: comp.icon, type: 'OUTPOST' }, ...comp.targets] : th.nodes;
  mapHitboxes = new Array();
  nodes.forEach(n => { const nx = cx + n.x, ny = cy + n.y; ctx.fillStyle = '#f4ead6'; ctx.strokeStyle = n.type === 'OUTPOST' ? '#d4941a' : (n.type === 'ALLY' ? '#2980b9' : '#c0392b'); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(nx, ny, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.font = '19px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(n.icon, nx, ny + 6); ctx.fillStyle = 'rgba(30,18,8,0.85)'; ctx.fillRect(nx - 60, ny + 25, 120, 14); ctx.fillStyle = '#ffd970'; ctx.font = 'bold 8.5px sans-serif'; ctx.fillText(n.name, nx, ny + 35); mapHitboxes.push({ x: nx, y: ny, node: n }); });
  radialHitboxes = new Array();
  if (STATE.radialNode) {
    const rn = STATE.radialNode, rx = cx + rn.x, ry = cy + rn.y;
    ctx.strokeStyle = '#ffd970'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(rx, ry, 52, 0, Math.PI * 2); ctx.stroke();
    const btns = rn.type === 'OUTPOST' ? [{ ico: '🏰', a: () => { STATE.castleName = rn.name; GAME.setScene('castle'); } }, { ico: '🛡️', a: () => UI.openDefense() }]
      : (rn.type === 'ALLY' ? [{ ico: '🛡️', a: () => UI.openSupport(rn.name, rn.x, rn.y) }, { ico: '📦', a: () => UI.toast(`Cargo sent to ${rn.name}!`) }]
      : [{ ico: '🎯', a: () => { STATE.target = rn; UI.openAttack(); } }, { ico: '🔥', a: () => UI.tauntKhan() }]);
    btns.forEach((b, i) => { const ang = -Math.PI / 2 + (i - (btns.length - 1) / 2) * 1.1, bx = rx + Math.cos(ang) * 52, by = ry + Math.sin(ang) * 52; ctx.fillStyle = '#3d2510'; ctx.strokeStyle = '#ffd970'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.font = '14px sans-serif'; ctx.fillText(b.ico, bx, by + 5); radialHitboxes.push({ x: bx, y: by, act: b.a }); });
  }
}
function handleCanvasTap(px, py) { if (STATE.scene === 'castle') { const h = castleHitboxes.find(b => Math.hypot(px - b.x, py - b.y) < 34); if (h) h.act(); } else { const rh = radialHitboxes.find(r => Math.hypot(px - r.x, py - r.y) < 22); if (rh) { STATE.radialNode = null; return rh.act(); } const h = mapHitboxes.find(m => Math.hypot(px - m.x, py - m.y) < 30); STATE.radialNode = h ? h.node : null; } }
function mainLoop() { if (STATE.scene === 'castle') renderCastleView(); else renderMapView(); document.getElementById('move-cnt').textContent = STATE.marches.length; requestAnimationFrame(mainLoop); }
const GAME = {
  setScene(sc) { STATE.scene = sc; camX = 0; camY = 0; STATE.radialNode = null; document.getElementById('scene-badge').textContent = sc === 'castle' ? 'CASTLE' : (STATE.activeCompId ? COMPS.find(c => c.id === STATE.activeCompId).name.toUpperCase() : 'MAP'); document.getElementById('nav-castle').classList.toggle('active', sc === 'castle'); document.getElementById('nav-map').classList.toggle('active', sc === 'map'); },
  setRealm(r) { STATE.activeCompId = null; STATE.realm = r; STATE.castleName = REALMS[r].name; document.querySelectorAll('.realm-btn').forEach(b => b.classList.toggle('active', b.dataset.realm === r)); if (STATE.scene === 'map') this.setScene('map'); UI.toast('Entered ' + REALMS[r].name); },
  enterComp(id) { const c = COMPS.find(x => x.id === id); if (!c) return; STATE.activeCompId = id; STATE.target = c.targets[0]; UI.closeModal(); this.setScene('map'); UI.toast(`Entered Event Realm: ${c.name}!`); },
  triggerIncomingRaid() { this.setScene('map'); STATE.incomingHorns.push({ attacker: 'Lord Tronclad (PvP)', eta: '04:30' }); STATE.marches.push({ fromX: 120, fromY: 60, toX: 0, toY: 0, incoming: true, progress: 0 }); UI.updateHorns(); UI.toast('📯 INCOMING ATTACK HORN!'); }
};
const UI = {
  fmt(n) { return n >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(0) + 'K' : n; },
  updateHUD() { ['gold','rubies','beef','honey','mead','food','wood','stone','iron','coal','oil','glass'].forEach(k => { const el = document.getElementById('res-' + (k === 'rubies' ? 'ruby' : k)); if (el) el.textContent = this.fmt(STATE[k]); }); document.getElementById('hub-cnt').textContent = STATE.hubRewards.filter(x => !x.claimed).length; },
  brewMead() { if (STATE.food < 25000 || STATE.honey < 25000) return this.toast('⚠️ Need 25K Food + 25K Honey!'); STATE.food -= 25000; STATE.honey -= 25000; STATE.mead += 25000; this.updateHUD(); this.toast('🍺 +25,000 Mead brewed!'); },
  updateHorns() { const c = STATE.incomingHorns.length; document.getElementById('horn-atk-cnt').textContent = c; document.getElementById('horn-atk').classList.toggle('active', c > 0); },
  openHornPanel() { this.openModalRaw('📯 INCOMING HORNS', STATE.incomingHorns.length ? STATE.incomingHorns.map(h => `<div class="crd"><b>⚠️ ${h.attacker}</b><span>ETA ${h.eta}</span></div>`).join('') : '<div class="crd"><b>No incoming attacks. Tap "Test Horn" on the right!</b></div>'); },
  toggleChat() { const d = document.getElementById('chat-dock'); d.classList.toggle('expanded'); document.getElementById('chat-toggle-lbl').textContent = d.classList.contains('expanded') ? '▼ Collapse' : '▲ Expand'; },
  appendChat(m) { const l = document.getElementById('chat-log'); l.innerHTML += `<div><b style="color:#ffd970">[${m.alliance}] ${m.sender}:</b> ${m.text}</div>`; l.scrollTop = l.scrollHeight; },
  sendChat() { const i = document.getElementById('chat-inp'), t = i.value.trim(); if (!t) return; i.value = ''; this.appendChat({ sender: 'Sir G of Maltby', alliance: 'The Twisted Ark', text: t }); },
  closeModal() { document.getElementById('modal-overlay').classList.remove('open'); },
  openModalRaw(t, h) { document.getElementById('modal-title').textContent = t; document.getElementById('modal-body').innerHTML = h; document.getElementById('modal-overlay').classList.add('open'); },
  tauntKhan() { GAME.setScene('map'); STATE.incomingHorns.push({ attacker: 'Khan Revenge (Lvl 112)', eta: '01:30' }); STATE.marches.push({ fromX: 0, fromY: -90, toX: 0, toY: 0, incoming: true, progress: 0 }); this.updateHorns(); this.toast('🔥 Khan Taunted!'); },
  applyPreset(idx) { const p = STATE.presets[idx]; STATE.waves.forEach(w => { w.l.u = [{ id: p.lU, c: 103 }, { id: p.rU, c: 102 }]; w.l.t = [{ id: p.lT, c: 20 }, { id: p.rT, c: 20 }]; w.f.u = [{ id: p.fU, c: 210 }, { id: p.cy, c: 210 }]; w.f.t = [{ id: p.fT, c: 18 }, { id: p.lT, c: 16 }, { id: p.rT, c: 16 }]; w.r.u = [{ id: p.rU, c: 103 }, { id: p.lU, c: 102 }]; w.r.t = [{ id: p.rT, c: 20 }, { id: p.lT, c: 20 }]; }); STATE.cyAtk = [{ id: p.cy, c: 10164 }, { id: p.fU, c: 10164 }, { id: p.rU, c: 10163 }, { id: p.lU, c: 10163 }]; this.openAttack(); this.toast(`Loaded ${p.name}!`); },
  openAttack() {
    const tg = STATE.target, fk = STATE.atkFlank, gn = STATE.generals[STATE.genIdx], uCap = fk === 'f' ? 420 : 205, tCap = fk === 'f' ? 50 : 40, cyUsed = STATE.cyAtk.reduce((a, b) => a + b.c, 0);
    let h = `<div class="crd" style="background:#5c4332;color:#fff"><div><b>🎖️ ${gn.name}</b><div style="font-size:10px;color:#ffd970">${gn.eff} • ${STATE.sundials}x Sundials</div></div><button class="y-btn" onclick="STATE.genIdx=(STATE.genIdx+1)%STATE.generals.length;UI.openAttack()">Swap</button></div><div style="display:flex;gap:3px">` + STATE.presets.map((p, i) => `<button class="y-btn" style="flex:1" onclick="UI.applyPreset(${i})">P${i+1}</button>`).join('') + `</div><div style="display:flex;gap:4px"><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='l';UI.openAttack()">⬅️ Left</button><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='f';UI.openAttack()">⬆️ Front</button><button class="y-btn" style="flex:1" onclick="STATE.atkFlank='r';UI.openAttack()">➡️ Right</button><button class="g-btn" style="flex:1" onclick="UI.applyPreset(0)">⚡ Max Fill</button></div>`;
    STATE.waves.slice(0, 4).forEach((w, wi) => { const d = w[fk], uu = d.u.reduce((a, b) => a + b.c, 0), tu = d.t.reduce((a, b) => a + b.c, 0); h += `<div class="w-hdr"><span>Wave ${wi + 1} (${fk.toUpperCase()}) • W5–8 Synced</span><span>+${(uu * 1450).toLocaleString()}</span></div><div class="w-grid"><div><small>Units ${uu}/${uCap}</small><div class="slots-row">${d.u.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('u',${wi},${i},${uCap})">${b.id ? TROOPS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div><div><small>Tools ${tu}/${tCap}</small><div class="slots-row">${d.t.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('t',${wi},${i},${tCap})">${b.id ? TOOLS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div></div>`; });
    h += `<div class="w-hdr" style="background:linear-gradient(180deg,#60a5fa,#2563eb);color:#fff"><span>★ COURTYARD ASSAULT</span><span>${cyUsed.toLocaleString()} / 40,654</span></div><div class="w-grid" style="grid-template-columns:1fr"><div class="slots-row">${STATE.cyAtk.map((b, i) => `<div class="slot-box" onclick="UI.editSlot('cy',0,${i},40654)">${b.id ? TROOPS.find(x => x.id === b.id).icon : '+'}<span>${b.c || ''}</span></div>`).join('')}</div></div><div class="crd"><span>🟠 Target: ${tg.name}</span><button class="g-btn" onclick="UI.launchAttack()">🚀 Launch 8-Wave</button></div>`;
    this.openModalRaw('🔥 8-WAVE SUNDIAL + MAX COURTYARD', h);
  },
  editSlot(k, wi, bi, cap) { const list = k === 't' ? TOOLS.filter(x => x.side === 'atk') : TROOPS.filter(x => x.role !== 'def'); this.openModalRaw('Select Unit / Tool', `<button class="y-btn" onclick="UI.openAttack()">⬅ Back</button>` + list.map(it => `<div class="crd"><b>${it.icon} ${it.name}</b><button class="y-btn" onclick="UI.assignSlot('${k}',${wi},${bi},'${it.id}',${cap})">Assign</button></div>`).join('')); },
  assignSlot(k, wi, bi, id, cap) { const fk = STATE.atkFlank, arr = k === 'cy' ? STATE.cyAtk : (k === 'u' ? STATE.waves[wi][fk].u : STATE.waves[wi][fk].t); arr[bi].id = id; arr[bi].c = Math.floor(cap / arr.length); if (k === 'u' || k === 't') STATE.waves.forEach(w => { w[fk][k][bi] = { id, c: arr[bi].c }; }); this.openAttack(); },
  launchAttack() { this.closeModal(); GAME.setScene('map'); const tg = STATE.target; STATE.marches.push({ fromX: 0, fromY: 0, toX: tg.x, toY: tg.y, targetName: tg.name, progress: 0 }); this.toast(`🟠 Outbound 8-Wave Max Army marching to ${tg.name}!`); },
  openSupport(ally, ax, ay) { if (!STATE.supPick) STATE.supPick = { r_elder: 1000, r_spore: 800, r_witch: 800, bf_ber: 1000, md_jarl: 1000 }; const tot = Object.values(STATE.supPick).reduce((a, b) => a + b, 0); this.openModalRaw(`🛡️ SUPPORT ${ally}`, `<div class="crd" style="background:#1e3a8a;color:#fff"><b>Selected: ${tot.toLocaleString()}</b></div>` + TROOPS.filter(t => t.role !== 'atk').map(t => `<div class="crd"><b>${t.icon} ${t.name} (${STATE.supPick[t.id] || 0})</b><div><button class="y-btn" onclick="STATE.supPick['${t.id}']=Math.max(0,(STATE.supPick['${t.id}']||0)-500);UI.openSupport('${ally}',${ax},${ay})">-500</button> <button class="y-btn" onclick="STATE.supPick['${t.id}']=(STATE.supPick['${t.id}']||0)+500;UI.openSupport('${ally}',${ax},${ay})">+500</button></div></div>`).join('') + `<div class="crd"><b>Send to ${ally}?</b><button class="g-btn" onclick="UI.closeModal();STATE.marches.push({fromX:0,fromY:0,toX:${ax},toY:${ay},targetName:'${ally}',support:true,progress:0});UI.toast('🛡️ Sent ${tot}!')">🚀 Send</button></div>`); },
  openDefense() {
    const df = STATE.defFlank, s = STATE.def.slots[df], isCY = df === 'k';
    this.openModalRaw('🛡️ WALL & COURTYARD DEFENSE', `<div style="display:flex;gap:5px;justify-content:center"><button class="y-btn" onclick="STATE.defFlank='l';UI.openDefense()">◀ Left</button><button class="y-btn" onclick="STATE.defFlank='f';UI.openDefense()">▲ Front</button><button class="y-btn" onclick="STATE.defFlank='r';UI.openDefense()">▶ Right</button><button class="y-btn" onclick="STATE.defFlank='k';UI.openDefense()">🏰 Courtyard</button></div><div class="slots-row" style="justify-content:center;padding:10px;background:#efe3cc;border-radius:6px">${s.map((x, i) => x ? `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]=null;UI.openDefense()">${(TOOLS.find(z => z.id === x) || TROOPS.find(z => z.id === x)).icon}<span>${isCY ? '2.5K' : '999'}</span></div>` : `<div class="slot-box" onclick="STATE.def.slots['${df}'][${i}]='${isCY ? 'r_elder' : 'pvp_def'}';UI.openDefense()">+</div>`).join('')}</div>`);
  },
  showReport(s, b) { STATE.reports.unshift({ from: '📜 Battle Report', subj: s, body: b }); this.openModalRaw('📜 BATTLE REPORT', `<div class="crd" style="flex-direction:column;align-items:stretch"><b>${s}</b><p style="font-size:11.5px;margin:8px 0">${b}</p><button class="g-btn" onclick="UI.closeModal()">Close</button></div>`); },
  openModal(tp) {
    if (tp === 'generals') this.openModalRaw('🎖️ GENERALS INN (TORIL, TIZI & HORATIO MAXED)', STATE.generals.map((g, i) => `<div class="crd"><div><b>${g.name}</b><div style="font-size:10px">${g.eff}</div></div><button class="g-btn" onclick="STATE.genIdx=${i};UI.openModal('generals');UI.toast('Selected ${g.name}!')">${STATE.genIdx===i?'Active ✓':'Select'}</button></div>`).join(''));
    else if (tp === 'build' || tp === 'effects') { const mods = `<div class="crd" style="background:#4a2e16;color:#ffd970;flex-wrap:wrap"><b>Mod:</b><button class="g-btn" onclick="STATE.modRarity='green';UI.openModal('build')">🟢 +20%</button><button class="y-btn" style="background:#a855f7;color:#fff" onclick="STATE.modRarity='purple';UI.openModal('build')">🟣 +50%</button><button class="y-btn" style="background:#f97316;color:#fff" onclick="STATE.modRarity='orange';UI.openModal('build')">🟠 +80%</button></div>`; const bList = ['👑 Keep: +30% CY Atk', '🏥 Hospital: +30% Flank Atk', '📦 Storehouse: +30% Front Atk', '🎯 Drillground: +80% Flank Power', '🪚 Sawmill: +80% Front Atk', '🔬 Research Tower: +30% Final Assault', '🌾 Flour Mill: +285% Flank Def', '⚔️ Barracks: +400% Flank Def', '🏛️ Granary: +37,000 CY Cap', '🛡️ Def Workshop: +50% Ranged Atk', '🛠️ Siege Workshop: +50% Melee Atk', '⛺ Encampment: +50% All Stats']; this.openModalRaw(`🏛️ BUILDINGS & MODS (${STATE.modRarity.toUpperCase()})`, mods + bList.map(x => `<div class="crd"><b>${x}</b><span>✓</span></div>`).join('')); }
    else if (tp === 'events') this.openModalRaw('🏆 EVENTS OVERVIEW (DUAL CONTESTS)', COMPS.map(c => `<div class="crd"><div><b>${c.icon} ${c.name}</b><div style="font-size:10px">Indiv: <b>${c.pts.toLocaleString()}</b> • Ally: <b>${c.allyPts.toLocaleString()}</b></div></div><button class="g-btn" onclick="GAME.enterComp('${c.id}')">Find Camp</button></div>`).join(''));
    else if (tp === 'alliance') this.openModalRaw('🤝 [The Twisted Ark] • 1.50B MIGHT', `<div class="crd"><b>👑 Sir G of Maltby (Leader • 149.05M)</b><span>Online ✓</span></div><div class="crd"><b>⚔️ king zguns (128.7M)</b><button class="y-btn" onclick="UI.openSupport('king zguns',-90,70)">Support</button></div><div class="crd"><b>🛡️ Ledwards2002 (20.39M)</b><button class="y-btn" onclick="UI.openSupport('Ledwards2002',90,70)">Support</button></div>`);
    else if (tp === 'market') { const packs = [['nomad_t', '500K All Nomad Tools'], ['nomad_c', '500K All Nomad Chests'], ['sam_t', '500K All Samurai Tools'], ['sam_c', '500K All Samurai Chests'], ['glory_t', '500K All Glory Tools'], ['glory_f', '500K All Glory Flags'], ['rift_t', '500K All Rift Tools'], ['beri_t', '500K All Berimond Tools/Flags'], ['pvp_atk', '500K All PvP Atk Tools'], ['pvp_def', '500K All PvP Def Equip']]; const gold = `<div class="crd" style="background:#5c4332;color:#ffd970"><div><b>👑 Owner-Only Gold Gacha, Rift & Glory Vault + 5x Sundials</b><div style="font-size:10px">20x Gold Rift/Glory/Gacha Cmd & Castellan + 10x Gold Gems + 5x Gold Heroes</div></div><span>Equipped ✓</span></div>`; this.openModalRaw("👑 KING'S MARKET • 500K RUBY PACKS", gold + packs.map(([k, lbl]) => `<div class="crd"><b>${lbl}</b><button class="g-btn" onclick="if(STATE.rubies>=100000){STATE.rubies-=100000;STATE.tools['${k}']+=500000;UI.updateHUD();UI.toast('Bought ${lbl}!');}">100K 💎</button></div>`).join('')); }
    else if (tp === 'snowglobe') this.openModalRaw('⛄ ENCHANTED SNOWGLOBE', `<div class="crd"><b>❄️ Icicles: ${STATE.icicles} • Lvl ${STATE.snowLvl} (${STATE.snowProg}/5)</b><button class="g-btn" onclick="if(STATE.icicles>=100){STATE.icicles-=100;STATE.snowProg++;if(STATE.snowProg>=5){STATE.snowLvl++;STATE.snowProg=0;}UI.openModal('snowglobe');UI.toast('🎁 Upgraded!');}">GIVE 100 ❄️</button></div>`);
    else if (tp === 'patronage') this.openModalRaw('🏛️ IMPERIAL PATRONAGE', `<div class="crd"><b>🔥 Blazing Dragon Scale Mead District (+4% Def • +2,250 PO)</b><button class="g-btn" onclick="UI.toast('Equipped!')">Equip</button></div>`);
    else if (tp === 'hub') this.openModalRaw('💰 REWARD HUB (RIFT #1–#6)', STATE.hubRewards.map((r, i) => `<div class="crd"><div><b>${r.title}</b><div style="font-size:10px">${r.desc}</div></div><button class="g-btn" onclick="if(!STATE.hubRewards[${i}].claimed){STATE.hubRewards[${i}].claimed=true;STATE.troops.bf_ber+=${r.ber};STATE.troops.bf_shd+=${r.shd};COMPS[4].pts+=${r.shards};UI.updateHUD();UI.openModal('hub');UI.toast('Collected!');}">${r.claimed ? 'Collected ✓' : 'Collect'}</button></div>`).join(''));
    else if (tp === 'movements') this.openModalRaw('🐎 MOVEMENTS', STATE.marches.length ? STATE.marches.map(m => `<div class="crd"><b>${m.returning ? '🔵 Returning' : (m.incoming ? '🔴 Incoming' : '🟠 Outbound')}: ${m.targetName}</b><span>${Math.round(m.progress * 100)}%</span></div>`).join('') : '<div class="crd"><b>No active movements.</b></div>');
    else if (tp === 'shadow') this.openModalRaw('🥷 SHADOW TENT (∞)', TROOPS.filter(x => x.cat === 'sh').map(t => `<div class="crd"><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b><button class="y-btn" onclick="STATE.troops['${t.id}']+=5000;UI.openModal('shadow')">+5,000</button></div>`).join(''));
    else if (tp === 'troops') this.openModalRaw('⚔️ BARRACKS', TROOPS.map(t => `<div class="crd"><b>${t.icon} ${t.name} (${STATE.troops[t.id].toLocaleString()})</b><button class="y-btn" onclick="STATE.troops['${t.id}']+=2500;UI.openModal('troops')">+2,500</button></div>`).join(''));
    else if (tp === 'tools') this.openModalRaw('🛠️ WORKSHOP', TOOLS.map(t => `<div class="crd"><b>${t.icon} ${t.name} (${STATE.tools[t.id].toLocaleString()})</b><button class="y-btn" onclick="STATE.tools['${t.id}']+=500;UI.openModal('tools')">+500</button></div>`).join(''));
    else if (tp === 'mail') this.openModalRaw('✉️ BATTLE REPORTS', STATE.reports.map(r => `<div class="crd" style="flex-direction:column;align-items:flex-start"><b>${r.from}: ${r.subj}</b><div style="font-size:10.5px">${r.body}</div></div>`).join(''));
  },
  toast(m) { const el = document.getElementById('toast'); el.textContent = m; el.style.display = 'block'; clearTimeout(this._t); this._t = setTimeout(() => { el.style.display = 'none'; }, 2600); }
};
UI.updateHUD(); UI.appendChat({ alliance: 'The Twisted Ark', sender: 'Royal Herald', text: 'v3.3 Live! All icons, 4-Sided Walls + Moat, Outposts, Generals Inn, 5x Presets & 500k Ruby Packs active!' }); mainLoop();
// =========================================================
// AGE OF RENOWN — COMPLETE SYSTEMS MODULE (PART 1 OF 3)
// Loading Screen, Circle-Free Lands, Castles, Troops, Feast & Hospital
// =========================================================

window.STATE = window.STATE || {
  playerName: 'Sovereign',
  rubies: 0,
  coins: 0,
  feathers: 50,
  silverPieces: 0,
  goldPieces: 0,
  resources: { wood: 0, stone: 0, food: 0, mead: 0, coal: 0, oil: 0, glass: 0, aquamarine: 0 },
  troops: {},
  tools: {},
  decorationsInventory: [],
  buildings: { keep: 1, wall: 1, gate: 1, towers: 1, stables: 1, fireStation: 0 },
  alliance: { joined: false, supportSpeedLevel: 5 },
  questProgress: { expertPlusWins: 0, masterWins: 0, masterPlusWins: 0 },
  activeEvents: {},
  mapEntities: [],
  caravans: [],
  fires: [],
  messages: [],
  shopCooldowns: {}
};

// Shared UI Helpers
function createOverlayModal(id) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    el.className = 'gge-overlay';
    document.body.appendChild(el);
  }
  return el;
}

function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position: 'fixed', bottom: '18px', left: '50%', transform: 'translateX(-50%)',
    background: 'rgba(15, 20, 26, 0.92)', color: '#fde68a', border: '1px solid #d97706',
    padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold',
    zIndex: '99999', pointerEvents: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
  });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

function formatDurationSec(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  return h > 0 ? `${h}h ${m}m ${rem}s` : `${m}m ${rem}s`;
}

// ==========================================
// 1. LOADING SCREEN (0% -> 100% EDGE TO EDGE)
// ==========================================
function runLoadingScreen(onComplete) {
  const screen = document.getElementById('loading-screen');
  const fill = document.getElementById('loading-bar-fill');
  const text = document.getElementById('loading-bar-text');
  if (!screen || !fill || !text) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 6;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        screen.classList.add('hidden');
        setTimeout(() => screen.remove(), 450);
        if (typeof onComplete === 'function') onComplete();
      }, 250);
    }
    fill.style.width = `${progress}%`;
    text.textContent = `${progress}%`;
  }, 110);
}

window.addEventListener('DOMContentLoaded', () => {
  if (typeof initInboxAndGifts === 'function') initInboxAndGifts();
  runLoadingScreen();
});

// ==========================================
// 2. CIRCLE-FREE LANDS & WOOD -> STONE CASTLES
// ==========================================
const REALM_STYLES = {
  green:   { bg: '#4e8238', hill: '#447330', tuft: '#3b6629', tree: '#264a1c', wallWood: '#8c5a32', wallStone: '#8c9298', roof: '#b5382a' },
  ice:     { bg: '#dce8ef', hill: '#cddbe4', tuft: '#b9ccd9', tree: '#3c6356', wallWood: '#7a5c43', wallStone: '#7c8b99', roof: '#2d5e8a' },
  sands:   { bg: '#e3c178', hill: '#d6b267', tuft: '#c49f54', tree: '#4e7a34', wallWood: '#9e7346', wallStone: '#c9a66b', roof: '#9e472a' },
  fire:    { bg: '#2b2625', hill: '#211d1c', tuft: '#3b3230', tree: '#1a1615', wallWood: '#5c3c28', wallStone: '#3d3635', roof: '#b82514' },
  storm:   { bg: '#18587a', hill: '#144c6b', tuft: '#d9c282', tree: '#2e6b3e', wallWood: '#8c5a32', wallStone: '#78736a', roof: '#246b73' },
  horizon: { bg: '#3e6b48', hill: '#355c3e', tuft: '#2b4d33', tree: '#1e3b25', wallWood: '#8c5a32', wallStone: '#7a828a', roof: '#6b3fa0' },
  rift:    { bg: '#2c2238', hill: '#231b2e', tuft: '#3d2e4f', tree: '#1b1424', wallWood: '#634332', wallStone: '#544a63', roof: '#9b2c68' }
};

function seededNoise(x, y) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function drawCleanRealmGround(ctx, realmKey, width, height, camX, camY) {
  const style = REALM_STYLES[realmKey] || REALM_STYLES.green;
  ctx.fillStyle = style.bg;
  ctx.fillRect(0, 0, width, height);

  const cellSize = 64;
  const startCol = Math.floor(camX / cellSize) - 1;
  const endCol = startCol + Math.ceil(width / cellSize) + 2;
  const startRow = Math.floor(camY / cellSize) - 1;
  const endRow = startRow + Math.ceil(height / cellSize) + 2;

  for (let r = startRow; r < endRow; r++) {
    for (let c = startCol; c < endCol; c++) {
      const hash = seededNoise(c, r);
      const px = c * cellSize - camX + (hash * 24);
      const py = r * cellSize - camY + (seededNoise(r, c) * 24);

      if (realmKey === 'storm') {
        if (hash > 0.86) {
          ctx.fillStyle = style.hill;
          ctx.beginPath();
          ctx.ellipse(px, py, 14, 6, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        continue;
      }

      if (hash < 0.28) {
        ctx.fillStyle = style.hill;
        ctx.beginPath();
        ctx.ellipse(px, py, 13, 5, 0, Math.PI, 0);
        ctx.fill();
      } else if (hash < 0.62) {
        ctx.strokeStyle = style.tuft;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px - 3, py); ctx.lineTo(px - 4, py - 5);
        ctx.moveTo(px, py);     ctx.lineTo(px, py - 6);
        ctx.moveTo(px + 3, py); ctx.lineTo(px + 4, py - 5);
        ctx.stroke();
      } else if (hash < 0.84) {
        [[0, 0], [-5, 3], [5, 2]].forEach(([ox, oy]) => {
          ctx.fillStyle = style.tree;
          ctx.beginPath();
          ctx.moveTo(px + ox, py + oy - 9);
          ctx.lineTo(px + ox - 4, py + oy);
          ctx.lineTo(px + ox + 4, py + oy);
          ctx.closePath();
          ctx.fill();
        });
      }
    }
  }
}

function drawCleanMapEntity(ctx, x, y, entity, realmKey) {
  const style = REALM_STYLES[realmKey] || REALM_STYLES.green;
  const lvl = entity.level || 1;
  const wallColor = lvl  0 && typeof drawAnimatedFireAndSmoke === 'function') {
    drawAnimatedFireAndSmoke(ctx, x, y - 8, 0.75);
  }

  ctx.save();
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  const tag = entity.freeHits !== undefined ? `${entity.name} (${entity.freeHits}/20)` : entity.name;
  const padW = ctx.measureText(tag).width + 10;
  ctx.fillStyle = 'rgba(12, 15, 18, 0.78)';
  ctx.fillRect(x - padW / 2, y + 11, padW, 14);
  ctx.fillStyle = entity.isPlayer ? '#ffd166' : '#f1faee';
  ctx.fillText(tag, x, y + 21);
  ctx.restore();
}

// ==========================================
// 3. TROOPS, DECORATIONS, FEAST & HOSPITAL
// ==========================================
const TROOP_CATALOG = {
  shield_maiden:        { name: 'Shield-maiden', type: 'atk', class: 'melee', power: 215, food: 4, mead: 2 },
  christmas_warrior:    { name: 'Christmas Warrior', type: 'atk', class: 'melee', power: 230, food: 4, mead: 2 },
  candy_cane_protector: { name: 'Candy Cane Protector', type: 'atk', class: 'melee', power: 225, food: 4, mead: 2 },
  valkyrie_ranger:      { name: 'Valkyrie Ranger', type: 'atk', class: 'ranged', power: 210, food: 4, mead: 2 },
  gingerbread_sniper:   { name: 'Jolly Gingerbread Sniper', type: 'atk', class: 'ranged', power: 225, food: 4, mead: 2 },
  christmas_archer:     { name: 'Christmas Archer', type: 'atk', class: 'ranged', power: 220, food: 4, mead: 2 },
// =========================================================
// AGE OF RENOWN — COMPLETE SYSTEMS MODULE (PART 3 OF 3)
// Horses & Timers, Resource Caravans, Fires & Tool Wear, PMs, Gifts & Webshops
// =========================================================

// ==========================================
// 4. HORSES & EXACT TRAVEL TIMERS (3-BOX SELECTOR)
// ==========================================
const HORSE_OPTIONS = {
  coin:    { id: 'coin',    name: 'Walk / Coin Horse', speedMult: 1.0, costType: 'coins',    cost: 500 },
  ruby:    { id: 'ruby',    name: 'Ruby Courser',      speedMult: 2.2, costType: 'rubies',   cost: 150 },
  feather: { id: 'feather', name: 'Feather Warhorse',  speedMult: 4.0, costType: 'feathers', cost: 1 }
};

function calculateMarchTimers(targetType, horseKey = 'coin', isSupport = false) {
  const horse = HORSE_OPTIONS[horseKey] || HORSE_OPTIONS.coin;
  const allianceSupportBonus = isSupport ? (1 + (STATE.alliance?.supportSpeedLevel || 5) * 0.25) : 1.0;
  const stablesBonus = 1 + ((STATE.buildings?.stables || 1) - 1) * 0.6;

  if (targetType === 'samurai' || targetType === 'nomad' || targetType === 'berimond_tower') {
    return {
      outboundSec: Math.max(15, Math.round(120 / horse.speedMult)), // 2m reach
      returnSec:   Math.max(10, Math.round(60 / horse.speedMult)),  // 1m return
      tauntSec:    360                                             // 6m taunt
    };
  }
  if (targetType === 'glory') {
    return {
      outboundSec: Math.max(30, Math.round(840 / horse.speedMult)), // 14m reach
      returnSec:   Math.max(15, Math.round(180 / horse.speedMult))  // 3m return
    };
  }
  if (isSupport) {
    const t = Math.max(15, Math.round(1200 / (horse.speedMult * allianceSupportBonus * stablesBonus)));
    return { outboundSec: t, returnSec: Math.round(t * 0.5) };
  }
  const pvpOut = Math.max(30, Math.round(1800 / (horse.speedMult * stablesBonus))); // 30m PvP base
  return { outboundSec: pvpOut, returnSec: Math.round(pvpOut * 0.5) };
}

function renderHorseSelectorBox(selectedHorse = 'coin', onSelectFnName = 'selectMarchHorse') {
  return `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0;">
      ${Object.values(HORSE_OPTIONS).map(h => `
        <button onclick="${onSelectFnName}('${h.id}')"
          style="padding:8px 4px;border-radius:6px;border:2px solid ${selectedHorse === h.id ? '#f59e0b' : '#6b5335'};
          background:${selectedHorse === h.id ? '#fef3c7' : '#f3e5ab'};font-size:11px;font-weight:bold;cursor:pointer;">
          🐎 ${h.name}<br>
          <span style="color:#78350f;">${h.speedMult}x (${h.cost} ${h.costType})</span>
        </button>
      `).join('')}
    </div>
  `;
}

// ==========================================
// 5. CASTLE RESOURCE TRANSPORT SLIDERS + TINY HORSE & CART
// ==========================================
const ALL_TRANSPORT_RESOURCES = [
  { key: 'wood', label: '🪵 Wood' }, { key: 'stone', label: '🪨 Stone' },
  { key: 'food', label: '🌾 Food' }, { key: 'mead', label: '🍺 Mead' },
  { key: 'coal', label: '⚫ Coal' }, { key: 'oil', label: '🫒 Olive Oil' },
  { key: 'glass', label: '🔮 Glass' }, { key: 'aquamarine', label: '💎 Aquamarine' }
];

function openResourceTransportModal(targetId, targetName, targetCoords = { x: 420, y: 260 }) {
  const modal = createOverlayModal('transport-modal');
  const rowsHtml = ALL_TRANSPORT_RESOURCES.map(res => {
    const available = Math.floor(STATE.resources[res.key] || 0);
    return `
      <div style="margin-bottom:8px;background:#fff8eb;padding:7px 10px;border-radius:6px;border:1px solid #c9a66b;">
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:bold;margin-bottom:4px;">
          <span>${res.label} (Stock: ${available.toLocaleString()})</span>
          <span id="val_${res.key}" style="color:#b45309;">0</span>
        </div>
        <input type="range" id="slider_${res.key}" min="0" max="${available}" value="0" step="100"
          oninput="document.getElementById('val_${res.key}').textContent = Number(this.value).toLocaleString()"
          style="width:100%;accent-color:#d97706;cursor:pointer;">
      </div>
    `;
  }).join('');

  modal.innerHTML = `
    <div style="background:#f5ebd6;border:2px solid #8c6239;border-radius:12px;padding:14px;max-width:380px;width:92vw;color:#2b1d0e;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="margin:0;font-size:15px;">🛒 Transport Resources ➔ ${targetName}</h3>
        <button onclick="document.getElementById('transport-modal').remove()" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">✕</button>
      </div>
      <div style="max-height:52vh;overflow-y:auto;padding-right:4px;">${rowsHtml}</div>
      <div style="display:flex;gap:8px;margin-top:10px;">
        <button onclick="ALL_TRANSPORT_RESOURCES.forEach(r=>{const s=document.getElementById('slider_'+r.key),l=document.getElementById('val_'+r.key);if(s&&l){s.value=s.max;l.textContent=Number(s.max).toLocaleString();}})"
          style="flex:1;background:#475569;color:#fff;border:none;padding:9px;border-radius:6px;font-weight:bold;">Max All</button>
        <button onclick="dispatchResourceCaravan('${targetId}', '${targetName}', ${targetCoords.x}, ${targetCoords.y})"
          style="flex:2;background:#16a34a;color:#fff;border:none;padding:9px;border-radius:6px;font-weight:bold;">🐴 Send Horse & Cart</button>
      </div>
    </div>
  `;
}

function dispatchResourceCaravan(targetId, targetName, toX = 420, toY = 260, fromX = 200, fromY = 200) {
  let totalSent = 0;
  const payload = {};
  ALL_TRANSPORT_RESOURCES.forEach(res => {
    const slider = document.getElementById(`slider_${res.key}`);
    const amt = slider ? Number(slider.value) : 0;
    if (amt > 0 && (STATE.resources[res.key] || 0) >= amt) {
      STATE.resources[res.key] -= amt;
      payload[res.key] = amt;
      totalSent += amt;
    }
  });
  if (totalSent <= 0) return showToast('Slide at least one resource bar up first!');

  STATE.caravans.push({
    id: 'caravan_' + Date.now(), targetId, targetName, payload, totalSent,
    fromX, fromY, toX, toY, startTime: Date.now(), arriveTime: Date.now() + 90000, returning: false
  });
  document.getElementById('transport-modal')?.remove();
  showToast(`🐴 Tiny Horse & Cart dispatched (${totalSent.toLocaleString()} resources) to ${targetName}!`);
}

function updateAndDrawCaravans(ctx, camX, camY) {
  if (!STATE.caravans || !STATE.caravans.length) return;
  const now = Date.now();
  for (let i = STATE.caravans.length - 1; i >= 0; i--) {
    const c = STATE.caravans[i];
    const progress = Math.min(1, (now - c.startTime) / (c.arriveTime - c.startTime));
    const curX = (c.fromX + (c.toX - c.fromX) * progress) - camX;
    const curY = (c.fromY + (c.toY - c.fromY) * progress) - camY;

    ctx.save();
    ctx.strokeStyle = c.returning ? 'rgba(148,163,184,0.7)' : 'rgba(245,158,11,0.85)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(c.fromX - camX, c.fromY - camY);
    ctx.lineTo(c.toX - camX, c.toY - camY);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(curX, curY + Math.sin(now / 90) * 1.2);
    if (c.toX < c.fromX) ctx.scale(-1, 1);
    ctx.fillStyle = '#8c5327'; ctx.fillRect(-11, -4, 10, 6);
    if (!c.returning) { ctx.fillStyle = '#eab308'; ctx.fillRect(-9, -7, 6, 3); }
    ctx.fillStyle = '#3d2410'; ctx.beginPath(); ctx.arc(-6, 3, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c3a21'; ctx.fillRect(3, -4, 7, 4); ctx.fillRect(8, -8, 3, 5);
    ctx.restore();

    if (progress >= 1) {
      if (!c.returning) {
        showToast(`📦 Caravan delivered ${c.totalSent.toLocaleString()} resources to ${c.targetName}!`);
        [c.fromX, c.toX] = [c.toX, c.fromX];
        [c.fromY, c.toY] = [c.toY, c.fromY];
        c.returning = true; c.startTime = now; c.arriveTime = now + 45000;
      } else {
        STATE.caravans.splice(i, 1);
      }
    }
  }
}

// ==========================================
// 6. DEFEAT FIRE DAMAGE, ANIMATED FLAMES/SMOKE, SKIPS & 5,000 RUBY FAST-TRACK
// ==========================================
function processIncomingDefenseBattle(victory) {
  const toolWearRate = 0.08 + Math.random() * 0.07; // 8% - 15% wear on incoming
  ['black_bombs', 'arrow_slits', 'flaming_moat', 'def_gates'].forEach(k => {
    if ((STATE.tools[k] || 0) > 0) STATE.tools[k] = Math.max(0, STATE.tools[k] - Math.max(1, Math.floor(STATE.tools[k] * toolWearRate)));
  });
  if (victory) return showToast(`🛡️ Victory! Defense tools took ${Math.round(toolWearRate * 100)}% wear.`);

  // Only foods + resources lost (30%)
  ['wood', 'stone', 'food', 'mead', 'coal', 'oil', 'glass'].forEach(r => {
    STATE.resources[r] = Math.max(0, Math.floor((STATE.resources[r] || 0) * 0.70));
  });

  const fireStationReduction = Math.min(0.40, (STATE.buildings?.fireStation || 0) * 0.10);
  const targets = [
    { id: 'keep', name: 'Castle Keep' }, { id: 'wall_left', name: 'Left Wall Tower' },
    { id: 'wall_right', name: 'Right Wall Tower' }, { id: 'gate', name: 'Castle Gate' },
    { id: 'barracks', name: 'Barracks' }
  ];
  const now = Date.now();
  targets.forEach(t => {
    const pct = Math.max(10, Math.round((20 + Math.random() * 35) * (1 - fireStationReduction)));
    STATE.fires = STATE.fires.filter(f => f.id !== t.id);
    STATE.fires.push({ id: t.id, name: t.name, damagePct: pct, endsAt: now + pct * 60000 });
  });
  showToast('🔥 Defeat! Buildings & wall towers caught fire! Resources & food plundered.');
}

function extinguishAllFiresFastTrack() {
  if (!STATE.fires || !STATE.fires.length) return showToast('No active fires!');
  if ((STATE.rubies || 0) < 5000) return showToast('Need 5,000 Rubies!');
  STATE.rubies -= 5000;
  STATE.fires = [];
// =========================================================
// HUD & EXTERIOR BUILDING MODAL CONNECTORS
// =========================================================
function openMessagesInboxModal() {
  initInboxAndGifts();
  const modal = createOverlayModal('messages-modal');
  const listHtml = STATE.messages.map(m => `
    <div style="background:#fff8eb;border:1px solid #c29b61;border-radius:7px;padding:9px;margin-bottom:7px;">
      <div style="display:flex;justify-content:space-between;font-size:11px;color:#78350f;">
        <strong>${m.from}</strong><span>${m.timestamp || 'Royal Mail'}</span>
      </div>
      <div style="font-weight:bold;font-size:13px;margin:3px 0;">${m.subject}</div>
      <div style="font-size:12px;margin-bottom:6px;">${m.body}</div>
      ${m.rewards ? `
        <button ${m.claimed ? 'disabled' : ''} onclick="claimInboxGift('${m.id}');openMessagesInboxModal()"
          style="background:${m.claimed ? '#6b7280' : '#16a34a'};color:#fff;border:none;padding:6px 12px;border-radius:5px;font-weight:bold;cursor:pointer;">
          ${m.claimed ? '✅ Collected' : '🎁 Collect Gift'}
        </button>` : ''}
    </div>
  `).join('');

  modal.innerHTML = `
    <div style="background:#f5ebd6;border:2px solid #8c6239;border-radius:12px;padding:14px;max-width:420px;width:92vw;max-height:85vh;overflow-y:auto;color:#2b1d0e;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="margin:0;">✉️ Kingdom Messages & Gifts</h3>
        <button onclick="document.getElementById('messages-modal').remove()" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">✕</button>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <input id="pm-to" placeholder="Lord Name" style="flex:1;padding:6px;border-radius:5px;border:1px solid #b59461;">
        <input id="pm-msg" placeholder="Message..." style="flex:2;padding:6px;border-radius:5px;border:1px solid #b59461;">
        <button onclick="sendPrivateMessage(document.getElementById('pm-to').value||'Neighbor','Kingdom PM',document.getElementById('pm-msg').value||'Greetings!');openMessagesInboxModal()"
          style="background:#2563eb;color:#fff;border:none;padding:6px 10px;border-radius:5px;font-weight:bold;">Send</button>
      </div>
      ${listHtml}
    </div>
  `;
}

function openWebshopModal(shopKey = 'green') {
  const offers = WEBSHOP_OFFERS.filter(o => o.shop.includes(shopKey));
  const modal = createOverlayModal('webshop-modal');
  modal.innerHTML = `
    <div style="background:#f5ebd6;border:2px solid #8c6239;border-radius:12px;padding:14px;max-width:430px;width:92vw;max-height:85vh;overflow-y:auto;color:#2b1d0e;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="margin:0;">🛒 Royal Webshop (${shopKey.toUpperCase()})</h3>
        <button onclick="document.getElementById('webshop-modal').remove()" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">✕</button>
      </div>
      <div style="display:flex;gap:5px;margin-bottom:10px;">
        ${['green', 'blitz', 'horizon', 'main50k'].map(k => `
          <button onclick="openWebshopModal('${k}')" style="flex:1;padding:6px;border-radius:5px;border:none;background:${shopKey===k?'#d97706':'#78350f'};color:#fff;font-size:11px;font-weight:bold;">${k.toUpperCase()}</button>
        `).join('')}
      </div>
      ${offers.map(o => `
        <div style="display:flex;justify-content:space-between;align-items:center;background:#fff8eb;border:1px solid #c29b61;border-radius:6px;padding:8px;margin-bottom:6px;">
          <div style="padding-right:8px;">
            <strong style="font-size:12px;">${o.title}</strong>
            <div style="font-size:10px;color:#92400e;">${o.durationHrs ? `⏱️ ${o.durationHrs}h Offer • ${o.cooldownDays}d Cooldown • ` : ''}Unlimited</div>
          </div>
          <button onclick="showToast('✅ Purchased: ${o.title}')" style="background:#16a34a;color:#fff;border:none;padding:6px 10px;border-radius:5px;font-size:11px;font-weight:bold;white-space:nowrap;">${o.price}</button>
        </div>
      `).join('')}
    </div>
  `;
}

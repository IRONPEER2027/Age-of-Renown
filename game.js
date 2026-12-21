const REALMS = {
  green: { name: 'Emerald Heartland (Main)', bg: '#4e7d2b', tileA: '#639c38', tileB: '#578c30', tree: '#235915', specName: 'Ironworks', specIcon: '⛓️', specKey: 'iron', specLabel: 'Iron', nodes: [
    { name: 'Sir G Main Castle', x: 0, y: 0, icon: '🏰', type: 'OUTPOST' },
    { name: '8-Food Outpost', x: -145, y: -95, icon: '🌾', type: 'OUTPOST' },
    { name: 'Cattle Beef Outpost', x: 145, y: -105, icon: '🥩', type: 'OUTPOST' },
    { name: 'Royal Apiary Outpost', x: 155, y: -40, icon: '🍯', type: 'OUTPOST' },
    { name: 'Robber Baron (Lvl 81)', x: -85, y: -45, icon: '🏴', type: 'BARON' },
    { name: 'Robber Baron (Lvl 65)', x: 85, y: 75, icon: '🏴', type: 'BARON' },
    { name: 'Alliance Glory Monument', x: 95, y: -25, icon: '🗿', type: 'MONUMENT' },
    { name: 'Lady Rowena (Ally)', x: -135, y: 95, icon: '🛡️', type: 'ALLY' }
  ]},
  ice: { name: 'Everwinter Glacier (Ice)', bg: '#bfd9e8', tileA: '#e3f2fa', tileB: '#d4eaf7', tree: '#3b7696', specName: 'Charcoal Burner', specIcon: '⚫', specKey: 'coal', specLabel: 'Coal', nodes: [
    { name: 'Frostpeak Citadel', x: 0, y: 0, icon: '❄️', type: 'OUTPOST' },
    { name: 'Coal Resource Village', x: -120, y: -75, icon: '⚫', type: 'BARON' },
    { name: 'Barbarian Tower (Lvl 51)', x: 115, y: 65, icon: '🪓', type: 'BARON' },
    { name: 'Ice Fortress (Lvl 70)', x: -95, y: 85, icon: '🏔️', type: 'BARON' }
  ]},
  sands: { name: 'Burning Sands (Sands)', bg: '#cfa963', tileA: '#ebd096', tileB: '#e0c182', tree: '#2e7d32', specName: 'Olive Oil Press', specIcon: '🛢️', specKey: 'oil', specLabel: 'Oil', nodes: [
    { name: 'Scorched Dunes Keep', x: 0, y: 0, icon: '🏜️', type: 'OUTPOST' },
    { name: 'Olive Oil Village', x: -125, y: -65, icon: '🛢️', type: 'BARON' },
    { name: 'Desert Tower (Lvl 61)', x: 110, y: 70, icon: '🦂', type: 'BARON' },
    { name: 'Desert Fortress (Lvl 75)', x: 95, y: -85, icon: '🕌', type: 'BARON' }
  ]},
  fire: { name: 'Fire Peaks (Obsidian)', bg: '#2e1d18', tileA: '#472f28', tileB: '#3b2620', tree: '#8c2d19', specName: 'Glassworks', specIcon: '🪟', specKey: 'glass', specLabel: 'Glass', nodes: [
    { name: 'Obsidian Spire Keep', x: 0, y: 0, icon: '🌋', type: 'OUTPOST' },
    { name: 'Glass Resource Village', x: -115, y: -80, icon: '🪟', type: 'BARON' },
    { name: 'Dragon Cultist Tower', x: 120, y: 60, icon: '🐉', type: 'BARON' },
    { name: 'Dragon Fortress (Lvl 81)', x: -90, y: 90, icon: '🔥', type: 'BARON' }
  ]},
  storm: { name: 'The Storm Islands', bg: '#105c85', tileA: '#1a7fb5', tileB: '#1570a1', tree: '#198053', specName: 'Aquamarine Dock', specIcon: '💎', specKey: 'rubies', specLabel: 'Aquamarine', nodes: [
    { name: 'Storm Harbor Castle', x: 0, y: 0, icon: '⚓', type: 'OUTPOST' },
    { name: 'Large Aquamarine Island', x: -120, y: -70, icon: '💎', type: 'BARON' },
    { name: 'Storm Fort (Lvl 80)', x: 115, y: 75, icon: '🏴‍☠️', type: 'BARON' }
  ]}
};
const COMPS = [
  { id: 'nomads', name: 'Nomad Invasion & Khan Camp', timer: '1d 10h', cur: 'Raider Tablets', pts: 45000, icon: '⛺', loot: ['oil', 'glass'], bg: '#b88b4a', targets: [{ name: 'Khan Camp (Lvl 112)', x: 0, y: -90, icon: '👑', type: 'COMP' }, { name: 'Nomad Camp (Lvl 90)', x: -115, y: 40, icon: '⛺', type: 'COMP' }, { name: 'Nomad Camp (Lvl 85)', x: 115, y: 40, icon: '⛺', type: 'COMP' }] },
  { id: 'samurai', name: 'Eastern Shogunate (Samurai)', timer: '4d 08h', cur: 'Shogun Tokens', pts: 38000, icon: '⛩️', loot: ['coal', 'iron'], bg: '#4b6b3c', targets: [{ name: 'Shogun Daimyo Camp', x: 0, y: -90, icon: '⛩️', type: 'COMP' }, { name: 'Samurai Camp (Lvl 90)', x: -110, y: 45, icon: '🎌', type: 'COMP' }, { name: 'Samurai Camp (Lvl 85)', x: 110, y: 45, icon: '🎌', type: 'COMP' }] },
  { id: 'glory', name: 'Crimson War / Glory Clash', timer: '2d 19h', cur: 'Glory Points', pts: 125000, icon: '⚔️', loot: ['iron', 'coal', 'oil', 'glass'], bg: '#5a382e', targets: [{ name: 'Bloodcrow Warlord (Lvl 70)', x: 0, y: -90, icon: '🦅', type: 'COMP' }, { name: 'Foreign Castle (Lvl 70)', x: -115, y: 45, icon: '🏰', type: 'COMP' }] },
  { id: 'blitz', name: 'Outer Realms (Our Blitz)', timer: '2d 03h', cur: 'Outer Tokens', pts: 2668, icon: '⚡', loot: ['iron', 'oil'], bg: '#2f5d62', targets: [{ name: 'Blitz Citadel Rank #1', x: 0, y: -90, icon: '⚡', type: 'COMP' }, { name: 'Outer Rival Castle', x: -110, y: 45, icon: '🏰', type: 'COMP' }] },
  { id: 'rift', name: 'Rift Raid (Boss #1-#6)', timer: '4d 11h', cur: 'Rift Shards', pts: 14200, icon: '🌋', loot: ['glass', 'coal'], bg: '#3b1f2b', targets: [{ name: 'Rift Elder Boss #6', x: 0, y: -90, icon: '🐉', type: 'COMP' }, { name: 'Rift Spore Hive', x: 105, y: 45, icon: '🍄', type: 'COMP' }] },
  { id: 'horizon', name: 'Beyond the Horizon', timer: '02:37:32', cur: 'Horizon Pearls', pts: 9800, icon: '🗿', loot: ['glass', 'iron'], bg: '#295f4e', targets: [{ name: 'Horizon Capital City', x: 0, y: -90, icon: '🗿', type: 'COMP' }, { name: 'Horizon Pearl Island', x: -105, y: 45, icon: '🏝️', type: 'COMP' }] },
  { id: 'blade', name: 'Corsair Blade Coast', timer: 'Active', cur: 'Corsair Pearls', pts: 11400, icon: '🏴‍☠️', loot: ['oil', 'iron'], bg: '#156585', targets: [{ name: 'Kraken Cove Fortress', x: 0, y: -90, icon: '🐙', type: 'COMP' }] },
  { id: 'berimond', name: 'Battle for Sovereign Vale', timer: 'Active', cur: 'Gallantry', pts: 24500, icon: '🦁', loot: ['coal', 'oil', 'iron'], bg: '#4e7d2b', targets: [{ name: 'Red Lion Capital', x: 0, y: -90, icon: '🦁', type: 'COMP' }] },
  { id: 'thorn', name: 'The Briar King (Restored)', timer: 'Active', cur: 'Briar Talismans', pts: 8400, icon: '🌿', loot: ['iron', 'oil'], bg: '#2d4c2b', targets: [{ name: 'Necromancer Citadel', x: 0, y: -90, icon: '🌿', type: 'COMP' }] },
  { id: 'abyss', name: 'Into the Abyss (Restored)', timer: 'Active', cur: 'Abyssal Runes', pts: 9200, icon: '🕳️', loot: ['coal', 'glass'], bg: '#241b2f', targets: [{ name: 'Underworld Abyss Gate', x: 0, y: -90, icon: '🕳️', type: 'COMP' }] }
];
const TIERS = { easy: { label: 'Easy (Lvl 30)', mult: 0.35 }, normal: { label: 'Normal (Lvl 50)', mult: 0.65 }, hard: { label: 'Hard (Lvl 70)', mult: 1.0 }, master: { label: 'Master (Leg 400)', mult: 1.6 }, legendary: { label: 'Legendary (Leg 950)', mult: 2.5 } };
const GENERALS = [{ id: 'theron', name: 'General Theron Valen (Lvl 70)' }, { id: 'rowena', name: 'Lady Rowena of Ironwood' }, { id: 'shadow', name: 'Phantom Shadow Lord' }];
const TROOPS = [
  { id: 'sh_mace', name: 'Shadow Maceman (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🥷' },
  { id: 'sh_xbow', name: 'Shadow Crossbow (∞)', role: 'atk', cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🏹' },
  { id: 'r_baby', name: 'Rift Hatchling (Baby Wyvern)', role: 'atk', cat: 'rf', tag: 'ATK ONLY • BABY WYVERN', icon: '🐣' },
  { id: 'r_elder', name: 'Great Rift Wyvern (Elder)', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • ELDER DRAKE', icon: '🐉' },
  { id: 'r_spore', name: 'Thorn Spore Gnasher', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • SPORE BEAST', icon: '🍄' },
  { id: 'r_witch', name: 'Rift Mist Enchantress', role: 'def', cat: 'rf', tag: 'PVP DEF ONLY • MIST WITCH', icon: '🔮' },
  { id: 'bf_ber', name: 'Frost Berserker (🥩 Beef)', role: 'both', cat: 'bf', tag: '+1,170 MELEE • BARN BEEF', icon: '🪓' },
  { id: 'bf_shd', name: 'Shield-maiden (🥩 Beef)', role: 'both', cat: 'bf', tag: '+1,029 MELEE • BARN BEEF', icon: '🛡️' },
  { id: 'bf_rng', name: 'Valkyrie Ranger (🥩 Beef)', role: 'both', cat: 'bf', tag: '+718 RANGED • BARN BEEF', icon: '🎯' },
  { id: 'gl_arc', name: 'Glacial Amazon Archer', role: 'both', cat: 'bf', tag: '+815 RANGED • +60 LOOT', icon: '❄️' },
  { id: 'cd_can', name: 'Candy Cane Protector', role: 'both', cat: 'bf', tag: '+1,050 MELEE • FESTIVE', icon: '🍬' },
  { id: 'md_jarl', name: 'Royal Mead Jarl (🍺 Mead)', role: 'both', cat: 'md', tag: 'FOOD+HONEY BREW • ELITE', icon: '🍻' },
  { id: 'hr_dth', name: 'Deathly Horror (🌾 Food)', role: 'atk', cat: 'hr', tag: '+355 MELEE • GRANARY FOOD', icon: '💀' }
];
const TOOLS = [
  { id: 'giant_tab', name: 'Giant Nomad Tablet Chest (+11%)', side: 'atk', eff: '+11% Raider Tablets • +28 Spd', icon: '🧰' },
  { id: 'huge_tab', name: 'Huge Nomad Tablet Chest (+10%)', side: 'atk', eff: '+10% Raider Tablets • +28 Spd', icon: '📦' },
  { id: 'khan_crn', name: 'Crown of Khan Chest (+8%)', side: 'atk', eff: '+8% Raider Tablets • +28 Spd', icon: '👑' },
  { id: 'rage_ban', name: 'Rage Banner (+1% Khan Rage)', side: 'atk', eff: '+1% Khan Rage • +28 Spd', icon: '🚩' },
  { id: 'shrapnel', name: 'Shrapnel Bomb (+10% Loot)', side: 'atk', eff: '+500 Wall/CY • +10% Loot', icon: '💥' },
  { id: 'hand_can', name: 'Hand Cannon (+10% Loot)', side: 'atk', eff: '+750 Wall/Gate • +10% Loot', icon: '🧨' },
  { id: 'flame_th', name: 'Assault Flame Thrower (+30%)', side: 'atk', eff: '+30% CY/Moat • +30 Spd', icon: '🔥' },
  { id: 'war_wagon', name: 'War Wagon (+1% Unit Cap)', side: 'atk', eff: '+1% Unit Cap • +30 Spd', icon: '🛒' },
  { id: 'black_bombs', name: 'Black Bombs (+40% Wall)', side: 'def', eff: '+40% Wall Def', icon: '💣' },
  { id: 'arrow_slits', name: 'Reinforced Arrow Slits (+35%)', side: 'def', eff: '+35% Ranged Def', icon: '🏹' },
  { id: 'portcullis', name: 'Ironclad Castle Gate (+40%)', side: 'def', eff: '+40% Gate Def', icon: '🚧' },
  { id: 'fire_moat', name: 'Dragonfire Flame Moat (+40%)', side: 'def', eff: '+40% Moat Def', icon: '🔥' }
];
const STATE = {
  scene: 'castle', activeCompId: null, castleName: 'Sir G of Maltby', realm: 'green', tier: 'hard', genIdx: 0,
  gold: 2130930401, rubies: 2429145, beef: 500000, honey: 500000, mead: 500000, food: 500000,
  wood: 100000, stone: 100000, iron: 100000, coal: 100000, oil: 100000, glass: 100000,
  khanLvl: 112, khanRage: 1440, khanMax: 2340, khanCd: 0, icicles: 500, snowLvl: 1, snowProg: 0,
  skips: { m10: 999, m30: 999, h1: 993, h5: 995, h24: 902 },
  market: { marauder: true, drill: true, gateOpen: false, mapSpeed: true },
  hubRewards: [
    { id: 1, title: 'Rift Boss #1 Defeat', desc: '1x Relic Chest + 3,000 Berserkers & 3,000 Shield-maidens', ber: 3000, shd: 3000, shards: 0, claimed: false },
    { id: 2, title: 'Rift Boss #2 Defeat', desc: '1x Relic Chest + 15,000 Berserkers & 15,000 Shield-maidens', ber: 15000, shd: 15000, shards: 0, claimed: false },
    { id: 3, title: 'Rift Boss #3 Defeat', desc: '100 Rift Shards + 17,000 Berserkers & 17,000 Shield-maidens', ber: 17000, shd: 17000, shards: 100, claimed: false },
    { id: 4, title: 'Rift Boss #4 Defeat (Calc)', desc: '750 Rift Shards + 32,500 Berserkers & 32,500 Shield-maidens + 25 Bear Badges', ber: 32500, shd: 32500, shards: 750, claimed: false },
    { id: 5, title: 'Rift Boss #5 Defeat', desc: '1,750 Rift Shards + 50,000 Berserkers & 50,000 Shield-maidens + 50 Bear Badges', ber: 50000, shd: 50000, shards: 1750, claimed: false },
    { id: 6, title: 'Rift Boss #6 Defeat', desc: '2,500 Rift Shards + 62,500 Berserkers & 62,500 Shield-maidens + 65 XP', ber: 62500, shd: 62500, shards: 2500, claimed: false }
  ],
  atkFlank: 'f', defFlank: 'l', anon: false, target: { name: 'Khan Camp (Lvl 112)', x: 0, y: -90, icon: '👑' },
  waves: Array.from({ length: 9 }, () => ({ l: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] }, f: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }] }, r: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] } })),
  cyAtk: [{ id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }],
  def: { l: 100, f: 0, r: 0, slots: { l: ['black_bombs', 'black_bombs', 'arrow_slits', 'fire_moat', null], f: ['portcullis', 'black_bombs', 'arrow_slits', 'portcullis', 'fire_moat', null], r: ['arrow_slits', 'black_bombs', 'fire_moat', 'arrow_slits', null], k: ['r_elder', 'r_spore', 'r_witch', 'bf_ber', null] } },
  troops: { sh_mace: 25000, sh_xbow: 25000, r_baby: 15000, r_elder: 10000, r_spore: 8000, r_witch: 8000, bf_ber: 30000, bf_shd: 25000, bf_rng: 25000, gl_arc: 20000, cd_can: 15000, md_jarl: 20000, hr_dth: 20000 },
  tools: { giant_tab: 25000, huge_tab: 25000, khan_crn: 25000, rage_ban: 25000, shrapnel: 25000, hand_can: 25000, flame_th: 25000, war_wagon: 25000, black_bombs: 25000, arrow_slits: 25000, portcullis: 25000, fire_moat: 25000 },
  marches: new Array(), incomingHorns: new Array(), radialNode: null,
  reports: [{ from: 'Royal Herald', subj: 'v2.1 Realms & Comps Live!', body: 'Green/Ice/Sands/Fire/Storm now have their own kingdom maps, while Events & Blitz opens dedicated Event Realms with Enter buttons and 4-sided castle walls + moat!' }]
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
  if (st === 'tent') { const ap = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 15 * z }; [ [p0,p1],[p1,p2],[p2,p3] ].forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y - hh); ctx.lineTo(b.x, b.y - hh); ctx.lineTo(ap.x, ap.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }); }
  else { ctx.beginPath(); ctx.moveTo(p0.x, p0.y - hh); ctx.lineTo(p1.x, p1.y - hh); ctx.lineTo(p2.x, p2.y - hh); ctx.lineTo(p3.x, p3.y - hh); ctx.closePath(); ctx.fill(); ctx.stroke(); if (st === 'keep' || st === 'hall') { const rt = { x: (p0.x + p2.x) * 0.5, y: (p0.y + p2.y) * 0.5 - hh - 13 * z }; [ [p1,p2],[p2,p3] ].forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y - hh); ctx.lineTo(b.x, b.y - hh); ctx.lineTo(rt.x, rt.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }); } }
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
  const ox = W / 2 + camX, oy = H * 0.26 + camY, isOutpost = STATE.castleName.includes('Outpost');
  for (let gx = -4; gx <= 8; gx++) for (let gy = -4; gy <= 8; gy++) {
    const p = isoPt(gx, gy, ox, oy), isMoat = !isOutpost && (gx === -1 || gx === 5 || gy === -1 || gy === 5) && gx >= -1 && gx <= 5 && gy >= -1 && gy <= 5, isYard = gx >= 0 && gx <= 4 && gy >= 0 && gy <= 4;
    ctx.fillStyle = isMoat ? '#1d70b8' : (isYard ? th.tileA : th.tileB);
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 18 * camZoom); ctx.lineTo(p.x + 34 * camZoom, p.y); ctx.lineTo(p.x, p.y + 18 * camZoom); ctx.lineTo(p.x - 34 * camZoom, p.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.stroke();
  }
  drawBox(0, 0, 5, 0.35, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall'); drawBox(0, 0, 0.35, 5, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall');
  drawBox(0, 4.65, 5, 0.35, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall'); drawBox(4.65, 0, 0.35, 5, 24, '#c9a642', '#f7dc88', ox, oy, null, 'wall');
  drawBox(0, 0, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawBox(4.25, 0, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep');
  drawBox(0, 4.25, 0.75, 0.75, 36, '#d9b650', '#1e4e79', ox, oy, null, 'keep'); drawBox(4.25, 4.25, 0.75, 0.75, 38, '#d9b650', '#8c2d23', ox, oy, '🏰 Gatehouse', 'keep');
  const blds = isOutpost ? [
    { gx: 1.5, gy: 1.5, w: 1.8, d: 1.8, h: 36, wc: '#d9b650', rc: '#8c2d23', lbl: `🚩 ${STATE.castleName}`, st: 'keep', act: () => UI.openDefense() },
    { gx: 0.7, gy: 2.8, w: 1.1, d: 1.1, h: 20, wc: '#a0522d', rc: '#d97706', lbl: '🌾 Granary', st: 'hall', act: () => { STATE.food += 25000; UI.updateHUD(); UI.toast('+25,000 Food!'); } },
    { gx: 2.8, gy: 0.8, w: 1.1, d: 1.1, h: 20, wc: '#b89846', rc: '#1e4e79', lbl: '🛡️ Garrison', st: 'hall', act: () => UI.openModal('troops') },
    { gx: 1.6, gy: 5.8, w: 1.3, d: 1.0, h: 14, wc: '#78350f', rc: '#f59e0b', lbl: '⬅️ Back to Main', st: 'tent', act: () => { STATE.castleName = 'Sir G of Maltby'; UI.toast('Returned to Sir G Main Castle!'); } }
  ] : [
    { gx: 0.6, gy: 0.6, w: 1.3, d: 1.3, h: 50, wc: '#d9b650', rc: '#1e4e79', lbl: `👑 ${STATE.castleName}`, st: 'keep', act: () => UI.openDefense() },
    { gx: 2.2, gy: 0.6, w: 1.1, d: 1.1, h: 30, wc: '#b89846', rc: '#8c2d23', lbl: '⚔️ Barracks', st: 'hall', act: () => UI.openModal('troops') },
    { gx: 3.6, gy: 0.6, w: 1.0, d: 1.0, h: 24, wc: '#a0522d', rc: '#7f1d1d', lbl: '🥩 Cattle Barn', st: 'hall', act: () => { STATE.beef += 25000; UI.updateHUD(); UI.toast('+25,000 Beef!'); } },
    { gx: 0.6, gy: 2.2, w: 1.1, d: 1.1, h: 28, wc: '#b89846', rc: '#1e4e79', lbl: '🛠️ Workshop', st: 'hall', act: () => UI.openModal('tools') },
    { gx: 2.0, gy: 2.0, w: 0.9, d: 0.9, h: 22, wc: '#eab308', rc: '#b45309', lbl: '🍯 Apiary', st: 'hall', act: () => { STATE.honey += 25000; UI.updateHUD(); UI.toast('+25,000 Honey!'); } },
    { gx: 3.6, gy: 1.9, w: 1.0, d: 1.0, h: 24, wc: '#b8860b', rc: '#d97706', lbl: '🍺 Brewery', st: 'hall', act: () => UI.brewMead() },
    { gx: 0.6, gy: 3.5, w: 1.1, d: 1.0, h: 25, wc: '#475569', rc: '#1e293b', lbl: `${th.specIcon} ${th.specName}`, st: 'hall', act: () => { STATE[th.specKey] += 15000; UI.updateHUD(); UI.toast(`+15,000 ${th.specLabel}!`); } },
    { gx: 2.0, gy: 3.2, w: 1.2, d: 1.2, h: 16, wc: '#27ae60', rc: '#9b59b6', lbl: '🌳 Easter Park', st: 'park', act: () => UI.toast('Exalted Easter Park: +33,600 PO') },
    { gx: 3.5, gy: 3.3, w: 0.9, d: 0.9, h: 18, wc: '#b45309', rc: '#f59e0b', lbl: '🌾 Bakery', st: 'hall', act: () => { STATE.food += 25000; UI.updateHUD(); UI.toast('+25,000 Food!'); } },
    { gx: 0.2, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#4a235a', rc: '#9b59b6', lbl: '🥷 Shadow Tent', st: 'tent', act: () => UI.openModal('shadow') },
    { gx: 1.7, gy: 6.1, w: 1.1, d: 1.1, h: 16, wc: '#b45309', rc: '#f59e0b', lbl: `⛺ Khan Lvl ${STATE.khanLvl}`, st: 'tent', act: () => UI.openKhanCamp() },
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
    m.progress += (m.returning && STATE.market.mapSpeed) ? 0.008 : 0.003;
    const sx = cx + m.fromX, sy = cy + m.fromY, ex = cx + m.toX, ey = cy + m.toY, mx = sx + (ex - sx) * m.progress, my = sy + (ey - sy) * m.progress;
    ctx.strokeStyle = m.incoming ? '#ef4444' : (m.returning ? '#38bdf8' : (m.support ? '#22c55e' : '#f97316'));
    ctx.lineWidth = 3.5; ctx.setLineDash([7, 4]); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash(new Array());
    ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m.incoming ? '👹⚔️👹' : (m.returning ? '💰🛡️🐎' : (m.support ? '🛡️🐎🛡️' : '🚩⚔️🛡️⚔️')), mx, my);
    if (m.progress >= 1) {
      STATE.marches.splice(idx, 1);
      if (m.incoming) { STATE.incomingHorns.pop(); UI.updateHorns(); STATE.gold += 120000; STATE.khanRage += 200; UI.updateHUD(); UI.showReport('DEFENSE VICTORY!', 'Crushed the incoming raid! +120,000 Coins & +200 Khan Rage!'); }
      else if (m.returning) UI.toast(`💰 Returning army arrived home with loot from ${m.targetName}!`);
      else if (m.support) UI.showReport('Garrison Support Arrived', `Your chosen defenders reinforced ${m.targetName}!`);
      else {
        const mult = TIERS[STATE.tier].mult * (STATE.market.marauder ? 1.9 : 1), coins = Math.round(31031 * mult), wd = Math.round(166280 * mult);
        STATE.gold += coins; STATE.wood += wd; STATE.stone += wd;
        let extra = '';
        if (comp) { const ptsWon = Math.round(25696 * mult); comp.pts += ptsWon; comp.loot.forEach(k => { STATE[k] += Math.round(143450 * mult); }); if (comp.id === 'nomads') { STATE.khanRage += 200; if (STATE.khanRage >= STATE.khanMax) { STATE.khanLvl++; STATE.khanRage = 0; STATE.khanMax += 500; } } extra = ` • +${ptsWon.toLocaleString()} ${comp.cur} & +200 Khan Rage!`; }
        STATE.marches.push({ fromX: m.toX, fromY: m.toY, toX: 0, toY: 0, targetName: m.targetName, returning: true, progress: 0 });
        UI.updateHUD(); UI.showReport(`VICTORY vs ${m.targetName} [${TIERS[STATE.tier].label}]`, `9 Waves + 2,909 Courtyard breached! Looted +${coins.toLocaleString()} Coins, +${wd.toLocaleString()} Wood/Stone${extra}`);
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
function handleCanvasTap(px, py) {
  if (STATE.scene === 'castle') { const h = castleHitboxes.find(b => Math.hypot(px - b.x, py - b.y) < 34); if (h) h.act(); }
  else { const rh = radialHitboxes.find(r => Math.hypot(px - r.x, py - r.y) < 22); if (rh) { STATE.radialNode = null; return rh.act(); } const h = mapHitboxes.find(m => Math.hypot(px - m.x, py - m.y) < 30); STATE.radialNode = h ? h.node : null; }
}
function mainLoop() { if (STATE.scene === 'castle') renderCastleView(); else renderMapView(); document.getElementById('move-cnt').textContent = STATE.marches.length; requestAnimationFrame(mainLoop); }
const GAME = {
  setScene(sc) { STATE.scene = sc; camX = 0; camY = 0; STATE.radialNode = null; document.getElementById('scene-badge').textContent = sc === 'castle' ? 'CASTLE VIEW' : (STATE.activeCompId ? COMPS.find(c => c.id === STATE.activeCompId).name.toUpperCase() : 'WORLD MAP'); document.getElementById('nav-castle').classList.toggle('active', sc === 'castle'); document.getElementById('nav-map').classList.toggle('active', sc === 'map'); },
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
  sendChat() { const i = document.getElementById('chat-inp'), t = i.value.trim(); if (!t) return; i.value = ''; this.appendChat({ sender: 'Sir G of Maltby', alliance: 'SIR G', text: t }); },
  closeModal() { document.getElementById('modal-overlay').classList.remove('open'); },
  openModalRaw(t, h) { document.getElementById('modal-title').textContent = t; document.getElementById('modal-body').innerHTML = h; document.getElementById('modal-overlay').classList.add('open'); },
  tauntKhan() { GAME.setScene('map'); STATE.incomingHorns.push({ attacker: `Khan Revenge (Lvl ${STATE.khanLvl})`, eta: '01:30' }); STATE.marches.push({ fromX: 0, fromY: -90, toX: 0, toY: 0, incoming: true, progress: 0 }); this.updateHorns(); this.toast('🔥 Khan Taunted! Revenge army marching!'); },
  openKhanCamp() { this.openModalRaw(`⛺ KHAN CAMP LEVEL ${STATE.khanLvl}`, `<div class="crd"><div><b>Khan Rage: ${STATE.khanRage} / ${STATE.khanMax}</b><div style="font-size:10px">Hourglasses: 10m x${STATE.skips.m10}, 30m x${STATE.skips.m30}, 1h x${STATE.skips.h1}</div></div><button class="y-btn" onclick="STATE.khanCd=0;STATE.skips.m30--;UI.openKhanCamp();UI.toast('⏱️ 30m Skip used!')">Skip CD</button></div><div class="crd"><b>Taunt Khan (+200 Rage)</b><button class="g-btn" onclick="UI.closeModal();UI.tauntKhan()">🔥 Taunt</button></div>`); },
  openAttack() {
    const tg = STATE.target, fk = STATE.atkFlank, gn = GENERALS[STATE.genIdx], uCap = fk === 'f' ? 280 : 137, tCap = fk === 'f' ? 50 : 40, cyUsed = STATE.cyAtk.reduce((a, b) => a + b.c, 0);
    else if (tp === 'tools') this.openModalRaw('🛠️ WORKSHOP', TOOLS.map(t => `<div class="crd"><div><b>${t.icon} ${t.name} (${STATE.tools[t.id].toLocaleString()})</b><div style="font-size:10px">${t.eff}</div></div><button class="y-btn" onclick="STATE.tools['${t.id}']+=500;UI.openModal('tools')">+500</button></div>`).join(''));
    else if (tp === 'mail') this.openModalRaw('✉️ BATTLE REPORTS', STATE.reports.map(r => `<div class="crd" style="flex-direction:column;align-items:flex-start"><b>${r.from}: ${r.subj}</b><div style="font-size:10.5px">${r.body}</div></div>`).join(''));
    else if (tp === 'shop') this.openModalRaw('🛒 SOVEREIGN WEBSHOP', `<div class="crd"><b>👑 Founder Sovereign Crate (112k Rubies)</b><button class="g-btn" onclick="STATE.rubies+=112000;UI.updateHUD();UI.toast('+112,000 Rubies!')">£19.99</button></div>`);
  },
  toast(m) { const el = document.getElementById('toast'); el.textContent = m; el.style.display = 'block'; clearTimeout(this._t); this._t = setTimeout(() => { el.style.display = 'none'; }, 2600); }
};
UI.updateHUD(); UI.appendChat({ alliance: 'SIR G', sender: 'Royal Herald', text: 'v2.1 Live! Realms & Event Comps separated, 4-sided walls + moat + outposts active!' }); mainLoop();

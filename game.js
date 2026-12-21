const REALMS = {
  green: { name: 'Emerald Heartland', bg: 0x5c9134, tileA: 0x67a13b, tileB: 0x568730 },
  ice:   { name: 'Frostpeak Citadel', bg: 0xd9edf7, tileA: 0xe6f4fa, tileB: 0xcbe3f0 },
  sands: { name: 'Scorched Dunes',    bg: 0xe3c382, tileA: 0xedcf91, tileB: 0xd4b26e },
  fire:  { name: 'Obsidian Wastes',   bg: 0x3d2822, tileA: 0x4a322b, tileB: 0x33211c },
  storm: { name: 'The Storm Islands', bg: 0x1678ad, tileA: 0x1c86bf, tileB: 0x126896 }
};

const GENERALS = [
  { id: 'theron', name: 'General Theron Valen (Lvl 70)', buff: '+60% Courtyard • +50% Front/Flank' },
  { id: 'rowena', name: 'Lady Rowena of Ironwood',       buff: '+55% Wall/Gate • +45% Ranged' },
  { id: 'shadow', name: 'Phantom Shadow Lord',           buff: '+65% Anonymous Hit • -40% Enemy Wall' }
];

const TROOPS = [
  { id: 'sh_mace', name: 'Shadow Maceman (∞)',          role: 'atk',  cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🥷', atk: 162 },
  { id: 'sh_xbow', name: 'Shadow Crossbow (∞)',         role: 'atk',  cat: 'sh', tag: 'SHADOW • ANON ATK • 0 FOOD', icon: '🏹', atk: 156 },
  { id: 'sh_fel',  name: 'Shadow Felon (∞)',            role: 'atk',  cat: 'sh', tag: 'SHADOW ELITE • ANON ATK',    icon: '🗡️', atk: 188 },
  { id: 'r_baby',  name: 'Rift Hatchling (Baby Wyvern)',role: 'atk',  cat: 'rf', tag: 'ATK ONLY • BABY WYVERN',     icon: '🐣', atk: 285 },
  { id: 'r_elder', name: 'Great Rift Wyvern (Elder)',   role: 'def',  cat: 'rf', tag: 'PVP DEF ONLY • ELDER DRAKE', icon: '🐉', atk: 0 },
  { id: 'r_spore', name: 'Thorn Spore Gnasher',         role: 'def',  cat: 'rf', tag: 'PVP DEF ONLY • SPORE BEAST', icon: '🍄', atk: 0 },
  { id: 'r_witch', name: 'Rift Mist Enchantress',       role: 'def',  cat: 'rf', tag: 'PVP DEF ONLY • MIST WITCH',  icon: '🔮', atk: 0 },
  { id: 'bf_ber',  name: 'Frost Berserker (Beef)',      role: 'both', cat: 'bf', tag: 'ATK+DEF • SWITCHED POWER',   icon: '🪓', atk: 215 },
  { id: 'bf_shd',  name: 'Valkyrie Shield (Beef)',      role: 'both', cat: 'bf', tag: 'ATK+DEF • SWITCHED POWER',   icon: '🛡️', atk: 195 },
  { id: 'bf_hnt',  name: 'Valkyrie Huntress (Beef)',    role: 'both', cat: 'bf', tag: 'ATK+DEF • SWITCHED POWER',   icon: '🎯', atk: 190 },
  { id: 'hr_dem',  name: 'Abyssal Horror',              role: 'atk',  cat: 'hr', tag: 'HORROR • MELEE ATK',         icon: '👹', atk: 162 },
  { id: 'hr_dth',  name: 'Void Horror',                 role: 'atk',  cat: 'hr', tag: 'HORROR • RANGED ATK',        icon: '💀', atk: 154 },
  { id: 'hr_vdm',  name: 'Vet Abyssal Horror',          role: 'atk',  cat: 'hr', tag: 'VET HORROR • MELEE ATK',     icon: '🔥', atk: 192 },
  { id: 'hr_vdt',  name: 'Vet Void Horror',             role: 'atk',  cat: 'hr', tag: 'VET HORROR • RANGED ATK',    icon: '⚡', atk: 184 }
];

const TOOLS = [
  { id: 'ladder',        name: 'Scaffolding Ladder',       side: 'atk', eff: '-15% Wall Def',          icon: '🪜' },
  { id: 'iron_ram',      name: 'Iron Battering Ram',       side: 'atk', eff: '-25% Gate Def',          icon: '🐏' },
  { id: 'moat_rocks',    name: 'Crushing Moat Rocks',      side: 'atk', eff: '-20% Moat Def',          icon: '🪨' },
  { id: 'steel_mantlet', name: 'Steel Mantlet Shield',     side: 'atk', eff: '-20% Ranged Def',        icon: '🛡️' },
  { id: 'banner',        name: 'War Banner of Glory (+5%)',side: 'atk', eff: '+5% Glory Points',       icon: '🚩' },
  { id: 'horsetail',     name: 'Horsetail Banner (+10%)',  side: 'atk', eff: '+10% Raider Tablets',    icon: '🎏' },
  { id: 'shogun_flg',    name: 'Shogun Banner (+10%)',     side: 'atk', eff: '+10% Shogun Tokens',     icon: '🎌' },
  { id: 'black_bombs',   name: 'Black Bombs',              side: 'def', eff: '+40% Wall Def',          icon: '💣' },
  { id: 'arrow_slits',   name: 'Reinforced Arrow Slits',   side: 'def', eff: '+35% Ranged Wall Def',   icon: '🏹' },
  { id: 'portcullis',    name: 'Ironclad Castle Gate',     side: 'def', eff: '+40% Gate Def',          icon: '🚧' },
  { id: 'fire_moat',     name: 'Dragonfire Flame Moat',    side: 'def', eff: '+40% Moat Def',          icon: '🔥' }
];

const COMPS = [
  { id: 'nomads',   name: 'Steppe Raider & Khan Invasion',  timer: '1d 10h', cur: 'Raider Tablets',  pts: 45000,  icon: '⛺', x: -240, y: 20 },
  { id: 'samurai',  name: 'Eastern Shogunate Invasion',     timer: '4d 08h', cur: 'Shogun Tokens',   pts: 38000,  icon: '⛩️', x: -90,  y: -220 },
  { id: 'glory',    name: 'Crimson War / Glory Clash',      timer: '2d 19h', cur: 'Glory Points',    pts: 125000, icon: '⚔️', x: 280,  y: 30 },
  { id: 'tower',    name: 'Alliance 400K Token Tower',      timer: '4d 00h', cur: 'Alliance Tokens', pts: 400000, icon: '🏛️', x: 190,  y: 130 },
  { id: 'rift',     name: 'Rift Raid (15-Wave / 99k Cap)',  timer: '4d 11h', cur: 'Rift Shards',     pts: 14200,  icon: '🌋', x: 110,  y: -230 },
  { id: 'horizon',  name: 'Beyond the Horizon',             timer: '02:37:32',cur:'Horizon Pearls',  pts: 9800,   icon: '🗿', x: -260, y: -190 },
  { id: 'blade',    name: 'Corsair Blade Coast',            timer: 'Active', cur: 'Corsair Pearls',  pts: 11400,  icon: '🏴‍☠️', x: -270, y: 210 },
  { id: 'berimond', name: 'Battle for Sovereign Vale',      timer: 'Active', cur: 'Gallantry',       pts: 24500,  icon: '🦁', x: 0,    y: 230 },
  { id: 'thorn',    name: 'The Briar King (Restored)',      timer: 'Active', cur: 'Briar Talismans', pts: 8400,   icon: '🌿', x: 250,  y: 220 },
  { id: 'abyss',    name: 'Into the Abyss (Restored)',      timer: 'Active', cur: 'Abyssal Runes',   pts: 9200,   icon: '🕳️', x: 260,  y: -210 }
];

const STATE = {
  scene: 'castle', realm: 'green', genIdx: 0,
  gold: 2130930401, rubies: 2429145, mead: 500000, wood: 100000, stone: 100000, food: 500000,
  atkFlank: 'f', defFlank: 'l', anon: false, speed: 'norm',
  target: { name: 'Khan Fortress Camp', x: 220, y: -90, icon: '🏯' },
  waves: Array.from({ length: 4 }, () => ({
    sup: [null, null, null],
    l: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] },
    f: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }, { id: null, c: 0 }] },
    r: { u: [{ id: null, c: 0 }, { id: null, c: 0 }], t: [{ id: null, c: 0 }, { id: null, c: 0 }] },
    cy: [{ id: null, c: 0 }, { id: null, c: 0 }]
  })),
  def: {
    l: 100, f: 0, r: 0,
    slots: {
      l: ['black_bombs', 'black_bombs', 'arrow_slits', 'fire_moat', null],
      f: ['portcullis', 'black_bombs', 'arrow_slits', 'portcullis', 'fire_moat', null],
      r: ['arrow_slits', 'black_bombs', 'fire_moat', 'arrow_slits', null],
      k: ['r_elder', 'r_spore', 'r_witch', 'bf_ber', null]
    }
  },
  troops: {
    sh_mace: 25000, sh_xbow: 25000, sh_fel: 15000, r_baby: 15000, r_elder: 10000, r_spore: 8000, r_witch: 8000,
    bf_ber: 30000, bf_shd: 25000, bf_hnt: 25000, hr_dem: 20000, hr_dth: 20000, hr_vdm: 15000, hr_vdt: 15000
  },
  tools: {
    ladder: 25000, iron_ram: 25000, moat_rocks: 25000, steel_mantlet: 25000,
    banner: 50000, horsetail: 50000, shogun_flg: 50000,
    black_bombs: 25000, arrow_slits: 25000, portcullis: 25000, fire_moat: 25000
  },
  marches: [],
  incomingHorns: [],
  reports: [
    { from: 'Royal Herald', subj: 'Welcome & Alliance Crates Ready', body: 'Open Gifts & Ally on the right to claim your Welcome Gift and Alliance Friend Pack (SIRG-ALLY).' }
  ]
};

let PHASER_GAME = null;

const GAME = {
  setScene(sc) {
    STATE.scene = sc;
    document.getElementById('scene-badge').textContent = sc === 'castle' ? 'CASTLE VIEW' : 'WORLD MAP';
    document.getElementById('nav-castle').classList.toggle('active', sc === 'castle');
    document.getElementById('nav-map').classList.toggle('active', sc === 'map');
    if (PHASER_GAME) {
      const s = PHASER_GAME.scene.getScene('IsometricWorld');
      if (s && s.worldLayer) {
        s.worldLayer.setPosition(s.scale.width / 2, s.scale.height * 0.42);
        s.renderCurrentView();
      }
    }
  },
  setRealm(r) {
    STATE.realm = r;
    document.querySelectorAll('.realm-btn').forEach(b => b.classList.toggle('active', b.dataset.realm === r));
    if (PHASER_GAME) {
      const s = PHASER_GAME.scene.getScene('IsometricWorld');
      if (s) s.renderCurrentView();
    }
    UI.toast('Entered ' + REALMS[r].name);
  },
  triggerIncomingRaid() {
    this.setScene('map');
    STATE.incomingHorns.push({ attacker: 'Lord Tronclad (PvP)', eta: '04:30' });
    STATE.marches.push({ fromX: 280, fromY: 30, toX: 0, toY: 0, incoming: true, rate: 0.14, progress: 0 });
    UI.updateHorns();
    UI.toast('📯 INCOMING ATTACK HORN! Lord Tronclad is marching on your Castle!');
  }
};

const UI = {
  fmt(n) { return n >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(0) + 'K' : n; },
  updateHUD() {
    document.getElementById('res-gold').textContent = this.fmt(STATE.gold);
    document.getElementById('res-ruby').textContent = this.fmt(STATE.rubies);
    document.getElementById('res-mead').textContent = this.fmt(STATE.mead);
    document.getElementById('res-wood').textContent = this.fmt(STATE.wood);
    document.getElementById('res-stone').textContent = this.fmt(STATE.stone);
    document.getElementById('res-food').textContent = this.fmt(STATE.food);
  },
  updateHorns() {
    const cnt = STATE.incomingHorns.length;
    document.getElementById('horn-atk-cnt').textContent = cnt;
    document.getElementById('horn-atk').classList.toggle('active', cnt > 0);
  },
  openHornPanel() {
    this.openModalRaw('📯 INCOMING ATTACK HORNS', STATE.incomingHorns.length
      ? STATE.incomingHorns.map(h => `<div class="crd"><b>⚠️ ${h.attacker}</b><span>ETA ${h.eta}</span></div>`).join('')
      : '<div class="crd"><b>No incoming attacks right now. Tap "Test Horn" on the right to simulate an AI PvP invasion!</b></div>');
  },
  toggleChat() {
    const d = document.getElementById('chat-dock');
    d.classList.toggle('expanded');

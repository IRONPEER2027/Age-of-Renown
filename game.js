(function() {
  'use strict';

  var SECURITY = { lastUiActionAt: 0, lastTauntAt: 0, minHumanTapMs: 100, minHumanTauntGapMs: 4500 };

  function guardHumanAction(isTauntOrMarch) {
    var now = Date.now();
    if (SECURITY.minHumanTapMs > (now - SECURITY.lastUiActionAt)) return false;
    SECURITY.lastUiActionAt = now;
    if (isTauntOrMarch) {
      if (SECURITY.minHumanTauntGapMs > (now - SECURITY.lastTauntAt)) {
        var waitSec = ((SECURITY.minHumanTauntGapMs - (now - SECURITY.lastTauntAt)) / 1000).toFixed(1);
        showToast('Anti-Bot Cooldown: Wait ' + waitSec + 's before next march.');
        return false;
      }
      SECURITY.lastTauntAt = now;
    }
    return true;
  }

  var BUILDING_FOOTPRINTS = {
    keep:            { cat: 'civil', icon: '🏰', w: 6, h: 6, label: 'Keep (Courtyard)', reqLv: 1, maxLv: 10, roof: '#28527a', baseStat: 100, unit: '% Courtyard & Cap', perLv: 25, desc: 'Main castle stronghold with built-in inner courtyard and storage.' },
    woodcutter:      { cat: 'civil', icon: '🪓', w: 5, h: 5, label: 'Woodcutter', reqLv: 1, maxLv: 15, roof: '#78350f', baseStat: 120, unit: ' Wood / hr', perLv: 85, desc: 'Chops timber for castle upgrades. First 3 run at 100% workload.' },
    stoneQuarry:     { cat: 'civil', icon: '⛏️', w: 5, h: 5, label: 'Stone Quarry', reqLv: 1, maxLv: 15, roof: '#475569', baseStat: 110, unit: ' Stone / hr', perLv: 80, desc: 'Quarries dressed stone for fortifications. First 3 run at 100% workload.' },
    farmhouse:       { cat: 'civil', icon: '🌾', w: 5, h: 5, label: 'Farmhouse', reqLv: 1, maxLv: 15, roof: '#ca8a04', baseStat: 150, unit: ' Food / hr', perLv: 110, desc: 'Produces bread & grain to feed troops. First 3 run at 100% workload.' },
    dwelling:        { cat: 'civil', icon: '🏠', w: 5, h: 5, label: 'Dwelling', reqLv: 1, maxLv: 15, roof: '#92400e', baseStat: 45, unit: ' Citizens (-15 PO)', perLv: 35, desc: 'Boosts coin tax income but lowers Public Order (-15 PO each).' },
    storehouse:      { cat: 'civil', icon: '📦', w: 5, h: 5, label: 'Storehouse', reqLv: 2, maxLv: 15, roof: '#b45309', baseStat: 25000, unit: ' Storage Cap', perLv: 35000, desc: 'Expands resource storage capacity.' },
    guardhouse:      { cat: 'military', icon: '🛡️', w: 6, h: 6, label: 'Guardhouse', reqLv: 1, maxLv: 10, roof: '#3b4252', baseStat: 10, unit: ' City Guards', perLv: 12, desc: 'Stations city guards to catch enemy spies.' },
    barracks:        { cat: 'military', icon: '⚔️', w: 6, h: 6, label: 'Barracks', reqLv: 1, maxLv: 15, roof: '#7f1d1d', baseStat: 15, unit: '% Recruit Speed', perLv: 20, desc: 'Trains melee and ranged soldiers.' },
    stables:         { cat: 'military', icon: '🐎', w: 6, h: 8, label: 'Stables', reqLv: 6, maxLv: 10, roof: '#92400e', baseStat: 20, unit: '% March Speed', perLv: 18, desc: 'Speeds up attack marches across the kingdom.' },
    hospital:        { cat: 'military', icon: '🏥', w: 5, h: 10, label: 'Hospital', reqLv: 8, maxLv: 10, roof: '#e2e8f0', baseStat: 250, unit: ' Wounded Slots', perLv: 300, desc: 'Saves wounded soldiers after battle.' },
    siegeWorkshop:   { cat: 'military', icon: '🪜', w: 6, h: 10, label: 'Siege Workshop', reqLv: 10, maxLv: 10, roof: '#7c2d12', baseStat: 15, unit: '% Tool Speed', perLv: 15, desc: 'Constructs Ladders, Rams, Mantlets & Siege Towers.' },
    defenseWorkshop: { cat: 'military', icon: '🔥', w: 6, h: 10, label: 'Defense Wkshop', reqLv: 12, maxLv: 10, roof: '#1e3a8a', baseStat: 15, unit: '% Def Tool Speed', perLv: 15, desc: 'Crafts Dropping Stones, Flaming Arrows & Boiling Oil.' },
    watchtower:      { cat: 'military', icon: '🔭', w: 5, h: 5, label: 'Watchtower', reqLv: 5, maxLv: 10, roof: '#1e40af', baseStat: 20, unit: '% Early Detection', perLv: 15, desc: 'Detects incoming attacks earlier.' }
  };

  var BUILDABLE_DECORATIONS = [
    { id: 'dec_park', icon: '🌳', name: 'Castle Park', size: '5x10', po: 130, cost: '2,400 Wood / 1,800 Stone', desc: 'Royal garden boosting Public Order & production.' },
    { id: 'dec_festival', icon: '🎪', name: 'Festival Square', size: '5x10', po: 190, cost: '4,200 Wood / 3,600 Stone', desc: 'Tournament square raising Public Order & recruit speed.' },
    { id: 'dec_joust', icon: '🏇', name: 'Jousting List', size: '5x10', po: 245, cost: '6,800 Wood / 5,900 Stone', desc: 'Tilting grounds granting high Public Order.' },
    { id: 'dec_fountain', icon: '⛲', name: 'Royal Fountain', size: '5x5', po: 115, cost: '1,900 Wood / 2,100 Stone', desc: 'Marble fountain providing +115 Public Order.' }
  ];

  var RECRUIT_CATALOG = {
    troops: [
      { id: 'tr_halberd', icon: '🗡️', name: 'Veteran Halberdier', owned: 4200, atk: 135, defM: 148, defR: 52, upkeep: '4 Food/hr', costText: '180 Coins', secEach: 8, isRuby: false, desc: 'Heavy polearm infantry strong in melee defense.' },
      { id: 'tr_longbow', icon: '🏹', name: 'Veteran Longbowman', owned: 4200, atk: 128, defM: 58, defR: 152, upkeep: '4 Food/hr', costText: '195 Coins', secEach: 8, isRuby: false, desc: 'Elite wall archer dominating battlements.' },
      { id: 'tr_valkyrie', icon: '🪽', name: 'Valkyrie Ranger', owned: 12400, atk: 215, defM: 72, defR: 68, upkeep: '6 Mead/hr', costText: '420 Coins + Mead', secEach: 12, isRuby: false, desc: 'Mead-fed ranged vanguard with massive wall power.' },
      { id: 'tr_beef_van', icon: '🐂', name: 'Beef Vanguard', owned: 15000, atk: 245, defM: 88, defR: 84, upkeep: '8 Beef/hr', costText: '550 Coins + Beef', secEach: 14, isRuby: false, desc: 'Top-tier assault juggernaut crushing courtyards.' }
    ],
    siege: [
      { id: 'sg_ladder', icon: '🪜', name: 'Scaling Ladder', owned: 116, powerText: '-10% Enemy Wall Protection', costText: '28 Wood / 12 Stone', secEach: 7, isRuby: false, desc: 'Strips enemy wall defense per ladder.' },
      { id: 'sg_ram', icon: '🪵', name: 'Battering Ram', owned: 94, powerText: '-10% Enemy Gate Protection', costText: '34 Wood / 16 Stone', secEach: 8, isRuby: false, desc: 'Smashes through reinforced gates.' },
      { id: 'sg_mantlet', icon: '🛡️', name: 'Wooden Mantlet', owned: 140, powerText: '-5% Enemy Ranged Power', costText: '30 Wood / 10 Stone', secEach: 7, isRuby: false, desc: 'Shields attacking troops from wall arrows.' },
      { id: 'sg_tower', icon: '🗼', name: 'Siege Tower', owned: 30, powerText: '-20% Enemy Wall Protection', costText: '12 Rubies', secEach: 0, isRuby: true, desc: 'Armored ruby tower stripping double wall bonus.' }
    ],
    defense: [
      { id: 'df_stones', icon: '🪨', name: 'Dropping Stones', owned: 120, powerText: '+25% Wall Protection', costText: '26 Wood / 24 Stone', secEach: 7, isRuby: false, desc: 'Hurls boulders onto ladders scaling walls.' },
      { id: 'df_arrows', icon: '🏹', name: 'Flaming Arrows', owned: 135, powerText: '+25% Ranged Defender Power', costText: '32 Wood / 12 Stone', secEach: 7, isRuby: false, desc: 'Ignites volleys from wall towers.' },
      { id: 'df_oil', icon: '🛢️', name: 'Boiling Oil Cauldron', owned: 45, powerText: '+50% Gate & Wall Defense', costText: '12 Rubies', secEach: 0, isRuby: true, desc: 'Pours scalding oil over gate attackers.' }
    ]
  };

  var STATE = {
    playerName: 'Sir G of Maltby',
    allianceName: 'The Twisted Ark',
    playerLevel: 1,
    currentRealm: 'green',
    viewMode: 'castle',
    timeOfDay: 'day',
    troopFoodDrainPerHr: 213.5,
    buildings: { keep: 1, wall: 1, gate: 1 },
    activeConstruction: null,
    recruitSlots: [
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 }
    ],
    toolSlots: [
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 }
    ],
    selectedQtys: {},
    castleGridItems: [
      { id: 'item_keep', key: 'keep', label: 'Keep Lv.1', gx: 17, gy: 2, w: 6, h: 6, roof: '#28527a', isDec: false, poBonus: 0 }
    ],
    tributeMonument: { name: 'Exalted Crimson Spring (Defense Monument)', size: '5x10', level: 0, maxLevel: 10, xp: 0, xpPerLevel: 1000, basePo: 4100 },
    generals: [
      { name: 'Crimson Veil Valeria', level: 90, stars: 5, perk: '+65% Ranged & Melee Assault + Dragon Fury' },
      { name: 'Storm-Lord Toril', level: 85, stars: 5, perk: '+60% Flank Assault & +2,500 Final Assault' },
      { name: 'Shadow-Blade Tizi', level: 80, stars: 5, perk: '+55% Melee Assault & +45% Courtyard Damage' },
      { name: 'Sun-Warden Horatio', level: 85, stars: 5, perk: '+60% Wall & Gate Defense + Courtyard Hold' },
      { name: 'Iron-Marshal Leo', level: 80, stars: 5, perk: '+55% Ranged & Melee Defender Strength' },
      { name: 'Vanguard Aric', level: 46, stars: 4, perk: '+45% Melee Attack & +20% Courtyard Damage' },
      { name: 'Lady Lyra of Vale', level: 60, stars: 4, perk: '+48% Ranged Attack & -25% Enemy Wall Bonus' },
      { name: 'Archon Vesper', level: 80, stars: 5, perk: '+55% Defender Strength & +30% Moat Protection' },
      { name: 'Frost-Queen Freya', level: 70, stars: 4, perk: '+50% Moat & Ice Realm Defense + Courtyard Cap' }
    ],
    commanders: [
      { name: 'Gold Gacha Sovereign Commander (MAX 360%)', stats: '360% Full Cap Power | +2 Waves | +120% Courtyard | +95% Flanks | 28k PvP Army Cap' },
      { name: 'Full Blue Relic Commander (+1 Hero)', stats: '300% Full Power | +1 Wave Hero | +100% Courtyard | +85% Flanks' }
    ],
    castellans: [

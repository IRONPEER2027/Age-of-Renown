(function() {
  'use strict';

  window.onerror = function(msg, src, line) {
    var d = document.createElement('div');
    d.textContent = 'Script Error: ' + msg + ' (Line ' + line + ')';
    Object.assign(d.style, { position: 'fixed', top: '96px', left: '8px', right: '8px', background: '#991b1b', color: '#fff', padding: '8px', zIndex: '999999', fontSize: '11px', borderRadius: '6px' });
    document.body.appendChild(d);
  };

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
    keep:              { cat: 'civil', icon: '🏰', w: 6, h: 6,  label: 'Keep (Courtyard)', reqLv: 1,  maxLv: 10, roof: '#28527a', baseStat: 100, unit: '% Courtyard & Storage Cap', perLv: 25, desc: 'Main castle stronghold with built-in inner courtyard, resource vault, and construction speed.' },
    woodcutter:        { cat: 'civil', icon: '🪓', w: 5, h: 5,  label: 'Woodcutter',       reqLv: 1,  maxLv: 15, roof: '#78350f', baseStat: 120, unit: ' Wood / hr (100% Workload)', perLv: 85, desc: 'Chops timber for castle upgrades. First 3 Woodcutters run at 100% workload.' },
    stoneQuarry:       { cat: 'civil', icon: '⛏️', w: 5, h: 5,  label: 'Stone Quarry',     reqLv: 1,  maxLv: 15, roof: '#475569', baseStat: 110, unit: ' Stone / hr (100% Workload)', perLv: 80, desc: 'Quarries dressed stone for fortifications and towers. First 3 run at 100% workload.' },
    farmhouse:         { cat: 'civil', icon: '🌾', w: 5, h: 5,  label: 'Farmhouse',        reqLv: 1,  maxLv: 15, roof: '#ca8a04', baseStat: 150, unit: ' Food / hr (100% Workload)', perLv: 110, desc: 'Produces bread & grain to feed your garrison. First 3 Farmhouses run at 100% workload.' },
    dwelling:          { cat: 'civil', icon: '🏠', w: 5, h: 5,  label: 'Dwelling',         reqLv: 1,  maxLv: 15, roof: '#92400e', baseStat: 45,  unit: ' Citizens (+Coins / -15 PO)', perLv: 35, desc: 'Increases population for tax coin income, but lowers Public Order (-15 PO per dwelling).' },
    storehouse:        { cat: 'civil', icon: '📦', w: 5, h: 5,  label: 'Storehouse',       reqLv: 2,  maxLv: 15, roof: '#b45309', baseStat: 25000, unit: ' Resource Storage Cap', perLv: 35000, desc: 'Expands maximum storage capacity for Wood, Stone, Food, Iron Ore, Mead, Honey & Beef.' },
    granary:           { cat: 'civil', icon: '🍞', w: 5, h: 5,  label: 'Granary',          reqLv: 40, maxLv: 30, roof: '#d97706', baseStat: 450, unit: ' Food / hr High-Tier', perLv: 160, desc: 'High-output Legendary food production building.' },
    brewery:           { cat: 'civil', icon: '🍺', w: 5, h: 5,  label: 'Mead Brewery',     reqLv: 70, maxLv: 20, roof: '#b45309', baseStat: 600, unit: ' Mead / hr (Consumes Honey+Food)', perLv: 220, desc: 'Brews Mead for Valkyrie Rangers & Honey Guard Paladins.' },
    apiary:            { cat: 'civil', icon: '🍯', w: 5, h: 5,  label: 'Honey Apiary',     reqLv: 70, maxLv: 20, roof: '#eab308', baseStat: 400, unit: ' Honey / hr', perLv: 150, desc: 'Produces golden honey to supply your Mead Brewery.' },
    guardhouse:        { cat: 'military', icon: '🛡️', w: 6, h: 6,  label: 'Guardhouse',    reqLv: 1,  maxLv: 10, roof: '#3b4252', baseStat: 10,  unit: ' City Guards & Spy Defense', perLv: 12, desc: 'Stations city guards to catch enemy spies and defend against sabotage.' },
    barracks:          { cat: 'military', icon: '⚔️', w: 6, h: 6,  label: 'Barracks',      reqLv: 1,  maxLv: 15, roof: '#7f1d1d', baseStat: 15,  unit: '% Recruit Speed', perLv: 20, desc: 'Trains melee and ranged soldiers; higher levels unlock elite troops and faster recruitment.' },
    stables:           { cat: 'military', icon: '🐎', w: 6, h: 8,  label: 'Stables',       reqLv: 6,  maxLv: 10, roof: '#92400e', baseStat: 20,  unit: '% Horse March Speed', perLv: 18, desc: 'Speeds up attack marches, market carts, and support movements across the kingdom.' },
    hospital:          { cat: 'military', icon: '🏥', w: 5, h: 10, label: 'Hospital',      reqLv: 8,  maxLv: 10, roof: '#e2e8f0', baseStat: 250, unit: ' Wounded Troop Slots', perLv: 300, desc: 'Saves wounded defenders and attackers after battle for coin/resource recovery.' },
    drillGround:       { cat: 'military', icon: '🥁', w: 5, h: 10, label: 'Drill Ground',  reqLv: 8,  maxLv: 10, roof: '#9a3412', baseStat: 10,  unit: '% Soldier Recruit Speed', perLv: 10, desc: 'Boosts recruitment speed across all barracks in this castle.' },
    siegeWorkshop:     { cat: 'military', icon: '🪜', w: 6, h: 10, label: 'Siege Workshop',reqLv: 10, maxLv: 10, roof: '#7c2d12', baseStat: 15,  unit: '% Siege Tool Speed', perLv: 15, desc: 'Constructs Ladders, Mantlets, Rams, and Glory Banners.' },
    defenseWorkshop:   { cat: 'military', icon: '🔥', w: 6, h: 10, label: 'Defense Wkshop',reqLv: 12, maxLv: 10, roof: '#1e3a8a', baseStat: 15,  unit: '% Defense Tool Speed', perLv: 15, desc: 'Crafts Wall Shields, Arrow Slits, Boiling Oil, and Moat defenses.' },
    watchtower:        { cat: 'military', icon: '🔭', w: 5, h: 5,  label: 'Watchtower',    reqLv: 5,  maxLv: 10, roof: '#1e40af', baseStat: 20,  unit: '% Early Attack Detection', perLv: 15, desc: 'Detects incoming enemy armies earlier on the World Map.' },
    fireStation:       { cat: 'military', icon: '🚒', w: 5, h: 5,  label: 'Fire Station',  reqLv: 15, maxLv: 10, roof: '#b91c1c', baseStat: 10,  unit: '% Fire Damage Reduction', perLv: 8, desc: 'Reduces building fire damage suffered from enemy attacks and sabotage.' },
    constructionYard:  { cat: 'military', icon: '🏗️', w: 10, h: 10,label: 'Construct Yard',reqLv: 20, maxLv: 10, roof: '#334155', baseStat: 1,   unit: ' Build Item Slot', perLv: 1, desc: 'Enables permanent and temporary Build Items on production & military buildings.' },
    hallOfLegends:     { cat: 'military', icon: '🏛️', w: 5, h: 6,  label: 'Hall of Legends',reqLv: 70,maxLv: 8,  roof: '#b45309', baseStat: 5,   unit: 'th Wave & Legend Skills', perLv: 1, desc: 'Unlocks 5th attack wave, extra flanks, and Legendary combat skill points.' }
  };

  var BUILDABLE_DECORATIONS = [
    { id: 'dec_park',      icon: '🌳', name: 'Castle Park',       size: '5x10', po: 130, cost: '2,400 Wood / 1,800 Stone', desc: 'Landscaped royal garden that boosts Public Order and castle production speed.' },
    { id: 'dec_festival',  icon: '🎪', name: 'Festival Square',   size: '5x10', po: 190, cost: '4,200 Wood / 3,600 Stone', desc: 'Lively tournament square raising Public Order and soldier recruitment speed.' },
    { id: 'dec_joust',     icon: '🏇', name: 'Jousting List',     size: '5x10', po: 245, cost: '6,800 Wood / 5,900 Stone', desc: 'Chivalric tilting grounds granting high Public Order to offset Dwellings.' },
    { id: 'dec_fountain',  icon: '⛲', name: 'Royal Fountain',    size: '5x5',  po: 115, cost: '1,900 Wood / 2,100 Stone', desc: 'Carved marble fountain providing clean Public Order in a compact 5x5 footprint.' },
    { id: 'dec_statue',    icon: '🗽', name: 'Sovereign Statue',  size: '5x5',  po: 155, cost: '450 Rubies',               desc: 'Gilded monarch monument granting +155 Public Order in a 5x5 tile.' }
  ];

  var RECRUIT_CATALOG = {
    troops: [
      { id: 'tr_halberd',   icon: '🗡️', name: 'Veteran Halberdier',   owned: 4200,  atk: 135, defM: 148, defR: 52,  upkeep: '4 Food/hr', costText: '180 Coins', secEach: 8,  isRuby: false, desc: 'Heavy polearm infantry strong in melee defense and courtyard holds.' },
      { id: 'tr_longbow',   icon: '🏹', name: 'Veteran Longbowman',   owned: 4200,  atk: 128, defM: 58,  defR: 152, upkeep: '4 Food/hr', costText: '195 Coins', secEach: 8,  isRuby: false, desc: 'Elite wall archer dominating battlements against incoming ranged assaults.' },
      { id: 'tr_royal_x',   icon: '⚔️', name: 'Royal Guard Knight',   owned: 8500,  atk: 162, defM: 45,  defR: 38,  upkeep: '4 Food/hr', costText: '260 Coins', secEach: 10, isRuby: false, desc: 'Fast heavy shock cavalry built to breach enemy walls and flanks.' },
      { id: 'tr_valkyrie',  icon: '🪽', name: 'Valkyrie Ranger',      owned: 12400, atk: 215, defM: 72,  defR: 68,  upkeep: '6 Mead/hr', costText: '420 Coins + Mead', secEach: 12, isRuby: false, desc: 'Legendary Mead-fed ranged vanguard with massive wall-clearing power.' },
      { id: 'tr_beef_van',  icon: '🐂', name: 'Beef Vanguard',        owned: 15000, atk: 245, defM: 88,  defR: 84,  upkeep: '8 Beef/hr', costText: '550 Coins + Beef', secEach: 14, isRuby: false, desc: 'Top-tier assault juggernaut crushing courtyard defenders.' }
    ],
    siege: [
      { id: 'sg_ladder',    icon: '🪜', name: 'Scaling Ladder',       owned: 116,   powerText: '-10% Enemy Wall Protection', costText: '28 Wood / 12 Stone', secEach: 7, isRuby: false, desc: 'Reduces enemy wall defense bonus per ladder placed in the attack wave.' },
      { id: 'sg_ram',       icon: '🪵', name: 'Battering Ram',        owned: 94,    powerText: '-10% Enemy Gate Protection', costText: '34 Wood / 16 Stone', secEach: 8, isRuby: false, desc: 'Smashes through reinforced gates to reduce front-gate defense.' },
      { id: 'sg_mantlet',   icon: '🛡️', name: 'Wooden Mantlet',       owned: 140,   powerText: '-5% Enemy Ranged Defender Power', costText: '30 Wood / 10 Stone', secEach: 7, isRuby: false, desc: 'Shields attacking archers and melee troops from wall arrow fire.' },

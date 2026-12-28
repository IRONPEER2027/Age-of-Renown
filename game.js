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
    keep:          { cat: 'civil',    w: 6, h: 6,  label: 'Keep (Courtyard)', reqlv: 1,  maxlv: 10, roof: '#7c2d12', baseStat: 500, perLv: 250, unit: ' Storage' },
    woodcutter:    { cat: 'civil',    w: 5, h: 5,  label: 'Woodcutter',       reqlv: 1,  maxlv: 15, roof: '#78350f', baseStat: 120, perLv: 80,  unit: ' Wood/hr' },
    stoneQuarry:   { cat: 'civil',    w: 5, h: 5,  label: 'Stone Quarry',     reqlv: 1,  maxlv: 15, roof: '#475569', baseStat: 120, perLv: 80,  unit: ' Stone/hr' },
    farmhouse:     { cat: 'civil',    w: 5, h: 5,  label: 'Farmhouse',        reqlv: 1,  maxlv: 15, roof: '#b45309', baseStat: 180, perLv: 110, unit: ' Food/hr' },
    dwelling:      { cat: 'civil',    w: 5, h: 5,  label: 'Dwelling',         reqlv: 1,  maxlv: 15, roof: '#9a3412', baseStat: 15,  perLv: 10,  unit: ' Citizens' },
    storehouse:    { cat: 'civil',    w: 5, h: 5,  label: 'Storehouse',       reqlv: 2,  maxlv: 15, roof: '#92400e', baseStat: 2000,perLv: 1500,unit: ' Capacity' },
    bakery:        { cat: 'civil',    w: 5, h: 5,  label: 'Bakery',           reqlv: 3,  maxlv: 10, roof: '#b91c1c', baseStat: 10,  perLv: 5,   unit: '% Food Save' },
    flourMill:     { cat: 'civil',    w: 5, h: 5,  label: 'Flour Mill',       reqlv: 4,  maxlv: 10, roof: '#a16207', baseStat: 15,  perLv: 10,  unit: '% Food Prod' },
    guardhouse:    { cat: 'military', w: 6, h: 6,  label: 'Guardhouse',       reqlv: 1,  maxlv: 10, roof: '#334155', baseStat: 5,   perLv: 5,   unit: ' Guards' },
    barracks:      { cat: 'military', w: 6, h: 6,  label: 'Barracks',         reqlv: 1,  maxlv: 15, roof: '#991b1b', baseStat: 10,  perLv: 5,   unit: '% Recruit Spd' },
    watchtower:    { cat: 'military', w: 5, h: 5,  label: 'Watchtower',       reqlv: 2,  maxlv: 10, roof: '#1e3a8a', baseStat: 15,  perLv: 10,  unit: '% Early Warn' },
    stables:       { cat: 'military', w: 6, h: 8,  label: 'Stables',          reqlv: 4,  maxlv: 10, roof: '#78350f', baseStat: 15,  perLv: 10,  unit: '% Travel Spd' },
    hospital:      { cat: 'military', w: 5, h: 10, label: 'Hospital',         reqlv: 5,  maxlv: 10, roof: '#cbd5e1', baseStat: 20,  perLv: 15,  unit: ' Beds' },
    drillGround:   { cat: 'military', w: 6, h: 10, label: 'Drill Ground',     reqlv: 6,  maxlv: 10, roof: '#7f1d1d', baseStat: 12,  perLv: 8,   unit: '% Train Cap' },
    forge:         { cat: 'military', w: 5, h: 5,  label: 'Forge',            reqlv: 7,  maxlv: 10, roof: '#451a03', baseStat: 10,  perLv: 5,   unit: '% Tool Spd' },
    armory:        { cat: 'military', w: 5, h: 5,  label: 'Armory',           reqlv: 8,  maxlv: 10, roof: '#1e293b', baseStat: 250, perLv: 250, unit: ' Equip Cap' }
  };
  var BUILDABLE_DECORATIONS = [
    { id: 'dec_supplies', name: 'Supplies',           size: '3x3',  po: 4,   cost: '44 Wood / 25 Stone' },
    { id: 'dec_signpost', name: 'Signpost',           size: '3x3',  po: 4,   cost: '40 Wood / 35 Stone' },
    { id: 'dec_pillory',  name: 'Pillory',            size: '3x3',  po: 4,   cost: '30 Wood / 45 Stone' },
    { id: 'dec_weapons',  name: 'Weapons Rack',       size: '3x3',  po: 7,   cost: '131 Wood / 87 Stone' },
    { id: 'dec_well',     name: 'Water Well',         size: '3x3',  po: 8,   cost: '186 Wood / 130 Stone' },
    { id: 'dec_nymph',    name: 'Nymph Fountain',     size: '4x4',  po: 26,  cost: '500 Rubies' },
    { id: 'dec_dragon',   name: 'Dragon Fountain',    size: '4x4',  po: 31,  cost: '800 Rubies' },
    { id: 'dec_kingtree', name: "King's Tree",        size: '6x6',  po: 87,  cost: '1,600 Rubies' },
    { id: 'dec_park',     name: 'Castle Garden',      size: '5x10', po: 130, cost: '10,542 Wood / 13,124 Stone' },
    { id: 'dec_joust',    name: 'Jousting Arena',     size: '6x10', po: 180, cost: '3,800 Rubies' },
    { id: 'dec_splendor', name: 'Garden of Splendor', size: '5x10', po: 200, cost: '7,400 Rubies' }
  ];

  var RECRUIT_CATALOG = {
    troops: [
      { id: 'tr_halberd',  icon: '🪓', name: 'Veteran Halberdier', owned: 4200,  atk: 135, defM: 148, defR: 52,  secEach: 2, costText: '140 Coin' },
      { id: 'tr_longbow',  icon: '🏹', name: 'Veteran Longbowman', owned: 4200,  atk: 126, defM: 58,  defR: 152, secEach: 2, costText: '140 Coin' },
      { id: 'tr_valkyrie', icon: '🪽', name: 'Valkyrie Ranger',    owned: 12400, atk: 215, defM: 72,  defR: 68,  secEach: 3, costText: '420 Coin' },
      { id: 'tr_beef_van', icon: '🛡️', name: 'Beef Vanguard',      owned: 15000, atk: 245, defM: 88,  defR: 84,  secEach: 3, costText: '550 Coin' }
    ],
    siege: [
      { id: 'sg_ladder', icon: '🪜', name: 'Scaling Ladder',  owned: 110, powerText: '-10% Enemy Wall Protection', costText: '120 Wood', secEach: 2 },
      { id: 'sg_ram',    icon: '🪵', name: 'Battering Ram',   owned: 94,  powerText: '-10% Enemy Gate Protection', costText: '180 Wood', secEach: 2 },
      { id: 'sg_mantlet',icon: '🛡️', name: 'Wooden Mantlet',  owned: 140, powerText: '-5% Enemy Ranged Power',     costText: '220 Wood', secEach: 2 },
      { id: 'sg_tower',  icon: '🗼', name: 'Siege Tower',     owned: 30,  powerText: '-20% Enemy Wall Protection', costText: '450 Wood', secEach: 4 }
    ],
    defense: [
      { id: 'df_stones', icon: '🪨', name: 'Dropping Stones',     owned: 120, powerText: '+25% Wall Protection',       costText: '150 Stone', secEach: 2 },
      { id: 'df_arrows', icon: '🏹', name: 'Flaming Arrows',      owned: 135, powerText: '+25% Ranged Defender Power', costText: '180 Wood',  secEach: 2 },
      { id: 'df_oil',    icon: '🔥', name: 'Boiling Oil Cauldron',owned: 45,  powerText: '+50% Gate & Wall Defense',   costText: '400 Stone', secEach: 4 }
    ]
  };
  var EVENTS_DATA = {
    collector: { title: '15d Collector Festival', time: '14d 18h', pts: 1420, allyPts: 48500, desc: 'Collect Relic Tokens across all 5 realms for rotating mythic rewards.', actionLabel: 'Collect & Raid (+250 pts)' },
    adchamp:   { title: '7d Ad Championship',     time: '6d 11h',  pts: 850,  allyPts: 29400, desc: 'Complete daily royal tasks and glory battles to climb the league.', actionLabel: 'Claim Daily Battle (+200 pts)' },
    renown:    { title: 'Renown Clash',           time: '2d 05h',  pts: 3100, allyPts: 92000, desc: 'Wager 500 Rubies or 500 Ducats in high-stakes castle sieges.', actionLabel: 'Launch Renown Siege (+400 pts)' },
    derby:     { title: 'Kingdom Derby League',   time: '11d 09h', pts: 2200, allyPts: 64100, desc: '12-Day Alliance League! Complete contracts to push your alliance carriage.', actionLabel: 'Complete Derby Task (+300 pts)' },
    minedig:   { title: 'Royal Mine-Shaft Dig',   time: 'Daily',   pts: 3,    allyPts: 140,   desc: '3 Free digs + 3 Ruby digs per day for Gems, Ducats & Relic Shards.', actionLabel: 'Dig Deep Shaft (+1 Gem Pack)' },
    horserace: { title: '1v1 Horse & Cart Race',  time: 'Live',    pts: 12,   allyPts: 88,    desc: '1v1 Dirt Road Horse & Cart Wager Race! Outrun rival lords for gold.', actionLabel: 'Race Rival Lord (+1 Win)' },
    tourney:   { title: 'Grand Tournament',       time: '6d 22h',  pts: 5400, allyPts: 154000,desc: '7-Day Glory War! Earn Glory points in PvP & NPC camp assaults.', actionLabel: 'Attack War Camp (+500 Glory)' },
    tempest:   { title: 'Tempest Isles',          time: '13d 14h', pts: 4100, allyPts: 112000,desc: '14-Day Naval Conquest! Loot Aquamarine to upgrade storm cargo ships.', actionLabel: 'Raid Storm Island (+450 Aqua)' },
    shogunate: { title: 'Shogunate Siege',        time: '3d 08h',  pts: 2800, allyPts: 81000, desc: 'Defeat Samurai Daimyo castles to earn Samurai Tokens & Armor.', actionLabel: 'Attack Daimyo Camp (+350 pts)' },
    steppe:    { title: 'Steppe Horde',           time: '1d 05h',  pts: 5814, allyPts: 129870,desc: 'Defeat Nomad Khan camps to loot Khan Tablets for Alliance & Solo tiers.', actionLabel: 'Raid Khan Camp (+500 Tablets)' },
    blitz:     { title: 'Blitz Realm',            time: '08:47:30',pts: 1900, allyPts: 51000, desc: 'Fast-paced 12-hour speed conquest with 3x troop march speed.', actionLabel: 'Blitz Raid (+300 pts)' },
    zeroloss:  { title: 'Zero-Loss PvP',          time: '1d 12h',  pts: 2600, allyPts: 74000, desc: '100% of defeated troops return to your Hospital after PvP battles!', actionLabel: 'Duel Rival Castle (+400 pts)' }
  };

  function makeStarterRealm(keepName) {
    return {
      wallExpansion: 0,
      buildings: { keep: 1, wall: 1, gate: 1 },
      castleGridItems: [
        { id: 'item_keep_' + keepName, key: 'keep', label: keepName + ' Lv.1', gx: 9, gy: 2, w: 6, h: 6, roof: '#7c2d12', isDec: false }
      ]
    };
  }

  var STATE = {
    playerName: 'Sir G of Maltby',
    allianceName: 'The Twisted Ark',
    playerLevel: 70,
    currentRealm: 'verdant',
    currentLocation: 'main',
    viewMode: 'castle',
    timeOfDay: 'day',
    selectedItem: null,
    movingItem: null,
    placingDraft: null,
    activeConstruction: null,
    realms: {
      verdant: makeStarterRealm('Verdant Keep'),
      frost:   makeStarterRealm('Frost Keep'),
      dunes:   makeStarterRealm('Dunes Keep'),
      cinder:  makeStarterRealm('Cinder Keep'),
      tempest: makeStarterRealm('Tempest Keep')
    },
    outposts: {
      op1: { name: 'Outpost 1 (8-Food / 2-Wood)',  captured: false, data: makeStarterRealm('Food OP 1') },
      op2: { name: 'Outpost 2 (8-Food / 2-Stone)', captured: false, data: makeStarterRealm('Food OP 2') },
      op3: { name: 'Outpost 3 (8-Stone / 2-Food)', captured: false, data: makeStarterRealm('Stone OP 3') }
    },
    get castleGridItems() {
      if ((this.currentRealm === 'verdant' || this.currentRealm === 'green') && this.currentLocation !== 'main') return this.outposts[this.currentLocation].data.castleGridItems;
      return (this.realms[this.currentRealm] || this.realms.verdant).castleGridItems;
    },
    get buildings() {
      if ((this.currentRealm === 'verdant' || this.currentRealm === 'green') && this.currentLocation !== 'main') return this.outposts[this.currentLocation].data.buildings;
      return (this.realms[this.currentRealm] || this.realms.verdant).buildings;
    },
    get wallExpansion() {
      if ((this.currentRealm === 'verdant' || this.currentRealm === 'green') && this.currentLocation !== 'main') return this.outposts[this.currentLocation].data.wallExpansion;
      return (this.realms[this.currentRealm] || this.realms.verdant).wallExpansion;
    },
    set wallExpansion(v) {
      if ((this.currentRealm === 'verdant' || this.currentRealm === 'green') && this.currentLocation !== 'main') this.outposts[this.currentLocation].data.wallExpansion = v;
      else (this.realms[this.currentRealm] || this.realms.verdant).wallExpansion = v;
    },
    recruitSlots: [
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 }
    ],
    toolSlots: [
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: Infinity, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 },
      { rentedUntil: 0, item: null, qty: 0, endAt: 0 }
    ],
    selectedQtys: {},
    generals: [
      { name: 'Crimson Veil Valeria', level: 90, stars: 5, perk: '+65% Ranged & Melee Assault + Dragon Fury' },
      { name: 'Storm-Lord Toril',     level: 85, stars: 5, perk: '+60% Flank Assault & +2,500 Final Assault' },
      { name: 'Shadow-Blade Tizi',    level: 80, stars: 5, perk: '+55% Melee Assault & +45% Courtyard Damage' },
      { name: 'Sun-Warden Horatio',   level: 85, stars: 5, perk: '+60% Wall & Gate Damage + Courtyard Fury' }
    ],
    commanders: [
      { name: 'Gold Gacha Sovereign Commander (MAX 360%)', stats: '360% Full Cap Power | +2 Waves | +120% Courtyard' },
      { name: 'Full Blue Relic Commander (+1 Hero)',      stats: '300% Full Power | +1 Wave Hero | +100% Courtyard' }
    ],
    castellans: [
      { name: 'Gold Gacha Lord-Only Castellan (Main Keep Only)', stats: '360% Max Defense Power | +140% Courtyard' },
      { name: 'Full Blue Relic Castellan (All Castles & OPs)',   stats: '300% Base of All Powers | +400% Troop Limit' }
    ]
  };
  function makeModalBox(modalId, titleText, maxW) {
    document.querySelectorAll('.gge-overlay').forEach(function(m) { m.remove(); });
    var modal = document.createElement('div'); modal.id = modalId; modal.className = 'gge-overlay';
    Object.assign(modal.style, { position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9000 });
    document.body.appendChild(modal);
    var box = document.createElement('div');
    Object.assign(box.style, { background: '#fffbeb', border: '2px solid #8c6239', borderRadius: '12px', padding: '12px', width: '92%', maxWidth: (maxW || 420) + 'px', maxHeight: '80vh', overflowY: 'auto' });
    var head = document.createElement('div');
    Object.assign(head.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', borderBottom: '1px solid #d97706', paddingBottom: '6px' });
    var h = document.createElement('h3'); Object.assign(h.style, { margin: '0', fontSize: '14px', color: '#78350f' }); h.textContent = titleText;
    var closeBtn = document.createElement('button'); closeBtn.textContent = 'X';
    Object.assign(closeBtn.style, { background: '#b91c1c', color: '#fff', border: '2px solid #fff', borderRadius: '5px', padding: '2px 8px', fontWeight: 'bold', cursor: 'pointer' });
    closeBtn.onclick = function() { modal.remove(); };
    head.appendChild(h); head.appendChild(closeBtn); box.appendChild(head); modal.appendChild(box);
    return { modal: modal, box: box };
  }

  function showToast(msg) {
    var t = document.createElement('div'); t.textContent = msg;
    Object.assign(t.style, { position: 'fixed', bottom: '58px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(15,23,42,0.92)', color: '#fef08a', border: '1px solid #f59e0b', padding: '6px 14px', borderRadius: '999px', fontSize: '11px', fontWeight: 'bold', zIndex: 9999 });
    document.body.appendChild(t); setTimeout(function() { t.remove(); }, 3200);
  }

  window.openRecruitItemInfoPopup = function(it) {
    var ui = makeModalBox('unit-info-modal', it.icon + ' ' + it.name + ' - Stats', 410);
    var card = document.createElement('div');
    Object.assign(card.style, { background: '#fffbeb', border: '1.5px solid #d97706', borderRadius: '8px', padding: '10px', fontSize: '12px' });
    card.textContent = it.atk !== undefined ? ('Atk: ' + it.atk + ' | DefM: ' + it.defM + ' | DefR: ' + it.defR) : (it.powerText + ' | Cost: ' + it.costText);
    ui.box.appendChild(card);
  };

  window.openArmyAndHospitalModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'troops', slots = activeTab === 'troops' ? STATE.recruitSlots : STATE.toolSlots, now = Date.now();
    slots.forEach(function(sl) { if (sl.item && now >= sl.endAt) { sl.item.owned += sl.qty; sl.item = null; sl.qty = 0; } });
    var ui = makeModalBox('recruit-modal', 'Recruit & Tools (6 Slots - Max x80)', 435);
    var tabBar = document.createElement('div'); Object.assign(tabBar.style, { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px', marginBottom: '8px' });
    [{ id: 'troops', label: 'Soldiers' }, { id: 'siege', label: 'Siege Tools' }, { id: 'defense', label: 'Defense Tools' }].forEach(function(t) {
      var b = document.createElement('button'); b.textContent = t.label;
      Object.assign(b.style, { padding: '7px 4px', borderRadius: '6px', border: 'none', fontWeight: 'bold', fontSize: '11px', background: activeTab === t.id ? '#d97706' : '#e5e7eb', color: activeTab === t.id ? '#fff' : '#1f2937', cursor: 'pointer' });
      b.onclick = function() { window.openArmyAndHospitalModal(t.id); }; tabBar.appendChild(b);
    });
    ui.box.appendChild(tabBar);
    var slotRow = document.createElement('div'); Object.assign(slotRow.style, { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', marginBottom: '8px' });
    slots.forEach(function(sl, idx) {
      var unlocked = (sl.rentedUntil > now), box = document.createElement('div');
      Object.assign(box.style, { height: '54px', borderRadius: '6px', border: idx === 0 ? '2px solid #0284c7' : '1.5px solid #d97706', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2px' });
      if (!unlocked) { box.textContent = '200 Rubies 7d'; box.onclick = function() { sl.rentedUntil = Date.now() + 604800000; window.openArmyAndHospitalModal(activeTab); }; }
      else if (sl.item) { box.style.background = '#fef3c7'; box.textContent = sl.item.icon + ' x' + sl.qty; }
      else { box.textContent = (2 > idx) ? 'FREE' : '7.0d'; }
      slotRow.appendChild(box);
    });
    ui.box.appendChild(slotRow);
    (RECRUIT_CATALOG[activeTab] || new Array()).forEach(function(it) {
      if (!STATE.selectedQtys[it.id]) STATE.selectedQtys[it.id] = 1;
      var card = document.createElement('div'); Object.assign(card.style, { background: '#fffbeb', border: '1.5px solid #d97706', borderRadius: '8px', padding: '7px', marginBottom: '7px' });
      var title = document.createElement('div'); Object.assign(title.style, { textAlign: 'center', fontWeight: 'bold', fontSize: '12px', marginBottom: '5px' }); title.textContent = it.name + ' (Owned: ' + it.owned + ')';
      var midRow = document.createElement('div'); Object.assign(midRow.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' });
      var pic = document.createElement('div'); Object.assign(pic.style, { width: '48px', height: '48px', background: '#fde68a', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }); pic.textContent = it.icon; pic.onclick = function() { window.openRecruitItemInfoPopup(it); };
      var qtyDisplay = document.createElement('div'); Object.assign(qtyDisplay.style, { minWidth: '40px', textAlign: 'center', fontWeight: 'bold' });
      function syncSub() { qtyDisplay.textContent = 'x' + STATE.selectedQtys[it.id]; }
      var mBtn = document.createElement('button'); mBtn.textContent = '-'; Object.assign(mBtn.style, { width: '32px', height: '32px', fontWeight: 'bold' }); mBtn.onclick = function() { STATE.selectedQtys[it.id] = Math.max(1, STATE.selectedQtys[it.id] - 1); syncSub(); };
      var pBtn = document.createElement('button'); pBtn.textContent = '+'; Object.assign(pBtn.style, { width: '32px', height: '32px', fontWeight: 'bold' }); pBtn.onclick = function() { STATE.selectedQtys[it.id] = Math.min(80, STATE.selectedQtys[it.id] + 1); syncSub(); };
      var goBtn = document.createElement('button'); goBtn.textContent = 'Recruit'; Object.assign(goBtn.style, { background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 10px', fontWeight: 'bold' });
      goBtn.onclick = function() { var q = STATE.selectedQtys[it.id], sl = slots.find(function(s) { return s.rentedUntil > Date.now() && !s.item; }); if (!sl) return showToast('All unlocked slots busy!'); sl.item = it; sl.qty = q; sl.endAt = Date.now() + (q * it.secEach * 1000); window.openArmyAndHospitalModal(activeTab); };
      midRow.appendChild(pic); midRow.appendChild(mBtn); midRow.appendChild(qtyDisplay); midRow.appendChild(pBtn); midRow.appendChild(goBtn); card.appendChild(title); card.appendChild(midRow); syncSub(); ui.box.appendChild(card);
    });
  };

  window.openEconomyOverviewModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'resources', decPo = 0;
    STATE.castleGridItems.forEach(function(it) { if (it.poBonus) decPo += it.poBonus; });
    var totalPo = decPo + 250 + (STATE.buildings.keep * 120) + ((STATE.buildings.dwelling || 0) * 15);
    var prodPct = Math.max(20, Math.round(100 + (totalPo / 250))), baseCap = 85000 + ((STATE.buildings.storehouse || 0) * 40000);
    var mult = (prodPct / 100) * 1.25, foodHr = Math.round((180 + (STATE.buildings.farmhouse || 0) * 310) * mult);
    var ui = makeModalBox('economy-modal', 'Kingdom Overview', 435);
    var tabs = document.createElement('div'); Object.assign(tabs.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '8px' });
    var b1 = document.createElement('button'); b1.textContent = 'Resources'; Object.assign(b1.style, { padding: '8px', borderRadius: '6px', border: 'none', fontWeight: 'bold', background: activeTab === 'resources' ? '#d97706' : '#e5e7eb', color: activeTab === 'resources' ? '#fff' : '#1f2937' }); b1.onclick = function() { window.openEconomyOverviewModal('resources'); };
    var b2 = document.createElement('button'); b2.textContent = 'Public Order'; Object.assign(b2.style, { padding: '8px', borderRadius: '6px', border: 'none', fontWeight: 'bold', background: activeTab === 'po' ? '#d97706' : '#e5e7eb', color: activeTab === 'po' ? '#fff' : '#1f2937' }); b2.onclick = function() { window.openEconomyOverviewModal('po'); };
    tabs.appendChild(b1); tabs.appendChild(b2); ui.box.appendChild(tabs);
    var card = document.createElement('div'); Object.assign(card.style, { background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '10px', fontSize: '12px' });
    card.textContent = activeTab === 'po' ? ('Decorations: +' + decPo + ' | Total Public Order: ' + totalPo + ' (' + prodPct + '% Production)') : ('Wood: +' + Math.round((120 + (STATE.buildings.woodcutter || 0) * 240) * mult) + '/hr | Stone: +' + Math.round((120 + (STATE.buildings.stoneQuarry || 0) * 240) * mult) + '/hr | Food: +' + foodHr + '/hr | Cap: ' + baseCap.toLocaleString());
    ui.box.appendChild(card);
  };
  window.openBuildingInfoPopup = function(key) {
    var fp = BUILDING_FOOTPRINTS[key]; if (!fp) return;
    var cur = STATE.buildings[key] || 0, ui = makeModalBox('bldg-info-modal', fp.label + ' (Max Lv.' + fp.maxlv + ')', 410);
    for (var lv = 1; lv <= fp.maxlv; lv++) {
      var val = fp.baseStat + (lv * fp.perLv), row = document.createElement('div');

  window.openBuildAndYardModal = function(cat) {
    if (!guardHumanAction(false)) return;
    if (STATE.activeConstruction) return window.openActiveConstructionModal();
    var activeCat = cat || 'civil', ui = makeModalBox('build-modal', 'Build Menu (' + activeCat.toUpperCase() + ')', 450);
    var catTabs = document.createElement('div'); Object.assign(catTabs.style, { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px', marginBottom: '8px' });
    [{ id: 'civil', label: 'Civil' }, { id: 'military', label: 'Military' }, { id: 'decorations', label: 'Decorations' }].forEach(function(t) {
      var b = document.createElement('button'); b.textContent = t.label; Object.assign(b.style, { padding: '7px 3px', borderRadius: '6px', border: 'none', fontWeight: 'bold', background: activeCat === t.id ? '#d97706' : '#e5e7eb', color: activeCat === t.id ? '#fff' : '#1f2937', cursor: 'pointer' });
      b.onclick = function() { window.openBuildAndYardModal(t.id); }; catTabs.appendChild(b);
    });
    ui.box.appendChild(catTabs);
    if (activeCat === 'decorations') {
      BUILDABLE_DECORATIONS.forEach(function(dec) {
        var parts = dec.size.split('x'), w = Number(parts.shift()) || 3, h = Number(parts.pop()) || 3;
        var card = document.createElement('div'); Object.assign(card.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '7px', marginBottom: '6px' });
        var mid = document.createElement('div'); Object.assign(mid.style, { flex: '1', fontSize: '11px', fontWeight: 'bold', padding: '0 8px' }); mid.textContent = dec.name + ' (' + dec.size + ' | +' + dec.po + ' PO)';
        var btn = document.createElement('button'); btn.textContent = 'Place'; Object.assign(btn.style, { background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', padding: '7px 12px', fontWeight: 'bold', cursor: 'pointer' });
        btn.onclick = function() { ui.modal.remove(); startDraftPlacement({ isDec: true, decData: dec, key: dec.id, name: dec.name, w: w, h: h, roof: '#78350f' }); };
        card.appendChild(makeThumbCanvas(dec.id)); card.appendChild(mid); card.appendChild(btn); ui.box.appendChild(card);
      });
      return;
    }
    Object.keys(BUILDING_FOOTPRINTS).forEach(function(key) {
      var fp = BUILDING_FOOTPRINTS[key]; if (fp.cat !== activeCat) return;
      var cur = STATE.buildings[key] || 0, locked = fp.reqlv > STATE.playerLevel;
      var card = document.createElement('div'); Object.assign(card.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '7px', marginBottom: '6px' });
      var mid = document.createElement('div'); Object.assign(mid.style, { flex: '1', fontSize: '11px', fontWeight: 'bold', padding: '0 8px' }); mid.textContent = fp.label + ' (' + fp.w + 'x' + fp.h + ' | Lv.' + cur + '/' + fp.maxlv + ')';
      var btn = document.createElement('button'); btn.textContent = locked ? 'Lock' : (cur > 0 ? 'Upgrade' : 'Place'); btn.disabled = locked || cur >= fp.maxlv;
      Object.assign(btn.style, { background: btn.disabled ? '#9ca3af' : '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', padding: '7px 12px', fontWeight: 'bold', cursor: 'pointer' });
      btn.onclick = function() {
        ui.modal.remove();
        var ex = STATE.castleGridItems.find(function(it) { return it.key === key && !it.isDec; });
        if (ex) { STATE.activeConstruction = { isDec: false, key: key, name: fp.label, shortLabel: fp.label, targetLv: cur + 1, gx: ex.gx, gy: ex.gy, w: fp.w, h: fp.h, roof: fp.roof, endAt: Date.now() + 20000 }; showToast('Upgrading ' + fp.label + ' - Tap timer to Skip!'); }
        else startDraftPlacement({ isDec: false, key: key, name: fp.label, shortLabel: fp.label, targetLv: 1, w: fp.w, h: fp.h, roof: fp.roof });
      };
      card.appendChild(makeThumbCanvas(key)); card.appendChild(mid); card.appendChild(btn); ui.box.appendChild(card);
    });
  };

  window.openEventTrackerModal = function(evKey, mode) {
    var ev = EVENTS_DATA[evKey] || EVENTS_DATA.collector, tab = mode || 'solo';
    var ui = makeModalBox('event-modal', ev.title + ' (' + ev.time + ')', 435);
    var tabs = document.createElement('div'); Object.assign(tabs.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '8px' });
    ['solo', 'alliance'].forEach(function(m) {
      var b = document.createElement('button'); b.textContent = m === 'solo' ? 'Individual Contest' : 'Alliance Contest';
      Object.assign(b.style, { padding: '7px', borderRadius: '6px', border: 'none', fontWeight: 'bold', background: tab === m ? '#d97706' : '#e5e7eb', color: tab === m ? '#fff' : '#1f2937' });
      b.onclick = function() { window.openEventTrackerModal(evKey, m); }; tabs.appendChild(b);
    });
    ui.box.appendChild(tabs);
    var info = document.createElement('div'); Object.assign(info.style, { background: '#fef3c7', border: '1px solid #d97706', borderRadius: '8px', padding: '8px', marginBottom: '8px', fontSize: '11px' });
    info.textContent = ev.desc + ' | ' + (tab === 'solo' ? ('Your Score: ' + ev.pts.toLocaleString()) : ('Alliance Score: ' + ev.allyPts.toLocaleString()));
    ui.box.appendChild(info);
    [100, 300, 500].forEach(function(tier, idx) {
      var row = document.createElement('div'); Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fffbeb', border: '1.5px solid #16a34a', borderRadius: '6px', padding: '6px 8px', marginBottom: '5px', fontSize: '11px', fontWeight: 'bold' });
      row.textContent = 'Tier ' + (idx + 1) + ' (' + (tier * 10) + ' pts) -> Relic Chest x' + (idx + 1);
      var cBtn = document.createElement('button'); cBtn.textContent = 'Claim'; Object.assign(cBtn.style, { background: '#16a34a', color: '#fff', border: 'none', borderRadius: '5px', padding: '4px 10px', fontWeight: 'bold' });
      cBtn.onclick = function() { showToast('Claimed Tier ' + (idx + 1) + ' Reward!'); };
      row.appendChild(cBtn); ui.box.appendChild(row);
    });
    var actBtn = document.createElement('button'); actBtn.textContent = ev.actionLabel;
    Object.assign(actBtn.style, { width: '100%', marginTop: '6px', background: '#b91c1c', color: '#fff', border: 'none', borderRadius: '8px', padding: '9px', fontWeight: 'bold', cursor: 'pointer' });
    actBtn.onclick = function() { ev.pts += 350; ev.allyPts += 1200; window.openEventTrackerModal(evKey, tab); showToast('Earned +350 Event Points!'); };
    ui.box.appendChild(actBtn);
  };

  window.openCollectorFestivalModal = function() { window.openEventTrackerModal('collector'); };
  window.openAdChampionshipModal    = function() { window.openEventTrackerModal('adchamp'); };
  window.openNewRenownCompModal     = function() { window.openEventTrackerModal('renown'); };
  window.openKingdomDerbyModal      = function() { window.openEventTrackerModal('derby'); };
  window.openAllianceMineDigModal   = function() { window.openEventTrackerModal('minedig'); };
  window.openHorseRaceHubModal      = function() { window.openEventTrackerModal('horserace'); };
  window.openGrandTournamentModal   = function() { window.openEventTrackerModal('tourney'); };
  window.openStormIslandsModal      = function() { window.openEventTrackerModal('tempest'); };
  window.openCompDetail             = function(k) { window.openEventTrackerModal(k || 'shogunate'); };

  window.openOutpostsModal = function() {
    var ui = makeModalBox('op-modal', 'Verdant Castle & Outposts (Max 3 OPs)', 435);
    var mainRow = document.createElement('div');
    Object.assign(mainRow.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fef3c7', border: '1.5px solid #d97706', borderRadius: '8px', padding: '8px', marginBottom: '6px', fontSize: '11px', fontWeight: 'bold' });
    mainRow.textContent = '🏰 Verdant Main Castle';
    var mBtn = document.createElement('button'); mBtn.textContent = STATE.currentLocation === 'main' ? 'Active' : 'Enter';
    Object.assign(mBtn.style, { background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', padding: '5px 10px', fontWeight: 'bold' });
    mBtn.onclick = function() { STATE.currentRealm = 'verdant'; STATE.currentLocation = 'main'; STATE.viewMode = 'castle'; ui.modal.remove(); showToast('Entered Main Castle'); };
    mainRow.appendChild(mBtn); ui.box.appendChild(mainRow);
    ['op1', 'op2', 'op3'].forEach(function(k) {
      var op = STATE.outposts[k], row = document.createElement('div');
      Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '8px', marginBottom: '6px', fontSize: '11px', fontWeight: 'bold' });
      row.textContent = (op.captured ? '🚩 ' : '⚔️ ') + op.name;
      var btn = document.createElement('button'); btn.textContent = op.captured ? (STATE.currentLocation === k ? 'Active' : 'Enter') : 'Capture';
      Object.assign(btn.style, { background: op.captured ? '#2563eb' : '#dc2626', color: '#fff', border: 'none', borderRadius: '6px', padding: '5px 10px', fontWeight: 'bold' });
      btn.onclick = function() { op.captured = true; STATE.currentRealm = 'verdant'; STATE.currentLocation = k; STATE.viewMode = 'castle'; STATE.selectedItem = null; ui.modal.remove(); showToast('Entered ' + op.name + '!'); };
      row.appendChild(btn); ui.box.appendChild(row);
    });
  };
  window.openEquipmentHubModal = function(tab) {
    var t = tab || 'equipment', ui = makeModalBox('equip-modal', 'Equipment & Commanders (' + t.toUpperCase() + ')', 435);
    var list = (t === 'generals' || t === 'inn') ? STATE.generals : STATE.commanders.concat(STATE.castellans);
    list.forEach(function(x) { var r = document.createElement('div'); Object.assign(r.style, { background: '#fffbeb', border: '1px solid #d97706', borderRadius: '6px', padding: '7px', marginBottom: '5px', fontSize: '11px', fontWeight: 'bold' }); r.textContent = x.name + ' -> ' + (x.perk || x.stats); ui.box.appendChild(r); });
  };
  window.openCoatOfArmsModal = function() { var ui = makeModalBox('coa-modal', 'Coat of Arms Designer', 410); ui.box.appendChild(document.createTextNode('Active Crest: Crimson & Gold Lion (+15% Glory & +10% Food Production)')); };
  window.openHeirloomVaultModal = function() { var ui = makeModalBox('vault-modal', 'Heirloom Vault', 410); ui.box.appendChild(document.createTextNode('Stored Relics: Crown of Renown (Lv.10), Sovereign Banner (Lv.8)')); };
  window.openAllianceAndFeastModal = function() {
    var ui = makeModalBox('alliance-modal', 'Alliance: ' + STATE.allianceName, 435);
    ['Sir G of Maltby (Leader - Lv.70)', 'Bazil (General - Lv.70)', 'knight sir Pete (Marshal - Lv.70)', 'O G Mayo (Member - Lv.68)'].forEach(function(m) {
      var r = document.createElement('div'); Object.assign(r.style, { background: '#fffbeb', border: '1px solid #d97706', borderRadius: '6px', padding: '7px', marginBottom: '5px', fontSize: '11px', fontWeight: 'bold' }); r.textContent = '🛡️ ' + m; ui.box.appendChild(r);
    });
  };
  window.openMessagesInboxModal = function() { showToast('Kingdom Inbox (0 Unread Reports)'); };
  window.goToRealmMap = function(realmKey, btnEl) {
    STATE.currentRealm = (realmKey || 'verdant').toLowerCase();
    STATE.currentLocation = 'main'; STATE.selectedItem = null; STATE.placingDraft = null;
    document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); });
    if (btnEl) btnEl.classList.add('active');
    showToast('Entered ' + STATE.currentRealm.toUpperCase() + ' Realm');
  };
  window.setViewMode = function(mode) {
    if (mode === 'castle' && STATE.viewMode === 'castle') return window.openOutpostsModal();
    STATE.viewMode = mode; STATE.selectedItem = null; STATE.movingItem = null;
  };
  window.cycleTimeOfDay = function() { STATE.timeOfDay = STATE.timeOfDay === 'day' ? 'dusk' : (STATE.timeOfDay === 'dusk' ? 'night' : 'day'); };

  var REALM_STYLES = {
    verdant: { base: '#5a8f3d', tileLight: '#6ca349', tileDark: '#4f8034', accent: '#365314' },
    green:   { base: '#5a8f3d', tileLight: '#6ca349', tileDark: '#4f8034', accent: '#365314' },
    frost:   { base: '#cbd5e1', tileLight: '#f1f5f9', tileDark: '#cbd5e1', accent: '#64748b' },
    ice:     { base: '#cbd5e1', tileLight: '#f1f5f9', tileDark: '#cbd5e1', accent: '#64748b' },
    dunes:   { base: '#d99b43', tileLight: '#f3c677', tileDark: '#dfa64e', accent: '#92400e' },
    sand:    { base: '#d99b43', tileLight: '#f3c677', tileDark: '#dfa64e', accent: '#92400e' },
    cinder:  { base: '#2b1712', tileLight: '#45231b', tileDark: '#2b1712', accent: '#ea580c' },
    fire:    { base: '#2b1712', tileLight: '#45231b', tileDark: '#2b1712', accent: '#ea580c' },
    tempest: { base: '#0f294a', tileLight: '#1d4ed8', tileDark: '#172554', accent: '#38bdf8' },
    storm:   { base: '#0f294a', tileLight: '#1d4ed8', tileDark: '#172554', accent: '#38bdf8' }
  };

  function isoBox(ctx, cx, cy, w, d, h, wallL, wallR, roofC, gable) {
    var hw = w * 11, hd = d * 5.5; ctx.strokeStyle = '#291d12'; ctx.lineWidth = 1;
    ctx.fillStyle = wallL; ctx.beginPath(); ctx.moveTo(cx - hw, cy); ctx.lineTo(cx, cy + hd); ctx.lineTo(cx, cy + hd - h); ctx.lineTo(cx - hw, cy - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = wallR; ctx.beginPath(); ctx.moveTo(cx, cy + hd); ctx.lineTo(cx + hw, cy); ctx.lineTo(cx + hw, cy - h); ctx.lineTo(cx, cy + hd - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (gable > 0) {
      ctx.fillStyle = roofC; ctx.beginPath(); ctx.moveTo(cx - hw - 2, cy - h); ctx.lineTo(cx, cy + hd - h + 2); ctx.lineTo(cx + hw * 0.4, cy - hd * 0.4 - h - gable); ctx.lineTo(cx - hw * 0.6, cy - hd - h - gable); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.moveTo(cx, cy + hd - h + 2); ctx.lineTo(cx + hw + 2, cy - h); ctx.lineTo(cx + hw * 0.4, cy - hd * 0.4 - h - gable); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = roofC; ctx.beginPath(); ctx.moveTo(cx, cy - hd - h); ctx.lineTo(cx + hw, cy - h); ctx.lineTo(cx, cy + hd - h); ctx.lineTo(cx - hw, cy - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  window.renderBuildingArt = function(ctx, key, cx, cy, z) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z);
    if (key === 'keep') {
      isoBox(ctx, 0, 2, 2.5, 2.5, 11, '#78716c', '#57534e', '#a8a29e', 0);
      isoBox(ctx, 0, -4, 1.9, 1.9, 16, '#92400e', '#78350f', '#7c2d12', 10);
      isoBox(ctx, 0, -14, 1.0, 1.0, 18, '#a16207', '#854d0e', '#991b1b', 11);
      ctx.fillStyle = '#dc2626'; ctx.fillRect(0, -48, 10, 5);
    } else if (key === 'woodcutter') {
      isoBox(ctx, -2, 0, 1.5, 1.5, 11, '#92400e', '#78350f', '#5c2409', 8);
      isoBox(ctx, 10, 6, 0.7, 0.5, 4, '#b45309', '#78350f', '#d97706', 0);
    } else if (key === 'stoneQuarry') {
      isoBox(ctx, -2, 0, 1.6, 1.5, 11, '#78716c', '#57534e', '#64748b', 7);
      isoBox(ctx, 11, 5, 0.6, 0.6, 6, '#94a3b8', '#64748b', '#cbd5e1', 0);
    } else if (key === 'farmhouse' || key === 'bakery') {
      isoBox(ctx, -1, 0, 1.6, 1.5, 11, '#92400e', '#78350f', key === 'bakery' ? '#b91c1c' : '#7c2d12', 9);
      isoBox(ctx, 10, 6, 0.7, 0.6, 4, '#eab308', '#ca8a04', '#fef08a', 0);
    } else if (key === 'flourMill') {
      isoBox(ctx, 0, 2, 1.3, 1.3, 20, '#92400e', '#78350f', '#a16207', 8);
      ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-14, -24); ctx.lineTo(14, -6); ctx.moveTo(14, -24); ctx.lineTo(-14, -6); ctx.stroke();
    } else if (key === 'watchtower') {
      isoBox(ctx, 0, 2, 0.9, 0.9, 24, '#78350f', '#451a03', '#1e3a8a', 8);
    } else if (key === 'dec_well') {
      isoBox(ctx, 0, 2, 0.9, 0.9, 7, '#78716c', '#57534e', '#0284c7', 0);
      isoBox(ctx, 0, -6, 1.0, 1.0, 2, '#92400e', '#78350f', '#d97706', 7);
    } else if (key === 'dec_dragon' || key === 'dec_nymph') {
      isoBox(ctx, 0, 2, 1.4, 1.4, 4, key === 'dec_dragon' ? '#991b1b' : '#cbd5e1', '#475569', key === 'dec_dragon' ? '#ef4444' : '#38bdf8', 0);
      isoBox(ctx, 0, -2, 0.6, 0.6, 11, '#334155', '#1e293b', '#38bdf8', 4);
    } else if (key === 'dec_kingtree') {
      isoBox(ctx, 0, 2, 0.6, 0.6, 10, '#78350f', '#451a03', '#78350f', 0);
      ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.arc(0, -14, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (key === 'dec_joust' || key === 'drillGround') {
      isoBox(ctx, 0, 2, 2.2, 1.4, 3, '#d97706', '#b45309', '#fde68a', 0);
      isoBox(ctx, -8, -4, 0.7, 0.7, 7, '#dc2626', '#991b1b', '#fef08a', 5);
    } else if (key === 'dec_park' || key === 'dec_splendor') {
      isoBox(ctx, 0, 2, 2.0, 1.4, 2, '#4d7c0f', '#365314', '#65a30d', 0);
      ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(-7, -6, 7, 0, Math.PI * 2); ctx.arc(7, -4, 7, 0, Math.PI * 2); ctx.fill();
    } else {
      isoBox(ctx, 0, 2, 1.6, 1.5, 13, '#92400e', '#78350f', '#7c2d12', 9);
    }
    ctx.restore();
  };

  var CAM = { x: 0, y: -15, zoom: 0.58, dragging: false, lastX: 0, lastY: 0, moved: false }, TILE_W = 24, TILE_H = 12, RADIAL_BUTTONS = new Array(), HOLD_TIMER = null;
  function gridToIso(gx, gy, c) { var b = getCastleBounds(), cx = gx - b.w / 2, cy = gy - b.h / 2; return { x: (cx - cy) * (TILE_W / 2) * CAM.zoom + c.width / 2 + CAM.x, y: (cx + cy) * (TILE_H / 2) * CAM.zoom + c.height / 2 + CAM.y }; }
  function isoToGrid(sx, sy, c) { var b = getCastleBounds(), dx = (sx - c.width / 2 - CAM.x) / CAM.zoom, dy = (sy - c.height / 2 - CAM.y) / CAM.zoom; return { gx: Math.floor(((dx / (TILE_W / 2) + dy / (TILE_H / 2)) / 2) + b.w / 2), gy: Math.floor(((dy / (TILE_H / 2) - dx / (TILE_W / 2)) / 2) + b.h / 2) }; }
  function getExteriorCamps(b) { return [{ key: 'collector', gx: 2, gy: b.h + 5, color: '#dc2626' }, { key: 'renown', gx: 8, gy: b.h + 5, color: '#7c3aed' }, { key: 'derby', gx: 14, gy: b.h + 5, color: '#d97706' }, { key: 'horserace', gx: 20, gy: b.h + 5, color: '#15803d' }, { key: 'tourney', gx: 26, gy: b.h + 5, color: '#1d4ed8' }]; }

  window.addEventListener('DOMContentLoaded', function() {
    var canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d');
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize); resize();
    function findBuildingAt(px, py) { var g = isoToGrid(px, py, canvas); for (var j = STATE.castleGridItems.length - 1; j >= 0; j--) { var it = STATE.castleGridItems.at(j); if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) return it; } return null; }
    function down(x, y) { CAM.dragging = true; CAM.moved = false; CAM.lastX = x; CAM.lastY = y; clearTimeout(HOLD_TIMER); var t = findBuildingAt(x, y); if (t) HOLD_TIMER = setTimeout(function() { if (!CAM.moved) { STATE.movingItem = t; STATE.selectedItem = null; showToast('Moving ' + t.label + ' - Tap clear ground!'); } }, 2000); }
    function move(x, y) { if (!CAM.dragging) return; if (Math.abs(x - CAM.lastX) > 5 || Math.abs(y - CAM.lastY) > 5) { CAM.moved = true; clearTimeout(HOLD_TIMER); } CAM.x += x - CAM.lastX; CAM.y += y - CAM.lastY; CAM.lastX = x; CAM.lastY = y; }
    function up(x, y) { clearTimeout(HOLD_TIMER); var d = CAM.moved; CAM.dragging = false; if (!d) tap(x, y); }
    canvas.addEventListener('mousedown', function(e) { down(e.clientX, e.clientY); }); window.addEventListener('mousemove', function(e) { move(e.clientX, e.clientY); }); window.addEventListener('mouseup', function(e) { if (CAM.dragging) up(e.clientX, e.clientY); });
    canvas.addEventListener('touchstart', function(e) { if (e.touches.length === 1) down(e.touches.item(0).clientX, e.touches.item(0).clientY); }, { passive: true });
    canvas.addEventListener('touchmove', function(e) { if (e.touches.length === 1) move(e.touches.item(0).clientX, e.touches.item(0).clientY); }, { passive: true });
    canvas.addEventListener('touchend', function(e) { if (e.changedTouches.length === 1) up(e.changedTouches.item(0).clientX, e.changedTouches.item(0).clientY); });

    function tap(px, py) {
      if (px >= 10 && px <= 145 && py >= 96 && py <= 122) return window.openOutpostsModal();
      if (px >= canvas.width - 78 && px <= canvas.width - 44 && py >= 96 && py <= 122) { CAM.zoom = Math.max(0.35, CAM.zoom - 0.12); return; }
      if (px >= canvas.width - 40 && px <= canvas.width - 10 && py >= 96 && py <= 122) { CAM.zoom = Math.min(1.4, CAM.zoom + 0.12); return; }
      if (STATE.activeConstruction && px >= canvas.width / 2 - 115 && px <= canvas.width / 2 + 115 && py >= 124 && py <= 152) return window.openActiveConstructionModal();
      for (var i = 0; i < RADIAL_BUTTONS.length; i++) { var rb = RADIAL_BUTTONS.at(i); if (Math.hypot(px - rb.x, py - rb.y) <= rb.r) { rb.action(); return; } }
      var g = isoToGrid(px, py, canvas), b = getCastleBounds();
      if (STATE.placingDraft) { STATE.placingDraft.gx = Math.max(0, Math.min(b.w - STATE.placingDraft.w, g.gx - Math.floor(STATE.placingDraft.w / 2))); STATE.placingDraft.gy = Math.max(0, Math.min(b.h - STATE.placingDraft.h, g.gy - Math.floor(STATE.placingDraft.h / 2))); return; }
      if (STATE.movingItem) { var m = STATE.movingItem, nx = Math.max(0, Math.min(b.w - m.w, g.gx - Math.floor(m.w / 2))), ny = Math.max(0, Math.min(b.h - m.h, g.gy - Math.floor(m.h / 2))); if (!checkGridCollision(nx, ny, m.w, m.h, m)) { m.gx = nx; m.gy = ny; STATE.movingItem = null; STATE.selectedItem = m; showToast('Placed ' + m.label + '!'); } else showToast('Blocked! Tap clear ground inside walls.'); return; }
      var camps = getExteriorCamps(b); for (var k = 0; k < camps.length; k++) { var cp = camps.at(k); if (g.gx >= cp.gx && g.gx < cp.gx + 5 && g.gy >= cp.gy && g.gy < cp.gy + 5) { window.openEventTrackerModal(cp.key); return; } }
      STATE.selectedItem = findBuildingAt(px, py);
    }

    function diamond(gx, gy, w, h, fill, stroke, lw) { var p0 = gridToIso(gx, gy, canvas), p1 = gridToIso(gx + w, gy, canvas), p2 = gridToIso(gx + w, gy + h, canvas), p3 = gridToIso(gx, gy + h, canvas); ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); } }
    function drawIsoWall(gx, gy, w, h, wh, cL, cR, cTop) { var p0 = gridToIso(gx, gy, canvas), p1 = gridToIso(gx + w, gy, canvas), p2 = gridToIso(gx + w, gy + h, canvas), p3 = gridToIso(gx, gy + h, canvas); ctx.strokeStyle = '#291d12'; ctx.lineWidth = 1; ctx.fillStyle = cL; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - wh); ctx.lineTo(p3.x, p3.y - wh); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = cR; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - wh); ctx.lineTo(p2.x, p2.y - wh); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = cTop; ctx.beginPath(); ctx.moveTo(p0.x, p0.y - wh); ctx.lineTo(p1.x, p1.y - wh); ctx.lineTo(p2.x, p2.y - wh); ctx.lineTo(p3.x, p3.y - wh); ctx.closePath(); ctx.fill(); ctx.stroke(); }

    function loop() {
      var st = REALM_STYLES[STATE.currentRealm] || REALM_STYLES.verdant, b = getCastleBounds(), wh = 12 * CAM.zoom;
      ctx.fillStyle = st.base; ctx.fillRect(0, 0, canvas.width, canvas.height);
      diamond(-16, -16, b.w + 32, b.h + 32, st.tileDark, null, 0);
      diamond(-4.2, -4.2, b.w + 8.4, b.h + 8.4, '#0369a1', '#38bdf8', 2.5);
      diamond(0, 0, b.w, b.h, st.tileLight, st.accent, 2);
      drawIsoWall(0, -1.6, b.w, 1.6, wh, '#78350f', '#5c2409', '#92400e');
      drawIsoWall(-1.6, 0, 1.6, b.h, wh, '#78350f', '#5c2409', '#92400e');
      var gs = Math.floor(b.w / 2) - 3;
      drawIsoWall(0, b.h, gs, 1.6, wh, '#92400e', '#78350f', '#a16207');
      drawIsoWall(gs + 6, b.h, b.w - (gs + 6), 1.6, wh, '#92400e', '#78350f', '#a16207');
      drawIsoWall(b.w, 0, 1.6, b.h, wh, '#92400e', '#78350f', '#a16207');
      [[-2.2, -2.2], [b.w - 0.4, -2.2], [-2.2, b.h - 0.4], [b.w - 0.4, b.h - 0.4]].forEach(function(c) { drawIsoWall(c.at(0), c.at(1), 2.6, 2.6, wh * 1.6, '#78350f', '#451a03', '#b91c1c'); });
      getExteriorCamps(b).forEach(function(cp) { diamond(cp.gx, cp.gy, 5, 5, 'rgba(0,0,0,0.2)', '#fef08a', 1); var tp = gridToIso(cp.gx + 2.5, cp.gy + 2.5, canvas); isoBox(ctx, tp.x, tp.y, 1.5, 1.5, 9 * CAM.zoom, '#fef3c7', '#fde68a', cp.color, 8 * CAM.zoom); ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(tp.x, tp.y - 22 * CAM.zoom, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', tp.x, tp.y - 18 * CAM.zoom); });
      STATE.castleGridItems.slice().sort(function(a, c) { return (a.gx + a.gy) - (c.gx + c.gy); }).forEach(function(it) { var sel = STATE.selectedItem === it || STATE.movingItem === it; diamond(it.gx, it.gy, it.w, it.h, sel ? 'rgba(250,204,21,0.4)' : 'rgba(41,29,18,0.2)', sel ? '#fef08a' : 'rgba(255,255,255,0.16)', sel ? 2.5 : 1); var bp = gridToIso(it.gx + it.w / 2, it.gy + it.h / 2, canvas); window.renderBuildingArt(ctx, it.key, bp.x, bp.y + 4 * CAM.zoom, CAM.zoom * (it.w / 5)); });
      RADIAL_BUTTONS = new Array();
      if (STATE.placingDraft) {
        var d = STATE.placingDraft, ok = !checkGridCollision(d.gx, d.gy, d.w, d.h), dc = gridToIso(d.gx + d.w / 2, d.gy + d.h / 2, canvas);
        diamond(d.gx, d.gy, d.w, d.h, ok ? 'rgba(34,197,94,0.45)' : 'rgba(239,68,68,0.45)', ok ? '#86efac' : '#fca5a5', 2.5);
        window.renderBuildingArt(ctx, d.key, dc.x, dc.y + 4 * CAM.zoom, CAM.zoom * (d.w / 5));
        [{ i: '✓', a: -0.7, c: '#16a34a', f: confirmDraftPlacement }, { i: '✕', a: 2.4, c: '#dc2626', f: function() { STATE.placingDraft = null; } }].forEach(function(act) { var bx = dc.x + Math.cos(act.a) * 48, by = dc.y + Math.sin(act.a) * 48; RADIAL_BUTTONS.push({ x: bx, y: by, r: 22, action: act.f }); ctx.beginPath(); ctx.arc(bx, by, 20, 0, Math.PI * 2); ctx.fillStyle = act.c; ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(act.i, bx, by + 5); });
      } else if (STATE.selectedItem) {
        var sel = STATE.selectedItem, cen = gridToIso(sel.gx + sel.w / 2, sel.gy + sel.h / 2, canvas);
        ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fillRect(cen.x - 68, cen.y - 54, 136, 20); ctx.fillStyle = '#fef08a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(sel.label + ' (' + sel.w + 'x' + sel.h + ')', cen.x, cen.y - 40);
        [{ i: '⬆️', a: -0.6, c: '#16a34a', f: function() { window.openBuildAndYardModal('civil'); } }, { i: '✥', a: 0.5, c: '#d97706', f: function() { STATE.movingItem = sel; STATE.selectedItem = null; showToast('Tap clear ground inside walls'); } }, { i: 'ℹ️', a: 1.6, c: '#2563eb', f: function() { window.openBuildingInfoPopup(sel.key); } }].forEach(function(act) { var bx = cen.x + Math.cos(act.a) * 52, by = cen.y + Math.sin(act.a) * 52; RADIAL_BUTTONS.push({ x: bx, y: by, r: 21, action: act.f }); ctx.beginPath(); ctx.arc(bx, by, 19, 0, Math.PI * 2); ctx.fillStyle = '#fffbeb'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = act.c; ctx.stroke(); ctx.fillStyle = '#1e293b'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(act.i, bx, by + 5); });
      }
      if (STATE.activeConstruction) { var rem = Math.max(0, Math.ceil((STATE.activeConstruction.endAt - Date.now()) / 1000)); if (rem <= 0) finishActiveConstruction(); else { ctx.fillStyle = 'rgba(15,23,42,0.92)'; ctx.fillRect(canvas.width / 2 - 115, 124, 230, 26); ctx.strokeStyle = '#fbbf24'; ctx.strokeRect(canvas.width / 2 - 115, 124, 230, 26); ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('⚡ ' + STATE.activeConstruction.name + ': ' + rem + 's [Tap to Skip]', canvas.width / 2, 141); } }
      var capCount = ['op1', 'op2', 'op3'].filter(function(k) { return STATE.outposts[k].captured; }).length;
      ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(10, 96, 135, 24); ctx.fillRect(canvas.width - 78, 96, 32, 24); ctx.fillRect(canvas.width - 42, 96, 32, 24);
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('🏰 Castle / OPs (' + capCount + '/3)', 16, 112);
      ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('-', canvas.width - 62, 113); ctx.fillText('+', canvas.width - 26, 113);
      if (STATE.timeOfDay === 'dusk') { ctx.fillStyle = 'rgba(194,65,12,0.20)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      if (STATE.timeOfDay === 'night') { ctx.fillStyle = 'rgba(10,18,42,0.48)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  });
})();

  (function startEngine() {
    var canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d');
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize); resize();
    function findBuildingAt(px, py) { var g = isoToGrid(px, py, canvas); for (var j = STATE.castleGridItems.length - 1; j >= 0; j--) { var it = STATE.castleGridItems.at(j); if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) return it; } return null; }
    function down(x, y) { CAM.dragging = true; CAM.moved = false; CAM.lastX = x; CAM.lastY = y; clearTimeout(HOLD_TIMER); var t = findBuildingAt(x, y); if (t) HOLD_TIMER = setTimeout(function() { if (!CAM.moved) { STATE.movingItem = t; STATE.selectedItem = null; showToast('Moving ' + t.label + ' - Tap clear ground!'); } }, 2000); }
    function move(x, y) { if (!CAM.dragging) return; if (Math.abs(x - CAM.lastX) > 5 || Math.abs(y - CAM.lastY) > 5) { CAM.moved = true; clearTimeout(HOLD_TIMER); } CAM.x += x - CAM.lastX; CAM.y += y - CAM.lastY; CAM.lastX = x; CAM.lastY = y; }
    function up(x, y) { clearTimeout(HOLD_TIMER); var d = CAM.moved; CAM.dragging = false; if (!d) tap(x, y); }
    canvas.addEventListener('mousedown', function(e) { down(e.clientX, e.clientY); }); window.addEventListener('mousemove', function(e) { move(e.clientX, e.clientY); }); window.addEventListener('mouseup', function(e) { if (CAM.dragging) up(e.clientX, e.clientY); });
    canvas.addEventListener('touchstart', function(e) { if (e.touches.length === 1) down(e.touches.item(0).clientX, e.touches.item(0).clientY); }, { passive: true });
    canvas.addEventListener('touchmove', function(e) { if (e.touches.length === 1) move(e.touches.item(0).clientX, e.touches.item(0).clientY); }, { passive: true });
    canvas.addEventListener('touchend', function(e) { if (e.changedTouches.length === 1) up(e.changedTouches.item(0).clientX, e.changedTouches.item(0).clientY); });

    function tap(px, py) {
      if (px >= 10 && px <= 145 && py >= 96 && py <= 122) return window.openOutpostsModal();
      if (px >= canvas.width - 78 && px <= canvas.width - 44 && py >= 96 && py <= 122) { CAM.zoom = Math.max(0.35, CAM.zoom - 0.12); return; }
      if (px >= canvas.width - 40 && px <= canvas.width - 10 && py >= 96 && py <= 122) { CAM.zoom = Math.min(1.4, CAM.zoom + 0.12); return; }
      if (STATE.activeConstruction && px >= canvas.width / 2 - 115 && px <= canvas.width / 2 + 115 && py >= 124 && py <= 152) return window.openActiveConstructionModal();
      for (var i = 0; i < RADIAL_BUTTONS.length; i++) { var rb = RADIAL_BUTTONS.at(i); if (Math.hypot(px - rb.x, py - rb.y) <= rb.r) { rb.action(); return; } }
      var g = isoToGrid(px, py, canvas), b = getCastleBounds();
      if (STATE.placingDraft) { STATE.placingDraft.gx = Math.max(0, Math.min(b.w - STATE.placingDraft.w, g.gx - Math.floor(STATE.placingDraft.w / 2))); STATE.placingDraft.gy = Math.max(0, Math.min(b.h - STATE.placingDraft.h, g.gy - Math.floor(STATE.placingDraft.h / 2))); return; }
      if (STATE.movingItem) { var m = STATE.movingItem, nx = Math.max(0, Math.min(b.w - m.w, g.gx - Math.floor(m.w / 2))), ny = Math.max(0, Math.min(b.h - m.h, g.gy - Math.floor(m.h / 2))); if (!checkGridCollision(nx, ny, m.w, m.h, m)) { m.gx = nx; m.gy = ny; STATE.movingItem = null; STATE.selectedItem = m; showToast('Placed ' + m.label + '!'); } else showToast('Blocked! Tap clear ground inside walls.'); return; }
      var camps = getExteriorCamps(b); for (var k = 0; k < camps.length; k++) { var cp = camps.at(k); if (g.gx >= cp.gx && g.gx < cp.gx + 5 && g.gy >= cp.gy && g.gy < cp.gy + 5) { window.openEventTrackerModal(cp.key); return; } }
      STATE.selectedItem = findBuildingAt(px, py);
    }

    function diamond(gx, gy, w, h, fill, stroke, lw) { var p0 = gridToIso(gx, gy, canvas), p1 = gridToIso(gx + w, gy, canvas), p2 = gridToIso(gx + w, gy + h, canvas), p3 = gridToIso(gx, gy + h, canvas); ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); } }
    function drawIsoWall(gx, gy, w, h, wh, cL, cR, cTop) { var p0 = gridToIso(gx, gy, canvas), p1 = gridToIso(gx + w, gy, canvas), p2 = gridToIso(gx + w, gy + h, canvas), p3 = gridToIso(gx, gy + h, canvas); ctx.strokeStyle = '#291d12'; ctx.lineWidth = 1; ctx.fillStyle = cL; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - wh); ctx.lineTo(p3.x, p3.y - wh); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = cR; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - wh); ctx.lineTo(p2.x, p2.y - wh); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = cTop; ctx.beginPath(); ctx.moveTo(p0.x, p0.y - wh); ctx.lineTo(p1.x, p1.y - wh); ctx.lineTo(p2.x, p2.y - wh); ctx.lineTo(p3.x, p3.y - wh); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    function loop() {
      var st = REALM_STYLES[STATE.currentRealm] || REALM_STYLES.verdant, b = getCastleBounds(), wh = 12 * CAM.zoom;
      ctx.fillStyle = st.base; ctx.fillRect(0, 0, canvas.width, canvas.height);
      diamond(-16, -16, b.w + 32, b.h + 32, st.tileDark, null, 0);
      diamond(-4.2, -4.2, b.w + 8.4, b.h + 8.4, '#0369a1', '#38bdf8', 2.5);
      diamond(0, 0, b.w, b.h, st.tileLight, st.accent, 2);
      drawIsoWall(0, -1.6, b.w, 1.6, wh, '#78350f', '#5c2409', '#92400e');
      drawIsoWall(-1.6, 0, 1.6, b.h, wh, '#78350f', '#5c2409', '#92400e');
      var gs = Math.floor(b.w / 2) - 3;
      drawIsoWall(0, b.h, gs, 1.6, wh, '#92400e', '#78350f', '#a16207');
      drawIsoWall(gs + 6, b.h, b.w - (gs + 6), 1.6, wh, '#92400e', '#78350f', '#a16207');
      drawIsoWall(b.w, 0, 1.6, b.h, wh, '#92400e', '#78350f', '#a16207');
      [[-2.2, -2.2], [b.w - 0.4, -2.2], [-2.2, b.h - 0.4], [b.w - 0.4, b.h - 0.4]].forEach(function(c) { drawIsoWall(c.at(0), c.at(1), 2.6, 2.6, wh * 1.6, '#78350f', '#451a03', '#b91c1c'); });
      getExteriorCamps(b).forEach(function(cp) { diamond(cp.gx, cp.gy, 5, 5, 'rgba(0,0,0,0.2)', '#fef08a', 1); var tp = gridToIso(cp.gx + 2.5, cp.gy + 2.5, canvas); isoBox(ctx, tp.x, tp.y, 1.5, 1.5, 9 * CAM.zoom, '#fef3c7', '#fde68a', cp.color, 8 * CAM.zoom); ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(tp.x, tp.y - 22 * CAM.zoom, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', tp.x, tp.y - 18 * CAM.zoom); });
      STATE.castleGridItems.slice().sort(function(a, c) { return (a.gx + a.gy) - (c.gx + c.gy); }).forEach(function(it) { var sel = STATE.selectedItem === it || STATE.movingItem === it; diamond(it.gx, it.gy, it.w, it.h, sel ? 'rgba(250,204,21,0.4)' : 'rgba(41,29,18,0.2)', sel ? '#fef08a' : 'rgba(255,255,255,0.16)', sel ? 2.5 : 1); var bp = gridToIso(it.gx + it.w / 2, it.gy + it.h / 2, canvas); window.renderBuildingArt(ctx, it.key, bp.x, bp.y + 4 * CAM.zoom, CAM.zoom * (it.w / 5)); });
      RADIAL_BUTTONS = new Array();
      if (STATE.placingDraft) {
        var d = STATE.placingDraft, ok = !checkGridCollision(d.gx, d.gy, d.w, d.h), dc = gridToIso(d.gx + d.w / 2, d.gy + d.h / 2, canvas);
        diamond(d.gx, d.gy, d.w, d.h, ok ? 'rgba(34,197,94,0.45)' : 'rgba(239,68,68,0.45)', ok ? '#86efac' : '#fca5a5', 2.5);
        window.renderBuildingArt(ctx, d.key, dc.x, dc.y + 4 * CAM.zoom, CAM.zoom * (d.w / 5));
        [{ i: '✓', a: -0.7, c: '#16a34a', f: confirmDraftPlacement }, { i: '✕', a: 2.4, c: '#dc2626', f: function() { STATE.placingDraft = null; } }].forEach(function(act) { var bx = dc.x + Math.cos(act.a) * 48, by = dc.y + Math.sin(act.a) * 48; RADIAL_BUTTONS.push({ x: bx, y: by, r: 22, action: act.f }); ctx.beginPath(); ctx.arc(bx, by, 20, 0, Math.PI * 2); ctx.fillStyle = act.c; ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(act.i, bx, by + 5); });
      } else if (STATE.selectedItem) {
        var sel = STATE.selectedItem, cen = gridToIso(sel.gx + sel.w / 2, sel.gy + sel.h / 2, canvas);
        ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fillRect(cen.x - 68, cen.y - 54, 136, 20); ctx.fillStyle = '#fef08a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(sel.label + ' (' + sel.w + 'x' + sel.h + ')', cen.x, cen.y - 40);
        [{ i: '⬆️', a: -0.6, c: '#16a34a', f: function() { window.openBuildAndYardModal('civil'); } }, { i: '✥', a: 0.5, c: '#d97706', f: function() { STATE.movingItem = sel; STATE.selectedItem = null; showToast('Tap clear ground inside walls'); } }, { i: 'ℹ️', a: 1.6, c: '#2563eb', f: function() { window.openBuildingInfoPopup(sel.key); } }].forEach(function(act) { var bx = cen.x + Math.cos(act.a) * 52, by = cen.y + Math.sin(act.a) * 52; RADIAL_BUTTONS.push({ x: bx, y: by, r: 21, action: act.f }); ctx.beginPath(); ctx.arc(bx, by, 19, 0, Math.PI * 2); ctx.fillStyle = '#fffbeb'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = act.c; ctx.stroke(); ctx.fillStyle = '#1e293b'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(act.i, bx, by + 5); });
      }
      if (STATE.activeConstruction) { var rem = Math.max(0, Math.ceil((STATE.activeConstruction.endAt - Date.now()) / 1000)); if (rem <= 0) finishActiveConstruction(); else { ctx.fillStyle = 'rgba(15,23,42,0.92)'; ctx.fillRect(canvas.width / 2 - 115, 124, 230, 26); ctx.strokeStyle = '#fbbf24'; ctx.strokeRect(canvas.width / 2 - 115, 124, 230, 26); ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('⚡ ' + STATE.activeConstruction.name + ': ' + rem + 's [Tap to Skip]', canvas.width / 2, 141); } }
      var capCount = ['op1', 'op2', 'op3'].filter(function(k) { return STATE.outposts[k].captured; }).length;
      ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(10, 96, 135, 24); ctx.fillRect(canvas.width - 78, 96, 32, 24); ctx.fillRect(canvas.width - 42, 96, 32, 24);
      ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('🏰 Castle / OPs (' + capCount + '/3)', 16, 112);
      ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('-', canvas.width - 62, 113); ctx.fillText('+', canvas.width - 26, 113);
      if (STATE.timeOfDay === 'dusk') { ctx.fillStyle = 'rgba(194,65,12,0.20)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      if (STATE.timeOfDay === 'night') { ctx.fillStyle = 'rgba(10,18,42,0.48)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();
})();

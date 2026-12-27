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
    keep:             { cat: 'civil', icon: '🏰', w: 6, h: 6, label: 'Keep (Courtyard)', reqLv: 1, maxLv: 10, roof: '#28527a', baseStat: 100, unit: '% Courtyard & Cap', perLv: 25, desc: 'Main castle stronghold with built-in inner courtyard and storage.' },
    woodcutter:       { cat: 'civil', icon: '🪓', w: 5, h: 5, label: 'Woodcutter', reqLv: 1, maxLv: 15, roof: '#78350f', baseStat: 120, unit: ' Wood / hr', perLv: 85, desc: 'Chops timber for castle upgrades. First 3 run at 100% workload.' },
    stoneQuarry:      { cat: 'civil', icon: '⛏️', w: 5, h: 5, label: 'Stone Quarry', reqLv: 1, maxLv: 15, roof: '#475569', baseStat: 110, unit: ' Stone / hr', perLv: 80, desc: 'Quarries dressed stone for fortifications. First 3 run at 100% workload.' },
    farmhouse:        { cat: 'civil', icon: '🌾', w: 5, h: 5, label: 'Farmhouse', reqLv: 1, maxLv: 15, roof: '#ca8a04', baseStat: 150, unit: ' Food / hr', perLv: 110, desc: 'Produces bread & grain to feed troops. First 3 run at 100% workload.' },
    dwelling:         { cat: 'civil', icon: '🏠', w: 5, h: 5, label: 'Dwelling', reqLv: 1, maxLv: 15, roof: '#92400e', baseStat: 45, unit: ' Citizens (-15 PO)', perLv: 35, desc: 'Boosts coin tax income but lowers Public Order (-15 PO each).' },
    storehouse:       { cat: 'civil', icon: '📦', w: 5, h: 5, label: 'Storehouse', reqLv: 2, maxLv: 15, roof: '#b45309', baseStat: 25000, unit: ' Storage Cap', perLv: 35000, desc: 'Expands resource storage capacity.' },
    guardhouse:       { cat: 'military', icon: '🛡️', w: 6, h: 6, label: 'Guardhouse', reqLv: 1, maxLv: 10, roof: '#3b4252', baseStat: 10, unit: ' City Guards', perLv: 12, desc: 'Stations city guards to catch enemy spies.' },
    barracks:         { cat: 'military', icon: '⚔️', w: 6, h: 6, label: 'Barracks', reqLv: 1, maxLv: 15, roof: '#7f1d1d', baseStat: 15, unit: '% Recruit Speed', perLv: 20, desc: 'Trains melee and ranged soldiers.' },
    stables:          { cat: 'military', icon: '🐎', w: 6, h: 8, label: 'Stables', reqLv: 6, maxLv: 10, roof: '#92400e', baseStat: 20, unit: '% March Speed', perLv: 18, desc: 'Speeds up attack marches across the kingdom.' },
    hospital:         { cat: 'military', icon: '🏥', w: 5, h: 10, label: 'Hospital', reqLv: 8, maxLv: 10, roof: '#e2e8f0', baseStat: 250, unit: ' Wounded Slots', perLv: 300, desc: 'Saves wounded soldiers after battle.' },
    siegeWorkshop:    { cat: 'military', icon: '🪜', w: 6, h: 10, label: 'Siege Workshop', reqLv: 10, maxLv: 10, roof: '#7c2d12', baseStat: 15, unit: '% Tool Speed', perLv: 15, desc: 'Constructs Ladders, Rams, Mantlets & Siege Towers.' },
    defenseWorkshop:  { cat: 'military', icon: '🔥', w: 6, h: 10, label: 'Defense Wkshop', reqLv: 12, maxLv: 10, roof: '#1e3a8a', baseStat: 15, unit: '% Def Tool Speed', perLv: 15, desc: 'Crafts Dropping Stones, Flaming Arrows & Boiling Oil.' },
    watchtower:       { cat: 'military', icon: '🔭', w: 5, h: 5, label: 'Watchtower', reqLv: 5, maxLv: 10, roof: '#1e40af', baseStat: 20, unit: '% Early Detection', perLv: 15, desc: 'Detects incoming attacks earlier.' }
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
    overseerActive: true,
    troopFoodDrainPerHr: 213.5,
    xpTomes: 500,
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
    storedDecorations: new Array(),
    tributeMonument: { name: 'Exalted Crimson Spring (Defense Monument)', size: '5x10', level: 0, maxLevel: 10, xp: 0, xpPerLevel: 1000, basePo: 4100 },
    generals: [
      { id: 'gen_valeria', name: 'Crimson Veil Valeria', look: 'Crimson hooded spear-maiden', level: 90, xp: 24000, maxXp: 25000, stars: 5, perk: '+65% Ranged & Melee Assault + Dragon Fury' },
      { id: 'gen_toril', name: 'Storm-Lord Toril', look: 'Thunder-forged viking warlord', level: 85, xp: 18000, maxXp: 25000, stars: 5, perk: '+60% Flank Assault & +2,500 Final Assault' },
      { id: 'gen_tizi', name: 'Shadow-Blade Tizi', look: 'Obsidian assassin twin-daggers', level: 80, xp: 15000, maxXp: 25000, stars: 5, perk: '+55% Melee Assault & +45% Courtyard Damage' },
      { id: 'gen_horatio', name: 'Sun-Warden Horatio', look: 'Golden legion shield-commander', level: 85, xp: 21000, maxXp: 25000, stars: 5, perk: '+60% Wall & Gate Defense + Courtyard Hold' },
      { id: 'gen_leo', name: 'Iron-Marshal Leo', look: 'Lion-crest heavy plate general', level: 80, xp: 16000, maxXp: 25000, stars: 5, perk: '+55% Ranged & Melee Defender Strength' },
      { id: 'gen_aric', name: 'Vanguard Aric', look: 'Steel plate paladin', level: 46, xp: 12000, maxXp: 20000, stars: 4, perk: '+45% Melee Attack & +20% Courtyard Damage' },
  function formatHms(sec) {
    var s = Math.max(0, Math.floor(sec));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    return (10 > h ? '0' : '') + h + ':' + (10 > m ? '0' : '') + m + ':' + (10 > r ? '0' : '') + r;
  }

  window.openRecruitItemInfoPopup = function(it) {
    var ui = makeModalBox('unit-info-modal', it.icon + ' ' + it.name + ' — Stats', 410);
    var card = document.createElement('div');
    Object.assign(card.style, { background: '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '8px', padding: '10px', fontSize: '12px', lineHeight: '1.55', fontWeight: 'bold' });
    card.textContent = it.atk !== undefined ? (it.desc + ' | ⚔️ Atk: ' + it.atk + ' | 🛡️ DefM: ' + it.defM + ' | 🏹 DefR: ' + it.defR + ' | 🌾 ' + it.upkeep) : (it.desc + ' | ⚡ ' + it.powerText + ' | Cost: ' + it.costText);
    ui.box.appendChild(card);
  };

  window.openArmyAndHospitalModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'troops';
    var slots = activeTab === 'troops' ? STATE.recruitSlots : STATE.toolSlots;
    var now = Date.now();
    slots.forEach(function(sl) { if (sl.item && now >= sl.endAt) { sl.item.owned += sl.qty; sl.item = null; sl.qty = 0; sl.endAt = 0; } });

    var ui = makeModalBox('recruit-modal', '⚔️ Recruit & Tools (6 Slots • Max x80)', 435);
    var tabBar = document.createElement('div');
    Object.assign(tabBar.style, { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', marginBottom: '8px' });
    [{ id: 'troops', label: '🪖 Soldiers' }, { id: 'siege', label: '🪜 Siege Tools' }, { id: 'defense', label: '🛡️ Defense Tools' }].forEach(function(t) {
      var b = document.createElement('button');
      b.textContent = t.label;
      Object.assign(b.style, { padding: '7px 4px', borderRadius: '6px', border: 'none', fontWeight: 'bold', fontSize: '11px', background: activeTab === t.id ? '#d97706' : '#5c4328', color: '#fff' });
      b.onclick = function() { window.openArmyAndHospitalModal(t.id); };
      tabBar.appendChild(b);
    });
    ui.box.appendChild(tabBar);

    var slotRow = document.createElement('div');
    Object.assign(slotRow.style, { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4px', background: '#e7d5b5', border: '1.5px solid #9c763e', borderRadius: '8px', padding: '6px', marginBottom: '9px' });
    slots.forEach(function(sl, idx) {
      var unlocked = (sl.rentedUntil > now);
      var box = document.createElement('div');
      Object.assign(box.style, { height: '54px', borderRadius: '6px', border: idx === 0 ? '2px solid #0284c7' : '1.5px solid #8c6239', background: unlocked ? '#d6be96' : '#b89f78', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold', textAlign: 'center', padding: '2px' });
      if (!unlocked) {
        box.textContent = '⏳ 200💎 7d';
        box.onclick = function() { sl.rentedUntil = Date.now() + 604800000; showToast('Unlocked Slot ' + (idx + 1) + ' for 7 Days!'); window.openArmyAndHospitalModal(activeTab); };
      } else if (sl.item) {
        box.style.background = '#fef3c7';
        box.textContent = sl.item.icon + ' x' + sl.qty;
        box.onclick = function() { sl.item.owned += sl.qty; sl.item = null; sl.qty = 0; sl.endAt = 0; window.openArmyAndHospitalModal(activeTab); };
      } else {
        box.textContent = (2 > idx) ? 'FREE' : '7.0d';
      }
      slotRow.appendChild(box);
    });
    ui.box.appendChild(slotRow);

    (RECRUIT_CATALOG[activeTab] || new Array()).forEach(function(it) {
      if (!STATE.selectedQtys[it.id]) STATE.selectedQtys[it.id] = 1;
      var card = document.createElement('div');
      Object.assign(card.style, { background: '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '8px', padding: '7px 8px', marginBottom: '7px' });
      var title = document.createElement('div');
      Object.assign(title.style, { textAlign: 'center', fontWeight: 'bold', fontSize: '12px', marginBottom: '5px' });
      title.textContent = it.name;
      card.appendChild(title);

      var midRow = document.createElement('div');
      Object.assign(midRow.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' });

      var pic = document.createElement('div');
      Object.assign(pic.style, { position: 'relative', width: '54px', height: '52px', background: '#ead7b7', border: '1.5px solid #9c763e', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', flexShrink: '0' });
      pic.textContent = it.icon + ' ' + it.owned;
      pic.onclick = function() { window.openRecruitItemInfoPopup(it); };

      var qtyDisplay = document.createElement('div');
      Object.assign(qtyDisplay.style, { minWidth: '40px', textAlign: 'center', background: '#fff', border: '1.5px solid #9c763e', borderRadius: '5px', padding: '6px 4px', fontWeight: 'bold', fontSize: '13px' });
      qtyDisplay.textContent = STATE.selectedQtys[it.id];

      var subLine = document.createElement('div');
      Object.assign(subLine.style, { marginTop: '5px', paddingTop: '4px', borderTop: '1px dashed #d6c3a3', fontSize: '10.5px', fontWeight: 'bold' });
      function syncSub() { var q = STATE.selectedQtys[it.id]; qtyDisplay.textContent = q; subLine.textContent = 'Cost: ' + it.costText + ' (x' + q + ') | ⏳ ' + formatHms(q * it.secEach); }

      function makeHoldBtn(sym, delta) {
        var b = document.createElement('button');
        b.textContent = sym;
        Object.assign(b.style, { width: '34px', height: '34px', background: '#d6c3a3', border: '1.5px solid #8c6239', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold' });
        var hi = null, ht = null;
        function step() { STATE.selectedQtys[it.id] = Math.max(1, Math.min(80, STATE.selectedQtys[it.id] + delta)); syncSub(); }
        b.onpointerdown = function(ev) { ev.preventDefault(); step(); ht = setTimeout(function() { hi = setInterval(step, 55); }, 300); };
        function clr() { if (ht) clearTimeout(ht); if (hi) clearInterval(hi); ht = null; hi = null; }
        b.onpointerup = clr; b.onpointerleave = clr; b.onpointercancel = clr;
        return b;
      }

      var ctrlWrap = document.createElement('div');
      Object.assign(ctrlWrap.style, { display: 'flex', alignItems: 'center', gap: '4px' });
      ctrlWrap.appendChild(makeHoldBtn('−', -1));
      ctrlWrap.appendChild(qtyDisplay);
      ctrlWrap.appendChild(makeHoldBtn('+', 1));

      var goBtn = document.createElement('button');
      goBtn.textContent = it.isRuby ? '🛒' : '🔨';
      Object.assign(goBtn.style, { width: '54px', height: '40px', background: '#16a34a', color: '#fff', border: '2px solid #14532d', borderRadius: '7px', fontSize: '18px', fontWeight: 'bold' });
      goBtn.onclick = function() {
        var q = STATE.selectedQtys[it.id];
        if (it.isRuby) { it.owned += q; showToast('Bought ' + q + 'x ' + it.name + '!'); window.openArmyAndHospitalModal(activeTab); return; }
        var sl = slots.find(function(s) { return s.rentedUntil > Date.now() && !s.item; });
        if (!sl) return showToast('All unlocked slots busy! Rent another slot (200 💎) or tap a busy slot.');
        sl.item = it; sl.qty = q; sl.endAt = Date.now() + (q * it.secEach * 1000);
        window.openArmyAndHospitalModal(activeTab);
      };

      midRow.appendChild(pic);
      midRow.appendChild(ctrlWrap);
      midRow.appendChild(goBtn);
      card.appendChild(midRow);
      syncSub();
      card.appendChild(subLine);
      ui.box.appendChild(card);
    });
  };

  window.openEconomyOverviewModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'resources';
    var decPo = 0;
    STATE.castleGridItems.forEach(function(it) {
      if (it.key === 'tribute_def_spring') decPo += STATE.tributeMonument.basePo + (STATE.tributeMonument.level * 500);
      else if (it.poBonus) decPo += it.poBonus;
    });
    var totalPo = decPo + 250 + (STATE.buildings.keep * 120) - ((STATE.buildings.dwelling || 0) * 15);
    var prodPct = Math.max(20, Math.round(100 + (totalPo / 250)));
    var baseCap = 85000 + (STATE.buildings.keep * 40000) + ((STATE.buildings.storehouse || 0) * 35000);
    var mult = (prodPct / 100) * 1.25;
    var foodHr = Math.round((180 + (STATE.buildings.farmhouse || 0) * 310) * mult);
    var netFood = +(foodHr - STATE.troopFoodDrainPerHr).toFixed(1);

    var ui = makeModalBox('economy-modal', 'Did you know...?', 435);
    var tabs = document.createElement('div');
    Object.assign(tabs.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '10px' });
    var b1 = document.createElement('button');
    b1.textContent = 'Resources';
    Object.assign(b1.style, { padding: '8px', borderRadius: '6px', border: '1.5px solid #8c6239', fontWeight: 'bold', background: activeTab === 'resources' ? '#fffbeb' : '#d6c3a3' });
    b1.onclick = function() { window.openEconomyOverviewModal('resources'); };
    var b2 = document.createElement('button');
    b2.textContent = 'Public order';
    Object.assign(b2.style, { padding: '8px', borderRadius: '6px', border: '1.5px solid #8c6239', fontWeight: 'bold', background: activeTab === 'po' ? '#fffbeb' : '#d6c3a3' });
    b2.onclick = function() { window.openEconomyOverviewModal('po'); };
    tabs.appendChild(b1);
    tabs.appendChild(b2);
    ui.box.appendChild(tabs);

    if (activeTab === 'po') {
      var poCard = document.createElement('div');
      Object.assign(poCard.style, { background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '8px', padding: '10px', fontSize: '12px', lineHeight: '1.6', fontWeight: 'bold' });

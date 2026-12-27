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
      { name: 'Gold Gacha Lord-Only Castellan (Main Keep Only)', stats: '360% Max Defense Power | +140% Courtyard | +80% Early Detection' },
      { name: 'Full Blue Relic Castellan (All Castles & OPs)', stats: '300% Base of All Powers | +400% Troop Limit on Walls' }
    ]
  };
  function makeModalBox(modalId, titleText, maxW) {
    var modal = document.getElementById(modalId);
    if (!modal) { modal = document.createElement('div'); modal.id = modalId; modal.className = 'gge-overlay'; document.body.appendChild(modal); }
    modal.innerHTML = '';
    var box = document.createElement('div');
    Object.assign(box.style, { background: '#f5ebd6', border: '2px solid #8c6239', borderRadius: '12px', padding: '12px', maxWidth: (maxW || 435) + 'px', width: '94vw', maxHeight: '86vh', overflowY: 'auto', color: '#2b1d0e' });
    var head = document.createElement('div');
    Object.assign(head.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', background: '#84cc16', border: '1.5px solid #4d7c0f', borderRadius: '7px', padding: '6px 10px' });
    var h = document.createElement('h3'); h.style.margin = '0'; h.style.fontSize = '14px'; h.textContent = titleText;
    var closeBtn = document.createElement('button'); closeBtn.textContent = 'X';
    Object.assign(closeBtn.style, { background: '#b91c1c', color: '#fff', border: '2px solid #fff', borderRadius: '5px', padding: '3px 8px', fontWeight: 'bold' });
    closeBtn.onclick = function() { modal.remove(); };
    head.appendChild(h); head.appendChild(closeBtn); box.appendChild(head); modal.appendChild(box);
    return { modal: modal, box: box };
  }
  function showToast(msg) {
    var t = document.createElement('div'); t.textContent = msg;
    Object.assign(t.style, { position: 'fixed', bottom: '58px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(15, 20, 26, 0.94)', color: '#fde68a', border: '1px solid #d97706', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', zIndex: '99999', pointerEvents: 'none', textAlign: 'center', maxWidth: '88vw' });
    document.body.appendChild(t); setTimeout(function() { t.remove(); }, 3200);
  }
  function formatHms(sec) {
    var s = Math.max(0, Math.floor(sec)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return (10 > h ? '0' : '') + h + ':' + (10 > m ? '0' : '') + m + ':' + (10 > r ? '0' : '') + r;
  }
  window.openRecruitItemInfoPopup = function(it) {
    var ui = makeModalBox('unit-info-modal', it.icon + ' ' + it.name + ' - Stats', 410);
    var card = document.createElement('div');
    Object.assign(card.style, { background: '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '8px', padding: '10px', fontSize: '12px', lineHeight: '1.55', fontWeight: 'bold' });
    card.textContent = it.atk !== undefined ? (it.desc + ' | Atk: ' + it.atk + ' | DefM: ' + it.defM + ' | DefR: ' + it.defR + ' | ' + it.upkeep) : (it.desc + ' | ' + it.powerText + ' | Cost: ' + it.costText);
    ui.box.appendChild(card);
  };
  window.openArmyAndHospitalModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'troops', slots = activeTab === 'troops' ? STATE.recruitSlots : STATE.toolSlots, now = Date.now();
    slots.forEach(function(sl) { if (sl.item && now >= sl.endAt) { sl.item.owned += sl.qty; sl.item = null; sl.qty = 0; sl.endAt = 0; } });
    var ui = makeModalBox('recruit-modal', 'Recruit & Tools (6 Slots - Max x80)', 435);
    var tabBar = document.createElement('div'); Object.assign(tabBar.style, { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', marginBottom: '8px' });
    [{ id: 'troops', label: 'Soldiers' }, { id: 'siege', label: 'Siege Tools' }, { id: 'defense', label: 'Defense Tools' }].forEach(function(t) {
      var b = document.createElement('button'); b.textContent = t.label;
      Object.assign(b.style, { padding: '7px 4px', borderRadius: '6px', border: 'none', fontWeight: 'bold', fontSize: '11px', background: activeTab === t.id ? '#d97706' : '#5c4328', color: '#fff' });
      b.onclick = function() { window.openArmyAndHospitalModal(t.id); }; tabBar.appendChild(b);
    });
    ui.box.appendChild(tabBar);
    var slotRow = document.createElement('div'); Object.assign(slotRow.style, { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4px', background: '#e7d5b5', border: '1.5px solid #9c763e', borderRadius: '8px', padding: '6px', marginBottom: '9px' });
    slots.forEach(function(sl, idx) {
      var unlocked = (sl.rentedUntil > now), box = document.createElement('div');
      Object.assign(box.style, { height: '54px', borderRadius: '6px', border: idx === 0 ? '2px solid #0284c7' : '1.5px solid #8c6239', background: unlocked ? '#d6be96' : '#b89f78', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold', textAlign: 'center', padding: '2px' });
      if (!unlocked) { box.textContent = '200 Rubies 7d'; box.onclick = function() { sl.rentedUntil = Date.now() + 604800000; showToast('Unlocked Slot ' + (idx + 1) + ' for 7 Days!'); window.openArmyAndHospitalModal(activeTab); }; }
      else if (sl.item) { box.style.background = '#fef3c7'; box.textContent = sl.item.icon + ' x' + sl.qty; box.onclick = function() { sl.item.owned += sl.qty; sl.item = null; sl.qty = 0; sl.endAt = 0; window.openArmyAndHospitalModal(activeTab); }; }
      else { box.textContent = (2 > idx) ? 'FREE' : '7.0d'; }
      slotRow.appendChild(box);
    });
    ui.box.appendChild(slotRow);
    (RECRUIT_CATALOG[activeTab] || new Array()).forEach(function(it) {
      if (!STATE.selectedQtys[it.id]) STATE.selectedQtys[it.id] = 1;
      var card = document.createElement('div'); Object.assign(card.style, { background: '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '8px', padding: '7px 8px', marginBottom: '7px' });
      var title = document.createElement('div'); Object.assign(title.style, { textAlign: 'center', fontWeight: 'bold', fontSize: '12px', marginBottom: '5px' }); title.textContent = it.name; card.appendChild(title);
      var midRow = document.createElement('div'); Object.assign(midRow.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' });
      var pic = document.createElement('div'); Object.assign(pic.style, { width: '54px', height: '52px', background: '#ead7b7', border: '1.5px solid #9c763e', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', flexShrink: '0' }); pic.textContent = it.icon + ' ' + it.owned; pic.onclick = function() { window.openRecruitItemInfoPopup(it); };
      var qtyDisplay = document.createElement('div'); Object.assign(qtyDisplay.style, { minWidth: '40px', textAlign: 'center', background: '#fff', border: '1.5px solid #9c763e', borderRadius: '5px', padding: '6px 4px', fontWeight: 'bold', fontSize: '13px' });
      var subLine = document.createElement('div'); Object.assign(subLine.style, { marginTop: '5px', paddingTop: '4px', borderTop: '1px dashed #d6c3a3', fontSize: '10.5px', fontWeight: 'bold' });
      function syncSub() { var q = STATE.selectedQtys[it.id]; qtyDisplay.textContent = q; subLine.textContent = 'Cost: ' + it.costText + ' (x' + q + ') | ' + formatHms(q * it.secEach); }
      function makeHoldBtn(sym, delta) {
        var b = document.createElement('button'); b.textContent = sym; Object.assign(b.style, { width: '34px', height: '34px', background: '#d6c3a3', border: '1.5px solid #8c6239', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold' });
        var hi = null, ht = null;
        function step() { STATE.selectedQtys[it.id] = Math.max(1, Math.min(80, STATE.selectedQtys[it.id] + delta)); syncSub(); }
        b.onpointerdown = function(ev) { ev.preventDefault(); step(); ht = setTimeout(function() { hi = setInterval(step, 55); }, 300); };
        function clr() { if (ht) clearTimeout(ht); if (hi) clearInterval(hi); ht = null; hi = null; }
        b.onpointerup = clr; b.onpointerleave = clr; b.onpointercancel = clr; return b;
      }
      var ctrlWrap = document.createElement('div'); Object.assign(ctrlWrap.style, { display: 'flex', alignItems: 'center', gap: '4px' });
      ctrlWrap.appendChild(makeHoldBtn('-', -1)); ctrlWrap.appendChild(qtyDisplay); ctrlWrap.appendChild(makeHoldBtn('+', 1));
      var goBtn = document.createElement('button'); goBtn.textContent = it.isRuby ? 'Buy' : 'Build'; Object.assign(goBtn.style, { width: '54px', height: '40px', background: '#16a34a', color: '#fff', border: '2px solid #14532d', borderRadius: '7px', fontSize: '13px', fontWeight: 'bold' });
      goBtn.onclick = function() {
        var q = STATE.selectedQtys[it.id];
        if (it.isRuby) { it.owned += q; showToast('Bought ' + q + 'x ' + it.name + '!'); window.openArmyAndHospitalModal(activeTab); return; }
        var sl = slots.find(function(s) { return s.rentedUntil > Date.now() && !s.item; });
        if (!sl) return showToast('All unlocked slots busy!');
        sl.item = it; sl.qty = q; sl.endAt = Date.now() + (q * it.secEach * 1000); window.openArmyAndHospitalModal(activeTab);
      };
      midRow.appendChild(pic); midRow.appendChild(ctrlWrap); midRow.appendChild(goBtn); card.appendChild(midRow); syncSub(); card.appendChild(subLine); ui.box.appendChild(card);
    });
  };
  window.openEconomyOverviewModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'resources', decPo = 0;
    STATE.castleGridItems.forEach(function(it) { if (it.poBonus) decPo += it.poBonus; });
    var totalPo = decPo + 250 + (STATE.buildings.keep * 120) - ((STATE.buildings.dwelling || 0) * 15);
    var prodPct = Math.max(20, Math.round(100 + (totalPo / 250))), baseCap = 85000 + (STATE.buildings.keep * 40000) + ((STATE.buildings.storehouse || 0) * 35000);
    var mult = (prodPct / 100) * 1.25, foodHr = Math.round((180 + (STATE.buildings.farmhouse || 0) * 310) * mult), netFood = +(foodHr - STATE.troopFoodDrainPerHr).toFixed(1);
    var ui = makeModalBox('economy-modal', 'Did you know...?', 435);
    var tabs = document.createElement('div'); Object.assign(tabs.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '10px' });
    var b1 = document.createElement('button'); b1.textContent = 'Resources'; Object.assign(b1.style, { padding: '8px', borderRadius: '6px', border: '1.5px solid #8c6239', fontWeight: 'bold', background: activeTab === 'resources' ? '#fffbeb' : '#d6c3a3' }); b1.onclick = function() { window.openEconomyOverviewModal('resources'); };
    var b2 = document.createElement('button'); b2.textContent = 'Public order'; Object.assign(b2.style, { padding: '8px', borderRadius: '6px', border: '1.5px solid #8c6239', fontWeight: 'bold', background: activeTab === 'po' ? '#fffbeb' : '#d6c3a3' }); b2.onclick = function() { window.openEconomyOverviewModal('po'); };
    tabs.appendChild(b1); tabs.appendChild(b2); ui.box.appendChild(tabs);
    if (activeTab === 'po') {
      var poCard = document.createElement('div'); Object.assign(poCard.style, { background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '8px', padding: '10px', fontSize: '12px', lineHeight: '1.6', fontWeight: 'bold' });
      poCard.textContent = 'Decorations: +' + decPo.toLocaleString() + ' | Protection: +' + (250 + STATE.buildings.keep * 120) + ' | Dwellings: -' + ((STATE.buildings.dwelling || 0) * 15) + ' | Total PO: ' + totalPo.toLocaleString() + ' -> Productivity: ' + prodPct + '%';
      ui.box.appendChild(poCard);
    } else {
      ['Wood: +' + Math.round((120 + (STATE.buildings.woodcutter || 0) * 240) * mult).toLocaleString() + '/hr', 'Stone: +' + Math.round((110 + (STATE.buildings.stoneQuarry || 0) * 225) * mult).toLocaleString() + '/hr', 'Food: +' + foodHr.toLocaleString() + '/hr (Net ' + netFood + '/hr)', 'Mead: +3,559,764/hr | Honey: +20,626/hr | Beef: +12,456/hr'].forEach(function(line) {
        var c = document.createElement('div'); Object.assign(c.style, { background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '6px', padding: '7px', marginBottom: '5px', fontSize: '11px', fontWeight: 'bold' }); c.textContent = line; ui.box.appendChild(c);
      });
    }
  };
  window.openBuildingInfoPopup = function(key) {
    var fp = BUILDING_FOOTPRINTS[key]; if (!fp) return;
    var cur = STATE.buildings[key] || 0, ui = makeModalBox('bldg-info-modal', fp.icon + ' ' + fp.label + ' (Max Lv.' + fp.maxLv + ')', 420);
    for (var lv = 1; fp.maxLv >= lv; lv++) {
      var val = fp.baseStat + ((lv - 1) * fp.perLv), row = document.createElement('div');
      Object.assign(row.style, { padding: '5px 8px', borderRadius: '5px', marginBottom: '3px', fontSize: '11px', fontWeight: 'bold', background: lv === cur ? '#dcfce7' : '#fff8eb', border: '1px solid #d6c3a3' });
      row.textContent = 'Lv.' + lv + ' -> +' + val.toLocaleString() + fp.unit; ui.box.appendChild(row);
    }
  };
  function checkGridCollision(gx, gy, w, h) {
    if (0 > gx || 0 > gy || (gx + w) > 40 || (gy + h) > 40) return true;
    return STATE.castleGridItems.some(function(o) { return gx < (o.gx + o.w) && (gx + w) > o.gx && gy < (o.gy + o.h) && (gy + h) > o.gy; });
  }
  function addOrUpdateBuildingOnGrid(key, label) {
    var ex = STATE.castleGridItems.find(function(it) { return it.key === key && !it.isDec; });
    if (ex) { ex.label = (key === 'keep' ? 'Keep Lv.' : label + ' Lv.') + STATE.buildings[key]; return; }
    var fp = BUILDING_FOOTPRINTS[key] || { w: 5, h: 5, label: label, roof: '#28527a' };
    for (var gy = 9; (40 - fp.h) >= gy; gy += 2) {
      for (var gx = 2; (40 - fp.w) >= gx; gx += 2) {
        if (!checkGridCollision(gx, gy, fp.w, fp.h)) { STATE.castleGridItems.push({ id: 'b_' + Date.now(), key: key, label: fp.label + ' Lv.' + STATE.buildings[key], gx: gx, gy: gy, w: fp.w, h: fp.h, roof: fp.roof, isDec: false }); return; }
      }
    }
  }
  function placeDecorationOnGrid(dec) {
    var parts = dec.size.split('x'), w = Number(parts.shift()) || 5, h = Number(parts.pop()) || 10;
    for (var gy = 9; (40 - h) >= gy; gy += 2) {
      for (var gx = 2; (40 - w) >= gx; gx += 2) {
        if (!checkGridCollision(gx, gy, w, h)) { STATE.castleGridItems.push({ id: 'd_' + Date.now(), key: dec.id, label: dec.size + ' +' + dec.po + 'PO', gx: gx, gy: gy, w: w, h: h, roof: '#7c3aed', isDec: true, poBonus: dec.po }); return; }
      }
    }
  }
  function finishActiveConstruction() {
    var ac = STATE.activeConstruction; if (!ac) return;
    if (ac.isDec) { placeDecorationOnGrid(ac.decData); STATE.activeConstruction = null; showToast('Built ' + ac.name + '!'); return; }
    STATE.buildings[ac.key] = ac.targetLv; STATE.playerLevel = Math.min(70, STATE.playerLevel + 4);
    var lbl = document.getElementById('hud-lvl-badge'); if (lbl) lbl.textContent = STATE.playerLevel + ' | ' + (STATE.playerLevel >= 70 ? 1 : 0);
    addOrUpdateBuildingOnGrid(ac.key, ac.shortLabel); STATE.activeConstruction = null; showToast(ac.name + ' reached Lv.' + ac.targetLv + '!');
  }
  window.openActiveConstructionModal = function() {
    var ac = STATE.activeConstruction; if (!ac) return window.openBuildAndYardModal('civil');
    var remSec = Math.max(0, Math.ceil((ac.endAt - Date.now()) / 1000)); if (0 >= remSec) return finishActiveConstruction();
    var ui = makeModalBox('construct-skip-modal', ac.name + ' (' + remSec + 's)', 430);
    var skipGrid = document.createElement('div'); Object.assign(skipGrid.style, { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5px', marginBottom: '9px' });
    [{ label: '1m', sec: 60 }, { label: '5m', sec: 300 }, { label: '10m', sec: 600 }, { label: '30m', sec: 1800 }, { label: '1h', sec: 3600 }, { label: '5h', sec: 18000 }, { label: '24h', sec: 86400 }].forEach(function(sk) {
      var b = document.createElement('button'); b.textContent = '-' + sk.label; Object.assign(b.style, { background: '#d97706', color: '#fff', border: 'none', padding: '8px 3px', borderRadius: '5px', fontWeight: 'bold' });
      b.onclick = function() { ac.endAt -= sk.sec * 1000; if (Date.now() >= ac.endAt) { ui.modal.remove(); finishActiveConstruction(); } else window.openActiveConstructionModal(); };
      skipGrid.appendChild(b);
    });
    ui.box.appendChild(skipGrid);
    var rubyBtn = document.createElement('button'); rubyBtn.textContent = 'Instant Finish'; Object.assign(rubyBtn.style, { width: '100%', background: '#16a34a', color: '#fff', border: 'none', padding: '10px', borderRadius: '7px', fontWeight: 'bold' });
    rubyBtn.onclick = function() { ui.modal.remove(); finishActiveConstruction(); }; ui.box.appendChild(rubyBtn);
  };
  window.openBuildAndYardModal = function(cat) {
    if (!guardHumanAction(false)) return;
    if (STATE.activeConstruction) return window.openActiveConstructionModal();
    var activeCat = cat || 'civil', ui = makeModalBox('build-modal', 'Build Menu (' + activeCat.toUpperCase() + ')', 435);
    var catTabs = document.createElement('div'); Object.assign(catTabs.style, { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', marginBottom: '8px' });
    [{ id: 'civil', label: 'Civil' }, { id: 'military', label: 'Military' }, { id: 'decorations', label: 'Decorations' }].forEach(function(t) {
      var b = document.createElement('button'); b.textContent = t.label; Object.assign(b.style, { padding: '7px 3px', borderRadius: '6px', border: 'none', fontWeight: 'bold', fontSize: '11px', background: activeCat === t.id ? '#d97706' : '#5c4328', color: '#fff' });
      b.onclick = function() { window.openBuildAndYardModal(t.id); }; catTabs.appendChild(b);
    });
    ui.box.appendChild(catTabs);
    if (activeCat === 'decorations') {
      BUILDABLE_DECORATIONS.forEach(function(dec) {
        var card = document.createElement('div'); Object.assign(card.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', background: '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '8px', padding: '7px 8px', marginBottom: '6px' });
        var pic = document.createElement('div'); Object.assign(pic.style, { width: '48px', height: '48px', background: '#4c1d95', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: '0' }); pic.textContent = dec.icon; pic.onclick = function() { showToast(dec.name + ': +' + dec.po + ' PO'); };
        var mid = document.createElement('div'); Object.assign(mid.style, { flex: '1', fontSize: '11px', fontWeight: 'bold' }); mid.textContent = dec.name + ' [+' + dec.po + ' PO] (' + dec.size + ')';
        var btn = document.createElement('button'); btn.textContent = 'Build'; Object.assign(btn.style, { background: '#16a34a', color: '#fff', border: 'none', padding: '10px 13px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' });
        btn.onclick = function() { STATE.activeConstruction = { isDec: true, decData: dec, name: dec.name, endAt: Date.now() + 120000 }; ui.modal.remove(); STATE.viewMode = 'castle'; };
        card.appendChild(pic); card.appendChild(mid); card.appendChild(btn); ui.box.appendChild(card);
      });
      return;
    }
    Object.keys(BUILDING_FOOTPRINTS).forEach(function(key) {
      var fp = BUILDING_FOOTPRINTS[key]; if (fp.cat !== activeCat) return;
      var cur = STATE.buildings[key] || 0, locked = (fp.reqLv > STATE.playerLevel);
      var card = document.createElement('div'); Object.assign(card.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', background: locked ? '#e5e7eb' : '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '8px', padding: '7px 8px', marginBottom: '6px' });
      var pic = document.createElement('div'); Object.assign(pic.style, { width: '48px', height: '48px', background: fp.roof, borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: '0' }); pic.textContent = fp.icon; pic.onclick = function() { window.openBuildingInfoPopup(key); };
      var mid = document.createElement('div'); Object.assign(mid.style, { flex: '1', fontSize: '11px', fontWeight: 'bold' }); mid.textContent = fp.label + ' [Lv.' + cur + '/' + fp.maxLv + '] (' + fp.w + 'x' + fp.h + ')' + (locked ? ' Lv.' + fp.reqLv : '');
      var btn = document.createElement('button'); btn.textContent = locked ? 'Lock' : 'Build'; btn.disabled = locked || cur >= fp.maxLv; Object.assign(btn.style, { background: locked ? '#6b7280' : '#16a34a', color: '#fff', border: 'none', padding: '10px 13px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' });
      btn.onclick = function() { STATE.activeConstruction = { isDec: false, key: key, name: fp.label, shortLabel: fp.label, targetLv: cur + 1, endAt: Date.now() + 120000 }; ui.modal.remove(); STATE.viewMode = 'castle'; };
      card.appendChild(pic); card.appendChild(mid); card.appendChild(btn); ui.box.appendChild(card);
    });
  };
  window.openWebshopDecorationsModal = function() {
    var ui = makeModalBox('webshop-decs-modal', 'Royal Webshop (14d Sale)', 435);
    [{ id: 'tribute_def_spring', size: '5x10', name: 'Exalted Crimson Spring (0%->10% Def)', po: 4100 }, { id: 'dec_20x20_food', size: '20x20', name: 'Sovereign Harvest Citadel (+25% Food)', po: 12500 }, { id: 'dec_5x10_warlord', size: '5x10', name: 'Crimson Warlord Obelisk (+5% Atk)', po: 5000 }].forEach(function(d) {
      var row = document.createElement('div'); Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '6px', padding: '7px 9px', marginBottom: '5px', fontSize: '11px', fontWeight: 'bold' });
      row.textContent = '[' + d.size + '] ' + d.name + ' (+' + d.po.toLocaleString() + ' PO)';
      var btn = document.createElement('button'); btn.textContent = '10,000 Rubies'; Object.assign(btn.style, { background: '#7c3aed', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '5px', fontWeight: 'bold' });
      btn.onclick = function() { placeDecorationOnGrid(d); ui.modal.remove(); STATE.viewMode = 'castle'; };
      row.appendChild(btn); ui.box.appendChild(row);
    });
  };
  window.openEquipmentHubModal = function(tab) {
    var ui = makeModalBox('equip-modal', "Relicus, Generals' Inn, Generals & Equipment", 435);
    if (tab === 'generals') { STATE.generals.forEach(function(g) { var c = document.createElement('div'); Object.assign(c.style, { background: '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '7px', padding: '8px', marginBottom: '6px', fontSize: '11px', fontWeight: 'bold' }); c.textContent = g.name + ' [Lv.' + g.level + ' | ' + g.stars + ' Stars] - ' + g.perk; ui.box.appendChild(c); }); }
    else { STATE.commanders.concat(STATE.castellans).forEach(function(eq) { var r = document.createElement('div'); Object.assign(r.style, { background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '6px', padding: '7px 9px', marginBottom: '5px', fontSize: '11px', fontWeight: 'bold' }); r.textContent = eq.name + ' - ' + eq.stats; ui.box.appendChild(r); }); }
  };
  window.openCollectorFestivalModal = function() { showToast('15-Day Collector Festival (5 Rotating Themes)'); };
  window.openAdChampionshipModal = function() { showToast('7-Day Ad Championship (Starts Day After Grand Tournament)'); };
  window.openNewRenownCompModal = function() { showToast('Renown Clash (500 Rubies + 500 Ducats)'); };
  window.openKingdomDerbyModal = function() { showToast('Kingdom Derby League (12d Run / 4d Cooldown)'); };
  window.openAllianceMineDigModal = function() { showToast('Royal Mine-Shaft Dig (3 Free + 3 Buy/Day)'); };
  window.openHorseRaceHubModal = function() { showToast('1v1 Dirt-Road Horse & Cart Wager Race'); };
  window.openGrandTournamentModal = function() { showToast('Grand Tournament (7d)'); };
  window.openStormIslandsModal = function() { showToast('Tempest Isles (14d) & Aquamarine Shop'); };
  window.openCompDetail = function(k) { showToast('Launched ' + k.toUpperCase() + ' march!'); };
  window.openAllianceAndFeastModal = function() { window.openAllianceMineDigModal(); };
  window.openCoatOfArmsModal = function() { showToast('Coat of Arms Designer'); };
  window.openHeirloomVaultModal = function() { showToast('Heirloom Vault'); };
  window.openMessagesInboxModal = function() { showToast('Kingdom Inbox'); };
  window.goToRealmMap = function(realmKey, btnEl) { STATE.currentRealm = realmKey; STATE.viewMode = 'map'; document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); }); if (btnEl) btnEl.classList.add('active'); };
  window.setViewMode = function(mode) { STATE.viewMode = mode; };
  window.cycleTimeOfDay = function() { STATE.timeOfDay = STATE.timeOfDay === 'day' ? 'dusk' : (STATE.timeOfDay === 'dusk' ? 'night' : 'day'); showToast('Lighting: ' + STATE.timeOfDay.toUpperCase()); };
  var REALM_STYLES = { green: { base: '#3d6b28', water: '#1d4ed8' }, ice: { base: '#cbd5e1', water: '#0284c7' }, sands: { base: '#d9a74a', water: '#0ea5e9' }, fire: { base: '#27272a', water: '#ea580c' }, storm: { base: '#0c4a6e', water: '#0369a1' } };
  window.addEventListener('DOMContentLoaded', function() {
    var canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d');
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize); resize();
    canvas.addEventListener('click', function(e) {
      var cx = canvas.width / 2, cy = canvas.height / 2 + 25, gridPx = 240, ox = cx - 120, oy = cy - 75;
      if (STATE.viewMode === 'map') { STATE.viewMode = 'castle'; return; }
      if (e.clientY >= cy - 135 && cy - 85 >= e.clientY) { if (cx - 48 > e.clientX) toggleDock('comps-dock'); else if (e.clientX > cx + 48) window.openWebshopDecorationsModal(); else window.cycleTimeOfDay(); return; }
      if (e.clientX >= ox && (ox + gridPx) >= e.clientX && e.clientY >= oy && (oy + gridPx) >= e.clientY) { if (STATE.activeConstruction) window.openActiveConstructionModal(); else window.openBuildAndYardModal('civil'); }
    });
    function loop() {
      var style = REALM_STYLES[STATE.currentRealm] || REALM_STYLES.green, isNight = (STATE.timeOfDay === 'night'), isDusk = (STATE.timeOfDay === 'dusk');
      ctx.fillStyle = style.base; ctx.fillRect(0, 0, canvas.width, canvas.height);
      var cx = canvas.width / 2, cy = canvas.height / 2 + 25, gridPx = 240, ox = cx - 120, oy = cy - 75;
      if (STATE.viewMode === 'castle') {
        ctx.fillStyle = '#7c3aed'; ctx.fillRect(cx - 150, cy - 125, 96, 32);
        ctx.fillStyle = isNight ? '#1e3a8a' : (isDusk ? '#c2410c' : '#0284c7'); ctx.fillRect(cx - 46, cy - 125, 92, 32);
        ctx.fillStyle = '#b45309'; ctx.fillRect(cx + 54, cy - 125, 96, 32);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Comp Pavilion', cx - 102, cy - 105); ctx.fillText(isNight ? 'Night' : (isDusk ? 'Dusk' : 'Day'), cx, cy - 105); ctx.fillText('Webshop', cx + 102, cy - 105);
        ctx.fillStyle = style.water; ctx.fillRect(ox - 16, oy - 16, gridPx + 32, gridPx + 32);
        ctx.fillStyle = '#78350f'; ctx.fillRect(cx - 16, oy + gridPx + 2, 32, 16);
        var isWood = (2 >= STATE.buildings.keep);
        ctx.fillStyle = isWood ? '#715335' : '#64748b'; ctx.fillRect(ox, oy, gridPx, gridPx);
        ctx.strokeStyle = isWood ? '#9e6b3b' : '#cbd5e1'; ctx.lineWidth = isWood ? 8 : 11; ctx.strokeRect(ox - 4, oy - 4, gridPx + 8, gridPx + 8);
        STATE.castleGridItems.forEach(function(it) {
          var rx = ox + it.gx * 6, ry = oy + it.gy * 6, rw = it.w * 6, rh = it.h * 6;
          ctx.fillStyle = it.isDec ? '#4c1d95' : (isWood ? '#855830' : '#78716c'); ctx.fillRect(rx, ry, rw, rh);
          ctx.fillStyle = it.roof || '#28527a'; ctx.fillRect(rx + 2, ry + 2, rw - 4, rh - 5);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 8px sans-serif'; ctx.fillText(it.label, rx + rw / 2, ry + rh / 2 + 3);
        });
        if (STATE.activeConstruction) {
          var remSec = Math.max(0, Math.ceil((STATE.activeConstruction.endAt - Date.now()) / 1000));
          if (0 >= remSec) finishActiveConstruction();
          else { ctx.fillStyle = 'rgba(15,23,42,0.92)'; ctx.fillRect(cx - 105, cy + 148, 210, 34); ctx.fillStyle = '#fde68a'; ctx.font = 'bold 10px sans-serif'; ctx.fillText(STATE.activeConstruction.name + ' (' + remSec + 's) - Tap Castle', cx, cy + 168); }
        }
      } else {
        ctx.fillStyle = style.water; ctx.fillRect(cx - 34, cy - 34, 68, 60); ctx.fillStyle = '#855830'; ctx.fillRect(cx - 24, cy - 24, 48, 40); ctx.fillStyle = '#28527a'; ctx.fillRect(cx - 18, cy - 18, 36, 26);
        ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Sir G of Maltby (Lv.' + STATE.buildings.keep + ') - Tap to Enter', cx, cy + 40);
      }
      if (isDusk) { ctx.fillStyle = 'rgba(194,65,12,0.22)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      else if (isNight) { ctx.fillStyle = 'rgba(10,18,42,0.48)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  });
})();

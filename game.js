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
    if (it.atk !== undefined) {
      card.textContent = it.desc + ' | ⚔️ Attack: ' + it.atk + ' | 🛡️ Melee Def: ' + it.defM + ' | 🏹 Ranged Def: ' + it.defR + ' | 🌾 Upkeep: ' + it.upkeep + ' | Owned: ' + it.owned.toLocaleString();
    } else {
      card.textContent = it.desc + ' | ⚡ Effect: ' + it.powerText + ' | Cost per 1: ' + it.costText + ' | Owned: ' + it.owned.toLocaleString();
    }
    ui.box.appendChild(card);
  };

  window.openArmyAndHospitalModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'troops';
    var isTroop = (activeTab === 'troops');
    var slots = isTroop ? STATE.recruitSlots : STATE.toolSlots;
    var now = Date.now();

    slots.forEach(function(sl) {
      if (sl.item && now >= sl.endAt) {
        sl.item.owned += sl.qty;
        sl.item = null;
        sl.qty = 0;
        sl.endAt = 0;
      }
    });

    var titleMap = { troops: 'Recruit — Soldiers (6 Slots)', siege: 'Produce — Siege Tools (6 Slots)', defense: 'Produce — Defense Tools (6 Slots)' };
    var ui = makeModalBox('recruit-modal', titleMap[activeTab] || 'Recruit', 435);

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
      Object.assign(box.style, { height: '58px', borderRadius: '6px', border: idx === 0 ? '2px solid #0284c7' : '1.5px solid #8c6239', background: unlocked ? '#d6be96' : '#b89f78', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold', textAlign: 'center', padding: '2px', cursor: 'pointer' });
      if (!unlocked) {
        box.textContent = '⏳ 200💎 7d';
        box.onclick = function() {
          sl.rentedUntil = Date.now() + (7 * 86400 * 1000);
          showToast('Unlocked Slot ' + (idx + 1) + ' for 7 Days (200 Rubies)!');
          window.openArmyAndHospitalModal(activeTab);
        };
      } else if (sl.item) {
        var rem = Math.max(0, Math.ceil((sl.endAt - now) / 1000));
        box.style.background = '#fef3c7';
        box.textContent = sl.item.icon + ' x' + sl.qty + ' (' + rem + 's)';
        box.onclick = function() {
          sl.item.owned += sl.qty;
          sl.item = null;
          sl.qty = 0;
          sl.endAt = 0;
          showToast('Instant-finished batch!');
          window.openArmyAndHospitalModal(activeTab);
        };
      } else {
        box.textContent = (2 > idx) ? 'FREE' : '7.0d';
      }
      slotRow.appendChild(box);
    });
    ui.box.appendChild(slotRow);

    var list = RECRUIT_CATALOG[activeTab] || [];
    list.forEach(function(it) {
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
      Object.assign(pic.style, { position: 'relative', width: '54px', height: '54px', background: '#ead7b7', border: '1.5px solid #9c763e', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', flexShrink: '0', cursor: 'pointer' });
      pic.textContent = it.icon;
      var ownTag = document.createElement('span');
      ownTag.textContent = it.owned;
      Object.assign(ownTag.style, { position: 'absolute', bottom: '1px', right: '3px', fontSize: '9.5px', fontWeight: 'bold', color: '#2b1d0e' });
      var iTag = document.createElement('span');
      iTag.textContent = 'ⓘ';
      Object.assign(iTag.style, { position: 'absolute', top: '-4px', right: '-4px', background: '#1e3a8a', color: '#fff', borderRadius: '50%', width: '16px', height: '16px', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' });
      pic.appendChild(ownTag);
      pic.appendChild(iTag);
      pic.onclick = function() { window.openRecruitItemInfoPopup(it); };

      var ctrlWrap = document.createElement('div');
      Object.assign(ctrlWrap.style, { display: 'flex', alignItems: 'center', gap: '4px' });

      var qtyDisplay = document.createElement('div');
      Object.assign(qtyDisplay.style, { minWidth: '42px', textAlign: 'center', background: '#fff', border: '1.5px solid #9c763e', borderRadius: '5px', padding: '6px 4px', fontWeight: 'bold', fontSize: '13px' });
      qtyDisplay.textContent = STATE.selectedQtys[it.id];

      var subLine = document.createElement('div');
      Object.assign(subLine.style, { display: 'flex', justifyContent: 'space-between', marginTop: '5px', paddingTop: '4px', borderTop: '1px dashed #d6c3a3', fontSize: '10.5px', fontWeight: 'bold' });

      function updateItemSummary() {
        var q = STATE.selectedQtys[it.id];
        qtyDisplay.textContent = q;
        subLine.textContent = 'Cost: ' + it.costText + ' (x' + q + ')  |  ⏳ ' + formatHms(q * it.secEach);
      }

      function bindHoldStepper(btnEl, delta) {
        var holdInt = null;
        var holdTo = null;
        function step() {
          var next = Math.max(1, Math.min(80, STATE.selectedQtys[it.id] + delta));
          STATE.selectedQtys[it.id] = next;
          updateItemSummary();
        }
        btnEl.onpointerdown = function(ev) {
          ev.preventDefault();
          step();
          holdTo = setTimeout(function() { holdInt = setInterval(step, 55); }, 320);
        };
        function stopHold() {
          if (holdTo) { clearTimeout(holdTo); holdTo = null; }
          if (holdInt) { clearInterval(holdInt); holdInt = null; }
        }
        btnEl.onpointerup = stopHold;
        btnEl.onpointerleave = stopHold;
        btnEl.onpointercancel = stopHold;
      }

      var minusBtn = document.createElement('button');
      minusBtn.textContent = '−';
      Object.assign(minusBtn.style, { width: '34px', height: '34px', background: '#d6c3a3', border: '1.5px solid #8c6239', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold' });
      bindHoldStepper(minusBtn, -1);

      var plusBtn = document.createElement('button');
      plusBtn.textContent = '+';
      Object.assign(plusBtn.style, { width: '34px', height: '34px', background: '#d6c3a3', border: '1.5px solid #8c6239', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold' });
      bindHoldStepper(plusBtn, 1);

      ctrlWrap.appendChild(minusBtn);
      ctrlWrap.appendChild(qtyDisplay);
      ctrlWrap.appendChild(plusBtn);

      var goBtn = document.createElement('button');
      goBtn.textContent = it.isRuby ? '🛒' : '🔨';
      Object.assign(goBtn.style, { width: '56px', height: '42px', background: '#16a34a', color: '#fff', border: '2px solid #14532d', borderRadius: '7px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' });
      goBtn.onclick = function() {
        var q = STATE.selectedQtys[it.id];
        if (it.isRuby) {
          it.owned += q;
          showToast('Purchased ' + q + 'x ' + it.name + '!');
          window.openArmyAndHospitalModal(activeTab);
          return;
        }
        var openSlot = slots.find(function(s) { return s.rentedUntil > Date.now() && !s.item; });
        if (!openSlot) return showToast('All unlocked slots are busy! Rent another box (200 💎) or tap a busy slot to finish.');
        openSlot.item = it;
        openSlot.qty = q;
        openSlot.endAt = Date.now() + (q * it.secEach * 1000);
        showToast('Queued ' + q + 'x ' + it.name + '!');
        window.openArmyAndHospitalModal(activeTab);
      };

      midRow.appendChild(pic);
      midRow.appendChild(ctrlWrap);
      midRow.appendChild(goBtn);
      card.appendChild(midRow);
      updateItemSummary();
      card.appendChild(subLine);
      ui.box.appendChild(card);
    });
  };
  window.openEconomyOverviewModal = function(tab) {
    if (!guardHumanAction(false)) return;
    var activeTab = tab || 'resources';
    var eco = computeCastleEconomy();
    var ui = makeModalBox('economy-modal', 'Did you know...?', 435);

    var tabs = document.createElement('div');
    Object.assign(tabs.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginBottom: '10px' });
    var bRes = document.createElement('button');
    bRes.textContent = 'Resources';
    Object.assign(bRes.style, { padding: '8px', borderRadius: '6px', border: '1.5px solid #8c6239', fontWeight: 'bold', background: activeTab === 'resources' ? '#fffbeb' : '#d6c3a3', color: '#2b1d0e' });
    bRes.onclick = function() { window.openEconomyOverviewModal('resources'); };

    var bPo = document.createElement('button');
    bPo.textContent = 'Public order';
    Object.assign(bPo.style, { padding: '8px', borderRadius: '6px', border: '1.5px solid #8c6239', fontWeight: 'bold', background: activeTab === 'po' ? '#fffbeb' : '#d6c3a3', color: '#2b1d0e' });
    bPo.onclick = function() { window.openEconomyOverviewModal('po'); };
    tabs.appendChild(bRes);
    tabs.appendChild(bPo);
    ui.box.appendChild(tabs);

    if (activeTab === 'po') {
      var poCard = document.createElement('div');
      Object.assign(poCard.style, { background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '8px', padding: '10px', marginBottom: '8px', fontSize: '12px', lineHeight: '1.6' });
      poCard.textContent = 'Decorative items: +' + eco.decPo.toLocaleString() + ' | Protection: +' + eco.protectionPo.toLocaleString() + ' | Population: -' + eco.popPenalty + ' | Result: ' + eco.totalPo.toLocaleString() + ' PO  ➔  ⚙️ Productivity: ' + eco.productivityPct + '%';
      ui.box.appendChild(poCard);

      var explain = document.createElement('div');
      Object.assign(explain.style, { background: '#fef3c7', border: '1px solid #d97706', borderRadius: '8px', padding: '9px', fontSize: '11.5px', lineHeight: '1.5', fontWeight: 'bold' });
      explain.textContent = 'Public order in the castle determines how quickly soldiers can be recruited and resources produced. Every Dwelling lowers Public Order (-PO); build Decorative Items (+⛲) in the Build Menu or Royal Webshop to push Productivity past 1,000%!';
      ui.box.appendChild(explain);
    } else {
      var warn = document.createElement('div');
      var starving = (0 > eco.foodNetHr);
      Object.assign(warn.style, { background: starving ? '#fee2e2' : '#dcfce7', border: '1.5px solid ' + (starving ? '#dc2626' : '#16a34a'), color: starving ? '#991b1b' : '#166534', borderRadius: '7px', padding: '8px', marginBottom: '8px', fontSize: '11.5px', fontWeight: 'bold' });
      warn.textContent = starving ? ('⚠️ WARNING: Food running out in ' + eco.hoursUntilStarve + ' hours (' + eco.foodNetHr + '/hr)! Upgrade Farmhouses or add Decorations!') : ('✅ You are producing enough food for your soldiers (+' + eco.foodNetHr + ' Food/hr net).');
      ui.box.appendChild(warn);

      [
        { icon: '🪵', name: 'Wood (100% workload for 3 buildings)', cap: eco.baseCap.toLocaleString(), prod: '+' + eco.woodHr.toLocaleString() + ' / hr', bonus: 'Productivity ' + eco.productivityPct + '% + 25% Overseer' },
        { icon: '🪨', name: 'Stone (100% workload for 3 buildings)', cap: eco.baseCap.toLocaleString(), prod: '+' + eco.stoneHr.toLocaleString() + ' / hr', bonus: 'Productivity ' + eco.productivityPct + '% + 25% Overseer' },
        { icon: '🌾', name: 'Food (100% workload for 3 buildings)', cap: eco.baseCap.toLocaleString(), prod: '+' + eco.foodProdHr.toLocaleString() + ' / hr', bonus: 'Consumption -' + STATE.troopFoodDrainPerHr + '/hr | Net ' + eco.foodNetHr + '/hr' },
        { icon: '🍺', name: 'Mead (Brewery)', cap: eco.baseCap.toLocaleString(), prod: '+3,559,764 / hr', bonus: 'Net +74,689.2 / hr' },
        { icon: '🍯', name: 'Honey (Apiary)', cap: eco.baseCap.toLocaleString(), prod: '+20,626.2 / hr', bonus: '+25% Overseer Bonus' },
        { icon: '🥩', name: 'Beef (Pasture)', cap: eco.baseCap.toLocaleString(), prod: '+12,456.9 / hr', bonus: '0 Beef Consumption' }
      ].forEach(function(r) {
        var card = document.createElement('div');
        Object.assign(card.style, { background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '7px', padding: '7px 9px', marginBottom: '5px', fontSize: '11px', lineHeight: '1.45' });
        card.textContent = r.icon + ' ' + r.name + ' | Storage: ' + r.cap + ' | Production: ' + r.prod + ' | ' + r.bonus;
        ui.box.appendChild(card);
      });
    }
  };

  window.openBuildingInfoPopup = function(key) {
    var fp = BUILDING_FOOTPRINTS[key];
    if (!fp) return;
    var cur = STATE.buildings[key] || 0;
    var ui = makeModalBox('bldg-info-modal', fp.icon + ' ' + fp.label + ' — Building Info', 420);
    var headerBox = document.createElement('div');
    Object.assign(headerBox.style, { display: 'flex', gap: '10px', alignItems: 'center', background: '#fff8eb', border: '1.5px solid #c29b61', borderRadius: '8px', padding: '9px', marginBottom: '8px' });
    var art = document.createElement('div');
    art.textContent = fp.icon;
    Object.assign(art.style, { fontSize: '34px', background: fp.roof, borderRadius: '8px', padding: '8px 11px', border: '2px solid #fde68a' });
    var infoTxt = document.createElement('div');
    infoTxt.style.fontSize = '11.5px';
    infoTxt.style.fontWeight = 'bold';
    infoTxt.textContent = fp.desc + ' (Size: ' + fp.w + 'x' + fp.h + ' | Current: Lv.' + cur + ' / Max Lv.' + fp.maxLv + ')';
    headerBox.appendChild(art);
    headerBox.appendChild(infoTxt);
    ui.box.appendChild(headerBox);

    for (var lv = 1; fp.maxLv >= lv; lv++) {
      var val = fp.baseStat + ((lv - 1) * fp.perLv);
      var row = document.createElement('div');
      Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', padding: '5px 8px', borderRadius: '5px', marginBottom: '3px', fontSize: '11px', fontWeight: 'bold', background: lv === cur ? '#dcfce7' : '#fff8eb', border: '1px solid #d6c3a3' });
      row.textContent = 'Level ' + lv + (lv === cur ? ' (Current)' : '') + '  ➔  +' + val.toLocaleString() + fp.unit;
      ui.box.appendChild(row);
    }
  };

  var GRID_CONFIG = { cols: 40, rows: 40, tilePx: 6, holdTimer: null, holdStartAt: 0, holdingItem: null, draggingItem: null, origGx: 0, origGy: 0, origW: 0, origH: 0 };

  function checkGridCollision(ignoreId, gx, gy, w, h) {
    if (0 > gx || 0 > gy || (gx + w) > GRID_CONFIG.cols || (gy + h) > GRID_CONFIG.rows) return true;
    return STATE.castleGridItems.some(function(other) {
      if (other.id === ignoreId) return false;
      return gx < (other.gx + other.w) && (gx + w) > other.gx && gy < (other.gy + other.h) && (gy + h) > other.gy;
    });
  }

  function addOrUpdateBuildingOnGrid(key, label) {
    var existing = STATE.castleGridItems.find(function(it) { return it.key === key && !it.isDec; });
    if (existing) { existing.label = (key === 'keep' ? 'Keep Lv.' : label + ' Lv.') + STATE.buildings[key]; return; }
    var fp = BUILDING_FOOTPRINTS[key] || { w: 5, h: 5, label: label, roof: '#28527a' };
    for (var gy = 9; (GRID_CONFIG.rows - fp.h) >= gy; gy += 2) {
      for (var gx = 2; (GRID_CONFIG.cols - fp.w) >= gx; gx += 2) {
        if (!checkGridCollision(null, gx, gy, fp.w, fp.h)) {
          STATE.castleGridItems.push({ id: 'item_' + key + '_' + Date.now(), key: key, label: fp.label + ' Lv.' + STATE.buildings[key], gx: gx, gy: gy, w: fp.w, h: fp.h, roof: fp.roof, isDec: false });
          return;
        }
      }
    }
  }

  function placeDecorationOnGrid(dec) {
    var parts = dec.size.split('x');
    var w = Number(parts.shift()) || 5;
    var h = Number(parts.pop()) || 10;
    for (var gy = 9; (GRID_CONFIG.rows - h) >= gy; gy += 2) {
      for (var gx = 2; (GRID_CONFIG.cols - w) >= gx; gx += 2) {
        if (!checkGridCollision(null, gx, gy, w, h)) {
          STATE.castleGridItems.push({ id: 'dec_' + Date.now(), key: dec.id, label: dec.id === 'tribute_def_spring' ? 'Spring ' + STATE.tributeMonument.level + '%' : dec.size + ' +' + dec.po + 'PO', gx: gx, gy: gy, w: w, h: h, roof: '#7c3aed', isDec: true, poBonus: dec.po });
          return;
        }
      }
    }
  }

  function showRelocateActionBar(item) {
    var bar = document.getElementById('relocate-action-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'relocate-action-bar';
      Object.assign(bar.style, { position: 'fixed', bottom: '56px', left: '50%', transform: 'translateX(-50%)', zIndex: '8800', display: 'flex', gap: '8px', background: 'rgba(20, 15, 10, 0.92)', border: '2px solid #fbbf24', borderRadius: '10px', padding: '7px 12px' });
      document.body.appendChild(bar);
    }
    bar.innerHTML = '';
    var cancelBtn = document.createElement('button');
    cancelBtn.textContent = '✖ Cancel';
    Object.assign(cancelBtn.style, { background: '#991b1b', color: '#fff', border: 'none', padding: '7px 11px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    cancelBtn.onclick = function() { item.gx = GRID_CONFIG.origGx; item.gy = GRID_CONFIG.origGy; item.w = GRID_CONFIG.origW; item.h = GRID_CONFIG.origH; GRID_CONFIG.draggingItem = null; bar.remove(); };

    var rotBtn = document.createElement('button');
    rotBtn.textContent = '↻ Rotate (' + item.w + 'x' + item.h + ')';
    Object.assign(rotBtn.style, { background: '#2563eb', color: '#fff', border: 'none', padding: '7px 11px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    rotBtn.onclick = function() { var tmp = item.w; item.w = item.h; item.h = tmp; rotBtn.textContent = '↻ Rotate (' + item.w + 'x' + item.h + ')'; };

    var placeBtn = document.createElement('button');
    placeBtn.textContent = '✔ Place';

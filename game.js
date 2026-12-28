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
    keep:            { cat: 'civil',    icon: '🏰', w: 6, h: 6,  label: 'Keep (Courtyard)', reqlv: 1,  maxlv: 10, roof: '#7c2d12', baseStat: 500, perLv: 250, unit: ' Storage' },
    woodcutter:      { cat: 'civil',    icon: '🪓', w: 5, h: 5,  label: 'Woodcutter',       reqlv: 1,  maxlv: 15, roof: '#78350f', baseStat: 120, perLv: 80,  unit: ' Wood/hr' },
    stoneQuarry:     { cat: 'civil',    icon: '⛏️', w: 5, h: 5,  label: 'Stone Quarry',     reqlv: 1,  maxlv: 15, roof: '#475569', baseStat: 120, perLv: 80,  unit: ' Stone/hr' },
    farmhouse:       { cat: 'civil',    icon: '🌾', w: 5, h: 5,  label: 'Farmhouse',        reqlv: 1,  maxlv: 15, roof: '#b45309', baseStat: 180, perLv: 110, unit: ' Food/hr' },
    dwelling:        { cat: 'civil',    icon: '🏠', w: 5, h: 5,  label: 'Dwelling',         reqlv: 1,  maxlv: 15, roof: '#92400e', baseStat: 15,  perLv: 10,  unit: ' Citizens' },
    storehouse:      { cat: 'civil',    icon: '📦', w: 5, h: 5,  label: 'Storehouse',       reqlv: 2,  maxlv: 15, roof: '#9a3412', baseStat: 2000,perLv: 1500,unit: ' Capacity' },
    guardhouse:      { cat: 'military', icon: '🛡️', w: 6, h: 6,  label: 'Guardhouse',       reqlv: 1,  maxlv: 10, roof: '#334155', baseStat: 5,   perLv: 5,   unit: ' Guards' },
    barracks:        { cat: 'military', icon: '⚔️', w: 6, h: 6,  label: 'Barracks',         reqlv: 1,  maxlv: 15, roof: '#7f1d1d', baseStat: 10,  perLv: 5,   unit: '% Recruit Spd' },
    stables:         { cat: 'military', icon: '🐎', w: 6, h: 8,  label: 'Stables',          reqlv: 6,  maxlv: 10, roof: '#78350f', baseStat: 15,  perLv: 10,  unit: '% Travel Spd' },
    hospital:        { cat: 'military', icon: '🏥', w: 5, h: 10, label: 'Hospital',         reqlv: 8,  maxlv: 10, roof: '#cbd5e1', baseStat: 20,  perLv: 15,  unit: ' Beds' },
    siegeWorkshop:   { cat: 'military', icon: '🛠️', w: 6, h: 10, label: 'Siege Workshop',   reqlv: 10, maxlv: 10, roof: '#475569', baseStat: 10,  perLv: 5,   unit: '% Tool Spd' },
    defenseWorkshop: { cat: 'military', icon: '🧱', w: 6, h: 10, label: 'Defense Workshop', reqlv: 12, maxlv: 10, roof: '#334155', baseStat: 10,  perLv: 5,   unit: '% Def Spd' },
    watchtower:      { cat: 'military', icon: '🗼', w: 5, h: 5,  label: 'Watchtower',       reqlv: 5,  maxlv: 10, roof: '#1e3a8a', baseStat: 15,  perLv: 10,  unit: '% Early Warn' }
  };

  var BUILDABLE_DECORATIONS = [
    { id: 'dec_park',     icon: '🌳', name: 'Castle Park',     size: '5x10', po: 130, cost: '2,400 Wood / 1,800 Stone' },
    { id: 'dec_festival', icon: '🎪', name: 'Festival Square', size: '5x10', po: 190, cost: '4,200 Wood / 3,600 Stone' },
    { id: 'dec_joust',    icon: '🏇', name: 'Jousting List',   size: '5x10', po: 245, cost: '6,800 Wood / 5,900 Stone' },
    { id: 'dec_fountain', icon: '⛲', name: 'Royal Fountain',  size: '5x5',  po: 115, cost: '1,900 Wood / 2,100 Stone' }
  ];

  var RECRUIT_CATALOG = {
    troops: [
      { id: 'tr_halberd',  icon: '🪓', name: 'Veteran Halberdier', owned: 4200,  atk: 135, defM: 148, defR: 52,  upkeep: 4, secEach: 2, costText: '140 Coin' },
      { id: 'tr_longbow',  icon: '🏹', name: 'Veteran Longbowman', owned: 4200,  atk: 126, defM: 58,  defR: 152, upkeep: 4, secEach: 2, costText: '140 Coin' },
      { id: 'tr_valkyrie', icon: '🪽', name: 'Valkyrie Ranger',    owned: 12400, atk: 215, defM: 72,  defR: 68,  upkeep: 6, secEach: 3, costText: '420 Coin' },
      { id: 'tr_beef_van', icon: '🛡️', name: 'Beef Vanguard',      owned: 15000, atk: 245, defM: 88,  defR: 84,  upkeep: 8, secEach: 3, costText: '550 Coin' }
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

  var STATE = {
    playerName: 'Sir G of Maltby',
    allianceName: 'The Twisted Ark',
    playerLevel: 70,
    currentRealm: 'verdant',
    viewMode: 'castle',
    timeOfDay: 'day',
    wallExpansion: 16,
    moatLevel: 1,
    selectedItem: null,
    movingItem: null,
    buildings: { keep: 1, wall: 1, gate: 1 },
    activeConstruction: null,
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
    castleGridItems: [
      { id: 'item_keep', key: 'keep', label: 'Keep Lv.1', gx: 17, gy: 2, w: 6, h: 6, roof: '#7c2d12', isDec: false }
    ],
    generals: [
      { name: 'Crimson Veil Valeria', level: 90, stars: 5, perk: '+65% Ranged & Melee Assault + Dragon Fury' },
      { name: 'Storm-Lord Toril',     level: 85, stars: 5, perk: '+60% Flank Assault & +2,500 Final Assault' },
      { name: 'Shadow-Blade Tizi',    level: 80, stars: 5, perk: '+55% Melee Assault & +45% Courtyard Damage' },
      { name: 'Sun-Warden Horatio',   level: 85, stars: 5, perk: '+60% Wall & Gate Damage + Courtyard Fury' }
    ],
  function getCastleBounds() {
    var exp = Math.max(0, Math.min(19, STATE.wallExpansion || 0));
    if (exp <= 16) {
      var size = 24 + exp;
      return { w: size, h: size, exp: exp };
    }
    return { w: 40, h: 40 + (exp - 16) * 3 + (exp === 19 ? 1 : 0), exp: exp };
  }

  function checkGridCollision(gx, gy, w, h, ignoreItem) {
    var b = getCastleBounds();
    if (gx < 0 || gy < 0 || (gx + w) > b.w || (gy + h) > b.h) return true;
    return STATE.castleGridItems.some(function(it) {
      if (ignoreItem && it === ignoreItem) return false;
      return gx < (it.gx + it.w) && (gx + w) > it.gx && gy < (it.gy + it.h) && (gy + h) > it.gy;
    });
  }

  function addOrUpdateBuildingOnGrid(key, label) {
    var ex = STATE.castleGridItems.find(function(it) { return it.key === key && !it.isDec; });
    if (ex) { ex.label = label + ' Lv.' + STATE.buildings[key]; return; }
    var fp = BUILDING_FOOTPRINTS[key] || { w: 5, h: 5, label: label, roof: '#78350f' };
    var b = getCastleBounds();
    for (var gy = 9; gy <= (b.h - fp.h); gy += 2) {
      for (var gx = 2; gx <= (b.w - fp.w); gx += 2) {
        if (!checkGridCollision(gx, gy, fp.w, fp.h)) {
          STATE.castleGridItems.push({ id: 'b_' + Date.now(), key: key, label: label + ' Lv.' + STATE.buildings[key], gx: gx, gy: gy, w: fp.w, h: fp.h, roof: fp.roof, isDec: false });
          return;
        }
      }
    }
  }

  function placeDecorationOnGrid(dec) {
    var parts = dec.size.split('x'), w = Number(parts.shift()) || 5, h = Number(parts.pop()) || 10;
    var b = getCastleBounds();
    for (var gy = 9; gy <= (b.h - h); gy += 2) {
      for (var gx = 2; gx <= (b.w - w); gx += 2) {
        if (!checkGridCollision(gx, gy, w, h)) {
          STATE.castleGridItems.push({ id: 'd_' + Date.now(), key: dec.id, label: dec.name, gx: gx, gy: gy, w: w, h: h, roof: '#78350f', isDec: true, poBonus: dec.po });
          return;
        }
      }
    }
  }

  function finishActiveConstruction() {
    var ac = STATE.activeConstruction; if (!ac) return;
    if (ac.isDec) { placeDecorationOnGrid(ac.decData); STATE.activeConstruction = null; showToast('Built ' + ac.name + '!'); return; }
    STATE.buildings[ac.key] = ac.targetLv; STATE.playerLevel = Math.max(70, STATE.playerLevel + 4);
    var lbl = document.getElementById('hud-lvl-badge'); if (lbl) lbl.textContent = STATE.playerLevel;
    addOrUpdateBuildingOnGrid(ac.key, ac.shortLabel); STATE.activeConstruction = null; showToast(ac.name + ' reached Lv.' + ac.targetLv + '!');
  }
  window.openActiveConstructionModal = function() {
    var ac = STATE.activeConstruction; if (!ac) return window.openBuildAndYardModal('civil');
    var remSec = Math.max(0, Math.ceil((ac.endAt - Date.now()) / 1000)); if (0 >= remSec) return finishActiveConstruction();
    var ui = makeModalBox('construct-skip-modal', ac.name + ' (' + remSec + 's)', 430);
    var skipGrid = document.createElement('div'); Object.assign(skipGrid.style, { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '8px' });
    [{ label: '1m', sec: 60 }, { label: '5m', sec: 300 }, { label: '10m', sec: 600 }, { label: '30m', sec: 1800 }].forEach(function(sk) {
      var b = document.createElement('button'); b.textContent = '-' + sk.label; Object.assign(b.style, { background: '#fef3c7', border: '1px solid #d97706', borderRadius: '6px', padding: '7px', fontWeight: 'bold', cursor: 'pointer' });
      b.onclick = function() { ac.endAt -= sk.sec * 1000; if (Date.now() >= ac.endAt) { ui.modal.remove(); finishActiveConstruction(); } else window.openActiveConstructionModal(); };
      skipGrid.appendChild(b);
    });
    ui.box.appendChild(skipGrid);
    var rubyBtn = document.createElement('button'); rubyBtn.textContent = 'Instant Finish'; Object.assign(rubyBtn.style, { width: '100%', background: '#e11d48', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px', fontWeight: 'bold', cursor: 'pointer' });
    rubyBtn.onclick = function() { ui.modal.remove(); finishActiveConstruction(); }; ui.box.appendChild(rubyBtn);
  };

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
        var card = document.createElement('div'); Object.assign(card.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '7px', marginBottom: '6px' });
        var pic = document.createElement('div'); Object.assign(pic.style, { width: '44px', height: '44px', background: '#fde68a', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }); pic.textContent = dec.icon;
        var mid = document.createElement('div'); Object.assign(mid.style, { flex: '1', fontSize: '11px', fontWeight: 'bold', padding: '0 8px' }); mid.textContent = dec.name + ' (' + dec.size + ' | +' + dec.po + ' PO)';
        var btn = document.createElement('button'); btn.textContent = 'Build'; Object.assign(btn.style, { background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', padding: '7px 12px', fontWeight: 'bold', cursor: 'pointer' });
        btn.onclick = function() { STATE.activeConstruction = { isDec: true, decData: dec, name: dec.name, endAt: Date.now() + 15000 }; ui.modal.remove(); showToast('Building ' + dec.name + '...'); };
        card.appendChild(pic); card.appendChild(mid); card.appendChild(btn); ui.box.appendChild(card);
      });
      return;
    }
    Object.keys(BUILDING_FOOTPRINTS).forEach(function(key) {
      var fp = BUILDING_FOOTPRINTS[key]; if (fp.cat !== activeCat) return;
      var cur = STATE.buildings[key] || 0, locked = fp.reqlv > STATE.playerLevel;
      var card = document.createElement('div'); Object.assign(card.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '7px', marginBottom: '6px' });
      var pic = document.createElement('div'); Object.assign(pic.style, { width: '44px', height: '44px', background: '#fde68a', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }); pic.textContent = fp.icon;
      var mid = document.createElement('div'); Object.assign(mid.style, { flex: '1', fontSize: '11px', fontWeight: 'bold', padding: '0 8px' }); mid.textContent = fp.label + ' (Lv.' + cur + '/' + fp.maxlv + ')';
      var btn = document.createElement('button'); btn.textContent = locked ? 'Lock' : 'Build'; btn.disabled = locked || cur >= fp.maxlv;
      Object.assign(btn.style, { background: btn.disabled ? '#9ca3af' : '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', padding: '7px 12px', fontWeight: 'bold', cursor: 'pointer' });
      btn.onclick = function() { STATE.activeConstruction = { isDec: false, key: key, name: fp.label, shortLabel: fp.label, targetLv: cur + 1, endAt: Date.now() + 15000 }; ui.modal.remove(); showToast('Upgrading ' + fp.label + '...'); };
      card.appendChild(pic); card.appendChild(mid); card.appendChild(btn); ui.box.appendChild(card);
    });
  };
  window.openWebshopDecorationsModal = function() {
    var ui = makeModalBox('webshop-decs-modal', 'Royal Webshop (14d Sale)', 435);
    [{ id: 'dec_fountain', size: '5x10', name: 'Exalted Crimson Spring', po: 4100 }, { id: 'dec_park', size: '20x20', name: 'Exalted Easter Park', po: 33600 }].forEach(function(d) {
      var row = document.createElement('div'); Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '8px', marginBottom: '6px', fontSize: '11px', fontWeight: 'bold' });
      row.textContent = '[' + d.size + '] ' + d.name + ' (+' + d.po + ' PO)';
      var btn = document.createElement('button'); btn.textContent = '10,000 Rubies'; Object.assign(btn.style, { background: '#e11d48', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px 10px', fontWeight: 'bold' });
      btn.onclick = function() { placeDecorationOnGrid(d); ui.modal.remove(); STATE.viewMode = 'castle'; showToast('Placed ' + d.name + '!'); };
      row.appendChild(btn); ui.box.appendChild(row);
    });
  };

  window.openEquipmentHubModal = function(tab) {
    var ui = makeModalBox('equip-modal', 'Relicus, Generals Inn & Equipment', 435);
    var list = tab === 'generals' ? STATE.generals : STATE.commanders.concat(STATE.castellans);
    list.forEach(function(x) { var r = document.createElement('div'); Object.assign(r.style, { background: '#fffbeb', border: '1px solid #d97706', borderRadius: '6px', padding: '6px', marginBottom: '4px', fontSize: '11px' }); r.textContent = x.name + ' -> ' + (x.perk || x.stats); ui.box.appendChild(r); });
  };

  window.openAllianceAndFeastModal = function() {
    var ui = makeModalBox('alliance-modal', 'Alliance: ' + STATE.allianceName, 435);
    ['Sir G of Maltby (Leader - Lv.70)', 'Bazil (General - Lv.70)', 'knight sir Pete (Marshal - Lv.70)', 'O G Mayo (Member - Lv.68)'].forEach(function(m) {
      var r = document.createElement('div'); Object.assign(r.style, { background: '#fffbeb', border: '1px solid #d97706', borderRadius: '6px', padding: '7px', marginBottom: '5px', fontSize: '11px', fontWeight: 'bold' }); r.textContent = '🛡️ ' + m; ui.box.appendChild(r);
    });
  };
  window.openAllianceMineDigModal = function() { showToast('Royal Mine-Shaft Dig (3 Free + 3 Buy/Day)'); };
  window.openCollectorFestivalModal = function() { showToast('15-Day Collector Festival'); };
  window.openAdChampionshipModal = function() { showToast('7-Day Ad Championship'); };
  window.openNewRenownCompModal = function() { showToast('Renown Clash'); };
  window.openKingdomDerbyModal = function() { showToast('Kingdom Derby League'); };
  window.openHorseRaceHubModal = function() { showToast('1v1 Dirt Road Horse & Cart Race'); };
  window.openGrandTournamentModal = function() { showToast('Grand Tournament (7d)'); };
  window.openStormIslandsModal = function() { showToast('Tempest Isles (14d)'); };
  window.openCompDetail = function(k) { showToast('Launched ' + k.toUpperCase() + ' march!'); };
  window.openCoatOfArmsModal = function() { showToast('Coat of Arms Designer'); };
  window.openHeirloomVaultModal = function() { showToast('Heirloom Vault'); };
  window.openMessagesInboxModal = function() { showToast('Kingdom Inbox'); };
  window.goToRealmMap = function(realmKey, btnEl) { STATE.currentRealm = (realmKey || 'verdant').toLowerCase(); STATE.viewMode = 'map'; STATE.selectedItem = null; document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); }); if (btnEl) btnEl.classList.add('active'); };
  window.setViewMode = function(mode) { STATE.viewMode = mode; STATE.selectedItem = null; STATE.movingItem = null; };
  window.cycleTimeOfDay = function() { STATE.timeOfDay = STATE.timeOfDay === 'day' ? 'dusk' : (STATE.timeOfDay === 'dusk' ? 'night' : 'day'); };

  var REALM_STYLES = {
    verdant: { base: '#5a8f3d', tileLight: '#6ca349', tileDark: '#4f8034', accent: '#365314' },
    green:   { base: '#5a8f3d', tileLight: '#6ca349', tileDark: '#4f8034', accent: '#365314' },
    frost:   { base: '#cbd5e1', tileLight: '#f1f5f9', tileDark: '#cbd5e1', accent: '#94a3b8' },
    ice:     { base: '#cbd5e1', tileLight: '#f1f5f9', tileDark: '#cbd5e1', accent: '#94a3b8' },
    dunes:   { base: '#d99b43', tileLight: '#f3c677', tileDark: '#dfa64e', accent: '#b45309' },
    sand:    { base: '#d99b43', tileLight: '#f3c677', tileDark: '#dfa64e', accent: '#b45309' },
    cinder:  { base: '#2b1712', tileLight: '#45231b', tileDark: '#2b1712', accent: '#ea580c' },
    fire:    { base: '#2b1712', tileLight: '#45231b', tileDark: '#2b1712', accent: '#ea580c' },
    tempest: { base: '#0f294a', tileLight: '#1d4ed8', tileDark: '#172554', accent: '#38bdf8' },
    storm:   { base: '#0f294a', tileLight: '#1d4ed8', tileDark: '#172554', accent: '#38bdf8' }
  };
  var CAM = { x: 0, y: -25, zoom: 1.0, dragging: false, lastX: 0, lastY: 0, moved: false }, TILE_W = 24, TILE_H = 12, RADIAL_BUTTONS = [];

  function gridToIso(gx, gy, c) {
    var b = getCastleBounds(), cx = gx - b.w / 2, cy = gy - b.h / 2;
    return { x: (cx - cy) * (TILE_W / 2) * CAM.zoom + c.width / 2 + CAM.x, y: (cx + cy) * (TILE_H / 2) * CAM.zoom + c.height / 2 + CAM.y };
  }
  function isoToGrid(sx, sy, c) {
    var b = getCastleBounds(), dx = (sx - c.width / 2 - CAM.x) / CAM.zoom, dy = (sy - c.height / 2 - CAM.y) / CAM.zoom;
    return { gx: Math.floor(((dx / (TILE_W / 2) + dy / (TILE_H / 2)) / 2) + b.w / 2), gy: Math.floor(((dy / (TILE_H / 2) - dx / (TILE_W / 2)) / 2) + b.h / 2) };
  }

  window.addEventListener('DOMContentLoaded', function() {
    var canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d');
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize); resize();
    function down(x, y) { CAM.dragging = true; CAM.moved = false; CAM.lastX = x; CAM.lastY = y; }
    function move(x, y) { if (!CAM.dragging) return; if (Math.abs(x - CAM.lastX) > 4 || Math.abs(y - CAM.lastY) > 4) CAM.moved = true; CAM.x += x - CAM.lastX; CAM.y += y - CAM.lastY; CAM.lastX = x; CAM.lastY = y; }
    function up(x, y) { var d = CAM.moved; CAM.dragging = false; if (!d) tap(x, y); }
    canvas.addEventListener('mousedown', function(e) { down(e.clientX, e.clientY); });
    window.addEventListener('mousemove', function(e) { move(e.clientX, e.clientY); });
    window.addEventListener('mouseup', function(e) { if (CAM.dragging) up(e.clientX, e.clientY); });
    canvas.addEventListener('touchstart', function(e) { if (e.touches.length === 1) down(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    canvas.addEventListener('touchmove', function(e) { if (e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    canvas.addEventListener('touchend', function(e) { if (e.changedTouches.length === 1) up(e.changedTouches[0].clientX, e.changedTouches[0].clientY); });

    function tap(px, py) {
      if (STATE.viewMode === 'castle' && STATE.selectedItem) {
        for (var i = 0; i < RADIAL_BUTTONS.length; i++) { if (Math.hypot(px - RADIAL_BUTTONS[i].x, py - RADIAL_BUTTONS[i].y) <= RADIAL_BUTTONS[i].r) { RADIAL_BUTTONS[i].action(); return; } }
      }
      var g = isoToGrid(px, py, canvas), b = getCastleBounds();
      if (STATE.viewMode === 'map') { if (Math.abs(g.gx - b.w / 2) < 9 && Math.abs(g.gy - b.h / 2) < 9) STATE.viewMode = 'castle'; return; }
      if (STATE.movingItem) {
        var m = STATE.movingItem, nx = Math.max(0, Math.min(b.w - m.w, g.gx - Math.floor(m.w / 2))), ny = Math.max(0, Math.min(b.h - m.h, g.gy - Math.floor(m.h / 2)));
        if (!checkGridCollision(nx, ny, m.w, m.h, m)) { m.gx = nx; m.gy = ny; STATE.movingItem = null; STATE.selectedItem = m; showToast('Moved ' + m.label + '!'); }
        else showToast('Blocked! Tap open ground inside walls.');
        return;
      }
      if ((g.gx >= b.w + 1 && g.gx <= b.w + 5 && g.gy >= 4 && g.gy <= 10)) {
        if (b.exp < 19) { STATE.wallExpansion = b.exp + 1; var nb = getCastleBounds(); showToast('Wall Expanded! Stage ' + nb.exp + '/19 (' + nb.w + 'x' + nb.h + ')'); }
        else showToast('Max Castle Size Reached (40x50)!');
        return;
      }
      STATE.selectedItem = null;
      for (var j = STATE.castleGridItems.length - 1; j >= 0; j--) {
        var it = STATE.castleGridItems[j];
        if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) { STATE.selectedItem = it; break; }
      }
    }

    function diamond(gx, gy, w, h, fill, stroke, lw) {
      var p0 = gridToIso(gx, gy, canvas), p1 = gridToIso(gx + w, gy, canvas), p2 = gridToIso(gx + w, gy + h, canvas), p3 = gridToIso(gx, gy + h, canvas);
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
    }
    function drawBox3D(gx, gy, w, h, wallH, roofH, wallL, wallR, roofC) {
      var pB = gridToIso(gx + w, gy + h, canvas), pT = gridToIso(gx, gy, canvas), pR = gridToIso(gx + w, gy, canvas), pL = gridToIso(gx, gy + h, canvas);
      ctx.strokeStyle = '#291d12'; ctx.lineWidth = 1;
      ctx.fillStyle = wallL; ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.lineTo(pB.x, pB.y); ctx.lineTo(pB.x, pB.y - wallH); ctx.lineTo(pL.x, pL.y - wallH); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = wallR; ctx.beginPath(); ctx.moveTo(pB.x, pB.y); ctx.lineTo(pR.x, pR.y); ctx.lineTo(pR.x, pR.y - wallH); ctx.lineTo(pB.x, pB.y - wallH); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (roofH > 0) {
        var r1 = { x: (pL.x + pT.x) / 2, y: (pL.y + pT.y) / 2 - wallH - roofH }, r2 = { x: (pB.x + pR.x) / 2, y: (pB.y + pR.y) / 2 - wallH - roofH };
        ctx.fillStyle = roofC; ctx.beginPath(); ctx.moveTo(pL.x, pL.y - wallH); ctx.lineTo(pB.x, pB.y - wallH); ctx.lineTo(r2.x, r2.y); ctx.lineTo(r1.x, r1.y); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.moveTo(pB.x, pB.y - wallH); ctx.lineTo(pR.x, pR.y - wallH); ctx.lineTo(r2.x, r2.y); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#5c2409'; ctx.beginPath(); ctx.moveTo(pT.x, pT.y - wallH); ctx.lineTo(pR.x, pR.y - wallH); ctx.lineTo(r2.x, r2.y); ctx.lineTo(r1.x, r1.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = roofC; ctx.beginPath(); ctx.moveTo(pT.x, pT.y - wallH); ctx.lineTo(pR.x, pR.y - wallH); ctx.lineTo(pB.x, pB.y - wallH); ctx.lineTo(pL.x, pL.y - wallH); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }

    function drawBuilding(it, sel) {
      diamond(it.gx, it.gy, it.w, it.h, sel ? 'rgba(250,204,21,0.35)' : 'rgba(41,29,18,0.22)', sel ? '#fef08a' : 'rgba(255,255,255,0.18)', sel ? 2.5 : 1);
      var z = CAM.zoom;
      if (it.key === 'keep') {
        drawBox3D(it.gx + 0.3, it.gy + 0.3, it.w - 0.6, it.h - 0.6, 12 * z, 0, '#78716c', '#57534e', '#a8a29e');
        drawBox3D(it.gx + 0.8, it.gy + 0.8, it.w - 1.6, it.h - 1.6, 22 * z, 11 * z, '#92400e', '#78350f', '#7c2d12');
        drawBox3D(it.gx + 1.8, it.gy + 1.8, 2.4, 2.4, 34 * z, 12 * z, '#a16207', '#854d0e', '#991b1b');
        var fl = gridToIso(it.gx + 3, it.gy + 3, canvas); ctx.fillStyle = '#dc2626'; ctx.fillRect(fl.x, fl.y - 54 * z, 10 * z, 5 * z);
      } else if (it.key === 'dec_joust') {
        diamond(it.gx + 0.4, it.gy + 0.4, it.w - 0.8, it.h - 0.8, '#e7c27d', '#92400e', 1.5);
        drawBox3D(it.gx + 2.2, it.gy + 1, 0.5, it.h - 2, 4 * z, 0, '#b45309', '#78350f', '#fde68a');
        drawBox3D(it.gx + 0.5, it.gy + 1, 1.2, 2, 7 * z, 5 * z, '#dc2626', '#991b1b', '#fef08a');
        drawBox3D(it.gx + 0.5, it.gy + 6, 1.2, 2, 7 * z, 5 * z, '#1d4ed8', '#1e3a8a', '#fef08a');
      } else if (it.key === 'dec_fountain') {
        diamond(it.gx + 0.6, it.gy + 0.6, it.w - 1.2, it.h - 1.2, '#0284c7', '#cbd5e1', 3);
        drawBox3D(it.gx + 1.8, it.gy + 1.8, 1.4, 1.4, 10 * z, 3 * z, '#94a3b8', '#64748b', '#38bdf8');
      } else if (it.key === 'dec_park') {
        diamond(it.gx + 0.5, it.gy + 0.5, it.w - 1, it.h - 1, '#4d7c0f', '#d6d3d1', 2);
        [[1, 1.5], [2.5, 4.5], [1, 7.5]].forEach(function(t) { drawBox3D(it.gx + t[0], it.gy + t[1], 1.4, 1.4, 8 * z, 7 * z, '#78350f', '#451a03', '#15803d'); });
      } else if (it.key === 'dec_festival') {
        drawBox3D(it.gx + 0.8, it.gy + 1, it.w - 1.6, it.h - 2, 9 * z, 8 * z, '#fef3c7', '#fde68a', '#dc2626');
      } else {
        drawBox3D(it.gx + 0.5, it.gy + 0.5, it.w - 1, it.h - 1, 13 * z, 9 * z, '#92400e', '#78350f', it.roof || '#7c2d12');
        if (it.key === 'woodcutter') drawBox3D(it.gx + 0.4, it.gy + 3.4, 1.8, 1.2, 4 * z, 0, '#b45309', '#78350f', '#d97706');
        if (it.key === 'stoneQuarry') drawBox3D(it.gx + 0.4, it.gy + 3.4, 1.8, 1.2, 5 * z, 0, '#94a3b8', '#64748b', '#cbd5e1');
        if (it.key === 'farmhouse') drawBox3D(it.gx + 0.4, it.gy + 3.4, 1.8, 1.2, 4 * z, 0, '#eab308', '#ca8a04', '#fef08a');
      }
    }

    function loop() {
      var st = REALM_STYLES[STATE.currentRealm] || REALM_STYLES.verdant, b = getCastleBounds();
      ctx.fillStyle = st.base; ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (STATE.viewMode === 'castle') {
        diamond(-14, -14, b.w + 28, b.h + 28, st.tileDark, null, 0);
        diamond(-4.2, -4.2, b.w + 8.4, b.h + 8.4, '#0369a1', '#38bdf8', 2.5);
        diamond(0, 0, b.w, b.h, st.tileLight, st.accent, 2);
        drawBox3D(0, -1.6, b.w, 1.6, 11 * CAM.zoom, 0, '#78350f', '#5c2409', '#92400e');
        drawBox3D(-1.6, 0, 1.6, b.h, 11 * CAM.zoom, 0, '#78350f', '#5c2409', '#92400e');
        [[-2.2, -2.2], [b.w - 0.4, -2.2], [-2.2, b.h - 0.4], [b.w - 0.4, b.h - 0.4]].forEach(function(c) { drawBox3D(c[0], c[1], 2.6, 2.6, 18 * CAM.zoom, 9 * CAM.zoom, '#78350f', '#451a03', '#7c2d12'); });
        var gs = Math.floor(b.w / 2) - 3;
        drawBox3D(0, b.h, gs, 1.6, 11 * CAM.zoom, 0, '#92400e', '#78350f', '#a16207');
        drawBox3D(gs + 6, b.h, b.w - (gs + 6), 1.6, 11 * CAM.zoom, 0, '#92400e', '#78350f', '#a16207');
        drawBox3D(b.w, 0, 1.6, b.h, 11 * CAM.zoom, 0, '#92400e', '#78350f', '#a16207');
        if (b.exp < 19) {
          var sp = gridToIso(b.w + 2.5, 7, canvas); ctx.fillStyle = '#fef3c7'; ctx.fillRect(sp.x - 42, sp.y - 12, 84, 20);
          ctx.fillStyle = '#78350f'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Expand (' + b.exp + '/19)', sp.x, sp.y + 2);
        }
        STATE.castleGridItems.slice().sort(function(a, c) { return (a.gx + a.gy) - (c.gx + c.gy); }).forEach(function(it) { drawBuilding(it, STATE.selectedItem === it); });
        RADIAL_BUTTONS = [];
        if (STATE.selectedItem) {
          var sel = STATE.selectedItem, cen = gridToIso(sel.gx + sel.w / 2, sel.gy + sel.h / 2, canvas); cen.y -= 16 * CAM.zoom;
          ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fillRect(cen.x - 68, cen.y - 52, 136, 20);
          ctx.fillStyle = '#fef08a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(sel.label + ' (' + sel.w + 'x' + sel.h + ')', cen.x, cen.y - 38);
          var btns = [{ i: '⬆️', a: -0.8, c: '#16a34a', f: function() { window.openBuildAndYardModal('civil'); } },
                      { i: '✥', a: 0.4, c: '#d97706', f: function() { STATE.movingItem = sel; STATE.selectedItem = null; showToast('Tap green ground inside walls'); } },
                      { i: 'ℹ️', a: 1.6, c: '#2563eb', f: function() { window.openBuildingInfoPopup(sel.key); } }];
          if (sel.isDec) btns.push({ i: '📦', a: 2.8, c: '#7c3aed', f: function() { STATE.castleGridItems = STATE.castleGridItems.filter(function(x) { return x !== sel; }); STATE.selectedItem = null; showToast('Stored ' + sel.label); } });
          btns.forEach(function(act) {
            var bx = cen.x + Math.cos(act.a) * 55, by = cen.y + Math.sin(act.a) * 55;
            RADIAL_BUTTONS.push({ x: bx, y: by, r: 21, action: act.f });
            ctx.beginPath(); ctx.arc(bx, by, 20, 0, Math.PI * 2); ctx.fillStyle = '#fffbeb'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = act.c; ctx.stroke();
            ctx.fillStyle = '#1e293b'; ctx.font = 'bold 14px sans-serif'; ctx.fillText(act.i, bx, by + 5);
          });
        }
        if (STATE.activeConstruction) {
          var rem = Math.max(0, Math.ceil((STATE.activeConstruction.endAt - Date.now()) / 1000));
          if (rem <= 0) finishActiveConstruction();
          else { ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.fillRect(canvas.width / 2 - 110, 96, 220, 26); ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Building ' + STATE.activeConstruction.name + ': ' + rem + 's', canvas.width / 2, 113); }
        }
      } else {
        diamond(-10, -10, b.w + 20, b.h + 20, st.tileLight, st.tileDark, 2);
        drawBuilding({ gx: b.w / 2 - 3, gy: b.h / 2 - 3, w: 6, h: 6, key: 'keep' }, true);
        var lp = gridToIso(b.w / 2, b.h / 2 + 5, canvas); ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(lp.x - 95, lp.y - 12, 190, 22);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(STATE.playerName + ' (Lv.' + STATE.playerLevel + ') - Tap to Enter', lp.x, lp.y + 3);
      }
      if (STATE.timeOfDay === 'dusk') { ctx.fillStyle = 'rgba(194,65,12,0.20)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      if (STATE.timeOfDay === 'night') { ctx.fillStyle = 'rgba(10,18,42,0.48)'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  });
})();

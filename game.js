(function() {
  'use strict';

  window.onerror = function(msg, src, line) {
    var d = document.createElement('div');
    d.textContent = 'Script Error: ' + msg + ' (Line ' + line + ')';
    Object.assign(d.style, { position: 'fixed', top: '96px', left: '8px', right: '8px', background: '#991b1b', color: '#fff', padding: '8px', zIndex: '999999', fontSize: '11px', borderRadius: '6px' });
    document.body.appendChild(d);
  };

  var SECURITY = { lastUiActionAt: 0, lastTauntAt: 0, minHumanTapMs: 120, minHumanTauntGapMs: 4500 };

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
    keep:              { w: 6, h: 6,  label: 'Keep (Courtyard)', reqLv: 1,  maxLv: 10, roof: '#28527a' },
    guardhouse:        { w: 6, h: 6,  label: 'Guardhouse',       reqLv: 1,  maxLv: 10, roof: '#3b4252' },
    barracks:          { w: 6, h: 6,  label: 'War Acad.',        reqLv: 1,  maxLv: 15, roof: '#7f1d1d' },
    hallOfLegends:     { w: 5, h: 6,  label: 'Legends',          reqLv: 70, maxLv: 8,  roof: '#b45309' },
    defenseWorkshop:   { w: 6, h: 10, label: 'Def Wk',           reqLv: 12, maxLv: 10, roof: '#1e3a8a' },
    siegeWorkshop:     { w: 6, h: 10, label: 'Siege Wk',         reqLv: 10, maxLv: 10, roof: '#7c2d12' },
    relicConservatory: { w: 5, h: 10, label: 'Conserv.',         reqLv: 45, maxLv: 20, roof: '#065f46' },
    relicGreenhouse:   { w: 5, h: 10, label: 'Greenhouse',       reqLv: 45, maxLv: 20, roof: '#15803d' },
    drillGround:       { w: 5, h: 10, label: 'Drill Grd',        reqLv: 8,  maxLv: 10, roof: '#9a3412' },
    hospital:          { w: 5, h: 10, label: 'Hospital',         reqLv: 8,  maxLv: 10, roof: '#e2e8f0' },
    stables:           { w: 6, h: 8,  label: 'Stables',          reqLv: 6,  maxLv: 10, roof: '#92400e' },
    watchtower:        { w: 5, h: 5,  label: 'Watchtower',       reqLv: 5,  maxLv: 10, roof: '#1e40af' },
    farmhouse:         { w: 5, h: 5,  label: 'Homestead',        reqLv: 1,  maxLv: 15, roof: '#ca8a04' },
    granary:           { w: 5, h: 5,  label: 'Granary',          reqLv: 40, maxLv: 30, roof: '#d97706' },
    brewery:           { w: 5, h: 5,  label: 'Mead Hall',        reqLv: 70, maxLv: 20, roof: '#b45309' },
    apiary:            { w: 5, h: 5,  label: 'Aviary',           reqLv: 70, maxLv: 20, roof: '#eab308' },
    woodcutter:        { w: 5, h: 5,  label: 'Timber',           reqLv: 1,  maxLv: 15, roof: '#78350f' },
    stoneQuarry:       { w: 5, h: 5,  label: 'Quarry',           reqLv: 3,  maxLv: 15, roof: '#475569' },
    fireStation:       { w: 5, h: 5,  label: 'FireWatch',        reqLv: 15, maxLv: 10, roof: '#b91c1c' },
    constructionYard:  { w: 10, h: 10, label: 'SiegeYard',       reqLv: 20, maxLv: 10, roof: '#334155' }
  };

  var STATE = {
    playerName: 'Sir G of Maltby',
    allianceName: 'The Twisted Ark',
    playerLevel: 1,
    currentRealm: 'green',
    viewMode: 'castle',
    timeOfDay: 'day',
    publicOrder: 500,
    xpTomes: 500,
    timeSkips: { skip_1m: 99999, skip_5m: 99999, skip_10m: 99999, skip_30m: 99999, skip_1h: 99999, skip_5h: 99999, skip_24h: 99999 },
    buildings: { keep: 1, wall: 1, gate: 1 },
    activeConstruction: null,
    castleGridItems: [
      { id: 'item_keep', key: 'keep', label: 'Keep Lv.1', gx: 17, gy: 2, w: 6, h: 6, roof: '#28527a', isDec: false }
    ],
    storedDecorations: [],
    tributeMonument: { name: 'Exalted Crimson Spring (Defense Monument)', size: '5x10', level: 0, maxLevel: 10, xp: 0, xpPerLevel: 1000, basePo: 4100 },
    generals: [
      { id: 'gen_valeria', name: 'Crimson Veil Valeria', look: 'Crimson hooded spear-maiden', level: 90, xp: 24000, maxXp: 25000, stars: 5, perk: '+65% Ranged & Melee Assault + Dragon Fury' },
      { id: 'gen_toril',   name: 'Storm-Lord Toril',    look: 'Thunder-forged viking warlord', level: 85, xp: 18000, maxXp: 25000, stars: 5, perk: '+60% Flank Assault & +2,500 Final Assault' },
      { id: 'gen_tizi',    name: 'Shadow-Blade Tizi',   look: 'Obsidian assassin twin-daggers', level: 80, xp: 15000, maxXp: 25000, stars: 5, perk: '+55% Melee Assault & +45% Courtyard Damage' },
      { id: 'gen_horatio', name: 'Sun-Warden Horatio',  look: 'Golden legion shield-commander', level: 85, xp: 21000, maxXp: 25000, stars: 5, perk: '+60% Wall & Gate Defense + Courtyard Hold' },
      { id: 'gen_leo',     name: 'Iron-Marshal Leo',    look: 'Lion-crest heavy plate general', level: 80, xp: 16000, maxXp: 25000, stars: 5, perk: '+55% Ranged & Melee Defender Strength' },
      { id: 'gen_aric',    name: 'Vanguard Aric',       look: 'Steel plate paladin', level: 46, xp: 12000, maxXp: 20000, stars: 4, perk: '+45% Melee Attack & +20% Courtyard Damage' },
      { id: 'gen_lyra',    name: 'Lady Lyra of Vale',   look: 'Emerald ranger cloak & longbow', level: 60, xp: 8500, maxXp: 20000, stars: 4, perk: '+48% Ranged Attack & -25% Enemy Wall Bonus' },
      { id: 'gen_vesper',  name: 'Archon Vesper',       look: 'Obsidian citadel warden', level: 80, xp: 19000, maxXp: 25000, stars: 5, perk: '+55% Defender Strength & +30% Moat Protection' },
      { id: 'gen_freya',   name: 'Frost-Queen Freya',   look: 'Glacial crown ice-valkyrie', level: 70, xp: 10000, maxXp: 20000, stars: 4, perk: '+50% Moat & Ice Realm Defense + Courtyard Cap' }
    ],
    commanders: [
      { name: 'Gold Gacha Sovereign Commander (MAX 360%)', stats: '360% Full Cap Power | +2 Waves | +120% Courtyard | +95% Flanks | 28k PvP Army Cap' },
      { name: 'Full Blue Relic Commander (+1 Hero)', stats: '300% Full Power | +1 Wave Hero | +100% Courtyard | +85% Flanks' }
    ],
    castellans: [
      { name: 'Gold Gacha Lord-Only Castellan (Main Keep Only)', stats: '360% Max Defense Power | +140% Courtyard | +80% Early Detection (Main Castle Only)' },
      { name: 'Full Blue Relic Castellan (All Castles & OPs)', stats: '300% Base of All Powers | +400% Troop Limit on Walls (Building Mods Push Higher)' }
    ],
    collectorFestival: {
      cycleIndex: 0,
      cycles: [
        { name: '1/5: Astral Solstice Festival (15d)', shopItems: ['Astral Keep Look (+2 Waves)', 'Celestial Siege Mod (+50% Flanks/CY 7d)', '1,000x Beef Vanguard', '1,000x Renown Banners'] },
        { name: '2/5: Crimson Forge Carnival (15d)', shopItems: ['Dragon Citadel Look (+60% Wall/Gate)', 'Inferno Academy Mod (+300% Recruit 7d)', '1,000x Beef Ironclad Def', '1,000x Inferno Moat'] },
        { name: '3/5: Wintertide Frost Gala (15d)', shopItems: ['Glacial Spire Look (+50% Moat Def)', 'Frost Mill Mod (+25% Food/Mead 7d)', '1,000x Valkyrie Rangers', '1,000x Exalted Ladders'] },
        { name: '4/5: Golden Harvest Jubilee (15d)', shopItems: ['Sun-Crest Keep Look (+40% Glory)', 'Royal Granary Mod (+30% CY Cap 7d)', '1,000x Royal Halberdiers', '1,000x Glory Standards'] },
        { name: '5/5: Tempest Corsair Regatta (15d)', shopItems: ['Storm-Breaker Look (+100% Speed)', 'Harbour Stables Mod (+60% Speed 7d)', '1,000x Sea Raiders', '1,000x Heavy Wagons'] }
      ]
    }
  };

  function makeModalBox(modalId, titleText, maxW) {
    var modal = document.getElementById(modalId);
    if (!modal) {
      modal = document.createElement('div');
      modal.id = modalId;
      modal.className = 'gge-overlay';
      document.body.appendChild(modal);
    }
    modal.innerHTML = '';
    var box = document.createElement('div');
    Object.assign(box.style, { background: '#f5ebd6', border: '2px solid #8c6239', borderRadius: '12px', padding: '14px', maxWidth: (maxW || 435) + 'px', width: '92vw', maxHeight: '84vh', overflowY: 'auto', color: '#2b1d0e' });
    var head = document.createElement('div');
    Object.assign(head.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', borderBottom: '1px solid #c5a876', paddingBottom: '6px' });
    var h = document.createElement('h3');
    h.style.margin = '0';
    h.textContent = titleText;
    var closeBtn = document.createElement('button');
    closeBtn.textContent = 'X';
    Object.assign(closeBtn.style, { background: '#991b1b', color: '#fff', border: 'none', borderRadius: '5px', padding: '4px 9px', fontWeight: 'bold' });
    closeBtn.onclick = function() { modal.remove(); };
    head.appendChild(h);
    head.appendChild(closeBtn);
    box.appendChild(head);
    modal.appendChild(box);
    return { modal: modal, box: box };
  }

  function showToast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    Object.assign(t.style, { position: 'fixed', bottom: '58px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(15, 20, 26, 0.94)', color: '#fde68a', border: '1px solid #d97706', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', zIndex: '99999', pointerEvents: 'none', textAlign: 'center', maxWidth: '88vw' });
    document.body.appendChild(t);
    setTimeout(function() { t.remove(); }, 3200);
  }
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
          STATE.castleGridItems.push({ id: 'dec_' + Date.now(), key: dec.id, label: dec.id === 'tribute_def_spring' ? 'Spring ' + STATE.tributeMonument.level + '%' : dec.size + ' +' + dec.po + 'PO', gx: gx, gy: gy, w: w, h: h, roof: '#7c3aed', isDec: true });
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
    Object.assign(placeBtn.style, { background: '#16a34a', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    placeBtn.onclick = function() {
      if (checkGridCollision(item.id, item.gx, item.gy, item.w, item.h)) return showToast('Move to an open green spot first!');
      GRID_CONFIG.draggingItem = null;
      bar.remove();
      showToast('Placed ' + item.label + '!');
    };
    bar.appendChild(cancelBtn);
    bar.appendChild(rotBtn);
    bar.appendChild(placeBtn);
  }

  window.openTributeMonumentModal = function() {
    if (!guardHumanAction(false)) return;
    var tm = STATE.tributeMonument;
    var isMax = tm.level >= tm.maxLevel;
    var curPo = tm.basePo + (tm.level * 500);
    var ui = makeModalBox('tribute-dec-modal', '⛲ ' + tm.name + ' (' + tm.level + '% / 10% Def)', 435);

    var status = document.createElement('div');
    Object.assign(status.style, { background: '#fef3c7', border: '1.5px solid #d97706', borderRadius: '8px', padding: '9px', marginBottom: '8px', fontSize: '11.5px', fontWeight: 'bold' });
    status.textContent = 'Size: 5x10 | PO: +' + curPo.toLocaleString() + ' | Defense: +' + tm.level + '% Melee & +' + tm.level + '% Ranged (50% Cap/Castle) | XP: ' + (isMax ? 'MAX' : tm.xp + ' / ' + tm.xpPerLevel);
    ui.box.appendChild(status);

    [
      { label: '🪵 Gift 50,000 Wood', xp: 150 }, { label: '🪨 Gift 50,000 Stone', xp: 150 },
      { label: '🎟️ Gift 250 Samurai Tokens', xp: 250 }, { label: '📜 Gift 250 Khan Tablets', xp: 250 },
      { label: '💿 Gift 50 Khan Disks', xp: 350 }, { label: '📀 Gift 50 Samurai Disks', xp: 350 },
      { label: '🪙 Gift 100 Sceat', xp: 400 }
    ].forEach(function(tr) {
      var row = document.createElement('div');
      Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '6px', padding: '7px 9px', marginBottom: '5px', fontSize: '11.5px', fontWeight: 'bold' });
      row.textContent = tr.label + ' (+' + tr.xp + ' XP)';
      var btn = document.createElement('button');
      btn.textContent = 'Gift';
      Object.assign(btn.style, { background: '#16a34a', color: '#fff', border: 'none', padding: '5px 11px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold' });
      btn.onclick = function() {
        tm.xp += tr.xp;
        while (tm.xp >= tm.xpPerLevel && tm.maxLevel > tm.level) { tm.xp -= tm.xpPerLevel; tm.level++; STATE.publicOrder += 500; }
        STATE.castleGridItems.forEach(function(it) { if (it.key === 'tribute_def_spring') it.label = 'Spring ' + tm.level + '%'; });
        window.openTributeMonumentModal();
      };
      row.appendChild(btn);
      ui.box.appendChild(row);
    });
  };

  window.openItemRadialMenu = function(item) {
    var ui = makeModalBox('item-radial-modal', item.label + ' (' + item.w + 'x' + item.h + ')', 360);
    var moveBtn = document.createElement('button');
    moveBtn.textContent = '🛠️ Move / Rotate on Grounds';
    Object.assign(moveBtn.style, { width: '100%', background: '#2563eb', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold', marginBottom: '6px' });
    moveBtn.onclick = function() { ui.modal.remove(); GRID_CONFIG.draggingItem = item; GRID_CONFIG.origGx = item.gx; GRID_CONFIG.origGy = item.gy; GRID_CONFIG.origW = item.w; GRID_CONFIG.origH = item.h; showRelocateActionBar(item); };

    var infoBtn = document.createElement('button');
    infoBtn.textContent = item.key === 'tribute_def_spring' ? 'ℹ️ Building Info & Gift Tribute (' + STATE.tributeMonument.level + '% / 10%)' : (item.key === 'keep' ? 'ℹ️ Keep & Built-In Courtyard Stats (Lv.' + STATE.buildings.keep + ')' : 'ℹ️ Building Info & Stats');
    Object.assign(infoBtn.style, { width: '100%', background: '#d97706', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold', marginBottom: '6px' });
    infoBtn.onclick = function() {
      ui.modal.remove();
      if (item.key === 'tribute_def_spring') window.openTributeMonumentModal();
      else if (item.key === 'keep') showToast('Keep Lv.' + STATE.buildings.keep + ' — Built-In Inner Courtyard Active (+' + (STATE.buildings.keep * 10) + '% Courtyard Capacity)');
      else showToast(item.label + ' (' + item.w + 'x' + item.h + ')');
    };
    ui.box.appendChild(moveBtn);
    ui.box.appendChild(infoBtn);

    if (item.isDec) {
      var storeBtn = document.createElement('button');
      storeBtn.textContent = '📦 Store in Castle Inventory';
      Object.assign(storeBtn.style, { width: '100%', background: '#57534e', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' });
      storeBtn.onclick = function() { STATE.storedDecorations.push(item); STATE.castleGridItems = STATE.castleGridItems.filter(function(x) { return x.id !== item.id; }); ui.modal.remove(); showToast('Stored ' + item.label + '!'); };
      ui.box.appendChild(storeBtn);
    }
  };

  function calcBuildDurationSec(targetLv) { return Math.round(120 * Math.pow(2.1, Math.max(0, targetLv - 1))); }
  function calcRubySkipCost(remSec) { return 240 >= remSec ? 0 : Math.max(1, Math.ceil(remSec / 12)); }

  function finishActiveConstruction() {
    var ac = STATE.activeConstruction;
    if (!ac) return;
    STATE.buildings[ac.key] = ac.targetLv;
    STATE.playerLevel = Math.min(70, STATE.playerLevel + 4);
    var lbl = document.getElementById('hud-lvl-badge');
    if (lbl) lbl.textContent = STATE.playerLevel + ' | ' + (STATE.playerLevel >= 70 ? 1 : 0);
    addOrUpdateBuildingOnGrid(ac.key, ac.shortLabel);
    STATE.activeConstruction = null;
    showToast('🎉 ' + ac.name + ' reached Lv.' + ac.targetLv + '! Account Lv.' + STATE.playerLevel);
  }

  window.openActiveConstructionModal = function() {
    var ac = STATE.activeConstruction;
    if (!ac) return window.openBuildAndYardModal();
    var remSec = Math.max(0, Math.ceil((ac.endAt - Date.now()) / 1000));
    if (0 >= remSec) return finishActiveConstruction();

    var ui = makeModalBox('construct-skip-modal', '🏗️ Building: ' + ac.name + ' -> Lv.' + ac.targetLv, 430);
    var statusBox = document.createElement('div');

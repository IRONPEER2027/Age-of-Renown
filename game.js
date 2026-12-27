  const GRID_CONFIG = { cols: 40, rows: 40, tilePx: 6, holdTimer: null, holdStartAt: 0, holdingItem: null, draggingItem: null, origGx: 0, origGy: 0, origW: 0, origH: 0 };

  function checkGridCollision(ignoreId, gx, gy, w, h) {
    if (0 > gx || 0 > gy || (gx + w) > GRID_CONFIG.cols || (gy + h) > GRID_CONFIG.rows) return true;
    return STATE.castleGridItems.some(function(other) {
      if (other.id === ignoreId) return false;
      return gx < (other.gx + other.w) && (gx + w) > other.gx && gy < (other.gy + other.h) && (gy + h) > other.gy;
    });
  }

  function addOrUpdateBuildingOnGrid(key, label) {
    const existing = STATE.castleGridItems.find(function(it) { return it.key === key && !it.isDec; });
    if (existing) { existing.label = label + ' Lv.' + STATE.buildings[key]; return; }
    const fp = BUILDING_FOOTPRINTS[key] || { w: 5, h: 5, label: label };
    for (let gy = 9; (GRID_CONFIG.rows - fp.h) >= gy; gy += 2) {
      for (let gx = 2; (GRID_CONFIG.cols - fp.w) >= gx; gx += 2) {
        if (!checkGridCollision(null, gx, gy, fp.w, fp.h)) {
          STATE.castleGridItems.push({ id: 'item_' + key + '_' + Date.now(), key: key, label: fp.label + ' Lv.' + STATE.buildings[key], gx: gx, gy: gy, w: fp.w, h: fp.h, color: '#b45309', isDec: false });
          return;
        }
      }
    }
  }

  function placeDecorationOnGrid(dec) {
    const parts = dec.size.split('x');
    const w = Number(parts.shift()) || 5;
    const h = Number(parts.pop()) || 10;
    for (let gy = 9; (GRID_CONFIG.rows - h) >= gy; gy += 2) {
      for (let gx = 2; (GRID_CONFIG.cols - w) >= gx; gx += 2) {
        if (!checkGridCollision(null, gx, gy, w, h)) {
          STATE.castleGridItems.push({ id: 'dec_' + Date.now(), key: dec.id, label: dec.id === 'tribute_def_spring' ? 'Spring ' + STATE.tributeMonument.level + '%' : dec.size + ' +' + dec.po + 'PO', gx: gx, gy: gy, w: w, h: h, color: '#7c3aed', isDec: true });
          return;
        }
      }
    }
  }

  function showRelocateActionBar(item) {
    let bar = document.getElementById('relocate-action-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'relocate-action-bar';
      Object.assign(bar.style, { position: 'fixed', bottom: '56px', left: '50%', transform: 'translateX(-50%)', zIndex: '8800', display: 'flex', gap: '8px', background: 'rgba(20, 15, 10, 0.92)', border: '2px solid #fbbf24', borderRadius: '10px', padding: '7px 12px' });
      document.body.appendChild(bar);
    }
    bar.innerHTML = '';
    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = '✖ Cancel';
    Object.assign(cancelBtn.style, { background: '#991b1b', color: '#fff', border: 'none', padding: '7px 11px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    cancelBtn.onclick = function() { item.gx = GRID_CONFIG.origGx; item.gy = GRID_CONFIG.origGy; item.w = GRID_CONFIG.origW; item.h = GRID_CONFIG.origH; GRID_CONFIG.draggingItem = null; bar.remove(); };

    const rotBtn = document.createElement('button');
    rotBtn.textContent = '↻ Rotate (' + item.w + 'x' + item.h + ')';
    Object.assign(rotBtn.style, { background: '#2563eb', color: '#fff', border: 'none', padding: '7px 11px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    rotBtn.onclick = function() { const tmp = item.w; item.w = item.h; item.h = tmp; rotBtn.textContent = '↻ Rotate (' + item.w + 'x' + item.h + ')'; };

    const placeBtn = document.createElement('button');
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
    const tm = STATE.tributeMonument;
    const isMax = tm.level >= tm.maxLevel;
    const curPo = tm.basePo + (tm.level * 500);
    const ui = makeModalBox('tribute-dec-modal', '⛲ ' + tm.name + ' (' + tm.level + '% / 10% Def)', 435);

    const status = document.createElement('div');
    Object.assign(status.style, { background: '#fef3c7', border: '1.5px solid #d97706', borderRadius: '8px', padding: '9px', marginBottom: '8px', fontSize: '11.5px', fontWeight: 'bold' });
    status.textContent = 'Size: 5x10 | PO: +' + curPo.toLocaleString() + ' | Defense: +' + tm.level + '% Melee & +' + tm.level + '% Ranged (50% Cap/Castle) | XP: ' + (isMax ? 'MAX' : tm.xp + ' / ' + tm.xpPerLevel);
    ui.box.appendChild(status);

    [
      { label: '🪵 Gift 50,000 Wood', xp: 150 }, { label: '🪨 Gift 50,000 Stone', xp: 150 },
      { label: '🎟️ Gift 250 Samurai Tokens', xp: 250 }, { label: '📜 Gift 250 Khan Tablets', xp: 250 },
      { label: '💿 Gift 50 Khan Disks', xp: 350 }, { label: '📀 Gift 50 Samurai Disks', xp: 350 },
      { label: '🪙 Gift 100 Sceat', xp: 400 }
    ].forEach(function(tr) {
      const row = document.createElement('div');
      Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '6px', padding: '7px 9px', marginBottom: '5px', fontSize: '11.5px', fontWeight: 'bold' });
      row.textContent = tr.label + ' (+' + tr.xp + ' XP)';
      const btn = document.createElement('button');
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
    const ui = makeModalBox('item-radial-modal', item.label + ' (' + item.w + 'x' + item.h + ')', 360);
    const moveBtn = document.createElement('button');
    moveBtn.textContent = '🛠️ Move / Rotate on Grounds';
    Object.assign(moveBtn.style, { width: '100%', background: '#2563eb', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold', marginBottom: '6px' });
    moveBtn.onclick = function() { ui.modal.remove(); GRID_CONFIG.draggingItem = item; GRID_CONFIG.origGx = item.gx; GRID_CONFIG.origGy = item.gy; GRID_CONFIG.origW = item.w; GRID_CONFIG.origH = item.h; showRelocateActionBar(item); };

    const infoBtn = document.createElement('button');
    infoBtn.textContent = item.key === 'tribute_def_spring' ? 'ℹ️ Building Info & Gift Tribute (' + STATE.tributeMonument.level + '% / 10%)' : 'ℹ️ Building Info & Stats';
    Object.assign(infoBtn.style, { width: '100%', background: '#d97706', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold', marginBottom: '6px' });
    infoBtn.onclick = function() { ui.modal.remove(); if (item.key === 'tribute_def_spring') window.openTributeMonumentModal(); else showToast(item.label + ' (' + item.w + 'x' + item.h + ')'); };
    ui.box.appendChild(moveBtn);
    ui.box.appendChild(infoBtn);

    if (item.isDec) {
      const storeBtn = document.createElement('button');
      storeBtn.textContent = '📦 Store in Castle Inventory';
      Object.assign(storeBtn.style, { width: '100%', background: '#57534e', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' });
      storeBtn.onclick = function() { STATE.storedDecorations.push(item); STATE.castleGridItems = STATE.castleGridItems.filter(function(x) { return x.id !== item.id; }); ui.modal.remove(); showToast('Stored ' + item.label + '!'); };
      ui.box.appendChild(storeBtn);
    }
  };

  function calcBuildDurationSec(targetLv) { return Math.round(120 * Math.pow(2.1, Math.max(0, targetLv - 1))); }
  function calcRubySkipCost(remSec) { return 240 >= remSec ? 0 : Math.max(1, Math.ceil(remSec / 12)); }

  function finishActiveConstruction() {
    const ac = STATE.activeConstruction;
    if (!ac) return;
    STATE.buildings[ac.key] = ac.targetLv;
    STATE.playerLevel = Math.min(70, STATE.playerLevel + 4);
    const lbl = document.getElementById('hud-lvl-badge');
    if (lbl) lbl.textContent = STATE.playerLevel + ' | ' + (STATE.playerLevel >= 70 ? 1 : 0);
    addOrUpdateBuildingOnGrid(ac.key, ac.shortLabel);
    STATE.activeConstruction = null;
    showToast('🎉 ' + ac.name + ' reached Lv.' + ac.targetLv + '! Account Lv.' + STATE.playerLevel);
  }

  window.openActiveConstructionModal = function() {
    const ac = STATE.activeConstruction;
    if (!ac) return window.openBuildAndYardModal();
    const remSec = Math.max(0, Math.ceil((ac.endAt - Date.now()) / 1000));
    if (0 >= remSec) return finishActiveConstruction();

    const ui = makeModalBox('construct-skip-modal', '🏗️ Building: ' + ac.name + ' -> Lv.' + ac.targetLv, 430);
    const statusBox = document.createElement('div');
    Object.assign(statusBox.style, { background: '#fef3c7', border: '1.5px solid #d97706', borderRadius: '8px', padding: '9px', marginBottom: '9px', fontSize: '12px', fontWeight: 'bold' });
    statusBox.textContent = 'Time Remaining: ' + remSec + 's | Alliance Help: ' + ac.allyHelps + ' / 5 (-10% per ally)';
    ui.box.appendChild(statusBox);


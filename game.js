(function() {
  'use strict';

  var BUILDINGS = {
    keep:        { cat: 'civil',    w: 6, h: 6,  name: 'Keep',             info: 'Main Fortress' },
    stoneQuarry: { cat: 'civil',    w: 5, h: 5,  name: 'Stone quarry',     info: 'Produces Stone' },
    farmhouse:   { cat: 'civil',    w: 5, h: 5,  name: 'Farmhouse',        info: 'Produces Food' },
    dwelling:    { cat: 'civil',    w: 5, h: 5,  name: 'Dwelling',         info: 'Increases Citizens' },
    woodcutter:  { cat: 'civil',    w: 5, h: 5,  name: 'Woodcutter',       info: 'Produces Wood' },
    storehouse:  { cat: 'civil',    w: 5, h: 5,  name: 'Storehouse',       info: 'Resource Storage' },
    bakery:      { cat: 'civil',    w: 5, h: 5,  name: 'Bakery',           info: 'Reduces Food Use' },
    flourMill:   { cat: 'civil',    w: 5, h: 5,  name: 'Flour mill',       info: 'Boosts Food Prod' },
    granary:     { cat: 'civil',    w: 5, h: 5,  name: 'Granary',          info: 'Advanced Food' },
    ironMine:    { cat: 'civil',    w: 5, h: 5,  name: 'Iron mine',        info: 'Produces Iron' },
    guardhouse:  { cat: 'military', w: 6, h: 6,  name: 'Guardhouse',       info: 'City Watch Guards' },
    barracks:    { cat: 'military', w: 6, h: 6,  name: 'Barracks',         info: 'Recruits Soldiers' },
    defWorkshop: { cat: 'military', w: 5, h: 5,  name: 'Defense workshop', info: 'Builds Wall Tools' },
    stables:     { cat: 'military', w: 6, h: 8,  name: 'Stables',          info: 'Faster Travel' },
    stronghold:  { cat: 'military', w: 5, h: 5,  name: 'Stronghold',       info: 'Troop Bunker' },
    watchtower:  { cat: 'military', w: 5, h: 5,  name: 'Watchtower',       info: 'Early Attack Warn' },
    drillGround: { cat: 'military', w: 6, h: 10, name: 'Drill ground',     info: 'Larger Army Queue' },
    forge:       { cat: 'military', w: 5, h: 5,  name: 'Forge',            info: 'Crafts Equipment' },
    relicus:     { cat: 'military', w: 5, h: 5,  name: 'Relicus',          info: 'Relic Conservatory' },
    armory:      { cat: 'military', w: 5, h: 5,  name: 'Armory',           info: 'Equipment Vault' }
  };

  var STATE = {
    realm: 'verdant',
    zoom: 0.65,
    camX: 0,
    camY: -20,
    selected: null,
    placing: null,
    items: new Array(
      { key: 'keep', label: 'Keep Lv.1', gx: 9, gy: 2, w: 6, h: 6 }
    )
  };
  var REALMS = {
    verdant: { bg: '#4f8034', tile: '#6ca349', line: '#365314' },
    green:   { bg: '#4f8034', tile: '#6ca349', line: '#365314' },
    frost:   { bg: '#cbd5e1', tile: '#f1f5f9', line: '#64748b' },
    ice:     { bg: '#cbd5e1', tile: '#f1f5f9', line: '#64748b' },
    dunes:   { bg: '#d99b43', tile: '#f3c677', line: '#92400e' },
    sand:    { bg: '#d99b43', tile: '#f3c677', line: '#92400e' },
    cinder:  { bg: '#2b1712', tile: '#45231b', line: '#ea580c' },
    fire:    { bg: '#2b1712', tile: '#45231b', line: '#ea580c' },
    tempest: { bg: '#0f294a', tile: '#1d4ed8', line: '#38bdf8' },
    storm:   { bg: '#0f294a', tile: '#1d4ed8', line: '#38bdf8' }
  };

  function isBlocked(gx, gy, w, h, ignore) {
    if (gx < 0 || gy < 0 || (gx + w) > 24 || (gy + h) > 24) return true;
    for (var i = 0; i < STATE.items.length; i++) {
      var it = STATE.items.at(i);
      if (ignore && it === ignore) continue;
      if (gx < (it.gx + it.w) && (gx + w) > it.gx && gy < (it.gy + it.h) && (gy + h) > it.gy) return true;
    }
    return false;
  }

  function openBox(title) {
    var old = document.getElementById('clean-modal');
    if (old) old.remove();
    var m = document.createElement('div');
    m.id = 'clean-modal';
    Object.assign(m.style, {
      position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.65)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9500
    });
    var box = document.createElement('div');
    Object.assign(box.style, {
      background: '#fffbeb', border: '2px solid #8c6239', borderRadius: '12px',
      padding: '12px', width: '92%', maxWidth: '420px', maxHeight: '78vh', overflowY: 'auto'
    });
    var head = document.createElement('div');
    Object.assign(head.style, {
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      borderBottom: '1px solid #d97706', paddingBottom: '6px', marginBottom: '8px'
    });
    head.innerHTML = '<b style="color:#78350f;font-size:14px;">' + title + '</b>';
    var xBtn = document.createElement('button');
    xBtn.textContent = 'X';
    Object.assign(xBtn.style, { background: '#b91c1c', color: '#fff', border: 'none', borderRadius: '5px', padding: '3px 9px', fontWeight: 'bold' });
    xBtn.onclick = function() { m.remove(); };
    head.appendChild(xBtn); box.appendChild(head); m.appendChild(box); document.body.appendChild(m);
    return { m: m, box: box };
  }
  function isoPart(ctx, cx, cy, w, d, h, wallL, wallR, roofC, peak) {
    var hw = w * 11, hd = d * 5.5;
    ctx.strokeStyle = '#291d12'; ctx.lineWidth = 1;
    ctx.fillStyle = wallL;
    ctx.beginPath(); ctx.moveTo(cx - hw, cy); ctx.lineTo(cx, cy + hd);
    ctx.lineTo(cx, cy + hd - h); ctx.lineTo(cx - hw, cy - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = wallR;
    ctx.beginPath(); ctx.moveTo(cx, cy + hd); ctx.lineTo(cx + hw, cy);
    ctx.lineTo(cx + hw, cy - h); ctx.lineTo(cx, cy + hd - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (peak > 0) {
      ctx.fillStyle = roofC;
      ctx.beginPath(); ctx.moveTo(cx - hw - 2, cy - h); ctx.lineTo(cx, cy + hd - h + 2);
      ctx.lineTo(cx + hw * 0.35, cy - hd * 0.35 - h - peak); ctx.lineTo(cx - hw * 0.65, cy - hd - h - peak);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#451a03';
      ctx.beginPath(); ctx.moveTo(cx, cy + hd - h + 2); ctx.lineTo(cx + hw + 2, cy - h);
      ctx.lineTo(cx + hw * 0.35, cy - hd * 0.35 - h - peak); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = roofC;
      ctx.beginPath(); ctx.moveTo(cx, cy - hd - h); ctx.lineTo(cx + hw, cy - h);
      ctx.lineTo(cx, cy + hd - h); ctx.lineTo(cx - hw, cy - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  function drawBuildingModel(ctx, key, cx, cy, z) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z);
    if (key === 'keep') {
      isoPart(ctx, 0, 3, 2.4, 2.4, 11, '#78716c', '#57534e', '#a8a29e', 0);
      isoPart(ctx, 0, -4, 1.8, 1.8, 16, '#92400e', '#78350f', '#7c2d12', 10);
      isoPart(ctx, 0, -14, 1.0, 1.0, 18, '#a16207', '#854d0e', '#991b1b', 11);
      ctx.fillStyle = '#dc2626'; ctx.fillRect(0, -48, 10, 5);
    } else if (key === 'stoneQuarry') {
      isoPart(ctx, -2, 1, 1.6, 1.5, 11, '#78716c', '#57534e', '#64748b', 7);
      isoPart(ctx, 11, 6, 0.6, 0.6, 6, '#94a3b8', '#64748b', '#cbd5e1', 0);
    } else if (key === 'farmhouse' || key === 'bakery' || key === 'granary') {
      isoPart(ctx, -2, 1, 1.6, 1.5, 12, '#92400e', '#78350f', key === 'bakery' ? '#b91c1c' : '#7c2d12', 10);
      isoPart(ctx, 10, 6, 0.7, 0.6, 4, '#eab308', '#ca8a04', '#fef08a', 0);
    } else if (key === 'dwelling' || key === 'woodcutter' || key === 'storehouse') {
      isoPart(ctx, 0, 1, 1.6, 1.6, 12, '#92400e', '#78350f', '#9a3412', 13);
      isoPart(ctx, -9, 6, 0.6, 0.5, 4, '#b45309', '#78350f', '#d97706', 0);
    } else if (key === 'flourMill') {
      isoPart(ctx, 0, 3, 1.3, 1.3, 21, '#92400e', '#78350f', '#a16207', 8);
      ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-14, -24); ctx.lineTo(14, -6); ctx.moveTo(14, -24); ctx.lineTo(-14, -6); ctx.stroke();
    } else if (key === 'ironMine' || key === 'watchtower') {
      isoPart(ctx, 0, 2, 0.9, 0.9, 25, '#78350f', '#451a03', key === 'ironMine' ? '#475569' : '#1e3a8a', 8);
    } else if (key === 'guardhouse' || key === 'defWorkshop') {
      isoPart(ctx, -3, 1, 1.5, 1.4, 11, '#92400e', '#78350f', '#b45309', 8);
      isoPart(ctx, 10, 5, 0.5, 0.5, 13, '#78350f', '#451a03', '#f59e0b', 0);
    } else if (key === 'barracks' || key === 'stables') {
      isoPart(ctx, 0, 2, 1.9, 1.5, 12, '#92400e', '#78350f', '#991b1b', 9);
    } else if (key === 'stronghold' || key === 'armory' || key === 'relicus') {
      isoPart(ctx, 0, 2, 1.5, 1.5, 22, '#64748b', '#475569', key === 'relicus' ? '#0284c7' : '#334155', 6);
    } else if (key === 'drillGround') {
      isoPart(ctx, 0, 2, 2.2, 1.4, 3, '#65a30d', '#4d7c0f', '#84cc16', 0);
      isoPart(ctx, -9, -4, 0.7, 0.7, 9, '#991b1b', '#7f1d1d', '#fef08a', 6);
    } else {
      isoPart(ctx, 0, 2, 1.5, 1.5, 14, '#92400e', '#78350f', '#7c2d12', 9);
    }
    ctx.restore();
  }
  window.openBuildAndYardModal = function(cat) {
    var active = cat || 'civil';
    var ui = openBox('Build Menu (' + active.toUpperCase() + ')');
    var tabs = document.createElement('div');
    Object.assign(tabs.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '8px' });
    ['civil', 'military'].forEach(function(c) {
      var b = document.createElement('button');
      b.textContent = c === 'civil' ? 'Civil Buildings' : 'Military Buildings';
      Object.assign(b.style, {
        padding: '7px', borderRadius: '6px', border: 'none', fontWeight: 'bold',
        background: active === c ? '#d97706' : '#e5e7eb', color: active === c ? '#fff' : '#1f2937'
      });
      b.onclick = function() { window.openBuildAndYardModal(c); };
      tabs.appendChild(b);
    });
    ui.box.appendChild(tabs);

    Object.keys(BUILDINGS).forEach(function(key) {
      var b = BUILDINGS[key];
      if (b.cat !== active || key === 'keep') return;
      var card = document.createElement('div');
      Object.assign(card.style, {
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: '#fffbeb', border: '1px solid #d97706', borderRadius: '8px', padding: '6px', marginBottom: '6px'
      });
      var thumb = document.createElement('canvas'); thumb.width = 50; thumb.height = 50;
      Object.assign(thumb.style, { background: '#e7e5e4', borderRadius: '6px', border: '1px solid #a8a29e' });
      drawBuildingModel(thumb.getContext('2d'), key, 25, 37, 0.85);

      var mid = document.createElement('div');
      Object.assign(mid.style, { flex: '1', padding: '0 8px', fontSize: '11px', color: '#451a03' });
      mid.innerHTML = '<b>' + b.name + '</b> (' + b.w + 'x' + b.h + ')<br>' + b.info;

      var btn = document.createElement('button'); btn.textContent = 'Place';
      Object.assign(btn.style, { background: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 12px', fontWeight: 'bold' });
      btn.onclick = function() {
        ui.m.remove();
        STATE.placing = { key: key, label: b.name, gx: 9, gy: 10, w: b.w, h: b.h };
        STATE.selected = null;
      };
      card.appendChild(thumb); card.appendChild(mid); card.appendChild(btn);
      ui.box.appendChild(card);
    });
  };
  window.goToRealmMap = function(r, btn) {
    STATE.realm = (r || 'verdant').toLowerCase();
    document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
  };
  window.setViewMode = function() {};
  window.openArmyAndHospitalModal = function() { openBox('Army & Barracks').box.innerHTML += '<p style="font-size:12px;">Troops ready in courtyard.</p>'; };
  window.openEconomyOverviewModal = function() { openBox('Kingdom Overview').box.innerHTML += '<p style="font-size:12px;">Buildings placed: ' + STATE.items.length + '</p>'; };
  window.openEquipmentHubModal = function() { openBox('Commanders & Generals').box.innerHTML += '<p style="font-size:12px;">All Commanders ready.</p>'; };
  window.openCoatOfArmsModal = function() { openBox('Coat of Arms').box.innerHTML += '<p style="font-size:12px;">Crimson & Gold Lion</p>'; };
  window.openHeirloomVaultModal = function() { openBox('Heirloom Vault').box.innerHTML += '<p style="font-size:12px;">Relics stored safely.</p>'; };
  window.openAllianceAndFeastModal = function() { openBox('The Twisted Ark').box.innerHTML += '<p style="font-size:12px;">Leader: Sir G of Maltby</p>'; };
  window.openMessagesInboxModal = function() { openBox('Kingdom Mail').box.innerHTML += '<p style="font-size:12px;">No new reports.</p>'; };
  window.openCollectorFestivalModal = function() { openBox('15d Collector Festival').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openAdChampionshipModal = function() { openBox('7d Ad Championship').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openNewRenownCompModal = function() { openBox('Renown Clash').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openKingdomDerbyModal = function() { openBox('Kingdom Derby').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openAllianceMineDigModal = function() { openBox('Royal Mine Dig').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openHorseRaceHubModal = function() { openBox('1v1 Horse Race').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openGrandTournamentModal = function() { openBox('Grand Tournament').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openStormIslandsModal = function() { openBox('Tempest Isles').box.innerHTML += '<p style="font-size:12px;">Active</p>'; };
  window.openCompDetail = function(k) { openBox((k || 'Event').toUpperCase()).box.innerHTML += '<p style="font-size:12px;">Active</p>'; };

  var canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d');
  var drag = false, moved = false, wasPinch = false, pinchDist = 0, lx = 0, ly = 0, BTNS = new Array();
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();

  function toIso(gx, gy) {
    var cx = gx - 12, cy = gy - 12;
    return { x: (cx - cy) * 14 * STATE.zoom + canvas.width / 2 + STATE.camX, y: (cx + cy) * 7 * STATE.zoom + canvas.height / 2 + STATE.camY };
  }
  function toGrid(sx, sy) {
    var dx = (sx - canvas.width / 2 - STATE.camX) / STATE.zoom, dy = (sy - canvas.height / 2 - STATE.camY) / STATE.zoom;
    return { gx: Math.floor(((dx / 14 + dy / 7) / 2) + 12), gy: Math.floor(((dy / 7 - dx / 14) / 2) + 12) };
  }
  function drawDiamond(gx, gy, w, h, fill, stroke) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy), p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h);
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
  }

  function drawWall(gx, gy, w, h, tall, topColor) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy), p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h), lift = tall * STATE.zoom;
    ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift); ctx.fill();
    ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - lift); ctx.lineTo(p2.x, p2.y - lift); ctx.fill();
    ctx.fillStyle = topColor; ctx.beginPath(); ctx.moveTo(p0.x, p0.y - lift); ctx.lineTo(p1.x, p1.y - lift); ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift); ctx.fill();
  }

  function handleTap(px, py) {
    for (var i = 0; i < BTNS.length; i++) { var b = BTNS.at(i); if (Math.hypot(px - b.x, py - b.y) <= b.r) { b.fn(); return; } }
    var g = toGrid(px, py);
    if (STATE.placing) { STATE.placing.gx = Math.max(0, Math.min(24 - STATE.placing.w, g.gx - 2)); STATE.placing.gy = Math.max(0, Math.min(24 - STATE.placing.h, g.gy - 2)); return; }
    STATE.selected = null;
    for (var j = STATE.items.length - 1; j >= 0; j--) {
      var it = STATE.items.at(j);
      if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) { STATE.selected = it; break; }
    }
  }

  canvas.addEventListener('touchstart', function(e) {
    if (e.touches.length >= 2) {
      wasPinch = true; drag = false;
      var t0 = e.touches.item(0), t1 = e.touches.item(1);
      pinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
    } else if (e.touches.length === 1) {
      drag = true; moved = false; wasPinch = false;
      lx = e.touches.item(0).clientX; ly = e.touches.item(0).clientY;
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', function(e) {
    if (e.touches.length >= 2) {
      var t0 = e.touches.item(0), t1 = e.touches.item(1);
      var nd = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      if (pinchDist > 0) STATE.zoom = Math.max(0.32, Math.min(1.6, STATE.zoom * (nd / pinchDist)));
      pinchDist = nd; return;
    }
    if (!drag || wasPinch || e.touches.length !== 1) return;
    var nx = e.touches.item(0).clientX, ny = e.touches.item(0).clientY;
    if (Math.abs(nx - lx) > 5 || Math.abs(ny - ly) > 5) moved = true;
    STATE.camX += nx - lx; STATE.camY += ny - ly; lx = nx; ly = ny;
  }, { passive: true });

  canvas.addEventListener('touchend', function(e) {
    if (e.touches.length === 0) {
      if (!moved && !wasPinch && e.changedTouches.length === 1) {
        handleTap(e.changedTouches.item(0).clientX, e.changedTouches.item(0).clientY);
      }
      drag = false; wasPinch = false; pinchDist = 0;
    }
  });

  function render() {
    var st = REALMS[STATE.realm] || REALMS.verdant;
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawDiamond(-4, -4, 32, 32, '#0369a1', '#38bdf8');
    drawDiamond(0, 0, 24, 24, st.tile, st.line);
    drawWall(0, -1.5, 24, 1.5, 14, '#92400e'); drawWall(-1.5, 0, 1.5, 24, 14, '#92400e');
    drawWall(0, 24, 9, 1.5, 14, '#a16207'); drawWall(15, 24, 9, 1.5, 14, '#a16207'); drawWall(24, 0, 1.5, 24, 14, '#a16207');
    STATE.items.slice().sort(function(a, b) { return (a.gx + a.gy) - (b.gx + b.gy); }).forEach(function(it) {
      drawDiamond(it.gx, it.gy, it.w, it.h, STATE.selected === it ? 'rgba(250,204,21,0.4)' : 'rgba(0,0,0,0.18)', '#fef08a');
      var c = toIso(it.gx + it.w / 2, it.gy + it.h / 2);
      drawBuildingModel(ctx, it.key, c.x, c.y + 4 * STATE.zoom, STATE.zoom * (it.w / 5));
    });
    BTNS = new Array();
    if (STATE.placing) {
      var p = STATE.placing, ok = !isBlocked(p.gx, p.gy, p.w, p.h), pc = toIso(p.gx + p.w / 2, p.gy + p.h / 2);
      drawDiamond(p.gx, p.gy, p.w, p.h, ok ? 'rgba(34,197,94,0.45)' : 'rgba(239,68,68,0.45)', '#fff');
      drawBuildingModel(ctx, p.key, pc.x, pc.y + 4 * STATE.zoom, STATE.zoom * (p.w / 5));
      var okB = { x: pc.x + 36, y: pc.y - 32, r: 21, fn: function() { if (!isBlocked(p.gx, p.gy, p.w, p.h)) { STATE.items.push(p); STATE.placing = null; } } };
      var noB = { x: pc.x - 36, y: pc.y - 32, r: 21, fn: function() { STATE.placing = null; } };
      BTNS.push(okB); BTNS.push(noB);
      ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.arc(okB.x, okB.y, 19, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(noB.x, noB.y, 19, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('✓', okB.x, okB.y + 5); ctx.fillText('✕', noB.x, noB.y + 5);
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();

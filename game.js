(function() {
  'use strict';

  var BUILDINGS = {
    keep:        { cat: 'civil',    w: 6, h: 6,  name: 'Keep',             wood: 0,    stone: 0,    sec: 30,   xp: 10, info: 'Main Fortress & Storage' },
    stoneQuarry: { cat: 'civil',    w: 5, h: 5,  name: 'Stone quarry',     wood: 14,   stone: 0,    sec: 300,  xp: 2,  info: 'Produces Stone (+120/hr)' },
    farmhouse:   { cat: 'civil',    w: 5, h: 5,  name: 'Farmhouse',        wood: 30,   stone: 0,    sec: 300,  xp: 3,  info: 'Produces Food (+180/hr)' },
    dwelling:    { cat: 'civil',    w: 5, h: 5,  name: 'Dwelling',         wood: 20,   stone: 10,   sec: 300,  xp: 3,  info: 'Increases Citizens (+15)' },
    woodcutter:  { cat: 'civil',    w: 5, h: 5,  name: 'Woodcutter',       wood: 0,    stone: 14,   sec: 300,  xp: 2,  info: 'Produces Wood (+120/hr)' },
    storehouse:  { cat: 'civil',    w: 5, h: 5,  name: 'Storehouse',       wood: 65,   stone: 55,   sec: 600,  xp: 5,  info: 'Storage Capacity (+2,000)' },
    bakery:      { cat: 'civil',    w: 5, h: 5,  name: 'Bakery',           wood: 140,  stone: 180,  sec: 900,  xp: 8,  info: 'Reduces Food Consumption (-10%)' },
    flourMill:   { cat: 'civil',    w: 5, h: 5,  name: 'Flour mill',       wood: 220,  stone: 260,  sec: 1200, xp: 10, info: 'Boosts Food Production (+15%)' },
    granary:     { cat: 'civil',    w: 5, h: 5,  name: 'Granary',          wood: 450,  stone: 520,  sec: 1800, xp: 15, info: 'High-Yield Food Farm (+420/hr)' },
    ironMine:    { cat: 'civil',    w: 5, h: 5,  name: 'Iron mine',        wood: 380,  stone: 440,  sec: 1500, xp: 12, info: 'Produces Iron Ore (+95/hr)' },
    guardhouse:  { cat: 'military', w: 6, h: 6,  name: 'Guardhouse',       wood: 45,   stone: 35,   sec: 480,  xp: 4,  info: 'City Watch Agents (+5)' },
    barracks:    { cat: 'military', w: 6, h: 6,  name: 'Barracks',         wood: 50,   stone: 40,   sec: 600,  xp: 5,  info: 'Recruits Soldiers (+10% Speed)' },
    defWorkshop: { cat: 'military', w: 5, h: 5,  name: 'Defense workshop', wood: 85,   stone: 75,   sec: 720,  xp: 6,  info: 'Builds Wall Defense Tools' },
    stables:     { cat: 'military', w: 6, h: 8,  name: 'Stables',          wood: 190,  stone: 160,  sec: 1200, xp: 9,  info: 'Faster Army Travel (+15%)' },
    stronghold:  { cat: 'military', w: 5, h: 5,  name: 'Stronghold',       wood: 240,  stone: 310,  sec: 1500, xp: 11, info: 'Protects Troops From Raids' },
    watchtower:  { cat: 'military', w: 5, h: 5,  name: 'Watchtower',       wood: 150,  stone: 210,  sec: 900,  xp: 7,  info: 'Early Attack Warning (+15%)' },
    drillGround: { cat: 'military', w: 6, h: 10, name: 'Drill ground',     wood: 320,  stone: 280,  sec: 1800, xp: 14, info: 'Increases Recruitment Queue' },
    forge:       { cat: 'military', w: 5, h: 5,  name: 'Forge',            wood: 290,  stone: 340,  sec: 1500, xp: 12, info: 'Forges Commander Gear' },
    relicus:     { cat: 'military', w: 5, h: 5,  name: 'Relicus',          wood: 420,  stone: 480,  sec: 2400, xp: 18, info: 'Fuses Relic Equipment' },
    armory:      { cat: 'military', w: 5, h: 5,  name: 'Armory',           wood: 360,  stone: 410,  sec: 1800, xp: 14, info: 'Stores Equipment (+250 Slots)' }
  };

  var STATE = {
    realm: 'verdant', zoom: 0.65, camX: 0, camY: -20, selected: null, placing: null,
    items: new Array({ key: 'keep', label: 'Keep Lv.1', gx: 9, gy: 2, w: 6, h: 6, endAt: 0 })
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

  function fmtTime(sec) {
    var s = Math.max(0, Math.ceil(sec));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return (h < 10 ? '0' + h : h) + ':' + (m < 10 ? '0' + m : m) + ':' + (r < 10 ? '0' + r : r);
  }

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
    var m = document.createElement('div'); m.id = 'clean-modal';
    Object.assign(m.style, { position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.68)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9500 });
    var box = document.createElement('div');
    Object.assign(box.style, { background: '#f5ebd6', border: '3px solid #6b4423', borderRadius: '10px', padding: '10px', width: '94%', maxWidth: '430px', maxHeight: '80vh', overflowY: 'auto' });
    var head = document.createElement('div');
    Object.assign(head.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#e6d3ad', border: '1px solid #9c6f44', borderRadius: '6px', padding: '6px 10px', marginBottom: '8px' });
    head.innerHTML = '<b style="color:#451a03;font-size:14px;">' + title + '</b>';
    var xBtn = document.createElement('button'); xBtn.textContent = '✕';
    Object.assign(xBtn.style, { background: '#991b1b', color: '#fff', border: '1px solid #fef3c7', borderRadius: '5px', padding: '3px 9px', fontWeight: 'bold' });
    xBtn.onclick = function() { m.remove(); };
    head.appendChild(xBtn); box.appendChild(head); m.appendChild(box); document.body.appendChild(m);
    return { m: m, box: box };
  }
  function drawPrism(ctx, cx, cy, w, d, h, cL, cR, cTop, peak, tudor) {
    var hw = w * 11, hd = d * 5.5;
    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1;
    ctx.fillStyle = cL;
    ctx.beginPath(); ctx.moveTo(cx - hw, cy); ctx.lineTo(cx, cy + hd);
    ctx.lineTo(cx, cy + hd - h); ctx.lineTo(cx - hw, cy - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = cR;
    ctx.beginPath(); ctx.moveTo(cx, cy + hd); ctx.lineTo(cx + hw, cy);
    ctx.lineTo(cx + hw, cy - h); ctx.lineTo(cx, cy + hd - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (tudor) {
      ctx.strokeStyle = '#2d1606'; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.5, cy + hd * 0.5); ctx.lineTo(cx - hw * 0.5, cy + hd * 0.5 - h);
      ctx.moveTo(cx + hw * 0.5, cy + hd * 0.5); ctx.lineTo(cx + hw * 0.5, cy + hd * 0.5 - h);
      ctx.moveTo(cx - hw, cy - h * 0.5); ctx.lineTo(cx, cy + hd - h * 0.5); ctx.lineTo(cx + hw, cy - h * 0.5);
      ctx.stroke();
      ctx.fillStyle = '#fef08a'; ctx.fillRect(cx - hw * 0.35, cy - h * 0.38, 3.5, 4);
      ctx.fillStyle = '#291509'; ctx.fillRect(cx + hw * 0.25, cy + hd * 0.25 - 6, 4, 6);
    }
    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1;
    if (peak > 0) {
      ctx.fillStyle = cTop;
      ctx.beginPath(); ctx.moveTo(cx - hw - 2, cy - h); ctx.lineTo(cx, cy + hd - h + 2);
      ctx.lineTo(cx + hw * 0.35, cy - hd * 0.35 - h - peak); ctx.lineTo(cx - hw * 0.65, cy - hd - h - peak);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#291509';
      ctx.beginPath(); ctx.moveTo(cx, cy + hd - h + 2); ctx.lineTo(cx + hw + 2, cy - h);
      ctx.lineTo(cx + hw * 0.35, cy - hd * 0.35 - h - peak); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = cTop;
      ctx.beginPath(); ctx.moveTo(cx, cy - hd - h); ctx.lineTo(cx + hw, cy - h);
      ctx.lineTo(cx, cy + hd - h); ctx.lineTo(cx - hw, cy - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  function drawBuildingModel(ctx, key, cx, cy, z, underBuild) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z);
    if (key === 'keep') {
      drawPrism(ctx, 0, 5, 2.6, 2.6, 11, '#6b6661', '#4a4642', '#8c8680', 0, false);
      drawPrism(ctx, -18, 2, 0.6, 0.6, 17, '#78716c', '#57534e', '#7f1d1d', 7, false);
      drawPrism(ctx, 18, 2, 0.6, 0.6, 17, '#78716c', '#57534e', '#7f1d1d', 7, false);
      drawPrism(ctx, 0, -3, 1.8, 1.8, 17, '#a88456', '#6e5435', '#7f1d1d', 11, true);
      drawPrism(ctx, 0, -15, 0.9, 0.9, 19, '#bfa074', '#7c5e3c', '#991b1b', 13, true);
      ctx.fillStyle = '#dc2626'; ctx.fillRect(0, -53, 12, 6);
    } else if (key === 'stoneQuarry') {
      drawPrism(ctx, -3, 1, 1.5, 1.4, 11, '#855834', '#57371d', '#57534e', 7, true);
      drawPrism(ctx, 10, 6, 0.6, 0.6, 6, '#9ca3af', '#6b7280', '#d1d5db', 0, false);
      drawPrism(ctx, 14, 3, 0.4, 0.4, 4, '#6b7280', '#4b5563', '#9ca3af', 0, false);
    } else if (key === 'farmhouse' || key === 'bakery' || key === 'granary') {
      drawPrism(ctx, -3, 1, 1.5, 1.4, 11, '#966842', '#614025', key === 'bakery' ? '#991b1b' : '#654321', 11, true);
      drawPrism(ctx, 10, 6, 0.7, 0.6, 4, '#d97706', '#b45309', '#facc15', 0, false);
    } else if (key === 'dwelling' || key === 'woodcutter' || key === 'storehouse') {
      drawPrism(ctx, 0, 1, 1.5, 1.5, 12, '#a87c51', '#6e4e30', '#7c2d12', 14, true);
      drawPrism(ctx, -10, 6, 0.6, 0.5, 4, '#92400e', '#5c2409', '#b45309', 0, false);
    } else if (key === 'flourMill') {
      drawPrism(ctx, 0, 3, 1.2, 1.2, 22, '#78716c', '#57534e', '#7c2d12', 9, true);
      ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(-16, -27); ctx.lineTo(16, -5); ctx.moveTo(16, -27); ctx.lineTo(-16, -5); ctx.stroke();
    } else if (key === 'ironMine' || key === 'watchtower') {
      drawPrism(ctx, 0, 2, 0.9, 0.9, 25, '#6b6661', '#44403c', key === 'ironMine' ? '#334155' : '#1e3a8a', 10, true);
    } else if (key === 'guardhouse' || key === 'defWorkshop') {
      drawPrism(ctx, -3, 1, 1.5, 1.4, 11, '#966842', '#614025', '#9a3412', 9, true);
      drawPrism(ctx, 10, 5, 0.5, 0.5, 13, '#78350f', '#451a03', '#d97706', 0, false);
    } else if (key === 'barracks' || key === 'stables') {
      drawPrism(ctx, 0, 2, 1.9, 1.5, 12, '#855834', '#57371d', '#7f1d1d', 10, true);
    } else if (key === 'stronghold' || key === 'armory' || key === 'relicus') {
      drawPrism(ctx, 0, 2, 1.5, 1.5, 22, '#57534e', '#3f3b37', key === 'relicus' ? '#0284c7' : '#334155', 8, true);
    } else if (key === 'drillGround') {
      drawPrism(ctx, 0, 2, 2.2, 1.4, 3, '#4d7c0f', '#365314', '#65a30d', 0, false);
      drawPrism(ctx, -9, -4, 0.7, 0.7, 9, '#7f1d1d', '#450a0a', '#f59e0b', 6, true);
    } else {
      drawPrism(ctx, 0, 2, 1.5, 1.5, 14, '#855834', '#57371d', '#7c2d12', 9, true);
    }
    if (underBuild) {
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.6;
      ctx.strokeRect(-18, -26, 36, 32);
      ctx.beginPath(); ctx.moveTo(-18, -26); ctx.lineTo(18, 6); ctx.moveTo(18, -26); ctx.lineTo(-18, 6); ctx.stroke();
    }
    ctx.restore();
  }
  function syncActionBar() {
    var old = document.getElementById('place-dock-bar');
    if (old) old.remove();
    var bar = document.createElement('div'); bar.id = 'place-dock-bar';
    Object.assign(bar.style, {
      position: 'fixed', bottom: '56px', left: '50%', transform: 'translateX(-50%)',
      display: 'flex', gap: '8px', alignItems: 'center', background: 'rgba(28,18,8,0.94)',
      border: '2px solid #d97706', borderRadius: '999px', padding: '7px 14px', zIndex: 9400
    });
    if (STATE.placing) {
      var p = STATE.placing;
      var noBtn = document.createElement('button'); noBtn.textContent = '✕ Cancel';
      Object.assign(noBtn.style, { background: '#b91c1c', color: '#fff', border: 'none', borderRadius: '999px', padding: '8px 13px', fontWeight: 'bold', fontSize: '12px' });
      noBtn.onclick = function() {
        if (p.origItem) { p.origItem.gx = p.origGx; p.origItem.gy = p.origGy; STATE.items.push(p.origItem); }
        STATE.placing = null; syncActionBar();
      };
      var okBtn = document.createElement('button'); okBtn.textContent = p.origItem ? '✓ Confirm Move' : '✓ Confirm Build';
      Object.assign(okBtn.style, { background: '#4d9e19', color: '#fff', border: 'none', borderRadius: '999px', padding: '8px 15px', fontWeight: 'bold', fontSize: '12px' });
      okBtn.onclick = function() {
        if (isBlocked(p.gx, p.gy, p.w, p.h)) return;
        if (p.origItem) { p.origItem.gx = p.gx; p.origItem.gy = p.gy; STATE.items.push(p.origItem); STATE.selected = p.origItem; }
        else { STATE.items.push({ key: p.key, label: p.label + ' Lv.1', gx: p.gx, gy: p.gy, w: p.w, h: p.h, endAt: Date.now() + (p.sec * 1000) }); }
        STATE.placing = null; syncActionBar();
      };
      bar.appendChild(noBtn); bar.appendChild(okBtn); document.body.appendChild(bar);
    } else if (STATE.selected) {
      var sel = STATE.selected;
      var mvBtn = document.createElement('button'); mvBtn.textContent = '✥ Move';
      Object.assign(mvBtn.style, { background: '#d97706', color: '#fff', border: 'none', borderRadius: '999px', padding: '8px 14px', fontWeight: 'bold', fontSize: '12px' });
      mvBtn.onclick = function() {
        STATE.items = STATE.items.filter(function(x) { return x !== sel; });
        STATE.placing = { key: sel.key, label: sel.label, gx: sel.gx, gy: sel.gy, w: sel.w, h: sel.h, origItem: sel, origGx: sel.gx, origGy: sel.gy };
        STATE.selected = null; syncActionBar();
      };
      bar.appendChild(mvBtn);
      if (sel.endAt > Date.now()) {
        var skBtn = document.createElement('button'); skBtn.textContent = '⚡ Skip';
        Object.assign(skBtn.style, { background: '#4d9e19', color: '#fff', border: 'none', borderRadius: '999px', padding: '8px 14px', fontWeight: 'bold', fontSize: '12px' });
        skBtn.onclick = function() { window.openSkipModal(sel); };
        bar.appendChild(skBtn);
      }
      var clBtn = document.createElement('button'); clBtn.textContent = '✕';
      Object.assign(clBtn.style, { background: '#57534e', color: '#fff', border: 'none', borderRadius: '999px', padding: '8px 11px', fontWeight: 'bold', fontSize: '12px' });
      clBtn.onclick = function() { STATE.selected = null; syncActionBar(); };
      bar.appendChild(clBtn); document.body.appendChild(bar);
    }
  }

  window.openSkipModal = function(item) {
    var rem = Math.max(0, Math.ceil((item.endAt - Date.now()) / 1000));
    if (rem <= 0) { item.endAt = 0; syncActionBar(); return; }
    var ui = openBox('Under Construction: ' + item.label + ' (' + fmtTime(rem) + ')');
    var row = document.createElement('div');
    Object.assign(row.style, { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '8px' });
    new Array({ l: '1m', s: 60 }, { l: '5m', s: 300 }, { l: '10m', s: 600 }, { l: '30m', s: 1800 }).forEach(function(sk) {
      var b = document.createElement('button'); b.textContent = '-' + sk.l;
      Object.assign(b.style, { background: '#fef3c7', border: '1.5px solid #b45309', borderRadius: '6px', padding: '8px', fontWeight: 'bold', color: '#451a03' });
      b.onclick = function() { item.endAt -= sk.s * 1000; if (Date.now() >= item.endAt) { item.endAt = 0; ui.m.remove(); syncActionBar(); } else window.openSkipModal(item); };
      row.appendChild(b);
    });
    ui.box.appendChild(row);
    var fin = document.createElement('button'); fin.textContent = '🔨 Instant Finish (Skip All)';
    Object.assign(fin.style, { width: '100%', background: '#4d9e19', color: '#fff', border: '2px solid #2b5e0b', borderRadius: '6px', padding: '10px', fontWeight: 'bold' });
    fin.onclick = function() { item.endAt = 0; ui.m.remove(); syncActionBar(); };
    ui.box.appendChild(fin);
  };

  window.openBuildAndYardModal = function(cat) {
    var active = cat || 'civil';
    var ui = openBox('Build menu — ' + (active === 'civil' ? 'Civil' : 'Military'));
    var tabs = document.createElement('div');
    Object.assign(tabs.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '8px' });
    new Array('civil', 'military').forEach(function(c) {
      var b = document.createElement('button'); b.textContent = c === 'civil' ? 'Civil' : 'Military';
      Object.assign(b.style, { padding: '7px', borderRadius: '6px', border: '1px solid #9c6f44', fontWeight: 'bold', background: active === c ? '#b45309' : '#e6d3ad', color: active === c ? '#fff' : '#451a03' });
      b.onclick = function() { window.openBuildAndYardModal(c); }; tabs.appendChild(b);
    });
    ui.box.appendChild(tabs);

    Object.keys(BUILDINGS).forEach(function(key) {
      var b = BUILDINGS[key]; if (b.cat !== active || key === 'keep') return;
      var card = document.createElement('div');
      Object.assign(card.style, { background: '#efe2c6', border: '1.5px solid #a67c52', borderRadius: '8px', padding: '6px', marginBottom: '7px' });
      var topBar = document.createElement('div');
      Object.assign(topBar.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #cbb286', paddingBottom: '3px', marginBottom: '5px', fontSize: '12px', color: '#3b200d' });
      topBar.innerHTML = '<b>' + b.name + '</b><span style="background:#d97706;color:#fff;border-radius:99px;padding:0 6px;font-size:10px;font-weight:bold;">i</span>';
      topBar.onclick = function() { openBox(b.name).box.innerHTML += '<p style="font-size:12px;">' + b.info + '<br>Footprint: ' + b.w + 'x' + b.h + '</p>'; };
      card.appendChild(topBar);
      var row = document.createElement('div');
      Object.assign(row.style, { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' });
      var thumb = document.createElement('canvas'); thumb.width = 56; thumb.height = 56;
      Object.assign(thumb.style, { background: '#dfd0b0', borderRadius: '6px', border: '1px solid #a67c52', flexShrink: '0' });
      drawBuildingModel(thumb.getContext('2d'), key, 28, 42, 0.9, false);
      var stats = document.createElement('div');
      Object.assign(stats.style, { flex: '1', fontSize: '11px', color: '#3b200d', lineHeight: '1.45' });
      stats.innerHTML = '🪵 ' + b.wood + ' &nbsp; 🪨 ' + b.stone + ' &nbsp; ⊞ ' + b.w + 'x' + b.h + '<br>⏳ ' + fmtTime(b.sec) + ' &nbsp; ⭐ +' + b.xp + ' XP';
      var btn = document.createElement('button'); btn.innerHTML = '🔨<br>Build';
      Object.assign(btn.style, { background: '#4d9e19', color: '#fff', border: '2px solid #2b5e0b', borderRadius: '7px', padding: '6px 12px', fontWeight: 'bold', fontSize: '11px', lineHeight: '1.15' });
      btn.onclick = function() { ui.m.remove(); STATE.placing = { key: key, label: b.name, gx: 9, gy: 10, w: b.w, h: b.h, sec: b.sec }; STATE.selected = null; syncActionBar(); };
      row.appendChild(thumb); row.appendChild(stats); row.appendChild(btn); card.appendChild(row); ui.box.appendChild(card);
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
  var drag = false, moved = false, wasPinch = false, pinchDist = 0, lx = 0, ly = 0;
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
    var g = toGrid(px, py);
    if (STATE.placing) {
      STATE.placing.gx = Math.max(0, Math.min(24 - STATE.placing.w, g.gx - Math.floor(STATE.placing.w / 2)));
      STATE.placing.gy = Math.max(0, Math.min(24 - STATE.placing.h, g.gy - Math.floor(STATE.placing.h / 2)));
      return;
    }
    STATE.selected = null;
    for (var j = STATE.items.length - 1; j >= 0; j--) {
      var it = STATE.items.at(j);
      if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) {
        STATE.selected = it;
        break;
      }
    }
    syncActionBar();
  }

  canvas.addEventListener('touchstart', function(e) {
    if (e.touches.length >= 2) { wasPinch = true; drag = false; var t0 = e.touches.item(0), t1 = e.touches.item(1); pinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY); }
    else if (e.touches.length === 1) { drag = true; moved = false; wasPinch = false; lx = e.touches.item(0).clientX; ly = e.touches.item(0).clientY; }
  }, { passive: true });

  canvas.addEventListener('touchmove', function(e) {
    if (e.touches.length >= 2) { var t0 = e.touches.item(0), t1 = e.touches.item(1); var nd = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY); if (pinchDist > 0) STATE.zoom = Math.max(0.32, Math.min(1.6, STATE.zoom * (nd / pinchDist))); pinchDist = nd; return; }
    if (!drag || wasPinch || e.touches.length !== 1) return;
    var nx = e.touches.item(0).clientX, ny = e.touches.item(0).clientY;
    if (Math.abs(nx - lx) > 5 || Math.abs(ny - ly) > 5) moved = true;
    STATE.camX += nx - lx; STATE.camY += ny - ly; lx = nx; ly = ny;
  }, { passive: true });

  canvas.addEventListener('touchend', function(e) {
    if (e.touches.length === 0) { if (!moved && !wasPinch && e.changedTouches.length === 1) handleTap(e.changedTouches.item(0).clientX, e.changedTouches.item(0).clientY); drag = false; wasPinch = false; pinchDist = 0; }
  });

  function render() {
    var st = REALMS[STATE.realm] || REALMS.verdant, now = Date.now();
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawDiamond(-4, -4, 32, 32, '#0369a1', '#38bdf8');
    drawDiamond(0, 0, 24, 24, st.tile, st.line);
    drawWall(0, -1.5, 24, 1.5, 14, '#92400e'); drawWall(-1.5, 0, 1.5, 24, 14, '#92400e');
    drawWall(0, 24, 9, 1.5, 14, '#a16207'); drawWall(15, 24, 9, 1.5, 14, '#a16207'); drawWall(24, 0, 1.5, 24, 14, '#a16207');
    STATE.items.slice().sort(function(a, b) { return (a.gx + a.gy) - (b.gx + b.gy); }).forEach(function(it) {
      if (it.endAt > 0 && now >= it.endAt) { it.endAt = 0; syncActionBar(); }
      var building = it.endAt > now;
      drawDiamond(it.gx, it.gy, it.w, it.h, STATE.selected === it ? 'rgba(250,204,21,0.35)' : 'rgba(0,0,0,0.16)', '#fef08a');
      var c = toIso(it.gx + it.w / 2, it.gy + it.h / 2);
      drawBuildingModel(ctx, it.key, c.x, c.y + 4 * STATE.zoom, STATE.zoom * (it.w / 5), building);
      if (building) {
        ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(c.x - 36, c.y - 36 * STATE.zoom, 72, 16);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('🔨 ' + fmtTime((it.endAt - now) / 1000), c.x, c.y - 36 * STATE.zoom + 12);
      }
    });
    if (STATE.placing) {
      var p = STATE.placing, ok = !isBlocked(p.gx, p.gy, p.w, p.h), pc = toIso(p.gx + p.w / 2, p.gy + p.h / 2);
      drawDiamond(p.gx, p.gy, p.w, p.h, ok ? 'rgba(34,197,94,0.45)' : 'rgba(239,68,68,0.45)', '#fff');
      drawBuildingModel(ctx, p.key, pc.x, pc.y + 4 * STATE.zoom, STATE.zoom * (p.w / 5), false);
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();

(function() {
  'use strict';

  var BUILDINGS = {
    keep:        { cat: 'civil',    w: 6, h: 6,  name: 'Keep',             wood: 0,   stone: 0,   sec: 30,   xp: 10, info: 'Main Fortress' },
    stoneQuarry: { cat: 'civil',    w: 5, h: 5,  name: 'Stone quarry',     wood: 14,  stone: 0,   sec: 300,  xp: 2,  info: 'Produces Stone' },
    farmhouse:   { cat: 'civil',    w: 5, h: 5,  name: 'Farmhouse',        wood: 30,  stone: 0,   sec: 300,  xp: 3,  info: 'Produces Food' },
    dwelling:    { cat: 'civil',    w: 5, h: 5,  name: 'Dwelling',         wood: 20,  stone: 10,  sec: 300,  xp: 3,  info: 'Increases Citizens' },
    woodcutter:  { cat: 'civil',    w: 5, h: 5,  name: 'Woodcutter',       wood: 0,   stone: 14,  sec: 300,  xp: 2,  info: 'Produces Wood' },
    storehouse:  { cat: 'civil',    w: 5, h: 5,  name: 'Storehouse',       wood: 65,  stone: 55,  sec: 600,  xp: 5,  info: 'Storage Capacity' },
    bakery:      { cat: 'civil',    w: 5, h: 5,  name: 'Bakery',           wood: 140, stone: 180, sec: 900,  xp: 8,  info: 'Saves Food' },
    flourMill:   { cat: 'civil',    w: 5, h: 5,  name: 'Flour mill',       wood: 220, stone: 260, sec: 1200, xp: 10, info: 'Boosts Food' },
    granary:     { cat: 'civil',    w: 5, h: 5,  name: 'Granary',          wood: 450, stone: 520, sec: 1800, xp: 15, info: 'High-Yield Farm' },
    ironMine:    { cat: 'civil',    w: 5, h: 5,  name: 'Iron mine',        wood: 380, stone: 440, sec: 1500, xp: 12, info: 'Produces Iron' },
    guardhouse:  { cat: 'military', w: 6, h: 6,  name: 'Guardhouse',       wood: 45,  stone: 35,  sec: 480,  xp: 4,  info: 'City Watch' },
    barracks:    { cat: 'military', w: 6, h: 6,  name: 'Barracks',         wood: 50,  stone: 40,  sec: 600,  xp: 5,  info: 'Recruits Soldiers' },
    defWorkshop: { cat: 'military', w: 5, h: 5,  name: 'Defense workshop', wood: 85,  stone: 75,  sec: 720,  xp: 6,  info: 'Wall Tools' },
    stables:     { cat: 'military', w: 6, h: 8,  name: 'Stables',          wood: 190, stone: 160, sec: 1200, xp: 9,  info: 'Faster Travel' },
    stronghold:  { cat: 'military', w: 5, h: 5,  name: 'Stronghold',       wood: 240, stone: 310, sec: 1500, xp: 11, info: 'Troop Bunker' },
    watchtower:  { cat: 'military', w: 5, h: 5,  name: 'Watchtower',       wood: 150, stone: 210, sec: 900,  xp: 7,  info: 'Early Warning' },
    drillGround: { cat: 'military', w: 6, h: 10, name: 'Drill ground',     wood: 320, stone: 280, sec: 1800, xp: 14, info: 'Army Queue' },
    forge:       { cat: 'military', w: 5, h: 5,  name: 'Forge',            wood: 290, stone: 340, sec: 1500, xp: 12, info: 'Forges Gear' },
    relicus:     { cat: 'military', w: 5, h: 5,  name: 'Relicus',          wood: 420, stone: 480, sec: 2400, xp: 18, info: 'Relic Fusion' },
    armory:      { cat: 'military', w: 5, h: 5,  name: 'Armory',           wood: 360, stone: 410, sec: 1800, xp: 14, info: 'Gear Vault' }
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

  var STATE = {
    realm: 'verdant',
    zoom: 0.65,
    camX: 0,
    camY: -20,
    selected: null,
    placing: null,
    items: new Array({ key: 'keep', name: 'Keep', lv: 1, gx: 9, gy: 2, w: 6, h: 6, endAt: 0 })
  };

  function fmtTime(sec) {
    var s = Math.max(0, Math.ceil(sec));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    return (h < 10 ? '0' + h : h) + ':' + (m < 10 ? '0' + m : m) + ':' + (r < 10 ? '0' + r : r);
  }

  function isBlocked(gx, gy, w, h) {
    if (gx < 0 || gy < 0 || (gx + w) > 24 || (gy + h) > 24) return true;
    for (var i = 0; i < STATE.items.length; i++) {
      var it = STATE.items.at(i);
      if (gx < (it.gx + it.w) && (gx + w) > it.gx && gy < (it.gy + it.h) && (gy + h) > it.gy) return true;
    }
    return false;
  }

  function openBox(title) {
    var old = document.getElementById('clean-modal');
    if (old) old.remove();
    var m = document.createElement('div');
    m.id = 'clean-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.72);display:flex;align-items:center;justify-content:center;z-index:9999;touch-action:auto;';
    m.onclick = function(e) { if (e.target === m) m.remove(); };
    var box = document.createElement('div');
    box.style.cssText = 'background:#f5ebd6;border:3px solid #6b4423;border-radius:10px;padding:10px;width:94%;max-width:430px;max-height:78vh;overflow-y:auto;position:relative;z-index:10000;';
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#e6d3ad;border:1px solid #9c6f44;border-radius:6px;padding:6px 10px;margin-bottom:8px;';
    head.innerHTML = '<b style="color:#451a03;font-size:14px;">' + title + '</b>';
    var xBtn = document.createElement('button');
    xBtn.type = 'button';
    xBtn.textContent = '✕';
    xBtn.style.cssText = 'background:#991b1b;color:#fff;border:1.5px solid #fef3c7;border-radius:6px;padding:5px 12px;font-weight:bold;font-size:14px;';
    function closeMe(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      m.remove();
    }
    xBtn.onclick = closeMe;
    xBtn.ontouchend = closeMe;
    head.appendChild(xBtn);
    box.appendChild(head);
    m.appendChild(box);
    document.body.appendChild(m);
    return { m: m, box: box };
  }
  function drawPrism(ctx, cx, cy, w, d, h, cL, cR, cTop, peak, style) {
    var hw = w * 14, hd = d * 7;
    ctx.strokeStyle = '#1c1208';
    ctx.lineWidth = 1.1;
    ctx.fillStyle = cL;
    ctx.beginPath();
    ctx.moveTo(cx - hw, cy);
    ctx.lineTo(cx, cy + hd);
    ctx.lineTo(cx, cy + hd - h);
    ctx.lineTo(cx - hw, cy - h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = cR;
    ctx.beginPath();
    ctx.moveTo(cx, cy + hd);
    ctx.lineTo(cx + hw, cy);
    ctx.lineTo(cx + hw, cy - h);
    ctx.lineTo(cx, cy + hd - h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (style === 'tudor' || style === 'stone') {
      ctx.strokeStyle = style === 'tudor' ? '#2d1606' : '#334155';
      ctx.lineWidth = style === 'tudor' ? 1.4 : 0.85;
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.5, cy + hd * 0.5);
      ctx.lineTo(cx - hw * 0.5, cy + hd * 0.5 - h);
      ctx.moveTo(cx + hw * 0.5, cy + hd * 0.5);
      ctx.lineTo(cx + hw * 0.5, cy + hd * 0.5 - h);
      ctx.moveTo(cx - hw, cy - h * 0.48);
      ctx.lineTo(cx, cy + hd - h * 0.48);
      ctx.lineTo(cx + hw, cy - h * 0.48);
      if (style === 'tudor') {
        ctx.moveTo(cx - hw, cy - h);
        ctx.lineTo(cx - hw * 0.5, cy + hd * 0.5 - h * 0.48);
        ctx.moveTo(cx, cy + hd - h);
        ctx.lineTo(cx + hw * 0.5, cy + hd * 0.5 - h * 0.48);
      }
      ctx.stroke();
      if (h >= 11 && hw >= 12) {
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#1c1208';
        ctx.lineWidth = 0.7;
        ctx.fillRect(cx - hw * 0.62, cy + hd * 0.3 - h * 0.68, 4.5, 4.5);
        ctx.strokeRect(cx - hw * 0.62, cy + hd * 0.3 - h * 0.68, 4.5, 4.5);
        ctx.fillRect(cx + hw * 0.42, cy + hd * 0.25 - h * 0.68, 4.5, 4.5);
        ctx.strokeRect(cx + hw * 0.42, cy + hd * 0.25 - h * 0.68, 4.5, 4.5);
      }
      if (h >= 12 && hw >= 14) {
        ctx.fillStyle = '#291509';
        ctx.fillRect(cx + hw * 0.14, cy + hd * 0.36 - 8, 5.5, 8);
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(cx + hw * 0.14, cy + hd * 0.36 - 8, 5.5, 8);
      }
    }

    ctx.strokeStyle = '#1c1208';
    ctx.lineWidth = 1.1;
    ctx.fillStyle = cTop;
    ctx.beginPath();
    if (peak > 0) {
      ctx.moveTo(cx - hw - 2.5, cy - h);
      ctx.lineTo(cx, cy + hd - h + 2.5);
      ctx.lineTo(cx + hw * 0.35, cy - hd * 0.35 - h - peak);
      ctx.lineTo(cx - hw * 0.65, cy - hd - h - peak);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#291509';
      ctx.beginPath();
      ctx.moveTo(cx, cy + hd - h + 2.5);
      ctx.lineTo(cx + hw + 2.5, cy - h);
      ctx.lineTo(cx + hw * 0.35, cy - hd * 0.35 - h - peak);
    } else {
      ctx.moveTo(cx, cy - hd - h);
      ctx.lineTo(cx + hw, cy - h);
      ctx.lineTo(cx, cy + hd - h);
      ctx.lineTo(cx - hw, cy - h);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  function drawSmoke(ctx, x, y) {
    var t = Date.now() / 420;
    for (var strand = 0; strand < 2; strand++) {
      ctx.beginPath();
      ctx.strokeStyle = strand === 0 ? 'rgba(241,245,249,0.52)' : 'rgba(203,213,225,0.34)';
      ctx.lineWidth = strand === 0 ? 2.6 : 1.8;
      ctx.lineCap = 'round';
      for (var step = 0; step <= 18; step++) {
        var frac = step / 18;
        var wave = Math.sin(t + frac * 5.5 + strand * 1.8) * (1.2 + frac * 4.5);
        var px = x + (strand === 0 ? -1 : 1.5) + wave;
        var py = y - frac * 24;
        if (step === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }
  function drawBuildingModel(ctx, key, cx, cy, z, underBuild) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(z * 1.36, z * 1.36);
    if (key === 'keep') {
      drawPrism(ctx, 0, 8, 3.6, 3.6, 15, '#6b6661', '#4a4642', '#8c8680', 0, 'stone');
      drawPrism(ctx, -33, 4, 0.75, 0.75, 25, '#78716c', '#57534e', '#7f1d1d', 11, 'stone');
      drawPrism(ctx, 33, 4, 0.75, 0.75, 25, '#78716c', '#57534e', '#7f1d1d', 11, 'stone');
      drawPrism(ctx, 0, -14, 0.75, 0.75, 26, '#78716c', '#57534e', '#7f1d1d', 11, 'stone');
      drawPrism(ctx, 0, 18, 1.0, 0.7, 14, '#57534e', '#3f3b37', '#78716c', 0, 'stone');
      drawPrism(ctx, 0, -4, 2.4, 2.4, 22, '#a88456', '#6e5435', '#7f1d1d', 16, 'tudor');
      drawPrism(ctx, 0, -20, 1.2, 1.2, 24, '#bfa074', '#7c5e3c', '#991b1b', 17, 'tudor');
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -60);
      ctx.lineTo(0, -72);
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, -72, 17, 7.5);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(3, -70, 4.5, 3.5);
    } else if (key === 'stoneQuarry') {
      drawPrism(ctx, -8, 3, 2.2, 2.1, 16, '#78716c', '#57534e', '#475569', 11, 'tudor');
      drawPrism(ctx, 20, 10, 1.1, 1.0, 9, '#9ca3af', '#6b7280', '#e5e7eb', 0, 'stone');
      drawPrism(ctx, 25, 4, 0.7, 0.7, 6, '#6b7280', '#4b5563', '#9ca3af', 0, 'stone');
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(8, 5);
      ctx.lineTo(8, -20);
      ctx.lineTo(23, -12);
      ctx.stroke();
    } else if (key === 'farmhouse') {
      drawPrism(ctx, -8, 3, 2.2, 2.1, 15, '#966842', '#614025', '#854d0e', 15, 'tudor');
      drawPrism(ctx, -17, -9, 0.45, 0.45, 20, '#78716c', '#57534e', '#334155', 0, 'stone');
      drawPrism(ctx, 20, 9, 1.2, 1.1, 7, '#eab308', '#ca8a04', '#fef08a', 0, '');
      drawSmoke(ctx, -17, -30);
    } else if (key === 'dwelling') {
      drawPrism(ctx, 0, 5, 2.7, 2.6, 17, '#e7d5b8', '#c4ae8c', '#7c2d12', 18, 'tudor');
      drawPrism(ctx, -14, -11, 1.0, 1.0, 12, '#e7d5b8', '#c4ae8c', '#991b1b', 11, 'tudor');
      drawPrism(ctx, 17, -8, 0.4, 0.4, 21, '#78716c', '#57534e', '#334155', 0, 'stone');
      drawSmoke(ctx, 17, -30);
    } else if (key === 'woodcutter') {
      drawPrism(ctx, -8, 3, 2.1, 2.0, 15, '#78350f', '#451a03', '#5c2409', 14, 'tudor');
      drawPrism(ctx, 20, 9, 1.1, 0.9, 6, '#b45309', '#78350f', '#d97706', 0, '');
      drawPrism(ctx, 14, 15, 1.0, 0.8, 5, '#92400e', '#5c2409', '#b45309', 0, '');
    } else if (key === 'storehouse') {
      drawPrism(ctx, 0, 5, 3.0, 2.8, 17, '#855834', '#57371d', '#4a3520', 14, 'tudor');
      drawPrism(ctx, 22, 12, 0.7, 0.7, 7, '#b45309', '#78350f', '#f59e0b', 0, '');
    } else if (key === 'bakery') {
      drawPrism(ctx, -6, 4, 2.5, 2.4, 16, '#b91c1c', '#7f1d1d', '#451a03', 15, 'tudor');
      drawPrism(ctx, 18, -7, 0.55, 0.55, 26, '#78716c', '#57534e', '#334155', 0, 'stone');
      drawSmoke(ctx, 18, -34);
    } else if (key === 'flourMill') {
      drawPrism(ctx, -4, 5, 1.8, 1.8, 31, '#78716c', '#57534e', '#7c2d12', 13, 'stone');
      drawPrism(ctx, 19, 11, 0.9, 0.8, 6, '#d97706', '#b45309', '#fef3c7', 0, '');
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(-28, -38);
      ctx.lineTo(20, -6);
      ctx.moveTo(20, -38);
      ctx.lineTo(-28, -6);
      ctx.stroke();
    } else if (key === 'granary') {
      drawPrism(ctx, -11, 5, 1.6, 1.6, 27, '#a88456', '#6e5435', '#92400e', 14, 'tudor');
      drawPrism(ctx, 14, 7, 1.5, 1.5, 21, '#a88456', '#6e5435', '#b45309', 12, 'tudor');
    } else if (key === 'ironMine') {
      drawPrism(ctx, -8, 4, 2.1, 2.0, 16, '#475569', '#334155', '#1e293b', 12, 'stone');
      drawPrism(ctx, 18, 9, 1.1, 1.1, 10, '#334155', '#0f172a', '#64748b', 0, '');
    } else if (key === 'guardhouse') {
      drawPrism(ctx, -6, 4, 2.6, 2.6, 17, '#966842', '#614025', '#9a3412', 14, 'tudor');
      drawPrism(ctx, 22, 8, 0.7, 0.7, 22, '#78350f', '#451a03', '#f59e0b', 0, 'tudor');
    } else if (key === 'barracks') {
      drawPrism(ctx, 0, 5, 3.4, 3.0, 18, '#855834', '#57371d', '#991b1b', 15, 'tudor');
      drawPrism(ctx, 0, -12, 1.4, 1.4, 13, '#a88456', '#6e5435', '#b91c1c', 10, 'tudor');
    } else if (key === 'defWorkshop') {
      drawPrism(ctx, -5, 4, 2.5, 2.4, 16, '#7c5334', '#4d311c', '#b45309', 12, 'tudor');
      drawPrism(ctx, 20, 11, 0.9, 0.9, 8, '#57534e', '#292524', '#94a3b8', 0, 'stone');
    } else if (key === 'stables') {
      drawPrism(ctx, 0, 6, 3.8, 3.0, 16, '#92400e', '#5c2409', '#78350f', 14, 'tudor');
      drawPrism(ctx, 24, 12, 1.1, 1.0, 7, '#eab308', '#ca8a04', '#fef08a', 0, '');
    } else if (key === 'stronghold') {
      drawPrism(ctx, 0, 5, 2.7, 2.7, 29, '#57534e', '#3f3b37', '#334155', 8, 'stone');
      drawPrism(ctx, 0, -23, 1.5, 1.5, 11, '#64748b', '#475569', '#1e293b', 9, 'stone');
    } else if (key === 'watchtower') {
      drawPrism(ctx, 0, 5, 1.7, 1.7, 38, '#6b6661', '#44403c', '#1e3a8a', 14, 'stone');
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-3.5, -32, 7, 5.5);
    } else if (key === 'drillGround') {
      drawPrism(ctx, 0, 7, 4.2, 3.2, 3, '#4d7c0f', '#365314', '#65a30d', 0, '');
      drawPrism(ctx, -22, -7, 1.2, 1.2, 14, '#991b1b', '#7f1d1d', '#f59e0b', 9, 'tudor');
      drawPrism(ctx, 20, 5, 0.8, 0.8, 10, '#b45309', '#78350f', '#fde68a', 0, '');
    } else if (key === 'forge') {
      drawPrism(ctx, -5, 4, 2.4, 2.4, 17, '#57534e', '#292524', '#9a3412', 12, 'stone');
      drawPrism(ctx, 18, -8, 0.7, 0.7, 26, '#44403c', '#1c1917', '#ea580c', 0, 'stone');
      drawSmoke(ctx, 18, -35);
    } else if (key === 'relicus') {
      drawPrism(ctx, 0, 5, 2.6, 2.6, 20, '#cbd5e1', '#94a3b8', '#0284c7', 13, 'stone');
      drawPrism(ctx, 0, -15, 1.3, 1.3, 13, '#38bdf8', '#0369a1', '#eab308', 10, '');
    } else if (key === 'armory') {
      drawPrism(ctx, 0, 5, 2.7, 2.7, 22, '#475569', '#1e293b', '#7f1d1d', 12, 'stone');
      drawPrism(ctx, 20, 12, 0.7, 0.7, 7, '#57534e', '#292524', '#facc15', 0, '');
    }
    if (underBuild) {
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.strokeRect(-28, -36, 56, 44);
      ctx.beginPath();
      ctx.moveTo(-28, -36);
      ctx.lineTo(28, 8);
      ctx.moveTo(28, -36);
      ctx.lineTo(-28, 8);
      ctx.stroke();
    }
    ctx.restore();
  }
  function syncActionBar() {
    var old = document.getElementById('place-dock-bar');
    if (old) old.remove();
    if (!STATE.placing) return;
    var p = STATE.placing;
    var bar = document.createElement('div');
    bar.id = 'place-dock-bar';
    bar.style.cssText = 'position:fixed;bottom:56px;left:50%;transform:translateX(-50%);display:flex;gap:14px;align-items:center;background:rgba(28,18,8,0.95);border:2px solid #d97706;border-radius:999px;padding:7px 18px;z-index:9400;';
    var noBtn = document.createElement('button');
    noBtn.textContent = '✕ Cancel';
    noBtn.style.cssText = 'background:#b91c1c;color:#fff;border:none;border-radius:999px;padding:8px 14px;font-weight:bold;font-size:12px;';
    noBtn.onclick = function() {
      if (p.origItem) {
        p.origItem.gx = p.origGx;
        p.origItem.gy = p.origGy;
        STATE.items.push(p.origItem);
      }
      STATE.placing = null;
      syncActionBar();
    };
    var okBtn = document.createElement('button');
    okBtn.textContent = '✓ Confirm';
    okBtn.style.cssText = 'background:#4d9e19;color:#fff;border:none;border-radius:999px;padding:8px 16px;font-weight:bold;font-size:12px;';
    okBtn.onclick = function() {
      if (isBlocked(p.gx, p.gy, p.w, p.h)) return;
      if (p.origItem) {
        p.origItem.gx = p.gx;
        p.origItem.gy = p.gy;
        STATE.items.push(p.origItem);
        STATE.selected = p.origItem;
      } else {
        STATE.items.push({ key: p.key, name: p.label, lv: 1, gx: p.gx, gy: p.gy, w: p.w, h: p.h, endAt: Date.now() + (p.sec * 1000) });
      }
      STATE.placing = null;
      syncActionBar();
      syncArcMenu();
    };
    bar.appendChild(noBtn);
    bar.appendChild(okBtn);
    document.body.appendChild(bar);
  }

  function syncArcMenu() {
    var old = document.getElementById('e4k-arc-menu');
    if (old) old.remove();
    if (!STATE.selected || STATE.placing) return;
    var sel = STATE.selected;
    var now = Date.now();
    var isBuild = sel.endAt > now;
    var bName = sel.name || 'Keep';
    var bLv = sel.lv || 1;
    var wrap = document.createElement('div');
    wrap.id = 'e4k-arc-menu';
    wrap.style.cssText = 'position:fixed;right:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:8px;z-index:9350;';
    var hdr = document.createElement('div');
    hdr.style.cssText = 'background:rgba(28,18,8,0.92);color:#fef08a;border:1.5px solid #d97706;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:bold;text-align:center;';
    hdr.textContent = bName + ' (Lv.' + bLv + ') • Hold 1.5s to Slide';
    wrap.appendChild(hdr);
    var infoFn = function() {
      var b = BUILDINGS[sel.key];
      openBox(bName + ' — Level ' + bLv).box.innerHTML += '<p style="font-size:12px;">' + (b ? b.info : '') + ' (' + sel.w + 'x' + sel.h + ')</p>';
    };
    var acts = new Array();
    if (isBuild) {
      acts.push({ icon: '⏭', label: 'Complete (Free)', col: '#4d9e19', fn: function() { sel.endAt = 0; syncArcMenu(); } });
      acts.push({ icon: '⏩', label: 'Skip time', col: '#d97706', fn: function() { window.openSkipModal(sel); } });
      acts.push({ icon: 'i', label: 'Building info', col: '#0284c7', fn: infoFn });
      acts.push({ icon: '🤝', label: 'Construction help', col: '#16a34a', fn: function() { sel.endAt = Math.max(now, sel.endAt - 60000); syncArcMenu(); } });
    } else {
      acts.push({ icon: '⬆', label: 'Upgrade', col: '#4d9e19', fn: function() { sel.lv = bLv + 1; sel.endAt = Date.now() + 60000; syncArcMenu(); } });
      acts.push({ icon: 'i', label: 'Building info', col: '#0284c7', fn: infoFn });
      if (sel.key !== 'keep') acts.push({ icon: '💥', label: 'Demolish', col: '#b91c1c', fn: function() { STATE.items = STATE.items.filter(function(x) { return x !== sel; }); STATE.selected = null; syncArcMenu(); } });
    }
    acts.forEach(function(item) {
      var btn = document.createElement('button');
      btn.style.cssText = 'display:flex;align-items:center;gap:8px;background:#fffbeb;border:2px solid ' + item.col + ';border-radius:999px;padding:6px 14px 6px 8px;font-weight:bold;font-size:12px;color:#291509;box-shadow:0 3px 8px rgba(0,0,0,0.45);';
      btn.innerHTML = '<span style="background:' + item.col + ';color:#fff;border-radius:999px;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;">' + item.icon + '</span><span>' + item.label + '</span>';
      btn.onclick = function(e) { e.stopPropagation(); item.fn(); };
      wrap.appendChild(btn);
    });
    document.body.appendChild(wrap);
  }

  window.openSkipModal = function(item) {
    var rem = Math.max(0, Math.ceil((item.endAt - Date.now()) / 1000));
    if (rem <= 0) { item.endAt = 0; syncArcMenu(); return; }
    var ui = openBox('Skip time: ' + item.name + ' (' + fmtTime(rem) + ')');
    var row = document.createElement('div');
    row.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px;';
    new Array({ l: '1m', s: 60 }, { l: '5m', s: 300 }, { l: '10m', s: 600 }, { l: '30m', s: 1800 }).forEach(function(sk) {
      var b = document.createElement('button');
      b.textContent = '-' + sk.l;
      b.style.cssText = 'background:#fef3c7;border:1.5px solid #b45309;border-radius:6px;padding:8px;font-weight:bold;color:#451a03;';
      b.onclick = function() {
        item.endAt -= sk.s * 1000;
        if (Date.now() >= item.endAt) { item.endAt = 0; ui.m.remove(); syncArcMenu(); }
        else window.openSkipModal(item);
      };
      row.appendChild(b);
    });
    ui.box.appendChild(row);
    var fin = document.createElement('button');
    fin.textContent = '⏭ Complete Now (Free)';
    fin.style.cssText = 'width:100%;background:#4d9e19;color:#fff;border:2px solid #2b5e0b;border-radius:6px;padding:10px;font-weight:bold;';
    fin.onclick = function() { item.endAt = 0; ui.m.remove(); syncArcMenu(); };
    ui.box.appendChild(fin);
  };

  window.openBuildAndYardModal = function(cat) {
    STATE.selected = null;
    syncArcMenu();
    var active = cat || 'civil';
    var ui = openBox('Build menu — ' + (active === 'civil' ? 'Civil' : 'Military'));
    var tabs = document.createElement('div');
    tabs.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;';
    new Array('civil', 'military').forEach(function(c) {
      var b = document.createElement('button');
      b.textContent = c === 'civil' ? 'Civil' : 'Military';
      b.style.cssText = 'padding:7px;border-radius:6px;border:1px solid #9c6f44;font-weight:bold;background:' + (active === c ? '#b45309' : '#e6d3ad') + ';color:' + (active === c ? '#fff' : '#451a03') + ';';
      b.onclick = function() { window.openBuildAndYardModal(c); };
      tabs.appendChild(b);
    });
    ui.box.appendChild(tabs);
    Object.keys(BUILDINGS).forEach(function(key) {
      var b = BUILDINGS[key];
      if (b.cat !== active || key === 'keep') return;
      var card = document.createElement('div');
      card.style.cssText = 'background:#efe2c6;border:1.5px solid #a67c52;border-radius:8px;padding:6px;margin-bottom:7px;';
      var topBar = document.createElement('div');
      topBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbb286;padding-bottom:3px;margin-bottom:5px;font-size:12px;color:#3b200d;';
      topBar.innerHTML = '<b>' + b.name + '</b><span style="background:#d97706;color:#fff;border-radius:99px;padding:0 6px;font-size:10px;font-weight:bold;">i</span>';
      topBar.onclick = function() { openBox(b.name).box.innerHTML += '<p style="font-size:12px;">' + b.info + ' (' + b.w + 'x' + b.h + ')</p>'; };
      card.appendChild(topBar);
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;';
      var thumb = document.createElement('canvas');
      thumb.width = 56;
      thumb.height = 56;
      thumb.style.cssText = 'background:#dfd0b0;border-radius:6px;border:1px solid #a67c52;flex-shrink:0;';
      drawBuildingModel(thumb.getContext('2d'), key, 28, 42, 0.56, false);
      var stats = document.createElement('div');
      stats.style.cssText = 'flex:1;font-size:11px;color:#3b200d;line-height:1.45;';
      stats.innerHTML = '🪵 ' + b.wood + ' &nbsp; 🪨 ' + b.stone + ' &nbsp; ⊞ ' + b.w + 'x' + b.h + '<br>⏳ ' + fmtTime(b.sec) + ' &nbsp; ⭐ +' + b.xp + ' XP';
      var btn = document.createElement('button');
      btn.innerHTML = '🔨<br>Build';
      btn.style.cssText = 'background:#4d9e19;color:#fff;border:2px solid #2b5e0b;border-radius:7px;padding:6px 12px;font-weight:bold;font-size:11px;line-height:1.15;';
      btn.onclick = function() {
        ui.m.remove();
        STATE.placing = { key: key, label: b.name, gx: 9, gy: 10, w: b.w, h: b.h, sec: b.sec };
        syncActionBar();
      };
      row.appendChild(thumb);
      row.appendChild(stats);
      row.appendChild(btn);
      card.appendChild(row);
      ui.box.appendChild(card);
    });
  };
  window.goToRealmMap = function(r, btn) {
    STATE.realm = (r || 'verdant').toLowerCase();
    document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
  };
  window.setViewMode = function() {};
  window.openArmyAndHospitalModal = function() { openBox('Army & Barracks').box.innerHTML += '<p style="font-size:12px;">Troops ready.</p>'; };
  window.openEconomyOverviewModal = function() { openBox('Kingdom Overview').box.innerHTML += '<p style="font-size:12px;">Buildings: ' + STATE.items.length + '</p>'; };
  window.openEquipmentHubModal = function() { openBox('Commanders').box.innerHTML += '<p style="font-size:12px;">Commanders ready.</p>'; };
  window.openCoatOfArmsModal = function() { openBox('Coat of Arms').box.innerHTML += '<p style="font-size:12px;">Crimson & Gold Lion</p>'; };
  window.openHeirloomVaultModal = function() { openBox('Heirloom Vault').box.innerHTML += '<p style="font-size:12px;">Relics stored.</p>'; };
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

  var canvas = document.getElementById('game-canvas');
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, DPR = 1;
  canvas.style.touchAction = 'none';
  var drag = false, dragBuild = false, moved = false, wasPinch = false, pinchDist = 0, lx = 0, ly = 0, holdTimer = null;

  function resize() {
    DPR = Math.min(3, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * DPR;
    canvas.height = H * DPR;
  }
  window.addEventListener('resize', resize);
  resize();

  function toIso(gx, gy) {
    var cx = gx - 12, cy = gy - 12;
    return { x: (cx - cy) * 14 * STATE.zoom + W / 2 + STATE.camX, y: (cx + cy) * 7 * STATE.zoom + H / 2 + STATE.camY };
  }
  function toGrid(sx, sy) {
    var dx = (sx - W / 2 - STATE.camX) / STATE.zoom;
    var dy = (sy - H / 2 - STATE.camY) / STATE.zoom;
    return { gx: Math.floor(((dx / 14 + dy / 7) / 2) + 12), gy: Math.floor(((dy / 7 - dx / 14) / 2) + 12) };
  }

  function drawDiamond(gx, gy, w, h, fill, stroke) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy), p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h);
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
  }

  function drawWall(gx, gy, w, h, tall, topColor) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy), p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h);
    var lift = tall * STATE.zoom;
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift);
    ctx.fill();
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - lift); ctx.lineTo(p2.x, p2.y - lift);
    ctx.fill();
    ctx.fillStyle = topColor;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y - lift); ctx.lineTo(p1.x, p1.y - lift); ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift);
    ctx.fill();
  }

  function clearHold() { if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } }

  function handleTap(px, py) {
    if (document.getElementById('clean-modal')) return;
    var g = toGrid(px, py);
    if (STATE.placing) {
      STATE.placing.gx = Math.max(0, Math.min(24 - STATE.placing.w, g.gx - Math.floor(STATE.placing.w / 2)));
      STATE.placing.gy = Math.max(0, Math.min(24 - STATE.placing.h, g.gy - Math.floor(STATE.placing.h / 2)));
      return;
    }
    STATE.selected = null;
    for (var j = STATE.items.length - 1; j >= 0; j--) {
      var it = STATE.items.at(j);
      if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) { STATE.selected = it; break; }
    }
    syncArcMenu();
  }

  canvas.addEventListener('touchstart', function(e) {
    if (document.getElementById('clean-modal')) return;
    e.preventDefault();
    clearHold();
    if (e.touches.length >= 2) {
      wasPinch = true; drag = false; dragBuild = false;
      var t0 = e.touches.item(0), t1 = e.touches.item(1);
      pinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
    } else if (e.touches.length === 1) {
      var x = e.touches.item(0).clientX, y = e.touches.item(0).clientY, g = toGrid(x, y);
      lx = x; ly = y; moved = false; wasPinch = false;
      if (STATE.placing) { dragBuild = true; drag = false; return; }
      drag = true; dragBuild = false;
      for (var j = STATE.items.length - 1; j >= 0; j--) {
        var it = STATE.items.at(j);
        if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) {
          holdTimer = setTimeout(function() {
            STATE.items = STATE.items.filter(function(z) { return z !== it; });
            STATE.placing = { key: it.key, label: it.name, gx: it.gx, gy: it.gy, w: it.w, h: it.h, origItem: it, origGx: it.gx, origGy: it.gy };
            STATE.selected = null; drag = false; dragBuild = true;
            syncArcMenu(); syncActionBar();
          }, 1500);
          break;
        }
      }
    }
  }, { passive: false });

  canvas.addEventListener('touchmove', function(e) {
    if (document.getElementById('clean-modal')) return;
    e.preventDefault();
    if (e.touches.length >= 2) {
      clearHold();
      var t0 = e.touches.item(0), t1 = e.touches.item(1);
      var nd = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      if (pinchDist > 0) STATE.zoom = Math.max(0.32, Math.min(2.2, STATE.zoom * (nd / pinchDist)));
      pinchDist = nd;
      return;
    }
    if (wasPinch || e.touches.length !== 1) return;
    var nx = e.touches.item(0).clientX, ny = e.touches.item(0).clientY;
    if (Math.abs(nx - lx) > 6 || Math.abs(ny - ly) > 6) { moved = true; clearHold(); }
    if (dragBuild && STATE.placing) {
      var g = toGrid(nx, ny);
      STATE.placing.gx = Math.max(0, Math.min(24 - STATE.placing.w, g.gx - Math.floor(STATE.placing.w / 2)));
      STATE.placing.gy = Math.max(0, Math.min(24 - STATE.placing.h, g.gy - Math.floor(STATE.placing.h / 2)));
    } else if (drag) {
      STATE.camX += nx - lx;
      STATE.camY += ny - ly;
    }
    lx = nx; ly = ny;
  }, { passive: false });

  canvas.addEventListener('touchend', function(e) {
    clearHold();
    if (e.touches.length === 0) {
      if (!moved && !wasPinch && !dragBuild && e.changedTouches.length === 1) handleTap(e.changedTouches.item(0).clientX, e.changedTouches.item(0).clientY);
      drag = false; dragBuild = false; wasPinch = false; pinchDist = 0;
    }
  });

  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var st = REALMS[STATE.realm] || REALMS.verdant, now = Date.now();
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, W, H);
    drawDiamond(-4, -4, 32, 32, '#0369a1', '#38bdf8');
    drawDiamond(0, 0, 24, 24, st.tile, st.line);
    drawWall(0, -1.5, 24, 1.5, 14, '#92400e');
    drawWall(-1.5, 0, 1.5, 24, 14, '#92400e');
    drawWall(0, 24, 9, 1.5, 14, '#a16207');
    drawWall(15, 24, 9, 1.5, 14, '#a16207');
    drawWall(24, 0, 1.5, 24, 14, '#a16207');
    STATE.items.slice().sort(function(a, b) { return (a.gx + a.gy) - (b.gx + b.gy); }).forEach(function(it) {
      if (it.endAt > 0 && now >= it.endAt) { it.endAt = 0; if (STATE.selected === it) syncArcMenu(); }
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

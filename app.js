(function() {
  'use strict';
  window.onerror = function(msg, src, line) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;top:60px;left:10px;right:10px;background:#991b1b;color:#fff;padding:10px;z-index:99999;font-size:12px;border-radius:8px;';
    d.textContent = 'Line ' + line + ': ' + msg;
    document.body.appendChild(d);
  };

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
    realm: 'verdant', zoom: 0.65, camX: 0, camY: -20, selected: null, placing: null,
    items: new Array({ key: 'keep', name: 'Keep', lv: 1, gx: 9, gy: 0, w: 6, h: 6, rot: 0, endAt: 0 })
  };

  function fmtTime(sec) {
    var s = Math.max(0, Math.ceil(sec)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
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
    var old = document.getElementById('clean-modal'); if (old) old.remove();
    var m = document.createElement('div'); m.id = 'clean-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.72);display:flex;align-items:center;justify-content:center;z-index:9999;touch-action:auto;';
    m.onclick = function(e) { if (e.target === m) m.remove(); };
    var box = document.createElement('div');
    box.style.cssText = 'background:#f5ebd6;border:3px solid #6b4423;border-radius:10px;padding:10px;width:94%;max-width:430px;max-height:78vh;overflow-y:auto;position:relative;z-index:10000;';
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#e6d3ad;border:1px solid #9c6f44;border-radius:6px;padding:6px 10px;margin-bottom:8px;';
    head.innerHTML = '<b style="color:#451a03;font-size:14px;">' + title + '</b>';
    var xBtn = document.createElement('button'); xBtn.type = 'button'; xBtn.textContent = '✕';
    xBtn.style.cssText = 'background:#991b1b;color:#fff;border:1.5px solid #fef3c7;border-radius:6px;padding:5px 12px;font-weight:bold;font-size:14px;';
    function closeMe(e) { if (e) { e.preventDefault(); e.stopPropagation(); } m.remove(); }
    xBtn.onclick = closeMe; xBtn.ontouchend = closeMe;
    head.appendChild(xBtn); box.appendChild(head); m.appendChild(box); document.body.appendChild(m);
    return { m: m, box: box };
  }
  function drawPrism(ctx, cx, cy, gw, gd, h, cL, cR, cTop, peak, style, hasDoor, rot) {
    var rDir = (rot || 0) % 4, r90 = (rDir % 2) === 1;
    var topX = cx + (gw - gd) * 7, topY = cy - (gw + gd) * 3.5;
    var rX = cx + (gw + gd) * 7, rY = cy + (gw - gd) * 3.5;
    var bX = cx + (gd - gw) * 7, bY = cy + (gw + gd) * 3.5;
    var lX = cx - (gw + gd) * 7, lY = cy + (gd - gw) * 3.5;

    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = cL;
    ctx.beginPath(); ctx.moveTo(lX, lY); ctx.lineTo(bX, bY); ctx.lineTo(bX, bY - h); ctx.lineTo(lX, lY - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = cR;
    ctx.beginPath(); ctx.moveTo(bX, bY); ctx.lineTo(rX, rY); ctx.lineTo(rX, rY - h); ctx.lineTo(bX, bY - h); ctx.closePath(); ctx.fill(); ctx.stroke();

    if (style === 'tudor' || style === 'base') {
      var mLX = (lX + bX) * 0.5, mLY = (lY + bY) * 0.5;
      var mRX = (bX + rX) * 0.5, mRY = (bY + rY) * 0.5;
      ctx.strokeStyle = style === 'tudor' ? '#2d1606' : '#334155'; ctx.lineWidth = style === 'tudor' ? 1.4 : 0.9;
      ctx.beginPath();
      ctx.moveTo(mLX, mLY); ctx.lineTo(mLX, mLY - h);
      ctx.moveTo(mRX, mRY); ctx.lineTo(mRX, mRY - h);
      ctx.moveTo(lX, lY - h * 0.48); ctx.lineTo(bX, bY - h * 0.48); ctx.lineTo(rX, rY - h * 0.48);
      if (style === 'tudor') {
        ctx.moveTo(lX, lY - h); ctx.lineTo(mLX, mLY - h * 0.48);
        ctx.moveTo(bX, bY - h); ctx.lineTo(mRX, mRY - h * 0.48);
        ctx.moveTo(lX, lY); ctx.lineTo(mLX, mLY - h * 0.48);
        ctx.moveTo(bX, bY); ctx.lineTo(mRX, mRY - h * 0.48);
      }
      ctx.stroke();
      if (style === 'tudor' && h >= 11 && gw >= 2.2) {
        ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 0.7;
        ctx.fillRect(lX + (bX - lX) * 0.28, lY + (bY - lY) * 0.28 - h * 0.72, 4.2, 4.2);
        ctx.strokeRect(lX + (bX - lX) * 0.28, lY + (bY - lY) * 0.28 - h * 0.72, 4.2, 4.2);
        ctx.fillRect(bX + (rX - bX) * 0.58, bY + (rY - bY) * 0.58 - h * 0.72, 4.2, 4.2);
        ctx.strokeRect(bX + (rX - bX) * 0.58, bY + (rY - bY) * 0.58 - h * 0.72, 4.2, 4.2);
        ctx.fillStyle = '#facc15'; ctx.fillRect(lX + (bX - lX) * 0.66, lY + (bY - lY) * 0.66 - h * 0.44, 4.2, 5.5);
        ctx.strokeStyle = '#78350f'; ctx.strokeRect(lX + (bX - lX) * 0.66, lY + (bY - lY) * 0.66 - h * 0.44, 4.2, 5.5);
      }
      if (hasDoor && h >= 12 && gw >= 2.2 && rDir < 2) {
        var d0x = r90 ? (lX + (bX - lX) * 0.66) : (bX + (rX - bX) * 0.2);
        var d0y = r90 ? (lY + (bY - lY) * 0.66) : (bY + (rY - bY) * 0.2);
        var d1x = r90 ? (lX + (bX - lX) * 0.8)  : (bX + (rX - bX) * 0.34);
        var d1y = r90 ? (lY + (bY - lY) * 0.8)  : (bY + (rY - bY) * 0.34);
        ctx.fillStyle = '#3b1d08'; ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(d0x, d0y); ctx.lineTo(d1x, d1y); ctx.lineTo(d1x, d1y - 8); ctx.quadraticCurveTo((d0x + d1x) * 0.5, (d0y + d1y) * 0.5 - 10.5, d0x, d0y - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }

    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = cTop; ctx.beginPath();
    if (peak > 0) {
      if (!r90) {
        var rLX = (topX + lX) * 0.5, rLY = (topY + lY) * 0.5 - h - peak;
        var rRX = (rX + bX) * 0.5, rRY = (rY + bY) * 0.5 - h - peak;
        ctx.moveTo(lX - 1.5, lY - h + 1); ctx.lineTo(bX, bY - h + 2); ctx.lineTo(rRX, rRY); ctx.lineTo(rLX, rLY);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.34)'; ctx.lineWidth = 0.75; ctx.beginPath();
        for (var r = 1; r <= 3; r++) { var rf = r / 4; ctx.moveTo(lX + (rLX - lX) * rf, lY - h + (rLY - (lY - h)) * rf); ctx.lineTo(bX + (rRX - bX) * rf, bY - h + (rRY - (bY - h)) * rf); }
        for (var c = 1; c <= 4; c++) { var cf = c / 5; ctx.moveTo(lX + (bX - lX) * cf, lY - h + (bY - lY) * cf); ctx.lineTo(rLX + (rRX - rLX) * cf, rLY + (rRY - rLY) * cf); }
        ctx.stroke();
        ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = '#3b1d0c'; ctx.beginPath();
        ctx.moveTo(bX, bY - h + 2); ctx.lineTo(rX + 1.5, rY - h + 1); ctx.lineTo(topX, topY - h - 1); ctx.lineTo(rLX, rLY); ctx.lineTo(rRX, rRY);
      } else {
        var gTX = (topX + rX) * 0.5, gTY = (topY + rY) * 0.5 - h - peak;
        var gBX = (lX + bX) * 0.5, gBY = (lY + bY) * 0.5 - h - peak;
        ctx.moveTo(bX, bY - h + 2); ctx.lineTo(rX + 1.5, rY - h + 1); ctx.lineTo(gTX, gTY); ctx.lineTo(gBX, gBY);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.34)'; ctx.lineWidth = 0.75; ctx.beginPath();
        for (var r2 = 1; r2 <= 3; r2++) { var rf2 = r2 / 4; ctx.moveTo(bX + (gBX - bX) * rf2, bY - h + (gBY - (bY - h)) * rf2); ctx.lineTo(rX + (gTX - rX) * rf2, rY - h + (gTY - (rY - h)) * rf2); }
        for (var c2 = 1; c2 <= 4; c2++) { var cf2 = c2 / 5; ctx.moveTo(bX + (rX - bX) * cf2, bY - h + (rY - bY) * cf2); ctx.lineTo(gBX + (gTX - gBX) * cf2, gBY + (gTY - gBY) * cf2); }
        ctx.stroke();
        ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = '#3b1d0c'; ctx.beginPath();
        ctx.moveTo(lX - 1.5, lY - h + 1); ctx.lineTo(bX, bY - h + 2); ctx.lineTo(gBX, gBY); ctx.lineTo(gTX, gTY); ctx.lineTo(topX, topY - h - 1);
      }
    } else {
      ctx.moveTo(topX, topY - h); ctx.lineTo(rX, rY - h); ctx.lineTo(bX, bY - h); ctx.lineTo(lX, lY - h);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function drawSmoke(ctx, x, y) {
    var t = Date.now() / 1600;
    for (var i = 0; i < 9; i++) {
      var p = (t + i / 9) % 1, sx = x + p * 7 + Math.sin(p * 3.2 + i) * (0.8 + p * 1.4), sy = y - 1 - p * 16, r = 1.1 + p * 3.4;
      var g = ctx.createRadialGradient(sx, sy, 0.2, sx, sy, r);
      g.addColorStop(0, 'rgba(248,250,252,' + ((1 - p) * 0.34).toFixed(2) + ')'); g.addColorStop(1, 'rgba(226,232,240,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  function drawBuildingModel(ctx, key, cx, cy, z, underBuild, rot) {
    var r = (rot || 0) % 4, r90 = (r % 2) === 1, flip = r >= 2 ? -1 : 1;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z);
    if (key === 'keep') {
      drawPrism(ctx, 0, 0, 6, 6, 22, '#a88456', '#6e5435', '#7f1d1d', 16, 'tudor', true, r);
      drawPrism(ctx, -38, 2, 1.3, 1.3, 30, '#8c6239', '#5c3c1e', '#7f1d1d', 12, 'tudor', false, r);
      drawPrism(ctx, 38, 2, 1.3, 1.3, 30, '#8c6239', '#5c3c1e', '#7f1d1d', 12, 'tudor', false, r);
      drawPrism(ctx, 0, -21, 2.4, 2.4, 25, '#bfa074', '#7c5e3c', '#991b1b', 17, 'tudor', false, r);
      var ph = Date.now() / 220;
      ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -61); ctx.lineTo(0, -76); ctx.stroke();
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.moveTo(0, -76);
      for (var fx = 1; fx <= 18; fx++) ctx.lineTo(fx, -76 + Math.sin(ph - fx * 0.36) * (fx * 0.11));
      for (var bx = 18; bx >= 0; bx--) ctx.lineTo(bx, -68.5 + Math.sin(ph - bx * 0.36) * (bx * 0.11));
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.fillRect(3.5, -73.5 + Math.sin(ph - 1.2) * 0.5, 4, 3);
    } else if (key === 'stoneQuarry') {
      drawPrism(ctx, 0, 0, 5, 5, 18, '#8c6239', '#5c3c1e', '#475569', 14, 'tudor', true, r);
      drawPrism(ctx, 18 * flip, -13, 0.7, 0.7, 11, '#78350f', '#451a03', '#94a3b8', 0, '', false, r);
    } else if (key === 'farmhouse') {
      drawPrism(ctx, 0, 0, 5, 5, 17, '#966842', '#614025', '#854d0e', 16, 'tudor', true, r);
      drawPrism(ctx, -18 * flip, -15, 0.55, 0.55, 10, '#78350f', '#451a03', '#334155', 0, '', false, r);
      drawSmoke(ctx, -18 * flip, -26);
    } else if (key === 'dwelling') {
      drawPrism(ctx, 0, 0, 5, 5, 19, '#e7d5b8', '#c4ae8c', '#7c2d12', 19, 'tudor', true, r);
      drawPrism(ctx, -15 * flip, -15, 1.6, 1.6, 13, '#e7d5b8', '#c4ae8c', '#991b1b', 11, 'tudor', false, r);
      drawPrism(ctx, 19 * flip, -14, 0.5, 0.5, 11, '#78350f', '#451a03', '#334155', 0, '', false, r);
      drawSmoke(ctx, 19 * flip, -26);
    } else if (key === 'woodcutter') {
      drawPrism(ctx, 0, 0, 5, 5, 17, '#78350f', '#451a03', '#5c2409', 15, 'tudor', true, r);
    } else if (key === 'storehouse') {
      drawPrism(ctx, 0, 0, 5, 5, 19, '#855834', '#57371d', '#4a3520', 15, 'tudor', true, r);
    } else if (key === 'bakery') {
      drawPrism(ctx, 0, 0, 5, 5, 18, '#b91c1c', '#7f1d1d', '#451a03', 16, 'tudor', true, r);
      drawPrism(ctx, 20 * flip, -14, 0.6, 0.6, 12, '#78350f', '#451a03', '#334155', 0, '', false, r);
      drawSmoke(ctx, 20 * flip, -27);
    } else if (key === 'flourMill') {
      drawPrism(ctx, 0, 0, 5, 5, 14, '#c4ae8c', '#9c825c', '#78350f', 0, 'tudor', true, r);
      drawPrism(ctx, 0, -14, 3.8, 3.8, 16, '#dfd0b0', '#b59b72', '#78350f', 0, 'tudor', false, r);
      drawPrism(ctx, 0, -30, 2.8, 2.8, 14, '#e7d5b8', '#c4ae8c', '#991b1b', 14, 'tudor', false, r);
      var hx = r90 ? -13 : 13, hy = -28, ang = Date.now() / 650;
      ctx.save(); ctx.translate(hx, hy);
      for (var b = 0; b < 4; b++) {
        var a = ang + b * (Math.PI * 0.5), tx = Math.cos(a) * 32, ty = Math.sin(a) * 32;
        ctx.strokeStyle = '#3b1d08'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(tx, ty); ctx.stroke();
        var px = -Math.sin(a) * 6.5, py = Math.cos(a) * 6.5;
        ctx.fillStyle = 'rgba(254,243,199,0.92)'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 7, Math.sin(a) * 7); ctx.lineTo(tx, ty); ctx.lineTo(tx + px, ty + py); ctx.lineTo(Math.cos(a) * 7 + px, Math.sin(a) * 7 + py); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (key === 'granary') {
      drawPrism(ctx, 0, 0, 5, 5, 21, '#a88456', '#6e5435', '#92400e', 16, 'tudor', true, r);
      drawPrism(ctx, -10 * flip, -19, 2.2, 2.2, 16, '#bfa074', '#7c5e3c', '#b45309', 12, 'tudor', false, r);
    } else if (key === 'ironMine') {
      drawPrism(ctx, 0, 0, 5, 5, 18, '#7c5334', '#4d311c', '#1e293b', 14, 'tudor', true, r);
      drawPrism(ctx, 19 * flip, -13, 0.65, 0.65, 12, '#451a03', '#291509', '#64748b', 0, '', false, r);
      drawSmoke(ctx, 19 * flip, -26);
    } else if (key === 'guardhouse') {
      drawPrism(ctx, 0, 0, 6, 6, 19, '#966842', '#614025', '#9a3412', 16, 'tudor', true, r);
    } else if (key === 'barracks') {
      drawPrism(ctx, 0, 0, 6, 6, 20, '#855834', '#57371d', '#991b1b', 16, 'tudor', true, r);
    } else if (key === 'defWorkshop') {
      drawPrism(ctx, 0, 0, 5, 5, 18, '#7c5334', '#4d311c', '#b45309', 13, 'tudor', true, r);
    } else if (key === 'stables') {
      drawPrism(ctx, 0, 0, r90 ? 8 : 6, r90 ? 6 : 8, 18, '#92400e', '#5c2409', '#78350f', 15, 'tudor', true, r);
    } else if (key === 'stronghold') {
      drawPrism(ctx, 0, 0, 5, 5, 28, '#8c6239', '#5c3c1e', '#7f1d1d', 12, 'tudor', true, r);
    } else if (key === 'watchtower') {
      drawPrism(ctx, 0, 0, 5, 5, 34, '#b88b4a', '#7c5828', '#5c3c1e', 0, 'tudor', true, r);
      drawPrism(ctx, 0, -34, 5.8, 5.8, 7, '#6b4423', '#452711', '#8c6239', 0, 'tudor', false, r);
      drawPrism(ctx, 0, -41, 4.6, 4.6, 11, '#9c6f44', '#6b4423', '#334155', 15, 'tudor', false, r);
      var lx = r90 ? -13 : 13, ly = 6;
      ctx.strokeStyle = '#2d1606'; ctx.lineWidth = 1.6; ctx.beginPath();
      ctx.moveTo(lx, ly); ctx.lineTo(lx, ly - 32); ctx.moveTo(lx + 5, ly + 2.5); ctx.lineTo(lx + 5, ly - 29.5);
      for (var sr = 4; sr <= 28; sr += 5) { ctx.moveTo(lx, ly - sr); ctx.lineTo(lx + 5, ly + 2.5 - sr); }
      ctx.stroke();
    } else if (key === 'drillGround') {
      drawPrism(ctx, 0, 0, r90 ? 10 : 6, r90 ? 6 : 10, 17, '#855834', '#57371d', '#991b1b', 14, 'tudor', true, r);
      drawPrism(ctx, -14 * flip, -10, 2.3, 2.3, 22, '#a88456', '#6e5435', '#7f1d1d', 12, 'tudor', false, r);
      ctx.fillStyle = '#facc15'; ctx.fillRect((-15 * flip) - 4, -48, 14, 6);
    } else if (key === 'forge') {
      drawPrism(ctx, 0, 0, 5, 5, 19, '#7c5334', '#4d311c', '#9a3412', 14, 'tudor', true, r);
      drawPrism(ctx, 20 * flip, -14, 0.65, 0.65, 13, '#451a03', '#291509', '#ea580c', 0, '', false, r);
      drawSmoke(ctx, 20 * flip, -28);
    } else if (key === 'relicus') {
      drawPrism(ctx, 0, 0, 5, 5, 22, '#e7d5b8', '#c4ae8c', '#0284c7', 15, 'tudor', true, r);
    } else if (key === 'armory') {
      drawPrism(ctx, 0, 0, 5, 5, 23, '#855834', '#57371d', '#7f1d1d', 14, 'tudor', true, r);
    }
    if (underBuild) {
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.strokeRect(-28, -36, 56, 44);
      ctx.beginPath(); ctx.moveTo(-28, -36); ctx.lineTo(28, 8); ctx.moveTo(28, -36); ctx.lineTo(-28, 8); ctx.stroke();
    }
    ctx.restore();
  }
  function spinPlacing() {
    var p = STATE.placing; if (!p) return;
    p.rot = ((p.rot || 0) + 1) % 4;
    var tmp = p.w; p.w = p.h; p.h = tmp;
    p.gx = Math.max(0, Math.min(24 - p.w, p.gx));
    p.gy = Math.max(0, Math.min(24 - p.h, p.gy));
  }

  function syncActionBar() {
    var old = document.getElementById('place-dock-bar'); if (old) old.remove();
    if (!STATE.placing) return;
    var p = STATE.placing, bar = document.createElement('div'); bar.id = 'place-dock-bar';
    bar.style.cssText = 'position:fixed;bottom:56px;left:50%;transform:translateX(-50%);display:flex;gap:10px;align-items:center;background:rgba(28,18,8,0.95);border:2px solid #d97706;border-radius:999px;padding:7px 14px;z-index:9400;';
    var noBtn = document.createElement('button'); noBtn.type = 'button'; noBtn.textContent = '✕ Cancel';
    noBtn.style.cssText = 'background:#b91c1c;color:#fff;border:none;border-radius:999px;padding:8px 12px;font-weight:bold;font-size:12px;';
    noBtn.onclick = function() { if (p.origItem) { p.origItem.gx = p.origGx; p.origItem.gy = p.origGy; p.origItem.w = p.origW; p.origItem.h = p.origH; p.origItem.rot = p.origRot; STATE.items.push(p.origItem); } STATE.placing = null; syncActionBar(); };
    var spBtn = document.createElement('button'); spBtn.type = 'button'; spBtn.textContent = '🔄 Spin';
    spBtn.style.cssText = 'background:#d97706;color:#fff;border:none;border-radius:999px;padding:8px 13px;font-weight:bold;font-size:12px;';
    spBtn.onclick = function() { spinPlacing(); };
    var okBtn = document.createElement('button'); okBtn.type = 'button'; okBtn.textContent = '✓ Confirm';
    okBtn.style.cssText = 'background:#4d9e19;color:#fff;border:none;border-radius:999px;padding:8px 14px;font-weight:bold;font-size:12px;';
    okBtn.onclick = function() {
      if (isBlocked(p.gx, p.gy, p.w, p.h)) return;
      if (p.origItem) { p.origItem.gx = p.gx; p.origItem.gy = p.gy; p.origItem.w = p.w; p.origItem.h = p.h; p.origItem.rot = p.rot || 0; STATE.items.push(p.origItem); STATE.selected = p.origItem; }
      else { STATE.items.push({ key: p.key, name: p.label, lv: 1, gx: p.gx, gy: p.gy, w: p.w, h: p.h, rot: p.rot || 0, endAt: Date.now() + (p.sec * 1000) }); }
      STATE.placing = null; syncActionBar(); syncArcMenu();
    };
    bar.appendChild(noBtn); bar.appendChild(spBtn); bar.appendChild(okBtn); document.body.appendChild(bar);
  }

  function syncArcMenu() {
    var old = document.getElementById('e4k-arc-menu'); if (old) old.remove();
    if (!STATE.selected || STATE.placing) return;
    var sel = STATE.selected, now = Date.now(), isBuild = sel.endAt > now, bName = sel.name || 'Keep', bLv = sel.lv || 1;
    var wrap = document.createElement('div'); wrap.id = 'e4k-arc-menu';
    wrap.style.cssText = 'position:fixed;right:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:8px;z-index:9350;';
    var hdr = document.createElement('div');
    hdr.style.cssText = 'background:rgba(28,18,8,0.92);color:#fef08a;border:1.5px solid #d97706;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:bold;text-align:center;';
    hdr.textContent = bName + ' (Lv.' + bLv + ')';
    wrap.appendChild(hdr);
    var infoFn = function() { var b = BUILDINGS[sel.key]; openBox(bName + ' — Level ' + bLv).box.innerHTML += '<p style="font-size:12px;">' + (b ? b.info : '') + ' (' + sel.w + 'x' + sel.h + ')</p>'; };
    var moveFn = function() {
      STATE.items = STATE.items.filter(function(z) { return z !== sel; });
      STATE.placing = { key: sel.key, label: sel.name, gx: sel.gx, gy: sel.gy, w: sel.w, h: sel.h, rot: sel.rot || 0, origItem: sel, origGx: sel.gx, origGy: sel.gy, origW: sel.w, origH: sel.h, origRot: sel.rot || 0 };
      STATE.selected = null; syncArcMenu(); syncActionBar();
    };
    var spinFn = function() {
      var nw = sel.h, nh = sel.w;
      STATE.items = STATE.items.filter(function(x) { return x !== sel; });
      if (!isBlocked(sel.gx, sel.gy, nw, nh)) { sel.w = nw; sel.h = nh; sel.rot = ((sel.rot || 0) + 1) % 4; }
      STATE.items.push(sel); syncArcMenu();
    };
    var acts = new Array();
    if (isBuild) {
      acts.push({ icon: '⏭', label: 'Complete (Free)', col: '#4d9e19', fn: function() { sel.endAt = 0; syncArcMenu(); } });
      acts.push({ icon: '⏩', label: 'Skip time', col: '#d97706', fn: function() { window.openSkipModal(sel); } });
      acts.push({ icon: '✋', label: 'Move', col: '#2563eb', fn: moveFn });
      acts.push({ icon: '🔄', label: 'Spin', col: '#9333ea', fn: spinFn });
      acts.push({ icon: 'i', label: 'Building info', col: '#0284c7', fn: infoFn });
    } else {
      acts.push({ icon: '⬆', label: 'Upgrade', col: '#4d9e19', fn: function() { sel.lv = bLv + 1; sel.endAt = Date.now() + 60000; syncArcMenu(); } });
      acts.push({ icon: '✋', label: 'Move', col: '#2563eb', fn: moveFn });
      acts.push({ icon: '🔄', label: 'Spin', col: '#9333ea', fn: spinFn });
      acts.push({ icon: 'i', label: 'Building info', col: '#0284c7', fn: infoFn });
      if (sel.key !== 'keep') acts.push({ icon: '💥', label: 'Demolish', col: '#b91c1c', fn: function() { STATE.items = STATE.items.filter(function(x) { return x !== sel; }); STATE.selected = null; syncArcMenu(); } });
    }
    acts.forEach(function(item) {
      var btn = document.createElement('button'); btn.type = 'button';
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
    var row = document.createElement('div'); row.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px;';
    new Array({ l: '1m', s: 60 }, { l: '5m', s: 300 }, { l: '10m', s: 600 }, { l: '30m', s: 1800 }).forEach(function(sk) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = '-' + sk.l;
      b.style.cssText = 'background:#fef3c7;border:1.5px solid #b45309;border-radius:6px;padding:8px;font-weight:bold;color:#451a03;';
      b.onclick = function() { item.endAt -= sk.s * 1000; if (Date.now() >= item.endAt) { item.endAt = 0; ui.m.remove(); syncArcMenu(); } else window.openSkipModal(item); };
      row.appendChild(b);
    });
    ui.box.appendChild(row);
    var fin = document.createElement('button'); fin.type = 'button'; fin.textContent = '⏭ Complete Now (Free)';
    fin.style.cssText = 'width:100%;background:#4d9e19;color:#fff;border:2px solid #2b5e0b;border-radius:6px;padding:10px;font-weight:bold;';
    fin.onclick = function() { item.endAt = 0; ui.m.remove(); syncArcMenu(); };
    ui.box.appendChild(fin);
  };

  window.openBuildAndYardModal = function(cat) {
    STATE.selected = null; syncArcMenu();
    var active = cat || 'civil', ui = openBox('Build menu — ' + (active === 'civil' ? 'Civil' : 'Military'));
    var tabs = document.createElement('div'); tabs.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;';
    new Array('civil', 'military').forEach(function(c) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c === 'civil' ? 'Civil' : 'Military';
      b.style.cssText = 'padding:7px;border-radius:6px;border:1px solid #9c6f44;font-weight:bold;background:' + (active === c ? '#b45309' : '#e6d3ad') + ';color:' + (active === c ? '#fff' : '#451a03') + ';';
      b.onclick = function() { window.openBuildAndYardModal(c); }; tabs.appendChild(b);
    });
    ui.box.appendChild(tabs);
    Object.keys(BUILDINGS).forEach(function(key) {
      var b = BUILDINGS[key]; if (b.cat !== active || key === 'keep') return;
      var card = document.createElement('div'); card.style.cssText = 'background:#efe2c6;border:1.5px solid #a67c52;border-radius:8px;padding:6px;margin-bottom:7px;';
      var topBar = document.createElement('div'); topBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbb286;padding-bottom:3px;margin-bottom:5px;font-size:12px;color:#3b200d;';
      var nm = document.createElement('b'); nm.textContent = b.name;
      var ib = document.createElement('span'); ib.style.cssText = 'background:#d97706;color:#fff;border-radius:99px;padding:0 6px;font-size:10px;font-weight:bold;'; ib.textContent = 'i';
      topBar.appendChild(nm); topBar.appendChild(ib);
      topBar.onclick = function() { var p = document.createElement('p'); p.style.fontSize = '12px'; p.textContent = b.info + ' (' + b.w + 'x' + b.h + ')'; openBox(b.name).box.appendChild(p); };
      card.appendChild(topBar);
      var row = document.createElement('div'); row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;';
      var thumb = document.createElement('canvas'); thumb.width = 168; thumb.height = 168; thumb.style.cssText = 'width:56px;height:56px;background:#dfd0b0;border-radius:6px;border:1px solid #a67c52;flex-shrink:0;';
      drawBuildingModel(thumb.getContext('2d'), key, 84, 126, 1.08, false, 0);
      var stats = document.createElement('div'); stats.style.cssText = 'flex:1;font-size:11px;color:#3b200d;line-height:1.45;';
      stats.textContent = '🪵 ' + b.wood + '  🪨 ' + b.stone + '  ⊞ ' + b.w + 'x' + b.h + ' | ⏳ ' + fmtTime(b.sec) + '  ⭐ +' + b.xp + ' XP';
      var btn = document.createElement('button'); btn.type = 'button'; btn.textContent = '🔨 Build';
      btn.style.cssText = 'background:#4d9e19;color:#fff;border:2px solid #2b5e0b;border-radius:7px;padding:10px 14px;font-weight:bold;font-size:12px;touch-action:manipulation;cursor:pointer;';
      function startPlace(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        ui.m.remove();
        STATE.placing = { key: key, label: b.name, gx: 9, gy: 10, w: b.w, h: b.h, rot: 0, sec: b.sec };
        syncActionBar();
      }
      btn.onclick = startPlace; btn.ontouchend = startPlace;
      row.appendChild(thumb); row.appendChild(stats); row.appendChild(btn); card.appendChild(row); ui.box.appendChild(card);
    });
  };
  window.goToRealmMap = function(r, btn) { STATE.realm = (r || 'verdant').toLowerCase(); document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); }); if (btn) btn.classList.add('active'); };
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

  var canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d'), W = 0, H = 0, DPR = 1;
  canvas.style.touchAction = 'none';
  var drag = false, dragBuild = false, wasDragged = false, moved = false, wasPinch = false, pinchDist = 0, lx = 0, ly = 0, grabOffX = 0, grabOffY = 0, holdTimer = null;

  function resize() { DPR = Math.min(3, window.devicePixelRatio || 1); W = window.innerWidth; H = window.innerHeight; canvas.width = W * DPR; canvas.height = H * DPR; }
  window.addEventListener('resize', resize); resize();

  function toIso(gx, gy) { var cx = gx - 12, cy = gy - 12; return { x: (cx - cy) * 14 * STATE.zoom + W / 2 + STATE.camX, y: (cx + cy) * 7 * STATE.zoom + H / 2 + STATE.camY }; }
  function toGrid(sx, sy) { var dx = (sx - W / 2 - STATE.camX) / STATE.zoom, dy = (sy - H / 2 - STATE.camY) / STATE.zoom; return { gx: Math.round(((dx / 14 + dy / 7) / 2) + 12), gy: Math.round(((dy / 7 - dx / 14) / 2) + 12) }; }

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
    e.preventDefault(); clearHold();
    if (e.touches.length >= 2) { wasPinch = true; drag = false; dragBuild = false; var t0 = e.touches.item(0), t1 = e.touches.item(1); pinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY); }
    else if (e.touches.length === 1) {
      var x = e.touches.item(0).clientX, y = e.touches.item(0).clientY, g = toGrid(x, y);
      lx = x; ly = y; moved = false; wasPinch = false; wasDragged = false;
      if (STATE.placing) {
        var p = STATE.placing;
        if (g.gx >= p.gx - 1 && g.gx <= p.gx + p.w && g.gy >= p.gy - 1 && g.gy <= p.gy + p.h) {
          dragBuild = true; drag = false; grabOffX = g.gx - p.gx; grabOffY = g.gy - p.gy;
        } else { drag = true; dragBuild = false; }
        return;
      }
      drag = true; dragBuild = false;
      for (var j = STATE.items.length - 1; j >= 0; j--) {
        var it = STATE.items.at(j);
        if (g.gx >= it.gx && g.gx < it.gx + it.w && g.gy >= it.gy && g.gy < it.gy + it.h) {
          holdTimer = setTimeout(function() {
            STATE.items = STATE.items.filter(function(z) { return z !== it; });
            STATE.placing = { key: it.key, label: it.name, gx: it.gx, gy: it.gy, w: it.w, h: it.h, rot: it.rot || 0, origItem: it, origGx: it.gx, origGy: it.gy, origW: it.w, origH: it.h, origRot: it.rot || 0 };
            STATE.selected = null; drag = false; dragBuild = true; wasDragged = true; grabOffX = Math.floor(it.w / 2); grabOffY = Math.floor(it.h / 2);
            syncArcMenu(); syncActionBar();
          }, 450);
          break;
        }
      }
    }
  }, { passive: false });

  canvas.addEventListener('touchmove', function(e) {
    if (document.getElementById('clean-modal')) return;
    e.preventDefault();
    if (e.touches.length >= 2) { clearHold(); var t0 = e.touches.item(0), t1 = e.touches.item(1); var nd = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY); if (pinchDist > 0) STATE.zoom = Math.max(0.32, Math.min(2.2, STATE.zoom * (nd / pinchDist))); pinchDist = nd; return; }
    if (wasPinch || e.touches.length !== 1) return;
    var nx = e.touches.item(0).clientX, ny = e.touches.item(0).clientY;
    if (Math.abs(nx - lx) > 16 || Math.abs(ny - ly) > 16) { moved = true; clearHold(); }
    if (dragBuild && STATE.placing) {
      wasDragged = true;
      var g = toGrid(nx, ny);
      STATE.placing.gx = Math.max(0, Math.min(24 - STATE.placing.w, g.gx - grabOffX));
      STATE.placing.gy = Math.max(0, Math.min(24 - STATE.placing.h, g.gy - grabOffY));
    } else if (drag) { STATE.camX += nx - lx; STATE.camY += ny - ly; }
    lx = nx; ly = ny;
  }, { passive: false });

  canvas.addEventListener('touchend', function(e) {
    clearHold();
    if (e.touches.length === 0) {
      if (!moved && !wasPinch && !wasDragged && e.changedTouches.length === 1) {
        var tch = e.changedTouches.item(0);
        handleTap(tch.clientX, tch.clientY);
      }
      drag = false; dragBuild = false; wasDragged = false; wasPinch = false; pinchDist = 0;
    }
  });

  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var st = REALMS[STATE.realm] || REALMS.verdant, now = Date.now();
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, W, H);
    drawDiamond(-4, -4, 32, 32, '#0369a1', '#38bdf8'); drawDiamond(0, 0, 24, 24, st.tile, st.line);
    drawWall(0, -1.5, 24, 1.5, 14, '#92400e'); drawWall(-1.5, 0, 1.5, 24, 14, '#92400e');
    drawWall(0, 24, 9, 1.5, 14, '#a16207'); drawWall(15, 24, 9, 1.5, 14, '#a16207'); drawWall(24, 0, 1.5, 24, 14, '#a16207');
    STATE.items.slice().sort(function(a, b) { return (a.gx + a.gy) - (b.gx + b.gy); }).forEach(function(it) {
      if (it.endAt > 0 && now >= it.endAt) { it.endAt = 0; if (STATE.selected === it) syncArcMenu(); }
      var building = it.endAt > now;
      drawDiamond(it.gx, it.gy, it.w, it.h, STATE.selected === it ? 'rgba(250,204,21,0.35)' : 'rgba(0,0,0,0.16)', '#fef08a');
      var c = toIso(it.gx + it.w / 2, it.gy + it.h / 2);
      drawBuildingModel(ctx, it.key, c.x, c.y, STATE.zoom, building, it.rot || 0);
      if (building) {
        ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(c.x - 36, c.y - 36 * STATE.zoom, 72, 16);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('🔨 ' + fmtTime((it.endAt - now) / 1000), c.x, c.y - 36 * STATE.zoom + 12);
      }
    });
    if (STATE.placing) {
      var p = STATE.placing, ok = !isBlocked(p.gx, p.gy, p.w, p.h), pc = toIso(p.gx + p.w / 2, p.gy + p.h / 2);
      drawDiamond(p.gx, p.gy, p.w, p.h, ok ? 'rgba(34,197,94,0.45)' : 'rgba(239,68,68,0.45)', '#fff');
      drawBuildingModel(ctx, p.key, pc.x, pc.y, STATE.zoom, false, p.rot || 0);
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();

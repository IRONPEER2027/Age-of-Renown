(function() {
  'use strict';
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function(regs) {
      regs.forEach(function(r) { r.unregister(); });
    });
  }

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
    verdant: { bg: '#4f8034', tile: '#6ca349', line: '#365314' }, green:   { bg: '#4f8034', tile: '#6ca349', line: '#365314' },
    frost:   { bg: '#cbd5e1', tile: '#f1f5f9', line: '#64748b' }, ice:     { bg: '#cbd5e1', tile: '#f1f5f9', line: '#64748b' },
    dunes:   { bg: '#d99b43', tile: '#f3c677', line: '#92400e' }, sand:    { bg: '#d99b43', tile: '#f3c677', line: '#92400e' },
    cinder:  { bg: '#2b1712', tile: '#45231b', line: '#ea580c' }, fire:    { bg: '#2b1712', tile: '#45231b', line: '#ea580c' },
    tempest: { bg: '#0f294a', tile: '#1d4ed8', line: '#38bdf8' }, storm:   { bg: '#0f294a', tile: '#1d4ed8', line: '#38bdf8' }
  };

  var STATE = { realm: 'verdant', zoom: 0.65, camX: 0, camY: -20, selected: null, placing: null, items: new Array({ key: 'keep', name: 'Keep', lv: 1, gx: 9, gy: 2, w: 6, h: 6, endAt: 0 }) };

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

  function drawPrism(ctx, cx, cy, gw, gd, h, cL, cR, cTop, peak, style, hasDoor) {
    var topX = cx + (gw - gd) * 7, topY = cy - (gw + gd) * 3.5;
    var rX = cx + (gw + gd) * 7, rY = cy + (gw - gd) * 3.5;
    var bX = cx + (gd - gw) * 7, bY = cy + (gw + gd) * 3.5;
    var lX = cx - (gw + gd) * 7, lY = cy + (gd - gw) * 3.5;
    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = cL;
    ctx.beginPath(); ctx.moveTo(lX, lY); ctx.lineTo(bX, bY); ctx.lineTo(bX, bY - h); ctx.lineTo(lX, lY - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = cR;
    ctx.beginPath(); ctx.moveTo(bX, bY); ctx.lineTo(rX, rY); ctx.lineTo(rX, rY - h); ctx.lineTo(bX, bY - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (style === 'tudor' || style === 'base') {
      var mLX = (lX + bX) * 0.5, mLY = (lY + bY) * 0.5, mRX = (bX + rX) * 0.5, mRY = (bY + rY) * 0.5;
      ctx.strokeStyle = style === 'tudor' ? '#2d1606' : '#334155'; ctx.lineWidth = style === 'tudor' ? 1.4 : 0.9;
      ctx.beginPath();
      ctx.moveTo(mLX, mLY); ctx.lineTo(mLX, mLY - h); ctx.moveTo(mRX, mRY); ctx.lineTo(mRX, mRY - h);
      ctx.moveTo(lX, lY - h * 0.48); ctx.lineTo(bX, bY - h * 0.48); ctx.lineTo(rX, rY - h * 0.48);
      if (style === 'tudor') {
        ctx.moveTo(lX, lY - h); ctx.lineTo(mLX, mLY - h * 0.48); ctx.moveTo(bX, bY - h); ctx.lineTo(mRX, mRY - h * 0.48);
        ctx.moveTo(lX, lY); ctx.lineTo(mLX, mLY - h * 0.48); ctx.moveTo(bX, bY); ctx.lineTo(mRX, mRY - h * 0.48);
      }
      ctx.stroke();
      if (style === 'tudor' && h >= 11 && gw >= 2.2) {
        ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 0.7;
        ctx.fillRect(lX + (bX - lX) * 0.28, lY + (bY - lY) * 0.28 - h * 0.72, 4.2, 4.2); ctx.strokeRect(lX + (bX - lX) * 0.28, lY + (bY - lY) * 0.28 - h * 0.72, 4.2, 4.2);
        ctx.fillRect(bX + (rX - bX) * 0.58, bY + (rY - bY) * 0.58 - h * 0.72, 4.2, 4.2); ctx.strokeRect(bX + (rX - bX) * 0.58, bY + (rY - bY) * 0.58 - h * 0.72, 4.2, 4.2);
        ctx.fillStyle = '#facc15'; ctx.fillRect(lX + (bX - lX) * 0.66, lY + (bY - lY) * 0.66 - h * 0.44, 4.2, 5.5); ctx.strokeStyle = '#78350f'; ctx.strokeRect(lX + (bX - lX) * 0.66, lY + (bY - lY) * 0.66 - h * 0.44, 4.2, 5.5);
      }
      if (hasDoor && h >= 12 && gw >= 2.2) {
        var d0x = bX + (rX - bX) * 0.2, d0y = bY + (rY - bY) * 0.2, d1x = bX + (rX - bX) * 0.34, d1y = bY + (rY - bY) * 0.34;
        ctx.fillStyle = '#3b1d08'; ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(d0x, d0y); ctx.lineTo(d1x, d1y); ctx.lineTo(d1x, d1y - 8); ctx.quadraticCurveTo((d0x + d1x) * 0.5, (d0y + d1y) * 0.5 - 10.5, d0x, d0y - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = cTop; ctx.beginPath();
    if (peak > 0) {
      var rLX = (topX + lX) * 0.5, rLY = (topY + lY) * 0.5 - h - peak, rRX = (rX + bX) * 0.5, rRY = (rY + bY) * 0.5 - h - peak;
      ctx.moveTo(lX - 1.5, lY - h + 1); ctx.lineTo(bX, bY - h + 2); ctx.lineTo(rRX, rRY); ctx.lineTo(rLX, rLY); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,0.34)'; ctx.lineWidth = 0.75; ctx.beginPath();
      for (var r = 1; r <= 3; r++) { var rf = r / 4; ctx.moveTo(lX + (rLX - lX) * rf, lY - h + (rLY - (lY - h)) * rf); ctx.lineTo(bX + (rRX - bX) * rf, bY - h + (rRY - (bY - h)) * rf); }
      for (var c = 1; c <= 4; c++) { var cf = c / 5; ctx.moveTo(lX + (bX - lX) * cf, lY - h + (bY - lY) * cf); ctx.lineTo(rLX + (rRX - rLX) * cf, rLY + (rRY - rLY) * cf); }
      ctx.stroke();
      ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = '#291509'; ctx.beginPath(); ctx.moveTo(bX, bY - h + 2); ctx.lineTo(rX + 1.5, rY - h + 1); ctx.lineTo(rRX, rRY);
    } else {
      ctx.moveTo(topX, topY - h); ctx.lineTo(rX, rY - h); ctx.lineTo(bX, bY - h); ctx.lineTo(lX, lY - h);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function drawSmoke(ctx, x, y) {
    var t = Date.now() / 1600;

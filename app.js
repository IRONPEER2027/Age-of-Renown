(function() {
  var GRID = 30;
  var BUILDINGS = {
    keep:          { name: 'Keep',            cat: 'civil',    w: 6, h: 6, wood: 0,   stone: 0,   time: 0,    desc: 'Heart of your castle and administrative center.' },
    farmhouse:     { name: 'Farmhouse',       cat: 'civil',    w: 4, h: 4, wood: 25,  stone: 10,  time: 10,   desc: 'Produces fresh food to feed your soldiers and citizens.' },
    woodcutter:    { name: 'Woodcutter',      cat: 'civil',    w: 4, h: 4, wood: 15,  stone: 5,   time: 8,    desc: 'Harvests sturdy timber from surrounding forests.' },
    stoneQuarry:   { name: 'Stone Quarry',    cat: 'civil',    w: 4, h: 4, wood: 25,  stone: 10,  time: 12,   desc: 'Cuts heavy stone blocks for castle walls and keeps.' },
    dwelling:      { name: 'Dwelling',        cat: 'civil',    w: 3, h: 3, wood: 20,  stone: 15,  time: 10,   desc: 'Houses citizens and generates steady gold taxes.' },
    storehouse:    { name: 'Storehouse',      cat: 'civil',    w: 4, h: 4, wood: 40,  stone: 30,  time: 20,   desc: 'Expands your maximum wood and stone storage capacity.' },
    bakery:        { name: 'Bakery',          cat: 'civil',    w: 4, h: 4, wood: 60,  stone: 50,  time: 30,   desc: 'Reduces troop food consumption in your castle.' },
    flourMill:     { name: 'Flour Mill',      cat: 'civil',    w: 5, h: 3, wood: 70,  stone: 60,  time: 35,   desc: 'Boosts food production of all nearby farmhouses.' },
    granary:       { name: 'Granary',         cat: 'civil',    w: 4, h: 4, wood: 90,  stone: 80,  time: 45,   desc: 'High-yield food storage and advanced farming hub.' },
    ironMine:      { name: 'Iron Mine',       cat: 'civil',    w: 4, h: 4, wood: 110, stone: 100, time: 60,   desc: 'Extracts deep iron ore for elite weapons and armor.' },
    barracks:      { name: 'Barracks',        cat: 'military', w: 5, h: 5, wood: 50,  stone: 40,  time: 25,   desc: 'Recruits and trains melee and ranged soldiers.' },
    guardhouse:    { name: 'Guardhouse',      cat: 'military', w: 5, h: 5, wood: 45,  stone: 45,  time: 25,   desc: 'Stations city guards to detect enemy spies.' },
    defWorkshop:   { name: 'Defense Workshop',cat: 'military', w: 4, h: 5, wood: 65,  stone: 55,  time: 35,   desc: 'Crafts wall boulders, pitch cauldrons, and spikes.' },
    siegeWorkshop: { name: 'Siege Workshop',  cat: 'military', w: 4, h: 5, wood: 75,  stone: 65,  time: 40,   desc: 'Constructs battering rams, ladders, and siege towers.' },
    stables:       { name: 'Stables',         cat: 'military', w: 4, h: 4, wood: 85,  stone: 70,  time: 45,   desc: 'Trains swift warhorses to speed up marching armies.' },
    stronghold:    { name: 'Stronghold',      cat: 'military', w: 4, h: 4, wood: 95,  stone: 95,  time: 50,   desc: 'Safeguards extra troops inside fortified vaults.' },
    drillGround:   { name: 'Drill Ground',    cat: 'military', w: 5, h: 4, wood: 100, stone: 90,  time: 55,   desc: 'Increases troop recruitment speed and morale.' },
    forge:         { name: 'Forge',           cat: 'military', w: 4, h: 4, wood: 110, stone: 110, time: 60,   desc: 'Smelts iron into heavy plate armor and blades.' },
    relicus:       { name: 'Relicus',         cat: 'military', w: 4, h: 4, wood: 130, stone: 120, time: 75,   desc: 'Houses ancient commander relics and hero banners.' },
    armory:        { name: 'Armory',          cat: 'military', w: 4, h: 4, wood: 120, stone: 120, time: 70,   desc: 'Stores forged equipment and boosts garrison defense.' }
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
    realm: 'verdant', zoom: 0.56, camX: 0, camY: -20, selected: null, placing: null,
    items: new Array({ key: 'keep', name: 'Keep', lv: 1, gx: 12, gy: 0, w: 6, h: 6, rot: 0, endAt: 0 })
  };

  function fmtTime(sec) {
    var s = Math.max(0, Math.ceil(sec)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return (h < 10 ? '0' + h : h) + ':' + (m < 10 ? '0' + m : m) + ':' + (r < 10 ? '0' + r : r);
  }

  function isBlocked(gx, gy, w, h) {
    if (gx < 0 || gy < 0 || (gx + w) > GRID || (gy + h) > GRID) return true;
    for (var i = 0; i < STATE.items.length; i++) {
      var it = STATE.items.at(i);
      if (gx < (it.gx + it.w) && (gx + w) > it.gx && gy < (it.gy + it.h) && (gy + h) > it.gy) return true;
    }
    return false;
  }

  function openBox(title) {
    var old = document.getElementById('clean-modal'); if (old) old.remove();
    var m = document.createElement('div'); m.id = 'clean-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.72);display:flex;align-items:center;justify-content:center;z-index:99999;padding:12px;';
    m.onclick = function(e) { if (e.target === m) m.remove(); };
    var box = document.createElement('div');
    box.style.cssText = 'background:#f5ebd6;border:3px solid #6b4423;border-radius:12px;width:100%;max-width:440px;max-height:82vh;overflow-y:auto;padding:12px;color:#1c1208;font-family:sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.6);';
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #cbb692;padding-bottom:8px;margin-bottom:10px;';
    head.innerHTML = '<b style="color:#451a03;font-size:14px;">' + title + '</b>';
    var xBtn = document.createElement('button'); xBtn.type = 'button'; xBtn.textContent = 'X';
    xBtn.style.cssText = 'background:#991b1b;color:#fff;border:1.5px solid #fef3c7;border-radius:6px;width:28px;height:26px;font-weight:bold;cursor:pointer;';
    function closeMe(e) { if (e) { e.preventDefault(); e.stopPropagation(); } m.remove(); }
    xBtn.onclick = closeMe; xBtn.ontouchend = closeMe;
    head.appendChild(xBtn); box.appendChild(head); m.appendChild(box); document.body.appendChild(m);
    return { m: m, box: box };
  }

  function drawPrism(ctx, cx, cy, gw, gd, h, cL, cR, cTop, peak, style, hasDoor, rot) {
    var rDir = (rot || 0) % 4, r90 = (rDir % 2) === 1;
    var topX = cx + (gw - gd) * 7.5, topY = cy - (gw + gd) * 3.75;
    var rX   = cx + (gw + gd) * 7.5, rY   = cy + (gw - gd) * 3.75;
    var bX   = cx + (gd - gw) * 7.5, bY   = cy + (gw + gd) * 3.75;
    var lX   = cx - (gw + gd) * 7.5, lY   = cy - (gd - gw) * 3.75;

    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = cL;
    ctx.beginPath(); ctx.moveTo(lX, lY); ctx.lineTo(bX, bY); ctx.lineTo(bX, bY - h); ctx.lineTo(lX, lY - h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = cR;
    ctx.beginPath(); ctx.moveTo(bX, bY); ctx.lineTo(rX, rY); ctx.lineTo(rX, rY - h); ctx.lineTo(bX, bY - h); ctx.closePath(); ctx.fill(); ctx.stroke();

    if (style === 'tudor' || style === 'base') {
      var mLX = (lX + bX) * 0.5, mLY = (lY + bY) * 0.5;
      var mRX = (bX + rX) * 0.5, mRY = (bY + rY) * 0.5;
      ctx.strokeStyle = style === 'tudor' ? '#2d1606' : '#334155'; ctx.lineWidth = 1.2;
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
        ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 0.8;
        ctx.fillRect(lX + (bX - lX) * 0.28, lY + (bY - lY) * 0.28 - h * 0.72, 4.2, 4.5);
        ctx.strokeRect(lX + (bX - lX) * 0.28, lY + (bY - lY) * 0.28 - h * 0.72, 4.2, 4.5);
        ctx.fillRect(bX + (rX - bX) * 0.58, bY + (rY - bY) * 0.58 - h * 0.72, 4.2, 4.5);
        ctx.strokeRect(bX + (rX - bX) * 0.58, bY + (rY - bY) * 0.58 - h * 0.72, 4.2, 4.5);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(lX + (bX - lX) * 0.66, lY + (bY - lY) * 0.66 - h * 0.72, 5, 5);
        ctx.strokeStyle = '#78350f'; ctx.strokeRect(lX + (bX - lX) * 0.66, lY + (bY - lY) * 0.66 - h * 0.72, 5, 5);
      }
    }

    if (hasDoor && h >= 12 && gw >= 2.2 && rDir < 2) {
      var d0X = r90 ? (lX + (bX - lX) * 0.66) : (bX + (rX - bX) * 0.2);
      var d0Y = r90 ? (lY + (bY - lY) * 0.66) : (bY + (rY - bY) * 0.2);
      var d1X = r90 ? (lX + (bX - lX) * 0.8)  : (bX + (rX - bX) * 0.34);
      var d1Y = r90 ? (lY + (bY - lY) * 0.8)  : (bY + (rY - bY) * 0.34);
      ctx.fillStyle = '#3b1d08'; ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(d0X, d0Y); ctx.lineTo(d1X, d1Y); ctx.lineTo(d1X, d1Y - 9); ctx.lineTo(d0X, d0Y - 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = cTop; ctx.beginPath();
    if (peak > 0) {
      if (!r90) {
        var rLX = (topX + lX) * 0.5, rLY = (topY + lY) * 0.5 - h - peak;
        var rRX = (rX + bX) * 0.5,   rRY = (rY + bY) * 0.5 - h - peak;
        ctx.moveTo(lX, lY - h); ctx.lineTo(bX, bY - h); ctx.lineTo(rRX, rRY); ctx.lineTo(rLX, rLY); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.34)'; ctx.lineWidth = 0.75; ctx.beginPath();
        for (var r = 1; r <= 3; r++) { var rf = r / 4; ctx.moveTo(lX + (rLX - lX) * rf, (lY - h) + (rLY - (lY - h)) * rf); ctx.lineTo(bX + (rRX - bX) * rf, (bY - h) + (rRY - (bY - h)) * rf); }
        for (var c = 1; c <= 4; c++) { var cf = c / 5; ctx.moveTo(lX + (bX - lX) * cf, (lY - h) + (bY - lY) * cf); ctx.lineTo(rLX + (rRX - rLX) * cf, rLY + (rRY - rLY) * cf); }
        ctx.stroke();
        ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = '#3b1d08'; ctx.beginPath();
        ctx.moveTo(bX, bY - h); ctx.lineTo(rX, rY - h); ctx.lineTo(topX, topY - h); ctx.lineTo(rRX, rRY); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        var gTX = (topX + rX) * 0.5, gTY = (topY + rY) * 0.5 - h - peak;
        var gBX = (lX + bX) * 0.5, gBY = (lY + bY) * 0.5 - h - peak;
        ctx.moveTo(bX, bY - h); ctx.lineTo(rX, rY - h); ctx.lineTo(gTX, gTY); ctx.lineTo(gBX, gBY); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.34)'; ctx.lineWidth = 0.75; ctx.beginPath();
        for (var r2 = 1; r2 <= 3; r2++) { var rf2 = r2 / 4; ctx.moveTo(bX + (gBX - bX) * rf2, (bY - h) + (gBY - (bY - h)) * rf2); ctx.lineTo(rX + (gTX - rX) * rf2, (rY - h) + (gTY - (rY - h)) * rf2); }
        for (var c2 = 1; c2 <= 4; c2++) { var cf2 = c2 / 5; ctx.moveTo(bX + (rX - bX) * cf2, (bY - h) + (rY - bY) * cf2); ctx.lineTo(gBX + (gTX - gBX) * cf2, gBY + (gTY - gBY) * cf2); }
        ctx.stroke();
        ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 1.1; ctx.fillStyle = '#3b1d08'; ctx.beginPath();
        ctx.moveTo(lX, lY - h); ctx.lineTo(bX, bY - h); ctx.lineTo(gBX, gBY); ctx.lineTo(topX, topY - h); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    } else {
      ctx.moveTo(topX, topY - h); ctx.lineTo(rX, rY - h); ctx.lineTo(bX, bY - h); ctx.lineTo(lX, lY - h);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function drawSmoke(ctx, x, y) {
    var t = Date.now() / 1600;
    for (var i = 0; i < 9; i++) {
      var p = (t + i / 9) % 1, sx = x + p * 7 + Math.sin(p * 3.2 + i) * (0.8 + p * 4), sy = y - p * 26, r = 1.4 + p * 4.4;
      var g = ctx.createRadialGradient(sx, sy, 0.2, sx, sy, r);
      g.addColorStop(0, 'rgba(248,250,252,' + ((1 - p) * 0.34).toFixed(2) + ')');
      g.addColorStop(1, 'rgba(203,213,225,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawBuildingModel(ctx, key, cx, cy, zoom, underBuild, rot) {
    var rDir = (rot || 0) % 4, flip = (rDir === 2 || rDir === 3) ? -1 : 1, r90 = (rDir % 2) === 1;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(zoom, zoom);
    if (key === 'keep') {
      drawPrism(ctx, 0, 0, 6, 6, 15, '#64748b', '#475569', '#94a3b8', 0, 'base', false, rDir);
      drawPrism(ctx, -5 * flip, -6, 3.8, 3.8, 22, '#f5ebd6', '#d6c7a9', '#b91c1c', 9, 'tudor', false, rDir);
      drawPrism(ctx, 13 * flip, 2, 2.5, 2.5, 17, '#f5ebd6', '#d6c7a9', '#991b1b', 7, 'tudor', true, rDir);
      drawPrism(ctx, -14 * flip, 8, 2.3, 2.3, 15, '#f5ebd6', '#d6c7a9', '#991b1b', 6, 'tudor', false, rDir);
      ctx.fillStyle = '#334155'; ctx.fillRect((-6 * flip) - 1, -43, 2, 9);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo((-6 * flip) + 1, -43); ctx.lineTo((-6 * flip) + 10 * flip, -40); ctx.lineTo((-6 * flip) + 1, -37); ctx.fill();
    } else if (key === 'farmhouse') {
      drawPrism(ctx, 0, 0, 4, 4, 13, '#f5ebd6', '#d6c7a9', '#eab308', 8, 'tudor', true, rDir);
      drawSmoke(ctx, 8 * flip, -24);
    } else if (key === 'dwelling') {
      drawPrism(ctx, 0, 0, 3, 3, 12, '#f5ebd6', '#d6c7a9', '#c2410c', 7, 'tudor', true, rDir);
    } else if (key === 'woodcutter') {
      drawPrism(ctx, 0, 0, 4, 4, 13, '#b45309', '#78350f', '#92400e', 8, 'tudor', true, rDir);
      drawSmoke(ctx, 7 * flip, -23);
    } else if (key === 'stoneQuarry') {
      drawPrism(ctx, 0, 0, 4, 4, 12, '#64748b', '#475569', '#94a3b8', 7, 'base', true, rDir);
    } else if (key === 'storehouse') {
      drawPrism(ctx, 0, 0, 4, 4, 15, '#f5ebd6', '#d6c7a9', '#b45309', 8, 'tudor', true, rDir);
    } else if (key === 'bakery') {
      drawPrism(ctx, 0, 0, 4, 4, 14, '#f5ebd6', '#d6c7a9', '#ea580c', 8, 'tudor', true, rDir);
      drawSmoke(ctx, 9 * flip, -25);
    } else if (key === 'flourMill') {
      drawPrism(ctx, 0, 0, r90 ? 3 : 5, r90 ? 5 : 3, 14, '#f5ebd6', '#d6c7a9', '#d97706', 8, 'tudor', true, rDir);
      var a = Date.now() / 600, bx = (r90 ? 11 : -11) * flip;
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2;
      for (var i = 0; i < 4; i++) {
        var ang = a + i * (Math.PI / 2);
        ctx.beginPath(); ctx.moveTo(bx, -16); ctx.lineTo(bx + Math.cos(ang) * 14, -16 + Math.sin(ang) * 14); ctx.stroke();
      }
    } else if (key === 'granary') {
      drawPrism(ctx, 0, 0, 4, 4, 16, '#f5ebd6', '#d6c7a9', '#ca8a04', 9, 'tudor', true, rDir);
    } else if (key === 'ironMine') {
      drawPrism(ctx, 0, 0, 4, 4, 13, '#475569', '#334155', '#1e293b', 7, 'base', true, rDir);
      drawSmoke(ctx, 8 * flip, -23);
    } else if (key === 'guardhouse') {
      drawPrism(ctx, 0, 0, 5, 5, 19, '#94a3b8', '#64748b', '#1d4ed8', 9, 'base', true, rDir);
    } else if (key === 'barracks') {
      drawPrism(ctx, 0, 0, 5, 5, 19, '#f5ebd6', '#d6c7a9', '#b91c1c', 10, 'tudor', true, rDir);
      ctx.fillStyle = '#334155'; ctx.fillRect((-2 * flip) - 1, -38, 2, 9);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo((-2 * flip) + 1, -38); ctx.lineTo((-2 * flip) + 10 * flip, -35); ctx.lineTo((-2 * flip) + 1, -32); ctx.fill();
    } else if (key === 'defWorkshop') {
      drawPrism(ctx, 0, 0, r90 ? 5 : 4, r90 ? 4 : 5, 16, '#94a3b8', '#64748b', '#78350f', 8, 'base', true, rDir);
    } else if (key === 'siegeWorkshop') {
      drawPrism(ctx, 0, 0, r90 ? 5 : 4, r90 ? 4 : 5, 16, '#b45309', '#78350f', '#991b1b', 8, 'tudor', true, rDir);
      drawSmoke(ctx, 9 * flip, -27);
    } else if (key === 'stables') {
      drawPrism(ctx, 0, 0, 4, 4, 14, '#b45309', '#78350f', '#d97706', 8, 'tudor', true, rDir);
    } else if (key === 'stronghold') {
      drawPrism(ctx, 0, 0, 4, 4, 21, '#64748b', '#475569', '#94a3b8', 8, 'base', true, rDir);
    } else if (key === 'forge') {
      drawPrism(ctx, 0, 0, 4, 4, 15, '#64748b', '#475569', '#ea580c', 8, 'base', true, rDir);
      drawSmoke(ctx, 8 * flip, -25);
    } else if (key === 'relicus') {
      drawPrism(ctx, 0, 0, 4, 4, 17, '#f5ebd6', '#d6c7a9', '#6d28d9', 10, 'tudor', true, rDir);
    } else if (key === 'armory') {
      drawPrism(ctx, 0, 0, 4, 4, 16, '#94a3b8', '#64748b', '#1e40af', 8, 'base', true, rDir);
    } else if (key === 'drillGround') {
      drawPrism(ctx, 0, 0, r90 ? 4 : 5, r90 ? 5 : 4, 12, '#d97706', '#b45309', '#dc2626', 6, 'tudor', true, rDir);
    } else {
      drawPrism(ctx, 0, 0, 4, 4, 20, '#855834', '#57371d', '#7f1d1d', 13, 'tudor', true, rDir);
    }
    if (underBuild) {
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.strokeRect(-24, -32, 48, 38);
      ctx.beginPath(); ctx.moveTo(-24, -32); ctx.lineTo(24, 6); ctx.moveTo(24, -32); ctx.lineTo(-24, 6); ctx.stroke();
    }
    ctx.restore();
  }

  function spinPlacing() {
    var p = STATE.placing; if (!p) return;
    p.rot = ((p.rot || 0) + 1) % 4;
    var tmp = p.w; p.w = p.h; p.h = tmp;
    p.gx = Math.max(0, Math.min(GRID - p.w, p.gx));
    p.gy = Math.max(0, Math.min(GRID - p.h, p.gy));
  }

  function syncActionBar() {
    var old = document.getElementById('place-dock-bar'); if (old) old.remove();
    if (!STATE.placing) return;
    var p = STATE.placing, bar = document.createElement('div'); bar.id = 'place-dock-bar';
    bar.style.cssText = 'position:fixed;bottom:56px;left:50%;transform:translateX(-50%);display:flex;gap:8px;background:rgba(28,18,8,0.94);padding:7px 10px;border-radius:12px;border:2px solid #d97706;z-index:99998;box-shadow:0 6px 20px rgba(0,0,0,0.65);';
    var noBtn = document.createElement('button'); noBtn.type = 'button'; noBtn.textContent = 'Cancel';
    noBtn.style.cssText = 'background:#b91c1c;color:#fff;border:none;border-radius:8px;padding:7px 11px;font-weight:bold;font-size:12px;';
    noBtn.onclick = function() { if (p.origItem) { p.origItem.gx = p.origGx; p.origItem.gy = p.origGy; STATE.items.push(p.origItem); } STATE.placing = null; syncActionBar(); };
    var spBtn = document.createElement('button'); spBtn.type = 'button'; spBtn.textContent = 'Spin';
    spBtn.style.cssText = 'background:#d97706;color:#fff;border:none;border-radius:8px;padding:7px 11px;font-weight:bold;font-size:12px;';
    spBtn.onclick = function() { spinPlacing(); };
    var okBtn = document.createElement('button'); okBtn.type = 'button'; okBtn.textContent = 'Place';
    okBtn.style.cssText = 'background:#4d9e19;color:#fff;border:none;border-radius:8px;padding:7px 13px;font-weight:bold;font-size:12px;';
    okBtn.onclick = function() {
      if (isBlocked(p.gx, p.gy, p.w, p.h)) return;
      if (p.origItem) { p.origItem.gx = p.gx; p.origItem.gy = p.gy; p.origItem.w = p.w; p.origItem.h = p.h; p.origItem.rot = p.rot || 0; STATE.items.push(p.origItem); }
      else { STATE.items.push({ key: p.key, name: p.label, lv: 1, gx: p.gx, gy: p.gy, w: p.w, h: p.h, rot: p.rot || 0, endAt: Date.now() + (BUILDINGS[p.key] ? BUILDINGS[p.key].time * 1000 : 10000) }); }
      STATE.placing = null; syncActionBar(); syncArcMenu();
    };
    bar.appendChild(noBtn); bar.appendChild(spBtn); bar.appendChild(okBtn); document.body.appendChild(bar);
  }

  function syncArcMenu() {
    var old = document.getElementById('e4k-arc-menu'); if (old) old.remove();
    if (!STATE.selected || STATE.placing) return;
    var sel = STATE.selected, now = Date.now(), isBuild = sel.endAt > now;
    var wrap = document.createElement('div'); wrap.id = 'e4k-arc-menu';
    wrap.style.cssText = 'position:fixed;right:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;z-index:99997;';
    var hdr = document.createElement('div');
    hdr.style.cssText = 'background:rgba(28,18,8,0.92);color:#fef08a;border:1.5px solid #d97706;border-radius:8px;padding:5px 8px;font:bold 11px sans-serif;text-align:center;';
    hdr.textContent = sel.name + ' (Lv.' + (sel.lv || 1) + ')';
    wrap.appendChild(hdr);
    var infoFn = function() { var b = BUILDINGS[sel.key]; openBox(sel.name + ' - Info').box.innerHTML += '<p style="font-size:12px;line-height:1.5;">' + (b ? b.desc : 'Castle structure.') + '</p>'; };
    var moveFn = function() {
      STATE.items = STATE.items.filter(function(z) { return z !== sel; });
      STATE.placing = { key: sel.key, label: sel.name, gx: sel.gx, gy: sel.gy, w: sel.w, h: sel.h, rot: sel.rot || 0, origItem: sel, origGx: sel.gx, origGy: sel.gy };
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
      acts.push({ icon: '⚡', label: 'Complete (Free)', col: '#4d9e19', fn: function() { sel.endAt = 0; syncArcMenu(); } });
      acts.push({ icon: '⏳', label: 'Skip time', col: '#d97706', fn: function() { window.openSkipModal(sel); } });
      acts.push({ icon: '✥', label: 'Move', col: '#2563eb', fn: moveFn });
      acts.push({ icon: '↻', label: 'Spin', col: '#9333ea', fn: spinFn });
      acts.push({ icon: 'i', label: 'Building info', col: '#0284c7', fn: infoFn });
    } else {
      acts.push({ icon: '⬆', label: 'Upgrade', col: '#4d9e19', fn: function() { sel.lv = (sel.lv || 1) + 1; sel.endAt = Date.now() + 15000; syncArcMenu(); } });
      acts.push({ icon: '✥', label: 'Move', col: '#2563eb', fn: moveFn });
      acts.push({ icon: '↻', label: 'Spin', col: '#9333ea', fn: spinFn });
      acts.push({ icon: 'i', label: 'Building info', col: '#0284c7', fn: infoFn });
      if (sel.key !== 'keep') acts.push({ icon: '✖', label: 'Demolish', col: '#b91c1c', fn: function() { STATE.items = STATE.items.filter(function(z) { return z !== sel; }); STATE.selected = null; syncArcMenu(); } });
    }
    acts.forEach(function(item) {
      var btn = document.createElement('button'); btn.type = 'button';
      btn.style.cssText = 'display:flex;align-items:center;gap:8px;background:rgba(28,18,8,0.92);color:#fff;border:1.5px solid #cbb692;border-radius:10px;padding:6px 10px;font:bold 11px sans-serif;cursor:pointer;';
      btn.innerHTML = '<span style="background:' + item.col + ';color:#fff;border-radius:50%;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;">' + item.icon + '</span><span>' + item.label + '</span>';
      btn.onclick = function(e) { e.stopPropagation(); item.fn(); };
      wrap.appendChild(btn);
    });
    document.body.appendChild(wrap);
  }

  window.openSkipModal = function(item) {
    var rem = Math.max(0, Math.ceil((item.endAt - Date.now()) / 1000));
    if (rem <= 0) { item.endAt = 0; syncArcMenu(); return; }
    var ui = openBox('Skip time: ' + item.name + ' (' + fmtTime(rem) + ')');
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;';
    new Array({ l: '1m', s: 60 }, { l: '5m', s: 300 }, { l: '10m', s: 600 }, { l: '30m', s: 1800 }).forEach(function(sk) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = '-' + sk.l;
      b.style.cssText = 'background:#fef3c7;border:1.5px solid #b45309;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer;';
      b.onclick = function() { item.endAt -= sk.s * 1000; if (Date.now() >= item.endAt) item.endAt = 0; ui.m.remove(); syncArcMenu(); };
      row.appendChild(b);
    });
    ui.box.appendChild(row);
    var fin = document.createElement('button'); fin.type = 'button'; fin.textContent = 'Finish Now (Free)';
    fin.style.cssText = 'width:100%;background:#4d9e19;color:#fff;border:none;border-radius:8px;padding:10px;font-weight:bold;cursor:pointer;';
    fin.onclick = function() { item.endAt = 0; ui.m.remove(); syncArcMenu(); };
    ui.box.appendChild(fin);
  };

  window.openBuildAndYardModal = function(cat) {
    STATE.selected = null; syncArcMenu();
    var active = cat || 'civil', ui = openBox('Build menu - ' + (active === 'civil' ? 'Civil' : 'Military'));
    var tabs = document.createElement('div'); tabs.style.cssText = 'display:flex;gap:8px;margin-bottom:10px;';
    new Array('civil', 'military').forEach(function(c) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c === 'civil' ? 'Civil' : 'Military';
      b.style.cssText = 'padding:7px;border-radius:6px;border:1px solid #6b4423;font-weight:bold;flex:1;background:' + (active === c ? '#d97706' : '#e5d5b5') + ';color:' + (active === c ? '#fff' : '#1c1208') + ';';
      b.onclick = function() { window.openBuildAndYardModal(c); }; tabs.appendChild(b);
    });
    ui.box.appendChild(tabs);
    Object.keys(BUILDINGS).forEach(function(key) {
      var b = BUILDINGS[key]; if (b.cat !== active || key === 'keep') return;
      var card = document.createElement('div'); card.style.cssText = 'background:#fffbeb;border:1.5px solid #cbb692;border-radius:8px;padding:8px;margin-bottom:8px;';
      var topBar = document.createElement('div'); topBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;cursor:pointer;';
      var nm = document.createElement('b'); nm.textContent = b.name;
      var ib = document.createElement('span'); ib.style.cssText = 'background:#0284c7;color:#fff;border-radius:50%;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:bold;'; ib.textContent = 'i';
      topBar.appendChild(nm); topBar.appendChild(ib);
      topBar.onclick = function() { var p = document.createElement('p'); p.style.cssText = 'font-size:11px;color:#57371d;margin:4px 0;'; p.textContent = b.desc; card.appendChild(p); topBar.onclick = null; };
      card.appendChild(topBar);
      var row = document.createElement('div'); row.style.cssText = 'display:flex;align-items:center;gap:8px;';
      var thumb = document.createElement('canvas'); thumb.width = 168; thumb.height = 168; thumb.style.cssText = 'width:84px;height:84px;background:#e5d5b5;border-radius:6px;flex-shrink:0;';
      drawBuildingModel(thumb.getContext('2d'), key, 84, 126, 1.08, false, 0);
      var stats = document.createElement('div'); stats.style.cssText = 'flex:1;font-size:11px;line-height:1.45;';
      stats.textContent = '🪵 ' + b.wood + '   🪨 ' + b.stone + '   ⊞ ' + b.w + 'x' + b.h + '   ⏱ ' + fmtTime(b.time);
      var btn = document.createElement('button'); btn.type = 'button'; btn.textContent = 'Build';
      btn.style.cssText = 'background:#4d9e19;color:#fff;border:2px solid #2e660b;border-radius:6px;padding:8px 12px;font-weight:bold;cursor:pointer;';
      function startPlace(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        ui.m.remove();
        STATE.placing = { key: key, label: b.name, gx: 12, gy: 12, w: b.w, h: b.h, rot: 0 };
        syncActionBar();
      }
      btn.onclick = startPlace; btn.ontouchend = startPlace;
      row.appendChild(thumb); row.appendChild(stats); row.appendChild(btn); card.appendChild(row); ui.box.appendChild(card);
    });
  };

  window.goToRealmMap = function(r, btn) { STATE.realm = (r || 'verdant').toLowerCase(); };
  window.setViewMode = function() {};
  window.openArmyAndHospitalModal = function() { openBox('Army & Barracks').box.innerHTML += '<p style="font-size:12px;">Train swordsmen, archers, and heavy knights.</p>'; };
  window.openEconomyOverviewModal = function() { openBox('Kingdom Overview').box.innerHTML += '<p style="font-size:12px;">All resource storage vaults are operating at peak capacity.</p>'; };
  window.openEquipmentHubModal = function() { openBox('Commanders').box.innerHTML += '<p style="font-size:12px;">Equip relics, helms, and blades to your generals.</p>'; };
  window.openCoatOfArmsModal = function() { openBox('Coat of Arms').box.innerHTML += '<p style="font-size:12px;">Customize your royal crest and banner colors.</p>'; };
  window.openHeirloomVaultModal = function() { openBox('Heirloom Vault').box.innerHTML += '<p style="font-size:12px;">Store rare artifacts and royal trophies.</p>'; };
  window.openAllianceAndFeastModal = function() { openBox('The Twisted Ark').box.innerHTML += '<p style="font-size:12px;">Alliance members online and ready for support.</p>'; };
  window.openMessagesInboxModal = function() { openBox('Kingdom Mail').box.innerHTML += '<p style="font-size:12px;">No unread battle reports or spy alerts.</p>'; };
  window.openCollectorFestivalModal = function() { openBox('15d Collector Festival').box.innerHTML += '<p style="font-size:12px;">Collect event tokens to unlock royal rewards.</p>'; };
  window.openAdChampionshipModal = function() { openBox('7d Ad Championship').box.innerHTML += '<p style="font-size:12px;">Compete in seasonal tasks for championship points.</p>'; };
  window.openNewRenownCompModal = function() { openBox('Renown Clash').box.innerHTML += '<p style="font-size:12px;">Earn glory points in kingdom-wide battles.</p>'; };
  window.openKingdomDerbyModal = function() { openBox('Kingdom Derby').box.innerHTML += '<p style="font-size:12px;">Complete alliance quests to advance your guild.</p>'; };
  window.openAllianceMineDigModal = function() { openBox('Royal Mine Dig').box.innerHTML += '<p style="font-size:12px;">Excavate gems and ore with your alliance.</p>'; };
  window.openHorseRaceHubModal = function() { openBox('1v1 Horse Race').box.innerHTML += '<p style="font-size:12px;">Race your finest warhorses for sprint rewards.</p>'; };
  window.openGrandTournamentModal = function() { openBox('Grand Tournament').box.textContent += ' Joust against rival lords for honor.'; };
  window.openStormIslandsModal = function() { openBox('Tempest Isles').box.textContent += ' Sail across stormy seas to claim aquamarine islands.'; };
  window.openCompDetail = function(k) { openBox((k || 'Event').toUpperCase()).box.textContent += ' Event active! Complete objectives to claim prizes.'; };

  var canvas = document.getElementById('game-canvas'), ctx = canvas.getContext('2d'), DPR = 1, W = 360, H = 640;
  canvas.style.touchAction = 'none';
  var drag = false, dragBuild = false, wasDragged = false, moved = false, wasPinch = false, pinchDist = 0, lx = 0, ly = 0, grabOffX = 0, grabOffY = 0, holdTimer = null;

  function resize() { DPR = Math.min(3, window.devicePixelRatio || 1); W = window.innerWidth; H = window.innerHeight; canvas.width = W * DPR; canvas.height = H * DPR; }
  window.addEventListener('resize', resize); resize();

  function toIso(gx, gy) { var half = GRID * 0.5, cx = gx * half, cy = gy * half; return { x: (cx - cy) * STATE.zoom + W / 2 + STATE.camX, y: (cx + cy) * 0.5 * STATE.zoom + H * 0.44 + STATE.camY }; }
  function toGrid(sx, sy) { var half = GRID * 0.5, dx = (sx - W / 2 - STATE.camX) / STATE.zoom, dy = (sy - H * 0.44 - STATE.camY) / (0.5 * STATE.zoom); return { x: Math.floor((dx + dy) / (2 * half)), y: Math.floor((dy - dx) / (2 * half)) }; }

  function drawDiamond(gx, gy, w, h, fill, stroke) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy), p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h);
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
  }

  function drawWall(gx, gy, w, h, tall, topColor) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy), p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h), lift = tall * STATE.zoom;
    ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p1.x, p1.y - lift); ctx.lineTo(p2.x, p2.y - lift); ctx.closePath(); ctx.fill();
    ctx.fillStyle = topColor; ctx.beginPath(); ctx.moveTo(p0.x, p0.y - lift); ctx.lineTo(p1.x, p1.y - lift); ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift); ctx.closePath(); ctx.fill();
  }

  function clearHold() { if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } }

  function handleTap(px, py) {
    if (document.getElementById('clean-modal')) return;
    var g = toGrid(px, py);
    if (STATE.placing) {
      STATE.placing.gx = Math.max(0, Math.min(GRID - STATE.placing.w, g.x - Math.floor(STATE.placing.w / 2)));
      STATE.placing.gy = Math.max(0, Math.min(GRID - STATE.placing.h, g.y - Math.floor(STATE.placing.h / 2)));
      return;
    }
    STATE.selected = null;
    for (var j = STATE.items.length - 1; j >= 0; j--) {
      var it = STATE.items.at(j);
      if (g.x >= it.gx && g.x < it.gx + it.w && g.y >= it.gy && g.y < it.gy + it.h) { STATE.selected = it; break; }
    }
    syncArcMenu();
  }

  canvas.addEventListener('touchstart', function(e) {
    if (document.getElementById('clean-modal')) return;
    e.preventDefault(); clearHold();
    if (e.touches.length >= 2) { wasPinch = true; drag = false; dragBuild = false; var t0 = e.touches.item(0), t1 = e.touches.item(1); pinchDist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY); }
    else if (e.touches.length === 1) {
      var x = e.touches.item(0).clientX, y = e.touches.item(0).clientY, g = toGrid(x, y);
      lx = x; ly = y; moved = false; wasPinch = false; wasDragged = false;
      if (STATE.placing) {
        var p = STATE.placing;
        if (g.x >= p.gx - 1 && g.x <= p.gx + p.w && g.y >= p.gy - 1 && g.y <= p.gy + p.h) {
          dragBuild = true; drag = false; grabOffX = g.x - p.gx; grabOffY = g.y - p.gy;
        } else { drag = true; dragBuild = false; }
        return;
      }
      drag = true; dragBuild = false;
      for (var j = STATE.items.length - 1; j >= 0; j--) {
        var it = STATE.items.at(j);
        if (g.x >= it.gx && g.x < it.gx + it.w && g.y >= it.gy && g.y < it.gy + it.h) {
          holdTimer = setTimeout(function() {
            STATE.items = STATE.items.filter(function(z) { return z !== it; });
            STATE.placing = { key: it.key, label: it.name, gx: it.gx, gy: it.gy, w: it.w, h: it.h, rot: it.rot || 0, origItem: it, origGx: it.gx, origGy: it.gy };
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
    if (e.touches.length >= 2) { clearHold(); var t0 = e.touches.item(0), t1 = e.touches.item(1), d = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY); if (pinchDist > 0) STATE.zoom = Math.max(0.32, Math.min(1.5, STATE.zoom * (d / pinchDist))); pinchDist = d; wasPinch = true; return; }
    if (wasPinch || e.touches.length !== 1) return;
    var nx = e.touches.item(0).clientX, ny = e.touches.item(0).clientY;
    if (Math.abs(nx - lx) > 16 || Math.abs(ny - ly) > 16) { moved = true; clearHold(); }
    if (dragBuild && STATE.placing) {
      wasDragged = true;
      var g = toGrid(nx, ny);
      STATE.placing.gx = Math.max(0, Math.min(GRID - STATE.placing.w, g.x - grabOffX));
      STATE.placing.gy = Math.max(0, Math.min(GRID - STATE.placing.h, g.y - grabOffY));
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
    drawDiamond(-4, -4, GRID + 8, GRID + 8, '#0369a1', '#38bdf8');
    drawDiamond(0, 0, GRID, GRID, st.tile, st.line);

    drawWall(0, -1.5, GRID, 1.5, 28, '#92400e');
    drawWall(-1.5, 0, 1.5, GRID, 28, '#92400e');

    STATE.items.slice().sort(function(a, b) { return (a.gx + a.gy) - (b.gx + b.gy); }).forEach(function(it) {
      if (it.endAt > 0 && now >= it.endAt) { it.endAt = 0; if (STATE.selected === it) syncArcMenu(); }
      var building = it.endAt > now;
      drawDiamond(it.gx, it.gy, it.w, it.h, STATE.selected === it ? 'rgba(250,204,21,0.38)' : 'rgba(254,243,199,0.28)', STATE.selected === it ? '#facc15' : '#fef08a');
      var c = toIso(it.gx + it.w / 2, it.gy + it.h / 2);
      drawBuildingModel(ctx, it.key, c.x, c.y, STATE.zoom, building, it.rot || 0);
      if (building) {
        ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(c.x - 36, c.y - 36 * STATE.zoom - 18, 72, 15);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('🔨 ' + fmtTime((it.endAt - now) / 1000), c.x, c.y - 36 * STATE.zoom - 7);
      }
    });

    if (STATE.placing) {
      var p = STATE.placing, ok = !isBlocked(p.gx, p.gy, p.w, p.h), pc = toIso(p.gx + p.w / 2, p.gy + p.h / 2);
      drawDiamond(p.gx, p.gy, p.w, p.h, ok ? 'rgba(34,197,94,0.55)' : 'rgba(239,68,68,0.55)', ok ? '#4ade80' : '#f87171');
      drawBuildingModel(ctx, p.key, pc.x, pc.y, STATE.zoom, false, p.rot || 0);
      drawDiamond(p.gx, p.gy, p.w, p.h, ok ? 'rgba(34,197,94,0.28)' : 'rgba(239,68,68,0.28)', ok ? '#4ade80' : '#f87171');
    }

    drawWall(0, GRID, 13.5, 1.5, 28, '#a16207');
    drawWall(16.5, GRID, 13.5, 1.5, 28, '#a16207');
    drawWall(GRID, 0, 1.5, GRID, 28, '#a16207');

    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();

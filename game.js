(function() {
  'use strict';

  var STATE = {
    realm: 'verdant',
    zoom: 0.65,
    camX: 0,
    camY: -20,
    selected: null,
    buildings: new Array(
      { key: 'keep', label: 'Keep Lv.1', gx: 9, gy: 3, w: 6, h: 6, color: '#991b1b' }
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

  function showPopup(title, bodyText) {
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
      padding: '14px', width: '90%', maxWidth: '400px', color: '#451a03'
    });
    box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;' +
      'border-bottom:1px solid #d97706;padding-bottom:6px;margin-bottom:8px;">' +
      '<b>' + title + '</b><button id="close-clean-modal" style="background:#b91c1c;' +
      'color:#fff;border:none;border-radius:4px;padding:3px 9px;font-weight:bold;">X</button></div>' +
      '<div style="font-size:12px;line-height:1.5;">' + bodyText + '</div>';
    m.appendChild(box);
    document.body.appendChild(m);
    document.getElementById('close-clean-modal').onclick = function() { m.remove(); };
  }
  window.goToRealmMap = function(r, btn) {
    STATE.realm = (r || 'verdant').toLowerCase();
    document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
  };

  window.setViewMode = function(mode) {
    if (mode === 'castle') showPopup('Castle & Outposts', 'Main Castle Active. 3 Outposts available to capture.');
  };

  window.openBuildAndYardModal = function(cat) {
    showPopup('Build Menu (' + (cat || 'Civil').toUpperCase() + ')',
      '• Woodcutter (5x5)<br>• Stone Quarry (5x5)<br>• Farmhouse (5x5)<br>• Barracks (6x6)<br>• Watchtower (5x5)');
  };

  window.openArmyAndHospitalModal = function() {
    showPopup('Recruit & Tools', 'Veteran Halberdier: 4,200<br>Veteran Longbowman: 4,200<br>Valkyrie Ranger: 12,400');
  };

  window.openEconomyOverviewModal = function() {
    showPopup('Kingdom Overview', 'Wood: +1,200/hr | Stone: +1,200/hr | Food: +1,850/hr | Public Order: +450');
  };

  window.openEquipmentHubModal = function(t) {
    showPopup('Commanders & Generals (' + (t || 'Equip').toUpperCase() + ')',
      'Crimson Veil Valeria (Lv.90)<br>Storm-Lord Toril (Lv.85)<br>Sovereign Commander (360%)');
  };

  window.openCoatOfArmsModal = function() { showPopup('Coat of Arms', 'Crimson & Gold Lion (+15% Glory)'); };
  window.openHeirloomVaultModal = function() { showPopup('Heirloom Vault', 'Crown of Renown Lv.10 | Sovereign Banner Lv.8'); };
  window.openAllianceAndFeastModal = function() { showPopup('The Twisted Ark', 'Leader: Sir G of Maltby (Lv.70)'); };
  window.openMessagesInboxModal = function() { showPopup('Kingdom Mail', 'No unread battle reports.'); };

  window.openCollectorFestivalModal = function() { showPopup('15d Collector Festival', 'Your Score: 1,420 pts'); };
  window.openAdChampionshipModal    = function() { showPopup('7d Ad Championship', 'Your Score: 850 pts'); };
  window.openNewRenownCompModal     = function() { showPopup('Renown Clash', 'Your Score: 3,100 pts'); };
  window.openKingdomDerbyModal      = function() { showPopup('Kingdom Derby', 'Alliance Carriage: 64,100 pts'); };
  window.openAllianceMineDigModal   = function() { showPopup('Royal Mine Dig', '3 Free Digs Ready'); };
  window.openHorseRaceHubModal      = function() { showPopup('1v1 Horse Race', 'Wins: 12'); };
  window.openGrandTournamentModal   = function() { showPopup('Grand Tournament', 'Glory: 5,400 pts'); };
  window.openStormIslandsModal      = function() { showPopup('Tempest Isles', 'Aquamarine: 4,100'); };
  window.openCompDetail             = function(k) { showPopup((k || 'Event').toUpperCase(), 'Milestone Rewards Active'); };
  var canvas = document.getElementById('game-canvas');
  var ctx = canvas.getContext('2d');
  var drag = false, moved = false, lx = 0, ly = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function toIso(gx, gy) {
    var cx = gx - 12, cy = gy - 12;
    return {
      x: (cx - cy) * 14 * STATE.zoom + canvas.width / 2 + STATE.camX,
      y: (cx + cy) * 7 * STATE.zoom + canvas.height / 2 + STATE.camY
    };
  }

  function drawDiamond(gx, gy, w, h, fill, stroke) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy);
    var p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h);
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
  }

  function drawBox(gx, gy, w, h, tall, topColor) {
    var p0 = toIso(gx, gy), p1 = toIso(gx + w, gy);
    var p2 = toIso(gx + w, gy + h), p3 = toIso(gx, gy + h);
    var lift = tall * STATE.zoom;
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift); ctx.fill();
    ctx.fillStyle = '#451a03';
    ctx.beginPath(); ctx.moveTo(p2.x, p2.y); ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p1.x, p1.y - lift); ctx.lineTo(p2.x, p2.y - lift); ctx.fill();
    ctx.fillStyle = topColor;
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y - lift); ctx.lineTo(p1.x, p1.y - lift);
    ctx.lineTo(p2.x, p2.y - lift); ctx.lineTo(p3.x, p3.y - lift); ctx.fill();
  }
  function handleTap(px, py) {
    if (px >= canvas.width - 78 && px <= canvas.width - 44 && py >= 96 && py <= 122) {
      STATE.zoom = Math.max(0.35, STATE.zoom - 0.12);
      return;
    }
    if (px >= canvas.width - 40 && px <= canvas.width - 10 && py >= 96 && py <= 122) {
      STATE.zoom = Math.min(1.4, STATE.zoom + 0.12);
      return;
    }
    showPopup('Keep Lv.1', 'Your main fortress. Tap Build below to construct buildings.');
  }

  canvas.addEventListener('touchstart', function(e) {
    if (e.touches.length === 1) {
      drag = true; moved = false;
      lx = e.touches.item(0).clientX; ly = e.touches.item(0).clientY;
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', function(e) {
    if (!drag || e.touches.length !== 1) return;
    var nx = e.touches.item(0).clientX, ny = e.touches.item(0).clientY;
    if (Math.abs(nx - lx) > 5 || Math.abs(ny - ly) > 5) moved = true;
    STATE.camX += nx - lx; STATE.camY += ny - ly;
    lx = nx; ly = ny;
  }, { passive: true });

  canvas.addEventListener('touchend', function(e) {
    drag = false;
    if (!moved && e.changedTouches.length === 1) {
      handleTap(e.changedTouches.item(0).clientX, e.changedTouches.item(0).clientY);
    }
  });

  function render() {
    var st = REALMS[STATE.realm] || REALMS.verdant;
    ctx.fillStyle = st.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawDiamond(-4, -4, 32, 32, '#0369a1', '#38bdf8');
    drawDiamond(0, 0, 24, 24, st.tile, st.line);
    drawBox(0, -1.5, 24, 1.5, 14, '#92400e');
    drawBox(-1.5, 0, 1.5, 24, 14, '#92400e');
    drawBox(0, 24, 9, 1.5, 14, '#a16207');
    drawBox(15, 24, 9, 1.5, 14, '#a16207');
    drawBox(24, 0, 1.5, 24, 14, '#a16207');
    STATE.buildings.forEach(function(b) {
      drawBox(b.gx, b.gy, b.w, b.h, 24, b.color);
    });
    ctx.fillStyle = 'rgba(15,23,42,0.88)';
    ctx.fillRect(canvas.width - 78, 96, 32, 24);
    ctx.fillRect(canvas.width - 42, 96, 32, 24);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('-', canvas.width - 62, 113);
    ctx.fillText('+', canvas.width - 26, 113);
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();

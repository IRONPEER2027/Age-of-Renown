// ============================================================================
// AGE OF RENOWN — COMPLETE MASTER GAME ENGINE (PART 1 OF 3)
// ============================================================================

const STATE = {
  playerName: 'Sir G of Maltby',
  allianceName: 'The Twisted Ark',
  currentRealm: 'green',
  viewMode: 'map',
  rubies: 0,
  coins: 0,
  feathers: 50,
  silverPieces: 1500,
  goldPieces: 500,
  resources: { wood: 0, stone: 0, food: 0, mead: 0, coal: 0, oil: 0, glass: 0, aquamarine: 0 },
  troops: {},
  tools: {},
  decorationsInventory: [],
  buildings: { keep: 1, wall: 1, gate: 1, towers: 1, stables: 1, fireStation: 0 },
  alliance: { joined: false, supportSpeedLevel: 5 },
  questProgress: { expertPlusWins: 0, masterWins: 0, masterPlusWins: 0 },
  activeEvents: {},
  mapEntities: [],
  caravans: [],
  marches: [],
  fires: [],
  messages: [],
  hospital: { capacity: 50000, wounded: {} },
  feast: null,
  selectedHorse: 'coin',
  starterGiftSent: false,
  allianceGiftSent: false
};

function fmtNum(n) {
  const v = Math.floor(n || 0);
  if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B';
  if (v >= 1e6) return (v / 1e6).toFixed(2) + 'M';
  if (v >= 1e3) return (v / 1e3).toFixed(1) + 'K';
  return v.toLocaleString();
}

function formatDurationSec(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  return h > 0 ? h + 'h ' + m + 'm ' + rem + 's' : m + 'm ' + rem + 's';
}

function createOverlayModal(id) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    el.className = 'gge-overlay';
    document.body.appendChild(el);
  }
  return el;
}

function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position: 'fixed', bottom: '58px', left: '50%', transform: 'translateX(-50%)',
    background: 'rgba(15, 20, 26, 0.94)', color: '#fde68a', border: '1px solid #d97706',
    padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold',
    zIndex: '99999', pointerEvents: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
    textAlign: 'center', maxWidth: '88vw'
  });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

function updateHudDisplay() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('hud-coins', fmtNum(STATE.coins));
  set('hud-rubies', fmtNum(STATE.rubies));
  set('hud-wood', fmtNum(STATE.resources.wood));
  set('hud-stone', fmtNum(STATE.resources.stone));
  set('hud-food', fmtNum(STATE.resources.food));
  set('hud-mead', fmtNum(STATE.resources.mead));
  set('hud-coal', fmtNum(STATE.resources.coal));
  set('hud-oil', fmtNum(STATE.resources.oil));

  const unclaimed = STATE.messages.filter(m => m.rewards && !m.claimed).length;
  set('mail-badge', unclaimed > 0 ? unclaimed + ' Gift!' : String(STATE.messages.length));
  set('fire-badge', String(STATE.fires.length));
}

function runLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  const fill = document.getElementById('loading-bar-fill');
  const text = document.getElementById('loading-bar-text');
  if (!screen || !fill || !text) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 7;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        screen.classList.add('hidden');
        setTimeout(() => screen.remove(), 450);
      }, 250);
    }
    fill.style.width = progress + '%';
    text.textContent = progress + '%';
  }, 100);
}

const REALM_STYLES = {
  green: { bg: '#4e8238', hill: '#447330', tuft: '#3b6629', tree: '#264a1c', wallWood: '#8c5a32', wallStone: '#8c9298', roof: '#b5382a' },
  ice:   { bg: '#dce8ef', hill: '#cddbe4', tuft: '#b9ccd9', tree: '#3c6356', wallWood: '#7a5c43', wallStone: '#7c8b99', roof: '#2d5e8a' },
  sands: { bg: '#e3c178', hill: '#d6b267', tuft: '#c49f54', tree: '#4e7a34', wallWood: '#9e7346', wallStone: '#c9a66b', roof: '#9e472a' },
  fire:  { bg: '#2b2625', hill: '#211d1c', tuft: '#3b3230', tree: '#1a1615', wallWood: '#5c3c28', wallStone: '#3d3635', roof: '#b82514' },
  storm: { bg: '#18587a', hill: '#144c6b', tuft: '#d9c282', tree: '#2e6b3e', wallWood: '#8c5a32', wallStone: '#78736a', roof: '#246b73' }
};

function seededNoise(x, y) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function drawCleanRealmGround(ctx, realmKey, width, height, camX, camY) {
  const style = REALM_STYLES[realmKey] || REALM_STYLES.green;
  ctx.fillStyle = style.bg;
  ctx.fillRect(0, 0, width, height);

  const cellSize = 64;
  const startCol = Math.floor(camX / cellSize) - 1;
  const endCol = startCol + Math.ceil(width / cellSize) + 2;
  const startRow = Math.floor(camY / cellSize) - 1;
  const endRow = startRow + Math.ceil(height / cellSize) + 2;

  for (let r = startRow; r < endRow; r++) {
    for (let c = startCol; c < endCol; c++) {
      const hash = seededNoise(c, r);
      const px = c * cellSize - camX + (hash * 24);
      const py = r * cellSize - camY + (seededNoise(r, c) * 24);

      if (realmKey === 'storm') {
        if (hash > 0.86) {
          ctx.fillStyle = style.hill;
          ctx.beginPath();
          ctx.ellipse(px, py, 14, 6, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        continue;
      }

      if (hash < 0.28) {
        ctx.fillStyle = style.hill;
        ctx.beginPath();
        ctx.ellipse(px, py, 13, 5, 0, Math.PI, 0);
        ctx.fill();
      } else if (hash < 0.62) {
        ctx.strokeStyle = style.tuft;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px - 3, py); ctx.lineTo(px - 4, py - 5);
        ctx.moveTo(px, py);     ctx.lineTo(px, py - 6);
        ctx.moveTo(px + 3, py); ctx.lineTo(px + 4, py - 5);
        ctx.stroke();
      } else if (hash < 0.84) {
        [[0, 0], [-5, 3], [5, 2]].forEach(([ox, oy]) => {
          ctx.fillStyle = style.tree;
          ctx.beginPath();
          ctx.moveTo(px + ox, py + oy - 9);
          ctx.lineTo(px + ox - 4, py + oy);
          ctx.lineTo(px + ox + 4, py + oy);
          ctx.closePath();
          ctx.fill();
        });
      }
    }
  }
}

function drawCleanMapEntity(ctx, x, y, entity, realmKey) {
  const style = REALM_STYLES[realmKey] || REALM_STYLES.green;
  const lvl = entity.level || 1;
  const isWood = (lvl === 1 || lvl === 2);
  const wallColor = isWood ? style.wallWood : style.wallStone;

  ctx.save();
  ctx.translate(x, y);

  if (realmKey === 'storm') {
    ctx.fillStyle = '#d9c282';
    ctx.beginPath();
    ctx.ellipse(0, 8, 30, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 7, 22, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  if (entity.type === 'castle' || entity.type === 'outpost' || entity.type === 'glory') {
    const scale = entity.type === 'outpost' ? 0.8 : 1.0;
    ctx.scale(scale, scale);

    const w = lvl === 1 ? 18 : 24;
    const h = lvl === 1 ? 9 : 12;
    ctx.fillStyle = wallColor;
    ctx.strokeStyle = '#1c1815';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -h); ctx.lineTo(w, 0); ctx.lineTo(0, h); ctx.lineTo(-w, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const keepH = lvl === 1 ? 15 : 22;
    ctx.fillStyle = wallColor;
    ctx.fillRect(-7, -keepH, 14, keepH);
    ctx.strokeRect(-7, -keepH, 14, keepH);

    ctx.fillStyle = entity.type === 'glory' ? '#8f241e' : (entity.type === 'outpost' ? '#2e7d46' : style.roof);
    ctx.beginPath();
    ctx.moveTo(-9, -keepH); ctx.lineTo(0, -keepH - 9); ctx.lineTo(9, -keepH);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = entity.bannerColor || '#e63946';
    ctx.fillRect(0, -keepH - 15, 7, 5);
  } else if (entity.type === 'samurai' || entity.type === 'nomad') {
    ctx.fillStyle = entity.type === 'samurai' ? '#9e2a2b' : '#b5651d';
    ctx.strokeStyle = '#1f1610';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -18); ctx.lineTo(15, 3); ctx.lineTo(-15, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = entity.type === 'samurai' ? '#ffd166' : '#06d6a0';
    ctx.fillRect(0, -24, 6, 4);
  } else if (entity.type === 'berimond_tower' || entity.type === 'storm_fort') {
    ctx.fillStyle = entity.type === 'storm_fort' ? '#5c6b73' : '#7f5539';
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1.2;
    ctx.fillRect(-7, -20, 14, 22);
    ctx.strokeRect(-7, -20, 14, 22);

    ctx.fillStyle = entity.type === 'storm_fort' ? '#2a9d8f' : '#d62828';
    ctx.beginPath();
    ctx.moveTo(-9, -20); ctx.lineTo(0, -28); ctx.lineTo(9, -20);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();

  if (entity.isPlayer && STATE.fires.length > 0 && typeof drawAnimatedFireAndSmoke === 'function') {
    drawAnimatedFireAndSmoke(ctx, x, y - 8, 0.75);
  }

  ctx.save();
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  const tag = entity.freeHits !== undefined ? entity.name + ' (' + entity.freeHits + '/20)' : entity.name;
  const padW = ctx.measureText(tag).width + 10;
  ctx.fillStyle = 'rgba(12, 15, 18, 0.78)';
  ctx.fillRect(x - padW / 2, y + 11, padW, 14);
  ctx.fillStyle = entity.isPlayer ? '#ffd166' : '#f1faee';
  ctx.fillText(tag, x, y + 21);
  ctx.restore();
}
// ============================================================================
// AGE OF RENOWN — COMPLETE MASTER GAME ENGINE (PART 2 OF 3)
// ============================================================================

function populateInitialMap() {
  STATE.mapEntities = [
    { id: 'player_main', type: 'castle', name: 'Sir G of Maltby', isPlayer: true, level: STATE.buildings.keep, x: 185, y: 230, bannerColor: '#f59e0b' },
    { id: 'op_1', type: 'outpost', name: 'Shiny Food OP (8 Food)', isPlayer: true, level: 1, x: 110, y: 310, bannerColor: '#10b981' },
    { id: 'op_2', type: 'outpost', name: 'Mead Outpost (6 Food)', isPlayer: true, level: 1, x: 270, y: 305, bannerColor: '#10b981' },
    { id: 'pvp_1', type: 'castle', name: 'Lord Blackwood', level: 4, x: 300, y: 185, bannerColor: '#ef4444' },
    { id: 'pvp_2', type: 'castle', name: 'Baroness Vance', level: 3, x: 95, y: 175, bannerColor: '#3b82f6' }
  ];
  for (let i = 1; i <= 6; i++) {
    STATE.mapEntities.push({ id: 'samurai_' + i, type: 'samurai', name: 'Samurai #' + i, freeHits: 20, x: 60 + i * 52, y: 390 + (i % 2) * 42 });
    STATE.mapEntities.push({ id: 'nomad_' + i, type: 'nomad', name: 'Nomad #' + i, freeHits: 20, x: 60 + i * 52, y: 480 + (i % 2) * 42 });
    STATE.mapEntities.push({ id: 'beri_' + i, type: 'berimond_tower', name: 'Beri Tower #' + i, freeHits: 20, x: 60 + i * 52, y: 570 + (i % 2) * 42 });
  }
  for (let i = 1; i <= 8; i++) {
    STATE.mapEntities.push({ id: 'glory_' + i, type: 'glory', name: 'Glory Castle #' + i, level: 5, x: 65 + ((i - 1) % 4) * 85, y: 660 + Math.floor((i - 1) / 4) * 68 });
  }
}

function switchRealm(realmKey, btnEl) {
  STATE.currentRealm = realmKey;
  document.querySelectorAll('.realm-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  showToast('Entered ' + realmKey.toUpperCase() + ' Realm');
}

function setViewMode(mode) {
  STATE.viewMode = mode;
  showToast(mode === 'castle' ? 'Castle Interior View (Level 1 Wood)' : 'World Map View');
}

function drawCastleInteriorView(ctx, width, height) {
  const style = REALM_STYLES[STATE.currentRealm] || REALM_STYLES.green;
  ctx.fillStyle = style.bg;
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const cy = height / 2 + 20;
  const isWood = STATE.buildings.keep <= 2;
  const wallCol = isWood ? style.wallWood : style.wallStone;

  // Exterior Wheel of Fortune & Master Blacksmith outside castle walls
  ctx.fillStyle = '#3b2818';
  ctx.fillRect(cx - 145, cy - 110, 48, 36);
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Wheel', cx - 121, cy - 88);

  ctx.fillStyle = '#3b2818';
  ctx.fillRect(cx + 95, cy - 110, 56, 36);
  ctx.fillStyle = '#fde68a';
  ctx.fillText('Smith', cx + 123, cy - 88);

  // Castle Curtain Wall (Starts small wood at Level 1)
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(cx - 125, cy - 55, 250, 170);
  ctx.strokeStyle = wallCol;
  ctx.lineWidth = isWood ? 8 : 13;
  ctx.strokeRect(cx - 120, cy - 50, 240, 160);

  // Corner Wall Towers
  [[-120, -50], [120, -50], [-120, 110], [120, 110]].forEach(([ox, oy]) => {
    ctx.fillStyle = wallCol;
    ctx.fillRect(cx + ox - 12, cy + oy - 12, 24, 24);
    ctx.strokeStyle = '#1f1610';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx + ox - 12, cy + oy - 12, 24, 24);
  });

  // Central Keep (Level 1 Wooden Keep)
  ctx.fillStyle = wallCol;
  ctx.fillRect(cx - 32, cy - 28, 64, 52);
  ctx.strokeRect(cx - 32, cy - 28, 64, 52);
  ctx.fillStyle = style.roof;
  ctx.beginPath();
  ctx.moveTo(cx - 36, cy - 28); ctx.lineTo(cx, cy - 54); ctx.lineTo(cx + 36, cy - 28);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('Keep Lv.' + STATE.buildings.keep + ' (' + (isWood ? 'Wood' : 'Stone') + ')', cx, cy + 38);

  const fireCoords = [[cx, cy - 20], [cx - 120, cy - 50], [cx + 120, cy - 50], [cx, cy + 110], [cx - 55, cy + 45]];
  STATE.fires.forEach((f, idx) => {
    const [fx, fy] = fireCoords[idx % fireCoords.length];
    if (typeof drawAnimatedFireAndSmoke === 'function') drawAnimatedFireAndSmoke(ctx, fx, fy, 1.0);
  });
}

const TROOP_CATALOG = {
  shield_maiden:        { name: 'Shield-maiden', type: 'atk', class: 'melee', power: 215 },
  christmas_warrior:    { name: 'Christmas Warrior', type: 'atk', class: 'melee', power: 230 },
  candy_cane_protector: { name: 'Candy Cane Protector', type: 'atk', class: 'melee', power: 225 },
  valkyrie_ranger:      { name: 'Valkyrie Ranger', type: 'atk', class: 'ranged', power: 210 },
  gingerbread_sniper:   { name: 'Jolly Gingerbread Sniper', type: 'atk', class: 'ranged', power: 225 },
  christmas_archer:     { name: 'Christmas Archer', type: 'atk', class: 'ranged', power: 220 },
  protector_north:      { name: 'Protector of the North', type: 'def', class: 'melee', power: 220 },
  christmas_guardian:   { name: 'Christmas Guardian', type: 'def', class: 'melee', power: 235 },
  vet_flame_bearer:     { name: 'Veteran Flame Bearer', type: 'def', class: 'melee', power: 205 },
  forsaken_protector:   { name: 'Forsaken Protector', type: 'def', class: 'melee', power: 225 },
  festive_guardian:     { name: 'Festive Guardian', type: 'def', class: 'melee', power: 215 },
  valkyrie_sniper:      { name: 'Valkyrie Sniper', type: 'def', class: 'ranged', power: 220 },
  forlorn_sniper:       { name: 'Forlorn Sniper', type: 'def', class: 'ranged', power: 230 },
  christmas_huntress:   { name: 'Christmas Huntress', type: 'def', class: 'ranged', power: 235 }
};

const FEAST_TIERS = {
  knights:      { id: 'knights',      name: "Hearty Knights' Feast",       foodCost: 50000,  speedPercent: 250, hoursPerTap: 6 },
  kings:        { id: 'kings',        name: "Hearty King's Feast",         foodCost: 100000, speedPercent: 500, hoursPerTap: 6 },
  aristocratic: { id: 'aristocratic', name: 'Hearty Aristocratic Banquet', foodCost: 150000, speedPercent: 800, hoursPerTap: 6 }
};

function activateOrExtendFeast(tierKey) {
  const tier = FEAST_TIERS[tierKey];
  if (!tier) return;
  if (STATE.resources.food < tier.foodCost) return showToast('Need ' + tier.foodCost.toLocaleString() + ' Food!');
  STATE.resources.food -= tier.foodCost;
  const addMs = tier.hoursPerTap * 3600 * 1000;
  const now = Date.now();
  if (STATE.feast && STATE.feast.endsAt > now && STATE.feast.tierId === tier.id) {
    STATE.feast.endsAt += addMs;
  } else {
    STATE.feast = {
      tierId: tier.id, name: tier.name, speedPercent: tier.speedPercent,
      recruitMultiplier: 1 + tier.speedPercent / 100, endsAt: now + addMs
    };
  }
  showToast(tier.name + ' (+' + tier.speedPercent + '%) active! (' + ((STATE.feast.endsAt - now) / 3600000).toFixed(1) + 'h)');
  openFeastPanelModal();
}

function openFeastPanelModal() {
  const modal = createOverlayModal('feast-modal');
  const active = STATE.feast && STATE.feast.endsAt > Date.now();
  const rem = active ? formatDurationSec((STATE.feast.endsAt - Date.now()) / 1000) : 'Inactive';
  let rows = '';
  Object.values(FEAST_TIERS).forEach(f => {
    rows += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px;margin-bottom:6px;background:#fff8eb;border:1px solid #c29b61;border-radius:6px;">' +
      '<div><strong>' + f.name + '</strong><div style="font-size:12px;color:#15803d;font-weight:bold;">+' + f.speedPercent + '% Speed • +6h per tap</div></div>' +
      '<button onclick="activateOrExtendFeast(\'' + f.id + '\')" style="background:#16a34a;color:#fff;border:none;padding:7px 11px;border-radius:6px;font-weight:bold;">' + (f.foodCost / 1000) + 'k Food</button></div>';
  });
  modal.innerHTML = '<div style="background:#f5ebd6;border:2px solid #8c6239;border-radius:12px;padding:14px;max-width:390px;width:92vw;color:#2b1d0e;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;">Hold a Feast (All Castles)</h3>' +
    '<button onclick="document.getElementById(\'feast-modal\').remove()" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">X</button></div>' +
    '<div style="font-size:12px;margin-bottom:8px;">Active: <strong>' + (active ? STATE.feast.name + ' (+' + STATE.feast.speedPercent + '%) • ' + rem : 'None') + '</strong></div>' +
    rows + '</div>';
}

function openHospitalModal() {
  const modal = createOverlayModal('hospital-modal');
  const entries = Object.entries(STATE.hospital.wounded || {}).filter(([, c]) => c > 0);
  let body = '<p style="font-size:13px;">No wounded soldiers right now.</p>';
  if (entries.length > 0) {
    body = '';
    entries.forEach(([k, c]) => {
      body += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px;background:#fff8eb;border:1px solid #c29b61;border-radius:6px;margin-bottom:5px;">' +
        '<span><strong>' + (TROOP_CATALOG[k] ? TROOP_CATALOG[k].name : k) + '</strong> (' + c + ')</span>' +
        '<button onclick="STATE.troops[\'' + k + '\']=(STATE.troops[\'' + k + '\']||0)+' + c + ';STATE.hospital.wounded[\'' + k + '\']=0;openHospitalModal();" style="background:#2563eb;color:#fff;border:none;padding:5px 10px;border-radius:5px;">Heal All</button></div>';
    });
  }
  modal.innerHTML = '<div style="background:#f5ebd6;border:2px solid #8c6239;border-radius:12px;padding:14px;max-width:390px;width:92vw;color:#2b1d0e;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;">Military Hospital (Cap: 50,000)</h3>' +
    '<button onclick="document.getElementById(\'hospital-modal\').remove()" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">X</button></div>' + body + '</div>';
}

function openTroopsOverviewModal() {
  const modal = createOverlayModal('army-modal');
  let rows = '';
  Object.entries(TROOP_CATALOG).forEach(([k, info]) => {
// ============================================================================
// AGE OF RENOWN — COMPLETE MASTER GAME ENGINE (PART 3 OF 3)
// ============================================================================

// Safe DOM UI Override for Army & Events (Guarantees zero stripped HTML tags)
openTroopsOverviewModal = function() {
  const modal = createOverlayModal('army-modal');
  modal.innerHTML = '';
  const box = document.createElement('div');
  Object.assign(box.style, { background: '#f5ebd6', border: '2px solid #8c6239', borderRadius: '12px', padding: '14px', maxWidth: '390px', width: '92vw', maxHeight: '80vh', overflowY: 'auto', color: '#2b1d0e' });
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;">Castle Garrison & Mead Army</h3><button id="close-army-btn" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">X</button></div>';
  Object.entries(TROOP_CATALOG).forEach(([k, info]) => {
    const row = document.createElement('div');
    Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', padding: '5px 8px', borderBottom: '1px solid #d6c3a3', fontSize: '12px' });
    row.textContent = (info.type === 'atk' ? '[ATK] ' : '[DEF] ') + info.name + ': ' + (STATE.troops[k] || 0).toLocaleString();
    box.appendChild(row);
  });
  modal.appendChild(box);
  document.getElementById('close-army-btn').onclick = () => modal.remove();
};

openEventFlow = function(eventKey) {
  const ev = EVENT_CONFIGS[eventKey];
  if (!ev) return;
  const modal = createOverlayModal('event-modal');
  modal.innerHTML = '';
  const box = document.createElement('div');
  Object.assign(box.style, { maxWidth: '440px', width: '92vw', background: '#f4e8d1', border: '3px solid #7c5832', borderRadius: '10px', padding: '15px', color: '#2b1d0e' });
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #c5a876;padding-bottom:8px;"><h3 style="margin:0;">' + ev.name + ' (' + ev.days + ' Days)</h3><button id="close-ev-btn" style="background:#9e2a2b;color:#fff;border:none;border-radius:4px;padding:4px 9px;">X</button></div>';
  const ul = document.createElement('ul');
  ev.rules.forEach(r => { const li = document.createElement('li'); li.textContent = r; ul.appendChild(li); });
  box.appendChild(ul);
  const nextBtn = document.createElement('button');
  nextBtn.textContent = 'Next: Choose Challenge Rank ->';
  Object.assign(nextBtn.style, { background: '#2b9348', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: '6px', fontWeight: 'bold', width: '100%' });
  nextBtn.onclick = () => openDifficultySelector(eventKey);
  box.appendChild(nextBtn);
  modal.appendChild(box);
  document.getElementById('close-ev-btn').onclick = () => modal.remove();
};

openDifficultySelector = function(eventKey) {
  const ev = EVENT_CONFIGS[eventKey];
  const modal = createOverlayModal('event-modal');
  modal.innerHTML = '';
  const box = document.createElement('div');
  Object.assign(box.style, { maxWidth: '440px', width: '92vw', maxHeight: '84vh', overflowY: 'auto', background: '#f4e8d1', border: '3px solid #7c5832', borderRadius: '10px', padding: '15px', color: '#2b1d0e' });
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;">' + ev.name + ' - Select Rank</h3><button id="close-rank-btn" style="background:#9e2a2b;color:#fff;border:none;border-radius:4px;padding:4px 9px;">X</button></div>';
  DIFFICULTY_TIERS.forEach(t => {
    const ok = t.unlocked || (t.questReq && (STATE.questProgress[t.questReq.key] || 0) >= t.questReq.target);
    const row = document.createElement('div');
    Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', marginBottom: '6px', background: ok ? '#fff8eb' : '#dcd2c0', border: '1px solid #b59461', borderRadius: '6px' });
    const info = document.createElement('div');
    info.innerHTML = '<strong>' + t.name + '</strong><div style="font-size:11px;">' + (ok ? t.mult + 'x Points & Rewards' : 'Locked: ' + t.questReq.label) + '</div>';
    const btn = document.createElement('button');
    btn.textContent = ok ? 'Select' : 'Locked';
    btn.disabled = !ok;
    Object.assign(btn.style, { background: ok ? '#d97706' : '#888', color: '#fff', border: 'none', padding: '6px 11px', borderRadius: '5px', fontWeight: 'bold' });
    btn.onclick = () => startEventRank(eventKey, t.id);
    row.appendChild(info);
    row.appendChild(btn);
    box.appendChild(row);
  });
  modal.appendChild(box);
  document.getElementById('close-rank-btn').onclick = () => modal.remove();
};

// ============================================================================
// HORSE SELECTOR (3 BOXES), RESOURCE SLIDERS + TINY HORSE & CART
// ============================================================================
const HORSE_OPTIONS = {
  coin:    { id: 'coin',    name: 'Walk / Coin Horse', speedMult: 1.0, cost: '500 Coins' },
  ruby:    { id: 'ruby',    name: 'Ruby Courser',      speedMult: 2.2, cost: '150 Rubies' },
  feather: { id: 'feather', name: 'Feather Warhorse',  speedMult: 4.0, cost: '1 Feather' }
};

function openCastleInteractionModal(entity) {
  const modal = createOverlayModal('castle-action-modal');
  modal.innerHTML = '';
  const baseSec = entity.type === 'glory' ? 840 : ((entity.type === 'samurai' || entity.type === 'nomad' || entity.type === 'berimond_tower') ? 120 : 1800);
  const horse = HORSE_OPTIONS[STATE.selectedHorse] || HORSE_OPTIONS.coin;
  const travelSec = Math.max(15, Math.round(baseSec / horse.speedMult));

  const box = document.createElement('div');
  Object.assign(box.style, { background: '#f5ebd6', border: '2px solid #8c6239', borderRadius: '12px', padding: '14px', maxWidth: '400px', width: '92vw', color: '#2b1d0e' });
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;">' + entity.name + '</h3><button id="close-ca-btn" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">X</button></div><div style="font-size:12px;font-weight:bold;margin-bottom:6px;">Select Horse (Travel: ' + formatDurationSec(travelSec) + '):</div>';

  const grid = document.createElement('div');
  Object.assign(grid.style, { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '5px', marginBottom: '10px' });
  Object.values(HORSE_OPTIONS).forEach(h => {
    const b = document.createElement('button');
    Object.assign(b.style, { padding: '7px 3px', borderRadius: '6px', border: '2px solid ' + (STATE.selectedHorse === h.id ? '#f59e0b' : '#6b5335'), background: STATE.selectedHorse === h.id ? '#fef3c7' : '#f3e5ab', fontSize: '10px', fontWeight: 'bold' });
    b.innerHTML = h.name + '<br>' + h.speedMult + 'x (' + h.cost + ')';
    b.onclick = () => { STATE.selectedHorse = h.id; openCastleInteractionModal(entity); };
    grid.appendChild(b);
  });
  box.appendChild(grid);

  const actions = document.createElement('div');
  Object.assign(actions.style, { display: 'flex', gap: '8px' });
  const resBtn = document.createElement('button');
  resBtn.textContent = 'Send Resources';
  Object.assign(resBtn.style, { flex: '1', background: '#d97706', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' });
  resBtn.onclick = () => { modal.remove(); openResourceTransportModal(entity.id, entity.name, entity.x, entity.y); };

  const atkBtn = document.createElement('button');
  atkBtn.textContent = 'Attack (' + formatDurationSec(travelSec) + ')';
  Object.assign(atkBtn.style, { flex: '1', background: '#dc2626', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' });
  atkBtn.onclick = () => { modal.remove(); launchMarch(entity.id, entity.name, entity.x, entity.y, travelSec); };

  actions.appendChild(resBtn);
  actions.appendChild(atkBtn);
  box.appendChild(actions);
  modal.appendChild(box);
  document.getElementById('close-ca-btn').onclick = () => modal.remove();
}

function launchMarch(targetId, targetName, toX, toY, travelSec) {
  const player = STATE.mapEntities[0] || { x: 185, y: 230 };
  STATE.marches.push({ targetId, targetName, fromX: player.x, fromY: player.y, toX, toY, startTime: Date.now(), arriveTime: Date.now() + travelSec * 1000 });
  const ent = STATE.mapEntities.find(e => e.id === targetId);
  if (ent && ent.freeHits > 0) ent.freeHits--;
  showToast('Army marching on ' + targetName + ' (' + formatDurationSec(travelSec) + ')!');
}

const ALL_TRANSPORT_RESOURCES = [
  { key: 'wood', label: 'Wood' }, { key: 'stone', label: 'Stone' },
  { key: 'food', label: 'Food' }, { key: 'mead', label: 'Mead' },
  { key: 'coal', label: 'Coal' }, { key: 'oil', label: 'Olive Oil' },
  { key: 'glass', label: 'Glass' }, { key: 'aquamarine', label: 'Aquamarine' }
];

function openResourceTransportModal(targetId, targetName, toX, toY) {
  const modal = createOverlayModal('transport-modal');
  modal.innerHTML = '';
  const box = document.createElement('div');
  Object.assign(box.style, { background: '#f5ebd6', border: '2px solid #8c6239', borderRadius: '12px', padding: '14px', maxWidth: '380px', width: '92vw', color: '#2b1d0e' });
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><h3 style="margin:0;font-size:15px;">Transport to ' + targetName + '</h3><button id="close-tr-btn" style="background:#991b1b;color:#fff;border:none;border-radius:5px;padding:4px 8px;">X</button></div>';

  const scroll = document.createElement('div');
  Object.assign(scroll.style, { maxHeight: '50vh', overflowY: 'auto' });
  ALL_TRANSPORT_RESOURCES.forEach(res => {
    const avail = Math.floor(STATE.resources[res.key] || 0);

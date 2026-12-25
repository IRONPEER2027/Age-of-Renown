const STATE = {
  playerName: 'Sir G of Maltby',
  allianceName: 'The Twisted Ark',
  playerLevel: 70,
  legendaryLevel: 950,
  currentRealm: 'green',
  viewMode: 'map',
  rubies: 0,
  coins: 0,
  feathers: 50,
  silverPieces: 1500,
  goldPieces: 500,
  wheelTickets: 5000, // 5,000 tickets for Sir G of Maltby; 0 for standard players
  resources: { wood: 0, stone: 0, food: 0, mead: 0, beef: 0, coal: 0, oil: 0, glass: 0, aquamarine: 0 },
  troops: {},
  tools: {},
  timeSkips: { m5: 0, m10: 0, m30: 0, h1: 0, h5: 0, h24: 0 },
  decorationsInventory: [],
  buildings: {
    keep: 1, wall: 1, gate: 1, towers: 1, stables: 1, fireStation: 0,
    barracks: 1, farmhouse: 1, granary: 0, brewery: 0, apiary: 0,
    constructionYard: 1, tavern: 1, researchTower: 1, stronghold: 1,
    watchtower: 1, drillGround: 1, hallOfLegends: 1, forge: 1, armory: 1
  },
  buildItemsEquipped: {
    keep: { appearance: 'Standard Timber', primary: 'None', secondary: 'None' },
    barracks: { appearance: 'Standard', primary: 'None', secondary: 'None' },
    granary: { appearance: 'Standard', primary: 'None', secondary: 'None' }
  },
  alliance: { joined: false, supportSpeedLevel: 5 },
  questProgress: { expertPlusWins: 0, masterWins: 0, masterPlusWins: 0, buildQuestsDone: 5 },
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
  allianceGiftSent: false,
  flashWaveSent: false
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
  return h >= 1 ? h + 'h ' + m + 'm ' + rem + 's' : m + 'm ' + rem + 's';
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

function makeModalBox(modalId, titleText, maxW) {
  const modal = createOverlayModal(modalId);
  modal.innerHTML = '';
  const box = document.createElement('div');
  Object.assign(box.style, {
    background: '#f5ebd6', border: '2px solid #8c6239', borderRadius: '12px',
    padding: '14px', maxWidth: (maxW || 420) + 'px', width: '92vw',
    maxHeight: '84vh', overflowY: 'auto', color: '#2b1d0e'
  });
  const head = document.createElement('div');
  Object.assign(head.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', borderBottom: '1px solid #c5a876', paddingBottom: '6px' });
  const h = document.createElement('h3');
  h.style.margin = '0';
  h.textContent = titleText;
  const closeBtn = document.createElement('button');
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
  setTimeout(function() { t.remove(); }, 3200);
}

function updateHudDisplay() {
  const set = function(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('hud-coins', fmtNum(STATE.coins));
  set('hud-rubies', fmtNum(STATE.rubies));
  set('hud-wood', fmtNum(STATE.resources.wood));
  set('hud-stone', fmtNum(STATE.resources.stone));
  set('hud-food', fmtNum(STATE.resources.food));
  set('hud-mead', fmtNum(STATE.resources.mead));
  set('hud-beef', fmtNum(STATE.resources.beef));
  set('hud-coal', fmtNum(STATE.resources.coal));
  set('hud-oil', fmtNum(STATE.resources.oil));

  const unclaimed = STATE.messages.filter(function(m) { return m.rewards && !m.claimed; }).length;
  set('mail-badge', unclaimed >= 1 ? unclaimed + ' Gift!' : String(STATE.messages.length));
  set('fire-badge', String(STATE.fires.length));
  set('wheel-badge', fmtNum(STATE.wheelTickets) + ' Tix');
}

function runLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  const fill = document.getElementById('loading-bar-fill');
  const text = document.getElementById('loading-bar-text');
  if (!screen || !fill || !text) return;

  let progress = 0;
  const interval = setInterval(function() {
    progress += Math.floor(Math.random() * 14) + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(function() {
        screen.classList.add('hidden');
        setTimeout(function() { screen.remove(); }, 400);
      }, 200);
    }
    fill.style.width = progress + '%';
    text.textContent = progress + '%';
  }, 90);
}

// ============================================================================
// 2.5D SHADED ISOMETRIC ARTWORK ENGINE (NO BLOCKS, TRUE TRANSPARENCY)
// ============================================================================
const REALM_STYLES = {
  green: { base: '#4b7d34', light: '#5c9441', shade: '#3a6326', hillTop: '#649e47', hillSide: '#365e23', treeDark: '#1b3b14', treeMid: '#2a5720', treeHi: '#3d782f', trunk: '#4a2e16', roofBlue: '#28527a', roofRed: '#9e3326' },
  ice:   { base: '#d4e2eb', light: '#e8f1f7', shade: '#b5c8d6', hillTop: '#f2f7fa', hillSide: '#9db5c7', treeDark: '#23423b', treeMid: '#345e54', treeHi: '#cde0e8', trunk: '#3d2c22', roofBlue: '#1f4e78', roofRed: '#7a2b2b' },
  sands: { base: '#deb96e', light: '#edd08c', shade: '#c49b4d', hillTop: '#f5dc9d', hillSide: '#b0863a', treeDark: '#2c541d', treeMid: '#3f732b', treeHi: '#58943e', trunk: '#5c3c1e', roofBlue: '#2c6975', roofRed: '#a84325' },
  fire:  { base: '#2b2422', light: '#3b312e', shade: '#1c1716', hillTop: '#4a3d39', hillSide: '#14100f', treeDark: '#1a1514', treeMid: '#2e2523', treeHi: '#d94e1f', trunk: '#171211', roofBlue: '#3b4252', roofRed: '#b82914' },
  storm: { base: '#165575', light: '#1d6b91', shade: '#0f3f59', hillTop: '#247da8', hillSide: '#0b2f42', treeDark: '#1e4d2b', treeMid: '#2f6e40', treeHi: '#459159', trunk: '#4f3219', roofBlue: '#1e607a', roofRed: '#993426' }
};

function seededNoise(x, y) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function drawShadedTree(ctx, x, y, style, scale) {
  const sc = scale || 1.0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);

  // Soft ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(3, 2, 7, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Trunk
  ctx.fillStyle = style.trunk;
  ctx.fillRect(-1.5, -5, 3, 6);

  // 3-tier layered evergreen canopy with left highlight & right shadow
  [[-4, 7], [-9, 5.5], [-14, 4]].forEach(function(tier) {
    const ty = tier[0], tw = tier[1];
    ctx.fillStyle = style.treeDark;
    ctx.beginPath();
    ctx.moveTo(0, ty - 7); ctx.lineTo(tw, ty + 2); ctx.lineTo(0, ty + 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = style.treeMid;
    ctx.beginPath();
    ctx.moveTo(0, ty - 7); ctx.lineTo(-tw, ty + 2); ctx.lineTo(0, ty + 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = style.treeHi;
    ctx.beginPath();
    ctx.moveTo(0, ty - 7); ctx.lineTo(-tw * 0.55, ty + 1); ctx.lineTo(-1, ty + 1);
    ctx.closePath();
    ctx.fill();
  });

  ctx.restore();
}

function drawPaintedRealmTerrain(ctx, realmKey, width, height, camX, camY) {
  const style = REALM_STYLES[realmKey] || REALM_STYLES.green;
  ctx.fillStyle = style.base;
  ctx.fillRect(0, 0, width, height);

  const cellSize = 76;
  const startCol = Math.floor(camX / cellSize) - 1;
  const endCol = startCol + Math.ceil(width / cellSize) + 2;
  const startRow = Math.floor(camY / cellSize) - 1;
  const endRow = startRow + Math.ceil(height / cellSize) + 2;

  for (let r = startRow; endRow >= r; r++) {
    for (let c = startCol; endCol >= c; c++) {
      const h1 = seededNoise(c, r);
      const h2 = seededNoise(r * 1.7, c * 2.3);
      const px = c * cellSize - camX + (h1 * 32);
      const py = r * cellSize - camY + (h2 * 32);

      if (realmKey === 'storm') {
        // Shaded ocean swells & occasional coral shoal
        ctx.strokeStyle = style.hillTop;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0.2, 1.3);
        ctx.stroke();
        continue;
      }

      // 1. Shaded rolling grassy/snowy/sandy knoll
      if (0.34 >= h1) {
        const grad = ctx.createLinearGradient(px - 18, py - 8, px + 18, py + 6);
        grad.addColorStop(0, style.hillTop);
        grad.addColorStop(1, style.hillSide);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(px, py, 19, 8, 0, Math.PI, 0);
        ctx.fill();
      }

      // 2. Dappled meadow grass tufts
      if (h2 >= 0.45) {
        ctx.strokeStyle = style.shade;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(px - 4, py + 3); ctx.lineTo(px - 5, py - 3);
        ctx.moveTo(px, py + 4);     ctx.lineTo(px, py - 4);
        ctx.moveTo(px + 4, py + 3); ctx.lineTo(px + 5, py - 3);
        ctx.stroke();
      }

// ============================================================================
// AGE OF RENOWN — MASTER GAME ENGINE (PART 2 OF 2)
// ============================================================================

function drawCastleCornerTurrets(ctx, wallLeft, wallRight, roofCol) {
  const coords = [
    { x: -26, y: -4 },
    { x: 26, y: -4 },
    { x: 0, y: -16 },
    { x: 0, y: 12 }
  ];
  coords.forEach(function(pt) {
    ctx.fillStyle = wallLeft;
    ctx.fillRect(pt.x - 4, pt.y - 10, 4, 10);
    ctx.fillStyle = wallRight;
    ctx.fillRect(pt.x, pt.y - 10, 4, 10);
    ctx.fillStyle = roofCol;
    ctx.beginPath();
    ctx.moveTo(pt.x - 5, pt.y - 10);
    ctx.lineTo(pt.x, pt.y - 16);
    ctx.lineTo(pt.x + 5, pt.y - 10);
    ctx.closePath();
    ctx.fill();
  });
}

function populateInitialMap() {
  STATE.mapEntities = [
    { id: 'player_main', type: 'castle', name: 'Sir G of Maltby', isPlayer: true, level: STATE.buildings.keep, x: 185, y: 225, bannerColor: '#f59e0b' },
    { id: 'op_1', type: 'outpost', name: 'Shiny Food OP (8 Food)', isPlayer: true, level: 1, x: 105, y: 300, bannerColor: '#10b981' },
    { id: 'op_2', type: 'outpost', name: 'Mead & Beef OP (6 Food)', isPlayer: true, level: 1, x: 270, y: 295, bannerColor: '#10b981' },
    { id: 'pvp_1', type: 'castle', name: 'Lord Blackwood', level: 4, x: 305, y: 175, bannerColor: '#ef4444' },
    { id: 'pvp_2', type: 'castle', name: 'Baroness Vance', level: 3, x: 90, y: 165, bannerColor: '#3b82f6' },
    { id: 'rb_1', type: 'teepee', name: 'Robber Baron Lv.25', level: 25, x: 55, y: 245 },
    { id: 'rb_2', type: 'teepee', name: 'Robber Baron Lv.40', level: 40, x: 325, y: 250 },
    { id: 'rv_food', type: 'resource_village', name: '+50% Food & Beef Village', owned: true, bonus: '+50% Food & Beef', x: 135, y: 140 },
    { id: 'rv_mead', type: 'resource_village', name: '+50% Mead & Res Village', owned: true, bonus: '+50% Mead & Resources', x: 245, y: 140 }
  ];

  for (let i = 1; 6 >= i; i++) {
    STATE.mapEntities.push({ id: 'samurai_' + i, type: 'samurai', name: 'Samurai #' + i, freeHits: 20, x: 55 + i * 52, y: 385 + (i % 2) * 40 });
    STATE.mapEntities.push({ id: 'nomad_' + i, type: 'nomad', name: 'Nomad Teepee #' + i, freeHits: 20, x: 55 + i * 52, y: 470 + (i % 2) * 40 });
    STATE.mapEntities.push({ id: 'beri_' + i, type: 'berimond_tower', name: 'Beri Tower #' + i, freeHits: 20, x: 55 + i * 52, y: 555 + (i % 2) * 40 });
  }

  for (let i = 1; 8 >= i; i++) {
    STATE.mapEntities.push({ id: 'glory_' + i, type: 'glory', name: 'Glory Castle #' + i, level: 5, x: 65 + ((i - 1) % 4) * 85, y: 645 + Math.floor((i - 1) / 4) * 68 });
  }

  const fortLevels = new Array(40, 50, 60, 70, 80, 90, 100);
  fortLevels.forEach(function(flv, idx) {
    STATE.mapEntities.push({
      id: 'storm_fort_' + flv, type: 'storm_fort',
      name: 'Storm Fort Lv.' + flv + ' (8 Wins)',
      level: flv, maxTroops: 500, victoriesLeft: 8,
      x: 65 + (idx % 4) * 88, y: 800 + Math.floor(idx / 4) * 75
    });
  });
}

function switchRealm(realmKey, btnEl) {
  STATE.currentRealm = realmKey;
  document.querySelectorAll('.realm-btn').forEach(function(b) { b.classList.remove('active'); });
  if (btnEl) btnEl.classList.add('active');
  showToast('Entered ' + realmKey.toUpperCase() + ' Realm');
}

function setViewMode(mode) {
  STATE.viewMode = mode;
  showToast(mode === 'castle' ? 'Castle Interior View (Keep Lv.' + STATE.buildings.keep + ')' : 'World Map View');
}

function drawCastleInteriorView(ctx, width, height) {
  const style = REALM_STYLES[STATE.currentRealm] || REALM_STYLES.green;
  ctx.fillStyle = style.base;
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const cy = height / 2 + 25;
  const isWood = (2 >= STATE.buildings.keep);
  const wallLeft = isWood ? '#9e6b3b' : '#9aa1a8';
  const wallRight = isWood ? '#6e4723' : '#686e75';

  ctx.fillStyle = '#3b2818';
  ctx.fillRect(cx - 150, cy - 115, 62, 34);
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Wheel (' + fmtNum(STATE.wheelTickets) + ')', cx - 119, cy - 94);

  ctx.fillStyle = '#3b2818';
  ctx.fillRect(cx + 88, cy - 115, 62, 34);
  ctx.fillStyle = '#fde68a';
  ctx.fillText('Blacksmith', cx + 119, cy - 94);

  ctx.fillStyle = isWood ? '#6b4c2e' : '#63696e';
  ctx.fillRect(cx - 125, cy - 55, 250, 170);

  ctx.strokeStyle = wallLeft;
  ctx.lineWidth = isWood ? 8 : 13;
  ctx.strokeRect(cx - 120, cy - 50, 240, 160);

  [[-120, -50], [120, -50], [-120, 110], [120, 110]].forEach(function(pt) {
    ctx.fillStyle = wallLeft;
    ctx.fillRect(cx + pt[0] - 12, cy + pt[1] - 12, 12, 24);
    ctx.fillStyle = wallRight;
    ctx.fillRect(cx + pt[0], cy + pt[1] - 12, 12, 24);
  });

  ctx.fillStyle = wallLeft;
  ctx.fillRect(cx - 32, cy - 28, 32, 52);
  ctx.fillStyle = wallRight;
  ctx.fillRect(cx, cy - 28, 32, 52);
  ctx.fillStyle = style.roofBlue;
  ctx.beginPath();
  ctx.moveTo(cx - 36, cy - 28); ctx.lineTo(cx, cy - 54); ctx.lineTo(cx + 36, cy - 28);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('Keep Lv.' + STATE.buildings.keep + ' (' + (isWood ? 'Wood' : 'Stone') + ')', cx, cy + 38);

  const fireCoords = [[cx, cy - 20], [cx - 120, cy - 50], [cx + 120, cy - 50], [cx, cy + 110], [cx - 55, cy + 45]];
  STATE.fires.forEach(function(f, idx) {
    const pt = fireCoords[idx % fireCoords.length];
    drawAnimatedFireAndSmoke(ctx, pt[0], pt[1], 1.0);
  });
}

const BUILDING_SPECS = [
  { key: 'keep', name: 'Castle Keep', maxLvl: 10, effect: '+10% Build Speed per level (Wood Lv.1-2 -> Stone Lv.3+)', req: 'Always Unlocked' },
  { key: 'barracks', name: 'Barracks', maxLvl: 15, effect: '+15% Recruitment Speed & Unlocks Mead/Horror Tiers', req: 'Always Unlocked' },
  { key: 'farmhouse', name: 'Farmhouse', maxLvl: 15, effect: '+250 Food/hr per level (Early Food)', req: 'Lv.1 - Lv.39' },
  { key: 'granary', name: 'Granary', maxLvl: 30, effect: '+950 Food/hr per level (Starts Lv.1 at Player Lv.40)', req: 'Player Lv.40+' },
  { key: 'brewery', name: 'Mead Brewery', maxLvl: 20, effect: '+1,400 Mead/hr per level', req: 'Player Lv.70 Leg. 1' },
  { key: 'apiary', name: 'Apiary (Honey)', maxLvl: 20, effect: '+1,200 Honey/hr per level', req: 'Player Lv.70 Leg. 1' },
  { key: 'constructionYard', name: 'Construction Yard', maxLvl: 10, effect: 'Unlocks 3 Build-Item Slots on every building', req: 'Always Unlocked' },
  { key: 'fireStation', name: 'Fire Station', maxLvl: 10, effect: '-10% Fire Damage per level when defeated', req: 'Always Unlocked' },
  { key: 'stables', name: 'Stables', maxLvl: 5, effect: '+60% Horse Travel Speed per level', req: 'Always Unlocked' },
  { key: 'watchtower', name: 'Watchtower', maxLvl: 10, effect: '+20% Earlier Incoming Attack Detection per level', req: 'Always Unlocked' },
  { key: 'drillGround', name: 'Drill Ground', maxLvl: 10, effect: '+25% Troop Training Queue & Speed', req: 'Always Unlocked' },
  { key: 'hallOfLegends', name: 'Hall of Legends', maxLvl: 550, effect: 'Unlocks +2 Attack Waves & Commander/Castellan Skills', req: 'Player Lv.70' }
];

const BUILD_ITEMS_POOL = [
  { slot: 'appearance', name: 'Wintertide Citadel Look (+20% Courtyard)' },
  { slot: 'primary', name: 'Relic Food & Mead Production Item (+1,500/hr)' },
  { slot: 'secondary', name: 'Master Garrison Capacity Item (+250 Troops)' }
];

function openBuildAndYardModal() {
  const ui = makeModalBox('build-modal', 'Castle Buildings & Construction Yard', 430);

  const yardBox = document.createElement('div');
  Object.assign(yardBox.style, { background: '#ead7b7', border: '1.5px solid #9c763e', borderRadius: '8px', padding: '9px', marginBottom: '10px' });
  const yardTitle = document.createElement('strong');
  yardTitle.textContent = 'Construction Yard - 3 Build-Item Slots (Keep)';
  const yardDesc = document.createElement('div');
  yardDesc.style.fontSize = '11px';
  yardDesc.style.margin = '4px 0';
  yardDesc.textContent = '1. ' + STATE.buildItemsEquipped.keep.appearance + ' | 2. ' + STATE.buildItemsEquipped.keep.primary + ' | 3. ' + STATE.buildItemsEquipped.keep.secondary;

  const applyItemsBtn = document.createElement('button');
  applyItemsBtn.textContent = 'Equip All 3 Relic Build Items';
  Object.assign(applyItemsBtn.style, { background: '#7c3aed', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold' });
  applyItemsBtn.onclick = function() {
    STATE.buildItemsEquipped.keep = {
      appearance: BUILD_ITEMS_POOL[0].name,
      primary: BUILD_ITEMS_POOL[1].name,
      secondary: BUILD_ITEMS_POOL[2].name
    };
    showToast('Equipped all 3 Build Items via Construction Yard!');
    openBuildAndYardModal();
  };
  yardBox.appendChild(yardTitle);
  yardBox.appendChild(yardDesc);
  yardBox.appendChild(applyItemsBtn);
  ui.box.appendChild(yardBox);

  BUILDING_SPECS.forEach(function(b) {
    const curLvl = STATE.buildings[b.key] || 0;
    const row = document.createElement('div');
    Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '6px', padding: '7px 9px', marginBottom: '5px' });
    const info = document.createElement('div');
    info.style.fontSize = '11.5px';
    info.textContent = b.name + ' (Lv.' + curLvl + '/' + b.maxLvl + ') - ' + b.effect + ' [' + b.req + ']';
    const upBtn = document.createElement('button');
    upBtn.textContent = curLvl >= b.maxLvl ? 'MAX' : 'Upgrade';
    upBtn.disabled = curLvl >= b.maxLvl;
    Object.assign(upBtn.style, { background: curLvl >= b.maxLvl ? '#6b7280' : '#16a34a', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold' });
    upBtn.onclick = function() {
      const cost = (curLvl + 1) * 5000;

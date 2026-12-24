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
  set('hud-coal', fmtNum(STATE.resources.coal));
  set('hud-oil', fmtNum(STATE.resources.oil));

  const unclaimed = STATE.messages.filter(function(m) { return m.rewards && !m.claimed; }).length;
  set('mail-badge', unclaimed > 0 ? unclaimed + ' Gift!' : String(STATE.messages.length));
  set('fire-badge', String(STATE.fires.length));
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

      if (hash  0) {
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

function populateInitialMap() {
  STATE.mapEntities = [
    { id: 'player_main', type: 'castle', name: 'Sir G of Maltby', isPlayer: true, level: STATE.buildings.keep, x: 185, y: 230, bannerColor: '#f59e0b' },
    { id: 'op_1', type: 'outpost', name: 'Shiny Food OP (8 Food)', isPlayer: true, level: 1, x: 110, y: 310, bannerColor: '#10b981' },
    { id: 'op_2', type: 'outpost', name: 'Mead Outpost (6 Food)', isPlayer: true, level: 1, x: 270, y: 305, bannerColor: '#10b981' },
    { id: 'pvp_1', type: 'castle', name: 'Lord Blackwood', level: 4, x: 300, y: 185, bannerColor: '#ef4444' },

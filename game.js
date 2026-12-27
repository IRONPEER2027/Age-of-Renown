(function() {
  'use strict';

  const SECURITY = { lastUiActionAt: 0, lastTauntAt: 0, minHumanTapMs: 140, minHumanTauntGapMs: 4500 };

  function guardHumanAction(isTauntOrMarch) {
    const now = Date.now();
    if (SECURITY.minHumanTapMs > (now - SECURITY.lastUiActionAt)) return false;
    SECURITY.lastUiActionAt = now;
    if (isTauntOrMarch) {
      if (SECURITY.minHumanTauntGapMs > (now - SECURITY.lastTauntAt)) {
        const waitSec = ((SECURITY.minHumanTauntGapMs - (now - SECURITY.lastTauntAt)) / 1000).toFixed(1);
        showToast('Anti-Bot Cooldown: Wait ' + waitSec + 's before next march.');
        return false;
      }
      SECURITY.lastTauntAt = now;
    }
    return true;
  }

  const BUILDING_FOOTPRINTS = {
    keep:              { w: 6, h: 6,  label: 'Keep',       reqLv: 1,  maxLv: 10 },
    guardhouse:        { w: 6, h: 6,  label: 'Guardhouse', reqLv: 1,  maxLv: 10 },
    barracks:          { w: 6, h: 6,  label: 'War Acad.',  reqLv: 1,  maxLv: 15 },
    hallOfLegends:     { w: 5, h: 6,  label: 'Legends',    reqLv: 70, maxLv: 8  },
    defenseWorkshop:   { w: 6, h: 10, label: 'Def Wk',     reqLv: 12, maxLv: 10 },
    siegeWorkshop:     { w: 6, h: 10, label: 'Siege Wk',   reqLv: 10, maxLv: 10 },
    relicConservatory: { w: 5, h: 10, label: 'Conserv.',   reqLv: 45, maxLv: 20 },
    relicGreenhouse:   { w: 5, h: 10, label: 'Greenhouse', reqLv: 45, maxLv: 20 },
    drillGround:       { w: 5, h: 10, label: 'Drill Grd',  reqLv: 8,  maxLv: 10 },
    hospital:          { w: 5, h: 10, label: 'Hospital',   reqLv: 8,  maxLv: 10 },
    stables:           { w: 6, h: 8,  label: 'Stables',    reqLv: 6,  maxLv: 10 },
    watchtower:        { w: 5, h: 5,  label: 'Watchtower', reqLv: 5,  maxLv: 10 },
    farmhouse:         { w: 5, h: 5,  label: 'Homestead',  reqLv: 1,  maxLv: 15 },
    granary:           { w: 5, h: 5,  label: 'Granary',    reqLv: 40, maxLv: 30 },
    brewery:           { w: 5, h: 5,  label: 'Mead Hall',  reqLv: 70, maxLv: 20 },
    apiary:            { w: 5, h: 5,  label: 'Aviary',     reqLv: 70, maxLv: 20 },
    woodcutter:        { w: 5, h: 5,  label: 'Timber',     reqLv: 1,  maxLv: 15 },
    stoneQuarry:       { w: 5, h: 5,  label: 'Quarry',     reqLv: 3,  maxLv: 15 },
    fireStation:       { w: 5, h: 5,  label: 'FireWatch',  reqLv: 15, maxLv: 10 },
    constructionYard:  { w: 10, h: 10, label: 'SiegeYard', reqLv: 20, maxLv: 10 }
  };

  const STATE = {
    playerName: 'Sir G of Maltby',
    allianceName: 'The Twisted Ark',
    playerLevel: 1,
    currentRealm: 'green',
    viewMode: 'castle',
    publicOrder: 500,
    xpTomes: 500,
    timeSkips: { skip_1m: 99999, skip_5m: 99999, skip_10m: 99999, skip_30m: 99999, skip_1h: 99999, skip_5h: 99999, skip_24h: 99999 },
    buildings: { keep: 1, wall: 1, gate: 1 },
    activeConstruction: null,
    castleGridItems: [
      { id: 'item_keep', key: 'keep', label: 'Keep Lv.1', gx: 17, gy: 2, w: 6, h: 6, color: '#9e6b3b', isDec: false }
    ],
    storedDecorations: [],
    tributeMonument: { name: 'Exalted Crimson Spring (Defense Monument)', size: '5x10', level: 0, maxLevel: 10, xp: 0, xpPerLevel: 1000, basePo: 4100 },
    generals: [
      { id: 'gen_valeria', name: 'Crimson Veil Valeria', look: 'Crimson hooded spear-maiden', level: 90, xp: 24000, maxXp: 25000, stars: 5, perk: '+65% Ranged & Melee Assault + Dragon Fury' },
      { id: 'gen_toril',   name: 'Storm-Lord Toril',    look: 'Thunder-forged viking warlord', level: 85, xp: 18000, maxXp: 25000, stars: 5, perk: '+60% Flank Assault & +2,500 Final Assault' },
      { id: 'gen_tizi',    name: 'Shadow-Blade Tizi',   look: 'Obsidian assassin twin-daggers', level: 80, xp: 15000, maxXp: 25000, stars: 5, perk: '+55% Melee Assault & +45% Courtyard Damage' },
      { id: 'gen_horatio', name: 'Sun-Warden Horatio',  look: 'Golden legion shield-commander', level: 85, xp: 21000, maxXp: 25000, stars: 5, perk: '+60% Wall & Gate Defense + Courtyard Hold' },
      { id: 'gen_leo',     name: 'Iron-Marshal Leo',    look: 'Lion-crest heavy plate general', level: 80, xp: 16000, maxXp: 25000, stars: 5, perk: '+55% Ranged & Melee Defender Strength' },
      { id: 'gen_aric',    name: 'Vanguard Aric',       look: 'Steel plate paladin', level: 46, xp: 12000, maxXp: 20000, stars: 4, perk: '+45% Melee Attack & +20% Courtyard Damage' },
      { id: 'gen_lyra',    name: 'Lady Lyra of Vale',   look: 'Emerald ranger cloak & longbow', level: 60, xp: 8500, maxXp: 20000, stars: 4, perk: '+48% Ranged Attack & -25% Enemy Wall Bonus' },
      { id: 'gen_vesper',  name: 'Archon Vesper',       look: 'Obsidian citadel warden', level: 80, xp: 19000, maxXp: 25000, stars: 5, perk: '+55% Defender Strength & +30% Moat Protection' },
      { id: 'gen_freya',   name: 'Frost-Queen Freya',   look: 'Glacial crown ice-valkyrie', level: 70, xp: 10000, maxXp: 20000, stars: 4, perk: '+50% Moat & Ice Realm Defense + Courtyard Cap' }
    ],
    commanders: [
      { name: 'Gold Gacha Sovereign Commander (MAX 360%)', stats: '360% Full Cap Power | +2 Waves | +120% Courtyard | +95% Flanks | 28k PvP Army Cap' },
      { name: 'Full Blue Relic Commander (+1 Hero)', stats: '300% Full Power | +1 Wave Hero | +100% Courtyard | +85% Flanks' }
    ],
    castellans: [
      { name: 'Gold Gacha Lord-Only Castellan (Main Keep Only)', stats: '360% Max Defense Power | +140% Courtyard | +80% Early Detection (Main Castle Only)' },
      { name: 'Full Blue Relic Castellan (All Castles & OPs)', stats: '300% Base of All Powers | +400% Troop Limit on Walls (Building Mods Push Higher)' }
    ],
    collectorFestival: {
      cycleIndex: 0,
      cycles: [
        { name: '1/5: Astral Solstice Festival (15d)', shopItems: ['Astral Keep Look (+2 Waves)', 'Celestial Siege Mod (+50% Flanks/CY 7d)', '1,000x Beef Vanguard', '1,000x Renown Banners'] },
        { name: '2/5: Crimson Forge Carnival (15d)', shopItems: ['Dragon Citadel Look (+60% Wall/Gate)', 'Inferno Academy Mod (+300% Recruit 7d)', '1,000x Beef Ironclad Def', '1,000x Inferno Moat'] },
        { name: '3/5: Wintertide Frost Gala (15d)', shopItems: ['Glacial Spire Look (+50% Moat Def)', 'Frost Mill Mod (+25% Food/Mead 7d)', '1,000x Valkyrie Rangers', '1,000x Exalted Ladders'] },
        { name: '4/5: Golden Harvest Jubilee (15d)', shopItems: ['Sun-Crest Keep Look (+40% Glory)', 'Royal Granary Mod (+30% CY Cap 7d)', '1,000x Royal Halberdiers', '1,000x Glory Standards'] },
        { name: '5/5: Tempest Corsair Regatta (15d)', shopItems: ['Storm-Breaker Look (+100% Speed)', 'Harbour Stables Mod (+60% Speed 7d)', '1,000x Sea Raiders', '1,000x Heavy Wagons'] }
      ]
    }
  };

  function makeModalBox(modalId, titleText, maxW) {
    let modal = document.getElementById(modalId);
    if (!modal) {
      modal = document.createElement('div');
      modal.id = modalId;
      modal.className = 'gge-overlay';
      document.body.appendChild(modal);
    }
    modal.innerHTML = '';
    const box = document.createElement('div');
    Object.assign(box.style, { background: '#f5ebd6', border: '2px solid #8c6239', borderRadius: '12px', padding: '14px', maxWidth: (maxW || 435) + 'px', width: '92vw', maxHeight: '84vh', overflowY: 'auto', color: '#2b1d0e' });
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
    Object.assign(t.style, { position: 'fixed', bottom: '58px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(15, 20, 26, 0.94)', color: '#fde68a', border: '1px solid #d97706', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', zIndex: '99999', pointerEvents: 'none', textAlign: 'center', maxWidth: '88vw' });
    document.body.appendChild(t);
    setTimeout(function() { t.remove(); }, 3200);
  }

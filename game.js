      {
        id: 'gen_valeria', name: 'Crimson Veil Valeria', look: 'Crimson hooded spear-maiden before shadow dragon',
        level: 90, xp: 24000, maxXp: 25000, stars: 5, shards: 240, courtyardCapPct: 60,
        perk: '+65% Ranged & Melee Assault + Dragon Fury', recruited: true
      },
      {
        id: 'gen_aric', name: 'Vanguard Aric', look: 'Heavy steel plate paladin',
        level: 46, xp: 12000, maxXp: 20000, stars: 4, shards: 180, courtyardCapPct: 45,
        perk: '+45% Melee Attack & +20% Courtyard Damage', recruited: true
      },
      {
        id: 'gen_vesper', name: 'Archon Vesper', look: 'Obsidian citadel warden',
        level: 80, xp: 19000, maxXp: 25000, stars: 5, shards: 220, courtyardCapPct: 75,
        perk: '+55% Defender Strength & +30% Moat Protection', recruited: true
      }
    ],
    commanders: [
      { id: 'cmd_gold_gacha', name: 'Gold Gacha Sovereign Commander (MAX 360%)', stats: '360% Full Cap Power | +2 Waves | +120% Courtyard | +95% Flanks | 28k PvP Army Cap', equipped: true },
      { id: 'cmd_blue_relic', name: 'Full Blue Relic Commander (+1 Hero)', stats: '300% Full Power | +1 Wave Hero | +100% Courtyard | +85% Flanks', equipped: false }
    ],
    castellans: [
      { id: 'cas_gold_gacha', name: 'Gold Gacha Lord-Only Castellan (Main Keep Only)', stats: '360% Max Defense Power | +140% Courtyard | +80% Early Detection (Main Castle Only)', equipped: true },
      { id: 'cas_blue_relic', name: 'Full Blue Relic Castellan (All Castles & OPs)', stats: '300% Base of All Powers | +400% Troop Limit on Walls (Building Mods Push Higher)', equipped: false }
    ],
    troops: {
      beef_vanguard: 100000, beef_berserker: 100000, beef_sharpshooter: 100000, beef_longbowman: 100000,
      mead_valkyrie_ranger: 100000, honey_guard_paladin: 100000, crimson_demon_horror: 100000, venom_deathly_horror: 100000,
      dread_raider: 100000, shogunate_ronin: 100000, steppe_khan_lancer: 100000, tempest_sea_raider: 100000,
      beef_ironclad_def: 250000, beef_skywatch_def: 250000, iron_bulwark: 250000, frost_sentinel: 250000,
      royal_halberdier: 250000, veteran_flameguard: 250000, valkyrie_marksman: 250000, glacial_crossbow: 250000,
      solar_praetorian: 250000, obsidian_juggernaut: 250000, aegis_halberd_guard: 250000, dragonfire_arbalest: 250000
    },
    tools: {
      wall_spikes: 150000, bastion_barricades: 200000, valkyrie_bastion_bulwark: 250000,
      obsidian_wall_shield: 180000, aegis_titan_battlement: 120000,
      reinforced_gate: 150000, iron_portcullis: 180000, adamantine_portcullis: 220000, dragon_lock_gatehouse: 120000,
      swamp_moat: 150000, flaming_moat: 250000, inferno_moat: 470000, abyssal_hellfire_moat: 350000, astral_void_trench: 150000,
      flaming_arrows: 250000, barbed_arrow_slits: 440000, sunfire_murder_holes: 320000,
      boiling_oil: 200000, dragonfire_cauldron: 250000, quicklime_vats: 180000,
      weighted_siege_net: 220000, obsidian_shatter_bombs: 150000, thunder_keg_detonators: 100000,
      obsidian_siege_ladder: 250000, titan_ironclad_tower: 180000, sovereign_dread_ram: 340000,
      astral_bulwark_mantlet: 240000, dragon_bridge_pontoon: 320000, brimstone_bombard_crate: 240000,
      imperial_war_standard: 760000, astral_sovereign_pennant: 610000, crimson_horsetail_banner: 250000,
      steppe_khan_tablet_chest: 240000, shogunate_ronin_chest: 115000, throne_gallantry_chest: 135000,
      renown_astral_banner: 50000, tempest_leviathan_crate: 75000
    },
    coatOfArms: {
      bg1: '#111827', bg2: '#d97706', symColor: '#fbbf24', layout: 'single_large',
      slot1: 'eff_valkyrie_helm', slot2: 'eff_valkyrie_helm', appliedActive: true,
      unlockedSymbols: ['free_crown', 'free_eagle', 'free_wolf', 'free_swords', 'free_dragon', 'free_stag', 'eff_valkyrie_helm']
    },
    heirloomVault: [
      { id: 'crest_tempest', name: 'Tempest Sovereign Crest', perk: '+10% Permanent Sailing & March Speed', unlocked: true, mounted: true },
      { id: 'crest_renown', name: 'Grand Renown Laurel', perk: '+5% Permanent Mead & Beef Production', unlocked: true, mounted: true },
      { id: 'crest_aegis', name: 'Aegis Citadel Star', perk: '+5% Permanent Hospital Recovery', unlocked: false, mounted: false }
    ],
    collectorFestival: {
      cycleIndex: 0, credits: 4500,
      cycles: [
        { name: '1/5: Astral Solstice Festival (15-Day Run)', currencyName: 'Solstice Credits', shopItems: [
          { name: 'Astral Observatory Keep Look (+2 Attack Waves)', cost: 1500 },
          { name: 'Celestial Siege Hut Mod (+50% Flanks & Courtyard • 7d)', cost: 1200 },
          { name: '1,000x Beef Vanguard & Sharpshooters', cost: 600 },
          { name: '1,000x Renown Sovereign Banners & Chests', cost: 500 }
        ]},
        { name: '2/5: Crimson Forge Carnival (Starts Day After Cycle 1)', currencyName: 'Forge Credits', shopItems: [
          { name: 'Dragon-Forged Citadel Look (+60% Wall & Gate Def)', cost: 1500 },
          { name: 'Inferno War Academy Mod (+300% Recruit Speed • 7d)', cost: 1200 },
          { name: '1,000x Beef Ironclad Defenders', cost: 600 },
          { name: '1,000x Inferno Moat & Obsidian Bombs', cost: 500 }
        ]},
        { name: '3/5: Wintertide Frost Gala (Starts Day After Cycle 2)', currencyName: 'Frost Credits', shopItems: [
          { name: 'Glacial Spire Keep Look (+50% Moat & Ice Def)', cost: 1500 },
          { name: 'Frostbound Flour Mill Mod (+25% Food & Mead • 7d)', cost: 1200 },
          { name: '1,000x Valkyrie Ranger & Frost Sentinels', cost: 600 },
          { name: '1,000x Exalted Raid Ladders & Mantlets', cost: 500 }
        ]},
        { name: '4/5: Golden Harvest Jubilee (Starts Day After Cycle 3)', currencyName: 'Harvest Credits', shopItems: [
          { name: 'Sovereign Sun-Crest Keep Look (+40% Glory & Loot)', cost: 1500 },
          { name: 'Royal Granary Mod (+30% Courtyard Capacity • 7d)', cost: 1200 },
          { name: '1,000x Royal Halberdiers & Flameguard', cost: 600 },
          { name: '1,000x Royal Glory Standards (+4% Glory)', cost: 500 }
        ]},
        { name: '5/5: Tempest Corsair Regatta (Starts Day After Cycle 4)', currencyName: 'Corsair Credits', shopItems: [
          { name: 'Storm-Breaker Keep Look (+100% March Speed)', cost: 1500 },
          { name: 'Harbour Stables Mod (+60% Horse Speed • 7d)', cost: 1200 },
          { name: '1,000x Tempest Sea Raiders & Skywatch', cost: 600 },
          { name: '1,000x Heavy Siege Wagons & Bridges', cost: 500 }
        ]}
      ]
    },
    kingdomDerby: {
      active: true, daysLeft: 12, cooldownDays: 4, has99pPass: false, allianceScore: 485000,
      leagueTable: [
        { rank: 1, alliance: 'The Twisted Ark (You)', score: 485000, pass99p: false },
        { rank: 2, alliance: 'Iron Vanguard', score: 462000, pass99p: true },
        { rank: 3, alliance: 'Crimson Wolves', score: 419000, pass99p: false },
        { rank: 4, alliance: 'Stormborn Keep', score: 388000, pass99p: false }
      ]
    },
    horseRace: { horseLevel: 1, maxLevel: 20, racing: false, countdown: 0, myProgress: 0, oppProgress: 0, oppName: 'Lord Blackwood', wagerType: 'coins', wagerAmount: 50000 },
    mapEntities: [],
    messages: []
  };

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
      padding: '14px', maxWidth: (maxW || 435) + 'px', width: '92vw',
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
  const GRID_CONFIG = { cols: 40, rows: 40, tilePx: 6, holdTimer: null, holdStartAt: 0, holdingItem: null, draggingItem: null, origGx: 0, origGy: 0, origW: 0, origH: 0 };

  function checkGridCollision(ignoreId, gx, gy, w, h) {
    if (0 > gx || 0 > gy || (gx + w) > GRID_CONFIG.cols || (gy + h) > GRID_CONFIG.rows) return true;
    return STATE.castleGridItems.some(function(other) {
      if (other.id === ignoreId) return false;
      return gx < (other.gx + other.w) && (gx + w) > other.gx && gy < (other.gy + other.h) && (gy + h) > other.gy;
    });
  }

  function addOrUpdateBuildingOnGrid(key, label) {
    const existing = STATE.castleGridItems.find(function(it) { return it.key === key && !it.isDec; });
    if (existing) { existing.label = label + ' Lv.' + STATE.buildings[key]; return; }
    const fp = BUILDING_FOOTPRINTS[key] || { w: 5, h: 5, label: label };
    for (let gy = 9; (GRID_CONFIG.rows - fp.h) >= gy; gy += 2) {
      for (let gx = 2; (GRID_CONFIG.cols - fp.w) >= gx; gx += 2) {
        if (!checkGridCollision(null, gx, gy, fp.w, fp.h)) {
          STATE.castleGridItems.push({ id: 'item_' + key + '_' + Date.now(), key: key, label: fp.label + ' Lv.' + STATE.buildings[key], gx: gx, gy: gy, w: fp.w, h: fp.h, color: '#b45309', isDec: false });
          return;
        }
      }
    }
  }

  function placeDecorationOnGrid(dec) {
    const parts = dec.size.split('x');
    const w = Number(parts[0]) || 5, h = Number(parts[1]) || 10;
    for (let gy = 9; (GRID_CONFIG.rows - h) >= gy; gy += 2) {
      for (let gx = 2; (GRID_CONFIG.cols - w) >= gx; gx += 2) {
        if (!checkGridCollision(null, gx, gy, w, h)) {
          STATE.castleGridItems.push({ id: 'dec_' + Date.now(), key: dec.id, label: dec.id === 'tribute_def_spring' ? 'Spring ' + STATE.tributeMonument.level + '%' : dec.size + ' +' + dec.po + 'PO', gx: gx, gy: gy, w: w, h: h, color: '#7c3aed', isDec: true });
          return;
        }
      }
    }
  }

  function showRelocateActionBar(item) {
    let bar = document.getElementById('relocate-action-bar');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'relocate-action-bar';
      Object.assign(bar.style, { position: 'fixed', bottom: '56px', left: '50%', transform: 'translateX(-50%)', zIndex: '8800', display: 'flex', gap: '8px', background: 'rgba(20, 15, 10, 0.92)', border: '2px solid #fbbf24', borderRadius: '10px', padding: '7px 12px' });
      document.body.appendChild(bar);
    }
    bar.innerHTML = '';
    const cancelBtn = document.createElement('button'); cancelBtn.textContent = '✖ Cancel';
    Object.assign(cancelBtn.style, { background: '#991b1b', color: '#fff', border: 'none', padding: '7px 11px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    cancelBtn.onclick = function() { item.gx = GRID_CONFIG.origGx; item.gy = GRID_CONFIG.origGy; item.w = GRID_CONFIG.origW; item.h = GRID_CONFIG.origH; GRID_CONFIG.draggingItem = null; bar.remove(); };

    const rotBtn = document.createElement('button'); rotBtn.textContent = '↻ Rotate (' + item.w + 'x' + item.h + ')';
    Object.assign(rotBtn.style, { background: '#2563eb', color: '#fff', border: 'none', padding: '7px 11px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    rotBtn.onclick = function() { const tmp = item.w; item.w = item.h; item.h = tmp; rotBtn.textContent = '↻ Rotate (' + item.w + 'x' + item.h + ')'; };

    const placeBtn = document.createElement('button'); placeBtn.textContent = '✔ Place';
    Object.assign(placeBtn.style, { background: '#16a34a', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11.5px' });
    placeBtn.onclick = function() {
      if (checkGridCollision(item.id, item.gx, item.gy, item.w, item.h)) return showToast('Move to an open green spot first!');
      GRID_CONFIG.draggingItem = null; bar.remove(); showToast('Placed ' + item.label + '!');
    };
    bar.appendChild(cancelBtn); bar.appendChild(rotBtn); bar.appendChild(placeBtn);
  }

  window.openTributeMonumentModal = function() {
    if (!guardHumanAction(false)) return;
    const tm = STATE.tributeMonument;
    const isMax = tm.level >= tm.maxLevel;
    const curPo = tm.basePo + (tm.level * 500);
    const ui = makeModalBox('tribute-dec-modal', '⛲ ' + tm.name + ' (' + tm.level + '% / 10% Def)', 435);

    const status = document.createElement('div');
    Object.assign(status.style, { background: '#fef3c7', border: '1.5px solid #d97706', borderRadius: '8px', padding: '9px', marginBottom: '8px', fontSize: '11.5px', fontWeight: 'bold' });
    status.textContent = 'Size: 5x10 | PO: +' + curPo.toLocaleString() + ' | Defense: +' + tm.level + '% Melee & +' + tm.level + '% Ranged (50% Cap/Castle) | XP: ' + (isMax ? 'MAX' : tm.xp + ' / ' + tm.xpPerLevel);
    ui.box.appendChild(status);

    [
      { label: '🪵 Gift 50,000 Wood', xp: 150 }, { label: '🪨 Gift 50,000 Stone', xp: 150 },
      { label: '🎟️ Gift 250 Samurai Tokens', xp: 250 }, { label: '📜 Gift 250 Khan Tablets', xp: 250 },
      { label: '💿 Gift 50 Khan Disks', xp: 350 }, { label: '📀 Gift 50 Samurai Disks', xp: 350 },
      { label: '🪙 Gift 100 Sceat', xp: 400 }
    ].forEach(function(tr) {
      const row = document.createElement('div');
      Object.assign(row.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff8eb', border: '1px solid #c29b61', borderRadius: '6px', padding: '7px 9px', marginBottom: '5px', fontSize: '11.5px', fontWeight: 'bold' });
      row.textContent = tr.label + ' (+' + tr.xp + ' XP)';
      const btn = document.createElement('button'); btn.textContent = 'Gift';
      Object.assign(btn.style, { background: '#16a34a', color: '#fff', border: 'none', padding: '5px 11px', borderRadius: '5px', fontSize: '11px', fontWeight: 'bold' });
      btn.onclick = function() {
        tm.xp += tr.xp;
        while (tm.xp >= tm.xpPerLevel && tm.maxLevel > tm.level) { tm.xp -= tm.xpPerLevel; tm.level++; STATE.publicOrder += 500; }
        STATE.castleGridItems.forEach(function(it) { if (it.key === 'tribute_def_spring') it.label = 'Spring ' + tm.level + '%'; });
        window.openTributeMonumentModal();
      };
      row.appendChild(btn); ui.box.appendChild(row);
    });
  };

  window.openItemRadialMenu = function(item) {
    const ui = makeModalBox('item-radial-modal', item.label + ' (' + item.w + 'x' + item.h + ')', 360);
    const moveBtn = document.createElement('button'); moveBtn.textContent = '🛠️ Move / Rotate on Grounds';
    Object.assign(moveBtn.style, { width: '100%', background: '#2563eb', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold', marginBottom: '6px' });
    moveBtn.onclick = function() { ui.modal.remove(); GRID_CONFIG.draggingItem = item; GRID_CONFIG.origGx = item.gx; GRID_CONFIG.origGy = item.gy; GRID_CONFIG.origW = item.w; GRID_CONFIG.origH = item.h; showRelocateActionBar(item); };

    const infoBtn = document.createElement('button'); infoBtn.textContent = item.key === 'tribute_def_spring' ? 'ℹ️ Building Info & Gift Tribute (' + STATE.tributeMonument.level + '% / 10%)' : 'ℹ️ Building Info & Stats';
    Object.assign(infoBtn.style, { width: '100%', background: '#d97706', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold', marginBottom: '6px' });
    infoBtn.onclick = function() { ui.modal.remove(); if (item.key === 'tribute_def_spring') window.openTributeMonumentModal(); else showToast(item.label + ' (' + item.w + 'x' + item.h + ')'); };
    ui.box.appendChild(moveBtn); ui.box.appendChild(infoBtn);

    if (item.isDec) {
      const storeBtn = document.createElement('button'); storeBtn.textContent = '📦 Store in Castle Inventory';
      Object.assign(storeBtn.style, { width: '100%', background: '#57534e', color: '#fff', border: 'none', padding: '9px', borderRadius: '6px', fontWeight: 'bold' });
      storeBtn.onclick = function() { STATE.storedDecorations.push(item); STATE.castleGridItems = STATE.castleGridItems.filter(function(x) { return x.id !== item.id; }); ui.modal.remove(); showToast('Stored ' + item.label + '!'); };
      ui.box.appendChild(storeBtn);
    }
  };

  function calcBuildDurationSec(targetLv) { return Math.round(120 * Math.pow(2.1, Math.max(0, targetLv - 1))); }
  function calcRubySkipCost(remSec) { return 240 >= remSec ? 0 : Math.max(1, Math.ceil(remSec / 12)); }

  function finishActiveConstruction() {
    const ac = STATE.activeConstruction;
    if (!ac) return;
    STATE.buildings[ac.key] = ac.targetLv;
    STATE.playerLevel = Math.min(70, STATE.playerLevel + 4);
    const lbl = document.getElementById('hud-lvl-badge');
    if (lbl) lbl.textContent = STATE.playerLevel + ' | ' + (STATE.playerLevel >= 70 ? 1 : 0);
    if (ac.key === 'keep' && STATE.mapEntities[0]) STATE.mapEntities[0].level = ac.targetLv;
    addOrUpdateBuildingOnGrid(ac.key, ac.shortLabel);
    STATE.activeConstruction = null;
    showToast('🎉 ' + ac.name + ' reached Lv.' + ac.targetLv + '! Account Lv.' + STATE.playerLevel);
  }

  window.openActiveConstructionModal = function() {
    const ac = STATE.activeConstruction;
    if (!ac) return window.openBuildAndYardModal();
    const remSec = Math.max(0, Math.ceil((ac.endAt - Date.now()) / 1000));
    if (0 >= remSec) return finishActiveConstruction();

    const ui = makeModalBox('construct-skip-modal', '🏗️ Building: ' + ac.name + ' -> Lv.' + ac.targetLv, 430);
    const statusBox = document.createElement('div');
    Object.assign(statusBox.style, { background: '#fef3c7', border: '1.5px solid #d97706', borderRadius: '8px', padding: '9px', marginBottom: '9px', fontSize: '12px', fontWeight: 'bold' });
    statusBox.textContent = 'Time Remaining: ' + remSec + 's | Alliance Help: ' + ac.allyHelps + ' / 5 (-10% per ally)';
    ui.box.appendChild(statusBox);

    const helpBtn = document.createElement('button');

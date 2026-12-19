const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
});

const PRICE_MANIFEST = {
  // Wave Dials (7 Days & 14 Days)
  dial_1w: { name: '1 Wave Dial', currency: 'GBP', price: 0.99, type: 'WAVE_DIAL', waves: 1, days: 7, buffs: {} },
  dial_3w: { name: '3 Wave Dial', currency: 'GBP', price: 1.99, type: 'WAVE_DIAL', waves: 3, days: 7, buffs: {} },
  dial_5w: { name: '5 Wave Dial', currency: 'GBP', price: 3.99, type: 'WAVE_DIAL', waves: 5, days: 7, buffs: {} },
  dial_6w_assault: {
    name: '6 Wave Assault Dial',
    currency: 'GBP',
    price: 3.99,
    type: 'WAVE_DIAL',
    waves: 6,
    days: 7,
    buffs: { toolSpacePerBox: 50, finalAssaultPct: 20, flankUnitsPct: 50 }
  },
  dial_7w: { name: '7 Wave Dial', currency: 'GBP', price: 4.99, type: 'WAVE_DIAL', waves: 7, days: 14, maxCapOverride: 28000, buffs: {} },
  dial_8w_sovereign: {
    name: '8 Wave Sovereign Dial',
    currency: 'GBP',
    price: 5.99,
    type: 'WAVE_DIAL',
    waves: 8,
    days: 14,
    maxCapOverride: 28000,
    buffs: { frontUnitsPct: 20, flankUnitsPct: 20, cyStrengthPct: 10, cyCapPct: 10 }
  },

  // Castle Looks (Permanent & 7-Day Debuff)
  look_vanguard_30: { name: 'Vanguard Unit Look (Permanent)', currency: 'GBP', price: 3.99, type: 'LOOK', permanent: true, buffs: { unitCapPct: 30 } },
  look_cy_bastion_50: { name: 'Courtyard Bastion Look (Permanent)', currency: 'GBP', price: 3.99, type: 'LOOK', permanent: true, buffs: { cyStrengthPct: 50 } },
  look_flank_cy: { name: 'Flank & Courtyard Look (Permanent)', currency: 'GBP', price: 4.99, type: 'LOOK', permanent: true, buffs: { frontUnitsPct: 20, flankUnitsPct: 20, cyStrengthPct: 10 } },
  look_warlord_30: { name: 'Warlord Sovereign Look (Permanent)', currency: 'GBP', price: 5.99, type: 'LOOK', permanent: true, buffs: { frontUnitsPct: 30, flankUnitsPct: 30, cyStrengthPct: 30 } },
  look_grand_marshal: { name: 'Grand Marshal Look (Permanent)', currency: 'GBP', price: 7.99, type: 'LOOK', permanent: true, buffs: { cyStrengthPct: 50, rangedStrPct: 20, meleeStrPct: 20 } },
  look_imperial_citadel: {
    name: 'Imperial Citadel Look (Permanent)',
    currency: 'GBP',
    price: 9.99,
    type: 'LOOK',
    permanent: true,
    buffs: { cyStrengthPct: 50, rangedStrPct: 50, meleeStrPct: 50, wallProtPct: 50, moatProtPct: 50, gateProtPct: 50 }
  },
  look_mirage_debuff: {
    name: 'Mirage Disruption Look (7 Days)',
    currency: 'GBP',
    price: 3.99,
    type: 'LOOK',
    permanent: false,
    days: 7,
    buffs: { enemyWaveReduction: 2, enemyToolReductionPerBox: 50 }
  },

  // Big Exalted Decorations (£4.99 Each)
  dec_easter_park: { name: 'Exalted Easter Park', currency: 'GBP', price: 4.99, type: 'DECORATION', po: 33600 },
  dec_red_guardian: { name: 'Exalted Red Guardian of Renewal', currency: 'GBP', price: 4.99, type: 'DECORATION', po: 34500 },
  dec_green_guardian: { name: 'Exalted Green Guardian of Nature', currency: 'GBP', price: 4.99, type: 'DECORATION', po: 36800 },
  dec_red_spring_4x: { name: '4x Exalted Red Spring of Elation', currency: 'GBP', price: 4.99, type: 'DECORATION', po: 16400 },
  dec_ice_citadel: { name: 'Crystalline Ice Citadel', currency: 'GBP', price: 4.99, type: 'DECORATION', po: 32000 },
  dec_violet_spire: { name: 'Violet Relic Spire', currency: 'GBP', price: 4.99, type: 'DECORATION', po: 34000 },

  // Comp Advisors (£2.99 Each — All Comps Except Rift; Robber Baron = 7 Days)
  adv_robber_baron: { name: 'Robber Baron Advisor (7 Days)', currency: 'GBP', price: 2.99, type: 'ADVISOR', days: 7 },
  adv_storm: { name: 'Storm Islands Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_blitz: { name: 'Blitz (Outer Realms) Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_horizon: { name: 'Beyond the Horizon Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_samurai: { name: 'Samurai Invasion Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_nomads: { name: 'Nomad Invasion Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_glory: { name: 'Glory / Bloodcrow Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_blade_coast: { name: 'Blade Coast Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_berimond: { name: 'Berimond Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },
  adv_alliance_tower: { name: 'Alliance 400k Tower Advisor', currency: 'GBP', price: 2.99, type: 'ADVISOR', untilCompEnds: true },

  // In-Game Sceat & Ruby Items
  item_sundial_gallant: { name: 'Sundial of Gallantry (7 Waves / 14d)', currency: 'SCEAT', price: 2500, type: 'WAVE_DIAL', waves: 7, days: 14, maxCapOverride: 28000 },
  item_bell_spring: { name: 'Bell of Spring', currency: 'SCEAT', price: 2500, type: 'DECORATION', po: 12000 },
  item_const_token: { name: 'Construction Token Pack', currency: 'SCEAT', price: 600, type: 'TOKENS', amount: 50 },
  item_beatrice_offer: { name: "Beatrice's Offering", currency: 'SCEAT', price: 800, type: 'GENERAL_SHARDS', amount: 25 },
  trader_blue_relic: { name: 'Equipment Trader Blue Relic', currency: 'RUBY', price: 9999, type: 'BLUE_RELIC' }
};

async function initDb() {
  if (!process.env.DATABASE_URL) return;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS players (
        player_id VARCHAR(64) PRIMARY KEY,
        rubies BIGINT DEFAULT 300000,
        sceats BIGINT DEFAULT 10000,
        gold BIGINT DEFAULT 500000,
        active_waves INT DEFAULT 4,
        max_attack_cap INT DEFAULT 26000,
        inventory JSONB DEFAULT '[]'::jsonb,
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
  } catch (err) {
    console.error('DB init warning:', err.message);
  }
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', game: 'Age of Renown', itemsLoaded: Object.keys(PRICE_MANIFEST).length });
});

app.get('/api/shop/manifest', (req, res) => {
  res.json(PRICE_MANIFEST);
});

app.post('/api/shop/purchase', async (req, res) => {
  const { playerId = 'sir_g_maltby', sku } = req.body;
  const item = PRICE_MANIFEST[sku];

  if (!item) {
    return res.status(400).json({ error: 'Invalid SKU requested' });
  }

  try {
    if (process.env.DATABASE_URL) {
      await pool.query(
        `INSERT INTO players (player_id) VALUES ($1) ON CONFLICT (player_id) DO NOTHING`,
        [playerId]
      );

      if (item.currency === 'SCEAT') {
        const result = await pool.query(
          `UPDATE players SET sceats = sceats - $1 WHERE player_id = $2 AND sceats >= $1 RETURNING *`,
          [item.price, playerId]
        );
        if (result.rowCount === 0) {
          return res.status(400).json({ error: 'Insufficient Sceats' });
        }
      } else if (item.currency === 'RUBY') {
        const result = await pool.query(
          `UPDATE players SET rubies = rubies - $1 WHERE player_id = $2 AND rubies >= $1 RETURNING *`,
          [item.price, playerId]
        );
        if (result.rowCount === 0) {
          return res.status(400).json({ error: 'Insufficient Rubies' });
        }
      }

      if (item.type === 'WAVE_DIAL') {
        const newCap = item.maxCapOverride || 26000;
        await pool.query(
          `UPDATE players SET active_waves = GREATEST(active_waves, $1), max_attack_cap = GREATEST(max_attack_cap, $2), updated_at = NOW() WHERE player_id = $3`,
          [item.waves, newCap, playerId]
        );
      }
    }

    return res.json({
      success: true,
      sku,
      item,
      unlockedWaves: item.waves || null,
      maxAttackCap: item.maxCapOverride || null
    });
  } catch (err) {
    console.error('Purchase error:', err);
    return res.status(500).json({ error: 'Server error processing purchase' });
  }
});

const PORT = process.env.PORT || 3000;
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Age of Renown API running on port ${PORT}`);
  });
});

const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
});
const PRICE_MANIFEST = {
  dial_5w: { name: '5 Wave Dial', price: 3.99, waves: 5 },
  dial_6w: { name: '6 Wave Assault', price: 3.99, waves: 6 },
  dial_7w: { name: '7 Wave Dial', price: 4.99, waves: 7 },
  dial_8w: { name: '8 Wave Sovereign', price: 5.99, waves: 8 },
  look_imp: { name: 'Imperial Citadel Look', price: 9.99 },
  adv_rb: { name: 'Robber Baron Advisor', price: 2.99 },
  adv_nm: { name: 'Steppe Raider Advisor', price: 2.99 },
  adv_gl: { name: 'Crimson War Advisor', price: 2.99 }
};
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', minWaves: 4, maxTravelMin: 45 });
});
app.post('/api/shop/purchase', (req, res) => {
  const item = PRICE_MANIFEST[req.body.sku];
  if (!item) return res.status(400).json({ error: 'Bad SKU' });
  const waves = item.waves ? Math.max(4, item.waves) : null;
  res.json({ success: true, item, unlockedWaves: waves });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on ' + PORT));

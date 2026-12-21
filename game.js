const REALMS = {
  green: { name: 'Emerald Heartland (Main)', bg: '#4e7d2b', tileA: '#639c38', tileB: '#578c30', tree: '#235915', specName: 'Ironworks', specIcon: '⛓️', specKey: 'iron', specLabel: 'Iron', nodes: [
    { name: 'Sir G Main Castle', x: 0, y: 0, icon: '🏰', type: 'OUTPOST' },
    { name: '8-Food Outpost', x: -145, y: -95, icon: '🌾', type: 'OUTPOST' },
    { name: 'Cattle Beef Outpost', x: 145, y: -105, icon: '🥩', type: 'OUTPOST' },
    { name: 'Royal Apiary Outpost', x: 155, y: -40, icon: '🍯', type: 'OUTPOST' },
    { name: 'Robber Baron (Lvl 81)', x: -85, y: -45, icon: '🏴', type: 'BARON' },
    { name: 'Robber Baron (Lvl 65)', x: 85, y: 75, icon: '🏴', type: 'BARON' },
    { name: 'Alliance Glory Monument', x: 95, y: -25, icon: '🗿', type: 'MONUMENT' },
    { name: 'Lady Rowena (Ally)', x: -135, y: 95, icon: '🛡️', type: 'ALLY' }
  ]},
  ice: { name: 'Everwinter Glacier (Ice)', bg: '#bfd9e8', tileA: '#e3f2fa', tileB: '#d4eaf7', tree: '#3b7696', specName: 'Charcoal Burner', specIcon: '⚫', specKey: 'coal', specLabel: 'Coal', nodes: [
    { name: 'Frostpeak Citadel', x: 0, y: 0, icon: '❄️', type: 'OUTPOST' },
    { name: 'Coal Resource Village', x: -120, y: -75, icon: '⚫', type: 'BARON' },
    { name: 'Barbarian Tower (Lvl 51)', x: 115, y: 65, icon: '🪓', type: 'BARON' },
    { name: 'Ice Fortress (Lvl 70)', x: -95, y: 85, icon: '🏔️', type: 'BARON' }
  ]},
  sands: { name: 'Burning Sands (Sands)', bg: '#cfa963', tileA: '#ebd096', tileB: '#e0c182', tree: '#2e7d32', specName: 'Olive Oil Press', specIcon: '🛢️', specKey: 'oil', specLabel: 'Oil', nodes: [
    { name: 'Scorched Dunes Keep', x: 0, y: 0, icon: '🏜️', type: 'OUTPOST' },
    { name: 'Olive Oil Village', x: -125, y: -65, icon: '🛢️', type: 'BARON' },
    { name: 'Desert Tower (Lvl 61)', x: 110, y: 70, icon: '🦂', type: 'BARON' },
    { name: 'Desert Fortress (Lvl 75)', x: 95, y: -85, icon: '🕌', type: 'BARON' }
  ]},
  fire: { name: 'Fire Peaks (Obsidian)', bg: '#2e1d18', tileA: '#472f28', tileB: '#3b2620', tree: '#8c2d19', specName: 'Glassworks', specIcon: '🪟', specKey: 'glass', specLabel: 'Glass', nodes: [
    { name: 'Obsidian Spire Keep', x: 0, y: 0, icon: '🌋', type: 'OUTPOST' },
    { name: 'Glass Resource Village', x: -115, y: -80, icon: '🪟', type: 'BARON' },
    { name: 'Dragon Cultist Tower', x: 120, y: 60, icon: '🐉', type: 'BARON' },
    { name: 'Dragon Fortress (Lvl 81)', x: -90, y: 90, icon: '🔥', type: 'BARON' }
  ]},
  storm: { name: 'The Storm Islands', bg: '#105c85', tileA: '#1a7fb5', tileB: '#1570a1', tree: '#198053', specName: 'Aquamarine Dock', specIcon: '💎', specKey: 'rubies', specLabel: 'Aquamarine', nodes: [
    { name: 'Storm Harbor Castle', x: 0, y: 0, icon: '⚓', type: 'OUTPOST' },
    { name: 'Large Aquamarine Island', x: -120, y: -70, icon: '💎', type: 'BARON' },
    { name: 'Storm Fort (Lvl 80)', x: 115, y: 75, icon: '🏴‍☠️', type: 'BARON' }
  ]}
};
const COMPS = [
  { id: 'nomads', name: 'Nomad Invasion & Khan Camp', timer: '1d 10h', cur: 'Raider Tablets', pts: 45000, icon: '⛺', loot: ['oil', 'glass'], bg: '#b88b4a', targets: [{ name: 'Khan Camp (Lvl 112)', x: 0, y: -90, icon: '👑', type: 'COMP' }, { name: 'Nomad Camp (Lvl 90)', x: -115, y: 40, icon: '⛺', type: 'COMP' }, { name: 'Nomad Camp (Lvl 85)', x: 115, y: 40, icon: '⛺', type: 'COMP' }] },
  { id: 'samurai', name: 'Eastern Shogunate (Samurai)', timer: '4d 08h', cur: 'Shogun Tokens', pts: 38000, icon: '⛩️', loot: ['coal', 'iron'], bg: '#4b6b3c', targets: [{ name: 'Shogun Daimyo Camp', x: 0, y: -90, icon: '⛩️', type: 'COMP' }, { name: 'Samurai Camp (Lvl 90)', x: -110, y: 45, icon: '🎌', type: 'COMP' }, { name: 'Samurai Camp (Lvl 85)', x: 110, y: 45, icon: '🎌', type: 'COMP' }] },
  { id: 'glory', name: 'Crimson War / Glory Clash', timer: '2d 19h', cur: 'Glory Points', pts: 125000, icon: '⚔️', loot: ['iron', 'coal', 'oil', 'glass'], bg: '#5a382e', targets: [{ name: 'Bloodcrow Warlord (Lvl 70)', x: 0, y: -90, icon: '🦅', type: 'COMP' }, { name: 'Foreign Castle (Lvl 70)', x: -115, y: 45, icon: '🏰', type: 'COMP' }] },
  { id: 'blitz', name: 'Outer Realms (Our Blitz)', timer: '2d 03h', cur: 'Outer Tokens', pts: 2668, icon: '⚡', loot: ['iron', 'oil'], bg: '#2f5d62', targets: [{ name: 'Blitz Citadel Rank #1', x: 0, y: -90, icon: '⚡', type: 'COMP' }, { name: 'Outer Rival Castle', x: -110, y: 45, icon: '🏰', type: 'COMP' }] },
  { id: 'rift', name: 'Rift Raid (Boss #1-#6)', timer: '4d 11h', cur: 'Rift Shards', pts: 14200, icon: '🌋', loot: ['glass', 'coal'], bg: '#3b1f2b', targets: [{ name: 'Rift Elder Boss #6', x: 0, y: -90, icon: '🐉', type: 'COMP' }, { name: 'Rift Spore Hive', x: 105, y: 45, icon: '🍄', type: 'COMP' }] },
  { id: 'horizon', name: 'Beyond the Horizon', timer: '02:37:32', cur: 'Horizon Pearls', pts: 9800, icon: '🗿', loot: ['glass', 'iron'], bg: '#295f4e', targets: [{ name: 'Horizon Capital City', x: 0, y: -90, icon: '🗿', type: 'COMP' }, { name: 'Horizon Pearl Island', x: -105, y: 45, icon: '🏝️', type: 'COMP' }] },
  { id: 'blade', name: 'Corsair Blade Coast', timer: 'Active', cur: 'Corsair Pearls', pts: 11400, icon: '🏴‍☠️', loot: ['oil', 'iron'], bg: '#156585', targets: [{ name: 'Kraken Cove Fortress', x: 0, y: -90, icon: '🐙', type: 'COMP' }] },
  { id: 'berimond', name: 'Battle for Sovereign Vale', timer: 'Active', cur: 'Gallantry', pts: 24500, icon: '🦁', loot: ['coal', 'oil', 'iron'], bg: '#4e7d2b', targets: [{ name: 'Red Lion Capital', x: 0, y: -90, icon: '🦁', type: 'COMP' }] },
  { id: 'thorn', name: 'The Briar King (Restored)', timer: 'Active', cur: 'Briar Talismans', pts: 8400, icon: '🌿', loot: ['iron', 'oil'], bg: '#2d4c2b', targets: [{ name: 'Necromancer Citadel', x: 0, y: -90, icon: '🌿', type: 'COMP' }] },
  { id: 'abyss', name: 'Into the Abyss (Restored)', timer: 'Active', cur: 'Abyssal Runes', pts: 9200, icon: '🕳️', loot: ['coal', 'glass'], bg: '#241b2f', targets: [{ name: 'Underworld Abyss Gate', x: 0, y: -90, icon: '🕳️', type: 'COMP' }] }
];

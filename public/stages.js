// 3 SCULPTED NON-RECTANGULAR 2.5D CARTOON WORLDS WITH ROLLING HILLS, PONDS, BRIDGES, WATERFALLS & HEROIC PET PACKS!
// v11:
// - Non-rectangular organic world maps (26x22 Floor 1 + 18x16 Floor 2 Sky Decks)
// - True 2.5D Terrain Heightmaps (smooth up & down hills, stepped ramps, overlooks & sunken ponds!)
// - Scenic Waterfalls pouring into Splash Pools, Sparkling Ponds, Magma Rivers, Bridges & Starlight Lagoons
// - Heroic Guarding Pets (stand in front to shield & deflect enemy shots, lunge-attack bots, fetch loot & scout!)
// - 25% Gentle Monster Pacing (6-7 bots/stage) + Slow Dodgeable Enemy Shots (except Overlord Mega-Bot Boss!)
//
// Wall tile legend:
// 0 = Walkable Terrain (height + biome defined by heightMap & biomeMap!)
// 1 = Emerald Valley Cliff Rock, 2 = Mossy Canyon Pillar
// 3 = Volcano Basalt Cliff, 4 = Magma Reactor Pillar
// 5 = Galactic Hull Pillar, 6 = Cosmic Crater Cliff
// 13 = Floor-2 Emerald Sky Rail, 14 = Floor-2 Volcano Iron Rail, 15 = Floor-2 Star-Ring Neon Rail
// 16 = Walk-Through Animated Shimmering Waterfall Curtain (Pours into Splash Pool & hides Secret Grotto!)
//
// Biome codes:
// 'g' = lush valley floor, 'h' = grassy/stone hill slope, 't' = high ridge summit/terrace,
// 'w' = sparkling pond/waterfall pool, 'b' = wooden/stone/neon bridge, 'l' = glowing magma river (cartoon hot-boing!),
// 's' = sandy shore / crater rim, 'c' = secret grotto floor

const WEAPONS = [
  {
    id: 'plasma',
    key: '1',
    name: 'Twin Plasma',
    emoji: '🔫',
    cooldown: 0.16,
    speed: 17.5,
    damage: 24,
    word: 'ZAP!',
    twin: true,
    knockback: 0.22,
    color: '#38bdf8',
    tip: 'Fast twin laser bolts!',
  },
  {
    id: 'shotgun',
    key: '2',
    name: 'Boom-Shotgun',
    emoji: '💥',
    cooldown: 0.54,
    speed: 16.5,
    damage: 19,
    word: 'BOOM!',
    spread: 7,
    spreadStep: 0.055,
    knockback: 0.95,
    color: '#f97316',
    tip: 'Wide blast pushes bots back!',
  },
  {
    id: 'rocket',
    key: '3',
    name: 'Mega Rockets',
    emoji: '🚀',
    cooldown: 0.66,
    speed: 13.0,
    damage: 80,
    word: 'KABOOM!',
    splash: 3.4,
    splashDamage: 66,
    knockback: 1.35,
    color: '#ef4444',
    tip: 'Big boom hurts groups & barrels!',
  },
  {
    id: 'minigun',
    key: '4',
    name: 'Gatling Minigun',
    emoji: '🔥',
    cooldown: 0.075,
    speed: 19.5,
    damage: 16,
    word: 'BRRRT!',
    jitter: 0.075,
    knockback: 0.16,
    color: '#facc15',
    tip: 'Super-fast crowd shredder!',
  },
  {
    id: 'saw',
    key: '5',
    name: 'Saw-Discs',
    emoji: '🌀',
    cooldown: 0.30,
    speed: 15.5,
    damage: 42,
    word: 'SHING!',
    bounces: 4,
    knockback: 0.45,
    color: '#22d3ee',
    tip: 'Bounces off walls & powers up!',
  },
  {
    id: 'railgun',
    key: '6',
    name: 'Shock-Railgun',
    emoji: '⚡',
    cooldown: 0.74,
    speed: 28.0,
    damage: 115,
    word: 'MEGA-ZAP!',
    pierce: true,
    knockback: 0.85,
    color: '#a855f7',
    tip: 'Zaps straight through whole lines!',
  },
  {
    id: 'cluster',
    key: '7',
    name: 'Cluster Bombs',
    emoji: '💣',
    cooldown: 0.72,
    speed: 11.2,
    damage: 62,
    word: 'CLUSTER-BOOM!',
    splash: 2.6,
    splashDamage: 48,
    clusters: 5,
    knockback: 0.9,
    color: '#f59e0b',
    tip: 'Splits into 5 bouncing bombs!',
  },
  {
    id: 'bfg',
    key: '8',
    name: 'Mega-Nova',
    emoji: '☢️',
    cooldown: 1.12,
    speed: 7.4,
    damage: 135,
    word: 'NOVA BLAST!',
    splash: 4.6,
    splashDamage: 105,
    bfgZap: true,
    knockback: 1.5,
    color: '#4ade80',
    tip: 'Giant green orb zaps nearby bots!',
  },
];

// 6 Heroic Animal Companions — Stand in Front to Guard & Block Shots, Lunge-Attack, Fetch Loot & Scout!
const PET_SPECIES = {
  pup: {
    id: 'pup',
    name: 'Cyber Pup',
    emoji: '🐶',
    color: '#38bdf8',
    accent: '#facc15',
    damage: 18,
    cooldown: 1.1,
    speed: 6.2,
    range: 12.0,
    projSpeed: 11.0,
    projColor: '#38bdf8',
    knockback: 0.3,
    guardCooldown: 2.1,
    role: 'Vanguard Shield Pup',
    desc: 'Stands right in front of you to block shots & fires rapid laser barks!',
  },
  fox: {
    id: 'fox',
    name: 'Turbo Fox',
    emoji: '🦊',
    color: '#f97316',
    accent: '#fef08a',
    damage: 22,
    cooldown: 1.0,
    speed: 6.8,
    range: 12.0,
    projSpeed: 11.8,
    projColor: '#f97316',
    knockback: 0.35,
    guardCooldown: 2.4,
    role: 'Agile Scout & Fetcher',
    desc: 'Dashes ahead to scout, fetches nearby loot & fires bright flame sparks!',
  },
  owl: {
    id: 'owl',
    name: 'Robo Owl',
    emoji: '🦉',
    color: '#a855f7',
    accent: '#fde047',
    damage: 21,
    cooldown: 1.08,
    speed: 6.0,
    range: 15.0,
    projSpeed: 11.5,
    projColor: '#facc15',
    knockback: 0.25,
    guardCooldown: 2.5,
    role: 'Sky-Watch Interceptor',
    desc: 'Hovers ahead over hills, intercepts enemy orbs & snipes with star feathers!',
  },
  panda: {
    id: 'panda',
    name: 'Mecha Panda',
    emoji: '🐼',
    color: '#f8fafc',
    accent: '#22c55e',
    damage: 34,
    cooldown: 1.4,
    speed: 5.5,
    range: 11.5,
    projSpeed: 9.8,
    projColor: '#4ade80',
    knockback: 0.8,
    guardCooldown: 1.65,
    role: 'Heavy Bodyguard Tank',
    desc: 'Ultra-fast shield cooldown! Plants in front to tank blasts & knocks bots back!',
  },
  dragon: {
    id: 'dragon',
    name: 'Mini Dragon',
    emoji: '🐉',
    color: '#ef4444',
    accent: '#facc15',
    damage: 25,
    cooldown: 1.2,
    speed: 6.4,
    range: 13.0,
    projSpeed: 10.5,
    projColor: '#f97316',
    twin: true,
    knockback: 0.45,
    guardCooldown: 2.0,
    role: 'Rare Twin-Flame Guardian',
    desc: 'Rare waterfall dragon breathing twin fireballs & reflecting shots at Lv.3+!',
  },
  pet_llama: {
    id: 'pet_llama',
    name: 'Star Llama',
    emoji: '🦙',
    color: '#ec4899',
    accent: '#38bdf8',
    damage: 24,
    cooldown: 1.15,
    speed: 5.8,
    range: 13.0,
    projSpeed: 10.5,
    projColor: '#ec4899',
    bounces: 2,
    knockback: 0.4,
    guardCooldown: 2.2,
    role: 'Cosmic Bounce Defender',
    desc: 'Guards your flank and spits bouncing cosmic globs around hills & rocks!',
  },
};

// ===== SCULPTED 2.5D WORLD BUILDER HELPERS =====
// Builds crisp non-rectangular organic maps + smooth stepped heightMaps + biomeMaps!
function buildSculptedTerrain(cols, rows, wallTile, spec) {
  const map = Array.from({ length: rows }, () => Array(cols).fill(wallTile));
  const heightMap = Array.from({ length: rows }, () => Array(cols).fill(0));
  const biomeMap = Array.from({ length: rows }, () => Array(cols).fill('g'));

  const inBounds = (x, y) => x >= 1 && x < cols - 1 && y >= 1 && y < rows - 1;

  // 1. Carve organic non-rectangular walkable shapes (circles/ellipses/rects)
  for (const op of spec.carve) {
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        let hit = false;
        if (op.type === 'ellipse') {
          const dx = (x - op.cx) / op.rx;
          const dy = (y - op.cy) / op.ry;
          hit = dx * dx + dy * dy <= 1.0;
        } else if (op.type === 'rect') {
          hit = x >= op.x1 && x <= op.x2 && y >= op.y1 && y <= op.y2;
        }
        if (hit) {
          map[y][x] = op.tile !== undefined ? op.tile : 0;
          if (op.biome) biomeMap[y][x] = op.biome;
        }
      }
    }
  }

  // 2. Sculpt terrain elevations (gentle hills, plateaus, ramps, ridges!)
  for (const hOp of (spec.heights || [])) {
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        if (map[y][x] !== 0 && !hOp.includeWalls) continue;
        let hit = false;
        if (hOp.type === 'ellipse') {
          const dx = (x - hOp.cx) / hOp.rx;
          const dy = (y - hOp.cy) / hOp.ry;
          hit = dx * dx + dy * dy <= 1.0;
        } else if (hOp.type === 'rect') {
          hit = x >= hOp.x1 && x <= hOp.x2 && y >= hOp.y1 && y <= hOp.y2;
        }
        if (hit) {
          heightMap[y][x] = hOp.mode === 'max' ? Math.max(heightMap[y][x], hOp.h) : hOp.h;
          if (hOp.biome) biomeMap[y][x] = hOp.biome;
        }
      }
    }
  }

  // 3. Paint Ponds, Rivers, Bridges, Shores & Secret Grotto floors
  for (const bOp of (spec.biomes || [])) {
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        if (map[y][x] !== 0 && map[y][x] !== 16) continue;
        let hit = false;
        if (bOp.type === 'ellipse') {
          const dx = (x - bOp.cx) / bOp.rx;
          const dy = (y - bOp.cy) / bOp.ry;
          hit = dx * dx + dy * dy <= 1.0;
        } else if (bOp.type === 'rect') {
          hit = x >= bOp.x1 && x <= bOp.x2 && y >= bOp.y1 && y <= bOp.y2;
        }
        if (hit) {
          biomeMap[y][x] = bOp.biome;
          if (bOp.h !== undefined) heightMap[y][x] = bOp.h;
        }
      }
    }
  }

  // 4. Place scenic rock formations, pillars, secret grotto walls & walk-through waterfalls (Tile 16)
  for (const pOp of (spec.walls || [])) {
    for (let y = pOp.y1; y <= pOp.y2; y++) {
      for (let x = pOp.x1; x <= pOp.x2; x++) {
        if (inBounds(x, y)) {
          map[y][x] = pOp.tile;
          if (pOp.h !== undefined) heightMap[y][x] = pOp.h;
          if (pOp.biome) biomeMap[y][x] = pOp.biome;
        }
      }
    }
  }

  // 5. Monotonic slope pass: guarantees EVERY adjacent walkable step is strictly <= 0.26 (smooth climbing everywhere!)
  for (let pass = 0; pass < 10; pass++) {
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        if (map[y][x] !== 0 && map[y][x] !== 16) continue;
        let h = heightMap[y][x];
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx;
          const ny = y + dy;
          if (map[ny][nx] !== 0 && map[ny][nx] !== 16) continue;
          const nh = heightMap[ny][nx];
          if (h > nh + 0.26) {
            h = Math.round((nh + 0.26) * 100) / 100;
            heightMap[y][x] = h;
          }
        }
      }
    }
  }

  // Ensure solid cliff tiles inherit surrounding max height so canyon ridges tower dramatically!
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (map[y][x] === 0 || map[y][x] === 16) continue;
      let maxAdj = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const ny = y + dy;
        if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && (map[ny][nx] === 0 || map[ny][nx] === 16)) {
          maxAdj = Math.max(maxAdj, heightMap[ny][nx]);
        }
      }
      heightMap[y][x] = maxAdj;
    }
  }

  return { map, heightMap, biomeMap };
}

// ===== PRE-BUILT SCULPTED TERRAINS FOR ALL 3 UNIQUE WORLDS =====

// STAGE 1 FLOOR 1: EMERALD WATERFALL VALLEY (26x22 sculpted clover canyon, sparkling pond, bridge, stepped hills & SW Waterfall Grotto!)
const S1_F1 = buildSculptedTerrain(26, 22, 1, {
  carve: [
    // West Meadow Overlook lobe
    { type: 'ellipse', cx: 6.5, cy: 10.5, rx: 5.5, ry: 6.2 },
    // Grand Central Sparkling Pond Basin
    { type: 'ellipse', cx: 13.5, cy: 11.0, rx: 7.5, ry: 7.5 },
    // North High Overlook Ridge (leads to Blue Sky Lift!)
    { type: 'ellipse', cx: 14.5, cy: 4.5, rx: 5.8, ry: 3.4 },
    // East Canyon Terrace (leads to Exit Portal!)
    { type: 'ellipse', cx: 20.5, cy: 10.5, rx: 4.6, ry: 5.8 },
    // South-East Sunlit Clearing
    { type: 'ellipse', cx: 18.5, cy: 16.5, rx: 5.2, ry: 3.8 },
    // Secret SW Waterfall Grotto Cavern (carved behind shimmering 3-tile Waterfall Curtain!)
    { type: 'rect', x1: 2, y1: 16, x2: 6, y2: 19, biome: 'c' },
    // Winding trail leading south-west toward the Waterfall Splash Pool
    { type: 'rect', x1: 6, y1: 15, x2: 10, y2: 18 },
  ],
  heights: [
    // West Starter Meadow Terrace (elevated overlook looking DOWN over the Emerald Pond & Bridge!)
    { type: 'ellipse', cx: 4.5, cy: 10.5, rx: 3.6, ry: 4.2, h: 0.26, biome: 'h' },
    // North Stepped Hillside -> High Summit Ridge (0.26 -> 0.52 -> 0.76!)
    { type: 'ellipse', cx: 14.5, cy: 5.2, rx: 5.6, ry: 3.8, h: 0.26, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 14.5, cy: 4.2, rx: 4.4, ry: 2.8, h: 0.52, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 14.5, cy: 3.2, rx: 3.0, ry: 1.8, h: 0.74, biome: 't', mode: 'max' },
    // East Portal Overlook Ridge (0.26 -> 0.50)
    { type: 'ellipse', cx: 21.2, cy: 10.5, rx: 3.8, ry: 4.8, h: 0.26, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 22.4, cy: 10.5, rx: 2.4, ry: 3.0, h: 0.48, biome: 't', mode: 'max' },
    // South-East Rolling Knoll (treasure hill!)
    { type: 'ellipse', cx: 19.5, cy: 17.0, rx: 3.8, ry: 2.6, h: 0.28, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 20.5, cy: 17.2, rx: 2.2, ry: 1.6, h: 0.52, biome: 't', mode: 'max' },
  ],
  biomes: [
    // Sandy shore ring around the Sparkling Emerald Pond
    { type: 'ellipse', cx: 13.0, cy: 11.2, rx: 4.8, ry: 4.0, biome: 's', h: 0.0 },
    // Sparkling Emerald Pond Basin (shallow wading water, h = -0.10!)
    { type: 'ellipse', cx: 13.0, cy: 11.2, rx: 3.7, ry: 3.0, biome: 'w', h: -0.10 },
    // Arched Wooden Plank Bridge crossing right across the Sparkling Pond!
    { type: 'rect', x1: 9, y1: 10, x2: 17, y2: 12, biome: 'b', h: 0.14 },
    // Cascading Waterfall Splash Pool right in front of the SW Waterfall Curtain!
    { type: 'ellipse', cx: 7.5, cy: 17.2, rx: 2.0, ry: 1.8, biome: 'w', h: -0.08 },
    // Secret Waterfall Grotto floor
    { type: 'rect', x1: 2, y1: 16, x2: 5, y2: 19, biome: 'c', h: 0.0 },
  ],
  walls: [
    // Scenic Mossy Canyon Rock Outcrops (sculpted cover, zero boxy corridors)
    { x1: 8, y1: 7, x2: 8, y2: 7, tile: 2 },
    { x1: 18, y1: 7, x2: 18, y2: 7, tile: 2 },
    { x1: 14, y1: 15, x2: 14, y2: 15, tile: 2 },
    // Sealed Secret Waterfall Grotto Rim + 2-Tile Walk-Through Shimmering Waterfall Curtain!
    { x1: 1, y1: 15, x2: 6, y2: 15, tile: 1 },
    { x1: 6, y1: 16, x2: 6, y2: 16, tile: 1 },
    { x1: 6, y1: 17, x2: 6, y2: 18, tile: 16, biome: 'w', h: -0.06 },
    { x1: 6, y1: 19, x2: 6, y2: 20, tile: 1 },
    { x1: 1, y1: 20, x2: 6, y2: 20, tile: 1 },
  ],
});

// STAGE 1 FLOOR 2: FLOATING SKY GARDEN (18x16 rounded floating island with central hill & fountain pond!)
const S1_F2 = buildSculptedTerrain(18, 16, 13, {
  carve: [
    { type: 'ellipse', cx: 8.5, cy: 7.5, rx: 7.2, ry: 6.2 },
    { type: 'rect', x1: 6, y1: 1, x2: 11, y2: 4 }, // North Lift Deck
  ],
  heights: [
    { type: 'ellipse', cx: 8.5, cy: 8.5, rx: 4.5, ry: 3.6, h: 0.24, biome: 'h' },
    { type: 'ellipse', cx: 8.5, cy: 8.5, rx: 2.5, ry: 2.0, h: 0.48, biome: 't' },
  ],
  biomes: [
    { type: 'ellipse', cx: 4.5, cy: 8.5, rx: 1.8, ry: 1.8, biome: 'w', h: -0.08 },
    { type: 'rect', x1: 7, y1: 2, x2: 10, y2: 5, biome: 'b', h: 0.08 },
  ],
  walls: [
    { x1: 6, y1: 5, x2: 6, y2: 5, tile: 2 },
    { x1: 11, y1: 5, x2: 11, y2: 5, tile: 2 },
  ],
});

// STAGE 2 FLOOR 1: MAGMA RIDGE & CRYSTAL OASIS (26x22 sculpted volcano caldera, magma river, 2 bridges, hills & NW Dragon Waterfall!)
const S2_F1 = buildSculptedTerrain(26, 22, 3, {
  carve: [
    // West Volcanic Shelf
    { type: 'ellipse', cx: 6.2, cy: 11.5, rx: 5.2, ry: 6.5 },
    // Central Caldera & Magma River Channel
    { type: 'ellipse', cx: 13.5, cy: 11.0, rx: 7.4, ry: 8.2 },
    // North Volcano Summit Ridge (clean open terrace around the Blue Sky Lift!)
    { type: 'ellipse', cx: 15.0, cy: 4.0, rx: 4.8, ry: 2.6 },
    // East Forge Terrace & High Ridge
    { type: 'ellipse', cx: 20.5, cy: 11.0, rx: 4.8, ry: 6.8 },
    // South-West Ember Basin
    { type: 'ellipse', cx: 7.5, cy: 17.5, rx: 4.8, ry: 3.2 },
    // Secret NW Cool Oasis Waterfall Grotto (hides Rare Mini Dragon!)
    { type: 'rect', x1: 2, y1: 2, x2: 5, y2: 5, biome: 'c' },
    // Approach cove outside NW Waterfall
    { type: 'rect', x1: 6, y1: 2, x2: 9, y2: 6 },
  ],
  heights: [
    // West High Starting Rim
    { type: 'ellipse', cx: 4.5, cy: 11.5, rx: 3.2, ry: 4.4, h: 0.28, biome: 'h' },
    // North-Central Volcano Ridge (leading up to Blue Sky Lift!)
    { type: 'ellipse', cx: 15.0, cy: 4.2, rx: 5.0, ry: 3.2, h: 0.28, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 15.0, cy: 3.4, rx: 3.4, ry: 2.0, h: 0.56, biome: 't', mode: 'max' },
    // East Fortress Plateau (Exit Portal!)
    { type: 'ellipse', cx: 21.5, cy: 11.0, rx: 3.6, ry: 5.2, h: 0.28, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 22.8, cy: 11.0, rx: 2.2, ry: 3.2, h: 0.54, biome: 't', mode: 'max' },
    // South-East Magma Lookout Hill
    { type: 'ellipse', cx: 19.2, cy: 17.0, rx: 3.6, ry: 2.8, h: 0.30, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 20.0, cy: 17.4, rx: 2.0, ry: 1.5, h: 0.56, biome: 't', mode: 'max' },
  ],
  biomes: [
    // Winding Glowing Magma River slicing North-to-South through the Caldera!
    { type: 'rect', x1: 11, y1: 6, x2: 14, y2: 17, biome: 'l', h: -0.10 },
    // TWO Wide Armored Stone Bridges crossing safely over the Magma River!
    { type: 'rect', x1: 9, y1: 8, x2: 16, y2: 10, biome: 'b', h: 0.16 },
    { type: 'rect', x1: 9, y1: 14, x2: 16, y2: 16, biome: 'b', h: 0.16 },
    // Cool Sparkling Oasis Pool right outside the NW Crystal Waterfall!
    { type: 'ellipse', cx: 7.5, cy: 3.8, rx: 1.8, ry: 1.8, biome: 'w', h: -0.08 },
    // Secret Dragon Spring Grotto interior
    { type: 'rect', x1: 2, y1: 2, x2: 5, y2: 5, biome: 'c', h: 0.0 },
  ],
  walls: [
    // Basalt Pillars
    { x1: 8, y1: 12, x2: 8, y2: 12, tile: 4 },
    { x1: 17, y1: 7, x2: 17, y2: 7, tile: 4 },
    { x1: 17, y1: 13, x2: 17, y2: 13, tile: 4 },
    // Sealed NW Dragon Spring Grotto + 2-Tile Walk-Through Crystal Waterfall Curtain!
    { x1: 1, y1: 6, x2: 6, y2: 6, tile: 3 },
    { x1: 6, y1: 1, x2: 6, y2: 2, tile: 3 },
    { x1: 6, y1: 3, x2: 6, y2: 4, tile: 16, biome: 'w', h: -0.06 },
    { x1: 6, y1: 5, x2: 6, y2: 5, tile: 3 },
  ],
});

// STAGE 2 FLOOR 2: FLOATING OBSIDIAN SKY FORT (18x16 rounded sky caldera with lava moat & elevated center!)
const S2_F2 = buildSculptedTerrain(18, 16, 14, {
  carve: [
    { type: 'ellipse', cx: 8.5, cy: 7.8, rx: 7.2, ry: 6.2 },
    { type: 'rect', x1: 6, y1: 1, x2: 11, y2: 4 },
  ],
  heights: [
    { type: 'ellipse', cx: 8.5, cy: 8.8, rx: 4.4, ry: 3.4, h: 0.26, biome: 'h' },
    { type: 'ellipse', cx: 8.5, cy: 8.8, rx: 2.2, ry: 1.8, h: 0.52, biome: 't' },
  ],
  biomes: [
    { type: 'ellipse', cx: 13.0, cy: 9.0, rx: 1.6, ry: 1.8, biome: 'l', h: -0.08 },
    { type: 'rect', x1: 7, y1: 2, x2: 10, y2: 5, biome: 'b', h: 0.08 },
  ],
  walls: [
    { x1: 5, y1: 6, x2: 5, y2: 6, tile: 4 },
    { x1: 12, y1: 6, x2: 12, y2: 6, tile: 4 },
  ],
});

// STAGE 3 FLOOR 1: STARLIGHT CRATER & COSMIC LAGOON (26x22 sculpted star-crater, twin starlight ponds, neon bridges, Boss amphitheater & SE Holo-Waterfall!)
const S3_F1 = buildSculptedTerrain(26, 22, 6, {
  carve: [
    // Grand Star-Shaped Galactic Crater
    { type: 'ellipse', cx: 13.0, cy: 10.5, rx: 10.5, ry: 8.2 },
    // West Landing Bay
    { type: 'ellipse', cx: 4.8, cy: 10.5, rx: 3.8, ry: 5.0 },
    // North Star-Lift Promontory
    { type: 'ellipse', cx: 13.0, cy: 3.4, rx: 4.8, ry: 2.6 },
    // East Victory Spire Terrace
    { type: 'ellipse', cx: 21.8, cy: 10.5, rx: 3.5, ry: 4.6 },
    // Secret SE Holo-Waterfall Vault
    { type: 'rect', x1: 20, y1: 16, x2: 24, y2: 19, biome: 'c' },
    { type: 'rect', x1: 16, y1: 15, x2: 19, y2: 19 },
  ],
  heights: [
    // West Arrival Deck
    { type: 'ellipse', cx: 4.2, cy: 10.5, rx: 3.0, ry: 4.0, h: 0.26, biome: 'h' },
    // North Lift Overlook (0.26 -> 0.54)
    { type: 'ellipse', cx: 13.0, cy: 3.8, rx: 4.4, ry: 2.6, h: 0.26, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 13.0, cy: 2.8, rx: 2.8, ry: 1.6, h: 0.52, biome: 't', mode: 'max' },
    // Elevated Central Boss Amphitheater Platform (Overlord Mega-Bot stands tall!)
    { type: 'ellipse', cx: 17.5, cy: 10.5, rx: 4.6, ry: 4.4, h: 0.26, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 18.0, cy: 10.5, rx: 3.0, ry: 2.8, h: 0.50, biome: 't', mode: 'max' },
    // South-West Starlight Knoll
    { type: 'ellipse', cx: 6.2, cy: 16.5, rx: 3.2, ry: 2.4, h: 0.28, biome: 'h', mode: 'max' },
  ],
  biomes: [
    // Twin Glowing Cosmic Starlight Lagoons flanking the main neon bridge!
    { type: 'ellipse', cx: 10.5, cy: 6.8, rx: 2.6, ry: 2.0, biome: 'w', h: -0.10 },
    { type: 'ellipse', cx: 10.5, cy: 14.2, rx: 2.6, ry: 2.0, biome: 'w', h: -0.10 },
    // Main Glowing Neon Star-Bridge leading straight to the Boss Amphitheater!
    { type: 'rect', x1: 6, y1: 9, x2: 15, y2: 12, biome: 'b', h: 0.14 },
    // Splash Tidepool outside SE Holo-Waterfall!
    { type: 'ellipse', cx: 17.8, cy: 17.4, rx: 1.6, ry: 1.6, biome: 'w', h: -0.08 },
    // Secret Holo-Waterfall Vault floor
    { type: 'rect', x1: 20, y1: 16, x2: 24, y2: 19, biome: 'c', h: 0.0 },
  ],
  walls: [
    // Galactic Hull Pillars
    { x1: 7, y1: 6, x2: 7, y2: 6, tile: 5 },
    { x1: 7, y1: 15, x2: 7, y2: 15, tile: 5 },
    { x1: 15, y1: 6, x2: 15, y2: 6, tile: 5 },
    { x1: 15, y1: 15, x2: 15, y2: 15, tile: 5 },
    // Sealed SE Holo-Waterfall Vault + 2-Tile Shimmering Holo-Waterfall Curtain!
    { x1: 19, y1: 15, x2: 24, y2: 15, tile: 6 },
    { x1: 19, y1: 16, x2: 19, y2: 16, tile: 6 },
    { x1: 19, y1: 17, x2: 19, y2: 18, tile: 16, biome: 'w', h: -0.06 },
    { x1: 19, y1: 19, x2: 19, y2: 20, tile: 6 },
    { x1: 19, y1: 20, x2: 24, y2: 20, tile: 6 },
  ],
});

// STAGE 3 FLOOR 2: FLOATING NEBULA STAR DECK (18x16 rounded cosmic island with starlight pond & elevated crystal core!)
const S3_F2 = buildSculptedTerrain(18, 16, 15, {
  carve: [
    { type: 'ellipse', cx: 8.5, cy: 7.8, rx: 7.2, ry: 6.2 },
    { type: 'rect', x1: 6, y1: 1, x2: 11, y2: 4 },
  ],
  heights: [
    { type: 'ellipse', cx: 8.5, cy: 8.5, rx: 4.5, ry: 3.4, h: 0.26, biome: 'h' },
    { type: 'ellipse', cx: 8.5, cy: 8.5, rx: 2.4, ry: 1.8, h: 0.52, biome: 't' },
  ],
  biomes: [
    { type: 'ellipse', cx: 4.5, cy: 9.0, rx: 1.7, ry: 1.7, biome: 'w', h: -0.08 },
    { type: 'rect', x1: 7, y1: 2, x2: 10, y2: 5, biome: 'b', h: 0.08 },
  ],
  walls: [
    { x1: 6, y1: 5, x2: 6, y2: 5, tile: 5 },
    { x1: 11, y1: 5, x2: 11, y2: 5, tile: 5 },
  ],
});

const STAGES = [
  // =========================================================================
  // STAGE 1: EMERALD WATERFALL VALLEY + FLOATING SKY GARDEN
  // =========================================================================
  {
    id: 0,
    name: 'STAGE 1 · EMERALD VALLEY',
    shortName: 'Emerald Waterfall Valley',
    skyTop: '#0284c7',
    skyBottom: '#7dd3fc',
    accent: '#22c55e',
    mascotIntro: '🌿 WELCOME TO EMERALD VALLEY! Walk ahead to adopt Cyber Pup — it will stand IN FRONT OF YOU to block shots & fight! Cross the Sparkling Pond Bridge, climb the Hills, and find the SW Waterfall Grotto!',
    clearEmoji: '🌿🐾🏆',
    clearTitle: 'EMERALD VALLEY EXPLORED & CLEARED!',
    clearDesc: 'You & your guarding Pet Pack crossed the sparkling pond, climbed the ridges, and cleared every bot! Next up: Magma Ridge & Crystal Oasis!',
    startPos: { x: 3.5, y: 10.8, angle: 0.0 },
    giftBox: { layer: 0, x: 13.5, y: 11.2 }, // Right in the middle of the Sparkling Pond Bridge!
    portal: { layer: 0, x: 23.0, y: 10.8 },
    reinforcements: [
      { layer: 0, kind: 'dino_bot', name: 'Bonus Cyber-Rex', x: 16.5, y: 7.5, hp: 75, color: '#22c55e', speed: 0.95, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Bonus Mecha-Wasp', x: 19.5, y: 14.5, hp: 70, color: '#facc15', speed: 1.0, shoots: true },
      { layer: 0, kind: 'octo_ufo', name: 'Bonus Octo-Saucer', x: 11.5, y: 6.5, hp: 85, color: '#a855f7', speed: 0.9, shoots: true },
    ],
    layers: [
      {
        name: 'FLOOR 1: EMERALD VALLEY',
        horizonRatio: 0.47,
        floorA: '#4ade80',
        floorB: '#22c55e',
        waterfallZone: { minX: 1.8, maxX: 6.0, minY: 15.8, maxY: 20.0, name: 'Emerald Waterfall Grotto' },
        map: S1_F1.map,
        heightMap: S1_F1.heightMap,
        biomeMap: S1_F1.biomeMap,
        teleporters: [
          { kind: 'stairs_up', label: '🔼 SKY LIFT TO FLOOR 2', x: 14.5, y: 3.0, targetLayer: 1, targetX: 8.5, targetY: 3.6, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 10.5, y: 8.2, vx: 6.0, vy: -9.5 },
          { x: 16.5, y: 14.2, vx: 6.5, vy: 5.0 },
        ],
        powerups: [
          { kind: 'shield', x: 7.2, y: 8.2 },
          { kind: 'pet_upgrade', x: 19.8, y: 17.5 },
          // Secret SW Waterfall Grotto Treasure Stash!
          { kind: 'pack_up', x: 4.4, y: 17.2 },
          { kind: 'pet_upgrade', x: 3.2, y: 17.2 },
          { kind: 'freeze', x: 4.4, y: 18.6 },
        ],
        chests: [
          { x: 5.2, y: 6.8, reward: 'pack_up', label: '🎁 HILLSIDE CHEST!' },
          { x: 20.8, y: 17.2, reward: 'pet_upgrade', label: '🎁 RIDGE CHEST!' },
        ],
        wildAnimals: [
          { species: 'pup', x: 6.2, y: 10.6 },       // Right ahead on the Meadow Overlook!
          { species: 'fox', x: 9.8, y: 14.6 },       // Playing near the Sparkling Pond Shore!
          { species: 'owl', x: 18.2, y: 5.6 },       // Perched near the North Ridge!
        ],
        barrels: [
          { x: 11.2, y: 11.2 },
          { x: 16.2, y: 8.5 },
          { x: 17.8, y: 13.8 },
          { x: 10.2, y: 15.2 },
        ],
        pinatas: [
          { x: 14.8, y: 16.2 },
          { x: 11.2, y: 5.2 },
        ],
        secrets: [
          { x: 3.0, y: 18.6 }, // Hidden inside the SW Emerald Waterfall Grotto!
        ],
        scenicProps: [
          // Lush Cartoon Nature Trees, Pond Lily Pads, Giant Mushrooms & Waterfall Rocks!
          { kind: 'tree', x: 4.5, y: 8.0 },
          { kind: 'tree', x: 5.5, y: 13.8 },
          { kind: 'tree', x: 11.5, y: 3.8 },
          { kind: 'tree', x: 17.8, y: 4.0 },
          { kind: 'tree', x: 22.0, y: 7.4 },
          { kind: 'tree', x: 21.8, y: 14.2 },
          { kind: 'tree', x: 16.8, y: 18.6 },
          { kind: 'lily', x: 11.8, y: 9.2 },
          { kind: 'lily', x: 14.4, y: 9.4 },
          { kind: 'lily', x: 12.2, y: 13.4 },
          { kind: 'lily', x: 14.6, y: 13.0 },
          { kind: 'lily', x: 7.8, y: 16.6 },
          { kind: 'mushroom', x: 7.5, y: 14.0 },
          { kind: 'mushroom', x: 19.2, y: 15.5 },
          { kind: 'crystal', x: 3.2, y: 16.6, color: '#22d3ee' },
        ],
        cupcakes: [
          { x: 11.8, y: 14.8 },
          { x: 20.5, y: 7.8 },
          { x: 7.6, y: 17.6 }, // Breadcrumb in the Waterfall Splash Pool!
        ],
      },
      {
        name: 'FLOOR 2: SKY GARDEN',
        horizonRatio: 0.54,
        floorA: '#86efac',
        floorB: '#4ade80',
        map: S1_F2.map,
        heightMap: S1_F2.heightMap,
        biomeMap: S1_F2.biomeMap,
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO VALLEY', x: 8.5, y: 2.0, targetLayer: 0, targetX: 14.5, targetY: 4.8, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 6.2, y: 8.5, vx: 10.0, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 8.8, y: 8.5 },
          { kind: 'freeze', x: 5.5, y: 11.2 },
        ],
        chests: [
          { x: 3.8, y: 10.8, reward: 'pet_upgrade', label: '🎁 SKY GARDEN CHEST!' },
        ],
        wildAnimals: [
          { species: 'panda', x: 12.8, y: 10.5 }, // Heavy Bodyguard Mecha Panda on Sky Garden!
        ],
        barrels: [
          { x: 10.8, y: 7.2 },
          { x: 10.8, y: 10.0 },
        ],
        pinatas: [
          { x: 8.8, y: 12.2 },
        ],
        secrets: [
          { x: 13.8, y: 5.2 },
        ],
        scenicProps: [
          { kind: 'tree', x: 4.0, y: 5.2 },
          { kind: 'tree', x: 13.2, y: 12.0 },
          { kind: 'lily', x: 4.5, y: 8.5 },
          { kind: 'mushroom', x: 13.5, y: 6.8 },
        ],
        cupcakes: [
          { x: 12.5, y: 4.6 },
        ],
      },
    ],
    // 25% Monsters = 6 Unique Characterful Monsters (4 in Valley + 2 on Sky Garden!)
    enemies: [
      { layer: 0, kind: 'dino_bot', name: 'Cyber-Rex', x: 11.8, y: 11.2, hp: 70, color: '#22c55e', speed: 0.95, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Mecha-Wasp', x: 15.8, y: 10.8, hp: 65, color: '#facc15', speed: 1.0, shoots: true },
      { layer: 0, kind: 'octo_ufo', name: 'Ridge Octo-UFO', x: 14.5, y: 5.8, hp: 80, color: '#a855f7', speed: 0.9, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Emerald Knight', x: 20.0, y: 11.2, hp: 95, color: '#0ea5e9', speed: 0.85, shoots: true },
      // Floor 2 Sky Garden (2 Unique Monsters)
      { layer: 1, kind: 'octo_ufo', name: 'Sky Octo-UFO', x: 11.8, y: 8.0, hp: 75, color: '#38bdf8', speed: 0.95, shoots: true },
      { layer: 1, kind: 'wasp_bot', name: 'Garden Wasp', x: 7.0, y: 11.2, hp: 75, color: '#facc15', speed: 0.95, shoots: true },
    ],
  },

  // =========================================================================
  // STAGE 2: MAGMA RIDGE & CRYSTAL OASIS + FLOATING OBSIDIAN SKY FORT
  // =========================================================================
  {
    id: 1,
    name: 'STAGE 2 · MAGMA RIDGE',
    shortName: 'Magma Ridge & Oasis',
    skyTop: '#9a3412',
    skyBottom: '#fb923c',
    accent: '#f97316',
    mascotIntro: '🌋 MAGMA RIDGE! Cross the twin Stone Bridges over the glowing Magma River — and explore the cool NW Oasis Pond & Waterfall to adopt a RARE 🐉 MINI DRAGON!',
    clearEmoji: '🌋🐉💥',
    clearTitle: 'MAGMA RIDGE CONQUERED!',
    clearDesc: 'You & your guarding Pet Pack crossed the volcano ridges and oasis waterfall! Next stop: Starlight Crater for the Final Boss Showdown!',
    startPos: { x: 3.8, y: 11.5, angle: 0.0 },
    giftBox: { layer: 0, x: 13.0, y: 9.2 }, // Center of North Volcano Stone Bridge!
    portal: { layer: 0, x: 23.2, y: 11.0 },
    reinforcements: [
      { layer: 0, kind: 'golem', name: 'Bonus Crab-Golem', x: 17.5, y: 8.5, hp: 95, color: '#ea580c', speed: 0.85, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Bonus Ember-Wasp', x: 18.5, y: 15.2, hp: 75, color: '#facc15', speed: 0.95, shoots: true },
      { layer: 0, kind: 'dino_bot', name: 'Bonus Magma-Rex', x: 8.5, y: 16.5, hp: 80, color: '#ef4444', speed: 0.95, shoots: true },
    ],
    layers: [
      {
        name: 'FLOOR 1: MAGMA RIDGE',
        horizonRatio: 0.47,
        floorA: '#78716c',
        floorB: '#57534e',
        waterfallZone: { minX: 1.8, maxX: 6.0, minY: 1.8, maxY: 6.0, name: 'Crystal Dragon Oasis' },
        map: S2_F1.map,
        heightMap: S2_F1.heightMap,
        biomeMap: S2_F1.biomeMap,
        teleporters: [
          { kind: 'stairs_up', label: '🔼 SKY LIFT TO FLOOR 2', x: 15.0, y: 3.4, targetLayer: 1, targetX: 8.5, targetY: 3.6, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 9.2, y: 9.2, vx: 11.5, vy: 0 },
          { x: 16.2, y: 15.0, vx: 0, vy: -10.5 },
        ],
        powerups: [
          { kind: 'shield', x: 7.5, y: 15.2 },
          { kind: 'turbo', x: 17.2, y: 4.5 },
          // Secret NW Crystal Dragon Oasis Stash!
          { kind: 'pet_upgrade', x: 4.4, y: 4.6 },
          { kind: 'freeze', x: 3.0, y: 4.6 },
        ],
        chests: [
          { x: 6.8, y: 18.2, reward: 'pack_up', label: '🎁 EMBER CHEST!' },
          { x: 20.2, y: 17.5, reward: 'pet_upgrade', label: '🎁 VOLCANO CHEST!' },
        ],
        wildAnimals: [
          { species: 'fox', x: 7.2, y: 13.8 },
          { species: 'panda', x: 19.6, y: 6.2 },
          { species: 'dragon', x: 4.2, y: 3.2 }, // RARE MINI DRAGON inside the NW Crystal Oasis Waterfall!
        ],
        barrels: [
          { x: 10.2, y: 9.2 },
          { x: 15.5, y: 15.0 },
          { x: 18.6, y: 9.5 },
          { x: 19.5, y: 13.2 },
        ],
        pinatas: [
          { x: 8.8, y: 17.2 },
          { x: 18.2, y: 5.5 },
        ],
        secrets: [
          { x: 2.8, y: 2.8 }, // Hidden inside the NW Crystal Oasis Grotto!
        ],
        scenicProps: [
          { kind: 'volcano_vent', x: 5.2, y: 15.8 },
          { kind: 'volcano_vent', x: 21.8, y: 7.2 },
          { kind: 'volcano_vent', x: 21.8, y: 15.0 },
          { kind: 'crystal', x: 7.5, y: 4.2, color: '#22d3ee' },
          { kind: 'crystal', x: 3.2, y: 3.8, color: '#38bdf8' },
          { kind: 'crystal', x: 15.6, y: 4.4, color: '#f97316' },
          { kind: 'lily', x: 7.6, y: 3.2 },
          { kind: 'tree', x: 8.8, y: 4.8 },
          { kind: 'turbine', x: 16.5, y: 11.5 },
        ],
        cupcakes: [
          { x: 13.0, y: 15.2 },
          { x: 20.0, y: 16.0 },
          { x: 7.4, y: 3.8 }, // Breadcrumb in the Cool Oasis Pool outside the Waterfall!
        ],
      },
      {
        name: 'FLOOR 2: OBSIDIAN FORT',
        horizonRatio: 0.54,
        floorA: '#a8a29e',
        floorB: '#78716c',
        map: S2_F2.map,
        heightMap: S2_F2.heightMap,
        biomeMap: S2_F2.biomeMap,
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO RIDGE', x: 8.5, y: 2.0, targetLayer: 0, targetX: 15.0, targetY: 5.2, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 11.2, y: 7.5, vx: -10.5, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 8.5, y: 8.8 },
          { kind: 'freeze', x: 8.5, y: 12.2 },
        ],
        chests: [
          { x: 13.0, y: 4.8, reward: 'pack_up', label: '🎁 SKY FORT CHEST!' },
        ],
        wildAnimals: [
          { species: 'owl', x: 4.5, y: 10.5 },
        ],
        barrels: [
          { x: 10.2, y: 7.0 },
          { x: 7.2, y: 10.5 },
        ],
        pinatas: [
          { x: 5.2, y: 11.8 },
        ],
        secrets: [
          { x: 3.6, y: 8.2 },
        ],
        scenicProps: [
          { kind: 'volcano_vent', x: 13.2, y: 11.2 },
          { kind: 'crystal', x: 4.2, y: 6.2, color: '#f97316' },
          { kind: 'turbine', x: 12.8, y: 7.6 },
        ],
        cupcakes: [
          { x: 4.5, y: 9.2 },
        ],
      },
    ],
    // 25% Monsters = 7 Unique Volcano Monsters (5 on Floor 1 + 2 on Floor 2!)
    enemies: [
      { layer: 0, kind: 'golem', name: 'Lava Crab-Golem', x: 9.8, y: 15.0, hp: 90, color: '#ea580c', speed: 0.85, shoots: true },
      { layer: 0, kind: 'dino_bot', name: 'Magma-Rex', x: 15.5, y: 9.2, hp: 85, color: '#ef4444', speed: 0.98, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Forge Knight', x: 17.5, y: 15.5, hp: 95, color: '#f97316', speed: 0.85, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Ember Wasp', x: 18.0, y: 7.2, hp: 75, color: '#facc15', speed: 0.95, shoots: true },
      { layer: 0, kind: 'golem', name: 'Caldera Golem', x: 20.8, y: 11.2, hp: 95, color: '#dc2626', speed: 0.85, shoots: true },
      // Floor 2 Obsidian Fort (2 Unique Monsters)
      { layer: 1, kind: 'knight_bot', name: 'Obsidian Knight', x: 11.2, y: 9.2, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      { layer: 1, kind: 'octo_ufo', name: 'Volcano Saucer', x: 6.2, y: 10.5, hp: 85, color: '#38bdf8', speed: 0.9, shoots: true },
    ],
  },

  // =========================================================================
  // STAGE 3: STARLIGHT CRATER & COSMIC LAGOON + FLOATING NEBULA DECK
  // =========================================================================
  {
    id: 2,
    name: 'STAGE 3 · STARLIGHT CRATER',
    shortName: 'Starlight Crater',
    skyTop: '#0f172a',
    skyBottom: '#4c1d95',
    accent: '#a855f7',
    mascotIntro: '👑 FINAL BOSS SHOWDOWN! Cross the Neon Bridge between twin Starlight Lagoons, find the SE Holo-Waterfall Dragon & Chests to max out your Pet Pack, then defeat OVERLORD MEGA-BOT!',
    clearEmoji: '🏆🐾⚡',
    clearTitle: 'STARLIGHT CRATER VICTORY!',
    clearDesc: 'You & your heroic Pet Pack defeated Overlord Mega-Bot and conquered all 3 worlds!',
    startPos: { x: 3.4, y: 10.5, angle: 0.0 },
    giftBox: { layer: 0, x: 10.5, y: 10.5 }, // Right on the Glowing Neon Star-Bridge!
    portal: { layer: 0, x: 23.4, y: 10.5 },
    reinforcements: [
      { layer: 0, kind: 'astro_squid', name: 'Bonus Strider', x: 13.0, y: 6.2, hp: 85, color: '#a855f7', speed: 0.95, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Bonus Cosmic Knight', x: 13.0, y: 15.0, hp: 95, color: '#ec4899', speed: 0.85, shoots: true },
      { layer: 0, kind: 'octo_ufo', name: 'Bonus Star-UFO', x: 19.5, y: 7.0, hp: 80, color: '#22d3ee', speed: 0.9, shoots: true },
    ],
    bossSproutSpawns: [
      { x: 16.5, y: 7.8 },
      { x: 16.5, y: 13.2 },
    ],
    layers: [
      {
        name: 'FLOOR 1: STARLIGHT CRATER',
        horizonRatio: 0.47,
        floorA: '#312e81',
        floorB: '#4338ca',
        waterfallZone: { minX: 19.5, maxX: 24.5, minY: 15.8, maxY: 20.0, name: 'Cosmic Holo-Waterfall Vault' },
        map: S3_F1.map,
        heightMap: S3_F1.heightMap,
        biomeMap: S3_F1.biomeMap,
        teleporters: [
          { kind: 'stairs_up', label: '🔼 SKY LIFT TO FLOOR 2', x: 13.0, y: 2.8, targetLayer: 1, targetX: 8.5, targetY: 3.6, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 13.2, y: 10.5, vx: 0, vy: -10.5 },
          { x: 17.0, y: 6.8, vx: 0, vy: 10.5 },
        ],
        powerups: [
          { kind: 'shield', x: 8.0, y: 10.5 },
          { kind: 'turbo', x: 6.5, y: 7.5 },
          // Secret SE Holo-Waterfall Vault Stash!
          { kind: 'pack_up', x: 21.2, y: 17.2 },
          { kind: 'pet_upgrade', x: 22.8, y: 17.2 },
          { kind: 'freeze', x: 21.2, y: 18.6 },
        ],
        chests: [
          { x: 6.2, y: 16.8, reward: 'pack_up', label: '🎁 CRATER CHEST!' },
          { x: 8.2, y: 4.5, reward: 'pet_upgrade', label: '🎁 NEBULA CHEST!' },
        ],
        wildAnimals: [
          { species: 'pet_llama', x: 6.2, y: 13.8 },
          { species: 'owl', x: 9.8, y: 4.4 },
          { species: 'dragon', x: 22.0, y: 17.8 }, // Cosmic Mini Dragon inside SE Holo-Waterfall Vault!
        ],
        barrels: [
          { x: 14.8, y: 8.5 },
          { x: 14.8, y: 12.5 },
          { x: 19.8, y: 8.5 },
          { x: 19.8, y: 12.5 },
        ],
        pinatas: [
          { x: 13.2, y: 6.2 },
          { x: 13.2, y: 15.0 },
        ],
        secrets: [
          { x: 23.2, y: 18.6 }, // Hidden inside SE Holo-Waterfall Vault!
        ],
        scenicProps: [
          { kind: 'crystal', x: 10.5, y: 6.8, color: '#22d3ee' },
          { kind: 'crystal', x: 10.5, y: 14.2, color: '#ec4899' },
          { kind: 'crystal', x: 20.8, y: 16.8, color: '#a855f7' },
          { kind: 'pylon', x: 6.5, y: 8.5, color: '#22d3ee' },
          { kind: 'pylon', x: 6.5, y: 12.5, color: '#f43f5e' },
          { kind: 'pylon', x: 21.8, y: 7.5, color: '#a855f7' },
          { kind: 'pylon', x: 21.8, y: 13.5, color: '#38bdf8' },
          { kind: 'lily', x: 11.4, y: 7.2 },
          { kind: 'lily', x: 9.6, y: 13.8 },
        ],
        cupcakes: [
          { x: 7.5, y: 16.2 },
          { x: 18.2, y: 5.5 },
          { x: 17.8, y: 17.4 }, // Breadcrumb in the Cosmic Tidepool outside the SE Waterfall!
        ],
      },
      {
        name: 'FLOOR 2: NEBULA DECK',
        horizonRatio: 0.54,
        floorA: '#1e1b4b',
        floorB: '#312e81',
        map: S3_F2.map,
        heightMap: S3_F2.heightMap,
        biomeMap: S3_F2.biomeMap,
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO CRATER', x: 8.5, y: 2.0, targetLayer: 0, targetX: 13.0, targetY: 4.8, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 6.2, y: 8.5, vx: 10.5, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 8.5, y: 8.5 },
          { kind: 'freeze', x: 5.5, y: 11.4 },
        ],
        chests: [
          { x: 13.2, y: 11.0, reward: 'pet_upgrade', label: '🎁 STAR CHEST!' },
        ],
        wildAnimals: [
          { species: 'panda', x: 4.4, y: 10.8 },
          { species: 'pet_llama', x: 12.8, y: 6.8 },
        ],
        barrels: [
          { x: 10.5, y: 7.2 },
          { x: 9.0, y: 10.2 },
        ],
        pinatas: [
          { x: 8.5, y: 12.2 },
        ],
        secrets: [
          { x: 13.8, y: 5.0 },
        ],
        scenicProps: [
          { kind: 'crystal', x: 4.5, y: 9.0, color: '#22d3ee' },
          { kind: 'pylon', x: 12.8, y: 4.4, color: '#38bdf8' },
          { kind: 'pylon', x: 4.2, y: 12.0, color: '#f43f5e' },
        ],
        cupcakes: [
          { x: 12.4, y: 4.8 },
        ],
      },
    ],
    // 25% Monsters = 6 Unique Cosmic Monsters + Boss (4 on Floor 1 incl. Boss + 2 on Floor 2!)
    enemies: [
      { layer: 0, kind: 'astro_squid', name: 'Star-Strider A', x: 13.8, y: 8.2, hp: 90, color: '#22d3ee', speed: 0.95, shoots: true },
      { layer: 0, kind: 'astro_squid', name: 'Star-Strider B', x: 13.8, y: 12.8, hp: 90, color: '#f43f5e', speed: 0.95, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Cosmic Knight', x: 20.5, y: 7.2, hp: 95, color: '#ec4899', speed: 0.85, shoots: true },
      { layer: 0, kind: 'boss', name: 'OVERLORD MEGA-BOT', x: 18.0, y: 10.5, hp: 820, color: '#334155', speed: 1.05, shoots: true, isBoss: true },
      // Floor 2 Nebula Deck (2 Unique Monsters)
      { layer: 1, kind: 'octo_ufo', name: 'Nebula Saucer', x: 11.2, y: 8.0, hp: 85, color: '#a855f7', speed: 0.95, shoots: true },
      { layer: 1, kind: 'dino_bot', name: 'Galactic Cyber-Rex', x: 7.2, y: 11.2, hp: 95, color: '#38bdf8', speed: 0.95, shoots: true },
    ],
  },
];

window.GAME_DATA = { WEAPONS, PET_SPECIES, STAGES };

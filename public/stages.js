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

// ===== SCULPTED 2.5D CORRIDOR & TERRAIN WORLD BUILDER =====
// Builds multi-chamber worlds with winding canyon/tunnel corridors, hills, ponds, bridges, magma, waterfalls & ziplines!
function buildSculptedTerrain(cols, rows, wallTile, spec) {
  const map = Array.from({ length: rows }, () => Array(cols).fill(wallTile));
  const heightMap = Array.from({ length: rows }, () => Array(cols).fill(0));
  const biomeMap = Array.from({ length: rows }, () => Array(cols).fill('g'));

  const inBounds = (x, y) => x >= 1 && x < cols - 1 && y >= 1 && y < rows - 1;

  // Helper: carve a winding multi-waypoint corridor with optional smooth height ramp!
  const carveCorridor = (pts, radius, biome = null, hList = null) => {
    for (let s = 0; s < pts.length - 1; s++) {
      const [x1, y1] = pts[s];
      const [x2, y2] = pts[s + 1];
      const h1 = hList ? hList[s] : null;
      const h2 = hList ? hList[s + 1] : null;
      const segLen = Math.max(1, Math.hypot(x2 - x1, y2 - y1));
      const steps = Math.ceil(segLen * 4);
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const cx = x1 + (x2 - x1) * t;
        const cy = y1 + (y2 - y1) * t;
        const ch = (h1 !== null && h2 !== null) ? (h1 + (h2 - h1) * t) : null;
        const minX = Math.max(1, Math.floor(cx - radius));
        const maxX = Math.min(cols - 2, Math.ceil(cx + radius));
        const minY = Math.max(1, Math.floor(cy - radius));
        const maxY = Math.min(rows - 2, Math.ceil(cy + radius));
        for (let y = minY; y <= maxY; y++) {
          for (let x = minX; x <= maxX; x++) {
            if (Math.hypot(x - cx, y - cy) <= radius) {
              map[y][x] = 0;
              if (biome) biomeMap[y][x] = biome;
              if (ch !== null) heightMap[y][x] = Math.max(heightMap[y][x], Math.round(ch * 100) / 100);
            }
          }
        }
      }
    }
  };

  // 1. Carve organic chambers, rooms & winding corridors (NOT one big open blob!)
  for (const op of spec.carve) {
    if (op.type === 'corridor') {
      carveCorridor(op.pts, op.r || 1.35, op.biome || null, op.heights || null);
      continue;
    }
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

  // 2. Sculpt terrain elevations (climbing switchback hills, plateaus, ramps, zipline perches!)
  for (const hOp of (spec.heights || [])) {
    if (hOp.type === 'corridor') {
      carveCorridor(hOp.pts, hOp.r || 1.4, hOp.biome || null, hOp.heights);
      continue;
    }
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

  // 4. Place scenic canyon partition walls, rock arches, secret grotto walls & walk-through waterfalls (Tile 16)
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
  for (let pass = 0; pass < 12; pass++) {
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

  // Ensure solid cliff tiles inherit surrounding max height so canyon walls tower dramatically!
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

// ===== PRE-BUILT MULTI-CORRIDOR SCULPTED TERRAINS FOR ALL 3 UNIQUE WORLDS =====

// STAGE 1 FLOOR 1: EMERALD CANYON & ZIPLINES (28x22 multi-chamber canyon corridors, climbing switchbacks, sparkling pond, bridge, 2 ziplines & SW Waterfall Grotto!)
const S1_F1 = buildSculptedTerrain(28, 22, 1, {
  carve: [
    // Chamber 1: West Sunlit Meadow Clearing (Start & Cyber Pup)
    { type: 'ellipse', cx: 4.8, cy: 11.0, rx: 3.3, ry: 3.5 },
    // Corridor A: Winding North Canyon Switchback climbing UP to the High Zipline Ridge & Sky Lift!
    { type: 'corridor', pts: [[4.5, 8.0], [4.5, 4.0], [10.0, 3.5], [15.5, 4.0]], r: 1.45, biome: 'h', heights: [0.22, 0.36, 0.56, 0.78] },
    // North High Summit Overlook (Zipline #1 Launch Tower + Blue Sky Lift!)
    { type: 'ellipse', cx: 15.0, cy: 4.5, rx: 3.8, ry: 2.3 },
    // Corridor B: Central Canyon Archway opening onto the Wooden Pond Bridge
    { type: 'rect', x1: 7, y1: 9, x2: 11, y2: 13 },
    // Chamber 2: Grand Central Sparkling Pond Gorge
    { type: 'ellipse', cx: 14.5, cy: 11.0, rx: 5.2, ry: 4.6 },
    // Corridor C: South Mossy Tunnel winding past the SW Waterfall Pool to the South-East Knoll!
    { type: 'corridor', pts: [[5.2, 14.0], [7.5, 17.6], [13.5, 18.2], [19.8, 17.4], [22.2, 14.2]], r: 1.4, biome: 'g', heights: [0.16, 0.0, 0.14, 0.44, 0.36] },
    // Corridor D: North-East Cliff Corridor connecting North Summit to East Fortress
    { type: 'corridor', pts: [[18.0, 4.5], [22.8, 5.5], [23.2, 8.5]], r: 1.4, biome: 'h', heights: [0.64, 0.52, 0.34] },
    // Chamber 3: East Ridge Sanctuary & Exit Terrace
    { type: 'ellipse', cx: 22.8, cy: 11.2, rx: 3.8, ry: 4.4 },
    // Open scenic overlook connecting North Zipline Tower down over the Pond Gorge (clear flight corridor!)
    { type: 'corridor', pts: [[14.5, 5.5], [17.2, 8.4], [20.2, 11.2]], r: 1.5 },
    // Open diagonal flight corridor for Return Zipline #2 over South Pond!
    { type: 'corridor', pts: [[19.5, 15.8], [14.2, 12.6], [9.5, 10.2]], r: 1.5 },
    // Secret SW Emerald Waterfall Grotto (sealed behind 2-tile Waterfall Curtain!)
    { type: 'rect', x1: 2, y1: 16, x2: 5, y2: 19, biome: 'c' },
  ],
  heights: [
    // West Starter Terrace
    { type: 'ellipse', cx: 4.2, cy: 11.0, rx: 2.8, ry: 3.0, h: 0.24, biome: 'h', mode: 'max' },
    // North High Zipline & Sky-Lift Summit (0.50 -> 0.78!)
    { type: 'ellipse', cx: 15.0, cy: 4.2, rx: 3.6, ry: 2.2, h: 0.54, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 15.0, cy: 3.6, rx: 2.4, ry: 1.4, h: 0.78, biome: 't', mode: 'max' },
    // South-East High Zipline Knoll (0.28 -> 0.56!)
    { type: 'ellipse', cx: 19.6, cy: 16.8, rx: 3.0, ry: 2.2, h: 0.56, biome: 't', mode: 'max' },
    // East Portal Overlook Hill (0.28 -> 0.54!)
    { type: 'ellipse', cx: 23.8, cy: 11.2, rx: 2.8, ry: 3.4, h: 0.30, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 24.8, cy: 11.2, rx: 1.8, ry: 2.2, h: 0.54, biome: 't', mode: 'max' },
  ],
  biomes: [
    // Sandy shore ring around the Sparkling Emerald Pond
    { type: 'ellipse', cx: 14.5, cy: 11.2, rx: 4.5, ry: 3.8, biome: 's', h: 0.0 },
    // Sparkling Emerald Pond Basin (wading water, h = -0.10!)
    { type: 'ellipse', cx: 14.5, cy: 11.2, rx: 3.6, ry: 2.9, biome: 'w', h: -0.10 },
    // Wooden Plank Bridge across the Pond Gorge
    { type: 'rect', x1: 10, y1: 10, x2: 19, y2: 12, biome: 'b', h: 0.14 },
    // Cascading Waterfall Splash Pool right in front of SW Waterfall Curtain
    { type: 'ellipse', cx: 7.6, cy: 17.4, rx: 1.9, ry: 1.6, biome: 'w', h: -0.08 },
    // Secret Waterfall Grotto floor
    { type: 'rect', x1: 2, y1: 16, x2: 5, y2: 19, biome: 'c', h: 0.0 },
  ],
  walls: [
    // Carved Canyon Wall Spurs creating unmistakable corridors & scenic tunnel archways!
    { x1: 7, y1: 6, x2: 10, y2: 7, tile: 1 },
    { x1: 9, y1: 14, x2: 10, y2: 15, tile: 1 },
    { x1: 19, y1: 7, x2: 20, y2: 7, tile: 2 },
    // Sealed Secret SW Waterfall Grotto + 2-Tile Walk-Through Shimmering Waterfall Curtain!
    { x1: 1, y1: 15, x2: 6, y2: 15, tile: 1 },
    { x1: 6, y1: 16, x2: 6, y2: 16, tile: 1 },
    { x1: 6, y1: 17, x2: 6, y2: 18, tile: 16, biome: 'w', h: -0.06 },
    { x1: 6, y1: 19, x2: 6, y2: 20, tile: 1 },
    { x1: 1, y1: 20, x2: 6, y2: 20, tile: 1 },
  ],
});

// STAGE 1 FLOOR 2: FLOATING SKY GARDEN CORRIDORS (18x16 carved twin sky terraces, corridor walkway, pond & Sky Zipline!)
const S1_F2 = buildSculptedTerrain(18, 16, 13, {
  carve: [
    { type: 'rect', x1: 6, y1: 1, x2: 11, y2: 4 }, // North Sky Lift Deck
    { type: 'ellipse', cx: 4.8, cy: 8.5, rx: 3.4, ry: 4.4 }, // West Sky Terrace
    { type: 'ellipse', cx: 13.0, cy: 8.8, rx: 3.4, ry: 4.4 }, // East Sky Terrace
    { type: 'corridor', pts: [[5.5, 4.5], [8.5, 4.0], [12.5, 5.2]], r: 1.4 }, // North Sky Corridor
    { type: 'corridor', pts: [[5.5, 11.8], [9.0, 12.6], [12.5, 11.5]], r: 1.4 }, // South Garden Corridor
    { type: 'rect', x1: 6, y1: 7, x2: 12, y2: 10 }, // Central Sky Bridge & Zipline Gorge!
  ],
  heights: [
    { type: 'ellipse', cx: 4.4, cy: 6.4, rx: 2.2, ry: 2.0, h: 0.52, biome: 't', mode: 'max' },
    { type: 'ellipse', cx: 8.8, cy: 8.5, rx: 2.4, ry: 2.0, h: 0.28, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 13.5, cy: 6.2, rx: 2.0, ry: 1.8, h: 0.44, biome: 't', mode: 'max' },
  ],
  biomes: [
    { type: 'ellipse', cx: 8.8, cy: 8.5, rx: 2.1, ry: 1.8, biome: 'w', h: -0.08 },
    { type: 'rect', x1: 7, y1: 2, x2: 10, y2: 5, biome: 'b', h: 0.08 },
    { type: 'rect', x1: 7, y1: 11, x2: 11, y2: 13, biome: 'b', h: 0.14 },
  ],
  walls: [
    { x1: 8, y1: 5, x2: 9, y2: 5, tile: 2 },
  ],
});

// STAGE 2 FLOOR 1: MAGMA TUNNELS & OASIS ZIPLINES (28x22 multi-corridor caldera, magma gorge, twin stone bridges, 2 ziplines & NW Dragon Waterfall!)
const S2_F1 = buildSculptedTerrain(28, 22, 3, {
  carve: [
    // West Volcanic Outpost
    { type: 'ellipse', cx: 5.0, cy: 11.5, rx: 3.3, ry: 3.6 },
    // NW Cool Oasis Tunnel Corridor -> Oasis Splash Pool & Rare Dragon Waterfall!
    { type: 'corridor', pts: [[5.0, 8.2], [7.8, 5.2], [9.5, 4.0]], r: 1.45, biome: 'g', heights: [0.22, 0.04, 0.10] },
    { type: 'rect', x1: 6, y1: 2, x2: 9, y2: 6 },
    { type: 'rect', x1: 2, y1: 2, x2: 5, y2: 5, biome: 'c' },
    // North Volcano Summit Corridor leading UP to the Blue Sky Lift!
    { type: 'corridor', pts: [[10.0, 4.0], [16.5, 3.6], [22.2, 5.2]], r: 1.55, biome: 'h', heights: [0.24, 0.60, 0.52] },
    { type: 'ellipse', cx: 16.5, cy: 4.0, rx: 3.4, ry: 2.2 },
    // SW Switchback Lava-Ridge Corridor climbing UP to SW Zipline Tower!
    { type: 'corridor', pts: [[5.2, 14.5], [6.8, 17.8], [10.2, 17.6]], r: 1.45, biome: 'h', heights: [0.24, 0.48, 0.72] },
    // Central Magma Gorge & Twin Stone Bridge Approaches!
    { type: 'rect', x1: 8, y1: 7, x2: 20, y2: 16 },
    // South-East Basalt Tunnel
    { type: 'corridor', pts: [[18.5, 16.5], [22.5, 17.2], [23.8, 14.0]], r: 1.4, biome: 'h', heights: [0.28, 0.50, 0.36] },
    // East Forge Fortress & Exit Plateau
    { type: 'ellipse', cx: 23.0, cy: 11.2, rx: 3.8, ry: 4.8 },
  ],
  heights: [
    // West High Starting Rim
    { type: 'ellipse', cx: 4.4, cy: 11.5, rx: 2.6, ry: 3.0, h: 0.28, biome: 'h', mode: 'max' },
    // North-Central Volcano Sky Lift Peak
    { type: 'ellipse', cx: 16.5, cy: 3.6, rx: 2.8, ry: 1.8, h: 0.60, biome: 't', mode: 'max' },
    // SW High Magma-Zipline Launch Peak (0.74!)
    { type: 'ellipse', cx: 9.2, cy: 16.8, rx: 2.6, ry: 2.0, h: 0.74, biome: 't', mode: 'max' },
    // NE Caldera Return-Zipline Launch Peak (0.72!)
    { type: 'ellipse', cx: 19.6, cy: 7.0, rx: 2.4, ry: 1.8, h: 0.72, biome: 't', mode: 'max' },
    // East Fortress Exit Plateau
    { type: 'ellipse', cx: 24.4, cy: 11.2, rx: 2.4, ry: 3.2, h: 0.56, biome: 't', mode: 'max' },
  ],
  biomes: [
    // Glowing Magma River slicing down the Central Gorge!
    { type: 'rect', x1: 12, y1: 6, x2: 16, y2: 16, biome: 'l', h: -0.10 },
    // TWO Wide Armored Stone Bridges crossing safely over the Magma River!
    { type: 'rect', x1: 9, y1: 8, x2: 19, y2: 10, biome: 'b', h: 0.16 },
    { type: 'rect', x1: 9, y1: 13, x2: 19, y2: 15, biome: 'b', h: 0.16 },
    // Cool Sparkling Oasis Pool right outside the NW Crystal Waterfall!
    { type: 'ellipse', cx: 7.5, cy: 3.8, rx: 1.8, ry: 1.8, biome: 'w', h: -0.08 },
    // Secret Dragon Spring Grotto interior
    { type: 'rect', x1: 2, y1: 2, x2: 5, y2: 5, biome: 'c', h: 0.0 },
  ],
  walls: [
    // Sculpted Basalt Canyon Dividers creating crisp tunnels & bridge bottlenecks!
    { x1: 9, y1: 11, x2: 10, y2: 12, tile: 4 },
    { x1: 18, y1: 11, x2: 19, y2: 12, tile: 4 },
    { x1: 11, y1: 6, x2: 11, y2: 6, tile: 3 },
    { x1: 17, y1: 6, x2: 17, y2: 6, tile: 3 },
    // Sealed NW Dragon Spring Grotto + 2-Tile Walk-Through Crystal Waterfall Curtain!
    { x1: 1, y1: 6, x2: 6, y2: 6, tile: 3 },
    { x1: 6, y1: 1, x2: 6, y2: 2, tile: 3 },
    { x1: 6, y1: 3, x2: 6, y2: 4, tile: 16, biome: 'w', h: -0.06 },
    { x1: 6, y1: 5, x2: 6, y2: 5, tile: 3 },
  ],
});

// STAGE 2 FLOOR 2: FLOATING OBSIDIAN SKY FORT CORRIDORS (18x16 with lava moat, twin decks & Sky-Zip!)
const S2_F2 = buildSculptedTerrain(18, 16, 14, {
  carve: [
    { type: 'rect', x1: 6, y1: 1, x2: 11, y2: 4 },
    { type: 'ellipse', cx: 4.8, cy: 9.0, rx: 3.4, ry: 4.2 },
    { type: 'ellipse', cx: 13.0, cy: 8.5, rx: 3.4, ry: 4.4 },
    { type: 'corridor', pts: [[5.5, 4.5], [8.5, 4.0], [12.5, 5.0]], r: 1.4 },
    { type: 'corridor', pts: [[5.5, 12.2], [9.0, 12.6], [12.5, 11.8]], r: 1.4 },
    { type: 'rect', x1: 6, y1: 6, x2: 12, y2: 11 },
  ],
  heights: [
    { type: 'ellipse', cx: 4.4, cy: 11.2, rx: 2.2, ry: 2.0, h: 0.54, biome: 't', mode: 'max' },
    { type: 'ellipse', cx: 13.2, cy: 6.2, rx: 2.2, ry: 1.8, h: 0.36, biome: 'h', mode: 'max' },
  ],
  biomes: [
    { type: 'ellipse', cx: 8.8, cy: 8.6, rx: 1.8, ry: 1.8, biome: 'l', h: -0.08 },
    { type: 'rect', x1: 7, y1: 2, x2: 10, y2: 5, biome: 'b', h: 0.08 },
    { type: 'rect', x1: 7, y1: 11, x2: 11, y2: 13, biome: 'b', h: 0.16 },
  ],
  walls: [
    { x1: 8, y1: 5, x2: 9, y2: 5, tile: 4 },
  ],
});

// STAGE 3 FLOOR 1: STARLIGHT CORRIDORS & LASER ZIPLINES (28x22 sci-fi corridors, twin starlight lagoons, neon bridge, Boss Amphitheater, 2 laser ziplines & SE Holo-Waterfall!)
const S3_F1 = buildSculptedTerrain(28, 22, 6, {
  carve: [
    // West Launch Hall
    { type: 'ellipse', cx: 4.6, cy: 10.5, rx: 3.1, ry: 3.5 },
    // North Neon Corridor climbing UP to Blue Sky Lift & North Balcony!
    { type: 'corridor', pts: [[4.8, 7.2], [6.5, 3.8], [14.0, 3.2], [21.0, 4.4], [22.8, 7.2]], r: 1.45, biome: 'h', heights: [0.24, 0.42, 0.62, 0.50, 0.32] },
    { type: 'ellipse', cx: 14.0, cy: 3.6, rx: 3.2, ry: 2.0 },
    // South Crater Tunnel Corridor leading past Crater Chest to the SE Holo-Waterfall Tidepool!
    { type: 'corridor', pts: [[4.8, 13.8], [6.8, 17.6], [13.5, 18.2], [19.2, 17.6]], r: 1.45, biome: 'g', heights: [0.22, 0.30, 0.14, 0.0] },
    // Central Starlight Lagoon Chamber + Neon Star-Bridge
    { type: 'ellipse', cx: 11.8, cy: 10.5, rx: 5.0, ry: 4.8 },
    // East Elevated Boss Amphitheater (Overlord Mega-Bot Arena!)
    { type: 'ellipse', cx: 20.6, cy: 10.5, rx: 5.0, ry: 4.8 },
    // Open Zipline Flight Channels across the Twin Lagoons!
    { type: 'corridor', pts: [[8.5, 8.2], [14.0, 7.8], [19.2, 7.8]], r: 1.5 },
    { type: 'corridor', pts: [[19.5, 13.5], [14.0, 13.5], [8.5, 13.5]], r: 1.5 },
    // Secret SE Holo-Waterfall Vault (sealed behind 2-Tile Holo-Waterfall Curtain!)
    { type: 'rect', x1: 22, y1: 16, x2: 26, y2: 19, biome: 'c' },
    { type: 'rect', x1: 18, y1: 15, x2: 20, y2: 19 },
  ],
  heights: [
    // West Launch Pad
    { type: 'ellipse', cx: 4.2, cy: 10.5, rx: 2.6, ry: 3.0, h: 0.28, biome: 'h', mode: 'max' },
    // West High Star-Zip Launch Tower Perch (0.64!)
    { type: 'ellipse', cx: 8.4, cy: 8.2, rx: 2.0, ry: 1.5, h: 0.64, biome: 't', mode: 'max' },
    // North Sky Lift Promontory
    { type: 'ellipse', cx: 14.0, cy: 3.2, rx: 2.8, ry: 1.6, h: 0.62, biome: 't', mode: 'max' },
    // Elevated Boss Amphitheater Center Platform + East Escape-Zip Perch!
    { type: 'ellipse', cx: 20.2, cy: 10.5, rx: 3.6, ry: 3.4, h: 0.30, biome: 'h', mode: 'max' },
    { type: 'ellipse', cx: 20.4, cy: 10.5, rx: 2.2, ry: 2.0, h: 0.52, biome: 't', mode: 'max' },
    { type: 'ellipse', cx: 19.6, cy: 13.8, rx: 2.2, ry: 1.6, h: 0.66, biome: 't', mode: 'max' },
  ],
  biomes: [
    // Twin Glowing Cosmic Starlight Lagoons flanking the main Neon Bridge!
    { type: 'ellipse', cx: 12.2, cy: 7.4, rx: 2.5, ry: 1.8, biome: 'w', h: -0.10 },
    { type: 'ellipse', cx: 12.2, cy: 13.6, rx: 2.5, ry: 1.8, biome: 'w', h: -0.10 },
    // Main Glowing Neon Star-Bridge leading straight into the Boss Amphitheater!
    { type: 'rect', x1: 7, y1: 9, x2: 17, y2: 12, biome: 'b', h: 0.14 },
    // Cosmic Tidepool right outside SE Holo-Waterfall!
    { type: 'ellipse', cx: 19.4, cy: 17.4, rx: 1.6, ry: 1.5, biome: 'w', h: -0.08 },
    // Secret Holo-Waterfall Vault floor
    { type: 'rect', x1: 22, y1: 16, x2: 26, y2: 19, biome: 'c', h: 0.0 },
  ],
  walls: [
    // Sci-Fi Corridor Bulkhead Pillars
    { x1: 7, y1: 6, x2: 8, y2: 6, tile: 5 },
    { x1: 7, y1: 15, x2: 8, y2: 15, tile: 5 },
    { x1: 16, y1: 5, x2: 17, y2: 6, tile: 5 },
    { x1: 16, y1: 15, x2: 17, y2: 16, tile: 5 },
    // Sealed SE Holo-Waterfall Vault + 2-Tile Shimmering Holo-Waterfall Curtain!
    { x1: 21, y1: 15, x2: 26, y2: 15, tile: 6 },
    { x1: 21, y1: 16, x2: 21, y2: 16, tile: 6 },
    { x1: 21, y1: 17, x2: 21, y2: 18, tile: 16, biome: 'w', h: -0.06 },
    { x1: 21, y1: 19, x2: 21, y2: 20, tile: 6 },
    { x1: 21, y1: 20, x2: 26, y2: 20, tile: 6 },
  ],
});

// STAGE 3 FLOOR 2: FLOATING NEBULA STAR CORRIDOR DECK (18x16 twin decks, lagoon & Hyper-Zip!)
const S3_F2 = buildSculptedTerrain(18, 16, 15, {
  carve: [
    { type: 'rect', x1: 6, y1: 1, x2: 11, y2: 4 },
    { type: 'ellipse', cx: 4.8, cy: 8.8, rx: 3.4, ry: 4.2 },
    { type: 'ellipse', cx: 13.0, cy: 8.5, rx: 3.4, ry: 4.4 },
    { type: 'corridor', pts: [[5.5, 4.5], [8.5, 4.0], [12.5, 5.0]], r: 1.4 },
    { type: 'corridor', pts: [[5.5, 12.2], [9.0, 12.6], [12.5, 11.8]], r: 1.4 },
    { type: 'rect', x1: 6, y1: 6, x2: 12, y2: 11 },
  ],
  heights: [
    { type: 'ellipse', cx: 13.2, cy: 6.2, rx: 2.2, ry: 2.0, h: 0.54, biome: 't', mode: 'max' },
    { type: 'ellipse', cx: 4.4, cy: 11.0, rx: 2.2, ry: 1.8, h: 0.34, biome: 'h', mode: 'max' },
  ],
  biomes: [
    { type: 'ellipse', cx: 8.8, cy: 8.6, rx: 1.9, ry: 1.8, biome: 'w', h: -0.08 },
    { type: 'rect', x1: 7, y1: 2, x2: 10, y2: 5, biome: 'b', h: 0.08 },
    { type: 'rect', x1: 7, y1: 11, x2: 11, y2: 13, biome: 'b', h: 0.14 },
  ],
  walls: [
    { x1: 8, y1: 5, x2: 9, y2: 5, tile: 5 },
  ],
});

const STAGES = [
  // =========================================================================
  // STAGE 1: EMERALD CANYON & ZIPLINES + FLOATING SKY GARDEN
  // =========================================================================
  {
    id: 0,
    name: 'STAGE 1 · EMERALD CANYON',
    shortName: 'Emerald Canyon & Ziplines',
    skyTop: '#0284c7',
    skyBottom: '#7dd3fc',
    accent: '#22c55e',
    mascotIntro: '🌿 WELCOME TO EMERALD CANYON! Adopt Cyber Pup ahead — explore the winding Canyon Corridors, climb up to the 🎢 ZIPLINE TOWERS to soar over the Sparkling Pond, and find the SW Waterfall Grotto!',
    clearEmoji: '🌿🎢🏆',
    clearTitle: 'EMERALD CANYON CONQUERED!',
    clearDesc: 'You & your guarding Pet Pack zoomed across the canyon ziplines, explored the corridors, and cleared every monster! Next up: Magma Tunnels & Oasis!',
    startPos: { x: 3.5, y: 11.0, angle: 0.0 },
    giftBox: { layer: 0, x: 14.5, y: 11.0 }, // Right in the middle of the Sparkling Pond Bridge!
    portal: { layer: 0, x: 25.0, y: 11.2 },
    reinforcements: [
      { layer: 0, kind: 'dino_bot', name: 'Bonus Cyber-Rex', x: 18.0, y: 8.5, hp: 75, color: '#22c55e', speed: 0.95, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Bonus Mecha-Wasp', x: 21.5, y: 14.5, hp: 70, color: '#facc15', speed: 1.0, shoots: true },
      { layer: 0, kind: 'octo_ufo', name: 'Bonus Octo-Saucer', x: 11.0, y: 3.8, hp: 85, color: '#a855f7', speed: 0.9, shoots: true },
    ],
    layers: [
      {
        name: 'FLOOR 1: EMERALD CANYON',
        horizonRatio: 0.46,
        floorA: '#4ade80',
        floorB: '#22c55e',
        waterfallZone: { minX: 1.8, maxX: 6.0, minY: 15.8, maxY: 20.0, name: 'Emerald Waterfall Grotto' },
        map: S1_F1.map,
        heightMap: S1_F1.heightMap,
        biomeMap: S1_F1.biomeMap,
        ziplines: [
          {
            id: 's1_zip1',
            label: '🎢 POND EXPRESS ZIP!',
            x1: 14.5, y1: 5.4,
            x2: 20.4, y2: 11.2,
            color: '#facc15',
          },
          {
            id: 's1_zip2',
            label: '🎢 CANYON RETURN ZIP!',
            x1: 19.6, y1: 16.0,
            x2: 9.5, y2: 10.2,
            color: '#38bdf8',
          },
        ],
        teleporters: [
          { kind: 'stairs_up', label: '🔼 SKY LIFT TO FLOOR 2', x: 16.6, y: 3.2, targetLayer: 1, targetX: 8.5, targetY: 3.5, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 11.2, y: 11.0, vx: 8.5, vy: 0 },
          { x: 15.5, y: 18.2, vx: 7.5, vy: -2.0 },
        ],
        powerups: [
          { kind: 'shield', x: 8.2, y: 11.0 },
          { kind: 'pet_upgrade', x: 22.8, y: 5.5 },
          // Secret SW Waterfall Grotto Treasure Stash!
          { kind: 'pack_up', x: 4.4, y: 17.2 },
          { kind: 'pet_upgrade', x: 3.2, y: 17.2 },
          { kind: 'freeze', x: 4.4, y: 18.6 },
        ],
        chests: [
          { x: 4.5, y: 4.2, reward: 'pack_up', label: '🎁 CANYON CORRIDOR CHEST!' },
          { x: 21.8, y: 16.2, reward: 'pet_upgrade', label: '🎁 SUMMIT CHEST!' },
        ],
        wildAnimals: [
          { species: 'pup', x: 6.2, y: 10.8 },       // Right ahead in West Meadow!
          { species: 'fox', x: 11.5, y: 18.2 },      // Exploring the South Mossy Tunnel!
          { species: 'owl', x: 21.5, y: 6.0 },       // Perched in the NE Cliff Corridor!
        ],
        barrels: [
          { x: 12.6, y: 11.0 },
          { x: 17.5, y: 11.0 },
          { x: 13.0, y: 4.0 },
          { x: 21.5, y: 13.2 },
        ],
        pinatas: [
          { x: 14.5, y: 18.2 },
          { x: 9.2, y: 3.8 },
        ],
        secrets: [
          { x: 3.0, y: 18.6 }, // Hidden inside the SW Emerald Waterfall Grotto!
        ],
        scenicProps: [
          { kind: 'tree', x: 4.8, y: 8.6 },
          { kind: 'tree', x: 4.2, y: 13.6 },
          { kind: 'tree', x: 7.2, y: 3.5 },
          { kind: 'tree', x: 19.8, y: 4.8 },
          { kind: 'tree', x: 24.4, y: 8.2 },
          { kind: 'tree', x: 24.2, y: 14.2 },
          { kind: 'lily', x: 13.0, y: 9.2 },
          { kind: 'lily', x: 15.8, y: 9.4 },
          { kind: 'lily', x: 13.2, y: 13.0 },
          { kind: 'lily', x: 15.6, y: 13.0 },
          { kind: 'lily', x: 7.8, y: 16.8 },
          { kind: 'mushroom', x: 8.2, y: 18.2 },
          { kind: 'mushroom', x: 17.8, y: 17.8 },
          { kind: 'crystal', x: 3.2, y: 16.6, color: '#22d3ee' },
        ],
        cupcakes: [
          { x: 12.8, y: 18.2 },
          { x: 22.8, y: 8.8 },
          { x: 7.6, y: 17.6 }, // Breadcrumb in the Waterfall Splash Pool!
        ],
      },
      {
        name: 'FLOOR 2: SKY GARDEN',
        horizonRatio: 0.52,
        floorA: '#86efac',
        floorB: '#4ade80',
        map: S1_F2.map,
        heightMap: S1_F2.heightMap,
        biomeMap: S1_F2.biomeMap,
        ziplines: [
          {
            id: 's1_f2_zip',
            label: '🎢 SKY GARDEN ZIP!',
            x1: 4.4, y1: 6.4,
            x2: 13.2, y2: 10.6,
            color: '#facc15',
          },
        ],
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO CANYON', x: 8.5, y: 2.0, targetLayer: 0, targetX: 16.6, targetY: 5.0, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 7.2, y: 12.2, vx: 8.5, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 9.0, y: 12.2 },
          { kind: 'freeze', x: 4.6, y: 11.2 },
        ],
        chests: [
          { x: 3.8, y: 11.2, reward: 'pet_upgrade', label: '🎁 SKY GARDEN CHEST!' },
        ],
        wildAnimals: [
          { species: 'panda', x: 13.2, y: 6.4 }, // Heavy Bodyguard Mecha Panda on East Sky Terrace!
        ],
        barrels: [
          { x: 11.2, y: 8.6 },
          { x: 6.5, y: 11.2 },
        ],
        pinatas: [
          { x: 11.2, y: 12.2 },
        ],
        secrets: [
          { x: 14.2, y: 5.6 },
        ],
        scenicProps: [
          { kind: 'tree', x: 3.2, y: 7.6 },
          { kind: 'tree', x: 14.5, y: 10.8 },
          { kind: 'lily', x: 8.8, y: 8.5 },
          { kind: 'mushroom', x: 13.5, y: 7.4 },
        ],
        cupcakes: [
          { x: 12.6, y: 4.8 },
        ],
      },
    ],
    // 25% Monsters = 6 Unique Characterful Monsters (4 in Canyon + 2 on Sky Garden!)
    enemies: [
      { layer: 0, kind: 'dino_bot', name: 'Cyber-Rex', x: 12.8, y: 11.0, hp: 70, color: '#22c55e', speed: 0.95, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Mecha-Wasp', x: 16.5, y: 11.0, hp: 65, color: '#facc15', speed: 1.0, shoots: true },
      { layer: 0, kind: 'octo_ufo', name: 'Ridge Octo-UFO', x: 12.5, y: 4.0, hp: 80, color: '#a855f7', speed: 0.9, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Emerald Knight', x: 22.2, y: 11.2, hp: 95, color: '#0ea5e9', speed: 0.85, shoots: true },
      // Floor 2 Sky Garden (2 Unique Monsters)
      { layer: 1, kind: 'octo_ufo', name: 'Sky Octo-UFO', x: 12.5, y: 8.6, hp: 75, color: '#38bdf8', speed: 0.95, shoots: true },
      { layer: 1, kind: 'wasp_bot', name: 'Garden Wasp', x: 5.8, y: 10.2, hp: 75, color: '#facc15', speed: 0.95, shoots: true },
    ],
  },

  // =========================================================================
  // STAGE 2: MAGMA TUNNELS & OASIS ZIPLINES + FLOATING OBSIDIAN SKY FORT
  // =========================================================================
  {
    id: 1,
    name: 'STAGE 2 · MAGMA TUNNELS',
    shortName: 'Magma Tunnels & Ziplines',
    skyTop: '#9a3412',
    skyBottom: '#fb923c',
    accent: '#f97316',
    mascotIntro: '🌋 MAGMA TUNNELS! Climb the Basalt Corridors to ride 🎢 ZIPLINES straight OVER the glowing Magma River — and follow the cool NW Tunnel to the Oasis Waterfall to adopt a RARE 🐉 MINI DRAGON!',
    clearEmoji: '🌋🎢🐉',
    clearTitle: 'MAGMA TUNNELS CONQUERED!',
    clearDesc: 'You & your heroic Pet Pack zipped right over the volcano magma gorge and found the Dragon Oasis! Final stop: Starlight Corridors!',
    startPos: { x: 3.8, y: 11.5, angle: 0.0 },
    giftBox: { layer: 0, x: 14.0, y: 9.0 }, // Center of North Volcano Stone Bridge!
    portal: { layer: 0, x: 25.0, y: 11.2 },
    reinforcements: [
      { layer: 0, kind: 'golem', name: 'Bonus Crab-Golem', x: 19.5, y: 9.0, hp: 95, color: '#ea580c', speed: 0.85, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Bonus Ember-Wasp', x: 20.5, y: 15.2, hp: 75, color: '#facc15', speed: 0.95, shoots: true },
      { layer: 0, kind: 'dino_bot', name: 'Bonus Magma-Rex', x: 7.5, y: 17.6, hp: 80, color: '#ef4444', speed: 0.95, shoots: true },
    ],
    layers: [
      {
        name: 'FLOOR 1: MAGMA TUNNELS',
        horizonRatio: 0.46,
        floorA: '#78716c',
        floorB: '#57534e',
        waterfallZone: { minX: 1.8, maxX: 6.0, minY: 1.8, maxY: 6.0, name: 'Crystal Dragon Oasis' },
        map: S2_F1.map,
        heightMap: S2_F1.heightMap,
        biomeMap: S2_F1.biomeMap,
        ziplines: [
          {
            id: 's2_zip1',
            label: '🎢 MAGMA-SKIP ZIP!',
            x1: 9.4, y1: 16.4,
            x2: 19.6, y2: 14.0,
            color: '#facc15',
          },
          {
            id: 's2_zip2',
            label: '🎢 OASIS EXPRESS ZIP!',
            x1: 19.5, y1: 7.5,
            x2: 9.2, y2: 7.5,
            color: '#22d3ee',
          },
        ],
        teleporters: [
          { kind: 'stairs_up', label: '🔼 SKY LIFT TO FLOOR 2', x: 16.5, y: 3.4, targetLayer: 1, targetX: 8.5, targetY: 3.5, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 10.2, y: 9.0, vx: 10.5, vy: 0 },
          { x: 17.8, y: 14.0, vx: -10.5, vy: 0 },
        ],
        powerups: [
          { kind: 'shield', x: 7.2, y: 14.0 },
          { kind: 'turbo', x: 19.8, y: 4.5 },
          // Secret NW Crystal Dragon Oasis Stash!
          { kind: 'pet_upgrade', x: 4.4, y: 4.6 },
          { kind: 'freeze', x: 3.0, y: 4.6 },
        ],
        chests: [
          { x: 6.8, y: 17.8, reward: 'pack_up', label: '🎁 EMBER CORRIDOR CHEST!' },
          { x: 22.5, y: 17.0, reward: 'pet_upgrade', label: '🎁 VOLCANO CHEST!' },
        ],
        wildAnimals: [
          { species: 'fox', x: 6.8, y: 13.8 },
          { species: 'panda', x: 22.0, y: 6.8 },
          { species: 'dragon', x: 4.2, y: 3.2 }, // RARE MINI DRAGON inside NW Crystal Oasis Waterfall!
        ],
        barrels: [
          { x: 11.2, y: 9.0 },
          { x: 16.8, y: 14.0 },
          { x: 21.0, y: 9.6 },
          { x: 21.2, y: 13.2 },
        ],
        pinatas: [
          { x: 8.2, y: 17.8 },
          { x: 13.2, y: 3.8 },
        ],
        secrets: [
          { x: 2.8, y: 2.8 }, // Hidden inside NW Crystal Oasis Grotto!
        ],
        scenicProps: [
          { kind: 'volcano_vent', x: 5.0, y: 14.5 },
          { kind: 'volcano_vent', x: 24.0, y: 7.8 },
          { kind: 'volcano_vent', x: 24.0, y: 14.6 },
          { kind: 'crystal', x: 7.5, y: 4.2, color: '#22d3ee' },
          { kind: 'crystal', x: 3.2, y: 3.8, color: '#38bdf8' },
          { kind: 'crystal', x: 19.2, y: 4.6, color: '#f97316' },
          { kind: 'lily', x: 7.6, y: 3.2 },
          { kind: 'tree', x: 8.6, y: 5.0 },
          { kind: 'turbine', x: 21.8, y: 11.2 },
        ],
        cupcakes: [
          { x: 14.0, y: 14.0 },
          { x: 23.0, y: 16.2 },
          { x: 7.4, y: 3.8 }, // Breadcrumb in the Cool Oasis Pool!
        ],
      },
      {
        name: 'FLOOR 2: OBSIDIAN FORT',
        horizonRatio: 0.52,
        floorA: '#a8a29e',
        floorB: '#78716c',
        map: S2_F2.map,
        heightMap: S2_F2.heightMap,
        biomeMap: S2_F2.biomeMap,
        ziplines: [
          {
            id: 's2_f2_zip',
            label: '🎢 OBSIDIAN SKY-ZIP!',
            x1: 4.4, y1: 11.2,
            x2: 13.2, y2: 6.4,
            color: '#f97316',
          },
        ],
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO TUNNELS', x: 8.5, y: 2.0, targetLayer: 0, targetX: 16.5, targetY: 5.0, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 10.6, y: 12.2, vx: -8.5, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 9.0, y: 12.2 },
          { kind: 'freeze', x: 13.2, y: 11.0 },
        ],
        chests: [
          { x: 13.2, y: 11.4, reward: 'pack_up', label: '🎁 SKY FORT CHEST!' },
        ],
        wildAnimals: [
          { species: 'owl', x: 4.5, y: 7.2 },
        ],
        barrels: [
          { x: 11.2, y: 7.2 },
          { x: 6.8, y: 10.5 },
        ],
        pinatas: [
          { x: 6.2, y: 12.2 },
        ],
        secrets: [
          { x: 3.4, y: 8.8 },
        ],
        scenicProps: [
          { kind: 'volcano_vent', x: 14.2, y: 9.6 },
          { kind: 'crystal', x: 4.2, y: 6.2, color: '#f97316' },
          { kind: 'turbine', x: 13.2, y: 8.2 },
        ],
        cupcakes: [
          { x: 4.6, y: 9.0 },
        ],
      },
    ],
    // 25% Monsters = 7 Unique Volcano Monsters (5 on Floor 1 + 2 on Floor 2!)
    enemies: [
      { layer: 0, kind: 'golem', name: 'Lava Crab-Golem', x: 10.2, y: 14.0, hp: 90, color: '#ea580c', speed: 0.85, shoots: true },
      { layer: 0, kind: 'dino_bot', name: 'Magma-Rex', x: 16.5, y: 9.0, hp: 85, color: '#ef4444', speed: 0.98, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Forge Knight', x: 20.5, y: 14.8, hp: 95, color: '#f97316', speed: 0.85, shoots: true },
      { layer: 0, kind: 'wasp_bot', name: 'Ember Wasp', x: 21.0, y: 6.0, hp: 75, color: '#facc15', speed: 0.95, shoots: true },
      { layer: 0, kind: 'golem', name: 'Caldera Golem', x: 22.8, y: 11.2, hp: 95, color: '#dc2626', speed: 0.85, shoots: true },
      // Floor 2 Obsidian Fort (2 Unique Monsters)
      { layer: 1, kind: 'knight_bot', name: 'Obsidian Knight', x: 12.2, y: 9.2, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      { layer: 1, kind: 'octo_ufo', name: 'Volcano Saucer', x: 5.6, y: 8.8, hp: 85, color: '#38bdf8', speed: 0.9, shoots: true },
    ],
  },

  // =========================================================================
  // STAGE 3: STARLIGHT CORRIDORS & LASER ZIPLINES + FLOATING NEBULA DECK
  // =========================================================================
  {
    id: 2,
    name: 'STAGE 3 · STARLIGHT CORRIDORS',
    shortName: 'Starlight Corridors & Ziplines',
    skyTop: '#0f172a',
    skyBottom: '#4c1d95',
    accent: '#a855f7',
    mascotIntro: '👑 FINAL BOSS SHOWDOWN! Ride the glowing 🎢 LASER ZIPLINES over the Twin Starlight Lagoons, explore the Neon Corridors & SE Holo-Waterfall Dragon, then defeat OVERLORD MEGA-BOT!',
    clearEmoji: '🏆🎢🐾',
    clearTitle: 'STARLIGHT CORRIDORS VICTORY!',
    clearDesc: 'You & your heroic Pet Pack zipped across the starlight lagoons, defeated Overlord Mega-Bot, and conquered all 3 worlds!',
    startPos: { x: 3.4, y: 10.5, angle: 0.0 },
    giftBox: { layer: 0, x: 12.0, y: 10.5 }, // Right on the Glowing Neon Star-Bridge!
    portal: { layer: 0, x: 25.0, y: 10.5 },
    reinforcements: [
      { layer: 0, kind: 'astro_squid', name: 'Bonus Strider', x: 15.0, y: 7.8, hp: 85, color: '#a855f7', speed: 0.95, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Bonus Cosmic Knight', x: 15.0, y: 13.5, hp: 95, color: '#ec4899', speed: 0.85, shoots: true },
      { layer: 0, kind: 'octo_ufo', name: 'Bonus Star-UFO', x: 21.5, y: 7.2, hp: 80, color: '#22d3ee', speed: 0.9, shoots: true },
    ],
    bossSproutSpawns: [
      { x: 18.5, y: 8.2 },
      { x: 18.5, y: 12.8 },
    ],
    layers: [
      {
        name: 'FLOOR 1: STARLIGHT CORRIDORS',
        horizonRatio: 0.46,
        floorA: '#312e81',
        floorB: '#4338ca',
        waterfallZone: { minX: 21.2, maxX: 26.8, minY: 15.6, maxY: 20.2, name: 'Cosmic Holo-Waterfall Vault' },
        map: S3_F1.map,
        heightMap: S3_F1.heightMap,
        biomeMap: S3_F1.biomeMap,
        ziplines: [
          {
            id: 's3_zip1',
            label: '🎢 STARLIGHT ATTACK ZIP!',
            x1: 8.4, y1: 8.2,
            x2: 18.8, y2: 7.8,
            color: '#22d3ee',
          },
          {
            id: 's3_zip2',
            label: '🎢 BOSS ESCAPE ZIP!',
            x1: 19.6, y1: 13.6,
            x2: 8.8, y2: 13.6,
            color: '#ec4899',
          },
        ],
        teleporters: [
          { kind: 'stairs_up', label: '🔼 SKY LIFT TO FLOOR 2', x: 14.0, y: 3.0, targetLayer: 1, targetX: 8.5, targetY: 3.5, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 14.5, y: 10.5, vx: 8.0, vy: 0 },
          { x: 13.5, y: 18.2, vx: 7.5, vy: 0 },
        ],
        powerups: [
          { kind: 'shield', x: 8.4, y: 10.5 },
          { kind: 'turbo', x: 9.2, y: 3.8 },
          // Secret SE Holo-Waterfall Vault Stash!
          { kind: 'pack_up', x: 23.2, y: 17.2 },
          { kind: 'pet_upgrade', x: 24.8, y: 17.2 },
          { kind: 'freeze', x: 23.2, y: 18.6 },
        ],
        chests: [
          { x: 6.8, y: 17.6, reward: 'pack_up', label: '🎁 CRATER TUNNEL CHEST!' },
          { x: 20.8, y: 4.4, reward: 'pet_upgrade', label: '🎁 NEBULA CORRIDOR CHEST!' },
        ],
        wildAnimals: [
          { species: 'pet_llama', x: 6.0, y: 12.6 },
          { species: 'owl', x: 10.5, y: 3.6 },
          { species: 'dragon', x: 24.0, y: 17.8 }, // Cosmic Mini Dragon inside SE Holo-Waterfall Vault!
        ],
        barrels: [
          { x: 16.5, y: 9.2 },
          { x: 16.5, y: 11.8 },
          { x: 22.0, y: 8.5 },
          { x: 22.0, y: 12.5 },
        ],
        pinatas: [
          { x: 13.2, y: 18.2 },
          { x: 17.8, y: 4.0 },
        ],
        secrets: [
          { x: 25.2, y: 18.6 }, // Hidden inside SE Holo-Waterfall Vault!
        ],
        scenicProps: [
          { kind: 'crystal', x: 12.2, y: 7.4, color: '#22d3ee' },
          { kind: 'crystal', x: 12.2, y: 13.6, color: '#ec4899' },
          { kind: 'crystal', x: 22.6, y: 16.8, color: '#a855f7' },
          { kind: 'pylon', x: 6.2, y: 8.4, color: '#22d3ee' },
          { kind: 'pylon', x: 6.2, y: 12.6, color: '#f43f5e' },
          { kind: 'pylon', x: 23.6, y: 7.8, color: '#a855f7' },
          { kind: 'pylon', x: 23.6, y: 13.2, color: '#38bdf8' },
          { kind: 'lily', x: 13.2, y: 7.2 },
          { kind: 'lily', x: 11.2, y: 13.8 },
        ],
        cupcakes: [
          { x: 9.5, y: 17.8 },
          { x: 22.0, y: 5.2 },
          { x: 19.4, y: 17.4 }, // Breadcrumb in Cosmic Tidepool outside SE Waterfall!
        ],
      },
      {
        name: 'FLOOR 2: NEBULA DECK',
        horizonRatio: 0.52,
        floorA: '#1e1b4b',
        floorB: '#312e81',
        map: S3_F2.map,
        heightMap: S3_F2.heightMap,
        biomeMap: S3_F2.biomeMap,
        ziplines: [
          {
            id: 's3_f2_zip',
            label: '🎢 NEBULA HYPER-ZIP!',
            x1: 13.2, y1: 6.2,
            x2: 4.6, y2: 11.0,
            color: '#a855f7',
          },
        ],
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO CORRIDORS', x: 8.5, y: 2.0, targetLayer: 0, targetX: 14.0, targetY: 4.6, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 7.2, y: 12.2, vx: 8.5, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 9.0, y: 12.2 },
          { kind: 'freeze', x: 4.8, y: 11.4 },
        ],
        chests: [
          { x: 13.2, y: 11.2, reward: 'pet_upgrade', label: '🎁 STAR CHEST!' },
        ],
        wildAnimals: [
          { species: 'panda', x: 4.4, y: 7.8 },
          { species: 'pet_llama', x: 12.8, y: 8.6 },
        ],
        barrels: [
          { x: 11.2, y: 7.2 },
          { x: 6.8, y: 10.2 },
        ],
        pinatas: [
          { x: 11.0, y: 12.2 },
        ],
        secrets: [
          { x: 14.2, y: 5.2 },
        ],
        scenicProps: [
          { kind: 'crystal', x: 4.5, y: 9.0, color: '#22d3ee' },
          { kind: 'pylon', x: 13.2, y: 4.8, color: '#38bdf8' },
          { kind: 'pylon', x: 4.2, y: 11.8, color: '#f43f5e' },
        ],
        cupcakes: [
          { x: 12.4, y: 4.8 },
        ],
      },
    ],
    // 25% Monsters = 6 Unique Cosmic Monsters + Boss (4 on Floor 1 incl. Boss + 2 on Floor 2!)
    enemies: [
      { layer: 0, kind: 'astro_squid', name: 'Star-Strider A', x: 15.8, y: 8.4, hp: 90, color: '#22d3ee', speed: 0.95, shoots: true },
      { layer: 0, kind: 'astro_squid', name: 'Star-Strider B', x: 15.8, y: 12.8, hp: 90, color: '#f43f5e', speed: 0.95, shoots: true },
      { layer: 0, kind: 'knight_bot', name: 'Cosmic Knight', x: 22.8, y: 8.0, hp: 95, color: '#ec4899', speed: 0.85, shoots: true },
      { layer: 0, kind: 'boss', name: 'OVERLORD MEGA-BOT', x: 20.4, y: 10.5, hp: 820, color: '#334155', speed: 1.05, shoots: true, isBoss: true },
      // Floor 2 Nebula Deck (2 Unique Monsters)
      { layer: 1, kind: 'octo_ufo', name: 'Nebula Saucer', x: 12.0, y: 8.2, hp: 85, color: '#a855f7', speed: 0.95, shoots: true },
      { layer: 1, kind: 'dino_bot', name: 'Galactic Cyber-Rex', x: 5.8, y: 9.8, hp: 95, color: '#38bdf8', speed: 0.95, shoots: true },
    ],
  },
];

window.GAME_DATA = { WEAPONS, PET_SPECIES, STAGES };

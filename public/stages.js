// 3 GUIDED OPEN-WORLD EXPLORATION & ACTION CARTOON ARENAS (Floor 1 Arena 22x18 + Floor 2 Sky Deck 16x14)
// v10: Gently dialed-back combat (25% monsters = 6-7 bots/stage), slow dodgeable enemy projectiles (except Boss!),
// Big 3D Arrow Guide + Map Trail, Mystery Surprise Chests, Secret Walk-Through Waterfalls,
// and 6 Befriendable Animal Companions (Start 1 Pet -> Expand Pack up to 5 + Upgrade Pets Lv.1 -> Lv.5!)
// Wall legend:
// 0 = Open Arena Floor
// 1 = Cyber Arena Wall, 2 = Turbo Tech Pillar, 3 = Volcano Basalt Wall, 4 = Forge Reactor Pillar
// 5 = Galactic Hull Wall, 6 = Mecha Dome Wall
// 13 = Floor-2 Cyber Forcefield Rail, 14 = Floor-2 Volcano Iron Rail, 15 = Floor-2 Star-Ring Neon Rail
// 16 = Walk-Through Animated Shimmering Waterfall Curtain (Hides Secret Treasure & Rare Pets!)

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

// 6 Befriendable Cartoon Animal Companions that Follow & Fight Alongside You!
const PET_SPECIES = {
  pup: {
    id: 'pup',
    name: 'Cyber Pup',
    emoji: '🐶',
    color: '#38bdf8',
    accent: '#facc15',
    damage: 18,
    cooldown: 1.15,
    speed: 5.4,
    range: 11.5,
    projSpeed: 10.5,
    projColor: '#38bdf8',
    knockback: 0.3,
    desc: 'Loyal cyber-pup firing rapid laser barks!',
  },
  fox: {
    id: 'fox',
    name: 'Turbo Fox',
    emoji: '🦊',
    color: '#f97316',
    accent: '#fef08a',
    damage: 22,
    cooldown: 1.05,
    speed: 5.8,
    range: 11.5,
    projSpeed: 11.5,
    projColor: '#f97316',
    knockback: 0.35,
    desc: 'Zippy flame-fox shooting bright fire sparks!',
  },
  owl: {
    id: 'owl',
    name: 'Robo Owl',
    emoji: '🦉',
    color: '#a855f7',
    accent: '#fde047',
    damage: 20,
    cooldown: 1.1,
    speed: 5.2,
    range: 14.5,
    projSpeed: 11.0,
    projColor: '#facc15',
    knockback: 0.25,
    desc: 'Hovering owl launching long-range star feathers!',
  },
  panda: {
    id: 'panda',
    name: 'Mecha Panda',
    emoji: '🐼',
    color: '#f8fafc',
    accent: '#22c55e',
    damage: 32,
    cooldown: 1.45,
    speed: 4.8,
    range: 11.0,
    projSpeed: 9.5,
    projColor: '#4ade80',
    knockback: 0.75,
    desc: 'Sturdy panda firing heavy bamboo blasts!',
  },
  dragon: {
    id: 'dragon',
    name: 'Mini Dragon',
    emoji: '🐉',
    color: '#ef4444',
    accent: '#facc15',
    damage: 24,
    cooldown: 1.25,
    speed: 5.5,
    range: 12.5,
    projSpeed: 10.0,
    projColor: '#f97316',
    twin: true,
    knockback: 0.45,
    desc: 'Rare dragon breathing blazing twin fireballs!',
  },
  pet_llama: {
    id: 'pet_llama',
    name: 'Star Llama',
    emoji: '🦙',
    color: '#ec4899',
    accent: '#38bdf8',
    damage: 24,
    cooldown: 1.2,
    speed: 5.0,
    range: 12.5,
    projSpeed: 10.0,
    projColor: '#ec4899',
    bounces: 2,
    knockback: 0.4,
    desc: 'Goofy cosmic llama spitting bouncing rainbow globs!',
  },
};

const STAGES = [
  // =========================================================================
  // STAGE 1: NEON CYBER ARENA + FLOOR-2 SKY DECK + SW SECRET WATERFALL COVE
  // =========================================================================
  {
    id: 0,
    name: 'STAGE 1 · CYBER ARENA',
    shortName: 'Neon Cyber Arena',
    skyTop: '#0284c7',
    skyBottom: '#7dd3fc',
    accent: '#38bdf8',
    mascotIntro: '🐾 ADVENTURE TIME! Walk up to the friendly Cyber Pup ahead to adopt your first Pet! Follow the BIG ARROW to clear 6 Bots, or explore chests & the shimmering Blue Waterfall!',
    clearEmoji: '🐾⚡🏆',
    clearTitle: 'CYBER ARENA EXPLORED & CLEARED!',
    clearDesc: 'You and your Pet Pack cleared every bot and uncovered arena surprises! Your Pets are coming with you to Volcano Fortress!',
    startPos: { x: 3.0, y: 8.5, angle: 0.0 },
    giftBox: { layer: 0, x: 12.5, y: 13.0 },
    portal: { layer: 0, x: 19.4, y: 8.5 },
    // Optional bonus patrol ONLY when player checks "Extra Challenge Mode"
    reinforcements: [
      { layer: 0, kind: 'trooper', name: 'Bonus Trooper', x: 13.5, y: 5.5, hp: 65, color: '#38bdf8', speed: 0.95, shoots: true },
      { layer: 0, kind: 'zapper', name: 'Bonus Zapper', x: 16.5, y: 10.5, hp: 75, color: '#facc15', speed: 0.9, shoots: true },
      { layer: 0, kind: 'cannonbot', name: 'Bonus Cannon-Bot', x: 14.5, y: 13.5, hp: 90, color: '#ef4444', speed: 0.85, shoots: true },
    ],
    layers: [
      {
        name: 'FLOOR 1: ARENA',
        horizonRatio: 0.48,
        floorA: '#cbd5e1',
        floorB: '#e2e8f0',
        waterfallZone: { minX: 1.0, maxX: 3.9, minY: 14.0, maxY: 16.9, name: 'Cyber Waterfall Grotto' },
        map: [
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 2, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 1],
          [1, 1, 1, 1, 1, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 1],
          [1, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
          [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        ],
        teleporters: [
          { kind: 'stairs_up', label: '🔼 LIFT TO FLOOR 2', x: 13.0, y: 2.0, targetLayer: 1, targetX: 7.8, targetY: 3.6, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 10.2, y: 8.5, vx: 5.5, vy: -10.5 },
          { x: 15.2, y: 6.2, vx: 0, vy: 11.0 },
        ],
        powerups: [
          { kind: 'shield', x: 6.0, y: 5.5 },
          { kind: 'pet_upgrade', x: 14.5, y: 14.5 },
          // Secret Waterfall Cove Treasure Stash!
          { kind: 'pack_up', x: 2.8, y: 14.6 },
          { kind: 'pet_upgrade', x: 1.8, y: 14.6 },
          { kind: 'freeze', x: 2.8, y: 15.8 },
        ],
        chests: [
          { x: 2.0, y: 2.2, reward: 'pack_up', label: '🎁 MYSTERY CHEST!' },
          { x: 19.0, y: 15.2, reward: 'pet_upgrade', label: '🎁 MYSTERY CHEST!' },
        ],
        wildAnimals: [
          { species: 'pup', x: 5.6, y: 7.4 },       // Right ahead of start — easy first pet!
          { species: 'fox', x: 6.8, y: 3.0 },       // Exploring north side
          { species: 'owl', x: 17.5, y: 14.5 },     // Exploring south-east corner
        ],
        barrels: [
          { x: 9.8, y: 8.4 },
          { x: 13.8, y: 6.8 },
          { x: 15.8, y: 11.2 },
          { x: 7.2, y: 11.8 },
        ],
        pinatas: [
          { x: 13.2, y: 11.2 },
          { x: 6.5, y: 2.2 },
        ],
        secrets: [
          { x: 2.0, y: 15.7 }, // Hidden inside the SW Waterfall Cove!
        ],
        scenicProps: [
          { kind: 'pylon', x: 6.5, y: 1.6, color: '#38bdf8' },
          { kind: 'turbine', x: 14.5, y: 13.2 },
          { kind: 'pylon', x: 19.2, y: 5.2, color: '#f97316' },
          { kind: 'pylon', x: 19.2, y: 11.8, color: '#22d3ee' },
          { kind: 'pylon', x: 6.5, y: 15.5, color: '#38bdf8' },
        ],
        cupcakes: [
          { x: 8.5, y: 11.5 },
          { x: 18.8, y: 2.5 },
          { x: 5.4, y: 14.8 }, // Breadcrumb right outside the Shimmering Waterfall!
        ],
      },
      {
        name: 'FLOOR 2: SKY DECK',
        horizonRatio: 0.56,
        floorA: '#dbeafe',
        floorB: '#bfdbfe',
        map: [
          [13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
          [13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13],
        ],
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO FLOOR 1', x: 7.8, y: 1.9, targetLayer: 0, targetX: 13.0, targetY: 3.8, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 5.5, y: 7.0, vx: 10.5, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 8.0, y: 7.0 },
          { kind: 'freeze', x: 3.2, y: 7.0 },
        ],
        chests: [
          { x: 2.8, y: 11.4, reward: 'pet_upgrade', label: '🎁 SKY CHEST!' },
        ],
        wildAnimals: [
          { species: 'panda', x: 12.2, y: 10.8 },   // Cool Mecha Panda hanging out on the Sky Deck!
        ],
        barrels: [
          { x: 9.8, y: 6.2 },
          { x: 9.8, y: 8.6 },
        ],
        pinatas: [
          { x: 8.0, y: 11.2 },
        ],
        secrets: [
          { x: 13.8, y: 2.0 },
        ],
        scenicProps: [
          { kind: 'pylon', x: 13.2, y: 2.6, color: '#38bdf8' },
          { kind: 'pylon', x: 2.6, y: 10.2, color: '#f97316' },
        ],
        cupcakes: [
          { x: 12.5, y: 3.0 },
        ],
      },
    ],
    // 25% Monsters = 6 Friendly-Paced Bots Total (4 on Floor 1 + 2 on Floor 2!)
    // Most shoot slow dodgeable energy orbs so kids can dodge, bounce shots back & let Pets help!
    enemies: [
      { layer: 0, kind: 'trooper', name: 'Cyber Trooper', x: 10.4, y: 7.4, hp: 65, color: '#38bdf8', speed: 0.95, shoots: true },
      { layer: 0, kind: 'trooper', name: 'Blaze Trooper', x: 10.8, y: 10.2, hp: 65, color: '#f97316', speed: 0.95, shoots: true },
      { layer: 0, kind: 'zapper', name: 'Volt Zapper', x: 15.2, y: 6.2, hp: 80, color: '#facc15', speed: 0.9, shoots: true },
      { layer: 0, kind: 'cannonbot', name: 'Arena Cannon-Bot', x: 16.8, y: 10.8, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      // Floor 2 Sky Deck (2 Bots)
      { layer: 1, kind: 'trooper', name: 'Sky Trooper', x: 10.8, y: 6.8, hp: 70, color: '#ef4444', speed: 0.95, shoots: true },
      { layer: 1, kind: 'zapper', name: 'Sky Zapper', x: 6.2, y: 9.8, hp: 85, color: '#facc15', speed: 0.9, shoots: true },
    ],
  },

  // =========================================================================
  // STAGE 2: VOLCANO FORTRESS + FLOOR-2 SKY FORT + NW WATERFALL DRAGON COVE
  // =========================================================================
  {
    id: 1,
    name: 'STAGE 2 · VOLCANO FORT',
    shortName: 'Volcano Fortress',
    skyTop: '#9a3412',
    skyBottom: '#fb923c',
    accent: '#f97316',
    mascotIntro: '🌋 VOLCANO FORTRESS! Follow the BIG ARROW to clear 7 Bots — and rumor says a rare 🐉 MINI DRAGON is hiding behind the cool Blue Waterfall in the North-West corner!',
    clearEmoji: '🌋🐉💥',
    clearTitle: 'VOLCANO FORTRESS CONQUERED!',
    clearDesc: 'You & your Pet Pack mastered the Volcano Fortress! Next stop: Galactic Mecha Dome for the Boss Showdown!',
    startPos: { x: 2.8, y: 8.5, angle: 0.0 },
    giftBox: { layer: 0, x: 12.8, y: 11.2 },
    portal: { layer: 0, x: 19.4, y: 8.5 },
    reinforcements: [
      { layer: 0, kind: 'cannonbot', name: 'Bonus Cannon-Bot', x: 14.5, y: 5.5, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      { layer: 0, kind: 'zapper', name: 'Bonus Zapper', x: 16.5, y: 11.5, hp: 80, color: '#facc15', speed: 0.9, shoots: true },
      { layer: 0, kind: 'trooper', name: 'Bonus Trooper', x: 11.5, y: 14.5, hp: 70, color: '#f97316', speed: 0.95, shoots: true },
    ],
    layers: [
      {
        name: 'FLOOR 1: FORTRESS',
        horizonRatio: 0.48,
        floorA: '#78716c',
        floorB: '#a8a29e',
        waterfallZone: { minX: 1.0, maxX: 3.9, minY: 1.0, maxY: 3.9, name: 'Dragon Spring Grotto' },
        map: [
          [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
          [3, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 16, 0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 3],
          [3, 3, 3, 3, 3, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 3],
          [3, 0, 0, 4, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3],
          [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3],
        ],
        teleporters: [
          { kind: 'stairs_up', label: '🔼 LIFT TO FLOOR 2', x: 12.5, y: 2.0, targetLayer: 1, targetX: 7.8, targetY: 3.6, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 9.8, y: 8.5, vx: 0, vy: -11.5 },
          { x: 15.2, y: 8.5, vx: 11.0, vy: 0 },
        ],
        powerups: [
          { kind: 'shield', x: 9.5, y: 11.2 },
          { kind: 'turbo', x: 14.5, y: 2.4 },
          // Secret NW Waterfall Cove Treasure Stash!
          { kind: 'pet_upgrade', x: 2.8, y: 3.1 },
          { kind: 'freeze', x: 1.9, y: 3.1 },
        ],
        chests: [
          { x: 2.0, y: 15.5, reward: 'pack_up', label: '🎁 MYSTERY CHEST!' },
          { x: 19.2, y: 15.2, reward: 'pet_upgrade', label: '🎁 MYSTERY CHEST!' },
        ],
        wildAnimals: [
          { species: 'fox', x: 5.4, y: 11.4 },
          { species: 'panda', x: 18.2, y: 3.0 },
          { species: 'dragon', x: 2.6, y: 2.0 },     // RARE MINI DRAGON hidden behind the Waterfall!!
        ],
        barrels: [
          { x: 8.8, y: 7.2 },
          { x: 13.6, y: 6.4 },
          { x: 14.5, y: 11.2 },
          { x: 17.5, y: 8.5 },
        ],
        pinatas: [
          { x: 13.0, y: 14.2 },
          { x: 13.2, y: 4.8 },
        ],
        secrets: [
          { x: 1.8, y: 1.9 }, // Hidden inside the NW Waterfall Cove!
        ],
        scenicProps: [
          { kind: 'volcano_vent', x: 9.0, y: 5.5 },
          { kind: 'turbine', x: 11.8, y: 5.2 },
          { kind: 'volcano_vent', x: 18.8, y: 5.0 },
          { kind: 'turbine', x: 16.5, y: 11.0 },
          { kind: 'volcano_vent', x: 18.8, y: 12.2 },
          { kind: 'turbine', x: 4.5, y: 14.5 },
        ],
        cupcakes: [
          { x: 14.5, y: 8.5 },
          { x: 3.5, y: 14.8 },
          { x: 5.3, y: 2.5 }, // Breadcrumb right outside the Volcano Waterfall!
        ],
      },
      {
        name: 'FLOOR 2: SKY FORT',
        horizonRatio: 0.56,
        floorA: '#d6d3d1',
        floorB: '#e7e5e4',
        map: [
          [14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 4, 0, 0, 0, 0, 4, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 4, 0, 0, 0, 0, 4, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14],
          [14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14],
        ],
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO FLOOR 1', x: 7.8, y: 1.9, targetLayer: 0, targetX: 12.5, targetY: 3.8, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 11.5, y: 7.0, vx: -11.0, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 8.0, y: 7.0 },
          { kind: 'freeze', x: 8.0, y: 11.0 },
        ],
        chests: [
          { x: 12.6, y: 2.8, reward: 'pack_up', label: '🎁 SKY CHEST!' },
        ],
        wildAnimals: [
          { species: 'owl', x: 12.2, y: 10.5 },
        ],
        barrels: [
          { x: 10.5, y: 5.8 },
          { x: 8.2, y: 8.6 },
        ],
        pinatas: [
          { x: 4.8, y: 11.0 },
        ],
        secrets: [
          { x: 2.0, y: 11.8 },
        ],
        scenicProps: [
          { kind: 'turbine', x: 13.0, y: 4.2 },
          { kind: 'turbine', x: 2.8, y: 10.2 },
        ],
        cupcakes: [
          { x: 3.5, y: 9.5 },
        ],
      },
    ],
    // 25% Monsters = 7 Bots Total (5 on Floor 1 + 2 on Floor 2!)
    enemies: [
      { layer: 0, kind: 'trooper', name: 'Magma Trooper', x: 9.8, y: 10.2, hp: 70, color: '#f97316', speed: 0.95, shoots: true },
      { layer: 0, kind: 'shark', name: 'Iron Shark', x: 10.5, y: 6.5, hp: 85, color: '#0284c7', speed: 1.05, shoots: true },
      { layer: 0, kind: 'cannonbot', name: 'Forge Cannon-Bot', x: 14.2, y: 12.2, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      { layer: 0, kind: 'zapper', name: 'Lava Zapper', x: 16.2, y: 5.8, hp: 80, color: '#facc15', speed: 0.9, shoots: true },
      { layer: 0, kind: 'cannonbot', name: 'Turbo Blaster-Bot', x: 17.8, y: 7.4, hp: 95, color: '#f97316', speed: 0.85, shoots: true },
      // Floor 2 Sky Fort (2 Bots)
      { layer: 1, kind: 'cannonbot', name: 'Sky Cannon-Bot', x: 11.5, y: 6.2, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      { layer: 1, kind: 'zapper', name: 'Fortress Zapper', x: 6.2, y: 10.2, hp: 85, color: '#38bdf8', speed: 0.9, shoots: true },
    ],
  },

  // =========================================================================
  // STAGE 3: GALACTIC MECHA DOME + FLOOR-2 STAR DECK + SE HOLO-WATERFALL VAULT
  // =========================================================================
  {
    id: 2,
    name: 'STAGE 3 · MECHA DOME',
    shortName: 'Galactic Mecha Dome',
    skyTop: '#0f172a',
    skyBottom: '#4c1d95',
    accent: '#a855f7',
    mascotIntro: '👑 FINAL BOSS ADVENTURE! Explore for Mystery Chests, 🦙 Star Llamas & the SE Holo-Waterfall Dragon to power up your Pet Pack — then take down OVERLORD MEGA-BOT!',
    clearEmoji: '🏆🐾⚡',
    clearTitle: 'GALACTIC MECHA DOME VICTORY!',
    clearDesc: 'You & your upgraded Pet Pack defeated Overlord Mega-Bot and conquered all 3 worlds!',
    startPos: { x: 2.8, y: 8.5, angle: 0.0 },
    giftBox: { layer: 0, x: 12.5, y: 8.5 },
    portal: { layer: 0, x: 19.6, y: 8.5 },
    reinforcements: [
      { layer: 0, kind: 'spacemech', name: 'Bonus Mech', x: 10.5, y: 4.5, hp: 85, color: '#a855f7', speed: 0.95, shoots: true },
      { layer: 0, kind: 'cannonbot', name: 'Bonus Cannon-Bot', x: 10.5, y: 12.5, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      { layer: 0, kind: 'zapper', name: 'Bonus Zapper', x: 16.5, y: 5.5, hp: 80, color: '#facc15', speed: 0.9, shoots: true },
    ],
    bossSproutSpawns: [
      { x: 13.5, y: 5.8 },
      { x: 13.5, y: 11.2 },
    ],
    layers: [
      {
        name: 'FLOOR 1: MECHA DOME',
        horizonRatio: 0.48,
        floorA: '#312e81',
        floorB: '#4338ca',
        waterfallZone: { minX: 18.0, maxX: 21.0, minY: 14.0, maxY: 16.9, name: 'Galactic Holo-Waterfall Vault' },
        map: [
          [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
          [6, 0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 6, 6, 6, 6, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16, 0, 0, 0, 6],
          [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0, 6],
          [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
        ],
        teleporters: [
          { kind: 'stairs_up', label: '🔼 LIFT TO FLOOR 2', x: 12.5, y: 2.0, targetLayer: 1, targetX: 7.8, targetY: 3.6, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 11.2, y: 8.5, vx: 0, vy: -11.5 },
          { x: 14.8, y: 6.2, vx: 0, vy: 11.5 },
        ],
        powerups: [
          { kind: 'shield', x: 9.2, y: 8.5 },
          { kind: 'turbo', x: 5.5, y: 4.5 },
          // Secret SE Holo-Waterfall Vault Stash!
          { kind: 'pack_up', x: 18.8, y: 14.7 },
          { kind: 'pet_upgrade', x: 19.8, y: 14.7 },
          { kind: 'freeze', x: 18.8, y: 15.8 },
        ],
        chests: [
          { x: 2.0, y: 2.0, reward: 'pack_up', label: '🎁 MYSTERY CHEST!' },
          { x: 2.0, y: 15.2, reward: 'pet_upgrade', label: '🎁 MYSTERY CHEST!' },
        ],
        wildAnimals: [
          { species: 'pet_llama', x: 5.8, y: 12.8 },
          { species: 'owl', x: 6.2, y: 2.6 },
          { species: 'dragon', x: 19.4, y: 15.2 },   // Cosmic Mini Dragon inside the SE Waterfall Vault!
        ],
        barrels: [
          { x: 13.2, y: 6.8 },
          { x: 15.2, y: 6.8 },
          { x: 15.2, y: 10.4 },
          { x: 13.2, y: 10.4 },
        ],
        pinatas: [
          { x: 11.0, y: 4.5 },
          { x: 11.0, y: 12.5 },
        ],
        secrets: [
          { x: 19.8, y: 16.0 }, // Hidden inside the SE Holo-Waterfall Vault!
        ],
        scenicProps: [
          { kind: 'pylon', x: 7.2, y: 5.5, color: '#22d3ee' },
          { kind: 'pylon', x: 7.2, y: 11.5, color: '#f43f5e' },
          { kind: 'pylon', x: 18.2, y: 4.5, color: '#a855f7' },
          { kind: 'pylon', x: 18.2, y: 11.8, color: '#38bdf8' },
        ],
        cupcakes: [
          { x: 5.5, y: 14.5 },
          { x: 16.5, y: 3.0 },
          { x: 16.0, y: 14.8 }, // Breadcrumb right outside the SE Holo-Waterfall!
        ],
      },
      {
        name: 'FLOOR 2: STAR DECK',
        horizonRatio: 0.56,
        floorA: '#1e1b4b',
        floorB: '#312e81',
        map: [
          [15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 15],
          [15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15],
        ],
        teleporters: [
          { kind: 'stairs_down', label: '🔽 LIFT TO FLOOR 1', x: 7.8, y: 1.9, targetLayer: 0, targetX: 12.5, targetY: 3.8, targetAngle: Math.PI / 2 },
        ],
        jumpPads: [
          { x: 5.5, y: 7.0, vx: 11.0, vy: 0 },
        ],
        powerups: [
          { kind: 'turbo', x: 8.0, y: 7.0 },
          { kind: 'freeze', x: 3.2, y: 7.0 },
        ],
        chests: [
          { x: 13.2, y: 11.2, reward: 'pet_upgrade', label: '🎁 STAR CHEST!' },
        ],
        wildAnimals: [
          { species: 'panda', x: 3.8, y: 10.6 },
          { species: 'pet_llama', x: 12.5, y: 5.8 },
        ],
        barrels: [
          { x: 10.5, y: 6.2 },
          { x: 8.6, y: 8.2 },
        ],
        pinatas: [
          { x: 8.0, y: 11.2 },
        ],
        secrets: [
          { x: 14.0, y: 1.8 },
        ],
        scenicProps: [
          { kind: 'pylon', x: 12.8, y: 3.0, color: '#38bdf8' },
          { kind: 'pylon', x: 2.6, y: 11.2, color: '#f43f5e' },
        ],
        cupcakes: [
          { x: 12.5, y: 3.5 },
        ],
      },
    ],
    // 25% Monsters = 6 Bots Total (4 on Floor 1 incl. Boss + 2 on Floor 2!)
    // Boss keeps fast exciting projectiles; regular bots shoot slow dodgeable orbs!
    enemies: [
      { layer: 0, kind: 'spacemech', name: 'Plasma Mech A', x: 11.8, y: 6.2, hp: 90, color: '#22d3ee', speed: 0.95, shoots: true },
      { layer: 0, kind: 'spacemech', name: 'Plasma Mech B', x: 11.8, y: 11.0, hp: 90, color: '#f43f5e', speed: 0.95, shoots: true },
      { layer: 0, kind: 'cannonbot', name: 'Dome Cannon-Bot', x: 17.8, y: 5.8, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
      { layer: 0, kind: 'boss', name: 'OVERLORD MEGA-BOT', x: 16.5, y: 8.5, hp: 820, color: '#334155', speed: 1.05, shoots: true, isBoss: true },
      // Floor 2 Star Deck (2 Bots)
      { layer: 1, kind: 'spacemech', name: 'Star-Deck Mech', x: 10.5, y: 7.0, hp: 90, color: '#a855f7', speed: 0.95, shoots: true },
      { layer: 1, kind: 'cannonbot', name: 'Orbital Cannon-Bot', x: 7.2, y: 10.4, hp: 95, color: '#ef4444', speed: 0.85, shoots: true },
    ],
  },
];

window.GAME_DATA = { WEAPONS, PET_SPECIES, STAGES };

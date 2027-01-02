// TOON BOOM! 3D v12 — Multi-Chamber Corridor Worlds, 3D Ziplines, Simple 3D / 1P Toggle & Heroic Pet Pack!
// Winding corridors, rolling up/down terrain, ponds, bridges, magma rivers, secret waterfalls, 9 interactive 3D ziplines,
// default Simple 3D third-person Jetpack Hero + instant First-Person [V] toggle, guarding pets & 6 unique monsters!
(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const miniCanvas = document.getElementById('minimap-canvas');
  const miniCtx = miniCanvas.getContext('2d');

  // Dynamic full-bleed viewport + Ultra-Wide 100° Serious Sam FOV + Crisp 2.5D Terrain Scale!
  let W = 1066;
  const H = 600;
  const FOV = (100 * Math.PI) / 180;
  const WALL_SCALE = H * 0.47;
  const NUM_RAYS = 320;
  let STRIP_W = W / NUM_RAYS;

  function resizeViewport() {
    const aspect = Math.max(1.25, Math.min(2.2, window.innerWidth / Math.max(1, window.innerHeight)));
    W = Math.round(H * aspect);
    canvas.width = W;
    canvas.height = H;
    STRIP_W = W / NUM_RAYS;
  }
  resizeViewport();
  window.addEventListener('resize', resizeViewport);

  const audio = new window.CartoonAudio();
  const textures = window.CartoonArt.buildWallTextures();
  const { WEAPONS, PET_SPECIES, STAGES } = window.GAME_DATA;

  // DOM Elements
  const hud = document.getElementById('hud');
  const titleScreen = document.getElementById('title-screen');
  const stageClearScreen = document.getElementById('stage-clear-screen');
  const victoryScreen = document.getElementById('victory-screen');
  const pauseScreen = document.getElementById('pause-screen');
  const napScreen = document.getElementById('nap-screen');

  const stageBadge = document.getElementById('stage-badge');
  const layerBadge = document.getElementById('layer-badge');
  const objectiveText = document.getElementById('objective-text');
  const compassRow = document.getElementById('compass-row');
  const guideArrowWrap = document.getElementById('guide-arrow-wrap');
  const guideArrowSvg = document.getElementById('guide-arrow-svg');
  const guideArrowText = document.getElementById('guide-arrow-text');
  const petPackTitle = document.getElementById('pet-pack-title');
  const petSlotsEl = document.getElementById('pet-slots');
  const petPromptEl = document.getElementById('pet-prompt');
  const mascotBubble = document.getElementById('mascot-bubble');
  const mascotText = document.getElementById('mascot-text');
  const bossBarWrap = document.getElementById('boss-bar-wrap');
  const bossNameEl = document.getElementById('boss-name');
  const bossBarFill = document.getElementById('boss-bar-fill');
  const heartsRow = document.getElementById('hearts-row');
  const shieldBadge = document.getElementById('shield-badge');
  const shieldVal = document.getElementById('shield-val');
  const turboBadge = document.getElementById('turbo-badge');
  const turboVal = document.getElementById('turbo-val');
  const freezeBadge = document.getElementById('freeze-badge');
  const freezeVal = document.getElementById('freeze-val');
  const scoreVal = document.getElementById('score-val');
  const cheeredVal = document.getElementById('cheered-val');
  const chestsVal = document.getElementById('chests-val');
  const secretsVal = document.getElementById('secrets-val');
  const skillshotFeed = document.getElementById('skillshot-feed');
  const chkShake = document.getElementById('chk-shake');
  const chkSwarm = document.getElementById('chk-swarm-mode');
  const activeWeaponPill = document.getElementById('active-weapon-pill');
  const weaponsBar = document.getElementById('weapons-bar');
  const minimapFrame = document.getElementById('minimap-frame');
  const minimapLabel = document.getElementById('minimap-label');
  const btnCam = document.getElementById('btn-cam');
  const btnPauseCam = document.getElementById('btn-pause-cam');
  const crosshair = document.getElementById('crosshair');
  const pipDash = document.getElementById('pip-dash');
  const pipKick = document.getElementById('pip-kick');
  const comboBanner = document.getElementById('combo-banner');
  const unlockToast = document.getElementById('unlock-toast');

  // Game State
  let mode = 'title';
  let cameraMode = '3d'; // Default: Simple 3D Mode (Third-Person Chase Hero)! Toggleable anytime to '1p' First-Person!
  let camState = { x: 3.0, y: 8.5, dist: 1.85, eyeH: 1.12 };
  let selectedStartStage = 0;
  let stageIndex = 0;
  let stage = null;
  let layerIndex = 0;
  let layersState = [];

  let player = {
    x: 3.0,
    y: 8.5,
    angle: 0,
    hp: 6,
    maxHp: 6,
    shield: 1,
    turboTimer: 0,
    walkBob: 0,
    isMoving: false,
    invuln: 0,
    bonkShake: 0,
    camShake: 0,
    warpFlash: 0,
    warpColor: '#38bdf8',
    warpLabel: '',
    warpSub: '',
    waterSplash: 0,
    inWaterfall: false,
    freezeFlash: 0,
    dashFlash: 0,
    dashCooldown: 0,
    teleportCooldown: 0,
    terrainZ: 0,
    waterStepTimer: 0,
    lavaBounceTimer: 0,
    jumpZ: 0,
    jumpVz: 0,
    launchVx: 0,
    launchVy: 0,
    strafeRoll: 0,
    zipline: null,
    ziplineCooldown: 0,
    ziplineTickTimer: 0,
  };

  let currentWeaponIdx = 0;
  let weaponCooldown = 0;
  let weaponRecoil = 0;
  let muzzleFlash = 0;
  let equipAnim = 0;
  let minigunHeat = 0;
  let kickCooldown = 0;
  let kickAnim = 0;
  let hitStopTimer = 0;
  let crosshairPopTimer = 0;
  let crosshairCritTimer = 0;
  let freezeTimer = 0;
  let waterfallDiscovered = false;
  let coachFlags = {};
  let screenShakeEnabled = chkShake ? chkShake.checked : true;

  // Pet Pack Companion State (Persists across Stages 1->2->3 & Sky Lifts!)
  let maxPets = 1;
  let pets = [];
  let pendingPetBonusLevel = 0;
  let nextPetId = 1;
  let stageStartMaxPets = 1;
  let stageStartPets = [];
  let stageStartPendingPetLevel = 0;
  let nearbyWildAnimal = null;

  // Guided Walkthrough Arrow State
  let guideTarget = null;
  let guideMode = 'bot';
  let guideArrowDeg = 0;

  let score = 0;
  let stageStartScore = 0;
  let combo = 0;
  let comboTimer = 0;
  let mascotTimer = 0;
  let toastTimer = 0;
  let actionGraceTimer = 0;
  let reinforcementsSpawned = false;

  let giftBox = null;
  let portal = null;
  let enemies = [];
  let projectiles = [];
  let particles = [];
  let beams = [];       // 3D electric Railgun & BFG lightning beams!
  let shockwaves = [];  // 3D expanding comic explosion shockwave rings!
  let damageArcs = [];  // Directional red hit-indicator arcs around crosshair!
  let floatTexts = [];

  const keys = {};
  let mouseDown = false;
  let draggingLook = false;
  let lastMouseX = 0;
  let time = 0;
  let lastTs = 0;

  function syncCameraButtons() {
    const is3D = cameraMode === '3d';
    if (btnCam) {
      btnCam.textContent = is3D ? '🎥 3D [V]' : '🎯 1P [V]';
      btnCam.classList.toggle('mode-1p', !is3D);
    }
    if (btnPauseCam) {
      btnPauseCam.textContent = is3D
        ? '🎥 Camera: Simple 3D Mode (Switch to 1P)'
        : '🎯 Camera: First-Person Mode (Switch to 3D)';
    }
    document.querySelectorAll('.cam-mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.cam === cameraMode);
    });
  }

  function setCameraMode(nextMode, silent = false) {
    const target = nextMode === '1p' ? '1p' : '3d';
    const changed = target !== cameraMode;
    cameraMode = target;
    syncCameraButtons();
    if (stage) updateCamera(1.0, true);
    if (changed && !silent) {
      audio.playCamToggle(cameraMode === '3d');
      if (mode === 'playing') {
        showToast(
          cameraMode === '3d'
            ? '🎥 SIMPLE 3D MODE — SEE YOUR HERO IN 3D!'
            : '🎯 FIRST-PERSON SHOOTER MODE!',
          2.0
        );
      }
    }
  }

  function getZiplineHeight(z, t, lIdx = layerIndex) {
    const h1 = getCellHeight(Math.floor(z.x1), Math.floor(z.y1), lIdx) + 1.20;
    const h2 = getCellHeight(Math.floor(z.x2), Math.floor(z.y2), lIdx) + 1.03;
    const sag = 0.20 * 4 * t * (1 - t);
    return h1 + (h2 - h1) * t - sag;
  }

  function updateCamera(dt = 0.016, snap = false) {
    const baseH = player.terrainZ + player.jumpZ * 0.44;
    if (cameraMode === '1p') {
      camState.dist = 0;
      camState.x = player.x;
      camState.y = player.y;
      camState.eyeH = baseH + 0.54;
      return;
    }
    const maxDist = player.zipline ? 2.05 : 1.85;
    const backX = -Math.cos(player.angle);
    const backY = -Math.sin(player.angle);
    const sideX = -backY * 0.20;
    const sideY = backX * 0.20;
    const wallPad = 0.30;
    let safeDist = maxDist;
    for (let d = 0.08; d <= maxDist + wallPad; d += 0.06) {
      const cx = player.x + backX * d;
      const cy = player.y + backY * d;
      if (
        isWall(cx, cy, layerIndex) ||
        isWall(cx + sideX, cy + sideY, layerIndex) ||
        isWall(cx - sideX, cy - sideY, layerIndex)
      ) {
        safeDist = Math.max(0, d - wallPad);
        break;
      }
    }
    if (snap || safeDist < camState.dist) {
      camState.dist = safeDist;
    } else {
      camState.dist += (safeDist - camState.dist) * Math.min(1, dt * 8.5);
    }
    camState.x = player.x + backX * camState.dist;
    camState.y = player.y + backY * camState.dist;

    const blend3d = Math.max(0, Math.min(1, (camState.dist - 0.50) / 0.85));
    const camLift = player.zipline ? 0.78 : 0.64;
    const camFloorH = getTerrainHeight(camState.x, camState.y, layerIndex);
    const targetEyeH = Math.max(baseH + 0.54 + camLift * blend3d, camFloorH + 0.42);
    if (snap) {
      camState.eyeH = targetEyeH;
    } else {
      camState.eyeH += (targetEyeH - camState.eyeH) * Math.min(1, dt * 14);
    }
  }

  function curLayer() {
    return layersState[layerIndex];
  }

  function clearInputs() {
    Object.keys(keys).forEach((k) => { keys[k] = false; });
    mouseDown = false;
    draggingLook = false;
  }

  window.addEventListener('blur', clearInputs);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInputs();
  });

  function showMascot(msg, duration = 5.2) {
    mascotText.textContent = msg;
    mascotBubble.classList.remove('hidden');
    mascotTimer = duration;
  }

  function showToast(msg, duration = 2.8) {
    unlockToast.textContent = msg;
    unlockToast.classList.remove('hidden');
    toastTimer = duration;
  }

  function triggerHitStop(sec = 0.036) {
    hitStopTimer = Math.max(hitStopTimer, Math.min(0.05, sec));
  }

  function triggerCrosshairPop(isCrit = false) {
    crosshairPopTimer = Math.max(crosshairPopTimer, isCrit ? 0.13 : 0.09);
    crosshair.classList.add('hit-pop');
    if (isCrit) {
      crosshairCritTimer = Math.max(crosshairCritTimer, 0.13);
      crosshair.classList.add('crit-pop');
    }
  }

  function pushSkillshot(label, bonusPts = 0, styleClass = '') {
    if (bonusPts > 0) {
      score += bonusPts;
      scoreVal.textContent = String(score);
    }
    if (!skillshotFeed) return;
    const chip = document.createElement('div');
    chip.className = 'skill-chip' + (styleClass ? ' ' + styleClass : '');
    chip.textContent = label;
    skillshotFeed.appendChild(chip);
    // Keep max 3 chips so the feed stays cleanly below the big map with huge clearance!
    while (skillshotFeed.children.length > 3) {
      skillshotFeed.removeChild(skillshotFeed.firstChild);
    }
    setTimeout(() => {
      if (chip.parentNode === skillshotFeed) skillshotFeed.removeChild(chip);
    }, 2400);
  }

  function spawnBeam(x1, y1, x2, y2, color = '#38bdf8', coreColor = '#ffffff', width = 6, life = 0.24, z1 = 0) {
    beams.push({ x1, y1, x2, y2, z1, color, coreColor, width, life, maxLife: life });
  }

  function spawnShockwave(x, y, scale = 1.6, color = '#facc15', life = 0.34) {
    shockwaves.push({ x, y, scale, color, life, maxLife: life });
  }

  function getSecretCounts() {
    let found = 0;
    let total = 0;
    for (const l of layersState) {
      for (const s of (l.secrets || [])) {
        total++;
        if (s.collected) found++;
      }
    }
    return { found, total };
  }

  function getChestCounts() {
    let opened = 0;
    let total = 0;
    for (const l of layersState) {
      for (const ch of (l.chests || [])) {
        total++;
        if (ch.opened) opened++;
      }
    }
    return { opened, total };
  }

  function isInsideWaterfallZone(pt, L) {
    const wz = L && L.waterfallZone;
    return Boolean(wz && pt.x >= wz.minX && pt.x <= wz.maxX && pt.y >= wz.minY && pt.y <= wz.maxY);
  }

  function getTile(mx, my, lIdx = layerIndex) {
    const L = layersState[lIdx];
    if (!L) return 1;
    const m = L.map;
    const gx = Math.floor(mx);
    const gy = Math.floor(my);
    if (gy < 0 || gy >= m.length || gx < 0 || gx >= m[0].length) return 1;
    return m[gy][gx];
  }

  function getCellHeight(gx, gy, lIdx = layerIndex) {
    const L = layersState[lIdx];
    if (!L || !L.heightMap) return 0;
    const hm = L.heightMap;
    const cy = Math.max(0, Math.min(hm.length - 1, gy));
    const cx = Math.max(0, Math.min(hm[0].length - 1, gx));
    return hm[cy][cx] || 0;
  }

  function getCellBiome(gx, gy, lIdx = layerIndex) {
    const L = layersState[lIdx];
    if (!L || !L.biomeMap) return 'g';
    const bm = L.biomeMap;
    const cy = Math.max(0, Math.min(bm.length - 1, gy));
    const cx = Math.max(0, Math.min(bm[0].length - 1, gx));
    return bm[cy][cx] || 'g';
  }

  // Smooth bilinear elevation sampling across walkable neighbor cells (walls inherit current cell height so no edge snapping!)
  function getTerrainHeight(x, y, lIdx = layerIndex) {
    const L = layersState[lIdx];
    if (!L || !L.heightMap) return 0;
    const m = L.map;
    const baseGX = Math.max(0, Math.min(m[0].length - 1, Math.floor(x)));
    const baseGY = Math.max(0, Math.min(m.length - 1, Math.floor(y)));
    const baseH = getCellHeight(baseGX, baseGY, lIdx);

    const sx = x - 0.5;
    const sy = y - 0.5;
    const x0 = Math.floor(sx);
    const y0 = Math.floor(sy);
    const fx = Math.max(0, Math.min(1, sx - x0));
    const fy = Math.max(0, Math.min(1, sy - y0));

    const sampleH = (gx, gy) => {
      if (gy < 0 || gy >= m.length || gx < 0 || gx >= m[0].length) return baseH;
      const t = m[gy][gx];
      if (t !== 0 && t !== 16) return baseH;
      return L.heightMap[gy][gx] || 0;
    };

    const h00 = sampleH(x0, y0);
    const h10 = sampleH(x0 + 1, y0);
    const h01 = sampleH(x0, y0 + 1);
    const h11 = sampleH(x0 + 1, y0 + 1);
    const top = h00 + (h10 - h00) * fx;
    const bot = h01 + (h11 - h01) * fx;
    return top + (bot - top) * fy;
  }

  // Finds nearest non-lava walkable tile center with direct Line-of-Sight so magma bounces hop safely onto bridges/shores!
  function findNearestSafeGround(x, y, lIdx = layerIndex) {
    const L = layersState[lIdx];
    if (!L) return { x: x - 1, y };
    const m = L.map;
    const cx = Math.floor(x);
    const cy = Math.floor(y);
    let best = null;
    let bestDist = Infinity;
    let fallback = null;
    let fallbackDist = Infinity;
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const gx = cx + dx;
        const gy = cy + dy;
        if (gy < 1 || gy >= m.length - 1 || gx < 1 || gx >= m[0].length - 1) continue;
        if (m[gy][gx] !== 0) continue;
        if (getCellBiome(gx, gy, lIdx) === 'l') continue;
        const tx = gx + 0.5;
        const ty = gy + 0.5;
        const d = Math.hypot(tx - x, ty - y);
        if (d < fallbackDist) {
          fallbackDist = d;
          fallback = { x: tx, y: ty };
        }
        if (d < bestDist && hasLineOfSight(x, y, tx, ty, lIdx, false)) {
          bestDist = d;
          best = { x: tx, y: ty };
        }
      }
    }
    return best || fallback || { x: x - Math.cos(player.angle), y: y - Math.sin(player.angle) };
  }

  // Solid wall check for Player, Pets, Projectiles, Railgun & Barrels (Waterfall tile 16 is WALK-THROUGH!)
  function isWall(mx, my, lIdx = layerIndex) {
    const t = getTile(mx, my, lIdx);
    return t !== 0 && t !== 16;
  }

  // Enemy wall check: treats Waterfall tile 16 as SOLID so monsters can't see or wander into the secret cove!
  function isEnemyWall(mx, my, lIdx = layerIndex) {
    return getTile(mx, my, lIdx) !== 0;
  }

  function hasLineOfSight(x1, y1, x2, y2, lIdx = layerIndex, blockWaterfall = false) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(dist * 5));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const wx = x1 + (x2 - x1) * t;
      const wy = y1 + (y2 - y1) * t;
      if (blockWaterfall ? isEnemyWall(wx, wy, lIdx) : isWall(wx, wy, lIdx)) return false;
    }
    return true;
  }

  function cloneMap(m) {
    return m.map((row) => row.slice());
  }

  function buildWeaponsBar() {
    weaponsBar.innerHTML = '';
    const activeWp = WEAPONS[currentWeaponIdx];
    activeWeaponPill.textContent = `${activeWp.emoji} ${activeWp.name} — ${activeWp.tip}${player.turboTimer > 0 ? ' 🔥 2x POWER!' : ''}`;

    WEAPONS.forEach((wp, idx) => {
      const btn = document.createElement('button');
      btn.className = 'weapon-slot' + (idx === currentWeaponIdx ? ' active' : '');
      btn.title = `${wp.key}. ${wp.name}: ${wp.tip}`;
      btn.innerHTML = `
        <span class="ws-key">${wp.key}</span>
        <span class="ws-emoji">${wp.emoji}</span>
      `;
      btn.addEventListener('click', (e) => {
        e.currentTarget.blur();
        if (mode === 'playing') selectWeapon(idx);
      });
      weaponsBar.appendChild(btn);
    });
  }

  function selectWeapon(idx) {
    if (idx < 0 || idx >= WEAPONS.length) return;
    if (idx !== currentWeaponIdx) {
      equipAnim = 1.0;
    }
    currentWeaponIdx = idx;
    weaponRecoil = 0.18;
    buildWeaponsBar();
  }

  // ===== ANIMAL COMPANION PET PACK SYSTEM (Start 1 -> Expand to 5 + Upgrade Lv.1 -> Lv.5!) =====
  function updatePetHud() {
    if (petPackTitle) {
      petPackTitle.textContent = `🐾 PACK ${pets.length}/${maxPets}`;
    }
    if (!petSlotsEl) return;
    const compact = maxPets >= 4;
    let html = '';
    for (let i = 0; i < maxPets; i++) {
      const pet = pets[i];
      if (pet) {
        const spec = PET_SPECIES[pet.species] || PET_SPECIES.pup;
        const crown = pet.level >= 3 ? '👑' : '';
        const lbl = compact ? `${pet.emoji}${crown}L${pet.level}` : `${pet.emoji}${crown} Lv.${pet.level}`;
        html += `<span class="pet-chip${pet.level >= 3 ? ' crowned' : ''}" title="${spec.name} (Lv.${pet.level}/5) — ${spec.desc}">${lbl}</span>`;
      } else {
        html += `<span class="pet-slot-empty" title="Open Pet Slot! Walk up to a wild animal to adopt it!">+</span>`;
      }
    }
    petSlotsEl.innerHTML = html;
  }

  function placePetsNearPlayer(targetLayer = layerIndex) {
    const slotAngles = [-0.42, 0.42, -0.74, 0.74, 1.02];
    pets.forEach((p, idx) => {
      p.layer = targetLayer;
      p.shootTimer = Math.max(p.shootTimer || 0, 0.45);
      p.aiState = p.aiState || 'scout';
      p.shieldFlash = 0;
      p.guardCooldown = Math.min(p.guardCooldown || 0, 0.5);
      p.attackAnim = 0;
      const ang = player.angle + (slotAngles[idx] ?? (Math.PI + idx * 0.5));
      let placed = false;
      for (const dist of [2.1, 1.45, 0.95]) {
        const tx = player.x + Math.cos(ang) * dist;
        const ty = player.y + Math.sin(ang) * dist;
        if (!isWall(tx, ty, targetLayer) && getCellBiome(Math.floor(tx), Math.floor(ty), targetLayer) !== 'l') {
          p.x = tx;
          p.y = ty;
          placed = true;
          break;
        }
      }
      if (!placed) {
        p.x = player.x;
        p.y = player.y;
      }
    });
  }

  function rescuePetsFromLava() {
    const slotAngles = [-0.42, 0.42, -0.74, 0.74, 1.02];
    pets.forEach((p, idx) => {
      if (p.layer !== layerIndex) return;
      const isFlyer = p.species === 'owl' || p.species === 'dragon';
      if (isFlyer) return;
      if (getCellBiome(Math.floor(p.x), Math.floor(p.y), layerIndex) !== 'l') return;
      const ang = player.angle + (slotAngles[idx] ?? 0.5);
      let placed = false;
      for (const dist of [1.65, 1.15, 0.65]) {
        const tx = player.x + Math.cos(ang) * dist;
        const ty = player.y + Math.sin(ang) * dist;
        if (!isWall(tx, ty, layerIndex) && getCellBiome(Math.floor(tx), Math.floor(ty), layerIndex) !== 'l') {
          p.x = tx;
          p.y = ty;
          placed = true;
          break;
        }
      }
      if (!placed) {
        const safe = findNearestSafeGround(player.x, player.y, layerIndex);
        p.x = safe.x;
        p.y = safe.y;
      }
      spawnParticles(p.x, p.y, ['#4ade80', '#38bdf8', '#facc15', '#ffffff'], 10);
    });
  }

  function adoptAnimal(wild, swapIndex = -1) {
    if (!wild || wild.tamed) return;
    const spec = PET_SPECIES[wild.species] || PET_SPECIES.pup;
    const L = curLayer();

    if (swapIndex >= 0 && swapIndex < pets.length) {
      const oldPet = pets[swapIndex];
      const oldSpec = PET_SPECIES[oldPet.species] || PET_SPECIES.pup;
      const keptLevel = Math.max(1, Math.min(5, Math.max(wild.level || 1, oldPet.level || 1)));
      const swapBonus = wild.wasSwappedBefore ? 0 : 100;

      // Release replaced pet gently back as a friendly wild animal right nearby (marked so swapping can't farm infinite points!)
      L.wildAnimals.push({
        ...oldSpec,
        species: oldPet.species,
        tamed: false,
        wasSwappedBefore: true,
        level: 1,
        x: wild.x,
        y: wild.y,
        homeX: wild.x,
        homeY: wild.y,
        inWaterfallCove: isInsideWaterfallZone(wild, L),
        bobOffset: Math.random() * 6,
        wanderAngle: Math.random() * Math.PI * 2,
        wanderTimer: 1.5,
        swapCooldown: 2.2,
      });

      wild.tamed = true;
      pets[swapIndex] = {
        id: nextPetId++,
        species: wild.species,
        name: spec.name,
        emoji: spec.emoji,
        level: keptLevel,
        x: wild.x,
        y: wild.y,
        layer: layerIndex,
        bobOffset: wild.bobOffset || Math.random() * 6,
        shootTimer: 0.4,
        aiState: 'scout',
        shieldFlash: 0,
        guardCooldown: 0,
        attackAnim: 0,
        tamed: true,
      };
      audio.playAdoptPet();
      spawnShockwave(wild.x, wild.y, 1.5, '#f472b6', 0.36);
      spawnParticles(wild.x, wild.y, ['#f472b6', '#facc15', '#38bdf8', '#ffffff'], 28);
      spawnFloatText(wild.x, wild.y, `🐾 ${spec.emoji} SWAPPED! (Lv.${keptLevel})`, '#f472b6');
      showToast(`🔄 SWAPPED! ${spec.emoji} ${spec.name} (Lv.${keptLevel}) STANDS GUARD!`, 3.0);
      pushSkillshot(swapBonus > 0 ? `🐾 ${spec.emoji} ${spec.name.toUpperCase()}! +100` : `🔄 ${spec.emoji} ${spec.name.toUpperCase()}!`, swapBonus, 'secret');
      nearbyWildAnimal = null;
      if (petPromptEl) petPromptEl.classList.add('hidden');
      updateHud();
      return;
    }

    if (pets.length >= maxPets) return;
    wild.tamed = true;
    const startLvl = Math.min(5, (wild.level || 1) + pendingPetBonusLevel);
    pendingPetBonusLevel = 0;

    pets.push({
      id: nextPetId++,
      species: wild.species,
      name: spec.name,
      emoji: spec.emoji,
      level: startLvl,
      x: wild.x,
      y: wild.y,
      layer: layerIndex,
      bobOffset: wild.bobOffset || Math.random() * 6,
      shootTimer: 0.35,
      aiState: 'scout',
      shieldFlash: 0,
      guardCooldown: 0,
      attackAnim: 0,
      tamed: true,
    });

    audio.playAdoptPet();
    spawnShockwave(wild.x, wild.y, 1.6, '#4ade80', 0.38);
    spawnParticles(wild.x, wild.y, ['#4ade80', '#f472b6', '#facc15', '#ffffff'], 32);
    spawnFloatText(wild.x, wild.y, `🛡️ ${spec.emoji} ${spec.name.toUpperCase()}!`, '#4ade80');
    showToast(`🛡️ ${spec.emoji} ${spec.name} JOINED! STANDS IN FRONT TO PROTECT YOU! (${pets.length}/${maxPets})`, 3.4);
    pushSkillshot(`🐾 NEW GUARDIAN: ${spec.name.toUpperCase()}! +150`, 150, 'secret');

    if (!coachFlags.firstPet) {
      coachFlags.firstPet = true;
      showMascot(`🛡️ AWESOME! ${spec.emoji} ${spec.name} runs IN FRONT of you to SHIELD & block enemy shots (Lv.3+ DEFLECTS them back!), blasts monsters & fetches loot! Grab 🎒 Pack +1 & 🍖 Upgrades!`, 7.0);
    } else if (wild.species === 'dragon') {
      showMascot('🐉 WHOA! You adopted a RARE MINI DRAGON! It guards your vanguard, breathes twin fireballs & deflects shots at Lv.3+!', 6.2);
    }
    updateHud();
  }

  function swapNearestWildAnimal() {
    if (!nearbyWildAnimal || nearbyWildAnimal.tamed || pets.length < maxPets) return;
    // Prefer replacing a duplicate species first so kids can collect maximum variety; else oldest slot 0
    let swapIdx = 0;
    const counts = {};
    pets.forEach((p) => { counts[p.species] = (counts[p.species] || 0) + 1; });
    const dupIdx = pets.findIndex((p) => counts[p.species] > 1 && p.species !== nearbyWildAnimal.species);
    if (dupIdx >= 0) {
      swapIdx = dupIdx;
    } else {
      const diffIdx = pets.findIndex((p) => p.species !== nearbyWildAnimal.species);
      if (diffIdx >= 0) swapIdx = diffIdx;
    }
    adoptAnimal(nearbyWildAnimal, swapIdx);
  }

  function openMysteryChest(ch) {
    if (!ch || ch.opened) return;
    ch.opened = true;
    score += 150;
    audio.playChestOpen();
    spawnShockwave(ch.x, ch.y, 1.9, '#facc15', 0.42);
    spawnParticles(ch.x, ch.y, ['#facc15', '#ec4899', '#38bdf8', '#4ade80', '#ffffff'], 42);
    spawnFloatText(ch.x, ch.y, '🎁 MYSTERY CHEST!', '#facc15');
    pushSkillshot('🎁 MYSTERY CHEST! +150', 0, 'secret');

    const angToPlayer = Math.atan2(player.y - ch.y, player.x - ch.x);
    const rx = ch.x + Math.cos(angToPlayer) * 0.72;
    const ry = ch.y + Math.sin(angToPlayer) * 0.72;
    const rewardKind = ch.reward === 'pack_up' && maxPets >= 5 ? 'pet_upgrade' : (ch.reward || 'pet_upgrade');
    // Brief 0.48s pickupDelay lets kids watch the treasure visibly bounce out of the chest before collecting!
    spawnRandomDrop(rx, ry, layerIndex, rewardKind, true, 0.48);
    const bx = ch.x + Math.cos(angToPlayer + 0.9) * 0.78;
    const by = ch.y + Math.sin(angToPlayer + 0.9) * 0.78;
    spawnRandomDrop(bx, by, layerIndex, player.hp <= 4 ? 'hp_cell' : 'mega_star', true, 0.48);

    showToast(
      rewardKind === 'pack_up'
        ? '🎁 MYSTERY CHEST OPENED! GRAB THE 🎒 PACK +1 INSIDE!'
        : '🎁 MYSTERY CHEST OPENED! GRAB THE 🍖 PET UPGRADE INSIDE!',
      3.4
    );
    updateHud();
  }

  function updatePets(dt) {
    const L = curLayer();
    nearbyWildAnimal = null;
    let bestWildDist = 1.65;

    // 1. Update friendly wild animals wandering around open meadows, ponds & Waterfall Grottos!
    for (const w of (L.wildAnimals || [])) {
      if (w.tamed) continue;
      if (w.swapCooldown > 0) w.swapCooldown = Math.max(0, w.swapCooldown - dt);
      w.wanderTimer -= dt;
      if (w.wanderTimer <= 0) {
        const distHome = Math.hypot(w.x - w.homeX, w.y - w.homeY);
        if (distHome > 1.8) {
          w.wanderAngle = Math.atan2(w.homeY - w.y, w.homeX - w.x) + (Math.random() - 0.5) * 0.5;
        } else {
          w.wanderAngle += (Math.random() - 0.5) * 2.2;
        }
        w.wanderTimer = 1.2 + Math.random() * 1.8;
      }
      const wSpd = 0.95;
      const nx = w.x + Math.cos(w.wanderAngle) * wSpd * dt;
      const ny = w.y + Math.sin(w.wanderAngle) * wSpd * dt;
      const stayInCove = !w.inWaterfallCove || isInsideWaterfallZone({ x: nx, y: ny }, L);
      const isFlyer = w.species === 'owl' || w.species === 'dragon';
      const safeX = stayInCove && !isEnemyWall(nx + Math.sign(Math.cos(w.wanderAngle)) * 0.3, w.y, layerIndex) && (isFlyer || getCellBiome(Math.floor(nx), Math.floor(w.y)) !== 'l');
      const safeY = stayInCove && !isEnemyWall(w.x, ny + Math.sign(Math.sin(w.wanderAngle)) * 0.3, layerIndex) && (isFlyer || getCellBiome(Math.floor(w.x), Math.floor(ny)) !== 'l');
      if (safeX) w.x = nx;
      else w.wanderAngle += Math.PI * 0.7;
      if (safeY) w.y = ny;
      else w.wanderAngle += Math.PI * 0.7;

      // Never leak Waterfall Cove animals' adoption or [F] prompt through the waterfall wall before discovery!
      if (w.inWaterfallCove && !waterfallDiscovered) continue;

      const dPlayer = Math.hypot(w.x - player.x, w.y - player.y);
      if (dPlayer < 1.32 && pets.length < maxPets && (w.swapCooldown || 0) <= 0) {
        adoptAnimal(w);
        continue;
      }
      if (dPlayer < bestWildDist && pets.length >= maxPets && (w.swapCooldown || 0) <= 0) {
        bestWildDist = dPlayer;
        nearbyWildAnimal = w;
      }
    }

    if (petPromptEl) {
      if (nearbyWildAnimal) {
        const extra = maxPets < 5 ? ' or grab 🎒 Pack +1!' : ' (5/5 MAX)!';
        petPromptEl.textContent = `🐾 Pack Full (${pets.length}/${maxPets})! Press [F] to swap for ${nearbyWildAnimal.emoji} ${nearbyWildAnimal.name} (keeps Lv!)${extra}`;
        petPromptEl.classList.remove('hidden');
      } else {
        petPromptEl.classList.add('hidden');
      }
    }

    // 2. Scan threats, incoming enemy shots, nearby ground loot & Mystery Chests for Heroic Pet Pack AI!
    let incomingProj = null;
    let bestProjDist = 7.8;
    for (const pr of projectiles) {
      if (pr.fromPlayer) continue;
      const dxP = player.x - pr.x;
      const dyP = player.y - pr.y;
      const distP = Math.hypot(dxP, dyP);
      if (distP < bestProjDist && distP > 0.35) {
        const approaching = (dxP * pr.vx + dyP * pr.vy) > 0;
        if (approaching) {
          bestProjDist = distP;
          incomingProj = pr;
        }
      }
    }

    let nearestThreat = null;
    let nearestThreatDist = 11.5;
    for (const e of enemies) {
      if (e.cheered || e.layer !== layerIndex) continue;
      const ed = Math.hypot(e.x - player.x, e.y - player.y);
      if (ed < nearestThreatDist && hasLineOfSight(player.x, player.y, e.x, e.y, layerIndex, true)) {
        nearestThreatDist = ed;
        nearestThreat = e;
      }
    }

    let nearestDrop = null;
    let bestDropDist = 6.2;
    for (const dr of (L.drops || [])) {
      if (dr.collected || (dr.pickupDelay || 0) > 0) continue;
      if (!waterfallDiscovered && isInsideWaterfallZone(dr, L)) continue;
      const dd = Math.hypot(dr.x - player.x, dr.y - player.y);
      if (dd < bestDropDist && hasLineOfSight(player.x, player.y, dr.x, dr.y, layerIndex, !waterfallDiscovered)) {
        bestDropDist = dd;
        nearestDrop = dr;
      }
    }

    let nearestChest = null;
    let bestChestDist = 7.0;
    for (const ch of (L.chests || [])) {
      if (ch.opened) continue;
      if (!waterfallDiscovered && isInsideWaterfallZone(ch, L)) continue;
      const cd = Math.hypot(ch.x - player.x, ch.y - player.y);
      if (cd < bestChestDist && hasLineOfSight(player.x, player.y, ch.x, ch.y, layerIndex, !waterfallDiscovered)) {
        bestChestDist = cd;
        nearestChest = ch;
      }
    }

    // 3. Update adopted Animal Companions:
    //    - GUARD: stand heroically IN FRONT OF PLAYER between you & monsters/incoming shots (never 0.0 center crosshair!)
    //    - FETCH: dash out to grab visible nearby ground loot drops when safe!
    //    - SCOUT: bound happily ahead in front of you (and point out unopened Mystery Chests!) while exploring!
    const guardOffsets = [-0.30, 0.30, -0.58, 0.58, -0.86];
    const scoutOffsets = [-0.42, 0.42, -0.74, 0.74, 1.02];

    pets.forEach((p, idx) => {
      p.layer = layerIndex;
      const spec = PET_SPECIES[p.species] || PET_SPECIES.pup;
      const isFlyer = p.species === 'owl' || p.species === 'dragon';
      if ((p.shieldFlash || 0) > 0) p.shieldFlash = Math.max(0, p.shieldFlash - dt);
      if ((p.guardCooldown || 0) > 0) p.guardCooldown = Math.max(0, p.guardCooldown - dt);
      if ((p.attackAnim || 0) > 0) p.attackAnim = Math.max(0, p.attackAnim - dt);

      let targetX = player.x;
      let targetY = player.y;
      let speedMult = 1.3;

      const isZiplining = Boolean(player.zipline);
      const hasCombatThreat = Boolean(incomingProj || nearestThreat);
      const dropSafeForPet = Boolean(nearestDrop && (isFlyer || getCellBiome(Math.floor(nearestDrop.x), Math.floor(nearestDrop.y)) !== 'l'));
      const canFetch = Boolean(!isZiplining && dropSafeForPet && !nearestDrop.collected && (!hasCombatThreat || nearestThreatDist > 7.5) && (idx === 0 || p.species === 'fox'));

      if (isZiplining) {
        // SOAR ALONGSIDE HERO ON ZIPLINE! Pets fly effortlessly beside you over ponds & magma!
        p.aiState = 'scout';
        const zipAng = player.zipline.dirAng;
        const sideSign = idx % 2 === 0 ? -1 : 1;
        const sideDist = 1.05 + Math.floor(idx / 2) * 0.6;
        const aheadDist = 1.2 - idx * 0.25;
        targetX = player.x + Math.cos(zipAng) * aheadDist - Math.sin(zipAng) * sideSign * sideDist;
        targetY = player.y + Math.sin(zipAng) * aheadDist + Math.cos(zipAng) * sideSign * sideDist;
        speedMult = 2.8;
      } else if (hasCombatThreat && !canFetch) {
        p.aiState = (p.attackAnim || 0) > 0.05 ? 'attack' : 'guard';

        // Priority 1: Actively step into an approaching enemy shot's flight path to SHIELD-BLOCK / DEFLECT it!
        if (incomingProj && (p.guardCooldown || 0) <= 0 && (idx === 0 || idx === 1 || Math.hypot(p.x - incomingProj.x, p.y - incomingProj.y) < 3.6)) {
          const predX = incomingProj.x + incomingProj.vx * 0.16;
          const predY = incomingProj.y + incomingProj.vy * 0.16;
          const angProj = Math.atan2(predY - player.y, predX - player.x);
          const interceptDist = Math.max(1.5, Math.min(2.9, Math.hypot(predX - player.x, predY - player.y)));
          targetX = player.x + Math.cos(angProj) * interceptDist;
          targetY = player.y + Math.sin(angProj) * interceptDist;
          speedMult = 1.75;
        } else {
          // Priority 2: Form a heroic Vanguard Guard Shield Triangle IN FRONT of the player toward the threat!
          const threatObj = nearestThreat || incomingProj;
          const threatAng = Math.atan2(threatObj.y - player.y, threatObj.x - player.x);
          const threatDist = Math.hypot(threatObj.x - player.x, threatObj.y - player.y);
          const guardDist = Math.min(2.65, Math.max(1.85, threatDist * 0.46));
          const offAng = guardOffsets[idx] ?? ((idx % 2 === 0 ? -0.45 : 0.45));
          targetX = player.x + Math.cos(threatAng + offAng) * guardDist;
          targetY = player.y + Math.sin(threatAng + offAng) * guardDist;
          speedMult = 1.48;
        }
      } else if (canFetch) {
        // AUTO-FETCH: Zoom right out to collect visible dropped loot for the player!
        p.aiState = 'fetch';
        targetX = nearestDrop.x;
        targetY = nearestDrop.y;
        speedMult = 1.55;
        if (!nearestDrop.collected && Math.hypot(nearestDrop.x - p.x, nearestDrop.y - p.y) < 0.92 && hasLineOfSight(p.x, p.y, nearestDrop.x, nearestDrop.y, layerIndex, false)) {
          collectLoot(nearestDrop);
          audio.playPetFetch();
          spawnFloatText(p.x, p.y, `${p.emoji} FETCHED!`, '#facc15');
        }
      } else {
        // ACTIVE SCOUT: Bound eagerly OUT IN FRONT of you (and lead toward nearby Mystery Chests!)
        p.aiState = 'scout';
        if (nearestChest && idx === 0) {
          const chestAng = Math.atan2(nearestChest.y - player.y, nearestChest.x - player.x);
          const scoutDist = Math.min(3.5, Math.max(1.8, bestChestDist - 0.65));
          targetX = player.x + Math.cos(chestAng) * scoutDist;
          targetY = player.y + Math.sin(chestAng) * scoutDist;
          speedMult = 1.35;
        } else {
          const weave = Math.sin(time * 2.4 + (p.bobOffset || 0)) * 0.14;
          const desiredAng = player.angle + (scoutOffsets[idx] ?? (idx * 0.5)) + weave;
          const desiredDist = idx < 2 ? 2.45 : 2.85;
          targetX = player.x + Math.cos(desiredAng) * desiredDist;
          targetY = player.y + Math.sin(desiredAng) * desiredDist;
          speedMult = 1.32;
        }
      }

      // If target sits inside a wall or magma (for ground pets), gently pull target back toward player!
      const canFlyNow = isFlyer || isZiplining;
      if (isWall(targetX, targetY) || (!canFlyNow && getCellBiome(Math.floor(targetX), Math.floor(targetY)) === 'l')) {
        const pullAng = Math.atan2(targetY - player.y, targetX - player.x);
        let foundSafe = false;
        for (const rTry of [1.8, 1.35, 0.9]) {
          const rx = player.x + Math.cos(pullAng) * rTry;
          const ry = player.y + Math.sin(pullAng) * rTry;
          if (!isWall(rx, ry) && (canFlyNow || getCellBiome(Math.floor(rx), Math.floor(ry)) !== 'l')) {
            targetX = rx; targetY = ry; foundSafe = true; break;
          }
        }
        if (!foundSafe) { targetX = player.x; targetY = player.y; }
      }

      const distToPlayer = Math.hypot(player.x - p.x, player.y - p.y);
      if (distToPlayer > 8.2) {
        // Loyal catch-up warp right in front-flank (never warping ground pets onto magma!)
        const catchAng = player.angle + (scoutOffsets[idx] ?? 0.5);
        const safeX = player.x + Math.cos(catchAng) * 1.45;
        const safeY = player.y + Math.sin(catchAng) * 1.45;
        const safeSpot = !isWall(safeX, safeY) && (canFlyNow || getCellBiome(Math.floor(safeX), Math.floor(safeY)) !== 'l');
        p.x = safeSpot ? safeX : player.x;
        p.y = safeSpot ? safeY : player.y;
        spawnParticles(p.x, p.y, ['#4ade80', '#38bdf8', '#ffffff'], 10);
      } else {
        let vx = 0;
        let vy = 0;
        const tx = targetX - p.x;
        const ty = targetY - p.y;
        const td = Math.hypot(tx, ty);
        if (td > 0.25) {
          const followSpd = Math.min(spec.speed * speedMult, td * 4.4);
          vx += (tx / td) * followSpd;
          vy += (ty / td) * followSpd;
        }
        // Personal-space cushion so guarding pets stay clearly IN FRONT without ever crowding your camera/crosshair!
        if (distToPlayer < 1.25 && distToPlayer > 0.01) {
          const push = (1.25 - distToPlayer) * 4.8;
          vx += ((p.x - player.x) / distToPlayer) * push;
          vy += ((p.y - player.y) / distToPlayer) * push;
        }
        // Soft separation from sibling pets
        for (const other of pets) {
          if (other === p) continue;
          const ox = p.x - other.x;
          const oy = p.y - other.y;
          const od = Math.hypot(ox, oy);
          if (od > 0.001 && od < 0.85) {
            vx += (ox / od) * 2.4;
            vy += (oy / od) * 2.4;
          }
        }
        const mx = vx * dt;
        const my = vy * dt;
        const pad = 0.25;
        const nextX = p.x + mx;
        const nextY = p.y + my;
        const alreadyOnLava = getCellBiome(Math.floor(p.x), Math.floor(p.y)) === 'l';
        const allowLava = canFlyNow || alreadyOnLava;
        if (!isWall(nextX + Math.sign(mx) * pad, p.y) && (allowLava || getCellBiome(Math.floor(nextX), Math.floor(p.y)) !== 'l')) p.x = nextX;
        if (!isWall(p.x, nextY + Math.sign(my) * pad) && (allowLava || getCellBiome(Math.floor(p.x), Math.floor(nextY)) !== 'l')) p.y = nextY;
      }

      // Companion Combat AI: lock onto nearest visible monster (waterfall blocks LOS fairly!), lunge forward & fire bolts!
      if (p.shootTimer > 0) p.shootTimer = Math.max(0, p.shootTimer - dt);
      if (p.shootTimer <= 0 && actionGraceTimer <= 0) {
        const effRange = spec.range + (p.level - 1) * 0.85;
        let bestEnemy = null;
        let bestDist = effRange;
        for (const e of enemies) {
          if (e.cheered || e.layer !== layerIndex) continue;
          const ed = Math.hypot(e.x - p.x, e.y - p.y);
          if (ed < bestDist && hasLineOfSight(p.x, p.y, e.x, e.y, layerIndex, true)) {
            bestDist = ed;
            bestEnemy = e;
          }
        }
        if (bestEnemy) {
          const dmg = Math.round(spec.damage * (1 + (p.level - 1) * 0.38));
          const cd = spec.cooldown * Math.pow(0.86, p.level - 1);
          p.shootTimer = cd;
          p.attackAnim = 0.42;
          p.aiState = 'attack';
          const aim = Math.atan2(bestEnemy.y - p.y, bestEnemy.x - p.x);

          // Energetic little heroic attack lunge step toward target!
          const lx = p.x + Math.cos(aim) * 0.22;
          const ly = p.y + Math.sin(aim) * 0.22;
          if (!isWall(lx, ly) && (isFlyer || getCellBiome(Math.floor(lx), Math.floor(ly)) !== 'l')) {
            p.x = lx;
            p.y = ly;
          }

          audio.playPetShot(p.species);
          spawnParticles(p.x + Math.cos(aim) * 0.3, p.y + Math.sin(aim) * 0.3, [spec.projColor, '#facc15', '#ffffff'], 5);

          const offsets = spec.twin ? [-0.07, 0.07] : [0];
          for (const off of offsets) {
            const ang = aim + off;
            projectiles.push({
              fromPlayer: true,
              isPetShot: true,
              kind: 'pet_shot',
              color: spec.projColor,
              x: p.x + Math.cos(ang) * 0.32,
              y: p.y + Math.sin(ang) * 0.32,
              z: 0,
              vz: 0,
              vx: Math.cos(ang) * spec.projSpeed,
              vy: Math.sin(ang) * spec.projSpeed,
              damage: dmg,
              knockback: spec.knockback || 0.3,
              word: `${p.emoji} ZAP!`,
              bouncesLeft: spec.bounces || 0,
              bouncesDone: 0,
              life: 2.2,
            });
          }
        }
      }
    });
  }

  function getMainBots() {
    return enemies.filter((e) => !e.isCritter && !e.isSummon);
  }

  function getBeasts() {
    return enemies.filter((e) => e.isCritter);
  }

  function makeRuntimeEnemy(e, idxOffset = 0) {
    return {
      ...e,
      layer: e.layer || 0,
      maxHp: e.hp,
      cheered: false,
      cheerFloat: 0,
      hatPopped: false,
      yeetVx: 0,
      yeetVy: 0,
      yeetTimer: 0,
      awake: true,
      critterAggro: false,
      wanderAngle: Math.random() * Math.PI * 2,
      wanderTimer: 1.2 + Math.random() * 2.0,
      leapTimer: 2.4 + Math.random() * 1.4,
      leapAir: 0,
      sneezeWindup: 0,
      sneezeCooldown: 0,
      chargeTimer: 0,
      burstLeft: 0,
      burstTick: 0,
      freezeTimer: 0,
      bossPhase: 1,
      bobOffset: idxOffset * 1.3 + Math.random() * 2,
      hitFlash: 0,
      dizzyTimer: 0,
      stunResist: 0,
      wanderDir: (Math.random() < 0.5 ? 1 : -1),
      shootTimer: e.isBoss ? 1.5 : (2.0 + Math.random() * 1.6),
      quips: e.isBoss
        ? ['SYSTEM ERROR!', 'MY ARMOR!', 'POWER SURGE!', 'WARNING!', 'OVERLOAD!']
        : ['ZAP!', 'CRACK!', 'SHORT-CIRCUIT!', 'CLANG!'],
    };
  }

  function getSmartHint() {
    if (!portal) return 'Follow the Big Arrow, ride Ziplines, adopt Animal Companions & explore!';
    if (portal.unlocked) {
      return layerIndex === portal.layer
        ? '🏁 ALL MONSTERS CLEARED! Follow the Big Green/Gold Arrow & dashed trail on your Big Map to step into the Exit Portal — or keep exploring Chests & Waterfalls first!'
        : '🔽 ALL MONSTERS CLEARED! Follow the Big Purple Arrow to ride the Purple Lift back down to Floor 1, then step into the Exit Portal!';
    }
    if (pets.length === 0) {
      return '🐾 PET TIP: Walk right up to any glowing Wild Animal (pink diamond on your Big Map) to adopt it! It will stand in front to shield you & blast monsters!';
    }
    const remHere = enemies.filter((e) => !e.isCritter && !e.isSummon && !e.cheered && e.layer === layerIndex).length;
    const otherLayer = layerIndex === 0 ? 1 : 0;
    const remOther = enemies.filter((e) => !e.isCritter && !e.isSummon && !e.cheered && e.layer === otherLayer).length;
    if (remHere === 0 && remOther > 0) {
      return otherLayer === 1
        ? `🔼 FLOOR 1 CLEAR! Follow the Big Cyan Arrow to the glowing BLUE LIFT to reach Floor 2 (${remOther} Monsters left & a Sky Zipline)!`
        : `🔽 SKY DECK CLEAR! Follow the Big Purple Arrow to ride the PURPLE LIFT back down to Floor 1 (${remOther} Monsters left)!`;
    }
    const ch = getChestCounts();
    if (ch.opened < ch.total) {
      return `🎁 EXPLORE TIP: Ride glowing 🎢 Ziplines across corridors, open 🎁 Mystery Chests (${ch.opened}/${ch.total}) & walk through Waterfalls for 🎒 Pack +1! Press [V] to switch 3D/1P anytime!`;
    }
    if (!waterfallDiscovered) {
      return '🌊 SECRET TREASURE TIP: Look for a Shimmering Blue Waterfall wall on Floor 1 — walk straight through it for hidden loot, rare Dragons & a Secret Star!';
    }
    return '🎢 PRO TIP: Ride glowing Ziplines over ponds & magma to score +150 AIR-ZIP KOs! Press [V] anytime to switch between Simple 3D & First-Person view!';
  }

  // v10: Keep 25% monster pacing — NO surprise mid-stage reinforcement dumps!
  // (Optional +3 bonus bots only spawn at stage start if player checks "Extra Challenge".)
  function checkReinforcements() {
    return;
  }

  function checkPortalUnlock(triggerEnemy) {
    checkReinforcements();
    // Consistent required-bot check (excludes temporary Boss Phase-2 drones!)
    const remainingRequired = enemies.filter((e) => !e.isCritter && !e.isSummon && !e.cheered);
    if (remainingRequired.length === 0 && !portal.unlocked) {
      portal.unlocked = true;
      audio.playGateOpen();
      if (triggerEnemy && triggerEnemy.isBoss) {
        showMascot('🏆 OVERLORD MEGA-BOT SCRAPPED! Follow the Big Arrow to the Gold Exit Portal to celebrate victory!', 6.5);
      } else if (layerIndex === 1) {
        showMascot('🎉 ALL BOTS CLEARED! Follow the Big Purple Arrow to the Lift, then walk into the Gold Exit Portal (your Pets come with you)!', 6.5);
      } else {
        showMascot('🎉 ALL BOTS CLEARED! Follow the Big Arrow to the Gold Exit Portal — or grab any last Mystery Chests & Pets first!', 6.5);
      }
      showToast('🏁 EXIT PORTAL OPEN! FOLLOW THE BIG ARROW!', 3.2);
      return;
    }

    // Friendly coach callout the moment Floor 1 bots are cleared while Floor 2 Sky Deck still has bots!
    const remFloor1 = remainingRequired.filter((e) => e.layer === 0).length;
    const remFloor2 = remainingRequired.filter((e) => e.layer === 1).length;
    if (layerIndex === 0 && remFloor1 === 0 && remFloor2 > 0 && !coachFlags.floor1Clear) {
      coachFlags.floor1Clear = true;
      showToast('🔼 FLOOR 1 CLEAR! FOLLOW THE ARROW TO THE BLUE LIFT!', 3.4);
      showMascot(`🔼 Awesome! Floor 1 is clear! Follow the Big Cyan Arrow to the glowing BLUE LIFT to visit Floor 2 (${remFloor2} rooftop bots + surprises)!`, 6.5);
    } else if (layerIndex === 1 && remFloor2 === 0 && remFloor1 > 0 && !coachFlags.floor2Clear) {
      coachFlags.floor2Clear = true;
      showToast('🔽 SKY DECK CLEAR! FOLLOW THE ARROW TO THE PURPLE LIFT!', 3.2);
      showMascot(`🔽 Roof cleared! Follow the Big Purple Arrow back down to Floor 1 for the last ${remFloor1} bots!`, 6.0);
    }
  }

  function nearestTeleporterTo(targetLayer) {
    const tps = curLayer().teleporters.filter((t) => t.targetLayer === targetLayer);
    let best = null;
    let bestD = Infinity;
    for (const t of tps) {
      const d = Math.hypot(t.x - player.x, t.y - player.y);
      if (d < bestD) { bestD = d; best = t; }
    }
    return best;
  }

  function updateCompass(dt = 0.016) {
    if (!stage) return;
    let target = null;
    let label = '';
    let shortLabel = '';
    let modeTag = 'bot';

    if (portal && portal.unlocked) {
      if (layerIndex === portal.layer) {
        target = portal;
        modeTag = 'portal';
        label = '🏁 GO TO EXIT PORTAL!';
        shortLabel = '🏁 Exit';
      } else {
        target = nearestTeleporterTo(portal.layer);
        modeTag = 'down';
        label = '🔽 RIDE PURPLE LIFT DOWN';
        shortLabel = '🔽 Lift';
      }
    } else {
      const botsHere = enemies.filter((e) => !e.isCritter && !e.isSummon && !e.cheered && e.layer === layerIndex);
      if (botsHere.length > 0) {
        let bestDist = Infinity;
        for (const g of botsHere) {
          const d = Math.hypot(g.x - player.x, g.y - player.y);
          if (d < bestDist) {
            bestDist = d;
            target = g;
          }
        }
        modeTag = 'bot';
        label = target.isBoss ? '👑 OVERLORD MEGA-BOT' : `🎯 ${(target.name || 'MONSTER').toUpperCase()}`;
        shortLabel = target.isBoss ? '👑 BOSS' : '🎯 Foe';
      } else {
        const otherLayer = layerIndex === 0 ? 1 : 0;
        const botsOther = enemies.filter((e) => !e.isCritter && !e.isSummon && !e.cheered && e.layer === otherLayer);
        if (botsOther.length > 0) {
          target = nearestTeleporterTo(otherLayer);
          modeTag = otherLayer === 1 ? 'lift' : 'down';
          label = otherLayer === 1
            ? `🔼 RIDE BLUE LIFT TO FLOOR 2 (${botsOther.length})`
            : `🔽 RIDE PURPLE LIFT TO FLOOR 1 (${botsOther.length})`;
          shortLabel = otherLayer === 1 ? `🔼 Lift (${botsOther.length})` : `🔽 Lift (${botsOther.length})`;
        }
      }
    }

    guideTarget = target;
    guideMode = modeTag;

    if (!target) {
      if (compassRow) compassRow.textContent = '🧭 All Clear!';
      if (guideArrowText) guideArrowText.textContent = '🎉 STAGE CLEAR!';
      return;
    }

    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const dist = Math.round(Math.hypot(dx, dy));
    let diff = Math.atan2(dy, dx) - player.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    let arrow = '⬆️';
    if (diff > 2.2 || diff < -2.2) arrow = '⬇️';
    else if (diff < -0.75) arrow = '⬅️';
    else if (diff < -0.26) arrow = '↖️';
    else if (diff > 0.75) arrow = '➡️';
    else if (diff > 0.26) arrow = '↗️';

    if (compassRow) compassRow.textContent = `🧭 ${shortLabel} ${arrow} ${dist}m`;

    // Smooth shortest-angle rotation for Big Top-Center Guided Walkthrough Arrow (zero 360° flip glitch!)
    const targetDeg = (diff * 180) / Math.PI;
    let deltaDeg = targetDeg - guideArrowDeg;
    while (deltaDeg > 180) deltaDeg -= 360;
    while (deltaDeg < -180) deltaDeg += 360;
    guideArrowDeg += deltaDeg * Math.min(1, dt * 14);

    if (guideArrowSvg) {
      guideArrowSvg.style.transform = `rotate(${guideArrowDeg.toFixed(1)}deg)`;
    }
    if (guideArrowWrap) {
      guideArrowWrap.className = `guide-arrow-wrap mode-${modeTag}`;
    }
    if (guideArrowText) {
      guideArrowText.textContent = `${label} · ${dist}m`;
    }
  }

  function updateHud() {
    const L = curLayer();
    stageBadge.textContent = stage.name;
    layerBadge.textContent = layerIndex === 0 ? 'FLOOR 1' : 'FLOOR 2 ☁️';
    layerBadge.classList.toggle('sky-layer', layerIndex === 1);
    minimapLabel.textContent = layerIndex === 0 ? 'FLOOR 1 MAP' : 'FLOOR 2 MAP';

    const lowHpBar = player.hp <= 2;
    let hpHtml = '<span class="hp-heart">❤️</span>';
    for (let i = 0; i < player.maxHp; i++) {
      hpHtml += `<span class="hp-pip${i >= player.hp ? ' empty' : (lowHpBar ? ' low' : '')}"></span>`;
    }
    heartsRow.innerHTML = hpHtml;
    shieldBadge.classList.toggle('hidden', player.shield <= 0);
    shieldVal.textContent = String(player.shield);
    turboBadge.classList.toggle('hidden', player.turboTimer <= 0);
    turboVal.textContent = `${Math.ceil(player.turboTimer)}s`;
    if (freezeBadge && freezeVal) {
      const floorFreeze = enemies.reduce((mx, e) => (!e.cheered && e.layer === layerIndex ? Math.max(mx, e.freezeTimer || 0) : mx), 0);
      freezeBadge.classList.toggle('hidden', floorFreeze <= 0);
      freezeVal.textContent = `${Math.ceil(floorFreeze)}s`;
    }
    scoreVal.textContent = String(score);

    const primaryBots = getMainBots();
    const kodCount = primaryBots.filter((e) => e.cheered).length;
    cheeredVal.textContent = `${kodCount}/${primaryBots.length}`;

    if (chestsVal) {
      const ch = getChestCounts();
      chestsVal.textContent = `${ch.opened}/${ch.total}`;
    }

    if (secretsVal) {
      const sec = getSecretCounts();
      secretsVal.textContent = `${sec.found}/${sec.total}`;
    }

    updatePetHud();

    if (!portal.unlocked) {
      const remAll = primaryBots.filter((e) => !e.cheered);
      const remF1 = remAll.filter((e) => e.layer === 0).length;
      const remF2 = remAll.filter((e) => e.layer === 1).length;
      if (layerIndex === 0 && remF1 === 0 && remF2 > 0) {
        objectiveText.textContent = `🔼 Floor 1 Clear! Ride Blue Lift to Floor 2 (${remF2} left)`;
      } else if (layerIndex === 1 && remF2 === 0 && remF1 > 0) {
        objectiveText.textContent = `🔽 Floor 2 Clear! Ride Purple Lift to Floor 1 (${remF1} left)`;
      } else if (layerIndex === 0 && remF2 > 0) {
        objectiveText.textContent = `🎯 Blast ${remF1} Monsters here (+${remF2} on Floor 2 🔼)`;
      } else {
        objectiveText.textContent = `🎯 Blast ${remAll.length} more ${remAll.length === 1 ? 'Monster' : 'Monsters'}`;
      }
    } else {
      objectiveText.textContent = layerIndex === 0
        ? '🏁 ALL CLEAR! Follow Big Arrow to Gold Exit!'
        : '🔽 ALL CLEAR! Ride Purple Lift down to Exit!';
    }

    const boss = enemies.find((e) => e.isBoss && !e.cheered);
    if (boss && layerIndex === boss.layer) {
      bossBarWrap.classList.remove('hidden');
      const phaseTag = boss.bossPhase === 3 ? 'PHASE 3: MELTDOWN!' : boss.bossPhase === 2 ? 'PHASE 2: DRONE SWARM!' : 'PHASE 1';
      bossNameEl.textContent = `👑 OVERLORD MEGA-BOT (${phaseTag})`;
      bossBarFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    } else {
      bossBarWrap.classList.add('hidden');
    }
  }

  function loadStage(idx, resetWeapons = false, isRetry = false) {
    stageIndex = idx;
    stage = STAGES[stageIndex];
    layerIndex = 0;
    reinforcementsSpawned = false;
    actionGraceTimer = 0.7;
    freezeTimer = 0;
    waterfallDiscovered = false;
    coachFlags = {};
    nearbyWildAnimal = null;
    guideArrowDeg = 0;
    toastTimer = 0;
    if (unlockToast) unlockToast.classList.add('hidden');
    if (petPromptEl) petPromptEl.classList.add('hidden');
    crosshairPopTimer = 0;
    crosshairCritTimer = 0;
    crosshair.classList.remove('hit-pop', 'crit-pop');
    audio.setPaused(false);

    layersState = stage.layers.map((l) => {
      const wz = l.waterfallZone ? { ...l.waterfallZone } : null;
      return {
        name: l.name,
        horizonRatio: l.horizonRatio,
        floorA: l.floorA,
        floorB: l.floorB,
        waterfallZone: wz,
        map: cloneMap(l.map),
        heightMap: l.heightMap ? cloneMap(l.heightMap) : l.map.map((row) => row.map(() => 0)),
        biomeMap: l.biomeMap ? cloneMap(l.biomeMap) : l.map.map((row) => row.map(() => 'g')),
        ziplines: (l.ziplines || []).map((z) => ({ ...z })),
        teleporters: (l.teleporters || []).map((t) => ({ ...t })),
        jumpPads: (l.jumpPads || []).map((j) => ({ ...j, kind: 'jumppad' })),
        powerups: (l.powerups || []).map((p) => ({ ...p, collected: false })),
        drops: [], // Randomized monster & chest loot drops popped on this floor!
        chests: (l.chests || []).map((ch) => ({
          ...ch,
          kind: 'chest',
          opened: false,
        })),
        wildAnimals: (l.wildAnimals || []).map((w, wi) => {
          const spec = PET_SPECIES[w.species] || PET_SPECIES.pup;
          const inCove = Boolean(wz && w.x >= wz.minX && w.x <= wz.maxX && w.y >= wz.minY && w.y <= wz.maxY);
          return {
            ...spec,
            species: w.species,
            x: w.x,
            y: w.y,
            homeX: w.x,
            homeY: w.y,
            inWaterfallCove: inCove,
            tamed: false,
            level: 1,
            bobOffset: wi * 1.4 + Math.random() * 2,
            wanderAngle: Math.random() * Math.PI * 2,
            wanderTimer: 1.2 + Math.random() * 1.5,
            swapCooldown: 0,
          };
        }),
        barrels: (l.barrels || []).map((b) => ({
          ...b,
          kind: 'barrel',
          exploded: false,
          fuseTimer: 0,
          chainDepth: 0,
          slideVx: 0,
          slideVy: 0,
          slideTimer: 0,
        })),
        pinatas: (l.pinatas || []).map((p) => ({
          ...p,
          kind: 'pinata',
          hp: 2,
          maxHp: 2,
          smashed: false,
          hitFlash: 0,
        })),
        secrets: (l.secrets || []).map((s) => ({
          ...s,
          kind: 'secret_duck',
          collected: false,
        })),
        scenicProps: (l.scenicProps || []).map((p) => ({ ...p })),
        cupcakes: (l.cupcakes || []).map((c) => ({ ...c, kind: 'hp_cell', collected: false })),
      };
    });

    if (resetWeapons) {
      currentWeaponIdx = 0;
      maxPets = 1;
      pets = [];
      pendingPetBonusLevel = 0;
      stageStartMaxPets = 1;
      stageStartPets = [];
      stageStartPendingPetLevel = 0;
    } else if (isRetry) {
      score = stageStartScore;
      maxPets = stageStartMaxPets;
      pets = stageStartPets.map((p) => ({ ...p }));
      pendingPetBonusLevel = stageStartPendingPetLevel;
    } else {
      stageStartScore = score;
      stageStartMaxPets = maxPets;
      stageStartPets = pets.map((p) => ({ ...p }));
      stageStartPendingPetLevel = pendingPetBonusLevel;
    }

    player.x = stage.startPos.x;
    player.y = stage.startPos.y;
    player.angle = stage.startPos.angle;
    player.hp = player.maxHp;
    player.shield = 1;
    player.turboTimer = 0;
    player.invuln = 0;
    player.bonkShake = 0;
    player.camShake = 0;
    player.warpFlash = 0;
    player.warpLabel = '';
    player.warpSub = '';
    player.waterSplash = 0;
    player.inWaterfall = false;
    player.freezeFlash = 0;
    player.dashFlash = 0;
    player.dashCooldown = 0;
    player.teleportCooldown = 0;
    player.terrainZ = getTerrainHeight(player.x, player.y, 0);
    player.waterStepTimer = 0;
    player.lavaBounceTimer = 0;
    player.jumpZ = 0;
    player.jumpVz = 0;
    player.launchVx = 0;
    player.launchVy = 0;
    player.strafeRoll = 0;
    player.isMoving = false;
    player.zipline = null;
    player.ziplineCooldown = 0;
    player.ziplineTickTimer = 0;
    updateCamera(1.0, true);
    syncCameraButtons();

    // Bring your loyal Pet Pack right in front of you into the new world!
    placePetsNearPlayer(0);

    equipAnim = 0.6;
    minigunHeat = 0;
    kickCooldown = 0;
    kickAnim = 0;
    hitStopTimer = 0;
    if (skillshotFeed) skillshotFeed.innerHTML = '';

    giftBox = stage.giftBox ? { ...stage.giftBox, kind: 'gift', collected: false } : null;
    portal = { ...stage.portal, kind: 'portal', unlocked: false };

    enemies = stage.enemies.map((e, i) => makeRuntimeEnemy(e, i));

    if (chkSwarm && chkSwarm.checked && stage.reinforcements) {
      reinforcementsSpawned = true;
      stage.reinforcements.forEach((re, ri) => {
        enemies.push(makeRuntimeEnemy(re, enemies.length + ri));
      });
    }

    projectiles = [];
    particles = [];
    beams = [];
    shockwaves = [];
    damageArcs = [];
    floatTexts = [];
    combo = 0;
    comboTimer = 0;
    comboBanner.classList.add('hidden');
    clearInputs();

    buildWeaponsBar();
    updateHud();
    updateCompass(1.0);
    showMascot(stage.mascotIntro, 6.5);
    audio.startMusic(stageIndex, stageIndex === 2);
  }

  function teleportPlayer(tp) {
    const goingUp = tp.targetLayer > layerIndex;
    layerIndex = tp.targetLayer;
    player.x = tp.targetX;
    player.y = tp.targetY;
    player.angle = tp.targetAngle;
    player.teleportCooldown = 2.0;
    player.invuln = Math.max(player.invuln, 1.8); // Safe landing shield guaranteed!
    player.terrainZ = getTerrainHeight(player.x, player.y, layerIndex);
    player.waterStepTimer = 0;
    player.lavaBounceTimer = 0;
    player.jumpZ = 0;
    player.jumpVz = 0;
    player.bonkShake = 0;
    player.zipline = null;
    player.ziplineCooldown = 0.6;
    player.ziplineTickTimer = 0;
    player.isMoving = false;
    updateCamera(1.0, true);
    player.warpFlash = 1.0;
    player.warpColor = goingUp ? '#22d3ee' : '#a855f7';
    player.warpLabel = goingUp ? `⬆️ TELEPORTED TO ${curLayer().name}!` : `⬇️ TELEPORTED TO ${curLayer().name}!`;
    player.warpSub = goingUp
      ? '🛡️ Safe Landing Shield ON! Your Guarding Pets warped up too — explore & blast Floor 2!'
      : '🛡️ Safe Landing Shield ON! Follow the Big Arrow for Monsters, Chests & the Gold Exit!';
    player.launchVx = 0;
    player.launchVy = 0;
    player.waterSplash = 0;
    player.inWaterfall = false;
    freezeTimer = enemies.reduce((mx, e) => (!e.cheered && e.layer === layerIndex ? Math.max(mx, e.freezeTimer || 0) : mx), 0);
    projectiles = [];
    particles = [];
    beams = [];
    shockwaves = [];
    damageArcs = [];
    floatTexts = [];

    // Bring your entire Animal Companion Pet Pack along across the Sky Lift!
    placePetsNearPlayer(layerIndex);

    // Push any enemy within 3.2 tiles of landing pad safely outward so kids never warp into a monster!
    for (const e of enemies) {
      if (e.cheered || e.layer !== layerIndex) continue;
      const dx = e.x - player.x;
      const dy = e.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 3.2) {
        const ang = dist > 0.05 ? Math.atan2(dy, dx) : Math.PI / 2;
        const pushStep = (3.4 - dist) / 8;
        for (let k = 0; k < 8; k++) {
          const nx = e.x + Math.cos(ang) * pushStep;
          const ny = e.y + Math.sin(ang) * pushStep;
          if (!isEnemyWall(nx + Math.sign(Math.cos(ang)) * 0.4, e.y, layerIndex)) e.x = nx;
          if (!isEnemyWall(e.x, ny + Math.sign(Math.sin(ang)) * 0.4, layerIndex)) e.y = ny;
        }
      }
    }

    audio.playTeleport(goingUp);
    spawnParticles(player.x + Math.cos(player.angle) * 1.5, player.y + Math.sin(player.angle) * 1.5, ['#38bdf8', '#facc15', '#a855f7', '#4ade80'], 28);

    if (goingUp) {
      showToast(`⬆️ ARRIVED ON ${curLayer().name}!`, 2.6);
      if (!coachFlags.visitedSkyDeck) {
        coachFlags.visitedSkyDeck = true;
        showMascot('☁️ WELCOME TO FLOOR 2! Your Guarding Pets warped up too! Explore the Sky Chest, wild animals & monsters, then ride the Purple Lift back!', 6.2);
      }
    } else {
      showToast(`⬇️ BACK ON ${curLayer().name}!`, 2.4);
    }

    updateHud();
    updateCompass(1.0);
  }

  // Randomized 7-Type Adventure Loot Dropper (includes 🎒 Pack +1, 🍖 Pet Upgrades & 🌟 Mega Stars!)
  function spawnRandomDrop(x, y, lIdx = layerIndex, forcedKind = null, allowWaterfall = false, pickupDelay = 0) {
    const L = layersState[lIdx];
    if (!L) return;
    // Cap active ground drops per floor at 18 so the arena stays crisp & performant
    const activeDrops = L.drops.filter((d) => !d.collected);
    if (activeDrops.length >= 18) {
      const oldest = activeDrops[0];
      if (oldest) oldest.collected = true;
    }

    const wallFn = allowWaterfall ? isWall : isEnemyWall;
    const isBlockedDrop = (px, py) => wallFn(px, py, lIdx) || getCellBiome(Math.floor(px), Math.floor(py), lIdx) === 'l';
    let dx = x;
    let dy = y;
    if (isBlockedDrop(dx, dy)) {
      const offsets = [[0.45, 0], [-0.45, 0], [0, 0.45], [0, -0.45], [0.45, 0.45], [-0.45, -0.45]];
      for (const [ox, oy] of offsets) {
        if (!isBlockedDrop(x + ox, y + oy)) { dx = x + ox; dy = y + oy; break; }
      }
      if (isBlockedDrop(dx, dy)) {
        const safe = findNearestSafeGround(x, y, lIdx);
        if (safe && !isBlockedDrop(safe.x, safe.y)) {
          dx = safe.x;
          dy = safe.y;
        } else {
          return;
        }
      }
    }
    for (const tp of (L.teleporters || [])) {
      if (Math.hypot(tp.x - dx, tp.y - dy) < 1.1) {
        const ang = Math.atan2(dy - tp.y, dx - tp.x);
        const nx = tp.x + Math.cos(ang) * 1.25;
        const ny = tp.y + Math.sin(ang) * 1.25;
        if (!isBlockedDrop(nx, ny)) { dx = nx; dy = ny; }
      }
    }

    let kind = forcedKind;
    if (!kind) {
      const canExpandPack = maxPets < 5;
      const canUpgradePet = pets.length === 0 || pets.some((p) => p.level < 5);
      const r = Math.random();
      if (player.hp <= 3) {
        if (r < 0.34) kind = 'hp_cell';
        else if (r < 0.49 && canExpandPack) kind = 'pack_up';
        else if (r < 0.64 && canUpgradePet) kind = 'pet_upgrade';
        else if (r < 0.76) kind = 'shield';
        else if (r < 0.86) kind = 'freeze';
        else if (r < 0.94) kind = 'turbo';
        else kind = 'mega_star';
      } else {
        if (r < 0.21 && canExpandPack) kind = 'pack_up';
        else if (r < 0.43 && canUpgradePet) kind = 'pet_upgrade';
        else if (r < 0.56) kind = 'hp_cell';
        else if (r < 0.68) kind = 'shield';
        else if (r < 0.80) kind = 'freeze';
        else if (r < 0.90) kind = 'turbo';
        else kind = 'mega_star';
      }
    }

    L.drops.push({
      kind,
      x: dx,
      y: dy,
      z: 0.28,
      vz: 3.6,
      pickupDelay,
      collected: false,
      isDrop: true,
    });

    if (!coachFlags.firstDrop && lIdx === layerIndex) {
      coachFlags.firstDrop = true;
      showMascot('🎁 LOOT DROP! Grab 🎒 Pack +1 (up to 5 pets!), 🍖 Pet Upgrades, ❤️ Health, 🛡️ Shields & ❄️ Freeze Orbs — walk near them or let your Pet fetch them!', 6.4);
    }
  }

  function collectLoot(item) {
    if (!item || item.collected) return;
    item.collected = true;
    const k = item.kind;
    if (k === 'hp_cell' || k === 'cupcake') {
      const heal = player.hp <= 2 ? 2 : 1;
      player.hp = Math.min(player.maxHp, player.hp + heal);
      score += 50;
      audio.playPickup();
      spawnParticles(item.x, item.y, ['#22c55e', '#4ade80', '#ffffff'], 18);
      spawnFloatText(item.x, item.y, `❤️ +${heal} HP!`, '#4ade80');
    } else if (k === 'shield') {
      player.shield = Math.min(4, player.shield + (item.isDrop ? 1 : 2));
      score += 100;
      audio.playPowerup();
      spawnParticles(item.x, item.y, ['#38bdf8', '#bae6fd', '#ffffff'], 24);
      showToast(`🛡️ PLASMA SHIELD +${item.isDrop ? 1 : 2}!`, 2.2);
      spawnFloatText(item.x, item.y, '🛡️ SHIELD UP!', '#38bdf8');
    } else if (k === 'turbo') {
      player.turboTimer = Math.max(player.turboTimer, item.isDrop ? 10.0 : 14.0);
      score += 150;
      audio.playPowerup();
      spawnParticles(item.x, item.y, ['#f97316', '#facc15', '#ffffff'], 26);
      showToast('🔥 2x POWER OVERDRIVE! SUPER FAST SHOTS!', 2.8);
      spawnFloatText(item.x, item.y, '🔥 2x POWER!', '#facc15');
      buildWeaponsBar();
    } else if (k === 'freeze') {
      audio.playFreeze();
      player.freezeFlash = 0.85;
      freezeTimer = Math.max(freezeTimer, 5.0);
      score += 150;
      spawnShockwave(item.x, item.y, 2.8, '#22d3ee', 0.45);
      spawnParticles(item.x, item.y, ['#67e8f9', '#38bdf8', '#ffffff'], 34);
      let frozenCount = 0;
      for (const e of enemies) {
        if (!e.cheered && e.layer === layerIndex) {
          e.freezeTimer = Math.max(e.freezeTimer, e.isBoss ? 3.2 : 5.0);
          e.chargeTimer = 0;
          e.sneezeWindup = 0;
          e.burstLeft = 0;
          frozenCount++;
        }
      }
      showToast(`❄️ FREEZE BLAST! ${frozenCount} MONSTERS FROZEN SOLID!`, 3.0);
      pushSkillshot('❄️ FREEZE BLAST! +150', 0, 'crit');
      if (!coachFlags.firstFreeze) {
        coachFlags.firstFreeze = true;
        showMascot('❄️ AWESOME! Freeze Orbs lock every monster on this floor in ice blocks — blast them while they cannot move!', 5.8);
      }
    } else if (k === 'pack_up') {
      if (maxPets < 5) {
        maxPets = Math.min(5, maxPets + 1);
        score += 200;
        audio.playPackExpand();
        spawnShockwave(item.x, item.y, 1.85, '#38bdf8', 0.4);
        spawnParticles(item.x, item.y, ['#38bdf8', '#facc15', '#4ade80', '#ffffff'], 32);
        spawnFloatText(item.x, item.y, `🎒 PACK ${maxPets}/5!`, '#38bdf8');
        showToast(`🎒 PACK EXPANDED! YOU CAN NOW KEEP ${maxPets}/5 PETS!`, 3.4);
        pushSkillshot(`🎒 PACK SIZE ${maxPets}/5! +200`, 0, 'secret');
        if (!coachFlags.firstPackUp) {
          coachFlags.firstPackUp = true;
          showMascot(`🎒 SWEET! Your Pet Pack grew to ${maxPets}/5 slots! Walk up to another wild animal (pink diamonds on the Big Map) to grow your squad!`, 6.4);
        }
      } else {
        // Pack already at 5/5 max — convert into a bonus Pet Upgrade + big score reward!
        score += 300;
        audio.playPetUpgrade();
        pets.forEach((p) => {
          p.level = Math.min(5, p.level + 1);
          spawnFloatText(p.x, p.y, `⬆️ LV.${p.level}!`, '#facc15');
        });
        spawnParticles(item.x, item.y, ['#facc15', '#ec4899', '#38bdf8', '#ffffff'], 34);
        showToast('🎒 MAX PACK (5/5)! BONUS PET UPGRADE + 300 PTS!', 3.0);
        pushSkillshot('👑 MAX PACK BONUS! +300', 0, 'secret');
      }
    } else if (k === 'pet_upgrade') {
      score += 200;
      audio.playPetUpgrade();
      spawnShockwave(item.x, item.y, 2.0, '#ec4899', 0.42);
      spawnParticles(item.x, item.y, ['#ec4899', '#facc15', '#38bdf8', '#ffffff'], 34);
      if (pets.length > 0) {
        let topLvl = 1;
        let upgradedAny = false;
        pets.forEach((p) => {
          if (p.level < 5) {
            p.level++;
            upgradedAny = true;
          }
          topLvl = Math.max(topLvl, p.level);
          spawnParticles(p.x, p.y, ['#facc15', '#ec4899', '#ffffff'], 16);
          spawnFloatText(p.x, p.y, p.level >= 3 ? `👑 LV.${p.level}!` : `⬆️ LV.${p.level}!`, '#facc15');
        });
        showToast(
          upgradedAny
            ? `🍖 PET PACK UPGRADED! FASTER & STRONGER SHOTS (LV.${topLvl}/5)!`
            : '👑 PET PACK AT MAX LV.5! +200 BONUS SCORE!',
          3.4
        );
        pushSkillshot(`🍖 PETS LV.${topLvl}/5! +200`, 0, 'crit');
        if (!coachFlags.firstPetUp) {
          coachFlags.firstPetUp = true;
          showMascot('🍖 POWER UP! Upgraded Pets grow bigger, shoot faster, hit harder & earn a Golden Crown at Lv.3!', 6.4);
        }
      } else {
        pendingPetBonusLevel = Math.min(4, pendingPetBonusLevel + 1);
        showToast(`🍖 PET BOOST SAVED! YOUR FIRST PET STARTS AT LV.${1 + pendingPetBonusLevel}!`, 3.2);
        spawnFloatText(item.x, item.y, '🍖 PET BOOST SAVED!', '#ec4899');
        pushSkillshot('🍖 PET BOOST +200', 0, 'secret');
      }
    } else if (k === 'mega_star') {
      score += 250;
      player.dashCooldown = 0;
      kickCooldown = 0;
      audio.playSecretDuck();
      spawnParticles(item.x, item.y, ['#facc15', '#ec4899', '#38bdf8', '#ffffff'], 30);
      showToast('🌟 +250 MEGA STAR! DASH & KICK INSTANTLY READY!', 2.4);
      spawnFloatText(item.x, item.y, '🌟 +250 STAR!', '#facc15');
    }
    updateHud();
  }

  function spawnParticles(x, y, colors, count = 14) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.5 + Math.random() * 3.6;
      particles.push({
        x,
        y,
        z: (Math.random() - 0.5) * 0.45,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        vz: 1.4 + Math.random() * 2.4,
        color: colors[i % colors.length],
        size: 6 + Math.random() * 9,
        life: 0.4 + Math.random() * 0.38,
        maxLife: 0.78,
      });
    }
  }

  function spawnFloatText(x, y, text, color = '#facc15') {
    floatTexts.push({
      x,
      y,
      text,
      color,
      life: 0.95,
      maxLife: 0.95,
      zOffset: 0,
    });
  }

  function alertCritter(c, alertPack = true) {
    if (c.critterAggro || c.cheered) return;
    c.critterAggro = true;
    c.awake = true;
    audio.playCritterAggro(c.kind);
    const shouts = {
      pig: 'CHARGE! 🐗',
      bee: 'BZZZT! 🐝',
      wolf: 'PACK ATTACK! 🐺',
      spider: 'AMBUSH! 🕷️',
      llama: 'PLASMA SPIT! 🦙',
      creeper: 'PRIMED! 💣',
    };
    spawnFloatText(c.x, c.y, shouts[c.kind] || 'ALERT!', '#f97316');

    if (alertPack && c.kind === 'wolf') {
      for (const mate of enemies) {
        if (mate !== c && mate.layer === c.layer && mate.kind === 'wolf' && !mate.cheered && !mate.critterAggro) {
          if (Math.hypot(mate.x - c.x, mate.y - c.y) < 8.5) alertCritter(mate, false);
        }
      }
    }
  }

  function findAimTarget() {
    let bestTarget = null;
    let bestDelta = 0.13;
    const L = curLayer();
    const targets = [
      ...enemies.filter((e) => !e.cheered && e.layer === layerIndex),
      ...(L.barrels || []).filter((b) => !b.exploded),
      ...(L.pinatas || []).filter((p) => !p.smashed),
    ];
    for (const t of targets) {
      const dx = t.x - player.x;
      const dy = t.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 16.5 && hasLineOfSight(player.x, player.y, t.x, t.y, layerIndex)) {
        let diff = Math.atan2(dy, dx) - player.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) < bestDelta) {
          bestDelta = Math.abs(diff);
          bestTarget = t;
        }
      }
    }
    return bestTarget;
  }

  // Instant Hitscan Piercing Shock-Railgun with Crackling 3D Electric Beam!
  function fireRailgunBeam(aimAngle, dmgScale) {
    const stepLen = 0.2;
    let ex = player.x;
    let ey = player.y;
    const hitSet = new Set();
    const L = curLayer();
    const baseDmg = Math.round(WEAPONS[currentWeaponIdx].damage * dmgScale);

    for (let s = 0; s < 142; s++) {
      const nx = ex + Math.cos(aimAngle) * stepLen;
      const ny = ey + Math.sin(aimAngle) * stepLen;
      if (isWall(nx, ny)) break;
      ex = nx;
      ey = ny;

      for (const b of (L.barrels || [])) {
        if (!b.exploded && Math.hypot(b.x - ex, b.y - ey) < 0.72) explodeBarrel(b, 0, false);
      }
      for (const pn of (L.pinatas || [])) {
        if (!pn.smashed && Math.hypot(pn.x - ex, pn.y - ey) < 0.72) hitPinata(pn, 2);
      }
      for (const dk of (L.secrets || [])) {
        if (!dk.collected && (!isInsideWaterfallZone(dk, L) || waterfallDiscovered) && Math.hypot(dk.x - ex, dk.y - ey) < 0.7) collectSecret(dk);
      }
      for (const e of enemies.slice()) {
        if (e.cheered || e.layer !== layerIndex || hitSet.has(e)) continue;
        const hitRad = e.isBoss ? 1.05 : 0.72;
        if (Math.hypot(e.x - ex, e.y - ey) < hitRad) {
          hitSet.add(e);
          hitEnemy(e, {
            damage: baseDmg,
            kind: 'railgun',
            vx: Math.cos(aimAngle) * 14,
            vy: Math.sin(aimAngle) * 14,
            knockback: 0.9,
            word: '⚡ MEGA-ZAP!',
          });
        }
      }
    }

    // Offset visual start slightly right-handed from muzzle (clamped to impact distance if point-blank)
    const hitDist = Math.hypot(ex - player.x, ey - player.y);
    const muzzleDist = Math.min(0.55, hitDist * 0.6);
    const muzzleX = player.x + Math.cos(aimAngle) * muzzleDist - Math.sin(aimAngle) * 0.14;
    const muzzleY = player.y + Math.sin(aimAngle) * muzzleDist + Math.cos(aimAngle) * 0.14;
    const airLift = player.jumpZ * 0.44;
    spawnBeam(muzzleX, muzzleY, ex, ey, '#a855f7', '#38bdf8', 9, 0.3, airLift);
    spawnParticles(ex, ey, ['#38bdf8', '#a855f7', '#ffffff'], 16);
    if (hitSet.size >= 2) {
      triggerHitStop(0.042);
      pushSkillshot(`⚡ LINE-UP ZAP x${hitSet.size}! +200`, 200, 'crit');
    }
  }

  function fireWeapon() {
    if (weaponCooldown > 0 || mode !== 'playing') return;
    const wp = WEAPONS[currentWeaponIdx];
    const turboMult = player.turboTimer > 0 ? 0.55 : 1.0;
    weaponCooldown = wp.cooldown * turboMult;
    weaponRecoil = 1.0;
    muzzleFlash = 1.0;
    audio.playWeapon(wp.id);

    if (wp.id === 'minigun') {
      minigunHeat = Math.min(1.0, minigunHeat + 0.14);
    }
    if (wp.id === 'shotgun' || wp.id === 'rocket' || wp.id === 'railgun' || wp.id === 'bfg') {
      player.camShake = Math.max(player.camShake, wp.id === 'bfg' ? 0.55 : 0.3);
    }

    let aimAngle = player.angle;
    const target = findAimTarget();
    if (target) {
      aimAngle = Math.atan2(target.y - player.y, target.x - player.x);
    }

    const dmgScale = player.turboTimer > 0 ? 1.3 : 1.0;
    const airLift = player.jumpZ * 0.44;

    // Instant piercing lightning beam for Shock-Railgun!
    if (wp.pierce) {
      fireRailgunBeam(aimAngle, dmgScale);
      return;
    }

    if (wp.twin) {
      const px = -Math.sin(aimAngle) * 0.14;
      const py = Math.cos(aimAngle) * 0.14;
      [-1, 1].forEach((side) => {
        projectiles.push({
          fromPlayer: true,
          kind: wp.id,
          x: player.x + Math.cos(aimAngle) * 0.4 + px * side,
          y: player.y + Math.sin(aimAngle) * 0.4 + py * side,
          z: 0,
          airZ: airLift,
          vz: 0,
          vx: Math.cos(aimAngle) * wp.speed,
          vy: Math.sin(aimAngle) * wp.speed,
          damage: Math.round(wp.damage * dmgScale),
          knockback: wp.knockback || 0.25,
          word: wp.word,
          bouncesLeft: 0,
          bouncesDone: 0,
          life: 2.2,
        });
      });
      return;
    }

    const spreadCount = wp.spread || 1;
    const step = wp.spreadStep || 0.08;
    const mid = (spreadCount - 1) / 2;
    for (let i = 0; i < spreadCount; i++) {
      const jit = wp.jitter ? (Math.random() - 0.5) * wp.jitter : 0;
      const offset = (spreadCount === 1 ? 0 : (i - mid) * step) + jit;
      const ang = aimAngle + offset;
      projectiles.push({
        fromPlayer: true,
        kind: wp.id,
        x: player.x + Math.cos(ang) * 0.4,
        y: player.y + Math.sin(ang) * 0.4,
        z: wp.id === 'cluster' ? 0.05 : 0,
        airZ: airLift,
        vz: wp.id === 'cluster' ? 2.6 : 0,
        vx: Math.cos(ang) * wp.speed,
        vy: Math.sin(ang) * wp.speed,
        damage: Math.round(wp.damage * dmgScale),
        splash: wp.splash || 0,
        splashDamage: Math.round((wp.splashDamage || 0) * dmgScale),
        clusters: wp.clusters || 0,
        bfgZap: Boolean(wp.bfgZap),
        zapTick: 0.08,
        trailTick: 0.03,
        knockback: wp.knockback || 0.3,
        word: wp.word,
        bouncesLeft: wp.bounces || 0,
        bouncesDone: 0,
        life: wp.id === 'bfg' ? 4.2 : 2.8,
      });
    }
  }

  function doTurboDash() {
    if (mode !== 'playing' || player.dashCooldown > 0 || player.zipline) return;
    player.dashCooldown = 0.85;
    player.dashFlash = 1.0;
    player.invuln = Math.max(player.invuln, 0.25);
    audio.playDash();

    let dx = 0;
    let dy = 0;
    if (keys['KeyW'] || keys['ArrowUp']) { dx += Math.cos(player.angle); dy += Math.sin(player.angle); }
    if (keys['KeyS'] || keys['ArrowDown']) { dx -= Math.cos(player.angle); dy -= Math.sin(player.angle); }
    if (keys['KeyA']) { dx += Math.cos(player.angle - Math.PI / 2); dy += Math.sin(player.angle - Math.PI / 2); }
    if (keys['KeyD']) { dx += Math.cos(player.angle + Math.PI / 2); dy += Math.sin(player.angle + Math.PI / 2); }
    const len = Math.hypot(dx, dy);
    if (len > 0.01) {
      player.launchVx = (dx / len) * 14.5;
      player.launchVy = (dy / len) * 14.5;
    } else {
      player.launchVx = Math.cos(player.angle) * 14.5;
      player.launchVy = Math.sin(player.angle) * 14.5;
    }
  }

  function doCartoonHop() {
    if (mode !== 'playing') return;
    if (player.zipline) {
      const gx = Math.floor(player.x);
      const gy = Math.floor(player.y);
      const pad = 0.26;
      const wallBlocked =
        isWall(player.x, player.y) ||
        isWall(player.x + pad, player.y) ||
        isWall(player.x - pad, player.y) ||
        isWall(player.x, player.y + pad) ||
        isWall(player.x, player.y - pad);
      if (getCellBiome(gx, gy) === 'l') {
        showToast('🔥 WAIT UNTIL PAST THE MAGMA TO DROP OFF!', 1.5);
        return;
      }
      if (wallBlocked) {
        const safe = findNearestSafeGround(player.x, player.y, layerIndex);
        if (Math.hypot(safe.x - player.x, safe.y - player.y) < 1.35) {
          player.x = safe.x;
          player.y = safe.y;
        } else {
          showToast('🧱 WAIT UNTIL CLEAR OF WALL TO DROP OFF!', 1.4);
          return;
        }
      }
      player.zipline = null;
      player.ziplineCooldown = 0.9;
      player.invuln = Math.max(player.invuln, 0.55);
      player.jumpVz = 1.8;
      rescuePetsFromLava();
      audio.playZiplineLand();
      spawnParticles(player.x, player.y, ['#38bdf8', '#facc15', '#ffffff'], 16);
      showToast('🪂 ZIPLINE DROP-OFF!', 1.5);
      return;
    }
    if (player.jumpZ > 0.04) return;
    player.jumpVz = 5.1;
    audio.playTone(250, 560, 0.1, 'sawtooth', 0.09);
  }

  function detonateExplosion(x, y, radius, dmg, kind = 'rocket', directTarget = null) {
    audio.playRocketBoom();
    triggerHitStop(kind === 'bfg' ? 0.048 : 0.036);
    player.camShake = Math.max(player.camShake, kind === 'bfg' ? 1.0 : 0.72);
    const cols = kind === 'bfg'
      ? ['#4ade80', '#22c55e', '#fef08a', '#ffffff']
      : ['#ef4444', '#f97316', '#facc15', '#ffffff'];
    spawnParticles(x, y, cols, kind === 'bfg' ? 52 : 34);
    spawnShockwave(x, y, kind === 'bfg' ? 2.6 : 1.75, kind === 'bfg' ? '#4ade80' : '#f97316', 0.36);
    spawnFloatText(x, y, kind === 'bfg' ? '☢️ NOVA BLAST!!' : '💥 KABOOM!', kind === 'bfg' ? '#4ade80' : '#f97316');

    let multiHits = directTarget ? 1 : 0;
    for (const e of enemies.slice()) {
      if (e === directTarget || e.cheered || e.layer !== layerIndex) continue;
      const d = Math.hypot(e.x - x, e.y - y);
      if (d < radius && hasLineOfSight(x, y, e.x, e.y, layerIndex)) {
        multiHits++;
        const ang = Math.atan2(e.y - y, e.x - x);
        const falloff = Math.max(0.55, 1 - d / (radius * 1.4));
        hitEnemy(e, {
          damage: Math.round(dmg * falloff),
          kind,
          vx: Math.cos(ang) * 9,
          vy: Math.sin(ang) * 9,
          knockback: 1.15,
          word: 'BLASTED!',
          isSplash: true,
        });
      }
    }

    const L = curLayer();
    for (const b of (L.barrels || [])) {
      if (!b.exploded && b.fuseTimer <= 0 && Math.hypot(b.x - x, b.y - y) < radius + 0.5) b.fuseTimer = 0.1;
    }
    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed && Math.hypot(pn.x - x, pn.y - y) < radius) hitPinata(pn, 3);
    }

    if (kind === 'bfg' && multiHits >= 2) {
      pushSkillshot(`☢️ MEGA BLAST x${multiHits}! +250`, 250, 'crit');
    } else if (kind === 'mortar_parry' && multiHits >= 1) {
      pushSkillshot(`↩️ SHOT BOUNCE-BACK! +250`, 250, 'crit');
    } else if (multiHits >= 3) {
      pushSkillshot(`🚀 MULTI-BLAST x${multiHits}! +200`, 200, 'crit');
    }
  }

  function spawnClusterBomblets(x, y, count = 5) {
    for (let k = 0; k < count; k++) {
      const ang = (k / count) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 5.5 + Math.random() * 3.0;
      projectiles.push({
        fromPlayer: true,
        kind: 'cluster_mini',
        x,
        y,
        z: 0.15,
        vz: 3.4 + Math.random() * 1.4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        damage: 46,
        splash: 2.2,
        splashDamage: 44,
        knockback: 0.7,
        word: 'POP-BOOM!',
        bouncesLeft: 1,
        bouncesDone: 0,
        life: 0.52 + Math.random() * 0.18,
        explodeOnExpire: true,
      });
    }
  }

  function collectSecret(duck) {
    if (!duck || duck.collected) return;
    duck.collected = true;
    audio.playSecretDuck();
    triggerHitStop(0.035);
    spawnParticles(duck.x, duck.y, ['#facc15', '#f97316', '#38bdf8', '#ffffff'], 34);
    spawnFloatText(duck.x, duck.y, '🌟 SECRET STAR! +300', '#facc15');
    pushSkillshot('🌟 SECRET TREASURE STAR! +300', 300, 'secret');
    const sec = getSecretCounts();
    showToast(`🌟 SECRET TREASURE STAR FOUND! (${sec.found}/${sec.total})`, 2.8);
    updateHud();
  }

  function hitPinata(pinata, dmg = 1) {
    if (!pinata || pinata.smashed) return;
    pinata.hp -= dmg;
    pinata.hitFlash = 0.2;
    audio.playHitConfirm(combo, pinata.hp <= 0);
    triggerCrosshairPop(pinata.hp <= 0);
    spawnParticles(pinata.x, pinata.y, ['#facc15', '#f97316', '#38bdf8', '#ffffff'], 14);

    if (pinata.hp <= 0) {
      pinata.smashed = true;
      audio.playMegaPop();
      triggerHitStop(0.036);
      player.camShake = Math.max(player.camShake, 0.45);
      spawnShockwave(pinata.x, pinata.y, 1.35, '#facc15', 0.3);
      spawnParticles(pinata.x, pinata.y, ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#ffffff'], 38);
      spawnFloatText(pinata.x, pinata.y, '📦 LOOT CRATE SMASHED!', '#facc15');
      pushSkillshot('📦 LOOT CRATE! +150', 150, 'secret');

      // Pop 2 randomized loot items (1 Health Cell + 1 exciting Powerup/Freeze/Star)!
      const cx = !isEnemyWall(pinata.x + 0.38, pinata.y) ? pinata.x + 0.38 : pinata.x;
      const px = !isEnemyWall(pinata.x - 0.38, pinata.y) ? pinata.x - 0.38 : pinata.x;
      spawnRandomDrop(cx, pinata.y, layerIndex, 'hp_cell');
      const bonusPool = ['freeze', 'turbo', 'shield', 'mega_star'];
      spawnRandomDrop(px, pinata.y, layerIndex, bonusPool[Math.floor(Math.random() * bonusPool.length)]);
    } else {
      spawnFloatText(pinata.x, pinata.y, 'CRACK! 📦', '#facc15');
    }
  }

  function explodeBarrel(barrel, chainDepth = 0, isYeetStrike = false) {
    if (!barrel || barrel.exploded) return;
    barrel.exploded = true;
    barrel.fuseTimer = 0;
    barrel.slideTimer = 0;

    audio.playBarrelBoom();
    triggerHitStop(0.042);
    player.camShake = Math.max(player.camShake, 0.95);
    spawnShockwave(barrel.x, barrel.y, 2.1, '#ef4444', 0.38);
    spawnParticles(barrel.x, barrel.y, ['#ef4444', '#f97316', '#facc15', '#ffffff'], 46);
    spawnFloatText(barrel.x, barrel.y, chainDepth > 0 ? '💥 CHAIN BLAST!!' : '💥 BARREL BOOM!', '#ef4444');

    let hitCount = 0;
    for (const e of enemies.slice()) {
      if (e.cheered || e.layer !== layerIndex) continue;
      const dx = e.x - barrel.x;
      const dy = e.y - barrel.y;
      const d = Math.hypot(dx, dy);
      if (d < 3.9 && hasLineOfSight(barrel.x, barrel.y, e.x, e.y, layerIndex)) {
        hitCount++;
        const ang = Math.atan2(dy, dx);
        hitEnemy(e, {
          damage: 98,
          kind: 'barrel',
          vx: Math.cos(ang) * 10,
          vy: Math.sin(ang) * 10,
          knockback: 1.25,
          word: 'BLASTED! 💥',
          isSplash: true,
        });
      }
    }

    const L = curLayer();
    for (const other of (L.barrels || [])) {
      if (!other.exploded && other !== barrel && other.fuseTimer <= 0) {
        if (Math.hypot(other.x - barrel.x, other.y - barrel.y) < 4.2) {
          other.fuseTimer = 0.13;
          other.chainDepth = chainDepth + 1;
        }
      }
    }

    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed && Math.hypot(pn.x - barrel.x, pn.y - barrel.y) < 3.5) hitPinata(pn, 3);
    }

    if (isYeetStrike) pushSkillshot('🎳 BARREL STRIKE! +250', 250, 'crit');
    else if (chainDepth >= 1) pushSkillshot('💥 CHAIN DETONATION! +250', 250, 'crit');
    else if (hitCount >= 2) pushSkillshot(`🔥 MULTI-BLAST x${hitCount}! +200`, 200, 'crit');
    else if (hitCount === 1) pushSkillshot('💥 BARREL BOOM! +100', 100);
  }

  // Jet-Boosted Rocket-Boot Power Kick + Ultrakill Projectile Parry! (Right-Click / X)
  function doBoingKick() {
    if (mode !== 'playing' || kickCooldown > 0) return;
    kickCooldown = 0.48;
    kickAnim = 1.0;
    audio.playKick();
    player.camShake = Math.max(player.camShake, 0.3);

    const fdx = Math.cos(player.angle);
    const fdy = Math.sin(player.angle);
    const inFrontCone = (tx, ty, maxDist, maxCone = 0.74) => {
      const dx = tx - player.x;
      const dy = ty - player.y;
      const d = Math.hypot(dx, dy);
      if (d > maxDist) return false;
      let diff = Math.atan2(dy, dx) - player.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) >= maxCone) return false;
      return hasLineOfSight(player.x, player.y, tx, ty, layerIndex);
    };

    // 1. PARRY Enemy Plasma Bolts & Heavy Cannon-Bot Mortars!
    let parriedAny = false;
    for (const p of projectiles) {
      if (!p.fromPlayer && inFrontCone(p.x, p.y, 3.1, 0.88)) {
        p.fromPlayer = true;
        p.vx = fdx * 17.5;
        p.vy = fdy * 17.5;
        p.damage = p.kind === 'mortar' ? 115 : 85;
        if (p.kind === 'mortar') {
          p.splash = 3.2;
          p.splashDamage = 95;
          p.parriedMortar = true;
        }
        p.knockback = 1.3;
        p.word = 'BOUNCED BACK! ↩️';
        p.parried = true;
        p.life = 2.6;
        parriedAny = true;
        spawnParticles(p.x, p.y, ['#38bdf8', '#facc15', '#ffffff'], 22);
        spawnFloatText(p.x, p.y, '↩️ SHOT BOUNCED!!', '#38bdf8');
      }
    }
    if (parriedAny) {
      audio.playParry();
      triggerHitStop(0.045);
      pushSkillshot('↩️ RETURN TO SENDER! +200', 200, 'crit');
    }

    const L = curLayer();

    // 2. Kick Blast Barrels -> Explosive Barrel Bowling!
    for (const b of (L.barrels || [])) {
      if (!b.exploded && inFrontCone(b.x, b.y, 2.8)) {
        b.slideVx = fdx * 12.5;
        b.slideVy = fdy * 12.5;
        b.slideTimer = 0.45;
        b.kicked = true;
        spawnParticles(b.x, b.y, ['#facc15', '#f97316', '#ffffff'], 14);
        spawnFloatText(b.x, b.y, '🎳 BARREL LAUNCH!', '#facc15');
        audio.playHitConfirm(combo, false);
      }
    }

    // 3. 1-Kick Smash Supply Crates & Crack Open Mystery Chests!
    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed && inFrontCone(pn.x, pn.y, 2.8)) hitPinata(pn, 3);
    }
    for (const ch of (L.chests || [])) {
      if (!ch.opened && inFrontCone(ch.x, ch.y, 2.8)) openMysteryChest(ch);
    }

    // 4. Rocket-Kick Bots & Beasts!
    let yeetedCount = 0;
    for (const e of enemies.slice()) {
      if (e.cheered || e.layer !== layerIndex) continue;
      if (inFrontCone(e.x, e.y, e.isBoss ? 3.2 : 2.9)) {
        yeetedCount++;
        if (e.isCritter && !e.critterAggro) alertCritter(e, true);
        e.yeetVx = fdx * (e.isBoss ? 5.5 : 14.5);
        e.yeetVy = fdy * (e.isBoss ? 5.5 : 14.5);
        e.yeetTimer = e.isBoss ? 0.22 : 0.56;
        e.dizzyTimer = Math.max(e.dizzyTimer, e.isBoss ? 0.5 : 1.4);
        e.chargeTimer = 0; // Interrupt enemy charge!
        hitEnemy(e, {
          damage: 28,
          kind: 'kick',
          vx: fdx * 7,
          vy: fdy * 7,
          knockback: 0.45,
          word: '🥾 POWER KICK!',
        });
      }
    }
    if (yeetedCount > 0) {
      triggerHitStop(0.036);
      pushSkillshot(yeetedCount > 1 ? `🥾 MULTI-KICK x${yeetedCount}! +100` : '🥾 ROCKET KICK! +50', yeetedCount > 1 ? 100 : 50);
    }
  }

  function hitEnemy(enemy, proj) {
    if (enemy.cheered) return;
    if (enemy.isCritter && !enemy.critterAggro) alertCritter(enemy, true);

    if (!proj.isPetShot && proj.kind !== 'barrel' && proj.kind !== 'kick' && proj.kind !== 'sneeze' && proj.kind !== 'bfg_arc') {
      audio.playSplat(proj.kind);
    }

    const critChance = proj.isPetShot ? 0.12 : (player.turboTimer > 0 ? 0.28 : 0.16);
    const isCrit = proj.damage > 0 && !proj.isSplash && Math.random() < critChance;
    const critMult = isCrit ? 1.75 : 1.0;

    if (!proj.isPetShot && proj.damage > 0) audio.playHitConfirm(combo, isCrit);

    enemy.hp -= Math.round(proj.damage * critMult);
    enemy.hitFlash = 0.18;
    enemy.awake = true;
    if (enemy.sneezeWindup > 0) enemy.sneezeWindup = Math.min(1.45, enemy.sneezeWindup + 0.3);

    if (isCrit && !proj.isPetShot) {
      spawnParticles(enemy.x, enemy.y, ['#f43f5e', '#facc15', '#38bdf8', '#ffffff'], 18);
      spawnFloatText(enemy.x, enemy.y, '⚡ SUPER CRIT! ⚡', '#f43f5e');
      pushSkillshot('⚡ SUPER CRIT! +50', 50, 'crit');
    }

    if (!enemy.isBoss && !enemy.isCritter && !enemy.hatPopped && enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.hatPopped = true;
      audio.playHatPop();
      spawnParticles(enemy.x, enemy.y, ['#facc15', '#ef4444', '#38bdf8', '#ffffff'], 18);
      spawnFloatText(enemy.x, enemy.y, '🪖 ARMOR POPPED!', '#38bdf8');
      pushSkillshot('🪖 ARMOR POPPED! +75', 75);
    }

    const spd = Math.hypot(proj.vx || 0, proj.vy || 0) || 1;
    const kbAmt = (proj.knockback || 0.25) * (enemy.isBoss ? 0.28 : 1.0);
    const kbX = enemy.x + ((proj.vx || 0) / spd) * kbAmt;
    const kbY = enemy.y + ((proj.vy || 0) / spd) * kbAmt;
    if (!isEnemyWall(kbX + Math.sign(proj.vx || 0) * 0.35, enemy.y, enemy.layer)) enemy.x = kbX;
    if (!isEnemyWall(enemy.x, kbY + Math.sign(proj.vy || 0) * 0.35, enemy.layer)) enemy.y = kbY;

    // Boss 3-Phase Transitions!
    if (enemy.isBoss && enemy.hp > 0) {
      const ratio = enemy.hp / enemy.maxHp;
      if (enemy.bossPhase === 1 && ratio <= 0.66) {
        enemy.bossPhase = 2;
        audio.playBossPhase();
        triggerHitStop(0.045);
        player.camShake = Math.max(player.camShake, 0.8);
        showToast('👑 PHASE 2: DRONE SWARM DEPLOYED! ⚡', 3.0);
        showMascot('👑 Overlord Mega-Bot launched Mini-Drones & refilled Health Cells! Your Pet Pack has your back!', 5.5);
        const spawns = stage.bossSproutSpawns || [{ x: 13.5, y: 5.5 }, { x: 13.5, y: 11.5 }];
        spawns.forEach((sp, si) => {
          const drone = makeRuntimeEnemy({
            layer: 0, kind: 'sprout', name: `Drone-${si + 1}`,
            x: sp.x, y: sp.y, hp: 45, color: '#38bdf8', speed: 1.25, shoots: false, isSummon: true,
          }, enemies.length + si);
          enemies.push(drone);
          spawnShockwave(sp.x, sp.y, 1.1, '#38bdf8', 0.3);
        });
        layersState[0].cupcakes.forEach((c) => { c.collected = false; });
      } else if (enemy.bossPhase === 2 && ratio <= 0.33) {
        enemy.bossPhase = 3;
        enemy.speed = 1.3;
        audio.playBossPhase();
        triggerHitStop(0.048);
        player.camShake = Math.max(player.camShake, 0.85);
        showToast('🔥 PHASE 3: 4-WAY PLASMA MELTDOWN! FINISH IT! 💥', 3.0);
      }
    }

    if (!proj.isPetShot) triggerCrosshairPop(isCrit);

    spawnParticles(enemy.x, enemy.y, enemy.freezeTimer > 0 ? ['#67e8f9', '#e0f2fe', '#38bdf8', '#ffffff'] : ['#facc15', '#f97316', '#38bdf8', '#ffffff'], proj.isPetShot ? 8 : 12);
    if (!isCrit && proj.word) spawnFloatText(enemy.x, enemy.y, proj.word, proj.isPetShot ? '#4ade80' : '#facc15');

    if (enemy.hp <= 0) {
      const wasFrozen = enemy.freezeTimer > 0;
      enemy.cheered = true;
      enemy.dizzyTimer = 0;
      enemy.freezeTimer = 0;
      enemy.chargeTimer = 0;
      enemy.sneezeWindup = 0;
      enemy.yeetTimer = 0;

      if (enemy.isCritter) {
        audio.playCritterTamed();
        spawnParticles(enemy.x, enemy.y, wasFrozen ? ['#67e8f9', '#e0f2fe', '#38bdf8', '#ffffff'] : ['#f97316', '#facc15', '#38bdf8', '#ffffff'], 28);
        spawnFloatText(enemy.x, enemy.y, wasFrozen ? '❄️ ICE SHATTER! +150' : 'KO! +100 💥', wasFrozen ? '#67e8f9' : '#f97316');
        score += (wasFrozen ? 150 : 100) + combo * 25;
      } else {
        audio.playEnemyCheered();
        if (enemy.isBoss) spawnShockwave(enemy.x, enemy.y, 3.0, '#facc15', 0.55);
        spawnParticles(enemy.x, enemy.y, wasFrozen ? ['#67e8f9', '#e0f2fe', '#38bdf8', '#ffffff'] : ['#ef4444', '#facc15', '#38bdf8', '#4ade80', '#ffffff'], enemy.isBoss ? 64 : 32);
        const koLabel = enemy.isBoss
          ? 'MEGA-BOT SCRAPPED! 🏆'
          : (proj.isPetShot ? '🐾 PET ASSIST KO! 💥' : (wasFrozen ? '❄️ ICE SHATTER! 💥' : 'SCRAPPED! 💥'));
        spawnFloatText(enemy.x, enemy.y, koLabel, wasFrozen ? '#67e8f9' : '#4ade80');
        score += (enemy.isBoss ? 1200 : (wasFrozen ? 190 : 140)) + combo * 30;
        if (proj.isPetShot && !enemy.isBoss) {
          pushSkillshot('🐾 PET TEAMWORK KO! +75', 75, 'secret');
        }
      }

      if (wasFrozen && !enemy.isBoss) {
        pushSkillshot('❄️ ICE SHATTER KO! +50', 50, 'crit');
      }
      if (player.zipline && !proj.isPetShot && !enemy.isBoss) {
        pushSkillshot('🎢 AIR-ZIP KO! +150', 150, 'crit');
      }

      // Generous Random Loot Drops (includes 🎒 Pack +1 & 🍖 Pet Upgrades!)
      if (enemy.isBoss) {
        spawnRandomDrop(enemy.x - 0.5, enemy.y, enemy.layer, 'pet_upgrade');
        spawnRandomDrop(enemy.x + 0.5, enemy.y, enemy.layer, 'mega_star');
        spawnRandomDrop(enemy.x, enemy.y + 0.5, enemy.layer, 'hp_cell');
      } else if (!enemy.isSummon) {
        const dropChance = player.hp <= 3 ? 0.90 : 0.78;
        if (Math.random() < dropChance) {
          spawnRandomDrop(enemy.x, enemy.y, enemy.layer);
        }
      }

      combo++;
      comboTimer = 4.5;

      if (enemy.isBoss) {
        triggerHitStop(0.05);
        for (const sub of enemies) {
          if (sub.isSummon && !sub.cheered) {
            sub.cheered = true;
            spawnParticles(sub.x, sub.y, ['#facc15', '#38bdf8', '#ef4444'], 18);
          }
        }
      }

      if (combo >= 2) {
        comboBanner.textContent = `🔥 ${combo}x SUPER COMBO! 🔥`;
        comboBanner.classList.remove('hidden');
      }

      checkPortalUnlock(enemy);
      updateHud();
    } else if (enemy.isBoss) {
      updateHud();
    }
  }

  function fireEnemyVolley(e, dxE, dyE) {
    const baseAng = Math.atan2(dyE, dxE);
    let shots = [0];
    if (e.isBoss) {
      if (e.bossPhase >= 3) shots = [-0.36, -0.12, 0.12, 0.36];
      else if (e.bossPhase === 2) shots = [-0.26, 0, 0.26];
    }

    const isMortar = e.kind === 'golem' || e.kind === 'knight_bot' || e.kind === 'cannonbot';
    // Regular unique monsters fire SLOW, super-dodgeable glowing orbs (2.0-2.25 u/s) so kids can weave, pet-block & kick-bounce!
    // Overlord Mega-Bot Boss keeps fast, exciting projectiles (4.2-4.7 u/s)!
    const spd = e.isBoss ? (e.bossPhase >= 3 ? 4.7 : 4.2) : (isMortar ? 2.0 : 2.25);
    if (e.kind === 'llama') audio.playCritterAggro('llama');

    shots.forEach((off) => {
      const ang = baseAng + off;
      projectiles.push({
        fromPlayer: false,
        kind: e.kind === 'llama' ? 'spit' : (isMortar ? 'mortar' : 'enemy'),
        x: e.x + Math.cos(ang) * 0.5,
        y: e.y + Math.sin(ang) * 0.5,
        originX: e.x,
        originY: e.y,
        z: 0,
        vz: 0,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: e.isBoss ? 4.8 : 6.6,
      });
    });
  }

  function update(dt) {
    if (mode !== 'playing') {
      time += dt;
      return;
    }

    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - dt);
      return;
    }

    time += dt;
    const L = curLayer();

    if (weaponCooldown > 0) weaponCooldown = Math.max(0, weaponCooldown - dt);
    if (weaponRecoil > 0) weaponRecoil = Math.max(0, weaponRecoil - dt * 5.0);
    if (muzzleFlash > 0) muzzleFlash = Math.max(0, muzzleFlash - dt * 10.0);
    if (equipAnim > 0) equipAnim = Math.max(0, equipAnim - dt * 5.2);
    if (minigunHeat > 0) minigunHeat = Math.max(0, minigunHeat - dt * 0.55);
    if (kickCooldown > 0) kickCooldown = Math.max(0, kickCooldown - dt);
    if (kickAnim > 0) kickAnim = Math.max(0, kickAnim - dt * 2.8);
    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.bonkShake > 0) player.bonkShake = Math.max(0, player.bonkShake - dt * 3.5);
    if (player.camShake > 0) player.camShake = Math.max(0, player.camShake - dt * 3.6);
    if (player.warpFlash > 0) player.warpFlash = Math.max(0, player.warpFlash - dt * 1.35);
    if (player.waterSplash > 0) player.waterSplash = Math.max(0, player.waterSplash - dt * 1.7);
    if (player.freezeFlash > 0) player.freezeFlash = Math.max(0, player.freezeFlash - dt * 2.2);
    if (player.dashFlash > 0) player.dashFlash = Math.max(0, player.dashFlash - dt * 4.5);
    if (player.dashCooldown > 0) player.dashCooldown = Math.max(0, player.dashCooldown - dt);
    if (player.teleportCooldown > 0) player.teleportCooldown = Math.max(0, player.teleportCooldown - dt);
    if (player.ziplineCooldown > 0) player.ziplineCooldown = Math.max(0, player.ziplineCooldown - dt);
    if (player.ziplineTickTimer > 0) player.ziplineTickTimer = Math.max(0, player.ziplineTickTimer - dt);
    if (player.waterStepTimer > 0) player.waterStepTimer = Math.max(0, player.waterStepTimer - dt);
    if (player.lavaBounceTimer > 0) player.lavaBounceTimer = Math.max(0, player.lavaBounceTimer - dt);
    if (actionGraceTimer > 0) actionGraceTimer = Math.max(0, actionGraceTimer - dt);

    // Timer-driven crosshair hit-pop (ZERO setTimeout race conditions!)
    if (crosshairPopTimer > 0) {
      crosshairPopTimer = Math.max(0, crosshairPopTimer - dt);
      if (crosshairPopTimer <= 0) crosshair.classList.remove('hit-pop');
    }
    if (crosshairCritTimer > 0) {
      crosshairCritTimer = Math.max(0, crosshairCritTimer - dt);
      if (crosshairCritTimer <= 0) crosshair.classList.remove('crit-pop');
    }

    // Update Dash & Kick ready pips beneath crosshair!
    if (pipDash) pipDash.classList.toggle('cooling', player.dashCooldown > 0 || Boolean(player.zipline));
    if (pipKick) pipKick.classList.toggle('cooling', kickCooldown > 0);

    if (player.turboTimer > 0) {
      const prevSec = Math.ceil(player.turboTimer);
      player.turboTimer = Math.max(0, player.turboTimer - dt);
      if (Math.ceil(player.turboTimer) !== prevSec) {
        updateHud();
        if (player.turboTimer <= 0) buildWeaponsBar();
      }
    }

    if (freezeTimer > 0) {
      const prevSec = Math.ceil(freezeTimer);
      freezeTimer = Math.max(0, freezeTimer - dt);
      if (Math.ceil(freezeTimer) !== prevSec) updateHud();
    }

    if (mascotTimer > 0) {
      mascotTimer -= dt;
      if (mascotTimer <= 0) mascotBubble.classList.add('hidden');
    }
    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0) unlockToast.classList.add('hidden');
    }
    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) {
        combo = 0;
        comboBanner.classList.add('hidden');
      }
    }

    const turnSpeed = 2.65;
    if (keys['ArrowLeft'] || keys['KeyQ']) player.angle -= turnSpeed * dt;
    if (keys['ArrowRight'] || keys['KeyE']) player.angle += turnSpeed * dt;

    // 🎢 INTERACTIVE 3D ZIPLINE RIDE vs NORMAL RUNNING MOVEMENT!
    if (player.zipline) {
      const zr = player.zipline;
      const z = zr.z;
      player.isMoving = false;
      player.strafeRoll += (0 - player.strafeRoll) * Math.min(1, dt * 10);
      player.invuln = Math.max(player.invuln, 0.25); // Safe wind-shield while soaring across canyons!

      zr.t += (zr.speed * dt) / zr.totalDist;
      const tClamped = Math.min(1, zr.t);
      player.x = z.x1 + (z.x2 - z.x1) * tClamped;
      player.y = z.y1 + (z.y2 - z.y1) * tClamped;
      const groundZ = getTerrainHeight(player.x, player.y, layerIndex);
      player.terrainZ = groundZ;
      const cableH = getZiplineHeight(z, tClamped, layerIndex);
      player.jumpZ = Math.max(0.45, (cableH - 0.84 - groundZ) / 0.44);
      player.jumpVz = 0;
      player.launchVx = 0;
      player.launchVy = 0;

      if (player.ziplineTickTimer <= 0) {
        player.ziplineTickTimer = 0.11;
        audio.playZiplineTick(tClamped);
        spawnParticles(player.x, player.y, [z.color || '#facc15', '#38bdf8', '#ffffff'], 3);
      }

      if (zr.t >= 1) {
        player.x = z.x2;
        player.y = z.y2;
        player.terrainZ = getTerrainHeight(player.x, player.y, layerIndex);
        player.jumpZ = 0.14;
        player.jumpVz = 0;
        player.zipline = null;
        player.ziplineCooldown = 1.25;
        player.invuln = Math.max(player.invuln, 0.75);
        rescuePetsFromLava();
        audio.playZiplineLand();
        spawnParticles(z.x2, z.y2, [z.color || '#facc15', '#4ade80', '#ffffff'], 22);
        spawnFloatText(z.x2, z.y2, '🏁 SAFE LANDING!', '#4ade80');
      }
    } else {
      // Fast High-Octane Movement with Sub-Stepped Wall Collision (ZERO Dash Tunneling!)
      const sprinting = Boolean(keys['ShiftLeft'] || keys['ShiftRight']);
      const moveSpeed = (sprinting ? 8.8 : 6.3) * (player.turboTimer > 0 ? 1.28 : 1.0);
      let dx = 0;
      let dy = 0;
      let strafeInput = 0;
      if (keys['KeyW'] || keys['ArrowUp']) { dx += Math.cos(player.angle); dy += Math.sin(player.angle); }
      if (keys['KeyS'] || keys['ArrowDown']) { dx -= Math.cos(player.angle); dy -= Math.sin(player.angle); }
      if (keys['KeyA']) { dx += Math.cos(player.angle - Math.PI / 2); dy += Math.sin(player.angle - Math.PI / 2); strafeInput -= 1; }
      if (keys['KeyD']) { dx += Math.cos(player.angle + Math.PI / 2); dy += Math.sin(player.angle + Math.PI / 2); strafeInput += 1; }

      const targetRoll = -strafeInput * (cameraMode === '3d' ? 0.012 : 0.024);
      player.strafeRoll += (targetRoll - player.strafeRoll) * Math.min(1, dt * 11);

      if (player.jumpZ > 0 || player.jumpVz !== 0) {
        player.jumpZ += player.jumpVz * dt;
        player.jumpVz -= 17.0 * dt;
        if (player.jumpZ <= 0) { player.jumpZ = 0; player.jumpVz = 0; }
      }
      player.launchVx *= Math.max(0, 1 - dt * 4.2);
      player.launchVy *= Math.max(0, 1 - dt * 4.2);

      const len = Math.hypot(dx, dy);
      let stepX = player.launchVx * dt;
      let stepY = player.launchVy * dt;
      if (len > 0) {
        stepX += (dx / len) * moveSpeed * dt;
        stepY += (dy / len) * moveSpeed * dt;
        player.walkBob += dt * (sprinting ? 16 : 12);
      }
      const moveDist = Math.hypot(stepX, stepY);
      player.isMoving = len > 0 && moveDist > 0.002;
      if (moveDist > 0) {
        const subSteps = Math.max(1, Math.ceil(moveDist / 0.16));
        const sx = stepX / subSteps;
        const sy = stepY / subSteps;
        const pad = 0.28;
        for (let st = 0; st < subSteps; st++) {
          if (!isWall(player.x + sx + Math.sign(sx) * pad, player.y)) player.x += sx;
          if (!isWall(player.x, player.y + sy + Math.sign(sy) * pad)) player.y += sy;
        }
      }

      // Smooth 2.5D Terrain Climbing & Descending + Pond Wading Splashes + Cartoon Magma Safety-Boing!
      const targetTerrainZ = getTerrainHeight(player.x, player.y, layerIndex);
      player.terrainZ += (targetTerrainZ - player.terrainZ) * Math.min(1, dt * 14);

      const curBiome = getCellBiome(Math.floor(player.x), Math.floor(player.y), layerIndex);
      if (curBiome === 'w' && moveDist > 0.004 && player.jumpZ <= 0.06 && player.waterStepTimer <= 0) {
        player.waterStepTimer = 0.34;
        audio.playWaterStep();
        spawnParticles(
          player.x + Math.cos(player.angle) * 0.42,
          player.y + Math.sin(player.angle) * 0.42,
          ['#22d3ee', '#bae6fd', '#ffffff'],
          4
        );
      } else if (curBiome === 'l' && player.jumpZ <= 0.06 && player.lavaBounceTimer <= 0) {
        // Kid-friendly cartoon magma hop (zero unfair instant deaths!) — launches you cleanly toward nearest stone/bridge!
        player.lavaBounceTimer = 0.72;
        player.jumpVz = 6.2;
        const safe = findNearestSafeGround(player.x, player.y, layerIndex);
        const bAng = Math.atan2(safe.y - player.y, safe.x - player.x);
        player.launchVx = Math.cos(bAng) * 8.2;
        player.launchVy = Math.sin(bAng) * 8.2;
        audio.playLavaBoing();
        spawnParticles(player.x, player.y, ['#f97316', '#facc15', '#ef4444', '#ffffff'], 20);
        showToast('🔥 HOT MAGMA! BOING! USE THE BRIDGES OR ZIPLINES!', 2.2);
      }

      // 🎢 ZIPLINE LAUNCH TOWER AUTO-MOUNT!
      if (player.ziplineCooldown <= 0) {
        for (const z of (L.ziplines || [])) {
          if (Math.hypot(z.x1 - player.x, z.y1 - player.y) < 1.08) {
            const totalDist = Math.max(1, Math.hypot(z.x2 - z.x1, z.y2 - z.y1));
            const dirAng = Math.atan2(z.y2 - z.y1, z.x2 - z.x1);
            player.zipline = { z, t: 0, totalDist, speed: 11.4, dirAng };
            // Gently face cable direction ONLY if facing strongly backwards so kids see the vista ahead!
            let angDiff = dirAng - player.angle;
            while (angDiff > Math.PI) angDiff -= Math.PI * 2;
            while (angDiff < -Math.PI) angDiff += Math.PI * 2;
            if (Math.abs(angDiff) > 1.75) player.angle = dirAng;
            player.x = z.x1;
            player.y = z.y1;
            player.launchVx = 0;
            player.launchVy = 0;
            player.jumpVz = 0;
            player.ziplineTickTimer = 0.08;
            player.invuln = Math.max(player.invuln, 0.35);
            audio.playZiplineStart();
            spawnParticles(z.x1, z.y1, [z.color || '#facc15', '#38bdf8', '#ffffff'], 22);
            showToast(`🎢 ${z.label || 'ZIPLINE EXPRESS!'} — AIM & BLAST OR PRESS [C] TO DROP!`, 2.6);
            if (!coachFlags.firstZipline) {
              coachFlags.firstZipline = true;
              showMascot('🎢 WOOHOO! Ziplines carry you high over corridors, ponds & magma while your Pet Pack flies alongside! Aim & blast mid-air for +150 AIR-ZIP KO, or press [C] to drop off!', 6.8);
            }
            break;
          }
        }
      }
    }

    // Walk-Through Waterfall Splash FX & Secret Treasure Grotto Discovery!
    const onWaterfall = !player.zipline && getTile(player.x, player.y) === 16;
    if (onWaterfall && !player.inWaterfall) {
      player.waterSplash = 1.0;
      audio.playSplash();
      spawnParticles(player.x, player.y, ['#22d3ee', '#67e8f9', '#ffffff'], 20);
    }
    player.inWaterfall = onWaterfall;
    if (!waterfallDiscovered && L.waterfallZone) {
      const wz = L.waterfallZone;
      if (player.x >= wz.minX && player.x <= wz.maxX && player.y >= wz.minY && player.y <= wz.maxY) {
        waterfallDiscovered = true;
        audio.playSecretStash();
        showToast('🌊 SECRET WATERFALL TREASURE FOUND! +250 💎', 3.4);
        pushSkillshot('🌊 WATERFALL STASH! +250', 250, 'secret');
        showMascot(`💎 AWESOME TREASURE HUNTING! You walked right through the Waterfall into the ${wz.name}! Grab the 🎒 Pack +1, 🍖 Pet Upgrades, Rare Pets & Secret Star!`, 6.5);
        updateHud();
      }
    }

    if (mouseDown || keys['Space']) {
      fireWeapon();
    }

    const aimed = findAimTarget();
    crosshair.classList.toggle('on-target', Boolean(aimed));

    if (!player.zipline && player.teleportCooldown <= 0) {
      for (const tp of L.teleporters) {
        if (Math.hypot(tp.x - player.x, tp.y - player.y) < 0.78) {
          teleportPlayer(tp);
          return;
        }
      }
    }

    if (!player.zipline && player.jumpZ <= 0.05) {
      for (const jp of L.jumpPads) {
        if (Math.hypot(jp.x - player.x, jp.y - player.y) < 0.85) {
          player.jumpVz = 6.4;
          player.launchVx = jp.vx;
          player.launchVy = jp.vy;
          audio.playJumpPad();
          spawnParticles(jp.x, jp.y, ['#ef4444', '#facc15', '#ffffff'], 16);
          spawnFloatText(jp.x, jp.y, 'TURBO BOOST! ⏫', '#facc15');
          break;
        }
      }
    }

    for (const pw of L.powerups) {
      if (!pw.collected && Math.hypot(pw.x - player.x, pw.y - player.y) < 0.96) {
        collectLoot(pw);
      }
    }

    // Bouncy, Gently Magnetized Random Monster & Mystery Chest Loot Drops!
    for (const dr of (L.drops || [])) {
      if (dr.collected) continue;
      if (dr.z > 0 || dr.vz !== 0) {
        dr.z = (dr.z || 0) + (dr.vz || 0) * dt;
        dr.vz = (dr.vz || 0) - 11.5 * dt;
        if (dr.z <= 0) {
          dr.z = 0;
          dr.vz = Math.abs(dr.vz) > 1.2 ? Math.abs(dr.vz) * 0.42 : 0;
        }
      }
      if (dr.pickupDelay > 0) {
        dr.pickupDelay = Math.max(0, dr.pickupDelay - dt);
        continue;
      }
      const ddx = player.x - dr.x;
      const ddy = player.y - dr.y;
      const dDist = Math.hypot(ddx, ddy);
      if (dDist < 0.92) {
        collectLoot(dr);
      } else if (dDist < 1.55) {
        const pull = Math.min(dDist, 5.2 * dt);
        const nx = dr.x + (ddx / dDist) * pull;
        const ny = dr.y + (ddy / dDist) * pull;
        if (!isWall(nx, ny)) { dr.x = nx; dr.y = ny; }
      }
    }

    if (giftBox && !giftBox.collected && giftBox.layer === layerIndex && Math.hypot(giftBox.x - player.x, giftBox.y - player.y) < 1.05) {
      giftBox.collected = true;
      player.turboTimer = Math.max(player.turboTimer, 12.0);
      player.shield = Math.min(4, player.shield + 2);
      player.hp = player.maxHp;
      score += 250;
      audio.playGateOpen();
      spawnParticles(giftBox.x, giftBox.y, ['#ef4444', '#facc15', '#38bdf8', '#ffffff'], 34);
      showToast('🎁 MEGA SUPPLY CRATE! FULL HEALTH + 2x POWER + SHIELD!', 3.2);
      buildWeaponsBar();
      updateHud();
    }

    for (const c of L.cupcakes) {
      if (!c.collected && Math.hypot(c.x - player.x, c.y - player.y) < 0.92) {
        collectLoot(c);
      }
    }

    for (const ch of (L.chests || [])) {
      if (!ch.opened && Math.hypot(ch.x - player.x, ch.y - player.y) < 1.15) {
        openMysteryChest(ch);
      }
    }

    for (const dk of (L.secrets || [])) {
      if (!dk.collected && Math.hypot(dk.x - player.x, dk.y - player.y) < 0.98) collectSecret(dk);
    }

    // Sub-stepped Kicked Blast Barrel sliding (prevents tunneling thin cove walls!)
    for (const b of (L.barrels || [])) {
      if (b.exploded) continue;
      if (b.slideTimer > 0) {
        b.slideTimer -= dt;
        const bDist = Math.hypot(b.slideVx * dt, b.slideVy * dt);
        const bSteps = Math.max(1, Math.ceil(bDist / 0.2));
        const subDt = dt / bSteps;
        let hitSomething = false;
        for (let bs = 0; bs < bSteps; bs++) {
          const bx = b.x + b.slideVx * subDt;
          const by = b.y + b.slideVy * subDt;
          if (isWall(bx + Math.sign(b.slideVx) * 0.35, b.y) || isWall(b.x, by + Math.sign(b.slideVy) * 0.35)) {
            hitSomething = true;
            break;
          }
          b.x = bx;
          b.y = by;
          for (const e of enemies) {
            if (!e.cheered && e.layer === layerIndex && Math.hypot(e.x - b.x, e.y - b.y) < 0.95) { hitSomething = true; break; }
          }
          if (hitSomething) break;
          for (const other of (L.barrels || [])) {
            if (other !== b && !other.exploded && Math.hypot(other.x - b.x, other.y - b.y) < 0.85) { hitSomething = true; break; }
          }
          if (hitSomething) break;
        }
        if (hitSomething || b.slideTimer <= 0) {
          explodeBarrel(b, 0, Boolean(b.kicked));
          continue;
        }
      }
      if (b.fuseTimer > 0) {
        b.fuseTimer -= dt;
        if (b.fuseTimer <= 0) explodeBarrel(b, b.chainDepth || 0, false);
      }
    }

    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed && pn.hitFlash > 0) pn.hitFlash = Math.max(0, pn.hitFlash - dt);
    }

    if (portal && portal.unlocked && portal.layer === layerIndex && Math.hypot(portal.x - player.x, portal.y - player.y) < 1.1) {
      completeStage();
      return;
    }

    // Update Wild Animals & Adopted Pet Pack Companions (adoption, following & fighting alongside you!)
    updatePets(dt);

    // Update Projectiles with Sub-Stepped Collision, Rocket Smoke, Cluster Hop & BFG LOS Lightning Tethers!
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.life -= dt;
      if ((p.airZ || 0) > 0) p.airZ = Math.max(0, p.airZ - dt * 1.15);

      // Parabolic Z-Arc for Cluster Bombs & Bomblets!
      if (p.kind === 'cluster' || p.kind === 'cluster_mini') {
        p.z = (p.z || 0) + (p.vz || 0) * dt;
        p.vz = (p.vz || 0) - 10.5 * dt;
        if (p.z < -0.25) {
          p.z = -0.25;
          p.vz = Math.abs(p.vz) * 0.52;
        }
      }

      // Rocket Smoke & Flame Trail!
      if (p.kind === 'rocket') {
        p.trailTick = (p.trailTick || 0) - dt;
        if (p.trailTick <= 0) {
          p.trailTick = 0.032;
          particles.push({
            x: p.x, y: p.y, z: (Math.random() - 0.5) * 0.12,
            vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8, vz: 0.4,
            color: Math.random() < 0.5 ? '#f97316' : '#e2e8f0',
            size: 7 + Math.random() * 5, life: 0.28, maxLife: 0.28,
          });
        }
      }

      // BFG-Nova flying plasma lightning tethers (with Line-of-Sight check!)
      if (p.fromPlayer && p.bfgZap) {
        p.zapTick -= dt;
        if (p.zapTick <= 0) {
          p.zapTick = 0.16;
          for (const e of enemies.slice()) {
            if (!e.cheered && e.layer === layerIndex && Math.hypot(e.x - p.x, e.y - p.y) < 4.5 && hasLineOfSight(p.x, p.y, e.x, e.y, layerIndex)) {
              spawnBeam(p.x, p.y, e.x, e.y, '#22c55e', '#fef08a', 6, 0.18);
              spawnParticles(e.x, e.y, ['#4ade80', '#fef08a', '#ffffff'], 8);
              hitEnemy(e, { damage: 34, kind: 'bfg_arc', vx: 0, vy: 0, knockback: 0.2, word: '⚡ NOVA ARC!', isSplash: true });
            }
          }
        }
      }

      if (p.life <= 0) {
        if (p.explodeOnExpire) {
          detonateExplosion(p.x, p.y, p.splash || 2.2, p.splashDamage || 44, 'cluster', null);
        }
        projectiles.splice(i, 1);
        continue;
      }

      // Sub-step fast projectile motion so high-speed shots never tunnel walls or skip bots!
      const pDist = Math.hypot(p.vx * dt, p.vy * dt);
      const pSteps = Math.max(1, Math.ceil(pDist / 0.28));
      const subDt = dt / pSteps;
      let removed = false;

      for (let ps = 0; ps < pSteps; ps++) {
        const nx = p.x + p.vx * subDt;
        const ny = p.y + p.vy * subDt;

        if (isWall(nx, ny)) {
          if (p.bouncesLeft > 0) {
            if (isWall(nx, p.y)) p.vx = -p.vx * 1.08;
            if (isWall(p.x, ny)) p.vy = -p.vy * 1.08;
            p.bouncesLeft--;
            p.bouncesDone++;
            if (p.kind === 'saw') p.damage += 14;
            audio.playChickenBounce(p.bouncesDone);
            spawnParticles(p.x, p.y, ['#22d3ee', '#facc15', '#ffffff'], 10);
            if (p.kind === 'saw') spawnFloatText(p.x, p.y, `🌀 BOUNCE x${p.bouncesDone}!`, '#22d3ee');
          } else {
            if (p.splash > 0) {
              detonateExplosion(p.x, p.y, p.splash, p.splashDamage || p.damage, p.parriedMortar ? 'mortar_parry' : p.kind, null);
              if (p.clusters > 0) spawnClusterBomblets(p.x, p.y, p.clusters);
            } else {
              spawnParticles(p.x, p.y, ['#ffffff', '#facc15', '#38bdf8'], 7);
            }
            removed = true;
          }
          break;
        }

        p.x = nx;
        p.y = ny;

        if (p.fromPlayer) {
          let consumed = false;
          if (!p.isPetShot) {
            for (const b of (L.barrels || [])) {
              if (!b.exploded && Math.hypot(b.x - p.x, b.y - p.y) < 0.75) {
                explodeBarrel(b, 0, false);
                consumed = true;
                break;
              }
            }
            if (!consumed) {
              for (const pn of (L.pinatas || [])) {
                if (!pn.smashed && Math.hypot(pn.x - p.x, pn.y - p.y) < 0.75) {
                  hitPinata(pn, p.damage >= 50 ? 2 : 1);
                  consumed = true;
                  break;
                }
              }
            }
            if (!consumed) {
              for (const dk of (L.secrets || [])) {
                if (!dk.collected && (!isInsideWaterfallZone(dk, L) || waterfallDiscovered) && Math.hypot(dk.x - p.x, dk.y - p.y) < 0.7) {
                  collectSecret(dk);
                  consumed = true;
                  break;
                }
              }
            }
          }
          if (consumed) {
            if (p.splash > 0) {
              detonateExplosion(p.x, p.y, p.splash, p.splashDamage || p.damage, p.parriedMortar ? 'mortar_parry' : p.kind, null);
              if (p.clusters > 0) spawnClusterBomblets(p.x, p.y, p.clusters);
            }
            removed = true;
            break;
          }

          for (const e of enemies.slice()) {
            if (e.cheered || e.layer !== layerIndex) continue;
            const hitRad = e.isBoss ? 1.0 : (p.kind === 'bfg' ? 1.1 : 0.68);
            if (Math.hypot(e.x - p.x, e.y - p.y) < hitRad) {
              // FIXED: Always apply full crit-eligible direct-hit damage FIRST, then splash around directTarget!
              hitEnemy(e, p);
              if (p.splash > 0) {
                detonateExplosion(p.x, p.y, p.splash, p.splashDamage || p.damage, p.parriedMortar ? 'mortar_parry' : p.kind, e);
                if (p.clusters > 0) spawnClusterBomblets(p.x, p.y, p.clusters);
              }
              consumed = true;
              break;
            }
          }
          if (consumed) {
            removed = true;
            break;
          }
        } else {
          // HEROIC GUARDING PETS: Actively intercept & SHIELD-BLOCK (or Lv.3+ DEFLECT!) incoming enemy shots!
          let interceptedByPet = false;
          for (const pet of pets) {
            if (pet.layer !== layerIndex || (pet.guardCooldown || 0) > 0) continue;
            const blockRad = p.kind === 'mortar' ? 1.28 : 1.12;
            if (Math.hypot(pet.x - p.x, pet.y - p.y) < blockRad) {
              const spec = PET_SPECIES[pet.species] || PET_SPECIES.pup;
              pet.shieldFlash = 0.72;
              pet.aiState = 'guard';
              pet.guardCooldown = Math.max(0.85, (spec.guardCooldown || 2.2) * Math.pow(0.88, (pet.level || 1) - 1));
              if ((pet.level || 1) >= 3) {
                // CROWNED PET (Lv.3+) DEFLECTS THE SHOT RIGHT BACK AT THE NEAREST LIVING MONSTER!
                let targetE = null;
                let bestDefDist = 18.0;
                for (const cand of enemies) {
                  if (cand.cheered || cand.layer !== layerIndex) continue;
                  const cd = Math.hypot(cand.x - p.x, cand.y - p.y);
                  if (cd < bestDefDist && hasLineOfSight(p.x, p.y, cand.x, cand.y, layerIndex, true)) {
                    bestDefDist = cd;
                    targetE = cand;
                  }
                }
                const rAng = targetE
                  ? Math.atan2(targetE.y - p.y, targetE.x - p.x)
                  : ((p.originX !== undefined && p.originY !== undefined)
                    ? Math.atan2(p.originY - p.y, p.originX - p.x)
                    : Math.atan2(-p.vy, -p.vx));
                const rSpd = Math.max(13.5, Math.hypot(p.vx, p.vy) * 3.0);
                p.fromPlayer = true;
                p.isPetShot = true;
                p.parried = true;
                p.vx = Math.cos(rAng) * rSpd;
                p.vy = Math.sin(rAng) * rSpd;
                p.damage = p.kind === 'mortar' ? 95 : 78;
                if (p.kind === 'mortar') {
                  p.splash = 2.8;
                  p.splashDamage = 72;
                  p.parriedMortar = true;
                }
                p.knockback = 1.15;
                p.word = '🛡️ PET DEFLECT!';
                p.life = 2.6;
                audio.playPetBlock(true);
                spawnShockwave(pet.x, pet.y, 1.4, '#facc15', 0.34);
                spawnParticles(pet.x, pet.y, ['#facc15', '#38bdf8', '#ffffff'], 22);
                spawnFloatText(pet.x, pet.y, '🛡️ DEFLECTED! ↩️', '#facc15');
                pushSkillshot(`🛡️ ${pet.emoji} PET DEFLECT! +100`, 100, 'crit');
              } else {
                // Lv.1-2 GUARD PET HEROICALLY BLOCKS THE SHOT WITH ENERGY SHIELD!
                audio.playPetBlock(false);
                spawnShockwave(pet.x, pet.y, 1.15, '#38bdf8', 0.30);
                spawnParticles(pet.x, pet.y, ['#38bdf8', '#bae6fd', '#ffffff'], 18);
                spawnFloatText(pet.x, pet.y, '🛡️ PROTECTED YOU!', '#38bdf8');
                pushSkillshot(`🛡️ ${pet.emoji} PET SHIELD! +50`, 50, 'crit');
                removed = true;
              }
              interceptedByPet = true;
              break;
            }
          }
          if (interceptedByPet) break;

          if (Math.hypot(player.x - p.x, player.y - p.y) < (p.kind === 'mortar' ? 0.56 : 0.46)) {
            if (player.jumpZ > 0.46) continue;
            bonkPlayer(p.originX ?? p.x, p.originY ?? p.y);
            removed = true;
            break;
          }
        }
      }

      if (removed) projectiles.splice(i, 1);
    }

    // Update Unique Cartoon Monsters & Boss on CURRENT Layer!
    for (const e of enemies.slice()) {
      if (e.layer !== layerIndex) continue;

      if (e.cheered) {
        e.cheerFloat = Math.min(2.0, e.cheerFloat + dt * 2.2);
        continue;
      }

      if (actionGraceTimer > 0) continue;

      if (e.hitFlash > 0) e.hitFlash -= dt;
      if (e.dizzyTimer > 0) e.dizzyTimer -= dt;
      if (e.stunResist > 0) e.stunResist -= dt;
      if (e.leapAir > 0) e.leapAir = Math.max(0, e.leapAir - dt * 2.0);
      if (e.sneezeCooldown > 0) e.sneezeCooldown = Math.max(0, e.sneezeCooldown - dt);

      // Frozen monsters stand completely still in ice blocks (no movement, shooting, or contact damage!)
      if (e.freezeTimer > 0) {
        e.freezeTimer = Math.max(0, e.freezeTimer - dt);
        e.chargeTimer = 0;
        e.burstLeft = 0;
        e.sneezeWindup = 0;
        continue;
      }

      if (e.yeetTimer > 0) {
        e.yeetTimer -= dt;
        const yDist = Math.hypot(e.yeetVx * dt, e.yeetVy * dt);
        const ySteps = Math.max(1, Math.ceil(yDist / 0.2));
        const subDt = dt / ySteps;
        const radY = 0.38;
        let hitWallY = false;
        let hitBarrelY = false;
        for (let ys = 0; ys < ySteps; ys++) {
          const yx = e.x + e.yeetVx * subDt;
          const yy = e.y + e.yeetVy * subDt;
          if (!isEnemyWall(yx + Math.sign(e.yeetVx) * radY, e.y, layerIndex)) e.x = yx;
          else hitWallY = true;
          if (!isEnemyWall(e.x, yy + Math.sign(e.yeetVy) * radY, layerIndex)) e.y = yy;
          else hitWallY = true;

          for (const b of (L.barrels || [])) {
            if (!b.exploded && Math.hypot(b.x - e.x, b.y - e.y) < 0.95) {
              e.yeetTimer = 0;
              explodeBarrel(b, 0, true);
              hitBarrelY = true;
              break;
            }
          }
          if (hitBarrelY || hitWallY || e.cheered) break;
        }

        e.yeetVx *= Math.max(0, 1 - dt * 3.0);
        e.yeetVy *= Math.max(0, 1 - dt * 3.0);
        if (e.cheered || hitBarrelY) continue;

        if (hitWallY && !e.isBoss) {
          e.yeetTimer = 0;
          e.hp -= 28;
          e.hitFlash = 0.22;
          audio.playHitConfirm(combo, false);
          spawnParticles(e.x, e.y, ['#facc15', '#f97316', '#ffffff'], 18);
          spawnFloatText(e.x, e.y, '🧱 WALL SMASH! +75', '#f97316');
          pushSkillshot('🧱 WALL SMASH! +75', 75);
          if (e.hp <= 0) {
            hitEnemy(e, { damage: 0, kind: 'kick', vx: 0, vy: 0, knockback: 0, word: 'SMASH KO!', isSplash: true });
          }
          continue;
        }
        continue;
      }

      const dxE = player.x - e.x;
      const dyE = player.y - e.y;
      const dist = Math.hypot(dxE, dyE);
      const sightRange = e.isCritter ? (e.aggroRange || 9.5) : 16.0;
      // Waterfall tile 16 blocks enemy vision so the hidden grotto is a true secret hideout!
      const canSee = dist < sightRange && hasLineOfSight(e.x, e.y, player.x, player.y, layerIndex, true);

      if (e.isCritter) {
        if (canSee && !e.critterAggro) alertCritter(e, true);
      } else {
        if (canSee) e.awake = true;
      }

      let vx = 0;
      let vy = 0;

      if (e.dizzyTimer > 0) {
        vx = Math.cos(time * 7 + e.bobOffset) * e.speed * 0.3;
        vy = Math.sin(time * 7 + e.bobOffset) * e.speed * 0.3;
      } else if (e.isCritter && !e.critterAggro) {
        e.wanderTimer -= dt;
        if (e.wanderTimer <= 0) {
          e.wanderAngle += (Math.random() - 0.5) * 2.4;
          e.wanderTimer = 1.4 + Math.random() * 2.0;
        }
        vx = Math.cos(e.wanderAngle) * (e.speed * 0.45);
        vy = Math.sin(e.wanderAngle) * (e.speed * 0.45);
        if (isEnemyWall(e.x + vx * 0.5, e.y + vy * 0.5, layerIndex)) e.wanderAngle += Math.PI * 0.75;
      } else if (e.kind === 'creeper') {
        if (e.sneezeWindup > 0) {
          e.sneezeWindup -= dt;
          if (e.sneezeWindup <= 0) {
            audio.playCritterSneeze();
            player.camShake = Math.max(player.camShake, 0.75);
            spawnShockwave(e.x, e.y, 1.9, '#22c55e', 0.35);
            spawnParticles(e.x, e.y, ['#22c55e', '#facc15', '#ef4444', '#ffffff'], 42);
            spawnFloatText(e.x, e.y, '💥 TNT KABOOM!!', '#4ade80');
            if (dist < 3.0 && hasLineOfSight(e.x, e.y, player.x, player.y, layerIndex, true)) bonkPlayer(e.x, e.y);
            let friendlyHits = 0;
            for (const other of enemies.slice()) {
              if (other === e || other.cheered || other.layer !== layerIndex) continue;
              if (Math.hypot(other.x - e.x, other.y - e.y) < 3.6 && hasLineOfSight(e.x, e.y, other.x, other.y, layerIndex)) {
                friendlyHits++;
                const ang = Math.atan2(other.y - e.y, other.x - e.x);
                hitEnemy(other, {
                  damage: 58,
                  kind: 'sneeze',
                  vx: Math.cos(ang) * 8,
                  vy: Math.sin(ang) * 8,
                  knockback: 1.0,
                  word: 'FRIENDLY BLAST! 💥',
                  isSplash: true,
                });
              }
            }
            if (friendlyHits > 0) pushSkillshot('💣 FRIENDLY BLAST! +150', 150, 'crit');
            for (const b of (L.barrels || [])) {
              if (!b.exploded && b.fuseTimer <= 0 && Math.hypot(b.x - e.x, b.y - e.y) < 3.8) b.fuseTimer = 0.1;
            }
            e.sneezeCooldown = 2.6;
          }
        } else if (dist < 2.6 && e.sneezeCooldown <= 0 && canSee) {
          e.sneezeWindup = 1.45;
          audio.playCritterAggro('creeper');
          spawnFloatText(e.x, e.y, 'PRIMED... 💣', '#ef4444');
        } else if (dist > 1.3) {
          vx = (dxE / dist) * e.speed;
          vy = (dyE / dist) * e.speed;
        }
      } else if (e.kind === 'llama' || e.kind === 'astro_squid') {
        if (dist > 6.2) { vx = (dxE / dist) * e.speed; vy = (dyE / dist) * e.speed; }
        else if (dist < 3.2) { vx = -(dxE / dist) * e.speed * 0.65; vy = -(dyE / dist) * e.speed * 0.65; }
        else {
          const strafe = Math.atan2(dyE, dxE) + (Math.PI / 2) * e.wanderDir;
          vx = Math.cos(strafe) * e.speed * 0.72;
          vy = Math.sin(strafe) * e.speed * 0.72;
        }
      } else if (e.kind === 'bee' || e.kind === 'wasp_bot' || e.kind === 'octo_ufo') {
        const swayAmp = e.kind === 'octo_ufo' ? 0.44 : 0.36;
        const angToPlayer = Math.atan2(dyE, dxE) + Math.sin(time * 4.2 + e.bobOffset) * swayAmp;
        if (dist > 2.2) {
          vx = Math.cos(angToPlayer) * e.speed;
          vy = Math.sin(angToPlayer) * e.speed;
        }
      } else if (e.kind === 'spider' || e.kind === 'wolf' || e.kind === 'shark' || e.kind === 'dino_bot') {
        // Distinct Cyber-Rex Chomp-Lunge (readable 1.32x burst for 9-12s!)
        e.leapTimer -= dt;
        if (e.leapTimer <= 0 && dist < 5.6 && dist > 1.6 && canSee) {
          e.leapTimer = 3.0 + Math.random() * 1.4;
          e.leapAir = 1.0;
          if (e.isCritter) audio.playCritterAggro(e.kind);
          else audio.playDash();
          const lungeWord = e.kind === 'dino_bot' ? '🦖 CHOMP LUNGE!' : (e.kind === 'shark' ? 'SHARK LUNGE! 🦈' : 'LUNGE!');
          spawnFloatText(e.x, e.y, lungeWord, '#4ade80');
        }
        const burst = e.leapAir > 0 ? 1.32 : 1.0;
        if (dist > 1.1) { vx = (dxE / dist) * e.speed * burst; vy = (dyE / dist) * e.speed * burst; }
      } else if (dist > (e.isBoss ? 2.6 : 1.25)) {
        vx = (dxE / dist) * e.speed;
        vy = (dyE / dist) * e.speed;
      }

      for (const other of enemies) {
        if (other === e || other.cheered || other.layer !== layerIndex) continue;
        const ox = e.x - other.x;
        const oy = e.y - other.y;
        const od = Math.hypot(ox, oy);
        if (od > 0.001 && od < 1.15) {
          vx += (ox / od) * 0.78;
          vy += (oy / od) * 0.78;
        }
      }

      const mx = vx * dt;
      const my = vy * dt;
      const rad = 0.38;
      const isFlyerEnemy = e.kind === 'wasp_bot' || e.kind === 'octo_ufo' || e.kind === 'astro_squid' || e.kind === 'sprout' || e.kind === 'bee';
      const nxE = e.x + mx;
      const nyE = e.y + my;
      if (!isEnemyWall(nxE + Math.sign(mx) * rad, e.y, layerIndex) && (isFlyerEnemy || getCellBiome(Math.floor(nxE), Math.floor(e.y)) !== 'l')) e.x = nxE;
      if (!isEnemyWall(e.x, nyE + Math.sign(my) * rad, layerIndex) && (isFlyerEnemy || getCellBiome(Math.floor(e.x), Math.floor(nyE)) !== 'l')) e.y = nyE;

      const canContactBonk = e.dizzyTimer <= 0 && e.freezeTimer <= 0 && (!e.isCritter || e.critterAggro) && e.kind !== 'creeper';
      if (canContactBonk && dist < (e.isBoss ? 1.1 : 0.74)) {
        bonkPlayer(e.x, e.y);
      }

      // Fair, Telegraphed Ranged Attacks (0.65s golden flash & relaxed slow orbs for regular monsters; Boss stays spicy!)
      if (e.shoots && canSee && e.dizzyTimer <= 0 && e.freezeTimer <= 0 && (!e.isCritter || e.critterAggro)) {
        if (e.burstLeft > 0) {
          e.burstTick -= dt;
          if (e.burstTick <= 0) {
            e.burstLeft--;
            e.burstTick = 0.18;
            fireEnemyVolley(e, dxE, dyE);
          }
        } else if (e.chargeTimer > 0) {
          e.chargeTimer -= dt;
          if (e.chargeTimer <= 0) {
            fireEnemyVolley(e, dxE, dyE);
            e.shootTimer = e.isBoss
              ? (e.bossPhase >= 3 ? 1.3 : (e.bossPhase === 2 ? 1.6 : 1.95))
              : ((e.kind === 'golem' || e.kind === 'knight_bot' || e.kind === 'cannonbot') ? 3.7 : 3.2);
          }
        } else {
          e.shootTimer -= dt;
          if (e.shootTimer <= 0) {
            e.chargeTimer = e.isBoss ? 0.5 : 0.65; // Bright charging glint before firing!
          }
        }
      } else {
        e.chargeTimer = 0;
        e.burstLeft = 0;
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      pt.x += pt.vx * dt * 0.45;
      pt.y += pt.vy * dt * 0.45;
      pt.z += pt.vz * dt * 0.22;
      pt.vz -= 5.2 * dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    for (let i = beams.length - 1; i >= 0; i--) {
      beams[i].life -= dt;
      if (beams[i].life <= 0) beams.splice(i, 1);
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      shockwaves[i].life -= dt;
      if (shockwaves[i].life <= 0) shockwaves.splice(i, 1);
    }

    for (let i = damageArcs.length - 1; i >= 0; i--) {
      damageArcs[i].life -= dt;
      if (damageArcs[i].life <= 0) damageArcs.splice(i, 1);
    }

    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life -= dt;
      ft.zOffset += dt * 48;
      if (ft.life <= 0) floatTexts.splice(i, 1);
    }

    updateCompass(dt);
    updateCamera(dt, false);
  }

  function bonkPlayer(srcX = null, srcY = null) {
    if (player.invuln > 0) return;
    player.invuln = 1.4;
    player.bonkShake = 1.0;

    if (srcX !== null && srcY !== null) {
      damageArcs.push({ x: srcX, y: srcY, life: 0.9, maxLife: 0.9 });
    }

    if (player.shield > 0) {
      player.shield--;
      audio.playSplat('plasma');
      showToast('🛡️ PLASMA SHIELD ABSORBED HIT!', 1.5);
      updateHud();
      return;
    }

    player.hp--;
    combo = 0;
    comboBanner.classList.add('hidden');
    audio.playBonk();
    updateHud();

    if (player.hp > 0 && player.hp <= 2 && !coachFlags.lowHp) {
      coachFlags.lowHp = true;
      showMascot('❤️ LOW HEALTH! Blast monsters to make them drop green ❤️ +1 HP cells, or grab the Mega Supply Crate!', 5.8);
    }

    if (player.hp <= 0) {
      player.zipline = null;
      mode = 'nap';
      audio.setPaused(true);
      clearInputs();
      if (document.pointerLockElement) document.exitPointerLock();
      napScreen.classList.remove('hidden');
    }
  }

  function completeStage() {
    audio.setPaused(true);
    audio.playVictory();
    clearInputs();
    if (document.pointerLockElement) document.exitPointerLock();
    score += 400;

    const ch = getChestCounts();
    const sec = getSecretCounts();
    const topPetLvl = pets.length > 0 ? Math.max(...pets.map((p) => p.level || 1)) : 0;
    const petSummary = pets.length > 0
      ? `🐾 Pet Pack: ${pets.length}/${maxPets} (Lv.${topPetLvl})`
      : `🐾 Pet Pack: 0/${maxPets}`;

    if (stageIndex < STAGES.length - 1) {
      mode = 'stageclear';
      document.getElementById('clear-emoji').textContent = stage.clearEmoji;
      document.getElementById('clear-title').textContent = stage.clearTitle;
      document.getElementById('clear-desc').textContent = stage.clearDesc;
      document.getElementById('clear-stats').innerHTML = `
        <span>⭐ Score: ${score}</span>
        <span>${petSummary}</span>
        <span>🎁 Chests: ${ch.opened}/${ch.total}</span>
        <span>🌟 Secret Stars: ${sec.found}/${sec.total}</span>
      `;
      stageClearScreen.classList.remove('hidden');
    } else {
      mode = 'victory';
      document.getElementById('victory-stats').innerHTML = `
        <span>⭐ Final Score: ${score}</span>
        <span>${petSummary}</span>
        <span>🎁 Chests: ${ch.opened}/${ch.total}</span>
        <span>🌟 Secret Stars: ${sec.found}/${sec.total}</span>
      `;
      victoryScreen.classList.remove('hidden');
    }
  }

  // ===== PANORAMIC 100° SCULPTED 2.5D TERRAIN & COMIC-ACTION RENDERER =====
  function getHorizonY() {
    return H * (curLayer().horizonRatio || 0.47);
  }

  // Fast, vibrant cartoon biome + elevation terrain color shader!
  function getTerrainTopColor(stageIdx, biome, h, gx, gy, animTick) {
    const chk = (gx + gy) & 1;
    if (biome === 'w') {
      // Sparkling Pond / Oasis / Starlight Lagoon with gentle moving wave glints!
      const wave = ((gx * 3 + gy * 5 + animTick) & 7) === 0;
      if (wave) return stageIdx === 2 ? '#e0f2fe' : '#bae6fd';
      if (stageIdx === 2) return chk ? '#0ea5e9' : '#0284c7';
      return chk ? '#22d3ee' : '#06b6d4';
    }
    if (biome === 'l') {
      // Bubbling Glowing Magma River (cartoon bounce hazard!)
      const bubble = ((gx * 5 + gy * 3 + animTick) & 7) === 0;
      if (bubble) return '#fde047';
      return chk ? '#f97316' : '#ea580c';
    }
    if (biome === 'b') {
      // Wooden Timber Bridge (S1), Armored Stone Bridge (S2), Neon Star-Bridge (S3)!
      if (stageIdx === 0) return chk ? '#d97706' : '#b45309';
      if (stageIdx === 1) return chk ? '#a8a29e' : '#78716c';
      return chk ? '#38bdf8' : '#4f46e5';
    }
    if (biome === 's') {
      // Sandy Pond Shore / Volcanic Rim / Starlight Sand!
      if (stageIdx === 0) return chk ? '#fde68a' : '#fcd34d';
      if (stageIdx === 1) return chk ? '#d6d3d1' : '#a8a29e';
      return chk ? '#818cf8' : '#6366f1';
    }
    if (biome === 'c') {
      // Secret Waterfall Grotto Floor!
      if (stageIdx === 0) return chk ? '#14b8a6' : '#0d9488';
      if (stageIdx === 1) return chk ? '#06b6d4' : '#0891b2';
      return chk ? '#a855f7' : '#7e22ce';
    }
    // Elevation-tiered Hills, Meadows, Ridges & Crater Summits!
    if (stageIdx === 0) {
      if (h >= 0.48) return chk ? '#bef264' : '#a3e635'; // Sunlit High Ridge!
      if (h >= 0.24) return chk ? '#86efac' : '#4ade80'; // Bright Emerald Hill!
      return chk ? '#4ade80' : '#22c55e';                // Lush Meadow Valley!
    }
    if (stageIdx === 1) {
      if (h >= 0.40) return chk ? '#d6d3d1' : '#a8a29e'; // Sunlit Caldera Ridge!
      if (h >= 0.18) return chk ? '#a8a29e' : '#78716c'; // Basalt Slope!
      return chk ? '#78716c' : '#57534e';                // Deep Volcano Floor!
    }
    // Stage 3 · Starlight Crater
    if (h >= 0.38) return chk ? '#818cf8' : '#6366f1';   // Bright Cosmic Rim!
    if (h >= 0.18) return chk ? '#6366f1' : '#4f46e5';   // Violet Slope!
    return chk ? '#4338ca' : '#312e81';                  // Deep Crater Basin!
  }

  function getTerrainRiserColors(stageIdx, biome, side) {
    if (biome === 'b') {
      if (stageIdx === 0) return { wall: side ? '#78350f' : '#92400e', lip: '#facc15' };
      if (stageIdx === 1) return { wall: side ? '#44403c' : '#57534e', lip: '#f97316' };
      return { wall: side ? '#1e1b4b' : '#312e81', lip: '#22d3ee' };
    }
    if (stageIdx === 0) return { wall: side ? '#713f12' : '#92400e', lip: '#22c55e' };
    if (stageIdx === 1) return { wall: side ? '#292524' : '#44403c', lip: '#ea580c' };
    return { wall: side ? '#1e1b4b' : '#312e81', lip: '#38bdf8' };
  }

  function drawSkyAndPerspectiveFloor(horizonY) {
    const L = curLayer();
    // Extend crisp sky/horizon mist cleanly behind open Floor-2 sky railings & distant cliff valleys (no flat floor slab in sky!)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, stage.skyTop);
    skyGrad.addColorStop(Math.min(0.68, (horizonY + 18) / H), stage.skyBottom);
    skyGrad.addColorStop(1, stageIndex === 0 ? '#bae6fd' : stageIndex === 1 ? '#7c2d12' : '#1e1b4b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    const wrapW = W * 1.9;
    const shift = (((player.angle / (Math.PI * 2)) * wrapW) % wrapW + wrapW) % wrapW;
    const wrapX = (base) => ((base - shift) % wrapW + wrapW) % wrapW - wrapW * 0.15;

    if (stageIndex === 0) {
      // Stage 1 · EMERALD VALLEY: Golden Sun, Fluffy Clouds, Layered Emerald Mountains, Distant Waterfalls & Soaring Birds!
      const sunX = wrapX(wrapW * 0.22);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.32)';
      ctx.beginPath(); ctx.arc(sunX, 74, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(sunX, 74, 34, 0, Math.PI * 2); ctx.fill();

      // Fluffy cartoon clouds drifting across sky
      for (let c = 0; c < 6; c++) {
        const cx0 = wrapX(c * (wrapW / 6) + time * (10 + (c % 3) * 5));
        const cy0 = 44 + (c % 3) * 32;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.beginPath();
        ctx.arc(cx0, cy0, 22, 0, Math.PI * 2);
        ctx.arc(cx0 + 22, cy0 - 6, 26, 0, Math.PI * 2);
        ctx.arc(cx0 + 46, cy0 + 2, 20, 0, Math.PI * 2);
        ctx.fill();
      }

      // Far misty blue-green mountain range + twin distant cascading waterfalls!
      ctx.fillStyle = '#0d9488';
      ctx.beginPath(); ctx.moveTo(0, horizonY + 34);
      for (let x = 0; x <= W + 40; x += 32) {
        const mh = 54 + Math.sin((x + shift * 0.35) * 0.008) * 32 + Math.cos((x + shift * 0.35) * 0.019) * 18;
        ctx.lineTo(x, horizonY - mh);
      }
      ctx.lineTo(W, horizonY + 34); ctx.closePath(); ctx.fill();

      // Distant glistening mountain waterfalls!
      for (let w = 0; w < 2; w++) {
        const wfx = wrapX(wrapW * (0.34 + w * 0.44));
        ctx.fillStyle = 'rgba(103, 232, 249, 0.72)';
        ctx.fillRect(wfx - 7, horizonY - 82, 14, 114);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        const shY = ((time * 48 + w * 30) % 92);
        ctx.fillRect(wfx - 3, horizonY - 80 + shY, 6, 14);
      }

      // Closer lush emerald forested foothills
      ctx.fillStyle = '#15803d';
      ctx.beginPath(); ctx.moveTo(0, horizonY + 38);
      for (let x = 0; x <= W + 40; x += 28) {
        const mh = 26 + Math.abs(Math.sin((x + shift * 0.6) * 0.012)) * 34;
        ctx.lineTo(x, horizonY - mh);
      }
      ctx.lineTo(W, horizonY + 38); ctx.closePath(); ctx.fill();

      // Cheerful cartoon birds gliding in the valley sky!
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      for (let b = 0; b < 4; b++) {
        const bx = wrapX(b * 460 + time * (55 + b * 12));
        const by = 68 + b * 24 + Math.sin(time * 4 + b) * 8;
        const flap = Math.sin(time * 10 + b * 2) * 5;
        ctx.beginPath();
        ctx.moveTo(bx - 9, by + flap); ctx.quadraticCurveTo(bx - 4, by - 5, bx, by);
        ctx.quadraticCurveTo(bx + 4, by - 5, bx + 9, by + flap);
        ctx.stroke();
      }
    } else if (stageIndex === 1) {
      // Stage 2 · MAGMA RIDGE & OASIS: Blazing Sun, Erupting Cartoon Volcano & Rugged Basalt Ridges!
      const sunX = wrapX(wrapW * 0.25);
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(sunX, horizonY - 46, 58, 0, Math.PI * 2); ctx.fill();

      const vx = wrapX(wrapW * 0.56);
      ctx.fillStyle = '#292524'; ctx.strokeStyle = '#020617'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(vx - 150, horizonY + 34); ctx.lineTo(vx - 36, horizonY - 128);
      ctx.lineTo(vx + 36, horizonY - 128); ctx.lineTo(vx + 150, horizonY + 34);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.ellipse(vx, horizonY - 128, 36, 10, 0, 0, Math.PI * 2); ctx.fill();
      for (let s = 0; s < 5; s++) {
        const sy = horizonY - 142 - ((time * 28 + s * 22) % 110);
        const sx = vx + Math.sin(time * 2.5 + s) * 24;
        ctx.fillStyle = 'rgba(251, 146, 60, 0.45)';
        ctx.beginPath(); ctx.arc(sx, sy, 14 + s * 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#44403c';
      ctx.beginPath(); ctx.moveTo(0, horizonY + 38);
      for (let x = 0; x <= W + 40; x += 36) {
        const hy = horizonY - 22 - Math.abs(Math.sin((x + shift * 0.6) * 0.012)) * 34;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY + 38); ctx.closePath(); ctx.fill();
    } else {
      // Stage 3 · STARLIGHT CRATER: Twinkling Stars, Ringed Planet, Zipping UFOs & Purple Crater Rim!
      for (let i = 0; i < 52; i++) {
        const sx = wrapX(i * 83);
        const sy = 14 + ((i * 47) % Math.max(40, horizonY - 30));
        const tw = 1.5 + Math.abs(Math.sin(time * 4 + i)) * 2.4;
        ctx.fillStyle = i % 3 === 0 ? '#facc15' : i % 3 === 1 ? '#38bdf8' : '#f43f5e';
        ctx.beginPath(); ctx.arc(sx, sy, tw, 0, Math.PI * 2); ctx.fill();
      }
      const p1x = wrapX(wrapW * 0.3);
      ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#020617'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p1x, 86, 36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(p1x, 86, 68, 14, -0.22, 0, Math.PI * 2); ctx.stroke();

      for (let u = 0; u < 2; u++) {
        const ufoX = wrapX(time * (110 + u * 35) + u * 480);
        const ufoY = 92 + u * 44 + Math.sin(time * 4 + u) * 12;
        ctx.fillStyle = '#22d3ee'; ctx.strokeStyle = '#020617'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(ufoX, ufoY - 4, 14, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.beginPath(); ctx.ellipse(ufoX, ufoY + 2, 30, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        [-14, 0, 14].forEach((lx, li) => {
          ctx.fillStyle = ['#ef4444', '#facc15', '#22c55e'][(li + Math.floor(time * 8)) % 3];
          ctx.beginPath(); ctx.arc(ufoX + lx, ufoY + 2, 3.2, 0, Math.PI * 2); ctx.fill();
        });
      }

      // Distant jagged cosmic crater ridge
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath(); ctx.moveTo(0, horizonY + 38);
      for (let x = 0; x <= W + 40; x += 36) {
        const hy = horizonY - 18 - Math.abs(Math.sin((x + shift * 0.5) * 0.015)) * 32;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY + 38); ctx.closePath(); ctx.fill();
    }
  }

  // Project and draw jagged 3D Electric Lightning Beams with elevation + per-segment wall occlusion!
  function renderBeams(camX, camY, horizonY, eyeH, dirX, dirY, planeX, planeY, invDet, zBuffer) {
    if (!beams.length) return;
    const nearZ = 0.22;
    const projectY = (worldH, dist) => horizonY - ((worldH - eyeH) * WALL_SCALE) / Math.max(0.09, dist);
    for (const bm of beams) {
      let ax = invDet * (dirY * (bm.x1 - camX) - dirX * (bm.y1 - camY));
      let ay = invDet * (-planeY * (bm.x1 - camX) + planeX * (bm.y1 - camY));
      let bx = invDet * (dirY * (bm.x2 - camX) - dirX * (bm.y2 - camY));
      let by = invDet * (-planeY * (bm.x2 - camX) + planeX * (bm.y2 - camY));
      let h1 = getTerrainHeight(bm.x1, bm.y1) + 0.45 + (bm.z1 || 0);
      let h2 = getTerrainHeight(bm.x2, bm.y2) + 0.5;

      if (ay < nearZ && by < nearZ) continue;
      if (ay < nearZ) {
        const t = (nearZ - ay) / (by - ay);
        ax += (bx - ax) * t;
        h1 += (h2 - h1) * t;
        ay = nearZ;
      } else if (by < nearZ) {
        const t = (nearZ - by) / (ay - by);
        bx += (ax - bx) * t;
        h2 += (h1 - h2) * t;
        by = nearZ;
      }

      const sx1 = (W / 2) * (1 + ax / ay);
      const sy1 = projectY(h1, ay) + (cameraMode === '1p' && ay < 0.7 ? 24 * (1 - ay / 0.7) : 0);
      const sx2 = (W / 2) * (1 + bx / by);
      const sy2 = projectY(h2, by);

      const alpha = Math.max(0, bm.life / bm.maxLife);
      const segs = 7;
      const pts = [];
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const jit = (k === 0 || k === segs) ? 0 : (Math.random() - 0.5) * 18;
        pts.push([sx1 + (sx2 - sx1) * t, sy1 + (sy2 - sy1) * t + jit, t]);
      }

      const visibleSegs = [];
      for (let k = 0; k < segs; k++) {
        const [xA, yA, tA] = pts[k];
        const [xB, yB, tB] = pts[k + 1];
        const midX = (xA + xB) * 0.5;
        const midT = (tA + tB) * 0.5;
        const segZ = 1 / ((1 - midT) / ay + midT / by);
        const rIdx = Math.max(0, Math.min(NUM_RAYS - 1, Math.floor(midX / STRIP_W)));
        if (segZ > zBuffer[rIdx] + 0.14) continue;
        visibleSegs.push([xA, yA, xB, yB]);
      }
      if (!visibleSegs.length) continue;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.strokeStyle = bm.color;
      ctx.lineWidth = bm.width * 2.1 * alpha;
      ctx.beginPath();
      for (const [xA, yA, xB, yB] of visibleSegs) {
        ctx.moveTo(xA, yA);
        ctx.lineTo(xB, yB);
      }
      ctx.stroke();

      ctx.strokeStyle = bm.coreColor;
      ctx.lineWidth = Math.max(2, bm.width * 0.75 * alpha);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Project and draw 3D Overhead Suspended Zipline Cables with Catenary Sag, Wall Occlusion & Animated Direction Pulses!
  function renderZiplineCables(camX, camY, horizonY, eyeH, dirX, dirY, planeX, planeY, invDet, zBuffer) {
    const zips = curLayer().ziplines || [];
    if (!zips.length) return;
    const nearZ = 0.22;
    const segs = 26;
    const projectY = (worldH, dist) => horizonY - ((worldH - eyeH) * WALL_SCALE) / Math.max(0.09, dist);

    for (const z of zips) {
      const col = z.color || '#facc15';
      const pulseT = (time * 0.65) % 1;
      for (let k = 0; k < segs; k++) {
        const t1 = k / segs;
        const t2 = (k + 1) / segs;
        const wx1 = z.x1 + (z.x2 - z.x1) * t1;
        const wy1 = z.y1 + (z.y2 - z.y1) * t1;
        let h1 = getZiplineHeight(z, t1, layerIndex);
        const wx2 = z.x1 + (z.x2 - z.x1) * t2;
        const wy2 = z.y1 + (z.y2 - z.y1) * t2;
        let h2 = getZiplineHeight(z, t2, layerIndex);

        let ax = invDet * (dirY * (wx1 - camX) - dirX * (wy1 - camY));
        let ay = invDet * (-planeY * (wx1 - camX) + planeX * (wy1 - camY));
        let bx = invDet * (dirY * (wx2 - camX) - dirX * (wy2 - camY));
        let by = invDet * (-planeY * (wx2 - camX) + planeX * (wy2 - camY));

        if (ay < nearZ && by < nearZ) continue;
        if (ay < nearZ) {
          const f = (nearZ - ay) / (by - ay);
          ax += (bx - ax) * f;
          h1 += (h2 - h1) * f;
          ay = nearZ;
        } else if (by < nearZ) {
          const f = (nearZ - by) / (ay - by);
          bx += (ax - bx) * f;
          h2 += (h1 - h2) * f;
          by = nearZ;
        }

        const sx1 = (W / 2) * (1 + ax / ay);
        const sy1 = projectY(h1, ay);
        const sx2 = (W / 2) * (1 + bx / by);
        const sy2 = projectY(h2, by);
        if ((sx1 < -40 && sx2 < -40) || (sx1 > W + 40 && sx2 > W + 40)) continue;

        const midX = (sx1 + sx2) * 0.5;
        const segZ = 2 / (1 / ay + 1 / by);
        const rIdxMid = Math.max(0, Math.min(NUM_RAYS - 1, Math.floor(midX / STRIP_W)));
        const rIdx1 = Math.max(0, Math.min(NUM_RAYS - 1, Math.floor(sx1 / STRIP_W)));
        const rIdx2 = Math.max(0, Math.min(NUM_RAYS - 1, Math.floor(sx2 / STRIP_W)));
        if (segZ > zBuffer[rIdxMid] + 0.12 && ay > zBuffer[rIdx1] + 0.12 && by > zBuffer[rIdx2] + 0.12) continue;
        if (segZ > zBuffer[rIdxMid] + 0.14) continue;

        const distScale = Math.max(1.5, Math.min(6.2, 10.5 / Math.max(1.2, segZ)));
        const isPulseSeg = Math.abs(((t1 + t2) * 0.5) - pulseT) < 0.07;

        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#020617';
        ctx.lineWidth = distScale + 3.0;
        ctx.beginPath(); ctx.moveTo(sx1, sy1); ctx.lineTo(sx2, sy2); ctx.stroke();
        ctx.strokeStyle = isPulseSeg ? '#ffffff' : col;
        ctx.lineWidth = distScale;
        ctx.beginPath(); ctx.moveTo(sx1, sy1); ctx.lineTo(sx2, sy2); ctx.stroke();
        ctx.restore();
      }
    }
  }

  // Directional Red Hit-Arcs around Crosshair (immediately shows direction of attacker!)
  function renderDamageArcs() {
    if (!damageArcs.length) return;
    const cx = W / 2;
    const cy = H / 2;
    const arcR = 64;
    for (const da of damageArcs) {
      let rel = Math.atan2(da.y - player.y, da.x - player.x) - player.angle;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      const screenAng = rel - Math.PI / 2;
      const alpha = Math.max(0, da.life / da.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha * 0.92;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, arcR, screenAng - 0.42, screenAng + 0.42);
      ctx.stroke();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, arcR, screenAng - 0.3, screenAng + 0.3);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Spectacular Multi-Frame Warp Vortex Transition Overlay so kids unmistakably feel & understand teleports!
  function renderWarpVortex() {
    const wf = player.warpFlash;
    if (wf <= 0) return;
    const cx = W / 2;
    const cy = H / 2;
    const goingUp = player.warpColor === '#22d3ee';
    const primary = goingUp ? '#22d3ee' : '#a855f7';
    const secondary = goingUp ? '#38bdf8' : '#ec4899';

    ctx.save();
    const bgGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, W * 0.65);
    bgGrad.addColorStop(0, `rgba(255, 255, 255, ${wf * 0.42})`);
    bgGrad.addColorStop(0.45, goingUp ? `rgba(14, 165, 233, ${wf * 0.55})` : `rgba(147, 51, 234, ${wf * 0.55})`);
    bgGrad.addColorStop(1, `rgba(2, 6, 23, ${wf * 0.72})`);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    ctx.lineCap = 'round';
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2 + (1 - wf) * (goingUp ? 2.4 : -2.4);
      const rIn = 65 + ((1 - wf) * 260 + (i % 3) * 45) % 240;
      const rOut = rIn + 110 + (i % 4) * 35;
      ctx.strokeStyle = i % 2 === 0 ? '#ffffff' : primary;
      ctx.globalAlpha = wf * 0.85;
      ctx.lineWidth = i % 3 === 0 ? 5 : 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx.stroke();
    }

    for (let k = 0; k < 4; k++) {
      const ringProg = ((1 - wf) * 1.8 + k * 0.25) % 1;
      const rr = 55 + ringProg * (W * 0.52);
      ctx.strokeStyle = k % 2 === 0 ? primary : secondary;
      ctx.globalAlpha = wf * (1 - ringProg * 0.7) * 0.9;
      ctx.lineWidth = 8 - k * 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalAlpha = Math.min(1, wf * 1.65);
    const titleText = player.warpLabel || (goingUp ? '⬆️ TELEPORTED TO FLOOR 2!' : '⬇️ TELEPORTED TO FLOOR 1!');
    const subText = player.warpSub || '';
    ctx.font = '900 26px "Trebuchet MS", sans-serif';
    const titleW = ctx.measureText(titleText).width;
    ctx.font = '800 13.5px "Trebuchet MS", sans-serif';
    const subW = subText ? ctx.measureText(subText).width : 0;
    const tw = Math.min(W - 40, Math.max(titleW, subW, 420) + 44);
    const bh = subText ? 74 : 48;
    const bx = cx - tw / 2;
    const by = H * 0.35 - bh / 2;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = primary;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(bx, by, tw, bh, 18); ctx.fill(); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 26px "Trebuchet MS", sans-serif';
    ctx.fillStyle = '#facc15';
    ctx.fillText(titleText, cx, subText ? by + 26 : by + bh / 2);
    if (subText) {
      ctx.font = '800 13.5px "Trebuchet MS", sans-serif';
      ctx.fillStyle = '#e0f2fe';
      ctx.fillText(subText, cx, by + 54);
    }
    ctx.restore();
  }

  function render() {
    if (!stage) return;
    const L = curLayer();
    const m = L.map;
    const rows = m.length;
    const cols = m[0].length;
    if (mode !== 'playing') updateCamera(0.016, true);
    const camX = camState.x;
    const camY = camState.y;
    const horizonY = getHorizonY();
    const eyeH = camState.eyeH;
    const projectY = (worldH, dist) => horizonY - ((worldH - eyeH) * WALL_SCALE) / Math.max(0.09, dist);
    const TEX_SIZE = window.CartoonArt.TEX_SIZE;
    const animTick = Math.floor(time * 5);

    ctx.save();
    if (player.warpFlash > 0.02) {
      const zScale = 1 + player.warpFlash * 0.085;
      ctx.translate(W / 2, H / 2);
      ctx.scale(zScale, zScale);
      ctx.translate(-W / 2, -H / 2);
    }
    if (Math.abs(player.strafeRoll) > 0.001) {
      ctx.translate(W / 2, H / 2);
      ctx.rotate(player.strafeRoll);
      ctx.translate(-W / 2, -H / 2);
    }
    const shakeAmt = screenShakeEnabled ? Math.max(player.bonkShake * 10, player.camShake * 12) : 0;
    if (shakeAmt > 0.1) {
      ctx.translate((Math.random() - 0.5) * shakeAmt, (Math.random() - 0.5) * shakeAmt);
    }

    drawSkyAndPerspectiveFloor(horizonY);

    const zBuffer = new Float32Array(NUM_RAYS);
    const waterfallHits = new Array(NUM_RAYS).fill(null);
    const raySpans = new Array(NUM_RAYS);
    const dirX = Math.cos(player.angle);
    const dirY = Math.sin(player.angle);
    const tanHalf = Math.tan(FOV / 2);
    const planeX = -dirY * tanHalf;
    const planeY = dirX * tanHalf;

    // TRUE 2.5D SCULPTED TERRAIN RAYCASTER (Rolling Hills, Cliff Risers, Ponds, Bridges, Magma & Waterfalls!)
    for (let i = 0; i < NUM_RAYS; i++) {
      const cameraX = (2 * (i + 0.5)) / NUM_RAYS - 1;
      const rayDirX = dirX + planeX * cameraX;
      const rayDirY = dirY + planeY * cameraX;

      let mapX = Math.floor(camX);
      let mapY = Math.floor(camY);
      const deltaDistX = Math.abs(1 / (rayDirX || 1e-6));
      const deltaDistY = Math.abs(1 / (rayDirY || 1e-6));

      let stepX, stepY, sideDistX, sideDistY;
      if (rayDirX < 0) { stepX = -1; sideDistX = (camX - mapX) * deltaDistX; }
      else { stepX = 1; sideDistX = (mapX + 1.0 - camX) * deltaDistX; }
      if (rayDirY < 0) { stepY = -1; sideDistY = (camY - mapY) * deltaDistY; }
      else { stepY = 1; sideDistY = (mapY + 1.0 - camY) * deltaDistY; }

      const spans = [];
      let prevDist = 0.09;
      let prevGX = mapX;
      let prevGY = mapY;
      let prevH = getCellHeight(mapX, mapY);
      let prevBiome = getCellBiome(mapX, mapY);
      let prevRiserFromH = prevH;
      let prevSide = 0;

      let hit = 0;
      let hitSide = 0;
      let hitDist = 36;
      let steps = 0;

      while (hit === 0 && steps < 56) {
        steps++;
        let nextDist;
        if (sideDistX < sideDistY) {
          nextDist = sideDistX;
          sideDistX += deltaDistX;
          mapX += stepX;
          hitSide = 0;
        } else {
          nextDist = sideDistY;
          sideDistY += deltaDistY;
          mapY += stepY;
          hitSide = 1;
        }

        const safeFar = Math.max(prevDist, nextDist);
        spans.push({
          dNear: prevDist,
          dFar: safeFar,
          h: prevH,
          biome: prevBiome,
          gx: prevGX,
          gy: prevGY,
          riserFromH: prevRiserFromH,
          side: prevSide,
          yNear: projectY(prevH, prevDist),
          yFar: projectY(prevH, safeFar),
        });

        let cell = 1;
        if (mapY >= 0 && mapY < rows && mapX >= 0 && mapX < cols) cell = m[mapY][mapX];

        if (cell === 16) {
          // Record translucent walk-through Waterfall Curtain anchored cleanly to terrain elevation & matching canyon rim!
          const wfDist = Math.max(0.22, nextDist);
          const wfBaseH = getCellHeight(mapX, mapY);
          const wfTopH = Math.max(wfBaseH + 1.15, 1.44);
          if (!waterfallHits[i]) {
            let wfWallX = hitSide === 0 ? camY + wfDist * rayDirY : camX + wfDist * rayDirX;
            wfWallX -= Math.floor(wfWallX);
            let wfTexX = Math.floor(wfWallX * TEX_SIZE);
            if ((hitSide === 0 && rayDirX < 0) || (hitSide === 1 && rayDirY > 0)) wfTexX = TEX_SIZE - 1 - wfTexX;
            const yTop = projectY(wfTopH, wfDist);
            const yBot = projectY(wfBaseH, wfDist);
            waterfallHits[i] = {
              perpDist: wfDist,
              texX: wfTexX,
              drawStart: yTop,
              wallH: Math.max(2, yBot - yTop),
              yBot,
            };
          }
          const oldH = prevH;
          prevDist = Math.max(0.09, nextDist);
          prevGX = mapX;
          prevGY = mapY;
          prevH = wfBaseH;
          prevBiome = getCellBiome(mapX, mapY);
          prevRiserFromH = oldH;
          prevSide = hitSide;
          continue;
        }

        if (cell === 0) {
          const oldH = prevH;
          prevDist = Math.max(0.09, nextDist);
          prevGX = mapX;
          prevGY = mapY;
          prevH = getCellHeight(mapX, mapY);
          prevBiome = getCellBiome(mapX, mapY);
          prevRiserFromH = oldH;
          prevSide = hitSide;
        } else {
          hit = cell;
          hitDist = Math.max(0.14, nextDist);
        }
      }

      zBuffer[i] = hitDist;
      raySpans[i] = spans;

      const xPos = Math.floor(i * STRIP_W);
      const colW = Math.ceil(STRIP_W + 0.85);

      // 1. Draw Solid Wall / Canyon Cliff / Sky Railing at back of column
      if (hit > 0) {
        const isOpenRailing = hit >= 13 && hit <= 15;
        const wallBaseH = isOpenRailing ? prevH : Math.min(prevH, -0.18);
        const wallTopH = isOpenRailing ? (prevH + 0.92) : Math.max(prevH + 1.15, 1.44);
        const yWallTop = projectY(wallTopH, hitDist);
        const yWallBot = projectY(wallBaseH, hitDist);
        const wallH = Math.max(1, yWallBot - yWallTop);

        let wallX = hitSide === 0 ? camY + hitDist * rayDirY : camX + hitDist * rayDirX;
        wallX -= Math.floor(wallX);
        let texX = Math.floor(wallX * TEX_SIZE);
        if ((hitSide === 0 && rayDirX < 0) || (hitSide === 1 && rayDirY > 0)) {
          texX = TEX_SIZE - 1 - texX;
        }

        const tex = textures[hit] || textures[1];
        ctx.drawImage(tex, texX, 0, 1, TEX_SIZE, xPos, yWallTop, colW, wallH);

        if (!isOpenRailing) {
          if (hitSide === 1) {
            ctx.fillStyle = 'rgba(2, 6, 23, 0.14)';
            ctx.fillRect(xPos, yWallTop, colW, wallH);
          }
          ctx.fillStyle = '#020617';
          ctx.fillRect(xPos, yWallTop, colW, 2);
          ctx.fillRect(xPos, yWallBot - 2, colW, 2);
        } else {
          ctx.fillStyle = '#020617';
          ctx.fillRect(xPos, yWallBot - 2, colW, 2);
        }
      }

      // 2. Draw Walkable 2.5D Terrain Spans BACK-TO-FRONT (Top Surfaces + 3D Cliff/Hill Risers!)
      for (let k = spans.length - 1; k >= 0; k--) {
        const sp = spans[k];

        // Top Surface of walkable hill/valley/pond/bridge/lava tile (visible whenever tile is below eye height)
        if (sp.h < eyeH && sp.yNear > sp.yFar && sp.yFar < H && sp.yNear > 0) {
          const topY = Math.max(0, Math.floor(sp.yFar));
          const botY = Math.min(H, Math.ceil(sp.yNear + 0.7));
          if (botY > topY) {
            ctx.fillStyle = getTerrainTopColor(stageIndex, sp.biome, sp.h, sp.gx, sp.gy, animTick);
            ctx.fillRect(xPos, topY, colW, botY - topY);

            // Subtle crisp bridge plank railing stripes & water edge highlights!
            if (sp.biome === 'b' && sp.dNear < 14 && (botY - topY) >= 5) {
              ctx.fillStyle = stageIndex === 2 ? 'rgba(224, 242, 254, 0.45)' : 'rgba(2, 6, 23, 0.2)';
              ctx.fillRect(xPos, topY, colW, 1.5);
            }
          }
        }

        // 3D Vertical Cliff / Ramp Riser Face when stepping UP onto a hill, bridge, or pond shore!
        if (sp.h > sp.riserFromH + 0.015) {
          const yRiserTop = sp.yNear;
          const yRiserBot = projectY(sp.riserFromH, sp.dNear);
          if (yRiserBot > yRiserTop && yRiserTop < H && yRiserBot > 0) {
            const rt = Math.max(0, Math.floor(yRiserTop));
            const rb = Math.min(H, Math.ceil(yRiserBot + 0.7));
            if (rb > rt) {
              const rc = getTerrainRiserColors(stageIndex, sp.biome, sp.side);
              ctx.fillStyle = rc.wall;
              ctx.fillRect(xPos, rt, colW, rb - rt);
              // Cartoon turf / neon rim overhang + crisp dark ink crest edge!
              const lipH = Math.min(rb - rt, Math.max(2, Math.round((yRiserBot - yRiserTop) * 0.22)));
              ctx.fillStyle = rc.lip;
              ctx.fillRect(xPos, rt, colW, lipH);
              ctx.fillStyle = '#020617';
              ctx.fillRect(xPos, rt, colW, 1.5);
            }
          }
        }
      }
    }

    const sprites = [];
    for (const z of (L.ziplines || [])) {
      sprites.push({ type: 'prop', data: { kind: 'zipline_start', label: z.label, color: z.color, x: z.x1, y: z.y1 }, x: z.x1, y: z.y1, scale: 1.48 });
      sprites.push({ type: 'prop', data: { kind: 'zipline_end', color: z.color, x: z.x2, y: z.y2 }, x: z.x2, y: z.y2, scale: 1.28 });
    }
    for (const tp of L.teleporters) sprites.push({ type: 'prop', data: tp, x: tp.x, y: tp.y, scale: 1.25 });
    for (const jp of L.jumpPads) sprites.push({ type: 'prop', data: jp, x: jp.x, y: jp.y, scale: 0.85 });
    for (const pw of L.powerups) if (!pw.collected) sprites.push({ type: 'prop', data: pw, x: pw.x, y: pw.y, scale: 0.84 });
    for (const dr of (L.drops || [])) if (!dr.collected) sprites.push({ type: 'prop', data: dr, x: dr.x, y: dr.y, scale: 0.82 });
    for (const ch of (L.chests || [])) sprites.push({ type: 'prop', data: ch, x: ch.x, y: ch.y, scale: 0.94 });
    for (const b of (L.barrels || [])) if (!b.exploded) sprites.push({ type: 'prop', data: b, x: b.x, y: b.y, scale: 0.9 });
    for (const pn of (L.pinatas || [])) if (!pn.smashed) sprites.push({ type: 'prop', data: pn, x: pn.x, y: pn.y, scale: 0.9 });
    for (const dk of (L.secrets || [])) if (!dk.collected) sprites.push({ type: 'prop', data: dk, x: dk.x, y: dk.y, scale: 0.82 });
    for (const sc of L.scenicProps) {
      const scScale = sc.kind === 'tree' ? 1.55 : sc.kind === 'lily' ? 0.72 : sc.kind === 'mushroom' ? 0.95 : 1.32;
      sprites.push({ type: 'prop', data: sc, x: sc.x, y: sc.y, scale: scScale });
    }
    if (giftBox && !giftBox.collected && giftBox.layer === layerIndex) sprites.push({ type: 'prop', data: giftBox, x: giftBox.x, y: giftBox.y, scale: 0.88 });
    if (portal && portal.layer === layerIndex) sprites.push({ type: 'prop', data: portal, x: portal.x, y: portal.y, scale: 1.35 });
    for (const c of L.cupcakes) if (!c.collected) sprites.push({ type: 'prop', data: c, x: c.x, y: c.y, scale: 0.72 });
    for (const w of (L.wildAnimals || [])) {
      if (!w.tamed) sprites.push({ type: 'animal', data: w, x: w.x, y: w.y, scale: w.species === 'dragon' ? 0.92 : 0.84 });
    }
    for (const pet of pets) {
      if (pet.layer === layerIndex) sprites.push({ type: 'animal', data: pet, x: pet.x, y: pet.y, scale: pet.species === 'dragon' ? 0.92 : 0.84 });
    }
    for (const e of enemies) {
      if (e.layer !== layerIndex) continue;
      if (!e.cheered || e.cheerFloat < 0.72) {
        const sc = e.isBoss ? 1.65
          : e.kind === 'sprout' ? 0.72
          : e.kind === 'dino_bot' ? 1.08
          : e.kind === 'golem' ? 1.06
          : e.kind === 'knight_bot' ? 1.05
          : e.kind === 'astro_squid' ? 1.04
          : e.kind === 'octo_ufo' ? 0.98
          : e.kind === 'wasp_bot' ? 0.92
          : 0.96;
        sprites.push({ type: e.isCritter ? 'critter' : 'enemy', data: e, x: e.x, y: e.y, scale: sc });
      }
    }
    // Simple 3D Mode: Animated 3D Cartoon Explorer Hero standing cleanly below the center crosshair!
    if (cameraMode === '3d' && camState.dist >= 0.62) {
      const heroAlpha = Math.max(0, Math.min(1, (camState.dist - 0.62) / 0.62));
      sprites.push({
        type: 'hero',
        data: {
          isMoving: player.isMoving,
          dashing: player.dashFlash > 0.1,
          onZipline: Boolean(player.zipline),
          jumpZ: player.jumpZ,
          walkBob: player.walkBob,
          recoil: weaponRecoil,
          muzzleFlash,
          kickAnim,
          weaponId: WEAPONS[currentWeaponIdx].id,
          turbo: player.turboTimer,
          shield: player.shield,
          hurtFlash: player.bonkShake,
          alpha: heroAlpha,
        },
        x: player.x,
        y: player.y,
        scale: 0.74,
      });
    }
    for (const sw of shockwaves) sprites.push({ type: 'shockwave', data: sw, x: sw.x, y: sw.y, scale: sw.scale });
    for (const p of projectiles) sprites.push({ type: 'proj', data: p, x: p.x, y: p.y, scale: p.kind === 'bfg' ? 1.25 : (p.kind === 'mortar' ? 1.1 : (p.kind === 'pet_shot' ? 0.76 : 0.86)) });
    for (const pt of particles) sprites.push({ type: 'particle', data: pt, x: pt.x, y: pt.y, scale: 0.42 });
    for (const ft of floatTexts) sprites.push({ type: 'text', data: ft, x: ft.x, y: ft.y, scale: 1.0 });

    sprites.forEach((s) => { s.dist = Math.hypot(s.x - camX, s.y - camY); });
    sprites.sort((a, b) => b.dist - a.dist);

    const invDet = 1.0 / (planeX * dirY - dirX * planeY);

    // Helper: compute foreground hill-crest clip Y at a ray for depth transformY
    function getRayHillClipY(rIdx, distLimit) {
      const spList = raySpans[rIdx];
      if (!spList) return H;
      let clipY = H;
      for (let k = 0; k < spList.length; k++) {
        const sp = spList[k];
        if (sp.dNear >= distLimit - 0.1) break;
        if (sp.yNear < clipY) clipY = sp.yNear;
        if (sp.dFar < distLimit - 0.1 && sp.yFar < clipY) clipY = sp.yFar;
      }
      return clipY;
    }

    // Prepare projected sprites and partition into Behind-Waterfall (Pass A) vs Front-of-Waterfall (Pass C)!
    const behindWfSprites = [];
    const frontWfSprites = [];
    for (const s of sprites) {
      const isHero = s.type === 'hero';
      const minDist = isHero ? 0.62 : ((s.type === 'animal' && s.data.tamed) ? 0.55 : 0.25);
      if (s.dist < minDist) continue;
      const sx = s.x - camX;
      const sy = s.y - camY;
      const transformX = invDet * (dirY * sx - dirX * sy);
      const transformY = invDet * (-planeY * sx + planeX * sy);
      if (transformY <= 0.18) continue;

      const screenX = (W / 2) * (1 + transformX / transformY);
      const spriteSize = (WALL_SCALE / transformY) * s.scale;
      let halfSpan = Math.max(STRIP_W * 2, spriteSize * 0.6);
      if (s.type === 'shockwave') {
        const swProg = 1 - Math.max(0, s.data.life / s.data.maxLife);
        halfSpan = Math.max(STRIP_W * 2, spriteSize * (0.45 + swProg * 1.55));
      }
      if (screenX + halfSpan < 0 || screenX - halfSpan > W) continue;

      const startRay = Math.max(0, Math.floor((screenX - halfSpan) / STRIP_W));
      const endRay = Math.min(NUM_RAYS - 1, Math.ceil((screenX + halfSpan) / STRIP_W));
      if (startRay > endRay) continue;

      let visLeft = -1;
      let visRight = -1;
      if (isHero) {
        visLeft = startRay;
        visRight = endRay;
      } else {
        for (let rIdx = startRay; rIdx <= endRay; rIdx++) {
          if (transformY < zBuffer[rIdx] + 0.12) {
            if (visLeft === -1) visLeft = rIdx;
            visRight = rIdx;
          }
        }
      }
      if (visLeft === -1) continue;

      const centerRay = Math.max(visLeft, Math.min(visRight, Math.floor(screenX / STRIP_W)));
      const behindWf = Boolean(waterfallHits[centerRay] && transformY > waterfallHits[centerRay].perpDist);
      const occluded = !isHero && (visLeft > startRay || visRight < endRay);

      // Ground feet cleanly to the exact 2.5D rendered cell floor (zero sinking on tall trees, Boss, hero, or bridge/hill rims!)
      const cellH = getCellHeight(Math.floor(s.x), Math.floor(s.y));
      let sGroundH;
      if (isHero) {
        sGroundH = player.terrainZ + player.jumpZ * 0.44;
      } else if (s.type === 'animal' && s.data.tamed && player.zipline) {
        sGroundH = player.terrainZ + player.jumpZ * 0.34;
      } else if (s.type === 'proj') {
        sGroundH = Math.max(getTerrainHeight(s.x, s.y), cellH - 0.04) + (s.data.airZ || 0);
      } else {
        sGroundH = s.type === 'prop' ? cellH : Math.max(getTerrainHeight(s.x, s.y), cellH - 0.04);
      }
      const yFloor = projectY(sGroundH, transformY);
      const midScreenY = projectY(sGroundH + 0.48, transformY);
      const hillClipY = (s.type === 'text' || isHero) ? H : Math.max(
        getRayHillClipY(centerRay, transformY),
        Math.min(getRayHillClipY(visLeft, transformY), getRayHillClipY(visRight, transformY))
      );
      if (s.type !== 'text' && !isHero && yFloor - spriteSize * 1.15 > hillClipY) continue;

      const item = { s, screenX, yFloor, midScreenY, spriteSize, transformY, visLeft, visRight, occluded, hillClipY };
      if (behindWf) behindWfSprites.push(item);
      else frontWfSprites.push(item);
    }

    function drawProjectedSprite(item) {
      const { s, screenX, yFloor, midScreenY, spriteSize, transformY, visLeft, visRight, occluded, hillClipY } = item;
      const perpDist = transformY;
      const dropLift = (s.type === 'prop' && s.data.z) ? (s.data.z * WALL_SCALE * 0.25) / perpDist : 0;

      ctx.save();
      const needsHillClip = hillClipY < H - 1 && (yFloor + 6 > hillClipY);
      if (occluded || needsHillClip) {
        const cx0 = occluded ? visLeft * STRIP_W : 0;
        const cw0 = occluded ? (visRight - visLeft + 1) * STRIP_W : W;
        const ch0 = needsHillClip ? Math.max(0, hillClipY + 2) : H;
        ctx.beginPath();
        ctx.rect(cx0, 0, cw0, ch0);
        ctx.clip();
      }

      if (s.type === 'hero') {
        window.CartoonArt.drawCartoonHero(ctx, screenX, yFloor - spriteSize * 0.476, spriteSize, s.data, time);
      } else if (s.type === 'animal') {
        window.CartoonArt.drawAnimalCompanion(ctx, screenX, yFloor - spriteSize * 0.37, spriteSize, s.data, time);
      } else if (s.type === 'critter') {
        window.CartoonArt.drawBlockyCritter(ctx, screenX, yFloor - spriteSize * 0.41, spriteSize, s.data, time);
      } else if (s.type === 'enemy') {
        window.CartoonArt.drawCartoonEnemy(ctx, screenX, yFloor - spriteSize * 0.41, spriteSize, s.data, time);
      } else if (s.type === 'prop') {
        const pk = s.data.kind;
        const isPondLily = pk === 'lily';
        const isFloatingPickup = s.data.isDrop || pk === 'cupcake' || pk === 'hp_cell' || pk === 'shield' || pk === 'turbo' || pk === 'freeze' || pk === 'mega_star' || pk === 'pack_up' || pk === 'pet_upgrade' || pk === 'gift' || pk === 'secret_duck';
        const propDrawY = isPondLily
          ? (yFloor - spriteSize * 0.23)
          : isFloatingPickup
            ? (yFloor - spriteSize * 0.46 - dropLift)
            : (yFloor - spriteSize * 0.39);
        window.CartoonArt.drawCartoonProp(ctx, screenX, propDrawY, spriteSize, s.data, time);
      } else if (s.type === 'shockwave') {
        window.CartoonArt.drawShockwave(ctx, screenX, midScreenY, spriteSize, s.data);
      } else if (s.type === 'proj') {
        const projZOff = (s.data.z || 0) * (WALL_SCALE * 0.32) / perpDist;
        window.CartoonArt.drawProjectile(ctx, screenX, midScreenY - projZOff, spriteSize, s.data, time);
      } else if (s.type === 'particle') {
        const pt = s.data;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = '#020617'; ctx.lineWidth = 2;
        const pr = Math.max(2.5, (pt.size / perpDist) * 1.1);
        const py = midScreenY - (pt.z * WALL_SCALE * 0.3) / perpDist;
        ctx.beginPath(); ctx.arc(screenX, py, pr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (s.type === 'text') {
        const ft = s.data;
        ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
        const fontSize = Math.min(26, Math.max(13, Math.floor(34 / perpDist)));
        ctx.font = `900 ${fontSize}px "Trebuchet MS", sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#020617';
        const ty = midScreenY - (44 + ft.zOffset) / Math.max(0.85, perpDist * 0.65);
        ctx.strokeText(ft.text, screenX, ty);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, screenX, ty);
      }
      ctx.restore();
    }

    // PASS A: Draw sprites hidden BEHIND the shimmering Waterfall Curtain (treasure glimmers through!)
    for (const item of behindWfSprites) drawProjectedSprite(item);

    // PASS B: Draw animated downward-scrolling Semi-Transparent Shimmering Waterfall Curtain (Tile 16)!
    const wfTex = textures[16];
    if (wfTex) {
      const scrollY = Math.floor((time * 180) % TEX_SIZE);
      const topSrcY = (TEX_SIZE - scrollY) % TEX_SIZE;
      const slice1H = TEX_SIZE - topSrcY;
      const slice2H = TEX_SIZE - slice1H;
      ctx.save();
      for (let i = 0; i < NUM_RAYS; i++) {
        const wf = waterfallHits[i];
        if (!wf || wf.perpDist >= zBuffer[i]) continue;
        const wfClipY = getRayHillClipY(i, wf.perpDist);
        if (wf.drawStart >= wfClipY) continue;
        const xPos = Math.floor(i * STRIP_W);
        const wSpan = Math.ceil(STRIP_W + 0.85);
        ctx.save();
        if (wfClipY < wf.yBot) {
          ctx.beginPath();
          ctx.rect(xPos, 0, wSpan, wfClipY + 1);
          ctx.clip();
        }
        const h1 = wf.wallH * (slice1H / TEX_SIZE);
        ctx.globalAlpha = 0.66;
        if (slice1H > 0) {
          ctx.drawImage(wfTex, wf.texX, topSrcY, 1, slice1H, xPos, wf.drawStart, wSpan, h1 + 0.5);
        }
        if (slice2H > 0) {
          ctx.drawImage(wfTex, wf.texX, 0, 1, slice2H, xPos, wf.drawStart + h1, wSpan, wf.wallH - h1 + 0.5);
        }
        ctx.globalAlpha = 0.86;
        ctx.fillStyle = '#e0f2fe';
        const foamH = Math.max(3, wf.wallH * 0.055);
        ctx.fillRect(xPos, wf.drawStart, wSpan, foamH);
        ctx.fillRect(xPos, wf.drawStart + wf.wallH - foamH * 1.15, wSpan, foamH * 1.15);
        ctx.restore();
      }
      ctx.restore();
    }

    // PASS B2: Draw 3D Overhead Suspended Zipline Cables across the sky (so Hero's pulley & towers sit cleanly in front!)
    renderZiplineCables(camX, camY, horizonY, eyeH, dirX, dirY, planeX, planeY, invDet, zBuffer);

    // PASS C: Draw all sprites IN FRONT OF waterfalls & zipline cables cleanly on top!
    for (const item of frontWfSprites) drawProjectedSprite(item);

    // Draw 3D Electric Lightning Beams (Shock-Railgun & Mega-Nova Tethers!)
    renderBeams(camX, camY, horizonY, eyeH, dirX, dirY, planeX, planeY, invDet, zBuffer);

    // Dynamic World Atmosphere (Floating Valley Pollen / Volcano Embers / Starlight Sparks!)
    for (let i = 0; i < 12; i++) {
      const ax = ((i * 173 + time * (26 + (i % 3) * 12) - player.angle * 180) % W + W) % W;
      const ay = ((H - ((time * (22 + (i % 4) * 9) + i * 71) % H)) + H) % H;
      ctx.fillStyle = stageIndex === 0
        ? (i % 2 === 0 ? 'rgba(254,240,138,0.75)' : 'rgba(134,239,172,0.72)')
        : stageIndex === 1
          ? (i % 2 === 0 ? 'rgba(249,115,22,0.82)' : 'rgba(250,204,21,0.82)')
          : (i % 2 === 0 ? 'rgba(56,189,248,0.75)' : 'rgba(232,121,249,0.75)');
      ctx.beginPath(); ctx.arc(ax, ay, 2.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }

    // Cartoon Radial Wind Speed-Lines while soaring on a 3D Zipline!
    if (mode === 'playing' && player.zipline) {
      ctx.save();
      const cx0 = W * 0.5;
      const cy0 = H * 0.46;
      ctx.lineCap = 'round';
      for (let w = 0; w < 18; w++) {
        const ang = (w / 18) * Math.PI * 2 + Math.sin(time * 5 + w) * 0.06;
        const rIn = W * 0.34 + ((time * 280 + w * 43) % 90);
        const rOut = rIn + 70 + (w % 3) * 26;
        ctx.strokeStyle = w % 2 === 0 ? 'rgba(255, 255, 255, 0.52)' : 'rgba(56, 189, 248, 0.58)';
        ctx.lineWidth = w % 3 === 0 ? 4 : 2.5;
        ctx.beginPath();
        ctx.moveTo(cx0 + Math.cos(ang) * rIn, cy0 + Math.sin(ang) * rIn);
        ctx.lineTo(cx0 + Math.cos(ang) * rOut, cy0 + Math.sin(ang) * rOut);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Directional Crimson Hit-Arcs around Crosshair + First-Person Blaster Viewmodel (ONLY in '1p' mode!)
    if (mode === 'playing') {
      renderDamageArcs();
      if (cameraMode === '1p') {
        const wp = WEAPONS[currentWeaponIdx];
        window.CartoonArt.drawWeaponViewmodel(
          ctx, W, H, wp.id, weaponRecoil, player.walkBob, time, muzzleFlash,
          player.turboTimer > 0, equipAnim, minigunHeat
        );
        if (kickAnim > 0) {
          window.CartoonArt.drawSpringKick(ctx, W, H, kickAnim);
        }
      }
    }

    if (player.dashFlash > 0) {
      ctx.strokeStyle = `rgba(56, 189, 248, ${player.dashFlash * 0.65})`;
      ctx.lineWidth = 18;
      ctx.strokeRect(0, 0, W, H);
    }

    // Refreshing Waterfall Splash Screen Mist & Droplets!
    if (player.waterSplash > 0) {
      ctx.save();
      ctx.strokeStyle = `rgba(34, 211, 238, ${player.waterSplash * 0.72})`;
      ctx.lineWidth = 24;
      ctx.strokeRect(0, 0, W, H);
      ctx.fillStyle = `rgba(103, 232, 249, ${player.waterSplash * 0.22})`;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = `rgba(224, 242, 254, ${player.waterSplash * 0.85})`;
      for (let d = 0; d < 16; d++) {
        const dx = ((d * 83 + 47) % W);
        const dy = ((d * 61 + (1 - player.waterSplash) * 260) % H);
        ctx.beginPath(); ctx.ellipse(dx, dy, 4 + (d % 4), 8 + (d % 5) * 2, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    if (player.freezeFlash > 0) {
      ctx.strokeStyle = `rgba(103, 232, 249, ${player.freezeFlash * 0.8})`;
      ctx.lineWidth = 26;
      ctx.strokeRect(0, 0, W, H);
      ctx.fillStyle = `rgba(186, 230, 253, ${player.freezeFlash * 0.18})`;
      ctx.fillRect(0, 0, W, H);
    }

    if (player.warpFlash > 0) {
      renderWarpVortex();
    }

    if (player.bonkShake > 0) {
      ctx.fillStyle = `rgba(239, 68, 68, ${player.bonkShake * 0.24})`;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.restore();
    renderMinimap();
  }

  // HUGE, Kid-Readable Sculpted Biome & Elevation Minimap Radar (Shows Hills, Ponds, Bridges, Magma & Guarding Pets!)
  function renderMinimap() {
    if (!layersState.length || minimapFrame.classList.contains('hidden')) return;
    const L = curLayer();
    const m = L.map;
    const rows = m.length;
    const cols = m[0].length;
    const cw = miniCanvas.width;
    const ch = miniCanvas.height;
    const cell = Math.min(cw / cols, ch / rows);
    const offX = (cw - cols * cell) * 0.5;
    const offY = (ch - rows * cell) * 0.5;
    const mx = (wx) => offX + wx * cell;
    const my = (wy) => offY + wy * cell;

    miniCtx.fillStyle = '#020617';
    miniCtx.fillRect(0, 0, cw, ch);

    // Draw sculpted organic world tiles shaded by Biome & Hill Elevation!
    const wfPulse = Math.sin(time * 8) > 0 ? '#22d3ee' : '#67e8f9';
    const lavaPulse = Math.sin(time * 6) > 0 ? '#f97316' : '#fb923c';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const tile = m[y][x];
        if (tile === 0) {
          const b = getCellBiome(x, y);
          const h = getCellHeight(x, y);
          if (b === 'w') {
            miniCtx.fillStyle = '#0ea5e9'; // Sparkling Pond / Lagoon!
          } else if (b === 'l') {
            miniCtx.fillStyle = lavaPulse; // Glowing Magma River!
          } else if (b === 'b') {
            miniCtx.fillStyle = stageIndex === 2 ? '#6366f1' : '#d97706'; // Bridges!
          } else if (b === 'c') {
            miniCtx.fillStyle = '#0d9488'; // Secret Grotto!
          } else if (stageIndex === 0) {
            miniCtx.fillStyle = h >= 0.44 ? '#4ade80' : (h >= 0.20 ? '#22c55e' : '#166534');
          } else if (stageIndex === 1) {
            miniCtx.fillStyle = h >= 0.36 ? '#78716c' : (h >= 0.16 ? '#57534e' : '#3f3f46');
          } else {
            miniCtx.fillStyle = h >= 0.34 ? '#6366f1' : (h >= 0.16 ? '#4338ca' : '#1e1b4b');
          }
          miniCtx.fillRect(offX + x * cell, offY + y * cell, cell + 0.2, cell + 0.2);
        } else if (tile === 16) {
          miniCtx.fillStyle = wfPulse; // Shimmering aqua Waterfall Curtain!
          miniCtx.fillRect(offX + x * cell, offY + y * cell, cell + 0.2, cell + 0.2);
        } else if (tile >= 13 && tile <= 15) {
          miniCtx.fillStyle = '#818cf8'; // Indigo Floor-2 railing
          miniCtx.fillRect(offX + x * cell, offY + y * cell, cell - 0.3, cell - 0.3);
        } else {
          // Only outline cliff walls touching walkable space so organic non-rectangular shapes POP cleanly!
          const touchesWalk =
            (x > 0 && (m[y][x - 1] === 0 || m[y][x - 1] === 16)) ||
            (x < cols - 1 && (m[y][x + 1] === 0 || m[y][x + 1] === 16)) ||
            (y > 0 && (m[y - 1][x] === 0 || m[y - 1][x] === 16)) ||
            (y < rows - 1 && (m[y + 1][x] === 0 || m[y + 1][x] === 16));
          if (touchesWalk) {
            miniCtx.fillStyle = stageIndex === 0 ? '#475569' : (stageIndex === 1 ? '#57534e' : '#4c1d95');
            miniCtx.fillRect(offX + x * cell, offY + y * cell, cell - 0.3, cell - 0.3);
          }
        }
      }
    }

    // Blast Barrels (small dark-bordered red squares)
    for (const b of (L.barrels || [])) {
      if (b.exploded) continue;
      miniCtx.fillStyle = '#ef4444';
      miniCtx.strokeStyle = '#020617'; miniCtx.lineWidth = 1;
      miniCtx.fillRect(mx(b.x) - 2.3, my(b.y) - 2.3, 4.6, 4.6);
      miniCtx.strokeRect(mx(b.x) - 2.3, my(b.y) - 2.3, 4.6, 4.6);
    }

    // Loot Crates (Pinatas), Mystery Chests & Mega Supply Armory Crate
    for (const pn of (L.pinatas || [])) {
      if (pn.smashed) continue;
      miniCtx.fillStyle = '#f59e0b';
      miniCtx.fillRect(mx(pn.x) - 2.5, my(pn.y) - 2.5, 5.0, 5.0);
    }
    for (const ch of (L.chests || [])) {
      if (ch.opened) continue;
      const cx0 = mx(ch.x);
      const cy0 = my(ch.y);
      const pulse = 3.8 + Math.sin(time * 7) * 0.7;
      miniCtx.fillStyle = '#facc15';
      miniCtx.strokeStyle = '#b45309'; miniCtx.lineWidth = 1.6;
      miniCtx.fillRect(cx0 - pulse, cy0 - pulse, pulse * 2, pulse * 2);
      miniCtx.strokeRect(cx0 - pulse, cy0 - pulse, pulse * 2, pulse * 2);
    }
    if (giftBox && !giftBox.collected && giftBox.layer === layerIndex) {
      miniCtx.fillStyle = '#facc15';
      miniCtx.strokeStyle = '#ef4444'; miniCtx.lineWidth = 1.6;
      miniCtx.fillRect(mx(giftBox.x) - 3.5, my(giftBox.y) - 3.5, 7, 7);
      miniCtx.strokeRect(mx(giftBox.x) - 3.5, my(giftBox.y) - 3.5, 7, 7);
    }

    // Visible Powerups, Health Cells & Random Loot Drops (keep Waterfall Stash secret until discovered!)
    const allLoot = [...(L.powerups || []), ...(L.drops || []), ...(L.cupcakes || [])];
    for (const lt of allLoot) {
      if (lt.collected) continue;
      if (!waterfallDiscovered && isInsideWaterfallZone(lt, L)) continue;
      const lx = mx(lt.x);
      const ly = my(lt.y);
      if (lt.kind === 'hp_cell' || lt.kind === 'cupcake') {
        miniCtx.fillStyle = '#4ade80';
        miniCtx.fillRect(lx - 3, ly - 1.1, 6, 2.2);
        miniCtx.fillRect(lx - 1.1, ly - 3, 2.2, 6);
      } else {
        miniCtx.fillStyle = lt.kind === 'freeze'
          ? '#67e8f9'
          : (lt.kind === 'pack_up' ? '#38bdf8' : (lt.kind === 'pet_upgrade' ? '#ec4899' : '#fde047'));
        miniCtx.beginPath(); miniCtx.arc(lx, ly, 3.2, 0, Math.PI * 2); miniCtx.fill();
      }
    }

    // Wild Animals (Pulsing Bright Pink Diamonds so kids instantly spot adoptable animals; Waterfall Dragons stay secret until discovered!)
    for (const w of (L.wildAnimals || [])) {
      if (w.tamed) continue;
      if (!waterfallDiscovered && isInsideWaterfallZone(w, L)) continue;
      const wx = mx(w.x);
      const wy = my(w.y);
      const wr = 4.5 + Math.sin(time * 7 + w.bobOffset) * 0.8;
      miniCtx.save();
      miniCtx.translate(wx, wy);
      miniCtx.fillStyle = '#ec4899';
      miniCtx.strokeStyle = '#ffffff'; miniCtx.lineWidth = 1.4;
      miniCtx.beginPath();
      miniCtx.moveTo(0, -wr); miniCtx.lineTo(wr, 0); miniCtx.lineTo(0, wr); miniCtx.lineTo(-wr, 0);
      miniCtx.closePath(); miniCtx.fill(); miniCtx.stroke();
      miniCtx.restore();
    }

    // 🎢 Glowing Animated Dashed Zipline Routes + Launch/Landing Pins on the Big Map!
    for (const z of (L.ziplines || [])) {
      const zx1 = mx(z.x1);
      const zy1 = my(z.y1);
      const zx2 = mx(z.x2);
      const zy2 = my(z.y2);
      const col = z.color || '#facc15';
      miniCtx.save();
      miniCtx.strokeStyle = '#020617';
      miniCtx.lineWidth = 4.2;
      miniCtx.beginPath(); miniCtx.moveTo(zx1, zy1); miniCtx.lineTo(zx2, zy2); miniCtx.stroke();
      miniCtx.strokeStyle = col;
      miniCtx.lineWidth = 2.2;
      miniCtx.setLineDash([5, 4]);
      miniCtx.lineDashOffset = -time * 22;
      miniCtx.beginPath(); miniCtx.moveTo(zx1, zy1); miniCtx.lineTo(zx2, zy2); miniCtx.stroke();
      miniCtx.setLineDash([]);
      // Launch tower bright gold dot + landing pad cyan dot
      miniCtx.fillStyle = col;
      miniCtx.strokeStyle = '#020617'; miniCtx.lineWidth = 1.4;
      miniCtx.beginPath(); miniCtx.arc(zx1, zy1, 4.4 + Math.sin(time * 7) * 0.6, 0, Math.PI * 2); miniCtx.fill(); miniCtx.stroke();
      miniCtx.fillStyle = '#38bdf8';
      miniCtx.beginPath(); miniCtx.arc(zx2, zy2, 3.0, 0, Math.PI * 2); miniCtx.fill(); miniCtx.stroke();
      miniCtx.restore();
    }

    // Iconic Single Sky Lift (Pulsing Cyan/Purple Diamond Badge + ▲ / ▼ arrow!)
    for (const tp of L.teleporters) {
      const tx = mx(tp.x);
      const ty = my(tp.y);
      const goingUp = tp.kind === 'stairs_up';
      const pulse = 6.5 + Math.sin(time * 7) * 1.2;
      miniCtx.save();
      miniCtx.translate(tx, ty);
      miniCtx.fillStyle = goingUp ? '#22d3ee' : '#a855f7';
      miniCtx.strokeStyle = '#ffffff'; miniCtx.lineWidth = 1.6;
      miniCtx.beginPath();
      miniCtx.moveTo(0, -pulse); miniCtx.lineTo(pulse, 0); miniCtx.lineTo(0, pulse); miniCtx.lineTo(-pulse, 0);
      miniCtx.closePath(); miniCtx.fill(); miniCtx.stroke();
      miniCtx.fillStyle = '#020617';
      miniCtx.font = '900 8px sans-serif';
      miniCtx.textAlign = 'center'; miniCtx.textBaseline = 'middle';
      miniCtx.fillText(goingUp ? '▲' : '▼', 0, 0.5);
      miniCtx.restore();
    }

    // Exit Portal (Distinct Pulsing Gold Ring when unlocked, Slate Lock when locked!)
    if (portal && portal.layer === layerIndex) {
      const px0 = mx(portal.x);
      const py0 = my(portal.y);
      const pr = portal.unlocked ? 6.8 + Math.sin(time * 8) * 1.5 : 4.5;
      miniCtx.fillStyle = portal.unlocked ? '#facc15' : '#64748b';
      miniCtx.strokeStyle = portal.unlocked ? '#22c55e' : '#0f172a';
      miniCtx.lineWidth = 2.2;
      miniCtx.beginPath(); miniCtx.arc(px0, py0, pr, 0, Math.PI * 2); miniCtx.fill(); miniCtx.stroke();
    }

    // Glowing Animated Dashed Walkthrough Guide Line from Player -> Next Monster / Sky Lift / Exit Portal!
    const px = mx(player.x);
    const py = my(player.y);
    if (guideTarget) {
      const gx = mx(guideTarget.x);
      const gy = my(guideTarget.y);
      miniCtx.save();
      miniCtx.strokeStyle = guideMode === 'portal'
        ? '#facc15'
        : (guideMode === 'lift' ? '#22d3ee' : (guideMode === 'down' ? '#c084fc' : '#fb7185'));
      miniCtx.lineWidth = 2.2;
      miniCtx.setLineDash([5, 4]);
      miniCtx.lineDashOffset = -time * 24;
      miniCtx.beginPath();
      miniCtx.moveTo(px, py);
      miniCtx.lineTo(gx, gy);
      miniCtx.stroke();
      miniCtx.restore();
    }

    // Monsters: Red Circles, Pulsing Purple Ring (Boss), Cyan Ring if Frozen!
    for (const e of enemies) {
      if (e.cheered || e.layer !== layerIndex) continue;
      const ex = mx(e.x);
      const ey = my(e.y);
      miniCtx.save();
      miniCtx.translate(ex, ey);
      if (e.isBoss) {
        const br = 6.5 + Math.sin(time * 8) * 1.2;
        miniCtx.fillStyle = '#a855f7';
        miniCtx.strokeStyle = '#facc15'; miniCtx.lineWidth = 2;
        miniCtx.beginPath(); miniCtx.arc(0, 0, br, 0, Math.PI * 2); miniCtx.fill(); miniCtx.stroke();
      } else if (e.isCritter) {
        miniCtx.fillStyle = e.freezeTimer > 0 ? '#67e8f9' : '#f97316';
        miniCtx.strokeStyle = '#020617'; miniCtx.lineWidth = 1.2;
        miniCtx.beginPath();
        miniCtx.moveTo(0, -4.2); miniCtx.lineTo(4.2, 0); miniCtx.lineTo(0, 4.2); miniCtx.lineTo(-4.2, 0);
        miniCtx.closePath(); miniCtx.fill(); miniCtx.stroke();
      } else {
        miniCtx.fillStyle = e.freezeTimer > 0 ? '#67e8f9' : '#f43f5e';
        miniCtx.strokeStyle = '#020617'; miniCtx.lineWidth = 1.2;
        miniCtx.beginPath(); miniCtx.arc(0, 0, 4.2, 0, Math.PI * 2); miniCtx.fill(); miniCtx.stroke();
      }
      miniCtx.restore();
    }

    // Heroic Adopted Pet Pack Companions (Cyan Shield Ring when Guarding in Front!)
    for (const pet of pets) {
      if (pet.layer !== layerIndex) continue;
      const petX = mx(pet.x);
      const petY = my(pet.y);
      if (pet.aiState === 'guard' || (pet.shieldFlash || 0) > 0) {
        miniCtx.strokeStyle = (pet.shieldFlash || 0) > 0 ? '#facc15' : '#38bdf8';
        miniCtx.lineWidth = 2.0;
        miniCtx.beginPath(); miniCtx.arc(petX, petY, 5.6, 0, Math.PI * 2); miniCtx.stroke();
      }
      miniCtx.fillStyle = '#4ade80';
      miniCtx.strokeStyle = '#ffffff'; miniCtx.lineWidth = 1.5;
      miniCtx.beginPath(); miniCtx.arc(petX, petY, 3.4, 0, Math.PI * 2); miniCtx.fill(); miniCtx.stroke();
    }

    // Big Bold Player Arrow + Bright 100° FOV Vision Cone!
    miniCtx.save();
    miniCtx.translate(px, py);
    miniCtx.rotate(player.angle);
    miniCtx.fillStyle = 'rgba(74, 222, 128, 0.28)';
    miniCtx.beginPath(); miniCtx.moveTo(0, 0); miniCtx.arc(0, 0, 38, -FOV / 2, FOV / 2); miniCtx.closePath(); miniCtx.fill();

    miniCtx.fillStyle = '#4ade80';
    miniCtx.strokeStyle = '#ffffff'; miniCtx.lineWidth = 1.8;
    miniCtx.beginPath(); miniCtx.moveTo(8.5, 0); miniCtx.lineTo(-5.5, -5.2); miniCtx.lineTo(-3.2, 0); miniCtx.lineTo(-5.5, 5.2); miniCtx.closePath();
    miniCtx.fill(); miniCtx.stroke();
    miniCtx.restore();
  }

  // ===== INPUT & UI EVENTS =====
  window.addEventListener('keydown', (e) => {
    const firstPress = !keys[e.code];
    keys[e.code] = true;

    if (e.code === 'KeyP' && (mode === 'playing' || mode === 'paused')) {
      togglePause();
      return;
    }

    if (e.code === 'KeyV' && firstPress && (mode === 'playing' || mode === 'paused')) {
      setCameraMode(cameraMode === '3d' ? '1p' : '3d');
      return;
    }

    if (mode !== 'playing') return;

    if (e.code === 'Space') e.preventDefault();
    if (e.code === 'Tab') {
      e.preventDefault();
      minimapFrame.classList.toggle('hidden');
    }
    if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && firstPress) doTurboDash();
    if (e.code === 'KeyF' && firstPress) swapNearestWildAnimal();
    if (e.code === 'KeyX') doBoingKick();
    if (e.code === 'KeyC') doCartoonHop();
    if (e.code === 'KeyM') {
      const muted = audio.toggleMute();
      document.getElementById('btn-sound').textContent = muted ? '🔇' : '🔊';
    }
    if (e.code === 'KeyH') {
      showMascot(getSmartHint(), 6.0);
    }
    if (e.code >= 'Digit1' && e.code <= 'Digit8') {
      selectWeapon(Number(e.code.replace('Digit', '')) - 1);
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  canvas.addEventListener('mousedown', (e) => {
    if (mode !== 'playing') return;
    audio.ensureContext();
    if (e.button === 2) {
      doBoingKick();
      return;
    }
    if (e.button !== 0) return;
    mouseDown = true;
    draggingLook = true;
    lastMouseX = e.clientX;
    fireWeapon();
    if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
      canvas.requestPointerLock();
    }
  });

  if (chkShake) {
    chkShake.addEventListener('change', () => {
      screenShakeEnabled = chkShake.checked;
    });
  }

  // FIXED: Guard mouseup with e.button === 0 so Right-Click Kick/Parry never cancels Left-Click auto-fire!
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) {
      mouseDown = false;
      draggingLook = false;
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (mode !== 'playing') return;
    if (document.pointerLockElement === canvas) {
      player.angle += e.movementX * 0.0028;
    } else if (draggingLook) {
      const deltaX = e.clientX - lastMouseX;
      lastMouseX = e.clientX;
      player.angle += deltaX * 0.0055;
    }
  });

  window.addEventListener('wheel', (e) => {
    if (mode !== 'playing') return;
    const nextIdx = (currentWeaponIdx + (e.deltaY > 0 ? 1 : -1) + WEAPONS.length) % WEAPONS.length;
    selectWeapon(nextIdx);
  });

  function togglePause() {
    if (mode === 'playing') {
      mode = 'paused';
      audio.setPaused(true);
      clearInputs();
      if (document.pointerLockElement) document.exitPointerLock();
      pauseScreen.classList.remove('hidden');
    } else if (mode === 'paused') {
      mode = 'playing';
      audio.setPaused(false);
      pauseScreen.classList.add('hidden');
    }
  }

  document.querySelectorAll('.stage-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.stage-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedStartStage = Number(btn.dataset.stage) || 0;
    });
  });

  document.querySelectorAll('.cam-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.ensureContext();
      setCameraMode(btn.dataset.cam === '1p' ? '1p' : '3d');
    });
  });

  if (btnCam) {
    btnCam.addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      audio.ensureContext();
      setCameraMode(cameraMode === '3d' ? '1p' : '3d');
    });
  }

  if (btnPauseCam) {
    btnPauseCam.addEventListener('click', (e) => {
      e.currentTarget.blur();
      audio.ensureContext();
      setCameraMode(cameraMode === '3d' ? '1p' : '3d');
    });
  }

  document.getElementById('btn-play').addEventListener('click', () => {
    audio.ensureContext();
    score = 0;
    stageStartScore = 0;
    titleScreen.classList.add('hidden');
    hud.classList.remove('hidden');
    mode = 'playing';
    loadStage(selectedStartStage, true, false);
  });

  document.getElementById('btn-next-stage').addEventListener('click', () => {
    stageClearScreen.classList.add('hidden');
    mode = 'playing';
    loadStage(stageIndex + 1, false, false);
  });

  document.getElementById('btn-play-again').addEventListener('click', () => {
    victoryScreen.classList.add('hidden');
    score = 0;
    stageStartScore = 0;
    mode = 'playing';
    loadStage(0, true, false);
  });

  document.getElementById('btn-resume').addEventListener('click', () => togglePause());
  document.getElementById('btn-restart-stage').addEventListener('click', () => {
    pauseScreen.classList.add('hidden');
    mode = 'playing';
    loadStage(stageIndex, false, true);
  });

  function goToTitle() {
    pauseScreen.classList.add('hidden');
    napScreen.classList.add('hidden');
    stageClearScreen.classList.add('hidden');
    victoryScreen.classList.add('hidden');
    hud.classList.add('hidden');
    titleScreen.classList.remove('hidden');
    clearInputs();
    audio.setPaused(false);
    audio.stopMusic();
    mode = 'title';
  }

  document.getElementById('btn-back-title').addEventListener('click', goToTitle);
  document.getElementById('btn-nap-title').addEventListener('click', goToTitle);
  document.getElementById('btn-retry-stage').addEventListener('click', () => {
    napScreen.classList.add('hidden');
    mode = 'playing';
    loadStage(stageIndex, false, true);
  });

  document.getElementById('btn-sound').addEventListener('click', (e) => {
    e.currentTarget.blur();
    const muted = audio.toggleMute();
    e.currentTarget.textContent = muted ? '🔇' : '🔊';
  });

  document.getElementById('btn-map').addEventListener('click', (e) => {
    e.currentTarget.blur();
    minimapFrame.classList.toggle('hidden');
  });

  document.getElementById('btn-hint').addEventListener('click', (e) => {
    e.currentTarget.blur();
    if (mode !== 'playing') return;
    showMascot(getSmartHint(), 6.0);
  });

  document.getElementById('btn-pause').addEventListener('click', (e) => {
    e.currentTarget.blur();
    togglePause();
  });

  function loop(ts) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    update(dt);
    render();
  }

  loadStage(0, true, false);
  mode = 'title';
  audio.stopMusic();
  requestAnimationFrame(loop);
})();

// TOON BOOM! 3D v5 — Multi-Layer Open-World Cartoon FPS (100° Serious Sam FOV, 35% Smaller Scale, Doom Staircase Teleports!)
(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const miniCanvas = document.getElementById('minimap-canvas');
  const miniCtx = miniCanvas.getContext('2d');

  // Dynamic full-bleed viewport + Ultra-Wide 100° Serious Sam FOV + 35% Smaller Panoramic Scale!
  let W = 1066;
  const H = 600;
  const FOV = (100 * Math.PI) / 180;
  const WALL_SCALE = H * 0.47; // 35% smaller than v4 (0.72 * 0.65 = 0.468) -> huge sweeping vision!
  const NUM_RAYS = 380;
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
  const { WEAPONS, STAGES } = window.GAME_DATA;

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
  const puzzleDots = document.getElementById('puzzle-dots');
  const compassRow = document.getElementById('compass-row');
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
  const scoreVal = document.getElementById('score-val');
  const cheeredVal = document.getElementById('cheered-val');
  const crittersVal = document.getElementById('critters-val');
  const secretsVal = document.getElementById('secrets-val');
  const skillshotFeed = document.getElementById('skillshot-feed');
  const chkShake = document.getElementById('chk-shake');
  const activeWeaponPill = document.getElementById('active-weapon-pill');
  const weaponsBar = document.getElementById('weapons-bar');
  const minimapFrame = document.getElementById('minimap-frame');
  const minimapLabel = document.getElementById('minimap-label');
  const crosshair = document.getElementById('crosshair');
  const interactPrompt = document.getElementById('interact-prompt');
  const comboBanner = document.getElementById('combo-banner');
  const unlockToast = document.getElementById('unlock-toast');

  // Game State
  let mode = 'title';
  let selectedStartStage = 0;
  let stageIndex = 0;
  let stage = null;
  let layerIndex = 0;
  let layersState = []; // Per-layer runtime maps, props, pickups, barrels, pinatas, secrets, teleporters, jumpPads

  let player = {
    x: 2.2,
    y: 7.4,
    angle: 0,
    hp: 5,
    maxHp: 5,
    shield: 0,
    turboTimer: 0,
    walkBob: 0,
    invuln: 0,
    bonkShake: 0,
    camShake: 0,
    warpFlash: 0,
    warpColor: '#38bdf8',
    teleportCooldown: 0,
    jumpZ: 0,
    jumpVz: 0,
    launchVx: 0,
    launchVy: 0,
    strafeRoll: 0,
  };

  let unlockedWeapons = new Set(['pie', 'chicken', 'bubble']);
  let currentWeaponIdx = 0;
  let weaponCooldown = 0;
  let weaponRecoil = 0;
  let muzzleFlash = 0;
  let kickCooldown = 0;
  let kickAnim = 0;
  let hitStopTimer = 0;
  let screenShakeEnabled = chkShake ? chkShake.checked : true;

  let score = 0;
  let stageStartScore = 0;
  let combo = 0;
  let comboTimer = 0;
  let mascotTimer = 0;
  let toastTimer = 0;

  let puzzleSolved = false;
  let gateGraceTimer = 0;
  let puzzleNextOrder = 0;
  let toyFaceParts = { eyes: false, nose: false, smile: false };
  let switches = [];
  let giftBox = null;
  let portal = null;
  let enemies = [];
  let projectiles = [];
  let particles = [];
  let floatTexts = [];

  const keys = {};
  let mouseDown = false;
  let draggingLook = false;
  let lastMouseX = 0;
  let time = 0;
  let lastTs = 0;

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

  function showMascot(msg, duration = 5.5) {
    mascotText.textContent = msg;
    mascotBubble.classList.remove('hidden');
    mascotTimer = duration;
  }

  function showToast(msg, duration = 2.8) {
    unlockToast.textContent = msg;
    unlockToast.classList.remove('hidden');
    toastTimer = duration;
  }

  function triggerHitStop(sec = 0.038) {
    hitStopTimer = Math.max(hitStopTimer, Math.min(0.05, sec));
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
    while (skillshotFeed.children.length > 4) {
      skillshotFeed.removeChild(skillshotFeed.firstChild);
    }
    setTimeout(() => {
      if (chip.parentNode === skillshotFeed) skillshotFeed.removeChild(chip);
    }, 2600);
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

  function isWall(mx, my, lIdx = layerIndex) {
    const m = layersState[lIdx].map;
    const gx = Math.floor(mx);
    const gy = Math.floor(my);
    if (gy < 0 || gy >= m.length || gx < 0 || gx >= m[0].length) return 1;
    return m[gy][gx];
  }

  function hasLineOfSight(x1, y1, x2, y2, lIdx = layerIndex) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(dist * 5));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (isWall(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, lIdx)) return false;
    }
    return true;
  }

  function cloneMap(m) {
    return m.map((row) => row.slice());
  }

  function buildWeaponsBar() {
    weaponsBar.innerHTML = '';
    const activeWp = WEAPONS[currentWeaponIdx];
    activeWeaponPill.textContent = `${activeWp.emoji} ${activeWp.name}${player.turboTimer > 0 ? ' ⚡ TURBO!' : ''}`;

    WEAPONS.forEach((wp, idx) => {
      const unlocked = unlockedWeapons.has(wp.id);
      const btn = document.createElement('button');
      btn.className = 'weapon-slot' + (idx === currentWeaponIdx ? ' active' : '') + (unlocked ? '' : ' locked');
      btn.title = unlocked ? `${wp.name}: ${wp.tip}` : 'Solve a stage puzzle to unlock!';
      btn.innerHTML = `
        <span class="ws-key">${wp.key}</span>
        <span class="ws-emoji">${unlocked ? wp.emoji : '🔒'}</span>
      `;
      btn.addEventListener('click', () => {
        if (unlocked && mode === 'playing') selectWeapon(idx);
      });
      weaponsBar.appendChild(btn);
    });
  }

  function selectWeapon(idx) {
    if (idx < 0 || idx >= WEAPONS.length) return;
    if (!unlockedWeapons.has(WEAPONS[idx].id)) return;
    currentWeaponIdx = idx;
    weaponRecoil = 0.25;
    buildWeaponsBar();
  }

  function getMainGrumps() {
    return enemies.filter((e) => !e.isCritter && !e.isSummon);
  }

  function getCritters() {
    return enemies.filter((e) => e.isCritter);
  }

  function checkPortalUnlock(triggerEnemy) {
    const remainingRequired = enemies.filter((e) => !e.isCritter && !e.cheered);
    if (remainingRequired.length === 0 && !portal.unlocked) {
      portal.unlocked = true;
      audio.playGateOpen();
      if (triggerEnemy && triggerEnemy.isBoss) {
        showMascot('WOOHOO! King Grump-a-Lot is dancing! Follow the Compass to the Rainbow Portal!', 7);
      } else {
        showMascot('All Grumps cheered across both layers! Follow the Compass to the Rainbow Exit Portal!', 7);
      }
      showToast('🌈 RAINBOW EXIT PORTAL OPEN!', 3.2);
    }
  }

  function updateCompass() {
    if (!stage || !compassRow) return;
    let target = null;
    let label = '';
    const L = curLayer();

    if (!puzzleSolved) {
      target = stage.puzzleType === 'sequence'
        ? switches.find((s) => !s.activated && s.order === puzzleNextOrder)
        : switches.find((s) => !s.activated);
      label = target ? `${target.displayIcon}` : 'Puzzle';
    } else if (portal && portal.unlocked) {
      if (layerIndex === portal.layer) {
        target = portal;
        label = '🌈 Exit';
      } else {
        // Guide player to nearest staircase down!
        target = nearestTeleporterTo(portal.layer);
        label = '🔽 Stairs Down';
      }
    } else {
      // Check uncheered Grumps on CURRENT layer first, else guide to Staircase Teleporter to the other layer!
      const grumpsHere = enemies.filter((e) => !e.isCritter && !e.cheered && e.layer === layerIndex);
      if (grumpsHere.length > 0) {
        let bestDist = Infinity;
        for (const g of grumpsHere) {
          const d = Math.hypot(g.x - player.x, g.y - player.y);
          if (d < bestDist) {
            bestDist = d;
            target = g;
          }
        }
        label = target.isBoss ? '👑 Boss' : '😄 Grump';
      } else {
        const otherLayer = layerIndex === 0 ? 1 : 0;
        const grumpsOther = enemies.filter((e) => !e.isCritter && !e.cheered && e.layer === otherLayer);
        if (grumpsOther.length > 0) {
          target = nearestTeleporterTo(otherLayer);
          label = otherLayer === 1 ? `🔼 Sky Deck (${grumpsOther.length})` : `🔽 Ground (${grumpsOther.length})`;
        }
      }
    }

    if (!target) {
      compassRow.textContent = '🧭 Explore!';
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

    compassRow.textContent = `🧭 ${label} ${arrow} ${dist}m`;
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

  function updateHud() {
    const L = curLayer();
    stageBadge.textContent = stage.name;
    layerBadge.textContent = L.name;
    layerBadge.classList.toggle('sky-layer', layerIndex === 1);
    minimapLabel.textContent = `${L.name} MAP`;

    heartsRow.textContent = '❤️'.repeat(Math.max(0, player.hp)) + '🤍'.repeat(Math.max(0, player.maxHp - player.hp));
    shieldBadge.classList.toggle('hidden', player.shield <= 0);
    shieldVal.textContent = String(player.shield);
    turboBadge.classList.toggle('hidden', player.turboTimer <= 0);
    turboVal.textContent = `${Math.ceil(player.turboTimer)}s`;
    scoreVal.textContent = String(score);

    const primaryGrumps = getMainGrumps();
    const cheeredCount = primaryGrumps.filter((e) => e.cheered).length;
    cheeredVal.textContent = `${cheeredCount}/${primaryGrumps.length}`;

    const allCritters = getCritters();
    const tamedCritters = allCritters.filter((c) => c.cheered).length;
    crittersVal.textContent = `${tamedCritters}/${allCritters.length}`;

    if (secretsVal) {
      const sec = getSecretCounts();
      secretsVal.textContent = `${sec.found}/${sec.total}`;
    }

    if (!puzzleSolved) {
      objectiveText.textContent = stage.puzzlePrompt;
      puzzleDots.innerHTML = switches.map((sw) => {
        let cls = 'p-dot';
        let label = '';
        if (stage.puzzleType === 'sequence') {
          if (sw.activated) cls += ' done';
          else if (sw.order === puzzleNextOrder) cls += ' next';
          label = `${sw.displayIcon}${sw.activated ? '✅' : ''}`;
        } else if (stage.puzzleType === 'any') {
          cls += sw.activated ? ' done' : ' next';
          label = `${sw.displayIcon}${sw.activated ? '✅' : ''}`;
        } else {
          cls += sw.activated ? ' done' : ' next';
          label = `${sw.displayIcon}→${sw.targetIcon}${sw.activated ? '✅' : ''}`;
        }
        return `<span class="${cls}">${label}</span>`;
      }).join('');
    } else if (!portal.unlocked) {
      const rem = enemies.filter((e) => !e.isCritter && !e.cheered).length;
      const remUp = enemies.filter((e) => !e.isCritter && !e.cheered && e.layer === 1).length;
      objectiveText.textContent = remUp > 0 && layerIndex === 0
        ? `😄 ${rem} left (${remUp} on Sky Deck 🔼)`
        : `😄 Cheer ${rem} more ${rem === 1 ? 'Grump' : 'Grumps'}`;
      puzzleDots.innerHTML = '';
    } else {
      objectiveText.textContent = '🌈 Portal Open!';
      puzzleDots.innerHTML = '';
    }

    const boss = enemies.find((e) => e.isBoss && !e.cheered);
    if (boss && puzzleSolved && layerIndex === boss.layer) {
      bossBarWrap.classList.remove('hidden');
      const phaseTag = boss.bossPhase === 3 ? 'PHASE 3: TICKLE OVERLOAD!' : boss.bossPhase === 2 ? 'PHASE 2: BROCCOLI TANTRUM!' : 'PHASE 1';
      bossNameEl.textContent = `🥦 KING GRUMP-A-LOT (${phaseTag}) 👑`;
      bossBarFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    } else {
      bossBarWrap.classList.add('hidden');
    }
  }

  function critterQuips(kind) {
    if (kind === 'pig') return ['OINK-AAAAH!', 'SNOORT!', 'TICKLES!'];
    if (kind === 'bee') return ['BZZZT!', 'MY HONEY!', 'BUZZ-HEHE!'];
    if (kind === 'wolf') return ['WOOF!', 'ARF-HEHE!', 'GOOD BOY!'];
    if (kind === 'spider') return ['BOING-AAAAH!', 'SKITTER!', 'SO SILLY!'];
    if (kind === 'llama') return ['PTOOEY!', 'LLAMA DRAMA!', 'HEHE!'];
    if (kind === 'creeper') return ['AH-CHOO!', 'BLESS ME!', 'SNIFFLE!'];
    return ['HEHE!', 'YAY!'];
  }

  function loadStage(idx, resetWeapons = false, isRetry = false) {
    stageIndex = idx;
    stage = STAGES[stageIndex];
    layerIndex = 0;

    layersState = stage.layers.map((l) => ({
      name: l.name,
      horizonRatio: l.horizonRatio,
      floorA: l.floorA,
      floorB: l.floorB,
      map: cloneMap(l.map),
      teleporters: (l.teleporters || []).map((t) => ({ ...t })),
      jumpPads: (l.jumpPads || []).map((j) => ({ ...j, kind: 'jumppad' })),
      powerups: (l.powerups || []).map((p) => ({ ...p, collected: false })),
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
        hp: 3,
        maxHp: 3,
        smashed: false,
        hitFlash: 0,
      })),
      secrets: (l.secrets || []).map((s) => ({
        ...s,
        kind: 'secret_duck',
        collected: false,
      })),
      scenicProps: (l.scenicProps || []).map((p) => ({ ...p })),
      cupcakes: (l.cupcakes || []).map((c) => ({ ...c, kind: 'cupcake', collected: false })),
      bananaPeels: [],
    }));

    if (isRetry) {
      score = stageStartScore;
    } else {
      stageStartScore = score;
    }

    if (resetWeapons) {
      const unlockAll = document.getElementById('chk-all-weapons').checked;
      unlockedWeapons = new Set(
        unlockAll ? WEAPONS.map((w) => w.id) : ['pie', 'chicken', 'bubble']
      );
      if (stageIndex >= 1) unlockedWeapons.add('trumpet');
      if (stageIndex >= 2) unlockedWeapons.add('disco');
      currentWeaponIdx = 0;
    }

    player.x = stage.startPos.x;
    player.y = stage.startPos.y;
    player.angle = stage.startPos.angle;
    player.hp = player.maxHp;
    player.shield = 0;
    player.turboTimer = 0;
    player.invuln = 0;
    player.bonkShake = 0;
    player.camShake = 0;
    player.warpFlash = 0;
    player.teleportCooldown = 0;
    player.jumpZ = 0;
    player.jumpVz = 0;
    player.launchVx = 0;
    player.launchVy = 0;
    player.strafeRoll = 0;

    kickCooldown = 0;
    kickAnim = 0;
    hitStopTimer = 0;
    if (skillshotFeed) skillshotFeed.innerHTML = '';

    puzzleSolved = false;
    gateGraceTimer = 0;
    puzzleNextOrder = 0;
    toyFaceParts = { eyes: false, nose: false, smile: false };
    window.CartoonArt.paintToyFaceGate(textures[12], toyFaceParts);

    switches = stage.puzzleSwitches.map((s) => ({
      ...s,
      layer: 0,
      kind: 'switch',
      activated: false,
      highlight: stage.puzzleType === 'sequence' ? s.order === 0 : true,
      isNext: stage.puzzleType === 'sequence' ? s.order === 0 : false,
    }));

    giftBox = stage.giftBox ? { ...stage.giftBox, kind: 'gift', collected: false } : null;
    portal = { ...stage.portal, kind: 'portal', unlocked: false };

    enemies = stage.enemies.map((e, i) => ({
      ...e,
      layer: e.layer || 0,
      maxHp: e.hp,
      cheered: false,
      cheerFloat: 0,
      hatPopped: false,
      yeetVx: 0,
      yeetVy: 0,
      yeetTimer: 0,
      awake: false,
      critterAggro: false,
      wanderAngle: Math.random() * Math.PI * 2,
      wanderTimer: 1.5 + Math.random() * 2.5,
      leapTimer: 2.0 + Math.random() * 1.5,
      leapAir: 0,
      sneezeWindup: 0,
      sneezeCooldown: 0,
      bossPhase: 1,
      bobOffset: i * 1.3,
      hitFlash: 0,
      frostedTimer: 0,
      bubbleTimer: 0,
      dizzyTimer: 0,
      discoTimer: 0,
      shrinkTimer: 0,
      slipTimer: 0,
      stunResist: 0,
      wanderDir: (Math.random() < 0.5 ? 1 : -1),
      shootTimer: 1.6 + Math.random() * 1.6,
      quips: e.isBoss
        ? ['HEY! TICKLISH!', 'MY CROWN!', 'NO MORE PIES!', 'HAHA STOP IT!', 'NOT MY BOXERS!']
        : e.isCritter
          ? critterQuips(e.kind)
          : ['HEHE!', 'TICKLES!', 'WHOA!', 'YUM!', 'SO SILLY!'],
    }));

    projectiles = [];
    particles = [];
    floatTexts = [];
    combo = 0;
    comboTimer = 0;
    comboBanner.classList.add('hidden');
    clearInputs();

    buildWeaponsBar();
    updateHud();
    updateCompass();
    showMascot(stage.mascotIntro, 6.5);
    audio.startMusic(stageIndex, false);
  }

  function teleportPlayer(tp) {
    const goingUp = tp.targetLayer > layerIndex || tp.kind === 'warp_pad';
    layerIndex = tp.targetLayer;
    player.x = tp.targetX;
    player.y = tp.targetY;
    player.angle = tp.targetAngle;
    player.teleportCooldown = 1.45;
    player.warpFlash = 1.0;
    player.warpColor = tp.kind === 'warp_pad' ? '#4ade80' : (layerIndex === 1 ? '#38bdf8' : '#c084fc');
    player.launchVx = 0;
    player.launchVy = 0;
    projectiles = [];
    particles = [];
    floatTexts = [];

    audio.playTeleport(goingUp);
    spawnParticles(player.x + Math.cos(player.angle) * 1.5, player.y + Math.sin(player.angle) * 1.5, ['#38bdf8', '#fde047', '#f472b6', '#4ade80'], 24);

    if (tp.kind === 'warp_pad') {
      showToast('🌀 DOOM ARENA WARP!', 2.0);
    } else if (layerIndex === 1) {
      showToast(`🔼 WARPED UP TO ${curLayer().name}!`, 2.4);
    } else {
      showToast(`🔽 WARPED DOWN TO ${curLayer().name}!`, 2.4);
    }

    updateHud();
    updateCompass();
  }

  function spawnParticles(x, y, colors, count = 14) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.2 + Math.random() * 3.0;
      particles.push({
        x,
        y,
        z: (Math.random() - 0.5) * 0.4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        vz: 1.2 + Math.random() * 2.1,
        color: colors[i % colors.length],
        size: 6 + Math.random() * 9,
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85,
      });
    }
  }

  function spawnFloatText(x, y, text, color = '#fde047') {
    floatTexts.push({
      x,
      y,
      text,
      color,
      life: 1.05,
      maxLife: 1.05,
      zOffset: 0,
    });
  }

  function triggerSwitch(sw) {
    if (puzzleSolved || sw.activated) return;

    if (stage.puzzleType === 'sequence') {
      if (sw.order === puzzleNextOrder) {
        sw.activated = true;
        sw.highlight = false;
        sw.isNext = false;
        puzzleNextOrder++;
        audio.playPuzzleStep(puzzleNextOrder);
        spawnParticles(sw.x, sw.y, ['#fde047', '#4ade80', '#f472b6', '#38bdf8'], 20);
        spawnFloatText(sw.x, sw.y, 'DING! ✨', '#4ade80');
        score += 50;

        const nextSw = switches.find((s) => s.order === puzzleNextOrder);
        if (nextSw) {
          nextSw.highlight = true;
          nextSw.isNext = true;
          showMascot(`Nice! Now hit ${nextSw.displayIcon}!`, 4);
        } else {
          solveStagePuzzle();
        }
      } else {
        audio.playPuzzleOops();
        const needed = switches.find((s) => s.order === puzzleNextOrder);
        spawnFloatText(sw.x, sw.y, 'BOING! TRY ' + (needed ? needed.displayIcon : ''), '#fb923c');
        showMascot(`Oopsie! Hit ${needed ? needed.displayIcon : 'the glowing button'} next!`, 4);
      }
    } else if (stage.puzzleType === 'any') {
      sw.activated = true;
      sw.highlight = false;
      if (sw.partKey) {
        toyFaceParts[sw.partKey] = true;
        window.CartoonArt.paintToyFaceGate(textures[12], toyFaceParts);
      }
      const doneCount = switches.filter((s) => s.activated).length;
      audio.playPuzzleStep(doneCount);
      spawnParticles(sw.x, sw.y, ['#fde047', '#38bdf8', '#f472b6', '#4ade80'], 22);
      spawnFloatText(sw.x, sw.y, `${sw.partName} SNAPPED ON!`, '#4ade80');
      score += 60;

      if (switches.every((s) => s.activated)) {
        solveStagePuzzle();
      } else {
        showMascot(`Hehe! Add ${switches.length - doneCount} more face ${switches.length - doneCount === 1 ? 'part' : 'parts'}!`, 4);
      }
    } else if (stage.puzzleType === 'match') {
      sw.cycleIdx = (sw.cycleIdx + 1) % sw.cycle.length;
      sw.displayIcon = sw.cycle[sw.cycleIdx];
      spawnParticles(sw.x, sw.y, ['#fde047', '#38bdf8', '#f472b6'], 12);

      if (sw.displayIcon === sw.targetIcon) {
        sw.activated = true;
        sw.highlight = false;
        audio.playPuzzleStep(switches.filter((s) => s.activated).length + 1);
        spawnFloatText(sw.x, sw.y, 'MATCHED! ✅', '#4ade80');
        score += 60;
        if (switches.every((s) => s.activated)) {
          solveStagePuzzle();
        } else {
          showMascot(`Yay! ${sw.targetIcon} locked in! Flip the others to match!`, 4);
        }
      } else {
        audio.playPuzzleStep(0);
        spawnFloatText(sw.x, sw.y, sw.displayIcon + '!', '#fde047');
      }
    }
    updateHud();
  }

  function solveStagePuzzle() {
    puzzleSolved = true;
    gateGraceTimer = 2.4;
    audio.playGateOpen();

    const gTile = stage.gateTile || 7;
    const m = layersState[0].map;
    for (let gy = 0; gy < m.length; gy++) {
      for (let gx = 0; gx < m[gy].length; gx++) {
        if (m[gy][gx] === gTile) {
          m[gy][gx] = 0;
          spawnParticles(gx + 0.5, gy + 0.5, ['#f43f5e', '#facc15', '#4ade80', '#38bdf8', '#c084fc'], 30);
        }
      }
    }
    score += 200;
    showToast(stage.id === 1 ? '😂 HAHAHA! GIGGLE GATE OPENED!' : '🎉 PUZZLE SOLVED! OPEN WORLD UNLOCKED!', 3.0);
    showMascot(stage.mascotAfterPuzzle, 6.5);

    if (stage.id === 2) {
      audio.startMusic(stageIndex, true);
    }
    updateHud();
  }

  function alertCritter(c, alertPack = true) {
    if (c.critterAggro || c.cheered) return;
    c.critterAggro = true;
    c.awake = true;
    audio.playCritterAggro(c.kind);
    const shouts = {
      pig: 'OINK-AAAAAH! 🐷',
      bee: 'BZZZT! MY HONEY! 🐝',
      wolf: 'WOOF! GRRR! 🐺',
      spider: 'BOING-AAAAAH! 🕷️',
      llama: 'PTOOEY! 🦙',
      creeper: 'SNIFFLE... 🤧',
    };
    spawnFloatText(c.x, c.y, shouts[c.kind] || 'HEY!', '#fb923c');

    if (alertPack && c.kind === 'wolf') {
      for (const mate of enemies) {
        if (mate !== c && mate.layer === c.layer && mate.kind === 'wolf' && !mate.cheered && !mate.critterAggro) {
          if (Math.hypot(mate.x - c.x, mate.y - c.y) < 7.5) {
            alertCritter(mate, false);
          }
        }
      }
    }
  }

  function findAimTarget() {
    let bestTarget = null;
    let bestDelta = 0.14;
    const L = curLayer();
    const targets = [
      ...enemies.filter((e) => !e.cheered && e.layer === layerIndex),
      ...(L.barrels || []).filter((b) => !b.exploded),
      ...(L.pinatas || []).filter((p) => !p.smashed),
      ...(!puzzleSolved && layerIndex === 0 ? switches.filter((s) => !s.activated) : []),
    ];
    for (const t of targets) {
      const dx = t.x - player.x;
      const dy = t.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 15.0 && hasLineOfSight(player.x, player.y, t.x, t.y, layerIndex)) {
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

  function fireWeapon() {
    if (weaponCooldown > 0 || mode !== 'playing') return;
    const wp = WEAPONS[currentWeaponIdx];
    const turboMult = player.turboTimer > 0 ? 0.5 : 1.0; // ⚡ 2x Rapid Fire during Serious Sam Turbo!
    weaponCooldown = wp.cooldown * turboMult;
    weaponRecoil = 1.0;
    muzzleFlash = 1.0;
    audio.playWeapon(wp.id);

    let aimAngle = player.angle;
    const target = findAimTarget();
    if (target) {
      aimAngle = Math.atan2(target.y - player.y, target.x - player.x);
    }

    const spreadCount = wp.spread || 1;
    const mid = (spreadCount - 1) / 2;
    for (let i = 0; i < spreadCount; i++) {
      const offset = spreadCount === 1 ? 0 : (i - mid) * 0.11;
      const ang = aimAngle + offset;
      projectiles.push({
        fromPlayer: true,
        kind: wp.id,
        x: player.x + Math.cos(ang) * 0.36,
        y: player.y + Math.sin(ang) * 0.36,
        vx: Math.cos(ang) * wp.speed,
        vy: Math.sin(ang) * wp.speed,
        damage: player.turboTimer > 0 ? Math.round(wp.damage * 1.25) : wp.damage,
        splash: wp.splash || 0,
        knockback: wp.knockback || 0.28,
        word: wp.word,
        bouncesLeft: wp.bounces || 0,
        bouncesDone: 0,
        life: 2.8,
      });
    }
  }

  function doCartoonHop() {
    if (mode !== 'playing' || player.jumpZ > 0.04) return;
    player.jumpVz = 4.9;
    audio.playTone(250, 520, 0.11, 'sine', 0.1);
  }

  function collectSecret(duck) {
    if (!duck || duck.collected) return;
    duck.collected = true;
    audio.playSecretDuck();
    triggerHitStop(0.035);
    spawnParticles(duck.x, duck.y, ['#fde047', '#facc15', '#f472b6', '#ffffff'], 34);
    spawnFloatText(duck.x, duck.y, '🦆 SECRET DUCKY! +300', '#fde047');
    pushSkillshot('🦆 SECRET DUCKY! +300', 300, 'secret');
    const sec = getSecretCounts();
    showToast(`🦆 SECRET GOLDEN RUBBER DUCKY FOUND! (${sec.found}/${sec.total})`, 3.0);
    updateHud();
  }

  function hitPinata(pinata, dmg = 1) {
    if (!pinata || pinata.smashed) return;
    pinata.hp -= dmg;
    pinata.hitFlash = 0.2;
    audio.playHitConfirm(combo, pinata.hp <= 0);
    crosshair.classList.add('hit-pop');
    setTimeout(() => crosshair.classList.remove('hit-pop'), 95);
    spawnParticles(pinata.x, pinata.y, ['#f472b6', '#fde047', '#38bdf8', '#4ade80'], 12);

    if (pinata.hp <= 0) {
      pinata.smashed = true;
      audio.playMegaPop();
      triggerHitStop(0.038);
      player.camShake = Math.max(player.camShake, 0.45);
      spawnParticles(pinata.x, pinata.y, ['#f43f5e', '#facc15', '#4ade80', '#38bdf8', '#c084fc', '#ffffff'], 40);
      spawnFloatText(pinata.x, pinata.y, '🪅 PIÑATA PARTY!!', '#f472b6');
      pushSkillshot('🪅 PIÑATA PARTY! +150', 150, 'secret');

      const L = curLayer();
      const cx = !isWall(pinata.x + 0.35, pinata.y) ? pinata.x + 0.35 : pinata.x;
      const px = !isWall(pinata.x - 0.35, pinata.y) ? pinata.x - 0.35 : pinata.x;
      L.cupcakes.push({ kind: 'cupcake', x: cx, y: pinata.y, collected: false });
      L.powerups.push({ kind: Math.random() < 0.55 ? 'turbo' : 'shield', x: px, y: pinata.y, collected: false });
    } else {
      spawnFloatText(pinata.x, pinata.y, 'WHACK! 🪅', '#facc15');
    }
  }

  function explodeBarrel(barrel, chainDepth = 0, isYeetStrike = false) {
    if (!barrel || barrel.exploded) return;
    barrel.exploded = true;
    barrel.fuseTimer = 0;
    barrel.slideTimer = 0;

    audio.playBarrelBoom();
    triggerHitStop(0.042);
    player.camShake = Math.max(player.camShake, 0.92);
    spawnParticles(barrel.x, barrel.y, ['#ef4444', '#fde047', '#38bdf8', '#f472b6', '#ffffff'], 46);
    spawnFloatText(barrel.x, barrel.y, chainDepth > 0 ? '🥤 CHAIN FIZZ-BOOM!! 💥' : '🥤 FIZZ-BOOM! 💥', '#f43f5e');

    let hitCount = 0;
    for (const e of enemies) {
      if (e.cheered || e.layer !== layerIndex) continue;
      const dx = e.x - barrel.x;
      const dy = e.y - barrel.y;
      const d = Math.hypot(dx, dy);
      if (d < 3.75) {
        hitCount++;
        const ang = Math.atan2(dy, dx);
        hitEnemy(e, {
          damage: 90,
          kind: 'barrel',
          vx: Math.cos(ang) * 9,
          vy: Math.sin(ang) * 9,
          splash: 0,
          knockback: 1.15,
          word: 'FIZZ-BLASTED! 🥤',
          isSplash: true,
        });
      }
    }

    // Domino chain-react any neighboring Fizzy Soda Barrels!
    const L = curLayer();
    for (const other of (L.barrels || [])) {
      if (!other.exploded && other !== barrel && other.fuseTimer <= 0) {
        if (Math.hypot(other.x - barrel.x, other.y - barrel.y) < 4.1) {
          other.fuseTimer = 0.14;
          other.chainDepth = chainDepth + 1;
        }
      }
    }

    // Also smash any Rainbow Piñatas caught in the fizz blast!
    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed && Math.hypot(pn.x - barrel.x, pn.y - barrel.y) < 3.4) {
        hitPinata(pn, 3);
      }
    }

    if (isYeetStrike) {
      pushSkillshot('🎳 BARREL STRIKE! +250', 250, 'crit');
    } else if (chainDepth >= 1) {
      pushSkillshot('🥤 CHAIN BOOM! +250', 250, 'crit');
    } else if (hitCount >= 2) {
      pushSkillshot(`💥 MULTI-FIZZ x${hitCount}! +200`, 200, 'crit');
    } else if (hitCount === 1) {
      pushSkillshot('🥤 SODA-POP BOOM! +100', 100);
    }
  }

  // Bulletstorm Spring-Shoe Boing Kick + Ultrakill Projectile Parry! (Right-Click / X)
  function doBoingKick() {
    if (mode !== 'playing' || kickCooldown > 0) return;
    kickCooldown = 0.5;
    kickAnim = 1.0;
    audio.playKick();
    player.camShake = Math.max(player.camShake, 0.28);

    const fdx = Math.cos(player.angle);
    const fdy = Math.sin(player.angle);
    const inFrontCone = (tx, ty, maxDist, maxCone = 0.72) => {
      const dx = tx - player.x;
      const dy = ty - player.y;
      const d = Math.hypot(dx, dy);
      if (d > maxDist) return false;
      let diff = Math.atan2(dy, dx) - player.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      return Math.abs(diff) < maxCone;
    };

    // 1. Ultrakill-Style Projectile PARRY! ("RETURN TO SENDER!")
    let parriedAny = false;
    for (const p of projectiles) {
      if (!p.fromPlayer && inFrontCone(p.x, p.y, 2.95, 0.85)) {
        p.fromPlayer = true;
        p.vx = fdx * 15.0;
        p.vy = fdy * 15.0;
        p.damage = 72;
        p.knockback = 1.25;
        p.word = 'PARRIED! ↩️';
        p.parried = true;
        p.life = 2.6;
        parriedAny = true;
        spawnParticles(p.x, p.y, ['#38bdf8', '#fde047', '#ffffff'], 20);
        spawnFloatText(p.x, p.y, '↩️ PARRY!!', '#38bdf8');
      }
    }
    if (parriedAny) {
      audio.playParry();
      triggerHitStop(0.044);
      pushSkillshot('↩️ RETURN TO SENDER! +200', 200, 'crit');
    }

    const L = curLayer();

    // 2. Kick Fizzy Soda Barrels -> Barrel Bowling straight into enemies!
    for (const b of (L.barrels || [])) {
      if (!b.exploded && inFrontCone(b.x, b.y, 2.75)) {
        b.slideVx = fdx * 11.5;
        b.slideVy = fdy * 11.5;
        b.slideTimer = 0.45;
        b.kicked = true;
        spawnParticles(b.x, b.y, ['#fde047', '#38bdf8', '#ffffff'], 14);
        spawnFloatText(b.x, b.y, '🎳 BARREL BOWL!', '#fde047');
        audio.playHitConfirm(combo, false);
      }
    }

    // 3. Kick Rainbow Piñatas -> Instant 1-Kick Smash!
    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed && inFrontCone(pn.x, pn.y, 2.75)) {
        hitPinata(pn, 3);
      }
    }

    // 4. Bulletstorm Yeet Kick on Enemies & Critters!
    let yeetedCount = 0;
    for (const e of enemies) {
      if (e.cheered || e.layer !== layerIndex) continue;
      if (inFrontCone(e.x, e.y, e.isBoss ? 3.1 : 2.85)) {
        yeetedCount++;
        if (e.isCritter && !e.critterAggro) alertCritter(e, true);
        e.yeetVx = fdx * (e.isBoss ? 5.2 : 13.8);
        e.yeetVy = fdy * (e.isBoss ? 5.2 : 13.8);
        e.yeetTimer = e.isBoss ? 0.22 : 0.56;
        e.dizzyTimer = Math.max(e.dizzyTimer, e.isBoss ? 0.6 : 1.5);
        hitEnemy(e, {
          damage: 20,
          kind: 'kick',
          vx: fdx * 6,
          vy: fdy * 6,
          splash: 0,
          knockback: 0.4,
          word: '🥾 BOING-YEET!',
        });
      }
    }
    if (yeetedCount > 0) {
      triggerHitStop(0.036);
      pushSkillshot(yeetedCount > 1 ? `🥾 MULTI-YEET x${yeetedCount}! +100` : '🥾 BOING YEET! +50', yeetedCount > 1 ? 100 : 50);
    }
  }

  function tryInteract() {
    if (mode !== 'playing' || puzzleSolved || layerIndex !== 0) return;
    let best = null;
    let bestScore = Infinity;
    for (const sw of switches) {
      if (sw.activated) continue;
      const dx = sw.x - player.x;
      const dy = sw.y - player.y;
      const d = Math.hypot(dx, dy);
      if (d < 2.2) {
        let diff = Math.atan2(dy, dx) - player.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const scoreValSwitch = d + Math.abs(diff) * 1.4;
        if (scoreValSwitch < bestScore) {
          bestScore = scoreValSwitch;
          best = sw;
        }
      }
    }
    if (best) triggerSwitch(best);
  }

  function hitEnemy(enemy, proj) {
    if (enemy.cheered) return;
    if (enemy.isCritter && !enemy.critterAggro) alertCritter(enemy, true);

    let bonusDmg = 0;
    let triggeredMegaPop = false;
    if (enemy.bubbleTimer > 0 && proj.kind !== 'bubble') {
      enemy.bubbleTimer = 0;
      bonusDmg = 38;
      score += 150;
      triggeredMegaPop = true;
      audio.playMegaPop();
      triggerHitStop(0.038);
      spawnParticles(enemy.x, enemy.y, ['#7dd3fc', '#f472b6', '#fde047', '#4ade80', '#ffffff'], 28);
      spawnFloatText(enemy.x, enemy.y, '💥 MEGA-POP! +150', '#38bdf8');
      pushSkillshot('🫧 MEGA-POP COMBO! +150', 0, 'crit');
    } else if (proj.kind !== 'barrel' && proj.kind !== 'kick' && proj.kind !== 'sneeze') {
      audio.playSplat(proj.kind);
    }

    // 15% Joyful Super Giggle Crits (28% during ⚡ Giggle Turbo!)
    const critChance = player.turboTimer > 0 ? 0.28 : 0.15;
    const isCrit = proj.damage > 0 && !proj.isSplash && Math.random() < critChance;
    const critMult = isCrit ? 1.75 : 1.0;

    if (proj.damage > 0) {
      audio.playHitConfirm(combo, isCrit);
    }

    const shrinkBonus = enemy.shrinkTimer > 0 ? 1.35 : 1.0;
    enemy.hp -= Math.round((proj.damage + bonusDmg) * shrinkBonus * critMult);
    enemy.hitFlash = 0.2;
    enemy.awake = true;
    if (enemy.sneezeWindup > 0) enemy.sneezeWindup = Math.min(1.25, enemy.sneezeWindup + 0.35);

    if (isCrit && !triggeredMegaPop) {
      spawnParticles(enemy.x, enemy.y, ['#f472b6', '#fde047', '#38bdf8', '#ffffff'], 18);
      spawnFloatText(enemy.x, enemy.y, '✨ SUPER CRIT! ✨', '#f472b6');
      pushSkillshot('✨ SUPER GIGGLE CRIT! +50', 50, 'crit');
    }

    // Poppable Silly Cartoon Hats when Grumps drop <= 50% HP!
    if (!enemy.isBoss && !enemy.isCritter && !enemy.hatPopped && enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.hatPopped = true;
      audio.playHatPop();
      spawnParticles(enemy.x, enemy.y, ['#fde047', '#f43f5e', '#38bdf8', '#ffffff'], 16);
      spawnFloatText(enemy.x, enemy.y, '🎩 HAT POPPED!', '#38bdf8');
      pushSkillshot('🎩 HAT POPPED! +75', 75);
    }

    const effectScale = enemy.isBoss ? (enemy.stunResist > 0 ? 0.0 : 0.35) : 1.0;

    if (proj.kind === 'pie') {
      if (effectScale > 0) {
        enemy.frostedTimer = Math.max(enemy.frostedTimer, 2.7 * effectScale);
        if (enemy.isBoss) enemy.stunResist = 3.0;
      }
      if (proj.splash > 0) {
        for (const other of enemies) {
          if (other !== enemy && other.layer === enemy.layer && !other.cheered && Math.hypot(other.x - enemy.x, other.y - enemy.y) < proj.splash) {
            if (other.isCritter && !other.critterAggro) alertCritter(other, true);
            other.hp -= 14;
            other.frostedTimer = Math.max(other.frostedTimer, other.isBoss ? 0 : 1.8);
            other.hitFlash = 0.16;
            spawnFloatText(other.x, other.y, 'CREAM SPLASH!', '#fffbeb');
            if (other.hp <= 0) {
              hitEnemy(other, { damage: 0, kind: 'pie', vx: 0, vy: 0, splash: 0, knockback: 0, word: 'SPLASH-GIGGLE!', isSplash: true });
            }
          }
        }
      }
    } else if (proj.kind === 'bubble' && effectScale > 0) {
      enemy.bubbleTimer = 3.2 * effectScale;
      if (enemy.isBoss) enemy.stunResist = 3.5;
    } else if (proj.kind === 'trumpet') {
      enemy.dizzyTimer = Math.max(enemy.dizzyTimer, 3.0 * (enemy.isBoss ? 0.4 : 1.0));
    } else if (proj.kind === 'disco') {
      if (effectScale > 0) {
        enemy.discoTimer = 2.8 * effectScale;
        if (enemy.isBoss) enemy.stunResist = 3.5;
      }
      const peels = curLayer().bananaPeels;
      if (peels.length < 12 && Math.random() < 0.65) {
        const px = enemy.x + (Math.random() - 0.5) * 0.7;
        const py = enemy.y + (Math.random() - 0.5) * 0.7;
        if (!isWall(px, py, enemy.layer)) {
          peels.push({ kind: 'peel', x: px, y: py, life: 14 });
        }
      }
    } else if (proj.kind === 'squeak') {
      enemy.shrinkTimer = Math.max(enemy.shrinkTimer, 4.2 * (enemy.isBoss ? 0.45 : 1.0));
    }

    const spd = Math.hypot(proj.vx, proj.vy) || 1;
    const kbAmt = (proj.knockback || 0.28) * (enemy.isBoss ? 0.35 : 1.0);
    const kbX = enemy.x + (proj.vx / spd) * kbAmt;
    const kbY = enemy.y + (proj.vy / spd) * kbAmt;
    if (!isWall(kbX + Math.sign(proj.vx) * 0.35, enemy.y, enemy.layer)) enemy.x = kbX;
    if (!isWall(enemy.x, kbY + Math.sign(proj.vy) * 0.35, enemy.layer)) enemy.y = kbY;

    // Boss 3-Phase Transitions!
    if (enemy.isBoss && enemy.hp > 0) {
      const ratio = enemy.hp / enemy.maxHp;
      if (enemy.bossPhase === 1 && ratio <= 0.66) {
        enemy.bossPhase = 2;
        enemy.stunResist = 2.5;
        audio.playBossPhase();
        triggerHitStop(0.045);
        player.camShake = Math.max(player.camShake, 0.7);
        showToast('🥦 PHASE 2: BROCCOLI TANTRUM! 👑', 3.0);
        showMascot('King Grump-a-Lot summoned 2 Sprouts & refreshed Cupcakes! Warp up Stairs for Turbo!', 6);
        const spawns = stage.bossSproutSpawns || [{ x: 13.5, y: 5.5 }, { x: 13.5, y: 11.5 }];
        spawns.forEach((sp, si) => {
          enemies.push({
            layer: 0, kind: 'sprout', name: si === 0 ? 'Grumpy Sprout' : 'Mini Sprout',
            x: sp.x, y: sp.y, hp: 50, maxHp: 50, color: '#86efac', speed: 1.35, shoots: false,
            cheered: false, cheerFloat: 0, hatPopped: false, yeetVx: 0, yeetVy: 0, yeetTimer: 0,
            awake: true, isSummon: true, bobOffset: si * 2 + 1,
            hitFlash: 0, frostedTimer: 0, bubbleTimer: 0, dizzyTimer: 0, discoTimer: 0, shrinkTimer: 0,
            slipTimer: 0, stunResist: 0, wanderDir: si === 0 ? 1 : -1, shootTimer: 2,
            quips: ['SQUEAK!', 'HEHE!', 'TICKLES!'],
          });
        });
        layersState[0].cupcakes.forEach((c) => { c.collected = false; });
      } else if (enemy.bossPhase === 2 && ratio <= 0.33) {
        enemy.bossPhase = 3;
        enemy.speed = 1.45;
        enemy.stunResist = 2.5;
        audio.playBossPhase();
        triggerHitStop(0.045);
        player.camShake = Math.max(player.camShake, 0.75);
        showToast('🩲 PHASE 3: TICKLE OVERLOAD! 👑', 3.0);
        showMascot('HAHAHA! His polka-dot boxers popped out! Just a few more silly blasts!', 6);
      }
    }

    crosshair.classList.add('hit-pop');
    if (isCrit) crosshair.classList.add('crit-pop');
    setTimeout(() => {
      crosshair.classList.remove('hit-pop');
      crosshair.classList.remove('crit-pop');
    }, isCrit ? 130 : 95);

    spawnParticles(enemy.x, enemy.y, ['#fde047', '#f472b6', '#38bdf8', '#ffffff'], 12);
    if (!triggeredMegaPop && !isCrit) {
      const quip = Math.random() < 0.45
        ? enemy.quips[Math.floor(Math.random() * enemy.quips.length)]
        : proj.word;
      spawnFloatText(enemy.x, enemy.y, quip, '#fde047');
    }

    if (enemy.hp <= 0) {
      enemy.cheered = true;
      enemy.bubbleTimer = 0;
      enemy.frostedTimer = 0;
      enemy.dizzyTimer = 0;
      enemy.sneezeWindup = 0;
      enemy.yeetTimer = 0;

      if (enemy.isCritter) {
        audio.playCritterTamed();
        if (!isWall(enemy.x, enemy.y, enemy.layer)) {
          layersState[enemy.layer].cupcakes.push({ kind: 'cupcake', x: enemy.x, y: enemy.y, collected: false });
        }
        spawnParticles(enemy.x, enemy.y, ['#f43f5e', '#f472b6', '#fde047', '#ffffff'], 24);
        spawnFloatText(enemy.x, enemy.y, 'TAMED! ❤️ +100', '#f472b6');
        score += 100 + combo * 20;
      } else {
        audio.playEnemyCheered();
        spawnParticles(enemy.x, enemy.y, ['#f43f5e', '#facc15', '#4ade80', '#38bdf8', '#c084fc'], enemy.isBoss ? 54 : 28);
        spawnFloatText(enemy.x, enemy.y, enemy.isBoss ? 'BANANA BOOGIE VICTORY! 🏆' : 'HEE-HEE! 🎈', '#4ade80');
        score += (enemy.isBoss ? 1000 : 120) + combo * 25;
      }

      combo++;
      comboTimer = 4.5;

      if (enemy.isBoss) {
        triggerHitStop(0.05);
        for (const sub of enemies) {
          if (sub.isSummon && !sub.cheered) {
            sub.cheered = true;
            spawnParticles(sub.x, sub.y, ['#facc15', '#4ade80', '#f472b6'], 16);
            spawnFloatText(sub.x, sub.y, 'YAY! 🎈', '#4ade80');
          }
        }
      }

      if (combo >= 2) {
        comboBanner.textContent = `✨ ${combo}x GIGGLE COMBO! ✨`;
        comboBanner.classList.remove('hidden');
      }

      checkPortalUnlock(enemy);
      updateHud();
    } else if (enemy.isBoss) {
      updateHud();
    }
  }

  function update(dt) {
    if (mode !== 'playing') {
      time += dt;
      return;
    }

    // Crisp Ultrakill/Doom micro hit-stop freeze frame (35-50ms) for tactile crunch!
    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - dt);
      return;
    }

    time += dt;
    const L = curLayer();

    if (weaponCooldown > 0) weaponCooldown = Math.max(0, weaponCooldown - dt);
    if (weaponRecoil > 0) weaponRecoil = Math.max(0, weaponRecoil - dt * 4.5);
    if (muzzleFlash > 0) muzzleFlash = Math.max(0, muzzleFlash - dt * 9.0);
    if (kickCooldown > 0) kickCooldown = Math.max(0, kickCooldown - dt);
    if (kickAnim > 0) kickAnim = Math.max(0, kickAnim - dt * 2.7);
    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.bonkShake > 0) player.bonkShake = Math.max(0, player.bonkShake - dt * 3.5);
    if (player.camShake > 0) player.camShake = Math.max(0, player.camShake - dt * 3.4);
    if (player.warpFlash > 0) player.warpFlash = Math.max(0, player.warpFlash - dt * 2.8);
    if (player.teleportCooldown > 0) player.teleportCooldown = Math.max(0, player.teleportCooldown - dt);
    if (gateGraceTimer > 0) gateGraceTimer = Math.max(0, gateGraceTimer - dt);

    if (player.turboTimer > 0) {
      const prevSec = Math.ceil(player.turboTimer);
      player.turboTimer = Math.max(0, player.turboTimer - dt);
      if (Math.ceil(player.turboTimer) !== prevSec) {
        updateHud();
        if (player.turboTimer <= 0) buildWeaponsBar();
      }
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

    // Symmetric Keyboard Turning
    const turnSpeed = 2.45;
    if (keys['ArrowLeft'] || keys['KeyQ']) player.angle -= turnSpeed * dt;
    if (keys['ArrowRight'] || keys['KeyE']) player.angle += turnSpeed * dt;

    // Breezy Serious Sam Arena Movement + Zoomies Sprint + Turbo Speed + Smooth Strafe Tilt!
    const sprinting = Boolean(keys['ShiftLeft'] || keys['ShiftRight']);
    const moveSpeed = (sprinting ? 8.0 : 5.7) * (player.turboTimer > 0 ? 1.3 : 1.0);
    let dx = 0;
    let dy = 0;
    let strafeInput = 0;
    if (keys['KeyW'] || keys['ArrowUp']) {
      dx += Math.cos(player.angle);
      dy += Math.sin(player.angle);
    }
    if (keys['KeyS'] || keys['ArrowDown']) {
      dx -= Math.cos(player.angle);
      dy -= Math.sin(player.angle);
    }
    if (keys['KeyA']) {
      dx += Math.cos(player.angle - Math.PI / 2);
      dy += Math.sin(player.angle - Math.PI / 2);
      strafeInput -= 1;
    }
    if (keys['KeyD']) {
      dx += Math.cos(player.angle + Math.PI / 2);
      dy += Math.sin(player.angle + Math.PI / 2);
      strafeInput += 1;
    }

    // Smooth Quake/Serious Sam subtle banking tilt when strafing!
    const targetRoll = -strafeInput * 0.022;
    player.strafeRoll += (targetRoll - player.strafeRoll) * Math.min(1, dt * 10);

    // Apply Boing Jump-Pad launch arc!
    if (player.jumpZ > 0 || player.jumpVz !== 0) {
      player.jumpZ += player.jumpVz * dt;
      player.jumpVz -= 16.5 * dt;
      if (player.jumpZ <= 0) {
        player.jumpZ = 0;
        player.jumpVz = 0;
      }
    }
    player.launchVx *= Math.max(0, 1 - dt * 3.2);
    player.launchVy *= Math.max(0, 1 - dt * 3.2);

    const len = Math.hypot(dx, dy);
    let stepX = player.launchVx * dt;
    let stepY = player.launchVy * dt;
    if (len > 0) {
      stepX += (dx / len) * moveSpeed * dt;
      stepY += (dy / len) * moveSpeed * dt;
      player.walkBob += dt * (sprinting ? 15 : 11);
    }
    if (stepX !== 0 || stepY !== 0) {
      const pad = 0.28;
      if (!isWall(player.x + stepX + Math.sign(stepX) * pad, player.y)) player.x += stepX;
      if (!isWall(player.x, player.y + stepY + Math.sign(stepY) * pad)) player.y += stepY;
    }

    if (mouseDown || keys['Space']) {
      fireWeapon();
    }

    const aimed = findAimTarget();
    crosshair.classList.toggle('on-target', Boolean(aimed));

    const nearSwitch = layerIndex === 0 && switches.find((sw) => !sw.activated && Math.hypot(sw.x - player.x, sw.y - player.y) < 2.1);
    interactPrompt.classList.toggle('hidden', !(nearSwitch && !puzzleSolved));

    // Check Doom-Style Staircase Teleporters & Arena Warp Pads!
    if (player.teleportCooldown <= 0) {
      for (const tp of L.teleporters) {
        if (Math.hypot(tp.x - player.x, tp.y - player.y) < 0.92) {
          teleportPlayer(tp);
          return;
        }
      }
    }

    // Check Serious Sam Boing Jump-Pads!
    if (player.jumpZ <= 0.05) {
      for (const jp of L.jumpPads) {
        if (Math.hypot(jp.x - player.x, jp.y - player.y) < 0.85) {
          player.jumpVz = 6.2;
          player.launchVx = jp.vx;
          player.launchVy = jp.vy;
          audio.playJumpPad();
          spawnParticles(jp.x, jp.y, ['#f43f5e', '#fde047', '#ffffff'], 16);
          spawnFloatText(jp.x, jp.y, 'BOIOIOING! ⏫', '#fde047');
          break;
        }
      }
    }

    // Collect Turbo Star & Bubble Shield Power-Ups!
    for (const pw of L.powerups) {
      if (!pw.collected && Math.hypot(pw.x - player.x, pw.y - player.y) < 0.9) {
        pw.collected = true;
        audio.playPowerup();
        if (pw.kind === 'turbo') {
          player.turboTimer = 12.0;
          score += 150;
          spawnParticles(pw.x, pw.y, ['#fde047', '#fb923c', '#ffffff'], 26);
          showToast('⚡ GIGGLE TURBO! 2x RAPID FIRE + SUPER SPEED!', 3.0);
          buildWeaponsBar();
        } else if (pw.kind === 'shield') {
          player.shield = Math.min(3, player.shield + 2);
          score += 100;
          spawnParticles(pw.x, pw.y, ['#38bdf8', '#bae6fd', '#ffffff'], 24);
          showToast('🛡️ BUBBLE SHIELD +2!', 2.6);
        }
        updateHud();
      }
    }

    // Collect Weapon Gift Box
    if (giftBox && !giftBox.collected && giftBox.layer === layerIndex && Math.hypot(giftBox.x - player.x, giftBox.y - player.y) < 1.05) {
      giftBox.collected = true;
      const alreadyHad = unlockedWeapons.has(giftBox.weaponId);
      unlockedWeapons.add(giftBox.weaponId);
      const idx = WEAPONS.findIndex((w) => w.id === giftBox.weaponId);
      audio.playGateOpen();
      spawnParticles(giftBox.x, giftBox.y, ['#fde047', '#f472b6', '#4ade80', '#38bdf8'], 32);

      if (alreadyHad) {
        score += 250;
        player.hp = player.maxHp;
        showToast('🎂 MEGA PARTY BONUS! +250 & FULL HEARTS!', 3.0);
        updateHud();
      } else if (idx >= 0) {
        currentWeaponIdx = idx;
        const wp = WEAPONS[idx];
        showToast(`🎁 UNLOCKED ${wp.emoji} ${wp.name.toUpperCase()}!`, 3.2);
        showMascot(`WHOA! You got the ${wp.name}! ${wp.tip}`, 5.5);
        buildWeaponsBar();
      }
    }

    // Collect Cupcakes on current layer
    for (const c of L.cupcakes) {
      if (!c.collected && Math.hypot(c.x - player.x, c.y - player.y) < 0.85) {
        c.collected = true;
        player.hp = Math.min(player.maxHp, player.hp + 1);
        score += 50;
        audio.playPickup();
        spawnParticles(c.x, c.y, ['#f472b6', '#fde047', '#ffffff'], 16);
        spawnFloatText(c.x, c.y, 'YUM! +1 ❤️', '#f472b6');
        updateHud();
      }
    }

    // Collect Secret Golden Rubber Duckies on current layer!
    for (const dk of (L.secrets || [])) {
      if (!dk.collected && Math.hypot(dk.x - player.x, dk.y - player.y) < 0.95) {
        collectSecret(dk);
      }
    }

    // Update Fizzy Soda-Pop Barrels (domino chain fuses + Bulletstorm Barrel Bowling!)
    for (const b of (L.barrels || [])) {
      if (b.exploded) continue;
      if (b.slideTimer > 0) {
        b.slideTimer -= dt;
        const bx = b.x + b.slideVx * dt;
        const by = b.y + b.slideVy * dt;
        let hitSomething = false;
        if (isWall(bx + Math.sign(b.slideVx) * 0.35, b.y) || isWall(b.x, by + Math.sign(b.slideVy) * 0.35)) {
          hitSomething = true;
        } else {
          b.x = bx;
          b.y = by;
          for (const e of enemies) {
            if (!e.cheered && e.layer === layerIndex && Math.hypot(e.x - b.x, e.y - b.y) < 0.9) {
              hitSomething = true;
              break;
            }
          }
          for (const other of (L.barrels || [])) {
            if (other !== b && !other.exploded && Math.hypot(other.x - b.x, other.y - b.y) < 0.85) {
              hitSomething = true;
              break;
            }
          }
        }
        if (hitSomething || b.slideTimer <= 0) {
          explodeBarrel(b, 0, Boolean(b.kicked));
          continue;
        }
      }
      if (b.fuseTimer > 0) {
        b.fuseTimer -= dt;
        if (b.fuseTimer <= 0) {
          explodeBarrel(b, b.chainDepth || 0, false);
        }
      }
    }

    // Update Rainbow Piñatas hit-flash
    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed && pn.hitFlash > 0) pn.hitFlash = Math.max(0, pn.hitFlash - dt);
    }

    // Slippery Banana Peels on current layer
    const peels = L.bananaPeels;
    for (let i = peels.length - 1; i >= 0; i--) {
      const peel = peels[i];
      peel.life -= dt;
      if (peel.life <= 0) {
        peels.splice(i, 1);
        continue;
      }
      for (const e of enemies) {
        if (e.layer === layerIndex && !e.cheered && e.slipTimer <= 0 && Math.hypot(e.x - peel.x, e.y - peel.y) < 0.65) {
          if (e.isCritter && !e.critterAggro) alertCritter(e, true);
          e.slipTimer = 1.6;
          e.hp -= 18;
          audio.playBananaSlip();
          spawnFloatText(e.x, e.y, 'WHOA-SLIP! 🍌', '#fde047');
          spawnParticles(e.x, e.y, ['#fde047', '#ffffff'], 14);
          peels.splice(i, 1);
          if (e.hp <= 0) {
            hitEnemy(e, { damage: 0, kind: 'disco', vx: 0, vy: 0, splash: 0, knockback: 0, word: 'SLIP-GIGGLE!', isSplash: true });
          } else if (e.isBoss) {
            updateHud();
          }
          break;
        }
      }
    }

    // Enter Unlocked Rainbow Portal!
    if (portal && portal.unlocked && portal.layer === layerIndex && Math.hypot(portal.x - player.x, portal.y - player.y) < 1.05) {
      completeStage();
      return;
    }

    // Update Projectiles on current layer
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.life -= dt;
      const nx = p.x + p.vx * dt;
      const ny = p.y + p.vy * dt;

      if (p.life <= 0) {
        projectiles.splice(i, 1);
        continue;
      }

      if (isWall(nx, ny)) {
        if (p.bouncesLeft > 0) {
          if (isWall(nx, p.y)) p.vx = -p.vx * 1.12;
          if (isWall(p.x, ny)) p.vy = -p.vy * 1.12;
          p.bouncesLeft--;
          p.bouncesDone++;
          audio.playChickenBounce(p.bouncesDone);
          spawnParticles(p.x, p.y, ['#facc15', '#ffffff', '#fb923c'], 10);
          const bounceWords = ['BOING!', 'SQUAWK!', 'MEGA-BWAWK!'];
          spawnFloatText(p.x, p.y, bounceWords[(p.bouncesDone - 1) % bounceWords.length], '#facc15');
        } else {
          spawnParticles(p.x, p.y, ['#ffffff', '#fde047', '#f472b6'], 8);
          projectiles.splice(i, 1);
        }
        continue;
      }

      p.x = nx;
      p.y = ny;

      if (p.fromPlayer) {
        let consumed = false;
        if (!puzzleSolved && layerIndex === 0) {
          for (const sw of switches) {
            if (!sw.activated && Math.hypot(sw.x - p.x, sw.y - p.y) < 0.62) {
              triggerSwitch(sw);
              consumed = true;
              break;
            }
          }
        }
        if (!consumed) {
          for (const b of (L.barrels || [])) {
            if (!b.exploded && Math.hypot(b.x - p.x, b.y - p.y) < 0.72) {
              explodeBarrel(b, 0, false);
              consumed = true;
              break;
            }
          }
        }
        if (!consumed) {
          for (const pn of (L.pinatas || [])) {
            if (!pn.smashed && Math.hypot(pn.x - p.x, pn.y - p.y) < 0.72) {
              hitPinata(pn, 1);
              consumed = true;
              break;
            }
          }
        }
        if (!consumed) {
          for (const dk of (L.secrets || [])) {
            if (!dk.collected && Math.hypot(dk.x - p.x, dk.y - p.y) < 0.7) {
              collectSecret(dk);
              consumed = true;
              break;
            }
          }
        }
        if (consumed) {
          projectiles.splice(i, 1);
          continue;
        }

        for (const e of enemies) {
          if (e.cheered || e.layer !== layerIndex) continue;
          const hitRad = e.isBoss ? 0.95 : 0.64;
          if (Math.hypot(e.x - p.x, e.y - p.y) < hitRad) {
            hitEnemy(e, p);
            consumed = true;
            break;
          }
        }
        if (consumed) projectiles.splice(i, 1);
      } else {
        if (Math.hypot(player.x - p.x, player.y - p.y) < 0.46) {
          if (player.jumpZ > 0.48) {
            // Joyful Cartoon Hop dodge right over incoming projectiles!
            continue;
          }
          projectiles.splice(i, 1);
          bonkPlayer();
        }
      }
    }

    // Update Grumps & Critters on CURRENT Layer!
    for (const e of enemies) {
      if (e.layer !== layerIndex) continue;

      if (e.cheered) {
        if (!e.isBoss) {
          e.cheerFloat = Math.min(4.0, e.cheerFloat + dt * 0.72);
        } else if (Math.random() < dt * 3.5) {
          spawnParticles(e.x, e.y, ['#f43f5e', '#facc15', '#4ade80', '#38bdf8', '#c084fc'], 6);
        }
        continue;
      }

      if (!puzzleSolved || gateGraceTimer > 0) continue;

      if (e.hitFlash > 0) e.hitFlash -= dt;
      if (e.frostedTimer > 0) e.frostedTimer -= dt;
      if (e.bubbleTimer > 0) e.bubbleTimer -= dt;
      if (e.dizzyTimer > 0) e.dizzyTimer -= dt;
      if (e.discoTimer > 0) e.discoTimer -= dt;
      if (e.shrinkTimer > 0) e.shrinkTimer -= dt;
      if (e.slipTimer > 0) e.slipTimer -= dt;
      if (e.stunResist > 0) e.stunResist -= dt;
      if (e.leapAir > 0) e.leapAir = Math.max(0, e.leapAir - dt * 1.9);
      if (e.sneezeCooldown > 0) e.sneezeCooldown = Math.max(0, e.sneezeCooldown - dt);

      // Bulletstorm Flying Yeet Physics (Wall Bonks + Barrel Strikes!)
      if (e.yeetTimer > 0) {
        e.yeetTimer -= dt;
        const yx = e.x + e.yeetVx * dt;
        const yy = e.y + e.yeetVy * dt;
        const radY = 0.38;
        let hitWallY = false;
        if (!isWall(yx + Math.sign(e.yeetVx) * radY, e.y, layerIndex)) e.x = yx;
        else hitWallY = true;
        if (!isWall(e.x, yy + Math.sign(e.yeetVy) * radY, layerIndex)) e.y = yy;
        else hitWallY = true;

        e.yeetVx *= Math.max(0, 1 - dt * 3.0);
        e.yeetVy *= Math.max(0, 1 - dt * 3.0);

        // Did a yeeted enemy smash into a Fizzy Soda Barrel?!
        for (const b of (L.barrels || [])) {
          if (!b.exploded && Math.hypot(b.x - e.x, b.y - e.y) < 0.95) {
            e.yeetTimer = 0;
            explodeBarrel(b, 0, true);
            break;
          }
        }
        if (e.cheered) continue;

        if (hitWallY && !e.isBoss) {
          e.yeetTimer = 0;
          e.hp -= 24;
          e.hitFlash = 0.22;
          audio.playHitConfirm(combo, false);
          spawnParticles(e.x, e.y, ['#fde047', '#fb923c', '#ffffff'], 16);
          spawnFloatText(e.x, e.y, '🧱 WALL BONK! +75', '#fb923c');
          pushSkillshot('🧱 WALL BONK! +75', 75);
          if (e.hp <= 0) {
            hitEnemy(e, { damage: 0, kind: 'kick', vx: 0, vy: 0, splash: 0, knockback: 0, word: 'BONK-GIGGLE!', isSplash: true });
          }
          continue;
        }
        continue;
      }

      const dxE = player.x - e.x;
      const dyE = player.y - e.y;
      const dist = Math.hypot(dxE, dyE);
      const sightRange = e.isCritter ? (e.aggroRange || 6.5) : 12.0;
      const canSee = dist < sightRange && hasLineOfSight(e.x, e.y, player.x, player.y, layerIndex);

      if (e.isCritter) {
        if (canSee && !e.critterAggro) alertCritter(e, true);
      } else {
        if (canSee) e.awake = true;
        if (!e.awake) continue;
      }

      const disabled = e.bubbleTimer > 0 || e.discoTimer > 0 || e.frostedTimer > 0 || e.slipTimer > 0;
      if (disabled) e.sneezeWindup = 0;
      let vx = 0;
      let vy = 0;

      if (e.bubbleTimer > 0 || e.slipTimer > 0) {
        vx = 0; vy = 0;
      } else if (e.frostedTimer > 0) {
        const perp = Math.atan2(dyE, dxE) + (Math.PI / 2) * e.wanderDir;
        vx = Math.cos(perp) * e.speed * 0.65;
        vy = Math.sin(perp) * e.speed * 0.65;
      } else if (e.shrinkTimer > 0) {
        const circ = time * 4 + e.bobOffset;
        vx = Math.cos(circ) * e.speed * 1.1;
        vy = Math.sin(circ) * e.speed * 1.1;
      } else if (e.dizzyTimer > 0 || e.discoTimer > 0) {
        vx = Math.cos(time * 6 + e.bobOffset) * e.speed * 0.35;
        vy = Math.sin(time * 6 + e.bobOffset) * e.speed * 0.35;
      } else if (e.isCritter && !e.critterAggro) {
        e.wanderTimer -= dt;
        if (e.wanderTimer <= 0) {
          e.wanderAngle += (Math.random() - 0.5) * 2.4;
          e.wanderTimer = 1.6 + Math.random() * 2.2;
        }
        vx = Math.cos(e.wanderAngle) * (e.speed * 0.42);
        vy = Math.sin(e.wanderAngle) * (e.speed * 0.42);
        if (isWall(e.x + vx * 0.5, e.y + vy * 0.5, layerIndex)) {
          e.wanderAngle += Math.PI * 0.75;
        }
      } else if (e.kind === 'creeper') {
        if (e.sneezeWindup > 0) {
          e.sneezeWindup -= dt;
          if (e.sneezeWindup <= 0) {
            audio.playCritterSneeze();
            spawnParticles(e.x, e.y, ['#4ade80', '#fde047', '#f472b6', '#ffffff'], 36);
            spawnFloatText(e.x, e.y, 'ACHOO!! 🌸💥', '#4ade80');
            if (dist < 2.9 && hasLineOfSight(e.x, e.y, player.x, player.y, layerIndex)) {
              bonkPlayer();
            }
            // Emergent Friendly-Fire Chaos: Creeper sneeze bonks nearby Grumps/Critters & sets off Soda Barrels!
            let friendlyHits = 0;
            for (const other of enemies) {
              if (other === e || other.cheered || other.layer !== layerIndex) continue;
              const od = Math.hypot(other.x - e.x, other.y - e.y);
              if (od < 3.4) {
                friendlyHits++;
                const ang = Math.atan2(other.y - e.y, other.x - e.x);
                hitEnemy(other, {
                  damage: 48,
                  kind: 'sneeze',
                  vx: Math.cos(ang) * 7,
                  vy: Math.sin(ang) * 7,
                  splash: 0,
                  knockback: 0.9,
                  word: 'BLESS YOU! 🤧',
                  isSplash: true,
                });
              }
            }
            if (friendlyHits > 0) {
              pushSkillshot('🤧 FRIENDLY SNEEZE! +150', 150, 'crit');
            }
            for (const b of (L.barrels || [])) {
              if (!b.exploded && b.fuseTimer <= 0 && Math.hypot(b.x - e.x, b.y - e.y) < 3.5) {
                b.fuseTimer = 0.12;
              }
            }
            e.sneezeCooldown = 2.6;
          }
        } else if (dist < 2.5 && e.sneezeCooldown <= 0 && canSee) {
          e.sneezeWindup = 1.25;
          audio.playCritterAggro('creeper');
          spawnFloatText(e.x, e.y, 'AH... AH... 🤧', '#fde047');
        } else if (dist > 1.3) {
          vx = (dxE / dist) * e.speed;
          vy = (dyE / dist) * e.speed;
        }
      } else if (e.kind === 'llama') {
        if (dist > 5.2) {
          vx = (dxE / dist) * e.speed;
          vy = (dyE / dist) * e.speed;
        } else if (dist < 2.8) {
          vx = -(dxE / dist) * e.speed * 0.7;
          vy = -(dyE / dist) * e.speed * 0.7;
        } else {
          const strafe = Math.atan2(dyE, dxE) + (Math.PI / 2) * e.wanderDir;
          vx = Math.cos(strafe) * e.speed * 0.6;
          vy = Math.sin(strafe) * e.speed * 0.6;
        }
      } else if (e.kind === 'bee') {
        const angToPlayer = Math.atan2(dyE, dxE) + Math.sin(time * 5 + e.bobOffset) * 0.55;
        vx = Math.cos(angToPlayer) * e.speed;
        vy = Math.sin(angToPlayer) * e.speed;
      } else if (e.kind === 'spider' || e.kind === 'wolf') {
        e.leapTimer -= dt;
        if (e.leapTimer <= 0 && dist < 5.5 && dist > 1.4 && canSee) {
          e.leapTimer = 2.4 + Math.random() * 1.2;
          e.leapAir = 1.0;
          audio.playCritterAggro(e.kind);
          spawnFloatText(e.x, e.y, e.kind === 'spider' ? 'BOING! 🕷️' : 'POUNCE! 🐺', '#fb923c');
        }
        const burst = e.leapAir > 0 ? 1.65 : 1.0;
        if (dist > 0.95) {
          vx = (dxE / dist) * e.speed * burst;
          vy = (dyE / dist) * e.speed * burst;
        }
      } else if (dist > (e.isBoss ? 2.2 : 1.0)) {
        vx = (dxE / dist) * e.speed;
        vy = (dyE / dist) * e.speed;
      }

      for (const other of enemies) {
        if (other === e || other.cheered || other.layer !== layerIndex) continue;
        const ox = e.x - other.x;
        const oy = e.y - other.y;
        const od = Math.hypot(ox, oy);
        if (od > 0.001 && od < 1.15) {
          vx += (ox / od) * 1.2;
          vy += (oy / od) * 1.2;
        }
      }

      const mx = vx * dt;
      const my = vy * dt;
      const rad = 0.38;
      if (!isWall(e.x + mx + Math.sign(mx) * rad, e.y, layerIndex)) e.x += mx;
      if (!isWall(e.x, e.y + my + Math.sign(my) * rad, layerIndex)) e.y += my;

      const canContactBonk = !disabled && (!e.isCritter || e.critterAggro) && e.kind !== 'creeper';
      if (canContactBonk && dist < (e.isBoss ? 1.05 : 0.74)) {
        bonkPlayer();
      }

      if (e.shoots && canSee && !disabled && (!e.isCritter || e.critterAggro)) {
        e.shootTimer -= dt;
        if (e.shootTimer <= 0) {
          e.shootTimer = e.isBoss ? (e.bossPhase >= 2 ? 1.55 : 1.9) : (e.kind === 'llama' ? 2.4 : 2.9);
          const baseAng = Math.atan2(dyE, dxE) + (e.dizzyTimer > 0 ? (Math.random() - 0.5) * 1.2 : 0);
          const shots = e.isBoss && e.bossPhase >= 2 ? [-0.24, 0, 0.24] : [0];
          if (e.kind === 'llama') {
            audio.playCritterAggro('llama');
            spawnFloatText(e.x, e.y, 'PTOOEY! 🦙', '#e0f2fe');
          }
          shots.forEach((off) => {
            const ang = baseAng + off;
            projectiles.push({
              fromPlayer: false,
              kind: e.kind === 'llama' ? 'spit' : 'enemy',
              x: e.x + Math.cos(ang) * 0.5,
              y: e.y + Math.sin(ang) * 0.5,
              vx: Math.cos(ang) * (e.isBoss ? 4.4 : 3.8),
              vy: Math.sin(ang) * (e.isBoss ? 4.4 : 3.8),
              life: 3.4,
            });
          });
        }
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      pt.x += pt.vx * dt * 0.4;
      pt.y += pt.vy * dt * 0.4;
      pt.z += pt.vz * dt * 0.2;
      pt.vz -= 5.0 * dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life -= dt;
      ft.zOffset += dt * 45;
      if (ft.life <= 0) floatTexts.splice(i, 1);
    }

    updateCompass();
  }

  function bonkPlayer() {
    if (player.invuln > 0) return;
    player.invuln = 1.8;
    player.bonkShake = 1.0;

    // Bubble Shield absorbs bonks before hearts!
    if (player.shield > 0) {
      player.shield--;
      audio.playSplat('bubble');
      showToast('🛡️ BUBBLE SHIELD BLOCKED A BONK!', 1.8);
      updateHud();
      return;
    }

    player.hp--;
    combo = 0;
    comboBanner.classList.add('hidden');
    audio.playBonk();
    updateHud();

    if (player.hp <= 0) {
      mode = 'nap';
      clearInputs();
      if (document.pointerLockElement) document.exitPointerLock();
      napScreen.classList.remove('hidden');
    }
  }

  function completeStage() {
    audio.playVictory();
    clearInputs();
    if (document.pointerLockElement) document.exitPointerLock();
    score += 300;
    if (stage.unlockWeapon) unlockedWeapons.add(stage.unlockWeapon);

    const crittersTamed = getCritters().filter((c) => c.cheered).length;
    const crittersTotal = getCritters().length;
    const sec = getSecretCounts();

    if (stageIndex < STAGES.length - 1) {
      mode = 'stageclear';
      document.getElementById('clear-emoji').textContent = stage.clearEmoji;
      document.getElementById('clear-title').textContent = stage.clearTitle;
      document.getElementById('clear-desc').textContent = stage.clearDesc;
      document.getElementById('clear-stats').innerHTML = `
        <span>⭐ Score: ${score}</span>
        <span>🐾 Critters: ${crittersTamed}/${crittersTotal}</span>
        <span>🦆 Secrets: ${sec.found}/${sec.total}</span>
        <span>❤️ Hearts: ${player.hp}/${player.maxHp}</span>
      `;
      stageClearScreen.classList.remove('hidden');
    } else {
      mode = 'victory';
      document.getElementById('victory-stats').innerHTML = `
        <span>⭐ Final Score: ${score}</span>
        <span>🐾 Moon Critters: ${crittersTamed}/${crittersTotal}</span>
        <span>🦆 Secrets: ${sec.found}/${sec.total}</span>
        <span>🌍 Multi-Layer Worlds: 3/3</span>
      `;
      victoryScreen.classList.remove('hidden');
    }
  }

  // ===== PANORAMIC 100° SERIOUS SAM-STYLE MULTI-LAYER RENDERER =====
  function getHorizonY() {
    const base = H * (curLayer().horizonRatio || 0.48);
    // Boing Jump-Pad smoothly elevates camera look!
    return base + player.jumpZ * 42;
  }

  function drawSkyAndPerspectiveFloor(horizonY) {
    const L = curLayer();
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, stage.skyTop);
    skyGrad.addColorStop(1, stage.skyBottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, horizonY + 12);

    const wrapW = W * 1.9;
    const shift = (((player.angle / (Math.PI * 2)) * wrapW) % wrapW + wrapW) % wrapW;
    const wrapX = (base) => ((base - shift) % wrapW + wrapW) % wrapW - wrapW * 0.15;

    if (stageIndex === 0) {
      // Shimmering Rainbow
      const rbX = wrapX(wrapW * 0.42);
      const rbCols = ['rgba(244,63,94,0.45)', 'rgba(251,146,60,0.45)', 'rgba(250,204,21,0.45)', 'rgba(74,222,128,0.45)', 'rgba(56,189,248,0.45)', 'rgba(192,132,252,0.45)'];
      rbCols.forEach((col, i) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(rbX, horizonY + 10, 225 - i * 10, Math.PI, 0); ctx.stroke();
      });

      // Smiling Sun with Rotating Sunbeams!
      const sunX = wrapX(wrapW * 0.22);
      const sunY = 74;
      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(time * 0.45);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.48)';
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.beginPath(); ctx.moveTo(-6, -32); ctx.lineTo(0, -64); ctx.lineTo(6, -32); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(sunX, sunY, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath(); ctx.arc(sunX - 9, sunY - 4, 3, 0, Math.PI * 2); ctx.arc(sunX + 9, sunY - 4, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(sunX, sunY + 2, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();

      // Rolling Candy Hills (lower when high up on Layer 2 Cloud Deck!)
      const hillDrop = layerIndex === 1 ? 14 : 0;
      ctx.fillStyle = '#f9a8d4';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 28) {
        const hy = horizonY - (34 - hillDrop) - Math.sin((x + shift * 0.6) * 0.008) * 24 - Math.cos((x + shift * 0.6) * 0.017) * 12;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();

      ctx.fillStyle = layerIndex === 1 ? 'rgba(255,255,255,0.88)' : '#86efac';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 24) {
        const hy = horizonY - 12 - Math.sin((x + shift * 0.9) * 0.014 + 1.2) * 14;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();

      // Drifting Smiling Clouds!
      for (let i = 0; i < 8; i++) {
        const cx = wrapX(i * (wrapW / 8) + time * 14);
        const cy = 54 + (i % 3) * 44 + Math.sin(time * 2 + i) * 4;
        ctx.fillStyle = 'rgba(255,255,255,0.94)';
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx.arc(cx + 19, cy - 8, 24, 0, Math.PI * 2);
        ctx.arc(cx + 42, cy, 19, 0, Math.PI * 2);
        ctx.fill();
        if (i % 2 === 0) {
          ctx.fillStyle = '#64748b';
          ctx.beginPath(); ctx.arc(cx + 14, cy - 4, 2, 0, Math.PI * 2); ctx.arc(cx + 26, cy - 4, 2, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Flapping Butterflies!
      const bCols = ['#f472b6', '#facc15', '#38bdf8', '#c084fc'];
      for (let i = 0; i < 7; i++) {
        const bx = wrapX(i * 290 + time * (42 + i * 7));
        const by = 105 + (i % 3) * 46 + Math.sin(time * 4.5 + i * 2) * 18;
        const wing = 4 + Math.abs(Math.sin(time * 16 + i)) * 9;
        ctx.fillStyle = bCols[i % bCols.length];
        ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(bx - 6, by, 7, wing, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(bx + 6, by, 7, wing, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (stageIndex === 1) {
      ctx.fillStyle = '#93c5fd';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 28) {
        const hy = horizonY - 28 - Math.sin((x + shift * 0.55) * 0.009) * 24;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();

      // Live Spinning Ferris Wheel!
      const fwX = wrapX(wrapW * 0.38);
      const fwY = horizonY - 80;
      const fwR = 64;
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(fwX - 28, horizonY); ctx.lineTo(fwX, fwY); ctx.lineTo(fwX + 28, horizonY); ctx.stroke();
      ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(fwX, fwY, fwR, 0, Math.PI * 2); ctx.stroke();
      const podCols = ['#facc15', '#38bdf8', '#4ade80', '#f472b6', '#a855f7', '#fb923c'];
      for (let p = 0; p < 6; p++) {
        const pa = time * 0.65 + (p * Math.PI * 2) / 6;
        const px = fwX + Math.cos(pa) * fwR;
        const py = fwY + Math.sin(pa) * fwR;
        ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(fwX, fwY); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = podCols[p];
        ctx.beginPath(); ctx.roundRect(px - 8, py - 5, 16, 12, 4); ctx.fill(); ctx.stroke();
      }

      // Distant Pastel Toy Castle!
      const casX = wrapX(wrapW * 0.72);
      ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 3;
      ctx.fillRect(casX - 45, horizonY - 58, 90, 58); ctx.strokeRect(casX - 45, horizonY - 58, 90, 58);
      [-38, 0, 38].forEach((ox, idx) => {
        ctx.fillStyle = ['#f472b6', '#38bdf8', '#4ade80'][idx];
        ctx.beginPath();
        ctx.moveTo(casX + ox - 16, horizonY - 58);
        ctx.lineTo(casX + ox, horizonY - 94 - (idx === 1 ? 16 : 0));
        ctx.lineTo(casX + ox + 16, horizonY - 58);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      });

      // Hot-Air Balloons & Paper Airplanes!
      const habCols = ['#fb7185', '#38bdf8', '#facc15', '#a855f7'];
      for (let i = 0; i < 4; i++) {
        const hx = wrapX(i * (wrapW / 4) + 120 + time * (10 + i * 3));
        const hy = 72 + (i % 2) * 44 + Math.sin(time * 1.4 + i * 2) * 14;
        ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2.5;
        ctx.fillStyle = habCols[i];
        ctx.beginPath(); ctx.arc(hx, hy, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath(); ctx.ellipse(hx, hy, 9, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#b45309';
        ctx.fillRect(hx - 6, hy + 26, 12, 9); ctx.strokeRect(hx - 6, hy + 26, 12, 9);
      }
      for (let i = 0; i < 3; i++) {
        const ax = wrapX(i * 560 + time * 85);
        const ay = 90 + i * 38 + Math.sin(time * 3 + i) * 16;
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ax + 18, ay); ctx.lineTo(ax - 12, ay - 9); ctx.lineTo(ax - 6, ay + 6); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else {
      for (let i = 0; i < 46; i++) {
        const sx = wrapX(i * 87);
        const sy = 16 + ((i * 47) % Math.max(40, horizonY - 36));
        const tw = 1.5 + Math.abs(Math.sin(time * 3 + i)) * 2.5;
        ctx.fillStyle = i % 3 === 0 ? '#fde047' : i % 3 === 1 ? '#bae6fd' : '#f9a8d4';
        ctx.beginPath(); ctx.arc(sx, sy, tw, 0, Math.PI * 2); ctx.fill();
      }
      const cometCycle = (time * 0.45) % 1;
      if (cometCycle < 0.45) {
        const t = cometCycle / 0.45;
        const cx = W * 0.1 + t * W * 0.85;
        const cy = 28 + t * 95;
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 55, cy - 12); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
      }
      const p1x = wrapX(wrapW * 0.28);
      ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p1x, 86, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(p1x, 86, 62, 13, -0.22, 0, Math.PI * 2); ctx.stroke();

      const p2x = wrapX(wrapW * 0.75);
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p2x, 68, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Zipping Cartoon UFO Saucer!
      const ufoX = wrapX(time * 95 + 220);
      const ufoY = 128 + Math.sin(time * 4) * 14;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.beginPath(); ctx.moveTo(ufoX - 10, ufoY + 8); ctx.lineTo(ufoX - 30, ufoY + 54); ctx.lineTo(ufoX + 30, ufoY + 54); ctx.lineTo(ufoX + 10, ufoY + 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a7f3d0'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(ufoX, ufoY - 4, 14, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath(); ctx.ellipse(ufoX, ufoY + 2, 28, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      [-14, 0, 14].forEach((lx, li) => {
        ctx.fillStyle = ['#f43f5e', '#facc15', '#4ade80'][(li + Math.floor(time * 6)) % 3];
        ctx.beginPath(); ctx.arc(ufoX + lx, ufoY + 2, 3.2, 0, Math.PI * 2); ctx.fill();
      });

      ctx.fillStyle = '#6d28d9';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 28) {
        const hy = horizonY - 20 - Math.sin((x + shift * 0.6) * 0.011) * 16;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();
    }

    // Exact Camera-Plane Perspective Floor locked 100% to WALL_SCALE (0.47*H) & 100° FOV!
    const bandH = 5;
    const dirX = Math.cos(player.angle);
    const dirY = Math.sin(player.angle);
    const tanHalf = Math.tan(FOV / 2);
    const planeX = -dirY * tanHalf;
    const planeY = dirX * tanHalf;
    const leftDirX = dirX - planeX;
    const leftDirY = dirY - planeY;
    const rightDirX = dirX + planeX;
    const rightDirY = dirY + planeY;

    ctx.fillStyle = L.floorA;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    const cols = 48;
    const cellW = W / cols;
    for (let sy = horizonY + 3; sy < H; sy += bandH) {
      const rowDist = (WALL_SCALE * 0.5) / (sy - horizonY);
      if (rowDist > 26) continue;
      const fx0 = player.x + rowDist * leftDirX;
      const fy0 = player.y + rowDist * leftDirY;
      const stepX = (rowDist * (rightDirX - leftDirX)) / cols;
      const stepY = (rowDist * (rightDirY - leftDirY)) / cols;

      let fx = fx0;
      let fy = fy0;
      for (let c = 0; c < cols; c++) {
        const gx = Math.floor(fx);
        const gy = Math.floor(fy);
        if ((gx + gy) & 1) {
          ctx.fillStyle = L.floorB;
          ctx.fillRect(c * cellW, sy, cellW + 1, bandH + 1);
        }
        if (rowDist < 12 && ((gx * 7 + gy * 13) & 7) === 0) {
          const fracX = fx - gx;
          const fracY = fy - gy;
          if (fracX > 0.42 && fracX < 0.58 && fracY > 0.42 && fracY < 0.58) {
            ctx.fillStyle = stageIndex === 0 ? '#f472b6' : stageIndex === 1 ? '#38bdf8' : '#c084fc';
            ctx.fillRect(c * cellW + 2, sy, Math.max(4, cellW * 0.45), bandH);
          }
        }
        fx += stepX;
        fy += stepY;
      }
    }

    // Subtle crisp horizon line (skipped on Layer 2 open-air sky deck for airy cloud feel!)
    if (layerIndex === 0) {
      ctx.fillStyle = 'rgba(30, 27, 75, 0.45)';
      ctx.fillRect(0, horizonY - 1, W, 2);
    }
  }

  function render() {
    if (!stage) return;
    const L = curLayer();
    const m = L.map;
    const horizonY = getHorizonY();

    ctx.save();
    // Smooth Serious Sam / Quake strafe tilt + toggleable cartoon screen shake!
    if (Math.abs(player.strafeRoll) > 0.001) {
      ctx.translate(W / 2, H / 2);
      ctx.rotate(player.strafeRoll);
      ctx.translate(-W / 2, -H / 2);
    }
    const shakeAmt = screenShakeEnabled ? Math.max(player.bonkShake * 9, player.camShake * 11) : 0;
    if (shakeAmt > 0.1) {
      ctx.translate((Math.random() - 0.5) * shakeAmt, (Math.random() - 0.5) * shakeAmt);
    }

    drawSkyAndPerspectiveFloor(horizonY);

    const zBuffer = new Float32Array(NUM_RAYS);
    const dirX = Math.cos(player.angle);
    const dirY = Math.sin(player.angle);
    const tanHalf = Math.tan(FOV / 2);
    const planeX = -dirY * tanHalf;
    const planeY = dirX * tanHalf;

    for (let i = 0; i < NUM_RAYS; i++) {
      const cameraX = (2 * (i + 0.5)) / NUM_RAYS - 1;
      const rayDirX = dirX + planeX * cameraX;
      const rayDirY = dirY + planeY * cameraX;

      let mapX = Math.floor(player.x);
      let mapY = Math.floor(player.y);

      const deltaDistX = Math.abs(1 / (rayDirX || 1e-6));
      const deltaDistY = Math.abs(1 / (rayDirY || 1e-6));

      let stepX, stepY, sideDistX, sideDistY;
      if (rayDirX < 0) {
        stepX = -1;
        sideDistX = (player.x - mapX) * deltaDistX;
      } else {
        stepX = 1;
        sideDistX = (mapX + 1.0 - player.x) * deltaDistX;
      }
      if (rayDirY < 0) {
        stepY = -1;
        sideDistY = (player.y - mapY) * deltaDistY;
      } else {
        stepY = 1;
        sideDistY = (mapY + 1.0 - player.y) * deltaDistY;
      }

      let hit = 0;
      let side = 0;
      let steps = 0;
      while (hit === 0 && steps < 48) {
        steps++;
        if (sideDistX < sideDistY) {
          sideDistX += deltaDistX;
          mapX += stepX;
          side = 0;
        } else {
          sideDistY += deltaDistY;
          mapY += stepY;
          side = 1;
        }
        if (mapY >= 0 && mapY < m.length && mapX >= 0 && mapX < m[0].length) {
          hit = m[mapY][mapX];
        } else {
          hit = 1;
        }
      }

      const perpDist = Math.max(0.15, side === 0 ? sideDistX - deltaDistX : sideDistY - deltaDistY);
      zBuffer[i] = perpDist;

      const wallH = Math.min(H * 2.0, WALL_SCALE / perpDist);
      const drawStart = horizonY - wallH / 2;

      let wallX = side === 0 ? player.y + perpDist * rayDirY : player.x + perpDist * rayDirX;
      wallX -= Math.floor(wallX);
      let texX = Math.floor(wallX * window.CartoonArt.TEX_SIZE);
      if ((side === 0 && rayDirX < 0) || (side === 1 && rayDirY > 0)) {
        texX = window.CartoonArt.TEX_SIZE - 1 - texX;
      }

      const isOpenRailing = hit >= 13 && hit <= 15;
      const tex = textures[hit] || textures[1];
      ctx.drawImage(tex, texX, 0, 1, window.CartoonArt.TEX_SIZE, i * STRIP_W, drawStart, STRIP_W + 0.6, wallH);

      if (!isOpenRailing) {
        if (side === 1) {
          ctx.fillStyle = 'rgba(30, 27, 75, 0.1)';
          ctx.fillRect(i * STRIP_W, drawStart, STRIP_W + 0.6, wallH);
        }
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(i * STRIP_W, drawStart, STRIP_W + 0.6, 2);
        ctx.fillRect(i * STRIP_W, drawStart + wallH - 2, STRIP_W + 0.6, 2);
      } else {
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(i * STRIP_W, drawStart + wallH - 2, STRIP_W + 0.6, 2);
      }
    }

    // Gather all 3D billboards on the current layer (automatically 35% smaller via WALL_SCALE!)
    const sprites = [];

    if (layerIndex === 0) {
      for (const sw of switches) {
        sprites.push({ type: 'prop', data: sw, x: sw.x, y: sw.y, scale: 0.92 });
      }
    }
    for (const tp of L.teleporters) {
      sprites.push({ type: 'prop', data: tp, x: tp.x, y: tp.y, scale: 1.25 });
    }
    for (const jp of L.jumpPads) {
      sprites.push({ type: 'prop', data: jp, x: jp.x, y: jp.y, scale: 0.85 });
    }
    for (const pw of L.powerups) {
      if (!pw.collected) sprites.push({ type: 'prop', data: pw, x: pw.x, y: pw.y, scale: 0.82 });
    }
    for (const b of (L.barrels || [])) {
      if (!b.exploded) sprites.push({ type: 'prop', data: b, x: b.x, y: b.y, scale: 0.88 });
    }
    for (const pn of (L.pinatas || [])) {
      if (!pn.smashed) sprites.push({ type: 'prop', data: pn, x: pn.x, y: pn.y, scale: 0.95 });
    }
    for (const dk of (L.secrets || [])) {
      if (!dk.collected) sprites.push({ type: 'prop', data: dk, x: dk.x, y: dk.y, scale: 0.78 });
    }
    for (const sc of L.scenicProps) {
      sprites.push({ type: 'prop', data: sc, x: sc.x, y: sc.y, scale: 1.32 });
    }
    if (giftBox && !giftBox.collected && giftBox.layer === layerIndex) {
      sprites.push({ type: 'prop', data: giftBox, x: giftBox.x, y: giftBox.y, scale: 0.88 });
    }
    if (portal && portal.layer === layerIndex) {
      sprites.push({ type: 'prop', data: portal, x: portal.x, y: portal.y, scale: 1.35 });
    }
    for (const c of L.cupcakes) {
      if (!c.collected) sprites.push({ type: 'prop', data: c, x: c.x, y: c.y, scale: 0.68 });
    }
    for (const peel of L.bananaPeels) {
      sprites.push({ type: 'prop', data: peel, x: peel.x, y: peel.y, scale: 0.64 });
    }
    for (const e of enemies) {
      if (e.layer !== layerIndex) continue;
      if (!e.cheered || e.isBoss || e.cheerFloat < 3.6) {
        const sc = e.isBoss ? 1.55 : e.kind === 'sprout' ? 0.72 : e.kind === 'llama' ? 1.05 : e.kind === 'bee' ? 0.84 : 0.94;
        sprites.push({ type: e.isCritter ? 'critter' : 'enemy', data: e, x: e.x, y: e.y, scale: sc });
      }
    }
    for (const p of projectiles) {
      sprites.push({ type: 'proj', data: p, x: p.x, y: p.y, scale: 0.85 });
    }
    for (const pt of particles) {
      sprites.push({ type: 'particle', data: pt, x: pt.x, y: pt.y, scale: 0.4 });
    }
    for (const ft of floatTexts) {
      sprites.push({ type: 'text', data: ft, x: ft.x, y: ft.y, scale: 1.0 });
    }

    sprites.forEach((s) => {
      s.dist = Math.hypot(s.x - player.x, s.y - player.y);
    });
    sprites.sort((a, b) => b.dist - a.dist);

    const invDet = 1.0 / (planeX * dirY - dirX * planeY);

    for (const s of sprites) {
      if (s.dist < 0.25) continue;
      const sx = s.x - player.x;
      const sy = s.y - player.y;
      const transformX = invDet * (dirY * sx - dirX * sy);
      const transformY = invDet * (-planeY * sx + planeX * sy);
      if (transformY <= 0.18) continue;

      const screenX = (W / 2) * (1 + transformX / transformY);
      const spriteSize = (WALL_SCALE / transformY) * s.scale;
      if (screenX + spriteSize < 0 || screenX - spriteSize > W) continue;

      const halfSpan = Math.max(STRIP_W * 2, spriteSize * 0.58);
      const startRay = Math.max(0, Math.floor((screenX - halfSpan) / STRIP_W));
      const endRay = Math.min(NUM_RAYS - 1, Math.ceil((screenX + halfSpan) / STRIP_W));
      if (startRay > endRay) continue;

      let visLeft = -1;
      let visRight = -1;
      for (let rIdx = startRay; rIdx <= endRay; rIdx++) {
        if (transformY < zBuffer[rIdx] + 0.12) {
          if (visLeft === -1) visLeft = rIdx;
          visRight = rIdx;
        }
      }
      if (visLeft === -1) continue;

      const perpDist = transformY;
      const screenY = horizonY + (s.type === 'prop' && s.data.kind === 'cupcake' ? spriteSize * 0.24 : 0);

      ctx.save();
      ctx.beginPath();
      ctx.rect(visLeft * STRIP_W, 0, (visRight - visLeft + 1) * STRIP_W, H);
      ctx.clip();

      if (s.type === 'critter') {
        window.CartoonArt.drawBlockyCritter(ctx, screenX, screenY + spriteSize * 0.1, spriteSize, s.data, time);
      } else if (s.type === 'enemy') {
        window.CartoonArt.drawCartoonEnemy(ctx, screenX, screenY + spriteSize * 0.08, spriteSize, s.data, time);
      } else if (s.type === 'prop') {
        window.CartoonArt.drawCartoonProp(ctx, screenX, screenY + spriteSize * 0.08, spriteSize, s.data, time);
      } else if (s.type === 'proj') {
        window.CartoonArt.drawProjectile(ctx, screenX, horizonY, spriteSize, s.data, time);
      } else if (s.type === 'particle') {
        const pt = s.data;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = '#1e1b4b';
        ctx.lineWidth = 2;
        const pr = Math.max(2.5, (pt.size / perpDist) * 1.1);
        const py = horizonY - (pt.z * WALL_SCALE * 0.3) / perpDist;
        ctx.beginPath(); ctx.arc(screenX, py, pr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (s.type === 'text') {
        const ft = s.data;
        ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
        const fontSize = Math.min(26, Math.max(13, Math.floor(34 / perpDist)));
        ctx.font = `900 ${fontSize}px "Trebuchet MS", sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#1e1b4b';
        const ty = horizonY - (44 + ft.zOffset) / Math.max(0.85, perpDist * 0.65);
        ctx.strokeText(ft.text, screenX, ty);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, screenX, ty);
      }

      ctx.restore();
    }

    // Floating Ambient World Sparkles / Soap Bubbles / Fireflies!
    for (let i = 0; i < 12; i++) {
      const ax = ((i * 173 + time * (22 + (i % 3) * 11) - player.angle * 180) % W + W) % W;
      const ay = ((H - ((time * (18 + (i % 4) * 7) + i * 71) % H)) + H) % H;
      if (stageIndex === 0) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.75)' : 'rgba(253,224,71,0.75)';
        ctx.beginPath(); ctx.arc(ax, ay, 2.8 + (i % 3), 0, Math.PI * 2); ctx.fill();
      } else if (stageIndex === 1) {
        ctx.strokeStyle = 'rgba(255,255,255,0.72)'; ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(186,230,253,0.22)';
        ctx.beginPath(); ctx.arc(ax, ay, 5 + (i % 4) * 1.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        const glow = 0.4 + Math.abs(Math.sin(time * 4 + i)) * 0.6;
        ctx.fillStyle = `rgba(253, 224, 71, ${glow})`;
        ctx.beginPath(); ctx.arc(ax, ay, 3 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    }

    // Sleek 35% Smaller Serious Sam-Style Weapon Viewmodel + Bulletstorm Spring-Shoe Boing Kick!
    if (mode === 'playing') {
      const wp = WEAPONS[currentWeaponIdx];
      window.CartoonArt.drawWeaponViewmodel(ctx, W, H, wp.id, weaponRecoil, player.walkBob, time, muzzleFlash, player.turboTimer > 0);
      if (kickAnim > 0) {
        window.CartoonArt.drawSpringKick(ctx, W, H, kickAnim);
      }
    }

    // Doom-Style Teleport Warp Flash!
    if (player.warpFlash > 0) {
      ctx.fillStyle = player.warpColor;
      ctx.globalAlpha = player.warpFlash * 0.55;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    if (player.bonkShake > 0) {
      ctx.fillStyle = `rgba(244, 63, 94, ${player.bonkShake * 0.25})`;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.restore();
    renderMinimap();
  }

  function renderMinimap() {
    if (!layersState.length || minimapFrame.classList.contains('hidden')) return;
    const L = curLayer();
    const m = L.map;
    const rows = m.length;
    const cols = m[0].length;
    const cellW = miniCanvas.width / cols;
    const cellH = miniCanvas.height / rows;

    miniCtx.fillStyle = '#0f172a';
    miniCtx.fillRect(0, 0, miniCanvas.width, miniCanvas.height);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const tile = m[y][x];
        if (tile === 0) miniCtx.fillStyle = layerIndex === 1 ? '#e0f2fe' : '#fef9c3';
        else if (tile === 7 || tile === 12) miniCtx.fillStyle = '#f43f5e';
        else if (tile >= 13 && tile <= 15) miniCtx.fillStyle = '#38bdf8';
        else miniCtx.fillStyle = '#475569';
        miniCtx.fillRect(x * cellW, y * cellH, cellW - 0.3, cellH - 0.3);
      }
    }

    // Staircase Teleporters & Warp Pads (Bright Cyan/Purple Diamonds!)
    for (const tp of L.teleporters) {
      miniCtx.fillStyle = tp.kind === 'warp_pad' ? '#4ade80' : '#06b6d4';
      miniCtx.beginPath();
      miniCtx.arc(tp.x * cellW, tp.y * cellH, 3.6, 0, Math.PI * 2);
      miniCtx.fill();
    }

    // Puzzle switches (Layer 0)
    if (layerIndex === 0) {
      for (const sw of switches) {
        miniCtx.fillStyle = sw.activated ? '#4ade80' : '#facc15';
        miniCtx.beginPath();
        miniCtx.arc(sw.x * cellW, sw.y * cellH, 3.2, 0, Math.PI * 2);
        miniCtx.fill();
      }
    }

    // Portal (if on current layer)
    if (portal && portal.layer === layerIndex) {
      const pr = portal.unlocked ? 4.4 + Math.sin(time * 8) * 1.2 : 3.2;
      miniCtx.fillStyle = portal.unlocked ? '#38bdf8' : '#94a3b8';
      miniCtx.beginPath();
      miniCtx.arc(portal.x * cellW, portal.y * cellH, pr, 0, Math.PI * 2);
      miniCtx.fill();
    }

    // Fizzy Barrels (bright crimson tiny dots) & Piñatas (gold dots) on minimap (Secrets stay hidden!)
    for (const b of (L.barrels || [])) {
      if (b.exploded) continue;
      miniCtx.fillStyle = '#f43f5e';
      miniCtx.fillRect(b.x * cellW - 1.6, b.y * cellH - 1.6, 3.2, 3.2);
    }
    for (const pn of (L.pinatas || [])) {
      if (pn.smashed) continue;
      miniCtx.fillStyle = '#fde047';
      miniCtx.fillRect(pn.x * cellW - 1.6, pn.y * cellH - 1.6, 3.2, 3.2);
    }

    // Enemies & Critters on current layer
    for (const e of enemies) {
      if (e.cheered || e.layer !== layerIndex) continue;
      miniCtx.fillStyle = e.isBoss ? '#a855f7' : (e.isCritter ? '#fb923c' : '#ef4444');
      miniCtx.beginPath();
      miniCtx.arc(e.x * cellW, e.y * cellH, e.isBoss ? 4.4 : 2.6, 0, Math.PI * 2);
      miniCtx.fill();
    }

    // Player FOV cone + green arrow!
    const px = player.x * cellW;
    const py = player.y * cellH;
    miniCtx.save();
    miniCtx.translate(px, py);
    miniCtx.rotate(player.angle);
    miniCtx.fillStyle = 'rgba(34, 197, 94, 0.28)';
    miniCtx.beginPath();
    miniCtx.moveTo(0, 0);
    miniCtx.arc(0, 0, 15, -FOV / 2, FOV / 2);
    miniCtx.closePath();
    miniCtx.fill();

    miniCtx.fillStyle = '#22c55e';
    miniCtx.strokeStyle = '#1e1b4b';
    miniCtx.lineWidth = 1.2;
    miniCtx.beginPath();
    miniCtx.moveTo(5.5, 0);
    miniCtx.lineTo(-3.5, -3.5);
    miniCtx.lineTo(-3.5, 3.5);
    miniCtx.closePath();
    miniCtx.fill();
    miniCtx.stroke();
    miniCtx.restore();
  }

  // ===== INPUT & UI EVENTS =====
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;

    if (e.code === 'KeyP' && (mode === 'playing' || mode === 'paused')) {
      togglePause();
      return;
    }

    if (mode !== 'playing') return;

    if (e.code === 'Space') e.preventDefault();
    if (e.code === 'Tab') {
      e.preventDefault();
      minimapFrame.classList.toggle('hidden');
    }
    if (e.code === 'KeyF') tryInteract();
    if (e.code === 'KeyX') doBoingKick();
    if (e.code === 'KeyC') doCartoonHop();
    if (e.code === 'KeyM') {
      const muted = audio.toggleMute();
      document.getElementById('btn-sound').textContent = muted ? '🔇' : '🔊';
    }
    if (e.code === 'KeyH') {
      const hint = !puzzleSolved
        ? stage.mascotIntro
        : !portal.unlocked
          ? 'Follow your Compass! Press X or Right-Click to Boing-Kick Grumps into Fizzy Soda Barrels, or climb cyan 🔼 Stairs!'
          : 'All Grumps giggling! Follow your Compass to the swirling Rainbow Exit Portal!';
      showMascot(hint, 6);
    }
    if (e.code >= 'Digit1' && e.code <= 'Digit6') {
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

  window.addEventListener('mouseup', () => {
    mouseDown = false;
    draggingLook = false;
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
    const unlockedList = WEAPONS.map((w, i) => ({ w, i })).filter((x) => unlockedWeapons.has(x.w.id));
    if (unlockedList.length <= 1) return;
    const curPos = unlockedList.findIndex((x) => x.i === currentWeaponIdx);
    const nextPos = (curPos + (e.deltaY > 0 ? 1 : -1) + unlockedList.length) % unlockedList.length;
    selectWeapon(unlockedList[nextPos].i);
  });

  function togglePause() {
    if (mode === 'playing') {
      mode = 'paused';
      clearInputs();
      if (document.pointerLockElement) document.exitPointerLock();
      pauseScreen.classList.remove('hidden');
    } else if (mode === 'paused') {
      mode = 'playing';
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
    const muted = audio.toggleMute();
    e.currentTarget.textContent = muted ? '🔇' : '🔊';
  });

  document.getElementById('btn-map').addEventListener('click', () => {
    minimapFrame.classList.toggle('hidden');
  });

  document.getElementById('btn-hint').addEventListener('click', () => {
    if (mode !== 'playing') return;
    const hint = !puzzleSolved
      ? stage.mascotIntro
      : !portal.unlocked
        ? 'Follow your Compass! Press X or Right-Click to Boing-Kick Grumps into Fizzy Soda Barrels, or climb cyan 🔼 Stairs!'
        : 'All Grumps giggling! Follow your Compass to the swirling Rainbow Exit Portal!';
    showMascot(hint, 6);
  });

  document.getElementById('btn-pause').addEventListener('click', () => togglePause());

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
    lastTs = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  loadStage(0, true, false);
  mode = 'title';
  audio.stopMusic();
  requestAnimationFrame(loop);
})();

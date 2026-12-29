// TOON BOOM! 3D v3 — Open-World Cartoon 3D Raycasting Engine + Minecraft-Style Blocky Critters!
(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const miniCanvas = document.getElementById('minimap-canvas');
  const miniCtx = miniCanvas.getContext('2d');

  // Dynamic full-bleed viewport matching window aspect ratio + wide airy 86-deg FOV!
  let W = 1066;
  const H = 600;
  const FOV = (86 * Math.PI) / 180;
  const WALL_SCALE = H * 0.72;
  const NUM_RAYS = 360;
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
  const objectiveTitle = document.getElementById('objective-title');
  const objectiveText = document.getElementById('objective-text');
  const puzzleDots = document.getElementById('puzzle-dots');
  const compassRow = document.getElementById('compass-row');
  const mascotBubble = document.getElementById('mascot-bubble');
  const mascotText = document.getElementById('mascot-text');
  const bossBarWrap = document.getElementById('boss-bar-wrap');
  const bossNameEl = document.getElementById('boss-name');
  const bossBarFill = document.getElementById('boss-bar-fill');
  const heartsRow = document.getElementById('hearts-row');
  const scoreVal = document.getElementById('score-val');
  const cheeredVal = document.getElementById('cheered-val');
  const crittersVal = document.getElementById('critters-val');
  const weaponsBar = document.getElementById('weapons-bar');
  const crosshair = document.getElementById('crosshair');
  const interactPrompt = document.getElementById('interact-prompt');
  const comboBanner = document.getElementById('combo-banner');
  const unlockToast = document.getElementById('unlock-toast');

  // Game State
  let mode = 'title';
  let selectedStartStage = 0;
  let stageIndex = 0;
  let stage = null;
  let map = [];

  let player = {
    x: 2.2,
    y: 7.4,
    angle: 0,
    hp: 5,
    maxHp: 5,
    walkBob: 0,
    invuln: 0,
    bonkShake: 0,
  };

  let unlockedWeapons = new Set(['pie', 'chicken', 'bubble']);
  let currentWeaponIdx = 0;
  let weaponCooldown = 0;
  let weaponRecoil = 0;
  let muzzleFlash = 0;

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
  let scenicProps = [];
  let giftBox = null;
  let portal = null;
  let cupcakes = [];
  let bananaPeels = [];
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

  function clearInputs() {
    Object.keys(keys).forEach((k) => { keys[k] = false; });
    mouseDown = false;
    draggingLook = false;
  }

  window.addEventListener('blur', clearInputs);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInputs();
  });

  function showMascot(msg, duration = 6.5) {
    mascotText.textContent = msg;
    mascotBubble.classList.remove('hidden');
    mascotTimer = duration;
  }

  function showToast(msg, duration = 3.2) {
    unlockToast.textContent = msg;
    unlockToast.classList.remove('hidden');
    toastTimer = duration;
  }

  function isWall(mx, my) {
    const gx = Math.floor(mx);
    const gy = Math.floor(my);
    if (gy < 0 || gy >= map.length || gx < 0 || gx >= map[0].length) return 1;
    return map[gy][gx];
  }

  function hasLineOfSight(x1, y1, x2, y2) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(dist * 5));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (isWall(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) return false;
    }
    return true;
  }

  function cloneMap(m) {
    return m.map((row) => row.slice());
  }

  function buildWeaponsBar() {
    weaponsBar.innerHTML = '';
    WEAPONS.forEach((wp, idx) => {
      const unlocked = unlockedWeapons.has(wp.id);
      const btn = document.createElement('button');
      btn.className = 'weapon-slot' + (idx === currentWeaponIdx ? ' active' : '') + (unlocked ? '' : ' locked');
      btn.title = unlocked ? `${wp.name}: ${wp.tip}` : 'Solve a stage puzzle to unlock!';
      btn.innerHTML = `
        <span class="ws-key">${wp.key}</span>
        <div class="ws-emoji">${unlocked ? wp.emoji : '🔒'}</div>
        <div class="ws-name">${unlocked ? wp.name : 'Locked'}</div>
      `;
      btn.addEventListener('click', () => {
        if (unlocked && mode === 'playing') {
          selectWeapon(idx);
        }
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
    // Unlock portal once all non-critter Grumps (and any active boss/summons) are cheered!
    const remainingRequired = enemies.filter((e) => !e.isCritter && !e.cheered);
    if (remainingRequired.length === 0 && !portal.unlocked) {
      portal.unlocked = true;
      audio.playGateOpen();
      if (triggerEnemy && triggerEnemy.isBoss) {
        showMascot('WOOHOO! King Grump-a-Lot is dancing in shades! Follow the Compass to the Rainbow Portal!', 9);
      } else {
        showMascot('YAY! All Grumps are giggling! Tame more blocky critters or follow the Compass to the Rainbow Portal!', 8);
      }
      showToast('🌈 RAINBOW EXIT PORTAL OPEN!', 3.2);
    }
  }

  function updateCompass() {
    if (!stage || !compassRow) return;
    let target = null;
    let label = '';

    if (!puzzleSolved) {
      if (stage.puzzleType === 'sequence') {
        target = switches.find((s) => !s.activated && s.order === puzzleNextOrder);
      } else {
        target = switches.find((s) => !s.activated);
      }
      label = target ? `Switch ${target.displayIcon}` : 'Puzzle';
    } else if (portal && portal.unlocked) {
      target = portal;
      label = '🌈 Exit Portal';
    } else {
      // Nearest uncheered Grump!
      const grumps = enemies.filter((e) => !e.isCritter && !e.cheered);
      let bestDist = Infinity;
      for (const g of grumps) {
        const d = Math.hypot(g.x - player.x, g.y - player.y);
        if (d < bestDist) {
          bestDist = d;
          target = g;
        }
      }
      label = target ? (target.isBoss ? '👑 King Grump' : '😄 Grump') : '🌈 Portal';
    }

    if (!target) {
      compassRow.textContent = '🧭 Explore the Open World!';
      return;
    }

    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const dist = Math.round(Math.hypot(dx, dy));
    let diff = Math.atan2(dy, dx) - player.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;

    let arrow = '⬆️ Ahead';
    if (diff > 2.2 || diff < -2.2) arrow = '⬇️ Behind';
    else if (diff < -0.75) arrow = '⬅️ Left';
    else if (diff < -0.26) arrow = '↖️ Left-Ahead';
    else if (diff > 0.75) arrow = '➡️ Right';
    else if (diff > 0.26) arrow = '↗️ Right-Ahead';

    compassRow.textContent = `🧭 ${label}: ${arrow} (${dist}m)`;
  }

  function updateHud() {
    stageBadge.textContent = stage.name;
    heartsRow.textContent = '❤️'.repeat(Math.max(0, player.hp)) + '🤍'.repeat(Math.max(0, player.maxHp - player.hp));
    scoreVal.textContent = String(score);

    const primaryGrumps = getMainGrumps();
    const cheeredCount = primaryGrumps.filter((e) => e.cheered).length;
    cheeredVal.textContent = `${cheeredCount}/${primaryGrumps.length}`;

    const allCritters = getCritters();
    const tamedCritters = allCritters.filter((c) => c.cheered).length;
    crittersVal.textContent = `${tamedCritters}/${allCritters.length}`;

    if (!puzzleSolved) {
      objectiveTitle.textContent = '🧩 EASY PUZZLE FIRST!';
      objectiveText.textContent = stage.puzzlePrompt;
      puzzleDots.innerHTML = switches.map((sw) => {
        let cls = 'p-dot';
        let label = '';
        if (stage.puzzleType === 'sequence') {
          if (sw.activated) cls += ' done';
          else if (sw.order === puzzleNextOrder) cls += ' next';
          label = `${sw.displayIcon} ${sw.activated ? '✅' : ''}`;
        } else if (stage.puzzleType === 'any') {
          if (sw.activated) cls += ' done';
          else cls += ' next';
          label = `${sw.displayIcon} ${sw.activated ? '✅' : ''}`;
        } else {
          if (sw.activated) cls += ' done';
          else cls += ' next';
          label = `${sw.displayIcon}→${sw.targetIcon} ${sw.activated ? '✅' : ''}`;
        }
        return `<span class="${cls}">${label}</span>`;
      }).join('');
    } else if (!portal.unlocked) {
      const rem = enemies.filter((e) => !e.isCritter && !e.cheered).length;
      objectiveTitle.textContent = '🌍 EXPLORE & CHEER THE GRUMPS!';
      objectiveText.textContent = `Cheer ${rem} more ${rem === 1 ? 'Grump' : 'Grumps'} • Watch for wild blocky critters!`;
      puzzleDots.innerHTML = '';
    } else {
      objectiveTitle.textContent = '🌈 RAINBOW PORTAL UNLOCKED!';
      objectiveText.textContent = 'Follow your Compass to the swirling Exit Portal!';
      puzzleDots.innerHTML = '';
    }

    const boss = enemies.find((e) => e.isBoss && !e.cheered);
    if (boss && puzzleSolved) {
      bossBarWrap.classList.remove('hidden');
      const phaseTag = boss.bossPhase === 3
        ? 'PHASE 3: TICKLE OVERLOAD!'
        : boss.bossPhase === 2
          ? 'PHASE 2: BROCCOLI TANTRUM!'
          : 'PHASE 1: GRUMPY KING';
      bossNameEl.textContent = `🥦 KING GRUMP-A-LOT (${phaseTag}) 👑`;
      bossBarFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    } else {
      bossBarWrap.classList.add('hidden');
    }
  }

  function critterQuips(kind) {
    if (kind === 'pig') return ['OINK!', 'SNOORT!', 'TICKLES!'];
    if (kind === 'bee') return ['BZZZT!', 'MY HONEY!', 'BUZZ-HEHE!'];
    if (kind === 'wolf') return ['WOOF!', 'ARF-HEHE!', 'GOOD BOY!'];
    if (kind === 'spider') return ['BOING!', 'SKITTER!', 'SO SILLY!'];
    if (kind === 'llama') return ['PTOOEY!', 'LLAMA DRAMA!', 'HEHE!'];
    if (kind === 'creeper') return ['AH-CHOO!', 'BLESS ME!', 'SNIFFLE!'];
    return ['HEHE!', 'YAY!'];
  }

  function loadStage(idx, resetWeapons = false, isRetry = false) {
    stageIndex = idx;
    stage = STAGES[stageIndex];
    map = cloneMap(stage.map);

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
    player.invuln = 0;
    player.bonkShake = 0;

    puzzleSolved = false;
    gateGraceTimer = 0;
    puzzleNextOrder = 0;
    toyFaceParts = { eyes: false, nose: false, smile: false };
    window.CartoonArt.paintToyFaceGate(textures[12], toyFaceParts);

    switches = stage.puzzleSwitches.map((s) => ({
      ...s,
      kind: 'switch',
      activated: false,
      highlight: stage.puzzleType === 'sequence' ? s.order === 0 : true,
      isNext: stage.puzzleType === 'sequence' ? s.order === 0 : false,
    }));

    scenicProps = (stage.scenicProps || []).map((p) => ({ ...p }));
    giftBox = stage.giftBox ? { ...stage.giftBox, kind: 'gift', collected: false } : null;
    portal = { ...stage.portal, kind: 'portal', unlocked: false };
    cupcakes = stage.cupcakes.map((c) => ({ ...c, kind: 'cupcake', collected: false }));
    bananaPeels = [];

    enemies = stage.enemies.map((e, i) => ({
      ...e,
      maxHp: e.hp,
      cheered: false,
      cheerFloat: 0,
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
    showMascot(stage.mascotIntro, 8);
    audio.startMusic(stageIndex, false);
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
        size: 7 + Math.random() * 10,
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
          showMascot(`Nice! Now hit ${nextSw.displayIcon}!`, 4.5);
        } else {
          solveStagePuzzle();
        }
      } else {
        audio.playPuzzleOops();
        const needed = switches.find((s) => s.order === puzzleNextOrder);
        spawnFloatText(sw.x, sw.y, 'BOING! TRY ' + (needed ? needed.displayIcon : ''), '#fb923c');
        showMascot(`Oopsie! Follow the green "HIT NEXT!" arrow to ${needed ? needed.displayIcon : ''}!`, 4.5);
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
        showMascot(`Hehe! Look at the Toy Gate! Add ${switches.length - doneCount} more face ${switches.length - doneCount === 1 ? 'part' : 'parts'}!`, 4.5);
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
          showMascot(`Yay! ${sw.targetIcon} locked in! Flip the other switches to match their yellow badges!`, 4.5);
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
    for (let gy = 0; gy < map.length; gy++) {
      for (let gx = 0; gx < map[gy].length; gx++) {
        if (map[gy][gx] === gTile) {
          map[gy][gx] = 0;
          spawnParticles(gx + 0.5, gy + 0.5, ['#f43f5e', '#facc15', '#4ade80', '#38bdf8', '#c084fc'], 30);
        }
      }
    }
    score += 200;
    showToast(stage.id === 1 ? '😂 HAHAHA! GIGGLE GATE OPENED!' : '🎉 PUZZLE SOLVED! OPEN WORLD UNLOCKED!', 3.2);
    showMascot(stage.mascotAfterPuzzle, 7.5);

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
      pig: 'SNOOOORT! 🐷',
      bee: 'BZZZT! MY HONEY! 🐝',
      wolf: 'WOOF! GRRR! 🐺',
      spider: 'BOING-SKITTER! 🕷️',
      llama: 'PTOOEY! 🦙',
      creeper: 'SNIFFLE... 🤧',
    };
    spawnFloatText(c.x, c.y, shouts[c.kind] || 'HEY!', '#fb923c');

    // Minecraft-style Wolf Pack aggro! Alert nearby Cube-Wolves!
    if (alertPack && c.kind === 'wolf') {
      for (const mate of enemies) {
        if (mate !== c && mate.kind === 'wolf' && !mate.cheered && !mate.critterAggro) {
          if (Math.hypot(mate.x - c.x, mate.y - c.y) < 7.0) {
            alertCritter(mate, false);
          }
        }
      }
    }
  }

  function findAimTarget() {
    let bestTarget = null;
    let bestDelta = 0.14;
    const targets = [
      ...enemies.filter((e) => !e.cheered),
      ...(!puzzleSolved ? switches.filter((s) => !s.activated) : []),
    ];
    for (const t of targets) {
      const dx = t.x - player.x;
      const dy = t.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 14.0 && hasLineOfSight(player.x, player.y, t.x, t.y)) {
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
    weaponCooldown = wp.cooldown;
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
        damage: wp.damage,
        splash: wp.splash || 0,
        knockback: wp.knockback || 0.28,
        word: wp.word,
        bouncesLeft: wp.bounces || 0,
        bouncesDone: 0,
        life: 2.8,
      });
    }
  }

  function tryInteract() {
    if (mode !== 'playing' || puzzleSolved) return;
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

    // Aggro blocky critters if splashed/hit!
    if (enemy.isCritter && !enemy.critterAggro) {
      alertCritter(enemy, true);
    }

    let bonusDmg = 0;
    let triggeredMegaPop = false;
    if (enemy.bubbleTimer > 0 && proj.kind !== 'bubble') {
      enemy.bubbleTimer = 0;
      bonusDmg = 38;
      score += 150;
      triggeredMegaPop = true;
      audio.playMegaPop();
      spawnParticles(enemy.x, enemy.y, ['#7dd3fc', '#f472b6', '#fde047', '#4ade80', '#ffffff'], 28);
      spawnFloatText(enemy.x, enemy.y, '💥 MEGA-POP! +150', '#38bdf8');
    } else {
      audio.playSplat(proj.kind);
    }

    const shrinkBonus = enemy.shrinkTimer > 0 ? 1.35 : 1.0;
    enemy.hp -= Math.round((proj.damage + bonusDmg) * shrinkBonus);
    enemy.hitFlash = 0.2;
    enemy.awake = true;
    // Interrupt creeper sneeze windup when blasted!
    if (enemy.sneezeWindup > 0) enemy.sneezeWindup = Math.min(1.2, enemy.sneezeWindup + 0.35);

    const effectScale = enemy.isBoss ? (enemy.stunResist > 0 ? 0.0 : 0.35) : 1.0;

    if (proj.kind === 'pie') {
      if (effectScale > 0) {
        enemy.frostedTimer = Math.max(enemy.frostedTimer, 2.7 * effectScale);
        if (enemy.isBoss) enemy.stunResist = 3.0;
      }
      if (proj.splash > 0) {
        for (const other of enemies) {
          if (other !== enemy && !other.cheered && Math.hypot(other.x - enemy.x, other.y - enemy.y) < proj.splash) {
            if (other.isCritter && !other.critterAggro) alertCritter(other, true);
            other.hp -= 14;
            other.frostedTimer = Math.max(other.frostedTimer, other.isBoss ? 0 : 1.8);
            other.hitFlash = 0.16;
            spawnFloatText(other.x, other.y, 'CREAM SPLASH!', '#fffbeb');
            if (other.hp <= 0) {
              hitEnemy(other, { damage: 0, kind: 'pie', vx: 0, vy: 0, splash: 0, knockback: 0, word: 'SPLASH-GIGGLE!' });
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
      if (bananaPeels.length < 12 && Math.random() < 0.65) {
        const px = enemy.x + (Math.random() - 0.5) * 0.7;
        const py = enemy.y + (Math.random() - 0.5) * 0.7;
        if (!isWall(px, py)) {
          bananaPeels.push({ kind: 'peel', x: px, y: py, life: 14 });
        }
      }
    } else if (proj.kind === 'squeak') {
      enemy.shrinkTimer = Math.max(enemy.shrinkTimer, 4.2 * (enemy.isBoss ? 0.45 : 1.0));
    }

    const spd = Math.hypot(proj.vx, proj.vy) || 1;
    const kbAmt = (proj.knockback || 0.28) * (enemy.isBoss ? 0.35 : 1.0);
    const kbX = enemy.x + (proj.vx / spd) * kbAmt;
    const kbY = enemy.y + (proj.vy / spd) * kbAmt;
    if (!isWall(kbX + Math.sign(proj.vx) * 0.35, enemy.y)) enemy.x = kbX;
    if (!isWall(enemy.x, kbY + Math.sign(proj.vy) * 0.35)) enemy.y = kbY;

    // Boss 3-Phase Transitions!
    if (enemy.isBoss && enemy.hp > 0) {
      const ratio = enemy.hp / enemy.maxHp;
      if (enemy.bossPhase === 1 && ratio <= 0.66) {
        enemy.bossPhase = 2;
        enemy.stunResist = 2.5;
        audio.playBossPhase();
        showToast('🥦 PHASE 2: BROCCOLI TANTRUM! 👑', 3.0);
        showMascot('Whoa! King Grump-a-Lot summoned 2 little Grumpy Sprouts & fresh Cupcakes!', 6);
        const spawns = stage.bossSproutSpawns || [{ x: 13.5, y: 5.5 }, { x: 13.5, y: 11.5 }];
        spawns.forEach((sp, si) => {
          enemies.push({
            kind: 'sprout', name: si === 0 ? 'Grumpy Sprout' : 'Mini Sprout',
            x: sp.x, y: sp.y, hp: 50, maxHp: 50, color: '#86efac', speed: 1.35, shoots: false,
            cheered: false, cheerFloat: 0, awake: true, isSummon: true, bobOffset: si * 2 + 1,
            hitFlash: 0, frostedTimer: 0, bubbleTimer: 0, dizzyTimer: 0, discoTimer: 0, shrinkTimer: 0,
            slipTimer: 0, stunResist: 0, wanderDir: si === 0 ? 1 : -1, shootTimer: 2,
            quips: ['SQUEAK!', 'HEHE!', 'TICKLES!'],
          });
        });
        cupcakes.forEach((c) => { c.collected = false; });
      } else if (enemy.bossPhase === 2 && ratio <= 0.33) {
        enemy.bossPhase = 3;
        enemy.speed = 1.45;
        enemy.stunResist = 2.5;
        audio.playBossPhase();
        showToast('🩲 PHASE 3: TICKLE OVERLOAD! 👑', 3.0);
        showMascot('HAHAHA! His polka-dot boxers popped out! Just a few more silly blasts!', 6);
      }
    }

    crosshair.classList.add('hit-pop');
    setTimeout(() => crosshair.classList.remove('hit-pop'), 90);

    spawnParticles(enemy.x, enemy.y, ['#fde047', '#f472b6', '#38bdf8', '#ffffff'], 12);
    if (!triggeredMegaPop) {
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

      if (enemy.isCritter) {
        audio.playCritterTamed();
        // Drop a bonus healing cupcake when you tame a blocky critter!
        if (!isWall(enemy.x, enemy.y)) {
          cupcakes.push({ kind: 'cupcake', x: enemy.x, y: enemy.y, collected: false });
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
    time += dt;
    if (mode !== 'playing') return;

    if (weaponCooldown > 0) weaponCooldown = Math.max(0, weaponCooldown - dt);
    if (weaponRecoil > 0) weaponRecoil = Math.max(0, weaponRecoil - dt * 4.5);
    if (muzzleFlash > 0) muzzleFlash = Math.max(0, muzzleFlash - dt * 9.0);
    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.bonkShake > 0) player.bonkShake = Math.max(0, player.bonkShake - dt * 3.5);
    if (gateGraceTimer > 0) gateGraceTimer = Math.max(0, gateGraceTimer - dt);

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

    // Open-World Movement + Shift Zoomies Sprint!
    const sprinting = Boolean(keys['ShiftLeft'] || keys['ShiftRight']);
    const moveSpeed = sprinting ? 6.8 : 4.8;
    let dx = 0;
    let dy = 0;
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
    }
    if (keys['KeyD']) {
      dx += Math.cos(player.angle + Math.PI / 2);
      dy += Math.sin(player.angle + Math.PI / 2);
    }

    const len = Math.hypot(dx, dy);
    if (len > 0) {
      dx = (dx / len) * moveSpeed * dt;
      dy = (dy / len) * moveSpeed * dt;
      const pad = 0.28;
      if (!isWall(player.x + dx + Math.sign(dx) * pad, player.y)) player.x += dx;
      if (!isWall(player.x, player.y + dy + Math.sign(dy) * pad)) player.y += dy;
      player.walkBob += dt * (sprinting ? 15 : 11);
    }

    if (mouseDown || keys['Space']) {
      fireWeapon();
    }

    const aimed = findAimTarget();
    crosshair.classList.toggle('on-target', Boolean(aimed));

    const nearSwitch = switches.find((sw) => !sw.activated && Math.hypot(sw.x - player.x, sw.y - player.y) < 2.1);
    interactPrompt.classList.toggle('hidden', !(nearSwitch && !puzzleSolved));

    // Collect Weapon Gift Box
    if (giftBox && !giftBox.collected && Math.hypot(giftBox.x - player.x, giftBox.y - player.y) < 1.05) {
      giftBox.collected = true;
      const alreadyHad = unlockedWeapons.has(giftBox.weaponId);
      unlockedWeapons.add(giftBox.weaponId);
      const idx = WEAPONS.findIndex((w) => w.id === giftBox.weaponId);
      audio.playGateOpen();
      spawnParticles(giftBox.x, giftBox.y, ['#fde047', '#f472b6', '#4ade80', '#38bdf8'], 32);

      if (alreadyHad) {
        score += 250;
        player.hp = player.maxHp;
        showToast('🎂 MEGA PARTY BONUS! +250 & FULL HEARTS!', 3.2);
        showMascot('You already had that silly weapon, so enjoy a Mega Cupcake Bonus!', 5.5);
        updateHud();
      } else if (idx >= 0) {
        currentWeaponIdx = idx;
        const wp = WEAPONS[idx];
        showToast(`🎁 UNLOCKED ${wp.emoji} ${wp.name.toUpperCase()}!`, 3.5);
        showMascot(`WHOA! You got the ${wp.name}! ${wp.tip}`, 6.5);
        buildWeaponsBar();
      }
    }

    // Collect Cupcakes
    for (const c of cupcakes) {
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

    // Slippery Banana Peels
    for (let i = bananaPeels.length - 1; i >= 0; i--) {
      const peel = bananaPeels[i];
      peel.life -= dt;
      if (peel.life <= 0) {
        bananaPeels.splice(i, 1);
        continue;
      }
      for (const e of enemies) {
        if (!e.cheered && e.slipTimer <= 0 && Math.hypot(e.x - peel.x, e.y - peel.y) < 0.65) {
          if (e.isCritter && !e.critterAggro) alertCritter(e, true);
          e.slipTimer = 1.6;
          e.hp -= 18;
          audio.playBananaSlip();
          spawnFloatText(e.x, e.y, 'WHOA-SLIP! 🍌', '#fde047');
          spawnParticles(e.x, e.y, ['#fde047', '#ffffff'], 14);
          bananaPeels.splice(i, 1);
          if (e.hp <= 0) {
            hitEnemy(e, { damage: 0, kind: 'disco', vx: 0, vy: 0, splash: 0, knockback: 0, word: 'SLIP-GIGGLE!' });
          } else if (e.isBoss) {
            updateHud();
          }
          break;
        }
      }
    }

    // Enter Unlocked Rainbow Portal!
    if (portal && portal.unlocked && Math.hypot(portal.x - player.x, portal.y - player.y) < 1.05) {
      completeStage();
      return;
    }

    // Update Projectiles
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
        if (!puzzleSolved) {
          for (const sw of switches) {
            if (!sw.activated && Math.hypot(sw.x - p.x, sw.y - p.y) < 0.62) {
              triggerSwitch(sw);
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
          if (e.cheered) continue;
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
          projectiles.splice(i, 1);
          bonkPlayer();
        }
      }
    }

    // Update Grumps & Minecraft-Style Blocky Animal Critters!
    for (const e of enemies) {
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

      const dxE = player.x - e.x;
      const dyE = player.y - e.y;
      const dist = Math.hypot(dxE, dyE);
      const sightRange = e.isCritter ? (e.aggroRange || 6.5) : 11.5;
      const canSee = dist < sightRange && hasLineOfSight(e.x, e.y, player.x, player.y);

      if (e.isCritter) {
        if (canSee && !e.critterAggro) {
          alertCritter(e, true);
        }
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
        // Peaceful Minecraft-style meadow wandering until player approaches!
        e.wanderTimer -= dt;
        if (e.wanderTimer <= 0) {
          e.wanderAngle += (Math.random() - 0.5) * 2.4;
          e.wanderTimer = 1.6 + Math.random() * 2.2;
        }
        vx = Math.cos(e.wanderAngle) * (e.speed * 0.42);
        vy = Math.sin(e.wanderAngle) * (e.speed * 0.42);
        if (isWall(e.x + vx * 0.5, e.y + vy * 0.5)) {
          e.wanderAngle += Math.PI * 0.75;
        }
      } else if (e.kind === 'creeper') {
        // Sneeze-Creeper AI: gets close, stops & puffs up "AH... AH...", then "ACHOO!" confetti puff!
        if (e.sneezeWindup > 0) {
          e.sneezeWindup -= dt;
          if (e.sneezeWindup <= 0) {
            audio.playCritterSneeze();
            spawnParticles(e.x, e.y, ['#4ade80', '#fde047', '#f472b6', '#ffffff'], 36);
            spawnFloatText(e.x, e.y, 'ACHOO!! 🌸💥', '#4ade80');
            if (dist < 2.9 && hasLineOfSight(e.x, e.y, player.x, player.y)) {
              bonkPlayer();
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
        // Spitty Space-Llama keeps playful mid-range & spits cartoon bubbles!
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
        // Buzzy Block-Bee weaves side-to-side while swooping!
        const angToPlayer = Math.atan2(dyE, dxE) + Math.sin(time * 5 + e.bobOffset) * 0.55;
        vx = Math.cos(angToPlayer) * e.speed;
        vy = Math.sin(angToPlayer) * e.speed;
      } else if (e.kind === 'spider' || e.kind === 'wolf') {
        // Spider & Wolf do periodic springy Minecraft leap-pounces!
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

      // Soft separation so packs & grumps never stack!
      for (const other of enemies) {
        if (other === e || other.cheered) continue;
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
      if (!isWall(e.x + mx + Math.sign(mx) * rad, e.y)) e.x += mx;
      if (!isWall(e.x, e.y + my + Math.sign(my) * rad)) e.y += my;

      // Contact bonk (peaceful critters don't bonk until aggroed, creeper uses sneeze blast!)
      const canContactBonk = !disabled && (!e.isCritter || e.critterAggro) && e.kind !== 'creeper';
      if (canContactBonk && dist < (e.isBoss ? 1.05 : 0.74)) {
        bonkPlayer();
      }

      // Ranged shooting (Grump bots, Boss, & Spitty Space-Llamas!)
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

    // Update particles & floating texts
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
    player.hp--;
    player.invuln = 1.8;
    player.bonkShake = 1.0;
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

    if (stageIndex < STAGES.length - 1) {
      mode = 'stageclear';
      document.getElementById('clear-emoji').textContent = stage.clearEmoji;
      document.getElementById('clear-title').textContent = stage.clearTitle;
      document.getElementById('clear-desc').textContent = stage.clearDesc;
      document.getElementById('clear-stats').innerHTML = `
        <span>⭐ Score: ${score}</span>
        <span>🐾 Critters Tamed: ${crittersTamed}/${crittersTotal}</span>
        <span>❤️ Hearts: ${player.hp}/${player.maxHp}</span>
      `;
      stageClearScreen.classList.remove('hidden');
    } else {
      mode = 'victory';
      document.getElementById('victory-stats').innerHTML = `
        <span>⭐ Final Score: ${score}</span>
        <span>🐾 Moon Critters Tamed: ${crittersTamed}/${crittersTotal}</span>
        <span>🌍 Open Worlds Saved: 3/3</span>
      `;
      victoryScreen.classList.remove('hidden');
    }
  }

  // ===== LIVELY OPEN-WORLD CARTOON 3D RENDERER (Wide 86-deg FOV + Animated Parallax Skies!) =====
  function drawSkyAndPerspectiveFloor() {
    const horizonY = H * 0.5;
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, stage.skyTop);
    skyGrad.addColorStop(1, stage.skyBottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, horizonY);

    // Smooth panoramic wrap shift based on look angle
    const wrapW = W * 1.8;
    const shift = (((player.angle / (Math.PI * 2)) * wrapW) % wrapW + wrapW) % wrapW;
    const wrapX = (base) => ((base - shift) % wrapW + wrapW) % wrapW - wrapW * 0.15;

    if (stageIndex === 0) {
      // === STAGE 1: CANDY MEADOWS — Rainbow, Rotating Sunbeams, Rolling Pastel Hills, Smiling Clouds & Butterflies! ===
      // Giant Shimmering Rainbow Arc!
      const rbX = wrapX(wrapW * 0.42);
      const rbCols = ['rgba(244,63,94,0.45)', 'rgba(251,146,60,0.45)', 'rgba(250,204,21,0.45)', 'rgba(74,222,128,0.45)', 'rgba(56,189,248,0.45)', 'rgba(192,132,252,0.45)'];
      rbCols.forEach((col, i) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(rbX, horizonY + 12, 210 - i * 10, Math.PI, 0);
        ctx.stroke();
      });

      // Smiling Sun with Rotating Golden Sunbeams!
      const sunX = wrapX(wrapW * 0.22);
      const sunY = 74;
      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(time * 0.45);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.beginPath(); ctx.moveTo(-6, -34); ctx.lineTo(0, -64); ctx.lineTo(6, -34); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(sunX, sunY, 31, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath(); ctx.arc(sunX - 9, sunY - 4, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(sunX + 9, sunY - 4, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(sunX, sunY + 2, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();

      // Distant Rolling Candy Hills & Cupcake Peaks along Horizon!
      ctx.fillStyle = '#f9a8d4';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 28) {
        const hy = horizonY - 34 - Math.sin((x + shift * 0.6) * 0.008) * 26 - Math.cos((x + shift * 0.6) * 0.017) * 14;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#86efac';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 24) {
        const hy = horizonY - 14 - Math.sin((x + shift * 0.9) * 0.012 + 1.2) * 16;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();

      // Drifting Smiling Fluffy Clouds!
      for (let i = 0; i < 8; i++) {
        const cx = wrapX(i * (wrapW / 8) + time * 14);
        const cy = 54 + (i % 3) * 42 + Math.sin(time * 2 + i) * 4;
        ctx.fillStyle = 'rgba(255,255,255,0.94)';
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx.arc(cx + 19, cy - 8, 24, 0, Math.PI * 2);
        ctx.arc(cx + 42, cy, 19, 0, Math.PI * 2);
        ctx.fill();
        // Tiny cheerful cloud face on every other cloud!
        if (i % 2 === 0) {
          ctx.fillStyle = '#64748b';
          ctx.beginPath(); ctx.arc(cx + 14, cy - 4, 2, 0, Math.PI * 2); ctx.arc(cx + 26, cy - 4, 2, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Animated Flapping Pastel Butterflies zipping through the sky!
      const bCols = ['#f472b6', '#facc15', '#38bdf8', '#c084fc'];
      for (let i = 0; i < 6; i++) {
        const bx = wrapX(i * 310 + time * (42 + i * 7));
        const by = 110 + (i % 3) * 45 + Math.sin(time * 4.5 + i * 2) * 18;
        const wing = 4 + Math.abs(Math.sin(time * 16 + i)) * 9;
        ctx.fillStyle = bCols[i % bCols.length];
        ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(bx - 6, by, 7, wing, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(bx + 6, by, 7, wing, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (stageIndex === 1) {
      // === STAGE 2: TOYBOX VALLEY — Live Spinning Ferris Wheel, Hot-Air Balloons, Paper Airplanes & Toy Castle Hills! ===
      // Distant Toy Hills
      ctx.fillStyle = '#93c5fd';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 28) {
        const hy = horizonY - 30 - Math.sin((x + shift * 0.55) * 0.009) * 24;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();

      // LIVE SPINNING CARTOON FERRIS WHEEL on the horizon!
      const fwX = wrapX(wrapW * 0.38);
      const fwY = horizonY - 82;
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

      // Distant Pastel Toy Castle Turrets!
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

      // Rising & Drifting Colorful Hot-Air Balloons!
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

      // Swooping White Paper Airplanes!
      for (let i = 0; i < 3; i++) {
        const ax = wrapX(i * 560 + time * 85);
        const ay = 90 + i * 38 + Math.sin(time * 3 + i) * 16;
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ax + 18, ay); ctx.lineTo(ax - 12, ay - 9); ctx.lineTo(ax - 6, ay + 6); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else {
      // === STAGE 3: CHEESE MOON CRATERS — Shooting Stars, Zipping Cartoon UFO, Ringed Planets & Distant Circus Tents! ===
      // Twinkling Cosmic Stars
      for (let i = 0; i < 42; i++) {
        const sx = wrapX(i * 87);
        const sy = 16 + ((i * 47) % (horizonY - 40));
        const tw = 1.5 + Math.abs(Math.sin(time * 3 + i)) * 2.5;
        ctx.fillStyle = i % 3 === 0 ? '#fde047' : i % 3 === 1 ? '#bae6fd' : '#f9a8d4';
        ctx.beginPath(); ctx.arc(sx, sy, tw, 0, Math.PI * 2); ctx.fill();
      }

      // Streaking Golden Shooting Star / Comet!
      const cometCycle = (time * 0.45) % 1;
      if (cometCycle < 0.45) {
        const t = cometCycle / 0.45;
        const cx = W * 0.1 + t * W * 0.85;
        const cy = 28 + t * 95;
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 55, cy - 12); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
      }

      // 2 Smiling Pastel Ringed Planets!
      const p1x = wrapX(wrapW * 0.28);
      ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p1x, 86, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(p1x, 86, 62, 13, -0.22, 0, Math.PI * 2); ctx.stroke();

      const p2x = wrapX(wrapW * 0.75);
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(p2x, 68, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Zipping Cartoon UFO Saucer with Twinkling Tractor Beam!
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

      // Distant Cheese-Moon Crater Ridge & Glowing Circus Big-Tops!
      ctx.fillStyle = '#6d28d9';
      ctx.beginPath(); ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W + 40; x += 28) {
        const hy = horizonY - 22 - Math.sin((x + shift * 0.6) * 0.011) * 18;
        ctx.lineTo(x, hy);
      }
      ctx.lineTo(W, horizonY); ctx.closePath(); ctx.fill();
    }

    // Exact Camera-Plane Perspective Floor locked 100% to WALL_SCALE & wide 86-deg FOV!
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

    ctx.fillStyle = stage.floorA;
    ctx.fillRect(0, horizonY, W, H - horizonY);

    const cols = 44;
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
          ctx.fillStyle = stage.floorB;
          ctx.fillRect(c * cellW, sy, cellW + 1, bandH + 1);
        }
        // Cute blooming daisies / playmat stars / cheese sparkles sprinkled across meadow tiles!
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

    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, horizonY - 1.5, W, 3);
  }

  function render() {
    if (!stage) return;

    ctx.save();
    if (player.bonkShake > 0) {
      const sh = player.bonkShake * 10;
      ctx.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
    }

    drawSkyAndPerspectiveFloor();

    const zBuffer = new Float32Array(NUM_RAYS);
    const dirX = Math.cos(player.angle);
    const dirY = Math.sin(player.angle);
    const tanHalf = Math.tan(FOV / 2);
    const planeX = -dirY * tanHalf;
    const planeY = dirX * tanHalf;

    // Distortion-free Camera-Plane DDA Raycasting (razor-straight walls even at wide 86-deg FOV!)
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
        if (mapY >= 0 && mapY < map.length && mapX >= 0 && mapX < map[0].length) {
          hit = map[mapY][mapX];
        } else {
          hit = 1;
        }
      }

      // Exact perpendicular distance from camera plane (zero fisheye!)
      const perpDist = Math.max(0.15, side === 0 ? sideDistX - deltaDistX : sideDistY - deltaDistY);
      zBuffer[i] = perpDist;

      const wallH = Math.min(H * 2.2, WALL_SCALE / perpDist);
      const drawStart = (H - wallH) / 2;

      let wallX = side === 0 ? player.y + perpDist * rayDirY : player.x + perpDist * rayDirX;
      wallX -= Math.floor(wallX);
      let texX = Math.floor(wallX * window.CartoonArt.TEX_SIZE);
      if ((side === 0 && rayDirX < 0) || (side === 1 && rayDirY > 0)) {
        texX = window.CartoonArt.TEX_SIZE - 1 - texX;
      }

      const tex = textures[hit] || textures[1];
      ctx.drawImage(tex, texX, 0, 1, window.CartoonArt.TEX_SIZE, i * STRIP_W, drawStart, STRIP_W + 0.6, wallH);

      if (side === 1) {
        ctx.fillStyle = 'rgba(30, 27, 75, 0.11)';
        ctx.fillRect(i * STRIP_W, drawStart, STRIP_W + 0.6, wallH);
      }
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(i * STRIP_W, drawStart, STRIP_W + 0.6, 2.5);
      ctx.fillRect(i * STRIP_W, drawStart + wallH - 2.5, STRIP_W + 0.6, 2.5);
    }

    // Gather all right-sized 3D billboards!
    const sprites = [];

    for (const sw of switches) {
      sprites.push({ type: 'prop', data: sw, x: sw.x, y: sw.y, scale: 0.85 });
    }
    for (const sc of scenicProps) {
      sprites.push({ type: 'prop', data: sc, x: sc.x, y: sc.y, scale: 1.22 });
    }
    if (giftBox && !giftBox.collected) {
      sprites.push({ type: 'prop', data: giftBox, x: giftBox.x, y: giftBox.y, scale: 0.8 });
    }
    if (portal) {
      sprites.push({ type: 'prop', data: portal, x: portal.x, y: portal.y, scale: 1.25 });
    }
    for (const c of cupcakes) {
      if (!c.collected) sprites.push({ type: 'prop', data: c, x: c.x, y: c.y, scale: 0.6 });
    }
    for (const peel of bananaPeels) {
      sprites.push({ type: 'prop', data: peel, x: peel.x, y: peel.y, scale: 0.58 });
    }
    for (const e of enemies) {
      if (!e.cheered || e.isBoss || e.cheerFloat < 3.6) {
        const sc = e.isBoss ? 1.42 : e.kind === 'sprout' ? 0.65 : e.kind === 'llama' ? 0.98 : e.kind === 'bee' ? 0.76 : 0.86;
        sprites.push({ type: e.isCritter ? 'critter' : 'enemy', data: e, x: e.x, y: e.y, scale: sc });
      }
    }
    for (const p of projectiles) {
      sprites.push({ type: 'proj', data: p, x: p.x, y: p.y, scale: 0.8 });
    }
    for (const pt of particles) {
      sprites.push({ type: 'particle', data: pt, x: pt.x, y: pt.y, scale: 0.38 });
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
      const screenY = H / 2 + (s.type === 'prop' && s.data.kind === 'cupcake' ? spriteSize * 0.24 : 0);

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
        window.CartoonArt.drawProjectile(ctx, screenX, H / 2, spriteSize, s.data, time);
      } else if (s.type === 'particle') {
        const pt = s.data;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = '#1e1b4b';
        ctx.lineWidth = 2;
        const pr = Math.max(3, (pt.size / perpDist) * 1.2);
        const py = H / 2 - (pt.z * WALL_SCALE * 0.25) / perpDist;
        ctx.beginPath();
        ctx.arc(screenX, py, pr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (s.type === 'text') {
        const ft = s.data;
        ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
        const fontSize = Math.min(30, Math.max(14, Math.floor(38 / perpDist)));
        ctx.font = `900 ${fontSize}px "Trebuchet MS", sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#1e1b4b';
        const ty = H / 2 - (52 + ft.zOffset) / Math.max(0.85, perpDist * 0.65);
        ctx.strokeText(ft.text, screenX, ty);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, screenX, ty);
      }

      ctx.restore();
    }

    // Floating Ambient World Sparkles / Soap Bubbles / Fireflies drifting gently in the foreground air!
    for (let i = 0; i < 12; i++) {
      const ax = ((i * 173 + time * (22 + (i % 3) * 11) - player.angle * 180) % W + W) % W;
      const ay = ((H - ((time * (18 + (i % 4) * 7) + i * 71) % H)) + H) % H;
      if (stageIndex === 0) {
        // Floating candy sparkles / petals
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.75)' : 'rgba(253,224,71,0.75)';
        ctx.beginPath(); ctx.arc(ax, ay, 3 + (i % 3), 0, Math.PI * 2); ctx.fill();
      } else if (stageIndex === 1) {
        // Floating iridescent valley soap bubbles!
        ctx.strokeStyle = 'rgba(255,255,255,0.72)'; ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(186,230,253,0.22)';
        ctx.beginPath(); ctx.arc(ax, ay, 6 + (i % 4) * 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        // Glowing cosmic stardust fireflies!
        const glow = 0.4 + Math.abs(Math.sin(time * 4 + i)) * 0.6;
        ctx.fillStyle = `rgba(253, 224, 71, ${glow})`;
        ctx.beginPath(); ctx.arc(ax, ay, 3.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    }

    if (mode === 'playing') {
      const wp = WEAPONS[currentWeaponIdx];
      window.CartoonArt.drawWeaponViewmodel(ctx, W, H, wp.id, weaponRecoil, player.walkBob, time, muzzleFlash);
    }

    if (player.bonkShake > 0) {
      ctx.fillStyle = `rgba(244, 63, 94, ${player.bonkShake * 0.28})`;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.restore();
    renderMinimap();
  }

  function renderMinimap() {
    if (!map.length) return;
    const rows = map.length;
    const cols = map[0].length;
    const cellW = miniCanvas.width / cols;
    const cellH = miniCanvas.height / rows;

    miniCtx.fillStyle = '#0f172a';
    miniCtx.fillRect(0, 0, miniCanvas.width, miniCanvas.height);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const tile = map[y][x];
        if (tile === 0) {
          miniCtx.fillStyle = '#fef9c3';
        } else if (tile === 7 || tile === 12) {
          miniCtx.fillStyle = '#f43f5e';
        } else {
          miniCtx.fillStyle = '#475569';
        }
        miniCtx.fillRect(x * cellW, y * cellH, cellW - 0.3, cellH - 0.3);
      }
    }

    // Scenic trees/mushrooms (tiny soft mint dots)
    miniCtx.fillStyle = '#86efac';
    for (const sc of scenicProps) {
      miniCtx.beginPath();
      miniCtx.arc(sc.x * cellW, sc.y * cellH, 2.2, 0, Math.PI * 2);
      miniCtx.fill();
    }

    // Puzzle switches
    for (const sw of switches) {
      miniCtx.fillStyle = sw.activated ? '#4ade80' : '#facc15';
      miniCtx.beginPath();
      miniCtx.arc(sw.x * cellW, sw.y * cellH, 3.6, 0, Math.PI * 2);
      miniCtx.fill();
    }

    // Rainbow Portal
    if (portal) {
      const pr = portal.unlocked ? 4.8 + Math.sin(time * 8) * 1.4 : 3.5;
      miniCtx.fillStyle = portal.unlocked ? '#38bdf8' : '#94a3b8';
      miniCtx.beginPath();
      miniCtx.arc(portal.x * cellW, portal.y * cellH, pr, 0, Math.PI * 2);
      miniCtx.fill();
    }

    // Grumps (Red / Purple Boss) vs Minecraft-style Blocky Critters (Orange!)
    for (const e of enemies) {
      if (e.cheered) continue;
      miniCtx.fillStyle = e.isBoss ? '#a855f7' : (e.isCritter ? '#fb923c' : '#ef4444');
      miniCtx.beginPath();
      miniCtx.arc(e.x * cellW, e.y * cellH, e.isBoss ? 5 : 3, 0, Math.PI * 2);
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
    miniCtx.arc(0, 0, 18, -FOV / 2, FOV / 2);
    miniCtx.closePath();
    miniCtx.fill();

    miniCtx.fillStyle = '#22c55e';
    miniCtx.strokeStyle = '#1e1b4b';
    miniCtx.lineWidth = 1.4;
    miniCtx.beginPath();
    miniCtx.moveTo(6, 0);
    miniCtx.lineTo(-4, -4);
    miniCtx.lineTo(-4, 4);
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
    if (e.code === 'KeyF') tryInteract();
    if (e.code === 'KeyM') {
      const muted = audio.toggleMute();
      document.getElementById('btn-sound').textContent = muted ? '🔇' : '🔊';
    }
    if (e.code === 'KeyH') {
      const hint = !puzzleSolved
        ? stage.mascotIntro
        : !portal.unlocked
          ? 'Follow your Compass or red dots on the Open World Map to cheer up the Grumps — hold Shift for Zoomies!'
          : 'All Grumps are giggling! Follow the Compass to the pulsing blue Rainbow Portal!';
      showMascot(hint, 6.5);
    }
    if (e.code >= 'Digit1' && e.code <= 'Digit6') {
      selectWeapon(Number(e.code.replace('Digit', '')) - 1);
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener('mousedown', (e) => {
    if (mode !== 'playing') return;
    audio.ensureContext();
    mouseDown = true;
    draggingLook = true;
    lastMouseX = e.clientX;
    fireWeapon();
    if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
      canvas.requestPointerLock();
    }
  });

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

  document.getElementById('btn-hint').addEventListener('click', () => {
    if (mode !== 'playing') return;
    const hint = !puzzleSolved
      ? stage.mascotIntro
      : !portal.unlocked
        ? 'Follow your Compass or red dots on the Open World Map to cheer up the Grumps — hold Shift for Zoomies!'
        : 'All Grumps are giggling! Follow the Compass to the pulsing blue Rainbow Portal!';
    showMascot(hint, 6.5);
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

// Procedural High-Octane Arcade Web Audio Synthesizer v7 — 8 Action Blasters, Heavy Explosions & Chiptune Rock!
class CartoonAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicTimer = null;
    this.musicStep = 0;
    this.currentStage = 0;
    this.bossMode = false;
    this.paused = false;
  }

  setPaused(flag) {
    this.paused = Boolean(flag);
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopMusic();
    } else {
      this.ensureContext();
      this.startMusic(this.currentStage, this.bossMode);
    }
    return this.muted;
  }

  playTone(freq, endFreq, duration, type = 'triangle', volume = 0.14, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise(duration = 0.12, volume = 0.14, filterFreq = 900, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const bufferSize = Math.max(64, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  // Distinct high-impact sound effects for ALL 8 ACTION BLASTERS!
  playWeapon(weaponId) {
    if (weaponId === 'plasma') {
      // Snappy twin laser pew!
      this.playTone(960, 260, 0.09, 'sawtooth', 0.12);
      this.playTone(1440, 480, 0.07, 'square', 0.06, 0.02);
    } else if (weaponId === 'shotgun') {
      // Heavy Doom-style pump Boom-Shotgun!
      this.playTone(170, 42, 0.22, 'sawtooth', 0.22);
      this.playNoise(0.2, 0.24, 640);
      this.playTone(320, 140, 0.08, 'square', 0.08, 0.16); // pump clack!
    } else if (weaponId === 'rocket') {
      // Screaming Mega Rocket launch!
      this.playTone(220, 74, 0.24, 'sawtooth', 0.19);
      this.playNoise(0.26, 0.2, 1100);
      this.playTone(480, 820, 0.16, 'triangle', 0.09, 0.03);
    } else if (weaponId === 'minigun') {
      // Rapid-fire Gatling chatter!
      const jit = 0.92 + Math.random() * 0.16;
      this.playTone(280 * jit, 95, 0.055, 'sawtooth', 0.13);
      this.playNoise(0.05, 0.12, 1400);
    } else if (weaponId === 'saw') {
      // High-speed ricochet laser buzz-disc!
      this.playTone(540, 1480, 0.12, 'sawtooth', 0.13);
      this.playTone(880, 420, 0.12, 'square', 0.08, 0.04);
    } else if (weaponId === 'railgun') {
      // Piercing hyper-electric Shock-Railgun crack!
      this.playTone(1850, 220, 0.24, 'sawtooth', 0.18);
      this.playTone(920, 120, 0.28, 'square', 0.12, 0.01);
      this.playNoise(0.18, 0.18, 2200);
    } else if (weaponId === 'cluster') {
      // Heavy grenade launcher THUMP-GLOOP!
      this.playTone(240, 75, 0.16, 'triangle', 0.2);
      this.playNoise(0.1, 0.14, 520);
    } else if (weaponId === 'bfg') {
      // Massive Super BFG-Nova plasma charge & discharge!
      this.playTone(120, 480, 0.18, 'sawtooth', 0.18);
      this.playTone(480, 58, 0.42, 'sawtooth', 0.24, 0.08);
      this.playNoise(0.38, 0.22, 850, 0.08);
    }
  }

  playDash() {
    this.playTone(260, 760, 0.11, 'sine', 0.13);
    this.playNoise(0.12, 0.13, 1800);
  }

  playChickenBounce(bounceNum = 1) {
    // High-energy metallic ricochet ZING!
    const pitch = 1 + bounceNum * 0.2;
    this.playTone(720 * pitch, 1420 * pitch, 0.08, 'sawtooth', 0.11);
    this.playTone(1420 * pitch, 640 * pitch, 0.09, 'square', 0.08, 0.04);
  }

  playRocketBoom() {
    this.playTone(150, 36, 0.34, 'sawtooth', 0.24);
    this.playNoise(0.32, 0.24, 580);
    this.playTone(95, 32, 0.36, 'triangle', 0.2, 0.02);
  }

  playMegaPop() {
    this.playRocketBoom();
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playTone(n, n * 1.12, 0.1, 'square', 0.09, i * 0.035);
    });
  }

  playSplat(weaponId) {
    if (weaponId === 'rocket' || weaponId === 'cluster' || weaponId === 'bfg') {
      this.playRocketBoom();
    } else if (weaponId === 'railgun') {
      this.playTone(1320, 320, 0.13, 'sawtooth', 0.14);
      this.playNoise(0.09, 0.14, 2000);
    } else if (weaponId === 'shotgun') {
      this.playNoise(0.11, 0.16, 820);
      this.playTone(210, 82, 0.1, 'triangle', 0.14);
    } else {
      this.playTone(420, 180, 0.07, 'sawtooth', 0.1);
    }
  }

  playEnemyCheered() {
    // Crisp robot-scrap KO explosion + power chord!
    this.playTone(190, 58, 0.22, 'sawtooth', 0.17);
    this.playNoise(0.18, 0.17, 920);
    [523.25, 659.25, 783.99].forEach((n, i) => {
      this.playTone(n, n * 1.04, 0.11, 'square', 0.08, i * 0.04);
    });
  }

  playGateOpen() {
    const fanfare = [392, 523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((f, i) => {
      this.playTone(f, f, 0.18, 'sawtooth', 0.12, i * 0.065);
    });
  }

  playWaveAlert() {
    [440, 587.33, 880, 587.33].forEach((f, i) => {
      this.playTone(f, f * 1.05, 0.12, 'sawtooth', 0.12, i * 0.08);
    });
  }

  playPickup() {
    this.playTone(587.33, 987.77, 0.09, 'square', 0.11);
    this.playTone(880, 1318.5, 0.13, 'triangle', 0.13, 0.06);
  }

  playBonk() {
    this.playTone(180, 68, 0.18, 'sawtooth', 0.17);
    this.playNoise(0.14, 0.16, 480);
  }

  playBossPhase() {
    [220, 293.66, 349.23, 440, 587.33].forEach((f, i) => {
      this.playTone(f, f * 0.94, 0.15, 'sawtooth', 0.14, i * 0.065);
    });
  }

  playCritterAggro(kind) {
    if (kind === 'pig') {
      this.playTone(160, 260, 0.09, 'sawtooth', 0.13);
      this.playTone(220, 120, 0.1, 'sawtooth', 0.13, 0.08);
    } else if (kind === 'bee') {
      this.playTone(360, 480, 0.11, 'sawtooth', 0.09);
      this.playTone(480, 320, 0.11, 'sawtooth', 0.09, 0.09);
    } else if (kind === 'wolf') {
      this.playTone(280, 140, 0.12, 'sawtooth', 0.12);
      this.playTone(310, 150, 0.12, 'square', 0.11, 0.11);
    } else if (kind === 'spider') {
      this.playTone(620, 1080, 0.07, 'square', 0.11);
      this.playTone(540, 920, 0.07, 'square', 0.1, 0.06);
    } else if (kind === 'llama') {
      this.playNoise(0.1, 0.15, 1800);
      this.playTone(640, 280, 0.1, 'sawtooth', 0.12);
    } else if (kind === 'creeper') {
      this.playNoise(0.28, 0.16, 2600);
      this.playTone(360, 880, 0.26, 'sawtooth', 0.11);
    }
  }

  playCritterSneeze() {
    // Charged Blast-Creeper KABOOM!
    this.playRocketBoom();
  }

  playCritterTamed() {
    this.playEnemyCheered();
  }

  playTeleport(goingUp = true) {
    const notes = goingUp ? [392, 523.25, 659.25, 987.77, 1318.5] : [987.77, 783.99, 587.33, 440, 392];
    notes.forEach((f, i) => {
      this.playTone(f, f * (goingUp ? 1.15 : 0.88), 0.12, 'sawtooth', 0.1, i * 0.035);
    });
    this.playNoise(0.2, 0.1, 1600);
  }

  playJumpPad() {
    this.playTone(180, 820, 0.2, 'sawtooth', 0.14);
    this.playTone(280, 980, 0.16, 'triangle', 0.11, 0.05);
  }

  playPowerup() {
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
      this.playTone(f, f * 1.06, 0.12, 'sawtooth', 0.12, i * 0.04);
    });
  }

  playHitConfirm(comboCount = 0, isCrit = false) {
    const base = isCrit ? 1320 : 780 + Math.min(8, comboCount) * 58;
    this.playTone(base, base * 1.25, 0.05, 'triangle', isCrit ? 0.16 : 0.11);
    if (isCrit) {
      this.playTone(base * 1.5, base * 1.85, 0.085, 'square', 0.11, 0.025);
    }
  }

  playKick() {
    // Rocket-Boot Power Kick THWACK-WHOOSH!
    this.playTone(190, 540, 0.11, 'sawtooth', 0.17);
    this.playTone(210, 72, 0.16, 'triangle', 0.18, 0.02);
    this.playNoise(0.12, 0.18, 720);
  }

  playParry() {
    // Ultrakill-style metallic PARRY RING!
    this.playTone(1046.5, 1760, 0.11, 'square', 0.15);
    this.playTone(1568, 2349, 0.18, 'sine', 0.15, 0.03);
  }

  playBarrelBoom() {
    this.playRocketBoom();
    [659, 880, 1175].forEach((f, i) => {
      this.playTone(f, f * 1.04, 0.09, 'square', 0.08, 0.06 + i * 0.03);
    });
  }

  playHatPop() {
    this.playTone(380, 1280, 0.07, 'square', 0.12);
  }

  playSecretDuck() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.playTone(f, f * 1.02, 0.16, 'sawtooth', 0.12, i * 0.055);
    });
  }

  playSplash() {
    // Refreshing cartoon waterfall splash swoosh + bubbles!
    this.playNoise(0.24, 0.2, 1650);
    [420, 620, 880, 1180].forEach((f, i) => {
      this.playTone(f, f * 1.35, 0.09, 'sine', 0.09, i * 0.04);
    });
  }

  playFreeze() {
    // Sparkling crystalline ice-freeze chime!
    [1318.5, 1568, 2093, 2637].forEach((f, i) => {
      this.playTone(f, f * 1.05, 0.18, 'triangle', 0.13, i * 0.045);
    });
    this.playNoise(0.18, 0.12, 3200);
  }

  playSecretStash() {
    // Legendary treasure-discovered fanfare!
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
      this.playTone(f, f * 1.01, 0.19, 'triangle', 0.14, i * 0.06);
    });
  }

  playAdoptPet() {
    // Happy bouncy pet-befriended melody!
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, f * 1.04, 0.14, 'triangle', 0.14, i * 0.065);
    });
  }

  playPetUpgrade() {
    // Sparkling companion level-up chime!
    [659.25, 830.6, 987.77, 1318.5].forEach((f, i) => {
      this.playTone(f, f * 1.05, 0.15, 'sine', 0.14, i * 0.055);
    });
  }

  playPackExpand() {
    // Backpack slot expanded fanfare!
    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      this.playTone(f, f * 1.03, 0.16, 'triangle', 0.14, i * 0.06);
    });
  }

  playChestOpen() {
    // Classic surprise treasure chest pop!
    [392, 493.88, 587.33, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, f * 1.02, 0.14, 'triangle', 0.13, i * 0.055);
    });
  }

  playPetShot(species) {
    if (species === 'pup') this.playTone(620, 880, 0.07, 'triangle', 0.07);
    else if (species === 'dragon') this.playTone(260, 140, 0.11, 'sawtooth', 0.07);
    else if (species === 'panda') this.playTone(210, 110, 0.1, 'square', 0.07);
    else if (species === 'owl') this.playTone(980, 1320, 0.08, 'sine', 0.065);
    else this.playTone(540, 760, 0.08, 'triangle', 0.065);
  }

  playPetBlock(deflected = false) {
    // Crisp heroic pet energy-shield block / deflect chime!
    this.playTone(660, deflected ? 1320 : 980, 0.11, 'triangle', 0.14);
    this.playTone(987.77, deflected ? 1760 : 1174.66, 0.14, 'sine', 0.12, 0.03);
  }

  playPetFetch() {
    // Playful happy pet loot-fetch chirp!
    this.playTone(587.33, 880, 0.08, 'triangle', 0.1);
    this.playTone(880, 1174.66, 0.1, 'sine', 0.1, 0.05);
  }

  playWaterStep() {
    // Gentle bubbly pond wading splash!
    this.playNoise(0.08, 0.06, 1500);
    this.playTone(380, 560, 0.06, 'sine', 0.04);
  }

  playLavaBoing() {
    // Goofy cartoon hot-spring bounce off magma river!
    this.playTone(200, 780, 0.18, 'sawtooth', 0.13);
    this.playTone(320, 960, 0.14, 'triangle', 0.1, 0.04);
  }

  playZiplineStart() {
    // Crisp metallic pulley latch CLACK + thrilling rising wind whoosh!
    this.playTone(420, 1260, 0.14, 'triangle', 0.14);
    this.playTone(740, 1580, 0.16, 'sine', 0.11, 0.04);
    this.playNoise(0.22, 0.14, 2100, 0.02);
  }

  playZiplineTick(progress = 0) {
    // Fast mechanical cable-wheel whirring tick that rises subtly along the glide!
    const f = 560 + Math.min(1, progress) * 280;
    this.playTone(f, f * 1.12, 0.04, 'triangle', 0.06);
    this.playNoise(0.035, 0.045, 2400);
  }

  playZiplineLand() {
    // Cushioned springy landing fanfare chime!
    this.playTone(523.25, 783.99, 0.11, 'triangle', 0.13);
    this.playTone(783.99, 1046.5, 0.13, 'sine', 0.12, 0.05);
  }

  playCamToggle(is3D = true) {
    // Clean arcade swoosh click when switching between 3D Mode and First-Person Shooter!
    this.playTone(is3D ? 440 : 660, is3D ? 720 : 440, 0.09, 'triangle', 0.11);
  }

  playVictory() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5, 1567.98];
    melody.forEach((f, i) => {
      this.playTone(f, f * 1.01, 0.2, 'sawtooth', 0.13, i * 0.09);
    });
  }

  // Upbeat High-Octane Arcade Action Synth-Rock Soundtracks!
  startMusic(stageIndex, bossMode = false) {
    this.currentStage = stageIndex;
    this.bossMode = bossMode;
    this.stopMusic();
    if (this.muted) return;

    const melodies = [
      // Stage 1: Neon Cyber Arena Synth Riff
      [330, 0, 392, 440, 0, 392, 330, 294, 330, 0, 494, 440, 392, 0, 330, 0,
       330, 0, 392, 440, 523, 494, 440, 392, 440, 392, 330, 294, 330, 0, 0, 0],
      // Stage 2: Volcano Fortress Power Riff
      [294, 294, 349, 440, 0, 392, 349, 330, 294, 0, 440, 523, 440, 392, 349, 0,
       294, 349, 440, 587, 523, 440, 392, 349, 440, 392, 349, 330, 294, 0, 220, 0],
      // Stage 3: Galactic Mecha Dome Turbo Riff
      [330, 392, 494, 523, 494, 392, 330, 0, 392, 494, 587, 659, 587, 494, 392, 0,
       440, 523, 659, 587, 523, 494, 440, 392, 330, 392, 440, 494, 523, 0, 330, 0],
    ];
    const bossMel = [
      220, 220, 261, 220, 311, 294, 261, 0, 220, 220, 330, 294, 261, 247, 220, 0,
      330, 330, 392, 330, 440, 392, 349, 330, 294, 261, 247, 220, 330, 0, 220, 0,
    ];
    const basslines = [
      [110, 110, 0, 110, 130, 0, 146, 0],
      [98, 98, 0, 98, 116, 0, 130, 0],
      [110, 0, 130, 110, 146, 0, 165, 0],
    ];

    const mel = bossMode ? bossMel : melodies[stageIndex % melodies.length];
    const bas = basslines[stageIndex % basslines.length];
    const stepMs = bossMode ? 145 : 165;

    this.musicTimer = setInterval(() => {
      if (this.muted || this.paused || !this.ctx || this.ctx.state !== 'running') return;
      const step = this.musicStep;
      const n = mel[step % mel.length];
      const b = bas[step % bas.length];
      if (n > 0) this.playTone(n, n, 0.11, 'sawtooth', bossMode ? 0.024 : 0.026);
      if (b > 0) this.playTone(b, b * 0.98, 0.13, 'square', 0.024);
      // Punchy arcade kick/snare pulse!
      if (step % 4 === 0) this.playTone(120, 48, 0.06, 'sine', 0.05);
      if (step % 4 === 2) this.playNoise(0.04, 0.035, 1900);
      this.musicStep++;
    }, stepMs);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

window.CartoonAudio = CartoonAudio;

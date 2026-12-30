// Procedural Cartoon Web Audio Synthesizer v2 — Bouncy Melodies, Percussion, Boss Theme & 6 Weapon SFX!
class CartoonAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicTimer = null;
    this.musicStep = 0;
    this.currentStage = 0;
    this.bossMode = false;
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
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise(duration = 0.12, volume = 0.12, filterFreq = 900) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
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
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  // Distinct comedy sound effects for ALL 6 weapons!
  playWeapon(weaponId) {
    if (weaponId === 'pie') {
      this.playTone(210, 520, 0.11, 'sine', 0.16);
      this.playTone(150, 95, 0.14, 'triangle', 0.13, 0.04);
    } else if (weaponId === 'chicken') {
      this.playTone(620, 990, 0.07, 'sawtooth', 0.11);
      this.playTone(990, 410, 0.17, 'sawtooth', 0.12, 0.07);
      this.playTone(540, 780, 0.08, 'square', 0.06, 0.04);
    } else if (weaponId === 'bubble') {
      this.playTone(300, 820, 0.14, 'sine', 0.16);
      this.playTone(540, 1100, 0.09, 'sine', 0.10, 0.06);
    } else if (weaponId === 'trumpet') {
      // Big hilarious brass tuba "PFFFRRRT-TOOT!"
      this.playTone(145, 72, 0.26, 'sawtooth', 0.18);
      this.playTone(112, 58, 0.24, 'square', 0.11, 0.03);
      this.playNoise(0.2, 0.16, 480);
    } else if (weaponId === 'disco') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const n = notes[Math.floor(Math.random() * notes.length)];
      this.playTone(n, n * 1.25, 0.11, 'triangle', 0.13);
      this.playTone(n * 0.5, n * 0.75, 0.12, 'sine', 0.11);
    } else if (weaponId === 'squeak') {
      // Toy rubber ducky squeak-ray "SQUEAK-PEW!"
      this.playTone(1150, 1780, 0.08, 'sine', 0.14);
      this.playTone(1780, 980, 0.11, 'triangle', 0.12, 0.07);
    }
  }

  playChickenBounce(bounceNum = 1) {
    const pitch = 1 + bounceNum * 0.22;
    this.playTone(580 * pitch, 920 * pitch, 0.06, 'sawtooth', 0.1);
    this.playTone(920 * pitch, 480 * pitch, 0.1, 'sawtooth', 0.1, 0.06);
  }

  playBananaSlip() {
    // Classic cartoon slide-whistle wipeout!
    this.playTone(420, 1450, 0.16, 'sine', 0.16);
    this.playTone(1450, 260, 0.22, 'sine', 0.16, 0.15);
  }

  playMegaPop() {
    this.playTone(420, 1400, 0.1, 'sine', 0.18);
    this.playNoise(0.14, 0.16, 1200);
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playTone(n, n * 1.1, 0.12, 'triangle', 0.13, i * 0.04);
    });
  }

  playSplat(weaponId) {
    if (weaponId === 'pie') {
      this.playNoise(0.16, 0.18, 720);
      this.playTone(260, 88, 0.13, 'triangle', 0.14);
    } else if (weaponId === 'bubble') {
      this.playTone(680, 1340, 0.08, 'sine', 0.16);
    } else if (weaponId === 'chicken') {
      this.playTone(760, 340, 0.12, 'sawtooth', 0.12);
    } else if (weaponId === 'trumpet') {
      this.playTone(190, 95, 0.14, 'sawtooth', 0.13);
      this.playNoise(0.12, 0.12, 620);
    } else if (weaponId === 'disco') {
      this.playTone(660, 990, 0.1, 'triangle', 0.14);
      this.playTone(330, 495, 0.11, 'sine', 0.1);
    } else if (weaponId === 'squeak') {
      // Chipmunk shrink squeak!
      this.playTone(1320, 2100, 0.09, 'sine', 0.15);
      this.playTone(2100, 1400, 0.08, 'sine', 0.12, 0.08);
    } else {
      this.playTone(440, 880, 0.09, 'triangle', 0.12);
    }
  }

  playEnemyCheered() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this.playTone(n, n * 1.04, 0.11, 'triangle', 0.14, i * 0.05);
    });
  }

  playPuzzleStep(stepIndex) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const f = scale[stepIndex % scale.length];
    this.playTone(f, f * 1.02, 0.22, 'sine', 0.18);
    this.playTone(f * 2, f * 2, 0.14, 'triangle', 0.08, 0.02);
  }

  playPuzzleOops() {
    this.playTone(320, 220, 0.14, 'triangle', 0.14);
    this.playTone(220, 160, 0.18, 'triangle', 0.14, 0.12);
  }

  playGateOpen() {
    const fanfare = [392, 523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((f, i) => {
      this.playTone(f, f, 0.2, 'triangle', 0.16, i * 0.08);
    });
  }

  playPickup() {
    this.playTone(587.33, 880, 0.1, 'sine', 0.15);
    this.playTone(880, 1174.66, 0.14, 'triangle', 0.14, 0.07);
  }

  playBonk() {
    this.playTone(240, 110, 0.16, 'sawtooth', 0.12);
    this.playTone(170, 320, 0.14, 'sine', 0.12, 0.09);
  }

  playBossPhase() {
    [392, 466.16, 523.25, 622.25, 783.99].forEach((f, i) => {
      this.playTone(f, f * 0.96, 0.14, 'sawtooth', 0.11, i * 0.07);
    });
  }

  playCritterAggro(kind) {
    if (kind === 'pig') {
      // Silly cartoon snort-oink!
      this.playTone(190, 290, 0.08, 'sawtooth', 0.11);
      this.playTone(250, 160, 0.09, 'sawtooth', 0.11, 0.08);
    } else if (kind === 'bee') {
      // Buzzy block-bee hum!
      this.playTone(340, 420, 0.12, 'sawtooth', 0.07);
      this.playTone(420, 310, 0.12, 'sawtooth', 0.07, 0.1);
    } else if (kind === 'wolf') {
      // Playful blocky woof!
      this.playTone(320, 170, 0.11, 'square', 0.1);
      this.playTone(350, 180, 0.12, 'square', 0.1, 0.13);
    } else if (kind === 'spider') {
      // Springy skitter-boing!
      this.playTone(640, 980, 0.07, 'triangle', 0.11);
      this.playTone(540, 880, 0.07, 'triangle', 0.1, 0.07);
    } else if (kind === 'llama') {
      // Cartoon "PTOOEY!" llama spit!
      this.playNoise(0.11, 0.14, 1600);
      this.playTone(520, 260, 0.1, 'sine', 0.11);
    } else if (kind === 'creeper') {
      // Building hiss "AH... AH..."
      this.playNoise(0.28, 0.12, 2400);
      this.playTone(380, 740, 0.25, 'sine', 0.08);
    }
  }

  playCritterSneeze() {
    // Hilarious giant cartoon "ACHOO!" puff!
    this.playTone(680, 140, 0.22, 'sawtooth', 0.16);
    this.playNoise(0.24, 0.2, 900);
  }

  playCritterTamed() {
    // Happy Minecraft-style heart chime!
    [587.33, 783.99, 987.77, 1174.66].forEach((f, i) => {
      this.playTone(f, f * 1.03, 0.12, 'sine', 0.14, i * 0.055);
    });
  }

  playTeleport(goingUp = true) {
    // Classic Doom/Cartoon staircase warp whoosh + sparkly rising/falling chime!
    const notes = goingUp ? [392, 523.25, 659.25, 987.77, 1318.5] : [987.77, 783.99, 587.33, 440, 392];
    notes.forEach((f, i) => {
      this.playTone(f, f * (goingUp ? 1.15 : 0.88), 0.14, 'sine', 0.13, i * 0.04);
    });
    this.playNoise(0.22, 0.09, 1400);
  }

  playJumpPad() {
    // Springy Serious Sam / cartoon trampoline "BOIOIOING!"
    this.playTone(180, 740, 0.24, 'sine', 0.16);
    this.playTone(260, 920, 0.18, 'triangle', 0.11, 0.06);
  }

  playPowerup() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.playTone(f, f * 1.05, 0.14, 'triangle', 0.14, i * 0.045);
    });
  }

  playHitConfirm(comboCount = 0, isCrit = false) {
    // Crispy rising dopamine hit-tick (Reddit's #1 recreational FPS juice secret!)
    const base = isCrit ? 1280 : 760 + Math.min(8, comboCount) * 55;
    this.playTone(base, base * 1.28, 0.055, 'triangle', isCrit ? 0.16 : 0.1);
    if (isCrit) {
      this.playTone(base * 1.5, base * 1.85, 0.09, 'sine', 0.14, 0.03);
    }
  }

  playKick() {
    // Bulletstorm cartoon spring-shoe "WHOOSH-BOING-THWACK!"
    this.playTone(160, 480, 0.12, 'sawtooth', 0.15);
    this.playTone(220, 90, 0.15, 'triangle', 0.16, 0.03);
    this.playNoise(0.11, 0.16, 650);
  }

  playParry() {
    // Ultrakill-style crisp cartoon "DING-RETURN!" bell!
    this.playTone(987.77, 1567.98, 0.12, 'sine', 0.18);
    this.playTone(1318.5, 2093, 0.18, 'triangle', 0.14, 0.04);
  }

  playBarrelBoom() {
    // Fizzy Soda-Pop Barrel "FIZZ-KA-BOOOOM!"
    this.playTone(180, 45, 0.34, 'sawtooth', 0.22);
    this.playTone(320, 90, 0.24, 'triangle', 0.16, 0.03);
    this.playNoise(0.32, 0.22, 720);
    // Confetti sparkle chimes on top!
    [784, 988, 1175, 1568].forEach((f, i) => {
      this.playTone(f, f * 1.05, 0.11, 'sine', 0.09, 0.07 + i * 0.035);
    });
  }

  playHatPop() {
    // Classic hollow cartoon cork "POP!"
    this.playTone(340, 1120, 0.075, 'sine', 0.16);
  }

  playSecretDuck() {
    // Royal Golden Rubber Ducky Secret Fanfare ("QUACK-QUACK-TADAAA!")
    this.playTone(760, 920, 0.07, 'sawtooth', 0.12);
    this.playTone(920, 680, 0.08, 'sawtooth', 0.12, 0.07);
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.playTone(f, f, 0.18, 'triangle', 0.14, 0.15 + i * 0.065);
    });
  }

  playVictory() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5, 1567.98];
    melody.forEach((f, i) => {
      this.playTone(f, f * 1.01, 0.22, 'triangle', 0.16, i * 0.1);
    });
  }

  startMusic(stageIndex, bossMode = false) {
    this.currentStage = stageIndex;
    this.bossMode = bossMode;
    this.stopMusic();
    if (this.muted) return;

    // 32-step multi-bar cheerful cartoon melodies!
    const melodies = [
      // Stage 1: Candy Kingdom Bounce
      [523, 0, 659, 784, 659, 587, 523, 0, 587, 659, 784, 880, 784, 0, 659, 0,
       523, 0, 659, 784, 1046, 880, 784, 659, 587, 659, 523, 440, 523, 0, 0, 0],
      // Stage 2: Toybox March
      [392, 523, 587, 659, 523, 0, 659, 784, 659, 587, 523, 440, 392, 440, 523, 0,
       523, 659, 784, 880, 784, 659, 587, 523, 659, 587, 523, 440, 523, 0, 392, 0],
      // Stage 3: Cheese Moon Space Circus
      [440, 523, 659, 587, 659, 784, 880, 0, 784, 659, 587, 523, 587, 659, 440, 0,
       523, 659, 784, 659, 880, 987, 1046, 0, 880, 784, 659, 587, 523, 0, 440, 0],
    ];
    const bossMel = [
      523, 622, 784, 622, 523, 466, 523, 0, 622, 784, 932, 784, 698, 622, 523, 0,
      784, 932, 1046, 932, 784, 698, 622, 523, 466, 523, 622, 698, 784, 0, 523, 0,
    ];
    const basslines = [
      [261, 0, 196, 0, 220, 0, 196, 0],
      [196, 0, 261, 0, 220, 0, 196, 0],
      [220, 0, 261, 0, 196, 0, 220, 0],
    ];

    const mel = bossMode ? bossMel : melodies[stageIndex % melodies.length];
    const bas = basslines[stageIndex % basslines.length];
    const stepMs = bossMode ? 175 : 215;

    this.musicTimer = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const step = this.musicStep;
      const n = mel[step % mel.length];
      const b = bas[step % bas.length];
      if (n > 0) this.playTone(n, n, 0.13, bossMode ? 'square' : 'triangle', bossMode ? 0.025 : 0.032);
      if (b > 0) this.playTone(b, b, 0.16, 'sine', 0.036);
      // Light cartoon woodblock tick on offbeats!
      if (step % 4 === 2) this.playTone(960, 720, 0.035, 'triangle', 0.022);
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

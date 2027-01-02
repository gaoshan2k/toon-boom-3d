// Procedural HD Comic-Action Texture, Armored Bot & 8-Blaster Viewmodel Factory v7
const TEX_SIZE = 256;

function makeCanvas(w = TEX_SIZE, h = TEX_SIZE) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function buildWallTextures() {
  const textures = {};

  // 1: Neon Cyber Arena Steel Wall (cobalt tech plates + cyan energy conduit + hazard trim)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#1e3a8a');
    grad.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Beveled armor panels
    ctx.fillStyle = '#2563eb';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(10, 44, 112, 168, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(134, 44, 112, 168, 12); ctx.fill(); ctx.stroke();

    // Glowing cyan energy core strip across middle
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 112, 256, 30);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(0, 121, 256, 10);
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 112); ctx.lineTo(256, 112); ctx.moveTo(0, 142); ctx.lineTo(256, 142); ctx.stroke();

    // Caution hazard stripes along bottom base!
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 224, 256, 32);
    ctx.fillStyle = '#020617';
    for (let x = -32; x < 288; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 256); ctx.lineTo(x + 22, 256); ctx.lineTo(x + 38, 224); ctx.lineTo(x + 16, 224);
      ctx.closePath(); ctx.fill();
    }
    // Top electric trim
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, 0, 256, 24);
    textures[1] = c;
  }

  // 2: Turbo Arcade Tech Pillar (dark slate + orange/gold lightning badge)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#334155');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
    for (let x = -256; x < 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + 24, 0); ctx.lineTo(x + 148, 256); ctx.lineTo(x + 124, 256);
      ctx.closePath(); ctx.fill();
    }
    // Glowing power medallion
    ctx.fillStyle = '#f97316';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(128, 128, 56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(138, 84); ctx.lineTo(100, 134); ctx.lineTo(126, 134);
    ctx.lineTo(116, 174); ctx.lineTo(156, 122); ctx.lineTo(130, 122);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    textures[2] = c;
  }

  // 3: Volcano Fortress Armor Wall (volcanic basalt + glowing lava vents)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#44403c');
    grad.addColorStop(1, '#1c1917');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Armored stone blocks
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 5;
    for (let r = 0; r < 4; r++) {
      const y = r * 64;
      const off = (r % 2) * 64;
      for (let col = -1; col < 3; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#57534e' : '#44403c';
        ctx.beginPath(); ctx.roundRect(col * 128 + off + 4, y + 4, 120, 56, 8); ctx.fill(); ctx.stroke();
      }
    }
    // Glowing molten magma vent slit!
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.roundRect(24, 106, 208, 44, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.roundRect(40, 118, 176, 20, 8); ctx.fill();
    textures[3] = c;
  }

  // 4: Volcano Forge Reactor Pillar (heavy steel + fiery furnace grate)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#ea580c');
    grad.addColorStop(1, '#9a3412');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(28, 28, 200, 200, 20); ctx.fill(); ctx.stroke();

    // Glowing molten core bars
    for (let y = 58; y <= 186; y += 40) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.roundRect(52, y, 152, 22, 8); ctx.fill(); ctx.stroke();
    }
    textures[4] = c;
  }

  // 5: Galactic Mecha Hull Wall (deep cosmic armor + neon purple/cyan plasma conduits)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#312e81');
    grad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#020617'; ctx.lineWidth = 5;
    ctx.fillStyle = '#4338ca';
    ctx.beginPath(); ctx.roundRect(14, 18, 228, 96, 14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(14, 142, 228, 96, 14); ctx.fill(); ctx.stroke();

    // Glowing plasma reactor orbs
    [64, 128, 192].forEach((ox) => {
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath(); ctx.arc(ox, 66, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(ox, 190, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    textures[5] = c;
  }

  // 6: Galactic Mecha Arena Perimeter Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#1e293b' : '#312e81';
      ctx.fillRect(i * 64, 0, 64, 256);
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 102, 256, 52);
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, 102); ctx.lineTo(256, 102); ctx.moveTo(0, 154); ctx.lineTo(256, 154); ctx.stroke();
    ctx.fillStyle = '#020617';
    ctx.font = '900 32px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ MECHA DOME ⚡', 128, 139);
    textures[6] = c;
  }

  // 13: Layer-2 Cyber Sky-Deck Open Forcefield Railing (Transparent Upper Half!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(0, 144, 256, 22, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.fillRect(0, 166, 256, 58);
    ctx.fillStyle = '#1e293b';
    for (let x = 20; x < 256; x += 72) {
      ctx.fillRect(x, 166, 22, 58); ctx.strokeRect(x, 166, 22, 58);
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 224, 256, 32);
    ctx.beginPath(); ctx.moveTo(0, 224); ctx.lineTo(256, 224); ctx.stroke();
    textures[13] = c;
  }

  // 14: Layer-2 Volcano Fortress Steel Battlement Railing (Transparent Upper Half!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#57534e';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
    for (let x = 8; x < 256; x += 84) {
      ctx.beginPath(); ctx.roundRect(x, 122, 52, 42, 8); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#292524';
    ctx.fillRect(0, 160, 256, 96);
    ctx.beginPath(); ctx.moveTo(0, 160); ctx.lineTo(256, 160); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.roundRect(68, 194, 120, 26, 10); ctx.fill(); ctx.stroke();
    textures[14] = c;
  }

  // 15: Layer-2 Galactic Star-Ring Neon Forcefield Railing (Transparent Upper Half!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath(); ctx.roundRect(0, 142, 256, 22, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(168, 85, 247, 0.28)';
    ctx.fillRect(0, 164, 256, 62);
    ctx.fillStyle = '#a855f7';
    for (let x = 18; x < 256; x += 80) {
      ctx.fillRect(x, 164, 22, 62); ctx.strokeRect(x, 164, 22, 62);
    }
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(0, 224, 256, 32);
    ctx.beginPath(); ctx.moveTo(0, 224); ctx.lineTo(256, 224); ctx.stroke();
    textures[15] = c;
  }

  // 16: Walk-Through Animated Shimmering Cartoon Waterfall Curtain (Seamless Vertically!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, '#0284c7');
    grad.addColorStop(0.25, '#06b6d4');
    grad.addColorStop(0.5, '#38bdf8');
    grad.addColorStop(0.75, '#06b6d4');
    grad.addColorStop(1, '#0284c7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Seamless vertical rushing water streams
    const streamCols = ['#22d3ee', '#67e8f9', '#bae6fd', '#ffffff', '#0ea5e9'];
    for (let i = 0; i < 16; i++) {
      const x = i * 16 + 2;
      ctx.fillStyle = streamCols[i % streamCols.length];
      ctx.globalAlpha = i % 4 === 3 ? 0.82 : 0.48;
      ctx.fillRect(x, 0, i % 4 === 3 ? 5 : 9, 256);
    }
    // Seamless falling foam streaks & bubbles (wrapped mod 256)
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 36; i++) {
      const bx = (i * 43 + 11) % 244;
      const by = (i * 67 + 19) % 256;
      const bh = 18 + (i % 4) * 10;
      const bw = 5 + (i % 3) * 3;
      ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 4); ctx.fill();
      if (by + bh > 256) {
        ctx.beginPath(); ctx.roundRect(bx, by - 256, bw, bh, 4); ctx.fill();
      }
    }
    // Subtle shimmering cyan sparkle dots
    ctx.fillStyle = '#ecfeff';
    for (let i = 0; i < 24; i++) {
      const sx = (i * 59 + 7) % 248;
      const sy = (i * 97 + 13) % 256;
      ctx.beginPath(); ctx.arc(sx, sy, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    textures[16] = c;
  }

  return textures;
}

// Badass Comic-Action Armored Bots & Mecha Boss (ZERO cuddly blushing balloons!)
function drawCartoonEnemy(ctx, x, y, size, enemy, time) {
  ctx.save();

  const koProg = enemy.cheered ? Math.min(1, enemy.cheerFloat * 1.4) : 0;
  const leapLift = (!enemy.cheered && enemy.leapAir > 0) ? -Math.sin(enemy.leapAir * Math.PI) * size * 0.28 : 0;
  ctx.translate(x, y + leapLift + (enemy.cheered ? koProg * size * 0.24 : 0));

  const bounce = Math.sin(time * 9 + enemy.bobOffset) * 0.06;
  let scaleX = 1 + bounce;
  let scaleY = 1 - bounce;
  if (enemy.hitFlash > 0) {
    scaleX *= 1.24;
    scaleY *= 0.78;
  }
  if (enemy.cheered) {
    ctx.globalAlpha = Math.max(0, 1 - koProg);
    ctx.rotate(koProg * 1.2);
    scaleX *= 1 + koProg * 0.35;
    scaleY *= Math.max(0.25, 1 - koProg * 0.55);
  } else if (enemy.dizzyTimer > 0) {
    ctx.rotate(Math.sin(time * 16) * 0.25);
  }
  ctx.scale(scaleX, scaleY);

  const r = size * 0.38;
  const lowHp = !enemy.cheered && enemy.hp <= enemy.maxHp * 0.5;

  // Ground shadow
  if (!enemy.cheered) {
    ctx.fillStyle = 'rgba(2, 6, 23, 0.34)';
    ctx.beginPath(); ctx.ellipse(0, r * 1.06, r * 0.9, r * 0.22, 0, 0, Math.PI * 2); ctx.fill();
  }

  const bodyColor = enemy.hitFlash > 0 ? '#ffffff' : (enemy.color || '#38bdf8');
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.5, size * 0.044);
  ctx.lineJoin = 'round';

  if (enemy.kind === 'trooper' || enemy.kind === 'sprout') {
    // Armored Cyber-Slime Trooper with glowing visor & poppable horned battle helmet!
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-r * 0.62, r * 0.68, r * 0.42, r * 0.32, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.2, r * 0.68, r * 0.42, r * 0.32, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.roundRect(-r * 0.85, -r * 0.78, r * 1.7, r * 1.54, r * 0.42); ctx.fill(); ctx.stroke();
    // Chest armor plate
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-r * 0.58, r * 0.18, r * 1.16, r * 0.45, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, r * 0.4, r * 0.14, 0, Math.PI * 2); ctx.fill();
    // Poppable horned battle helmet!
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(0, -r * 0.55, r * 0.86, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.moveTo(-r * 0.65, -r * 0.88); ctx.lineTo(-r * 0.96, -r * 1.38); ctx.lineTo(-r * 0.32, -r * 1.05); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.65, -r * 0.88); ctx.lineTo(r * 0.96, -r * 1.38); ctx.lineTo(r * 0.32, -r * 1.05); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (enemy.kind === 'zapper') {
    // High-Voltage Zapper Mech-Bot with shoulder coils & poppable Tesla antenna!
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-r * 1.12, -r * 0.32, r * 0.32, r * 0.72, r * 0.12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.8, -r * 0.32, r * 0.32, r * 0.72, r * 0.12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.roundRect(-r * 0.88, -r * 0.85, r * 1.76, r * 1.65, r * 0.28); ctx.fill(); ctx.stroke();
    if (!enemy.hatPopped) {
      ctx.beginPath(); ctx.moveTo(0, -r * 0.85); ctx.lineTo(0, -r * 1.38); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(0, -r * 1.42, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(-r * 0.64, r * 0.78, r * 0.44, r * 0.26, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.2, r * 0.78, r * 0.44, r * 0.26, r * 0.08); ctx.fill(); ctx.stroke();
  } else if (enemy.kind === 'shark') {
    // Armored Cyber-Shark Striker with fierce toothy grill & poppable dorsal fin!
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath(); ctx.moveTo(-r * 0.24, -r * 0.88); ctx.lineTo(r * 0.18, -r * 1.54); ctx.lineTo(r * 0.42, -r * 0.86); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.92, r * 0.98, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath(); ctx.ellipse(0, r * 0.34, r * 0.62, r * 0.48, 0, 0, Math.PI * 2); ctx.fill();
    // Fierce toothy grin
    ctx.fillStyle = '#020617';
    ctx.beginPath(); ctx.roundRect(-r * 0.46, r * 0.2, r * 0.92, r * 0.3, r * 0.1); ctx.fill();
    ctx.fillStyle = '#ffffff';
    for (let tx = -0.34; tx <= 0.34; tx += 0.22) {
      ctx.beginPath(); ctx.moveTo(tx * r - r * 0.08, r * 0.2); ctx.lineTo(tx * r, r * 0.38); ctx.lineTo(tx * r + r * 0.08, r * 0.2); ctx.closePath(); ctx.fill();
    }
  } else if (enemy.kind === 'cannonbot') {
    // Heavy Armored Boom-Turret Mech with poppable dome cap!
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-r * 0.95, r * 0.18, r * 1.9, r * 0.78, r * 0.18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.roundRect(-r * 0.78, -r * 0.75, r * 1.56, r * 1.05, r * 0.3); ctx.fill(); ctx.stroke();
    // Shoulder rocket pod
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(r * 0.85, -r * 0.42, r * 0.26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(0, -r * 0.75, r * 0.56, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(0, -r * 1.28, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (enemy.kind === 'boss') {
    // OVERLORD MEGA-BOT — Massive 3-Phase Comic Mecha Boss!
    // Twin shoulder missile pods
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(-r * 1.32, -r * 0.78, r * 0.48, r * 0.72, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.84, -r * 0.78, r * 0.48, r * 0.72, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    [-1.08, 1.08].forEach((ox) => {
      ctx.beginPath(); ctx.arc(ox * r, -r * 0.54, r * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ox * r, -r * 0.26, r * 0.14, 0, Math.PI * 2); ctx.fill();
    });
    // Heavy armored mech chassis
    ctx.fillStyle = enemy.hitFlash > 0 ? '#ffffff' : (enemy.bossPhase === 3 ? '#dc2626' : '#334155');
    ctx.beginPath(); ctx.roundRect(-r * 0.94, -r * 0.84, r * 1.88, r * 1.78, r * 0.34); ctx.fill(); ctx.stroke();
    // Glowing chest reactor core (spins faster in Phase 2/3!)
    const corePulse = 1 + Math.sin(time * (enemy.bossPhase >= 2 ? 18 : 8)) * 0.14;
    ctx.fillStyle = enemy.bossPhase === 3 ? '#fde047' : '#38bdf8';
    ctx.beginPath(); ctx.arc(0, r * 0.42, r * 0.32 * corePulse, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Spiked Mecha Crown Crest!
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-r * 0.65, -r * 0.84); ctx.lineTo(-r * 0.72, -r * 1.38); ctx.lineTo(-r * 0.24, -r * 1.06);
    ctx.lineTo(0, -r * 1.52); ctx.lineTo(r * 0.24, -r * 1.06); ctx.lineTo(r * 0.72, -r * 1.38); ctx.lineTo(r * 0.65, -r * 0.84);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    // Sleek Space-Mech Hunter
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.roundRect(-r * 0.68, r * 0.32, r * 1.36, r * 0.38, r * 0.14); ctx.fill(); ctx.stroke();
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.82); ctx.lineTo(-r * 0.78, -r * 1.35); ctx.lineTo(-r * 0.1, -r * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.4, -r * 0.82); ctx.lineTo(r * 0.78, -r * 1.35); ctx.lineTo(r * 0.1, -r * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  // Glowing Comic Battle Visor / Fierce Eyes!
  const eyeY = enemy.kind === 'boss' ? -r * 0.26 : -r * 0.18;
  ctx.fillStyle = '#020617';
  ctx.beginPath(); ctx.roundRect(-r * 0.66, eyeY - r * 0.22, r * 1.32, r * 0.44, r * 0.18); ctx.fill(); ctx.stroke();

  // Visor glow sweeps back and forth (flashes yellow/orange when low HP!)
  const scanX = Math.sin(time * (lowHp ? 16 : 6) + enemy.bobOffset) * r * 0.24;
  ctx.fillStyle = lowHp ? '#fde047' : '#f43f5e';
  if (enemy.kind === 'boss') {
    ctx.beginPath(); ctx.roundRect(-r * 0.54, eyeY - r * 0.11, r * 1.08, r * 0.22, r * 0.1); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(scanX, eyeY, r * 0.11, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(-r * 0.28 + scanX * 0.35, eyeY, r * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.28 + scanX * 0.35, eyeY, r * 0.13, 0, Math.PI * 2); ctx.fill();
  }

  // Low-HP Comic Electric Sparks!
  if (lowHp) {
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = Math.max(2, size * 0.032);
    const sp = Math.sin(time * 22) * r * 0.12;
    ctx.beginPath();
    ctx.moveTo(r * 0.62, -r * 0.68); ctx.lineTo(r * 0.94, -r * 0.88 + sp); ctx.lineTo(r * 0.78, -r * 0.52);
    ctx.stroke();
  }

  // Attack Charging Telegraph Glint (signals incoming bolt for skilled Right-Click Parry / C-Hop!)
  if (!enemy.cheered && enemy.chargeTimer > 0) {
    const maxCharge = enemy.isBoss ? 0.5 : 0.65;
    const prog = Math.max(0, Math.min(1, 1 - enemy.chargeTimer / maxCharge));
    const glintR = r * (0.35 + prog * 0.52);
    ctx.save();
    ctx.translate(0, eyeY);
    ctx.rotate(time * 24);
    ctx.fillStyle = enemy.kind === 'cannonbot' ? '#f97316' : '#fef08a';
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = Math.max(2, size * 0.03);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 === 0 ? glintR : glintR * 0.32;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // Sparkling Ice Block when frozen by a Freeze Orb drop!
  if (!enemy.cheered && enemy.freezeTimer > 0) {
    ctx.save();
    ctx.fillStyle = 'rgba(103, 232, 249, 0.48)';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = Math.max(2.5, size * 0.038);
    ctx.beginPath(); ctx.roundRect(-r * 1.12, -r * 1.25, r * 2.24, r * 2.35, r * 0.22); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = Math.max(2, size * 0.025);
    ctx.beginPath();
    ctx.moveTo(-r * 0.82, -r * 0.95); ctx.lineTo(-r * 0.3, -r * 0.42);
    ctx.moveTo(r * 0.2, -r * 0.92); ctx.lineTo(r * 0.85, -r * 0.28);
    ctx.stroke();
    ctx.font = `${Math.max(12, Math.floor(size * 0.24))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('❄️', 0, -r * 1.32);
    ctx.restore();
  }

  // Crisp HP Bar for damaged bots
  if (!enemy.cheered && !enemy.isBoss && enemy.hp < enemy.maxHp) {
    const bw = r * 1.55;
    const bh = Math.max(5, size * 0.072);
    ctx.fillStyle = '#020617';
    ctx.fillRect(-bw / 2 - 2, -r * 1.56 - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#334155';
    ctx.fillRect(-bw / 2, -r * 1.56, bw, bh);
    ctx.fillStyle = lowHp ? '#ef4444' : '#22c55e';
    ctx.fillRect(-bw / 2, -r * 1.56, bw * Math.max(0, enemy.hp / enemy.maxHp), bh);
  }

  ctx.restore();
}

// Battle-Geared Voxel-Cartoon Action Beasts (Turbo Boar, Stinger Hornet, Shadow Wolf, Mech-Spider, Plasma Llama, Blast-Creeper!)
function drawBlockyCritter(ctx, x, y, size, critter, time) {
  ctx.save();

  const koProg = critter.cheered ? Math.min(1, critter.cheerFloat * 1.45) : 0;
  const beeHover = critter.kind === 'bee' && !critter.cheered ? -size * (0.2 + Math.sin(time * 11 + critter.bobOffset) * 0.07) : 0;
  const leapLift = critter.leapAir > 0 ? -Math.sin(critter.leapAir * Math.PI) * size * 0.34 : 0;
  const hop = !critter.cheered && critter.kind !== 'bee' ? -Math.abs(Math.sin(time * (critter.critterAggro ? 13 : 6) + critter.bobOffset)) * size * 0.08 : 0;

  ctx.translate(x, y + beeHover + leapLift + hop + (critter.cheered ? koProg * size * 0.2 : 0));

  const puffMult = critter.sneezeWindup > 0 ? 1 + Math.max(0, 1.45 - critter.sneezeWindup) * 0.30 : 1.0;
  let scaleX = puffMult * (critter.hitFlash > 0 ? 1.2 : 1);
  let scaleY = puffMult * (critter.hitFlash > 0 ? 0.8 : 1);
  if (critter.cheered) {
    ctx.globalAlpha = Math.max(0, 1 - koProg);
    ctx.rotate(koProg * 1.3);
    scaleX *= 1 + koProg * 0.3;
    scaleY *= Math.max(0.25, 1 - koProg * 0.55);
  }
  ctx.scale(scaleX, scaleY);

  const r = size * 0.36;
  const aggro = critter.critterAggro && !critter.cheered;
  const lw = Math.max(2.5, size * 0.042);

  if (!critter.cheered) {
    ctx.fillStyle = 'rgba(2, 6, 23, 0.3)';
    ctx.beginPath(); ctx.ellipse(0, r * 0.98 - beeHover, r * 0.88, r * 0.2, 0, 0, Math.PI * 2); ctx.fill();
  }

  ctx.strokeStyle = '#020617';
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';

  const flashWhite = critter.hitFlash > 0 || (critter.sneezeWindup > 0 && Math.floor(time * 20) % 2 === 0);
  const legSwing = Math.sin(time * (aggro ? 19 : 9) + critter.bobOffset) * r * 0.14;

  function block(bx, by, bw, bh, fill, rad = 0.2) {
    ctx.fillStyle = flashWhite ? '#ffffff' : fill;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, Math.min(bw, bh) * rad); ctx.fill(); ctx.stroke();
  }

  let eyeY = -r * 0.18;
  let eyeSep = r * 0.36;

  if (critter.kind === 'pig') {
    // Turbo Battle Boar (armored warthog with mohawk & tusks!)
    block(-r * 0.72, r * 0.44 + legSwing, r * 0.36, r * 0.48, '#7c2d12');
    block(r * 0.36, r * 0.44 - legSwing, r * 0.36, r * 0.48, '#7c2d12');
    block(-r * 0.86, -r * 0.32, r * 1.72, r * 0.88, '#b45309');
    block(-r * 0.74, -r * 0.82, r * 1.48, r * 1.12, '#d97706');
    // Spiky red punk mohawk!
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.moveTo(-r * 0.24, -r * 0.82); ctx.lineTo(0, -r * 1.32); ctx.lineTo(r * 0.24, -r * 0.82); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Armored snout + white tusks
    block(-r * 0.4, -r * 0.06, r * 0.8, r * 0.42, '#92400e');
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(-r * 0.42, r * 0.2); ctx.lineTo(-r * 0.64, -r * 0.14); ctx.lineTo(-r * 0.28, r * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.42, r * 0.2); ctx.lineTo(r * 0.64, -r * 0.14); ctx.lineTo(r * 0.28, r * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
    eyeY = -r * 0.34;
    eyeSep = r * 0.4;
  } else if (critter.kind === 'bee') {
    // Cyber Stinger Hornet!
    const wingFlap = Math.sin(time * 42) * r * 0.24;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
    ctx.beginPath(); ctx.ellipse(-r * 0.76, -r * 0.72 + wingFlap, r * 0.48, r * 0.24, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.76, -r * 0.72 - wingFlap, r * 0.48, r * 0.24, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    block(-r * 0.82, -r * 0.6, r * 1.64, r * 1.2, '#facc15', 0.35);
    ctx.fillStyle = '#020617';
    ctx.fillRect(-r * 0.72, -r * 0.56, r * 0.28, r * 1.12);
    ctx.fillRect(r * 0.44, -r * 0.56, r * 0.28, r * 1.12);
    eyeY = -r * 0.12;
    eyeSep = r * 0.34;
  } else if (critter.kind === 'wolf') {
    // Armored Shadow Wolf!
    block(-r * 0.7, r * 0.42 + legSwing, r * 0.34, r * 0.5, '#334155');
    block(r * 0.36, r * 0.42 - legSwing, r * 0.34, r * 0.5, '#334155');
    block(-r * 0.82, -r * 0.26, r * 1.64, r * 0.8, '#475569');
    block(-r * 0.7, -r * 1.18, r * 0.34, r * 0.44, '#1e293b');
    block(r * 0.36, -r * 1.18, r * 0.34, r * 0.44, '#1e293b');
    block(-r * 0.74, -r * 0.82, r * 1.48, r * 1.08, '#64748b');
    block(-r * 0.34, -r * 0.04, r * 0.68, r * 0.38, '#334155');
    eyeY = -r * 0.36;
    eyeSep = r * 0.4;
  } else if (critter.kind === 'spider') {
    // Neon Mech-Spider!
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 3; i++) {
        const w = Math.sin(time * 22 + i * 1.4) * r * 0.16;
        ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(3.5, size * 0.055);
        ctx.beginPath();
        ctx.moveTo(side * r * 0.58, -r * 0.1 + i * r * 0.22);
        ctx.quadraticCurveTo(side * r * 0.98, -r * 0.24 + i * r * 0.2, side * r * 1.28, r * 0.18 + i * r * 0.24 + w);
        ctx.stroke();
      }
    }
    ctx.lineWidth = lw;
    block(-r * 0.84, -r * 0.48, r * 1.68, r * 1.0, '#1e1b4b', 0.32);
    block(-r * 0.66, -r * 0.64, r * 1.32, r * 0.94, '#4c1d95', 0.32);
    eyeY = -r * 0.2;
    eyeSep = r * 0.34;
  } else if (critter.kind === 'llama') {
    // Plasma-Spitting Cyber-Llama!
    block(-r * 0.64, r * 0.4 + legSwing, r * 0.32, r * 0.54, '#64748b');
    block(r * 0.32, r * 0.4 - legSwing, r * 0.32, r * 0.54, '#64748b');
    block(-r * 0.78, -r * 0.18, r * 1.56, r * 0.72, '#94a3b8');
    block(-r * 0.72, -r * 0.14, r * 1.44, r * 0.44, '#ef4444');
    block(-r * 0.44, -r * 1.12, r * 0.88, r * 1.05, '#cbd5e1');
    block(-r * 0.42, -r * 1.5, r * 0.26, r * 0.42, '#475569');
    block(r * 0.16, -r * 1.5, r * 0.26, r * 0.42, '#475569');
    if (!critter.cheered && critter.chargeTimer > 0) {
      const glint = 0.55 + 0.45 * Math.sin(time * 42);
      ctx.save();
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = Math.max(2, size * 0.032);
      ctx.beginPath(); ctx.arc(0, -r * 0.52, r * (0.24 + glint * 0.2), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    eyeY = -r * 0.84;
    eyeSep = r * 0.24;
  } else {
    // Charged TNT Blast-Creeper!
    block(-r * 0.64, r * 0.44 + legSwing, r * 0.46, r * 0.48, '#15803d');
    block(r * 0.18, r * 0.44 - legSwing, r * 0.46, r * 0.48, '#15803d');
    block(-r * 0.54, -r * 0.24, r * 1.08, r * 0.78, '#16a34a');
    block(-r * 0.72, -r * 1.08, r * 1.44, r * 0.94, '#22c55e');
    ctx.fillStyle = '#020617';
    ctx.fillRect(-r * 0.22, -r * 0.56, r * 0.44, r * 0.22);
    ctx.fillRect(-r * 0.36, -r * 0.42, r * 0.2, r * 0.24);
    ctx.fillRect(r * 0.16, -r * 0.42, r * 0.2, r * 0.24);
    // Glowing TNT charge aura when winding up!
    if (critter.sneezeWindup > 0) {
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = Math.max(3, size * 0.05);
      ctx.beginPath(); ctx.arc(0, -r * 0.2, r * 1.25, 0, Math.PI * 2); ctx.stroke();
    }
    eyeY = -r * 0.76;
    eyeSep = r * 0.34;
  }

  // Glowing angry arcade eyes + sharp brow!
  const eSize = r * 0.27;
  ctx.fillStyle = aggro ? '#ef4444' : '#facc15';
  ctx.beginPath(); ctx.roundRect(-eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize, eSize * 0.22); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize, eSize * 0.22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#020617';
  ctx.beginPath(); ctx.arc(-eyeSep, eyeY, eSize * 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(eyeSep, eyeY, eSize * 0.25, 0, Math.PI * 2); ctx.fill();

  // Sharp angry brows
  ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2.5, size * 0.048);
  ctx.beginPath();
  ctx.moveTo(-eyeSep - eSize * 0.6, eyeY - eSize * 0.72); ctx.lineTo(-eyeSep + eSize * 0.5, eyeY - eSize * 0.34);
  ctx.moveTo(eyeSep + eSize * 0.6, eyeY - eSize * 0.72); ctx.lineTo(eyeSep - eSize * 0.5, eyeY - eSize * 0.34);
  ctx.stroke();

  // Charging plasma glow on Llama before spitting!
  if (!critter.cheered && critter.chargeTimer > 0) {
    ctx.fillStyle = 'rgba(192, 132, 252, 0.85)';
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, size * 0.03);
    ctx.beginPath(); ctx.arc(0, eyeY + r * 0.35, r * (0.28 + Math.sin(time * 30) * 0.08), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Sparkling Ice Block when frozen by a Freeze Orb drop!
  if (!critter.cheered && critter.freezeTimer > 0) {
    ctx.save();
    ctx.fillStyle = 'rgba(103, 232, 249, 0.5)';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = Math.max(2.5, size * 0.038);
    ctx.beginPath(); ctx.roundRect(-r * 1.15, -r * 1.25, r * 2.3, r * 2.25, r * 0.22); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = Math.max(2, size * 0.025);
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, -r * 0.92); ctx.lineTo(-r * 0.28, -r * 0.4);
    ctx.moveTo(r * 0.2, -r * 0.9); ctx.lineTo(r * 0.8, -r * 0.3);
    ctx.stroke();
    ctx.font = `${Math.max(12, Math.floor(size * 0.24))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('❄️', 0, -r * 1.32);
    ctx.restore();
  }

  if (!critter.cheered && critter.hp < critter.maxHp) {
    const bw = r * 1.4;
    const bh = Math.max(5, size * 0.065);
    ctx.fillStyle = '#020617';
    ctx.fillRect(-bw / 2 - 2, -r * 1.55 - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#334155';
    ctx.fillRect(-bw / 2, -r * 1.55, bw, bh);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(-bw / 2, -r * 1.55, bw * Math.max(0, critter.hp / critter.maxHp), bh);
  }

  ctx.restore();
}

// Helper for crisp, kid-readable floating 3D comic labels above nearby props & random drops
function drawPropLabel(ctx, label, y, size, bg, fg = '#ffffff') {
  if (size < 40) return;
  const fs = Math.max(10, Math.min(16, Math.floor(size * 0.145)));
  ctx.save();
  ctx.font = `900 ${fs}px "Trebuchet MS", sans-serif`;
  const tw = ctx.measureText(label).width + 14;
  const bh = fs + 8;
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(-tw / 2, y - bh / 2, tw, bh, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, y + 0.5);
  ctx.restore();
}

// High-Energy Action 3D Props (Blast Barrels, Supply Crates, Med-Cores, Sky Lifts, Random Drops, Jump Pads!)
function drawCartoonProp(ctx, x, y, size, prop, time) {
  ctx.save();
  ctx.translate(x, y);
  const r = size * 0.36;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.5, size * 0.04);

  if (prop.kind === 'pylon') {
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-r * 0.38, -r * 0.4, r * 0.76, r * 1.48, r * 0.14); ctx.fill(); ctx.stroke();
    const glow = 0.7 + Math.sin(time * 7 + prop.x) * 0.3;
    ctx.fillStyle = prop.color || '#38bdf8';
    ctx.globalAlpha = glow;
    ctx.beginPath(); ctx.arc(0, -r * 0.75, r * 0.56, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(0, -r * 0.75, r * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (prop.kind === 'turbine') {
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(-r * 0.3, -r * 0.38, r * 0.6, r * 1.45, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.save();
    ctx.translate(0, -r * 0.58);
    ctx.rotate(time * 5.2 + prop.x);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = i % 2 === 0 ? '#facc15' : '#f97316';
      ctx.beginPath(); ctx.ellipse(r * 0.46, 0, r * 0.48, r * 0.2, 0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  } else if (prop.kind === 'volcano_vent') {
    const pulse = 1 + Math.sin(time * 6 + prop.x) * 0.08;
    ctx.fillStyle = '#292524';
    ctx.beginPath(); ctx.moveTo(-r * 0.62, r * 1.05); ctx.lineTo(-r * 0.25, -r * 0.45); ctx.lineTo(r * 0.25, -r * 0.45); ctx.lineTo(r * 0.62, r * 1.05); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.moveTo(-r * 0.32 * pulse, 0); ctx.lineTo(0, -r * 1.05 * pulse); ctx.lineTo(r * 0.32 * pulse, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.moveTo(-r * 0.14, 0); ctx.lineTo(0, -r * 0.68); ctx.lineTo(r * 0.14, 0); ctx.closePath(); ctx.fill();
  } else if (prop.kind === 'cupcake' || prop.kind === 'hp_cell') {
    // Glowing Green Health Cell (+1 ❤️ HP!)
    const bob = Math.sin(time * 6 + prop.x) * r * 0.16;
    ctx.translate(0, bob);
    ctx.fillStyle = 'rgba(74, 222, 128, 0.38)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.roundRect(-r * 0.66, -r * 0.58, r * 1.32, r * 1.16, r * 0.22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(-r * 0.18, -r * 0.38, r * 0.36, r * 0.76);
    ctx.fillRect(-r * 0.38, -r * 0.18, r * 0.76, r * 0.36);
    drawPropLabel(ctx, '❤️ +1 HP', -r * 1.18, size, '#15803d');
  } else if (prop.kind === 'gift') {
    // Glowing Red/Gold Mega Supply Crate!
    const bob = Math.sin(time * 6) * r * 0.16;
    ctx.translate(0, bob);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.32, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(-r * 0.76, -r * 0.58, r * 1.52, r * 1.24, r * 0.18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-r * 0.74, -r * 0.14, r * 1.48, r * 0.34);
    ctx.font = `${Math.max(15, Math.floor(size * 0.34))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('🎁', 0, -r * 0.85);
    drawPropLabel(ctx, '🎁 MEGA SUPPLY!', -r * 1.35, size, '#b91c1c');
  } else if (prop.kind === 'portal') {
    // Swirling Gold/Rainbow Exit Portal!
    const colors = prop.unlocked
      ? ['#facc15', '#4ade80', '#38bdf8', '#a855f7', '#f43f5e', '#f97316']
      : ['#475569', '#64748b', '#334155', '#475569', '#1e293b', '#64748b'];
    for (let i = 0; i < colors.length; i++) {
      const pr = r * (1.38 - i * 0.18) + Math.sin(time * 7 + i) * 3;
      ctx.fillStyle = colors[(i + Math.floor(time * 6)) % colors.length];
      ctx.beginPath(); ctx.ellipse(0, 0, pr * 0.84, pr * 1.16, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.14, r * 1.48, 0, 0, Math.PI * 2); ctx.stroke();
    drawPropLabel(
      ctx,
      prop.unlocked ? '🏁 EXIT OPEN!' : '🔒 CLEAR BOTS!',
      -r * 1.62,
      size,
      prop.unlocked ? '#16a34a' : '#334155',
      '#ffffff'
    );
  } else if (prop.kind === 'stairs_up' || prop.kind === 'stairs_down') {
    // Iconic Tall Glowing Sky Lift Beam Pad (1 clear lift per floor!)
    const goingUp = prop.kind === 'stairs_up';
    const spin = time * 5.5;
    const archY = goingUp ? -r * 0.58 : r * 0.08;
    const glowCol = goingUp ? '#22d3ee' : '#a855f7';

    // Tall translucent vertical beacon beam so kids spot the Sky Lift across the arena!
    const beamGrad = ctx.createLinearGradient(0, r * 0.9, 0, -r * 3.4);
    beamGrad.addColorStop(0, goingUp ? 'rgba(34, 211, 238, 0.55)' : 'rgba(168, 85, 247, 0.55)');
    beamGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(-r * 0.65, -r * 3.4, r * 1.3, r * 4.3);

    // Rising/falling animated energy rings inside the beam
    for (let k = 0; k < 3; k++) {
      const phase = ((time * 1.4 + k * 0.33) % 1);
      const ry = goingUp ? r * 0.8 - phase * r * 2.5 : -r * 1.7 + phase * r * 2.5;
      ctx.strokeStyle = goingUp ? 'rgba(186, 230, 253, 0.9)' : 'rgba(233, 213, 255, 0.9)';
      ctx.lineWidth = Math.max(2, size * 0.025);
      ctx.beginPath(); ctx.ellipse(0, ry, r * 0.72, r * 0.2, 0, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.fillStyle = goingUp ? 'rgba(56, 189, 248, 0.42)' : 'rgba(168, 85, 247, 0.42)';
    ctx.beginPath(); ctx.ellipse(0, archY, r * 1.15, r * 0.95, 0, 0, Math.PI * 2); ctx.fill();
    for (let k = 0; k < 3; k++) {
      const rr = r * (0.9 - k * 0.24) + Math.sin(spin + k) * r * 0.06;
      ctx.fillStyle = k === 0 ? glowCol : k === 1 ? '#facc15' : '#ffffff';
      ctx.beginPath(); ctx.ellipse(0, archY, rr * 0.85, rr * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      if (k === 0) ctx.stroke();
    }
    const stepCols = goingUp ? ['#0284c7', '#06b6d4', '#22d3ee', '#facc15'] : ['#7e22ce', '#9333ea', '#a855f7', '#facc15'];
    for (let st = 0; st < 4; st++) {
      const sw = r * (1.75 - st * 0.24);
      const sh = r * 0.24;
      const sy = goingUp ? r * (0.82 - st * 0.27) : r * (0.04 + st * 0.27);
      ctx.fillStyle = stepCols[st];
      ctx.beginPath(); ctx.roundRect(-sw / 2, sy, sw, sh, r * 0.08); ctx.fill(); ctx.stroke();
    }
    if (size > 26) {
      const floatY = -r * 1.68 + Math.sin(time * 6) * r * 0.1;
      const label = prop.label || (goingUp ? '🔼 LIFT TO FLOOR 2' : '🔽 LIFT TO FLOOR 1');
      drawPropLabel(ctx, label, floatY, Math.max(size, 44), goingUp ? '#0284c7' : '#7e22ce');
    }
  } else if (prop.kind === 'jumppad') {
    ctx.translate(0, r * 0.55);
    const bounce = Math.abs(Math.sin(time * 8)) * r * 0.18;
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.ellipse(0, r * 0.18, r * 0.9, r * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.ellipse(0, -r * 0.12 - bounce, r * 1.05, r * 0.35, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPropLabel(ctx, '⏫ BOOST PAD!', -r * 0.92 - bounce, size, '#dc2626');
  } else if (prop.kind === 'turbo') {
    // 🔥 2x POWER OVERDRIVE!
    const bob = Math.sin(time * 7 + prop.x) * r * 0.18;
    ctx.translate(0, bob);
    ctx.rotate(Math.sin(time * 5) * 0.22);
    ctx.fillStyle = 'rgba(249, 115, 22, 0.45)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r * 0.92 : r * 0.44;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = `900 ${Math.max(12, Math.floor(size * 0.26))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🔥', 0, 2);
    ctx.rotate(-Math.sin(time * 5) * 0.22);
    drawPropLabel(ctx, '🔥 2x POWER!', -r * 1.32, size, '#ea580c');
  } else if (prop.kind === 'shield') {
    const bob = Math.sin(time * 5 + prop.y) * r * 0.16;
    ctx.translate(0, bob);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, size * 0.028);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.stroke();
    ctx.font = `${Math.max(14, Math.floor(size * 0.34))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🛡️', 0, 2);
    drawPropLabel(ctx, '🛡️ SHIELD!', -r * 1.25, size, '#0284c7');
  } else if (prop.kind === 'freeze') {
    // ❄️ BRAND-NEW FREEZE ALL ORB DROP!
    const bob = Math.sin(time * 6.5 + prop.x) * r * 0.18;
    ctx.translate(0, bob);
    const pulse = 1 + Math.sin(time * 8) * 0.1;
    ctx.fillStyle = 'rgba(103, 232, 249, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.25 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#06b6d4';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + time * 1.5;
      const px = Math.cos(a) * r * 0.92;
      const py = Math.sin(a) * r * 0.92;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ecfeff';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.52, 0, Math.PI * 2); ctx.fill();
    ctx.font = `${Math.max(14, Math.floor(size * 0.32))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('❄️', 0, 2);
    drawPropLabel(ctx, '❄️ FREEZE ALL!', -r * 1.32, size, '#0891b2');
  } else if (prop.kind === 'mega_star') {
    // 🌟 RANDOM LOOT MEGA STAR DROP (+250 Score + Instant Dash/Kick Reset!)
    const bob = Math.sin(time * 7 + prop.y) * r * 0.18;
    ctx.translate(0, bob);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r * 0.95 : r * 0.46;
      const a = -Math.PI / 2 + (i * Math.PI) / 5 + Math.sin(time * 4) * 0.25;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = `${Math.max(13, Math.floor(size * 0.28))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🌟', 0, 2);
    drawPropLabel(ctx, '🌟 +250 STAR!', -r * 1.3, size, '#ca8a04', '#020617');
  } else if (prop.kind === 'barrel') {
    // Classic Explosive Red/Yellow Hazard BLAST BARREL!
    const fizzSpeed = prop.fuseTimer > 0 ? 40 : 12;
    const shakeAmt = prop.fuseTimer > 0 ? r * 0.15 : r * 0.02;
    ctx.translate(Math.sin(time * fizzSpeed + prop.x) * shakeAmt, r * 0.12);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.34)';
    ctx.beginPath(); ctx.ellipse(0, r * 0.92, r * 0.85, r * 0.2, 0, 0, Math.PI * 2); ctx.fill();

    const flash = prop.fuseTimer > 0 && Math.floor(time * 28) % 2 === 0;
    ctx.fillStyle = flash ? '#fef08a' : '#dc2626';
    ctx.beginPath(); ctx.roundRect(-r * 0.68, -r * 0.86, r * 1.36, r * 1.72, r * 0.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = flash ? '#ffffff' : '#facc15';
    ctx.fillRect(-r * 0.66, -r * 0.26, r * 1.32, r * 0.56);
    ctx.beginPath(); ctx.moveTo(-r * 0.66, -r * 0.26); ctx.lineTo(r * 0.66, -r * 0.26);
    ctx.moveTo(-r * 0.66, r * 0.3); ctx.lineTo(r * 0.66, r * 0.3); ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.ellipse(0, -r * 0.84, r * 0.66, r * 0.18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = `900 ${Math.max(13, Math.floor(size * 0.28))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('💥', 0, r * 0.03);
    if (size > 54) drawPropLabel(ctx, '💥 SHOOT/KICK!', -r * 1.25, size, '#b91c1c');
  } else if (prop.kind === 'pinata') {
    const bob = Math.sin(time * 5 + prop.y) * r * 0.12;
    ctx.translate(0, bob);
    if (prop.hitFlash > 0) ctx.rotate(Math.sin(time * 35) * 0.22);
    ctx.fillStyle = prop.hitFlash > 0 ? '#ffffff' : '#f59e0b';
    ctx.beginPath(); ctx.roundRect(-r * 0.78, -r * 0.78, r * 1.56, r * 1.56, r * 0.18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-r * 0.76, -r * 0.16, r * 1.52, r * 0.32);
    ctx.fillRect(-r * 0.16, -r * 0.76, r * 0.32, r * 1.52);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPropLabel(ctx, '📦 SHOOT FOR LOOT!', -r * 1.18, size, '#d97706');
  } else if (prop.kind === 'secret_duck') {
    // Hidden Secret Treasure Star Trophy!
    const bob = Math.sin(time * 6 + prop.x) * r * 0.18;
    ctx.translate(0, bob);
    const aura = 1 + Math.sin(time * 7) * 0.12;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.3 * aura, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r * 0.95 : r * 0.45;
      const a = -Math.PI / 2 + (i * Math.PI) / 5 + Math.sin(time * 3) * 0.25;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = `${Math.max(13, Math.floor(size * 0.28))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🌟', 0, 2);
    drawPropLabel(ctx, '🌟 SECRET STAR!', -r * 1.32, size, '#a16207');
  } else if (prop.kind === 'pack_up') {
    // 🎒 PACK SIZE +1 LOOT (Expands Pet Pack up to 5!)
    const bob = Math.sin(time * 6.5 + prop.x) * r * 0.18;
    ctx.translate(0, bob);
    const aura = 1 + Math.sin(time * 7) * 0.12;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.28 * aura, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0284c7';
    ctx.beginPath(); ctx.roundRect(-r * 0.72, -r * 0.68, r * 1.44, r * 1.42, r * 0.34); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.roundRect(-r * 0.46, -r * 0.04, r * 0.92, r * 0.56, r * 0.18); ctx.fill(); ctx.stroke();
    ctx.font = `${Math.max(14, Math.floor(size * 0.32))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🎒', 0, -r * 0.24);
    drawPropLabel(ctx, '🎒 PACK +1!', -r * 1.32, size, '#0369a1');
  } else if (prop.kind === 'pet_upgrade') {
    // 🍖 PET UPGRADE CRYSTAL (Levels up your Animal Companions!)
    const bob = Math.sin(time * 7 + prop.y) * r * 0.18;
    ctx.translate(0, bob);
    const pulse = 1 + Math.sin(time * 8) * 0.12;
    ctx.fillStyle = 'rgba(236, 72, 153, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.26 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.98); ctx.lineTo(r * 0.8, 0); ctx.lineTo(0, r * 0.98); ctx.lineTo(-r * 0.8, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.font = `${Math.max(13, Math.floor(size * 0.3))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🍖', 0, 2);
    drawPropLabel(ctx, '🍖 PET LEVEL UP!', -r * 1.34, size, '#be185d');
  } else if (prop.kind === 'chest') {
    // 🎁 MYSTERY EXPLORATION TREASURE CHEST!
    const bob = prop.opened ? 0 : Math.abs(Math.sin(time * 4.5 + prop.x)) * r * 0.12;
    ctx.translate(0, -bob + r * 0.15);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.32)';
    ctx.beginPath(); ctx.ellipse(0, r * 0.78, r * 0.95, r * 0.22, 0, 0, Math.PI * 2); ctx.fill();
    if (!prop.opened) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.beginPath(); ctx.arc(0, 0, r * 1.28, 0, Math.PI * 2); ctx.fill();
    }
    // Chest base
    ctx.fillStyle = prop.opened ? '#78350f' : '#b45309';
    ctx.beginPath(); ctx.roundRect(-r * 0.86, -r * 0.22, r * 1.72, r * 0.98, r * 0.14); ctx.fill(); ctx.stroke();
    // Lid (open tilted back if opened!)
    ctx.fillStyle = prop.opened ? '#92400e' : '#d97706';
    if (prop.opened) {
      ctx.beginPath(); ctx.roundRect(-r * 0.86, -r * 0.92, r * 1.72, r * 0.52, r * 0.22); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(0, -r * 0.28, r * 0.42, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.roundRect(-r * 0.88, -r * 0.68, r * 1.76, r * 0.56, r * 0.24); ctx.fill(); ctx.stroke();
      // Gold bands + glowing keyhole lock
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-r * 0.62, -r * 0.66, r * 0.2, r * 1.38);
      ctx.fillRect(r * 0.42, -r * 0.66, r * 0.2, r * 1.38);
      ctx.beginPath(); ctx.roundRect(-r * 0.22, -r * 0.32, r * 0.44, r * 0.44, r * 0.1); ctx.fill(); ctx.stroke();
      drawPropLabel(ctx, prop.label || '🎁 WALK UP / KICK!', -r * 1.18, size, '#b45309');
    }
  }

  ctx.restore();
}

// 6 Expressive Befriendable Cartoon Animal Companions (Cyber Pup, Turbo Fox, Robo Owl, Mecha Panda, Mini Dragon, Star Llama!)
function drawAnimalCompanion(ctx, x, y, size, animal, time) {
  ctx.save();
  const sp = animal.species || 'pup';
  const lvl = animal.level || 1;
  const hover = (sp === 'owl' || sp === 'dragon')
    ? -size * (0.18 + Math.sin(time * 7 + (animal.bobOffset || 0)) * 0.08)
    : -Math.abs(Math.sin(time * (animal.tamed ? 9 : 5) + (animal.bobOffset || 0))) * size * 0.1;

  // Upgraded pets grow slightly bigger & prouder!
  const lvlScale = animal.tamed ? (1 + (lvl - 1) * 0.07) : 1.0;
  ctx.translate(x, y + hover);
  ctx.scale(lvlScale, lvlScale);

  const r = size * 0.34;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.4, size * 0.042);
  ctx.lineJoin = 'round';

  // Ground shadow + glowing team/wild halo
  ctx.fillStyle = 'rgba(2, 6, 23, 0.28)';
  ctx.beginPath(); ctx.ellipse(0, r * 1.08, r * 0.82, r * 0.2, 0, 0, Math.PI * 2); ctx.fill();

  const auraPulse = 1 + Math.sin(time * 6 + (animal.bobOffset || 0)) * 0.1;
  ctx.fillStyle = animal.tamed
    ? (lvl >= 3 ? 'rgba(250, 204, 21, 0.35)' : 'rgba(74, 222, 128, 0.32)')
    : 'rgba(244, 114, 182, 0.35)';
  ctx.beginPath(); ctx.arc(0, 0, r * 1.24 * auraPulse, 0, Math.PI * 2); ctx.fill();

  // Species-specific silhouette & cute-cool cartoon details!
  if (sp === 'pup') {
    // 🐶 Cyber Pup — cyan armor vest, floppy ears, bright golden visor collar!
    ctx.fillStyle = '#0284c7';
    ctx.beginPath(); ctx.ellipse(-r * 0.78, -r * 0.28, r * 0.26, r * 0.5, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.78, -r * 0.28, r * 0.26, r * 0.5, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-r * 0.74, -r * 0.68, r * 1.48, r * 1.42, r * 0.44); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.ellipse(0, r * 0.22, r * 0.52, r * 0.38, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-r * 0.58, r * 0.54, r * 1.16, r * 0.2);
  } else if (sp === 'fox') {
    // 🦊 Turbo Fox — sharp flame ears, bright orange coat, creamy cheeks!
    ctx.fillStyle = '#ea580c';
    ctx.beginPath(); ctx.moveTo(-r * 0.78, -r * 0.4); ctx.lineTo(-r * 0.62, -r * 1.22); ctx.lineTo(-r * 0.14, -r * 0.64); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.78, -r * 0.4); ctx.lineTo(r * 0.62, -r * 1.22); ctx.lineTo(r * 0.14, -r * 0.64); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.roundRect(-r * 0.78, -r * 0.68, r * 1.56, r * 1.38, r * 0.45); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath(); ctx.ellipse(0, r * 0.24, r * 0.64, r * 0.4, 0, 0, Math.PI * 2); ctx.fill();
  } else if (sp === 'owl') {
    // 🦉 Robo Owl — flapping purple neon wings, big golden eyes!
    const flap = Math.sin(time * 14 + (animal.bobOffset || 0)) * 0.42;
    ctx.fillStyle = '#7e22ce';
    ctx.save(); ctx.translate(-r * 0.72, 0); ctx.rotate(flap);
    ctx.beginPath(); ctx.ellipse(-r * 0.35, 0, r * 0.46, r * 0.24, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(r * 0.72, 0); ctx.rotate(-flap);
    ctx.beginPath(); ctx.ellipse(r * 0.35, 0, r * 0.46, r * 0.24, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#a855f7';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.78, r * 0.86, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(-r * 0.16, r * 0.04); ctx.lineTo(r * 0.16, r * 0.04); ctx.lineTo(0, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (sp === 'panda') {
    // 🐼 Mecha Panda — round black ears, white armor body, green headband!
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-r * 0.64, -r * 0.72, r * 0.32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.64, -r * 0.72, r * 0.32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.roundRect(-r * 0.84, -r * 0.7, r * 1.68, r * 1.48, r * 0.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(-r * 0.82, -r * 0.52, r * 1.64, r * 0.22);
    // Cute black panda eye patches
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.ellipse(-r * 0.34, -r * 0.08, r * 0.24, r * 0.2, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(r * 0.34, -r * 0.08, r * 0.24, r * 0.2, 0.2, 0, Math.PI * 2); ctx.fill();
  } else if (sp === 'dragon') {
    // 🐉 Mini Dragon — flapping crimson wings, gold horns & blazing belly!
    const flap = Math.sin(time * 12 + (animal.bobOffset || 0)) * 0.38;
    ctx.fillStyle = '#f97316';
    ctx.save(); ctx.translate(-r * 0.68, -r * 0.1); ctx.rotate(flap);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-r * 0.9, -r * 0.52); ctx.lineTo(-r * 0.68, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(r * 0.68, -r * 0.1); ctx.rotate(-flap);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.9, -r * 0.52); ctx.lineTo(r * 0.68, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    // Golden dragon horns
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(-r * 0.48, -r * 0.65); ctx.lineTo(-r * 0.68, -r * 1.24); ctx.lineTo(-r * 0.16, -r * 0.72); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.48, -r * 0.65); ctx.lineTo(r * 0.68, -r * 1.24); ctx.lineTo(r * 0.16, -r * 0.72); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(-r * 0.76, -r * 0.72, r * 1.52, r * 1.48, r * 0.42); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.ellipse(0, r * 0.3, r * 0.46, r * 0.36, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    // 🦙 Star Llama — tall pink/cyan fluffy neck & tall ears!
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.roundRect(-r * 0.48, -r * 1.38, r * 0.24, r * 0.52, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.24, -r * 1.38, r * 0.24, r * 0.52, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.roundRect(-r * 0.64, -r * 0.94, r * 1.28, r * 1.72, r * 0.4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-r * 0.62, r * 0.25, r * 1.24, r * 0.32);
  }

  // Friendly Bright Sparkly Eyes + Happy Smile!
  const eyeY = sp === 'pet_llama' ? -r * 0.34 : -r * 0.12;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-r * 0.32, eyeY, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(r * 0.32, eyeY, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#020617';
  ctx.beginPath(); ctx.arc(-r * 0.3, eyeY, r * 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(r * 0.3, eyeY, r * 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-r * 0.34, eyeY - r * 0.05, r * 0.04, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(r * 0.26, eyeY - r * 0.05, r * 0.04, 0, Math.PI * 2); ctx.fill();

  if (sp !== 'owl') {
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2, size * 0.032);
    ctx.beginPath(); ctx.arc(0, eyeY + r * 0.32, r * 0.18, 0.15, Math.PI - 0.15); ctx.stroke();
  }

  // Golden Crown on Upgraded Lv.3+ Companions!
  if (animal.tamed && lvl >= 3) {
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2, size * 0.03);
    const cy = sp === 'pet_llama' ? -r * 1.48 : -r * 0.96;
    ctx.beginPath();
    ctx.moveTo(-r * 0.34, cy + r * 0.16);
    ctx.lineTo(-r * 0.38, cy - r * 0.2);
    ctx.lineTo(-r * 0.14, cy);
    ctx.lineTo(0, cy - r * 0.28);
    ctx.lineTo(r * 0.14, cy);
    ctx.lineTo(r * 0.38, cy - r * 0.2);
    ctx.lineTo(r * 0.34, cy + r * 0.16);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Floating Pet / Wild Label!
  const topY = sp === 'pet_llama' ? -r * 1.72 : -r * 1.45;
  if (animal.tamed) {
    drawPropLabel(ctx, `${animal.emoji || '🐾'} Lv.${lvl}`, topY, Math.max(size, 44), lvl >= 3 ? '#ca8a04' : '#15803d', '#ffffff');
  } else {
    const shortName = ((animal.name && animal.name.split(' ')[1]) || animal.name || 'PET').toUpperCase();
    const wildTag = sp === 'dragon' ? '🐉 RARE DRAGON! ADOPT!' : `${animal.emoji || '🐾'} ADOPT ${shortName}!`;
    drawPropLabel(ctx, wildTag, topY, Math.max(size, 44), '#db2777', '#ffffff');
  }

  ctx.restore();
}

function drawProjectile(ctx, x, y, size, proj, time) {
  ctx.save();
  ctx.translate(x, y);
  const r = Math.max(9, size * 0.34);
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.2, r * 0.15);

  if (proj.kind === 'pet_shot') {
    // Sparkling Star-Bolt Fired by Your Friendly Animal Companions!
    ctx.rotate(time * 18);
    ctx.fillStyle = proj.color || '#38bdf8';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 === 0 ? r * 1.2 : r * 0.55;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'plasma') {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'shotgun') {
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'rocket') {
    ctx.fillStyle = 'rgba(249, 115, 22, 0.55)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.2, r * 0.22, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'minigun') {
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'saw') {
    ctx.rotate(time * 28);
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    const teeth = 8;
    for (let i = 0; i < teeth * 2; i++) {
      const rr = i % 2 === 0 ? r * 1.38 : r * 0.78;
      const a = (i * Math.PI) / teeth;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'railgun') {
    ctx.fillStyle = 'rgba(168, 85, 247, 0.55)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'cluster' || proj.kind === 'cluster_mini') {
    const sc = proj.kind === 'cluster_mini' ? 0.72 : 1.05;
    ctx.rotate(time * 16);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.arc(0, 0, r * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = Math.floor(time * 18) % 2 === 0 ? '#ef4444' : '#facc15';
    ctx.beginPath(); ctx.arc(0, 0, r * sc * 0.48, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'bfg') {
    const pulse = 1 + Math.sin(time * 24) * 0.14;
    ctx.fillStyle = 'rgba(74, 222, 128, 0.45)';
    ctx.beginPath(); ctx.arc(0, 0, r * 2.2 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.45 * pulse, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, r * 0.12);
    for (let k = 0; k < 4; k++) {
      const a = time * 12 + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8);
      ctx.lineTo(Math.cos(a + 0.35) * r * 1.9, Math.sin(a + 0.35) * r * 1.9);
      ctx.stroke();
    }
  } else if (proj.kind === 'mortar') {
    ctx.rotate(time * 12);
    const pulse = 1 + Math.sin(time * 22) * 0.12;
    ctx.fillStyle = proj.parried ? 'rgba(56, 189, 248, 0.55)' : 'rgba(249, 115, 22, 0.55)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.75 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = proj.parried ? '#38bdf8' : '#f97316';
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const rr = i % 2 === 0 ? r * 1.38 : r * 0.88;
      const a = (i * Math.PI) / 6;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'spit') {
    ctx.fillStyle = proj.parried ? '#38bdf8' : '#c084fc';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.2, r * 0.28, 0, Math.PI * 2); ctx.fill();
  } else {
    // Slow glowing enemy plasma orb (turns electric cyan when KICK-BOUNCED back!)
    const pulse = 1 + Math.sin(time * 16) * 0.1;
    ctx.fillStyle = proj.parried ? 'rgba(56, 189, 248, 0.45)' : 'rgba(239, 68, 68, 0.45)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.38 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = proj.parried ? '#38bdf8' : '#ef4444';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.98, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

// 3D Expanding Comic Explosion Shockwave Ring!
function drawShockwave(ctx, x, y, size, sw) {
  ctx.save();
  ctx.translate(x, y);
  const prog = 1 - Math.max(0, sw.life / sw.maxLife);
  const r = size * (0.28 + prog * 1.45);
  ctx.globalAlpha = Math.max(0, 1 - prog);
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(5, size * 0.14 * (1 - prog * 0.6));
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = sw.color || '#facc15';
  ctx.lineWidth = Math.max(3, size * 0.08 * (1 - prog * 0.6));
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  // Inner comic flash burst early in explosion!
  if (prog < 0.35) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// 8 Bold Serious-Sam-Style First-Person Comic Action Blaster Viewmodels (0.54x Hero Scale + Swap Raise + Minigun Heat Glow!)
function drawWeaponViewmodel(ctx, w, h, weaponId, recoil, walkBob, time, muzzleFlash, turboActive = false, equipAnim = 0, minigunHeat = 0) {
  ctx.save();
  const bobX = Math.cos(walkBob) * 8;
  const bobY = Math.abs(Math.sin(walkBob)) * 7;
  const kickY = recoil * 34;
  const swapY = Math.pow(Math.max(0, equipAnim), 1.6) * 115;
  const baseScale = 0.54;
  const kickScale = baseScale * (1 + recoil * 0.18);

  ctx.translate(w * 0.77 + bobX, h - 10 + bobY + kickY + swapY);
  ctx.rotate(equipAnim * 0.18 - recoil * 0.05);
  ctx.scale(kickScale, kickScale);

  if (turboActive) {
    ctx.fillStyle = `rgba(249, 115, 22, ${0.38 + Math.sin(time * 20) * 0.14})`;
    ctx.beginPath(); ctx.arc(0, -145, 146, 0, Math.PI * 2); ctx.fill();
  }

  if (muzzleFlash > 0) {
    ctx.save();
    ctx.translate(0, -225);
    ctx.rotate(time * 28);
    const spikes = 10;
    const outerR = (weaponId === 'bfg' ? 136 : weaponId === 'shotgun' || weaponId === 'rocket' ? 116 : 88) * muzzleFlash;
    const innerR = outerR * 0.44;
    ctx.fillStyle = weaponId === 'bfg' ? '#4ade80' : weaponId === 'plasma' || weaponId === 'railgun' ? '#38bdf8' : '#facc15';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const rr = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / spikes;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';

  if (weaponId === 'plasma') {
    ctx.fillStyle = '#0284c7';
    ctx.beginPath(); ctx.roundRect(-70, -150, 140, 165, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-56, -228, 38, 95, 14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(18, -228, 38, 95, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.roundRect(-36, -110, 72, 34, 10); ctx.fill(); ctx.stroke();
  } else if (weaponId === 'shotgun') {
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-62, -236, 56, 150, 18); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(6, -236, 56, 150, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#020617';
    ctx.beginPath(); ctx.arc(-34, -226, 18, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(34, -226, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(-78, -120, 156, 130, 26); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-74, -82, 148, 22);
  } else if (weaponId === 'rocket') {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.roundRect(-76, -196, 152, 210, 34); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.roundRect(-84, -214, 168, 36, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, -214, 48, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(0, -244, 18, Math.PI, 0); ctx.closePath(); ctx.fill();
  } else if (weaponId === 'minigun') {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-78, -130, 156, 145, 28); ctx.fill(); ctx.stroke();
    const spinOff = (time * (recoil > 0.05 || minigunHeat > 0.15 ? 40 : 6)) % 1;
    for (let b = -2; b <= 2; b++) {
      const bx = b * 24 + Math.sin(spinOff * Math.PI * 2 + b) * 6;
      ctx.fillStyle = minigunHeat > 0.35
        ? (b % 2 === 0 ? '#f97316' : '#facc15')
        : (b % 2 === 0 ? '#64748b' : '#94a3b8');
      ctx.beginPath(); ctx.roundRect(bx - 10, -244, 20, 132, 8); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.roundRect(-74, -184, 148, 28, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.roundRect(-48, -96, 96, 46, 12); ctx.fill(); ctx.stroke();
  } else if (weaponId === 'saw') {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.roundRect(-76, -152, 152, 165, 30); ctx.fill(); ctx.stroke();
    ctx.save();
    ctx.translate(0, -196);
    ctx.rotate(time * 18);
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const rr = i % 2 === 0 ? 68 : 44;
      const a = (i * Math.PI) / 8;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-62, -110, 124, 34, 10); ctx.fill(); ctx.stroke();
  } else if (weaponId === 'railgun') {
    ctx.fillStyle = '#4c1d95';
    ctx.beginPath(); ctx.roundRect(-66, -144, 132, 158, 26); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.roundRect(-58, -252, 26, 128, 10); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(32, -252, 26, 128, 10); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, -144); ctx.lineTo(-14, -182); ctx.lineTo(14, -214); ctx.lineTo(0, -248);
    ctx.stroke();
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
  } else if (weaponId === 'cluster') {
    ctx.fillStyle = '#ea580c';
    ctx.beginPath(); ctx.roundRect(-78, -162, 156, 175, 34); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.ellipse(0, -172, 66, 36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    [-26, 0, 26].forEach((bx) => {
      ctx.beginPath(); ctx.arc(bx, -172, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.font = '40px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('💣', 0, -76);
  } else {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-92, -196, 184, 212, 36); ctx.fill(); ctx.stroke();
    const glow = 0.72 + Math.sin(time * 14) * 0.28;
    ctx.fillStyle = `rgba(74, 222, 128, ${glow})`;
    ctx.beginPath(); ctx.arc(0, -142, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, -142, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.roundRect(-52, -234, 104, 42, 14); ctx.fill(); ctx.stroke();
  }

  ctx.restore();
}

// Jet-Boosted Rocket-Boot Power Kick! (Right-Click / X)
function drawSpringKick(ctx, w, h, kickAnim) {
  if (kickAnim <= 0) return;
  ctx.save();
  const k = Math.max(0, Math.min(1, kickAnim));
  const thrust = k > 0.72 ? 0.92 + 0.08 * Math.sin(((1 - k) / 0.28) * Math.PI) : Math.pow(k / 0.72, 1.25);
  const startX = w * 0.24;
  const startY = h + 45;
  const tipX = w * 0.48;
  const tipY = h * 0.54;
  const curX = startX + (tipX - startX) * thrust;
  const curY = startY + (tipY - startY) * thrust;

  if (thrust > 0.6) {
    ctx.save();
    ctx.translate(curX + 18, curY - 12);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.8)';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 4;
    const spikes = 10;
    const outerR = 84 * thrust;
    const innerR = 40 * thrust;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const rr = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / spikes;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = '#f97316'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(curX, curY); ctx.stroke();
  ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(startX, startY); ctx.lineTo(curX, curY); ctx.stroke();

  ctx.translate(curX, curY);
  ctx.rotate(-0.2 + thrust * 0.14);
  const sc = 0.74 + thrust * 0.42;
  ctx.scale(sc, sc);
  ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
  ctx.fillStyle = '#334155';
  ctx.beginPath(); ctx.roundRect(-58, -74, 116, 152, 34); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.roundRect(-44, -60, 88, 124, 24); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#facc15'; ctx.lineWidth = 6;
  for (let ty = -34; ty <= 44; ty += 26) {
    ctx.beginPath(); ctx.moveTo(-30, ty); ctx.lineTo(0, ty - 10); ctx.lineTo(30, ty); ctx.stroke();
  }
  ctx.fillStyle = '#38bdf8';
  ctx.strokeStyle = '#020617'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -14, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.font = '900 22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('⚡', 0, -13);

  ctx.restore();
}

window.CartoonArt = {
  TEX_SIZE,
  buildWallTextures,
  drawCartoonEnemy,
  drawBlockyCritter,
  drawAnimalCompanion,
  drawCartoonProp,
  drawProjectile,
  drawShockwave,
  drawWeaponViewmodel,
  drawSpringKick,
};

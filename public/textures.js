// Procedural HD Cartoon Texture & Sprite Factory v4 — Rounded, Seamless, Animated & Sleek!
const TEX_SIZE = 256;

function makeCanvas(w = TEX_SIZE, h = TEX_SIZE) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function outlineRect(ctx, x, y, w, h, fill, stroke = '#1e1b4b', lw = 6) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.strokeRect(x + lw / 2, y + lw / 2, w - lw, h - lw);
}

// Dynamic Stage 2 Toybox "Build-the-Giggle-Gate" texture builder!
function paintToyFaceGate(c, parts = { eyes: false, nose: false, smile: false }) {
  const ctx = c.getContext('2d');
  const rainbow = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#c084fc'];
  rainbow.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(0, i * (256 / 6), 256, 256 / 6 + 2);
  });

  // Big rounded cartoon toy head in center
  ctx.fillStyle = '#fef08a';
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(128, 124, 84, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (parts.eyes) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(96, 100, 23, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(160, 100, 23, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(101, 100, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(165, 100, 9, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(96, 100, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(160, 100, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  if (parts.nose) {
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(128, 132, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.arc(122, 126, 5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(128, 132, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  if (parts.smile) {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath(); ctx.arc(128, 148, 40, 0.1 * Math.PI, 0.9 * Math.PI); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else {
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(128, 152, 34, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath(); ctx.roundRect(24, 212, 208, 32, 12); ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.font = '900 20px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BUILD MY FACE!', 128, 235);
}

// Seamless, flowing, less-boxy cartoon wall textures (no rigid vertical square box borders!)
function buildWallTextures() {
  const textures = {};

  // 1: Seamless Candy Frosting Garden Wall (flowing scalloped icing + rounded pastel arches)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#fbcfe8');
    grad.addColorStop(1, '#f472b6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Soft rounded candy arches (tile seamlessly!)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.arc(128, 256, 92, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(128, 256, 92, Math.PI, 0);
    ctx.stroke();

    // Flowing cream frosting waves along top (seamless across tile edges!)
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(256, 0); ctx.lineTo(256, 54);
    for (let x = 256; x >= 0; x -= 64) {
      ctx.quadraticCurveTo(x - 32, 92, x - 64, 54);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 5; ctx.stroke();

    // Rounded sprinkles
    const colors = ['#ef4444', '#3b82f6', '#22c55e', '#facc15', '#a855f7'];
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.roundRect(16 + ((i * 41) % 214), 12 + ((i * 17) % 30), 16, 7, 4);
      ctx.fill();
    }
    // Cute flower bushes along bottom
    ctx.fillStyle = '#86efac';
    for (let x = 0; x <= 256; x += 64) {
      ctx.beginPath(); ctx.arc(x, 252, 28, Math.PI, 0); ctx.fill();
    }
    textures[1] = c;
  }

  // 2: Seamless Mint Swirl Candy Pillar / Garden Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#a7f3d0');
    grad.addColorStop(1, '#34d399');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Gentle diagonal pastel ribbons
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    for (let x = -256; x < 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + 26, 0);
      ctx.lineTo(x + 154, 256); ctx.lineTo(x + 128, 256);
      ctx.closePath();
      ctx.fill();
    }
    // Round peppermint candy medallion
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(128, 128, 52, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#fb7185';
    for (let a = 0; a < 6; a++) {
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.arc(128, 128, 44, a * Math.PI / 3, a * Math.PI / 3 + 0.45);
      ctx.closePath();
      ctx.fill();
    }
    textures[2] = c;
  }

  // 3: Playful Rounded Toybox Castle Wall (colorful rounded cushions & scalloped pennant flags!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#93c5fd');
    grad.addColorStop(1, '#3b82f6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Rounded toy blocks with soft gaps (not harsh square outlines!)
    const cols = ['#fb7185', '#facc15', '#4ade80', '#c084fc'];
    for (let row = 0; row < 3; row++) {
      const y = 78 + row * 56;
      for (let col = 0; col < 2; col++) {
        const x = 10 + col * 124;
        ctx.fillStyle = cols[(row + col) % cols.length];
        ctx.beginPath(); ctx.roundRect(x, y, 112, 46, 16); ctx.fill();
        ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.38)';
        ctx.beginPath(); ctx.roundRect(x + 12, y + 7, 88, 10, 5); ctx.fill();
      }
    }
    // Festive triangle party bunting along the top!
    const flags = ['#ef4444', '#facc15', '#22c55e', '#f472b6'];
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = flags[i];
      ctx.beginPath();
      ctx.moveTo(i * 64, 0); ctx.lineTo((i + 1) * 64, 0); ctx.lineTo(i * 64 + 32, 56);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 4; ctx.stroke();
    }
    textures[3] = c;
  }

  // 4: Sunny Rounded Playroom Wood & Smiley Cloud Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(1, '#fbbf24');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(217, 119, 6, 0.35)'; ctx.lineWidth = 4;
    for (let y = 44; y < 250; y += 44) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    }
    // Cheerful sky-blue smiley badge
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(128, 128, 62, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(106, 118, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(150, 118, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(128, 134, 22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    textures[4] = c;
  }

  // 5: Seamless Sculpted Swiss-Cheese Crater Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(1, '#facc15');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const holes = [[58, 64, 28], [186, 70, 34], [124, 152, 38], [48, 202, 22], [206, 198, 26]];
    holes.forEach(([x, y, r]) => {
      ctx.fillStyle = '#eab308';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ca8a04';
      ctx.beginPath(); ctx.arc(x + 5, y + 5, r * 0.72, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    });
    textures[5] = c;
  }

  // 6: Seamless Space Circus Starlight Tent Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#a855f7' : '#f472b6';
      ctx.fillRect(i * 64, 0, 64, 256);
    }
    // Glowing curved ribbon banner
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, 102, 256, 52);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, 102); ctx.lineTo(256, 102); ctx.moveTo(0, 154); ctx.lineTo(256, 154); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.font = '900 34px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★ CIRCUS ★', 128, 140);
    // Scalloped gold valance at top
    ctx.fillStyle = '#fde047';
    for (let x = 0; x <= 256; x += 64) {
      ctx.beginPath(); ctx.arc(x + 32, 0, 32, 0, Math.PI); ctx.fill();
      ctx.stroke();
    }
    textures[6] = c;
  }

  // 7: Locked Rainbow Padlock Puzzle Gate
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const rainbow = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#c084fc'];
    rainbow.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * (256 / 6), 256, 256 / 6 + 2);
    });
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.arc(128, 102, 38, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(128, 102, 38, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.roundRect(74, 102, 108, 90, 20); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(128, 140, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(121, 146, 14, 26);
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.roundRect(28, 206, 200, 34, 12); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 22px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SOLVE PUZZLE!', 128, 231);
    textures[7] = c;
  }

  // 12: Stage 2 Dynamic "Build-the-Giggle-Gate" Wall
  {
    const c = makeCanvas();
    paintToyFaceGate(c, { eyes: false, nose: false, smile: false });
    textures[12] = c;
  }

  // 8: Stage 1 Puzzle Signboard Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fbcfe8'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.roundRect(18, 18, 220, 220, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#db2777';
    ctx.font = '900 26px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HIT IN ORDER!', 128, 64);
    const cols = ['#ef4444', '#facc15', '#3b82f6'];
    const labels = ['1', '2', '3'];
    cols.forEach((col, i) => {
      const cx = 56 + i * 72;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(cx, 132, 27, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6; ctx.stroke();
      ctx.fillStyle = i === 1 ? '#1e1b4b' : '#ffffff';
      ctx.font = '900 28px "Trebuchet MS", sans-serif';
      ctx.fillText(labels[i], cx, 142);
    });
    ctx.fillStyle = '#1e1b4b';
    ctx.font = '900 23px "Trebuchet MS", sans-serif';
    ctx.fillText('RED → YEL → BLU', 128, 206);
    textures[8] = c;
  }

  // 9: Stage 2 Puzzle Signboard Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#93c5fd'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.roundRect(18, 18, 220, 220, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2563eb';
    ctx.font = '900 25px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('BUILD THE FACE!', 128, 64);
    ctx.font = '48px sans-serif';
    ctx.fillText('👀 🔴 😄', 128, 142);
    ctx.fillStyle = '#16a34a';
    ctx.font = '900 23px "Trebuchet MS", sans-serif';
    ctx.fillText('HIT ANY ORDER!', 128, 206);
    textures[9] = c;
  }

  // 10: Stage 3 Puzzle Signboard Wall
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#a855f7'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.roundRect(18, 18, 220, 220, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '900 23px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('MATCH ALIEN CODE!', 128, 64);
    ctx.font = '48px sans-serif';
    ctx.fillText('🦆 🍕 ⭐', 128, 142);
    ctx.fillStyle = '#86efac';
    ctx.font = '900 23px "Trebuchet MS", sans-serif';
    ctx.fillText('SHOOT TO FLIP!', 128, 206);
    textures[10] = c;
  }

  // 11: Big Friendly Arrow Signpost pointing LEFT toward the Gate
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#bbf7d0'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(222, 98); ctx.lineTo(108, 98); ctx.lineTo(108, 56);
    ctx.lineTo(34, 128); ctx.lineTo(108, 200); ctx.lineTo(108, 158); ctx.lineTo(222, 158);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = '#1e1b4b'; ctx.font = '900 26px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('GATE!', 152, 138);
    textures[11] = c;
  }

  // 13: Layer-2 Cloud Candy Sky-Deck Railing (Transparent Upper Half = Open Sky Lookout!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    // Lower half: puffy cloud rail + pastel candy balusters!
    ctx.fillStyle = '#fffbeb';
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(0, 148, 256, 26, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f9a8d4';
    for (let x = 22; x < 256; x += 64) {
      ctx.beginPath(); ctx.roundRect(x, 174, 24, 62, 8); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 224, 256, 32);
    ctx.strokeRect(-4, 224, 264, 34);
    textures[13] = c;
  }

  // 14: Layer-2 Toybox Castle Sky Battlement Railing (Transparent Upper Half!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6;
    // Castle crenellations!
    for (let x = 8; x < 256; x += 84) {
      ctx.beginPath(); ctx.roundRect(x, 124, 52, 40, 10); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 160, 256, 96);
    ctx.beginPath(); ctx.moveTo(0, 160); ctx.lineTo(256, 160); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(128, 208, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    textures[14] = c;
  }

  // 15: Layer-2 Cheese Moon Star-Ring Space Railing (Transparent Upper Half!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6;
    // Neon glowing rail bar
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(0, 142, 256, 22, 10); ctx.fill(); ctx.stroke();
    // Translucent cyan star-glass panes!
    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.fillRect(0, 164, 256, 62);
    ctx.fillStyle = '#a855f7';
    for (let x = 18; x < 256; x += 80) {
      ctx.fillRect(x, 164, 22, 62); ctx.strokeRect(x, 164, 22, 62);
    }
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, 224, 256, 32);
    ctx.beginPath(); ctx.moveTo(0, 224); ctx.lineTo(256, 224); ctx.stroke();
    textures[15] = c;
  }

  return textures;
}

// Draw rich cartoon enemies
function drawCartoonEnemy(ctx, x, y, size, enemy, time) {
  ctx.save();

  const bubbleLift = enemy.bubbleTimer > 0 ? -size * (0.28 + Math.sin(time * 8) * 0.05) : 0;
  const cheerLift = (enemy.cheered && !enemy.isBoss) ? -enemy.cheerFloat * size * 0.55 : 0;
  const slipRot = enemy.slipTimer > 0 ? Math.sin(time * 24) * 0.9 : 0;

  ctx.translate(x, y + bubbleLift + cheerLift);

  const shrinkMult = enemy.shrinkTimer > 0 ? 0.52 : 1.0;
  const bounce = Math.sin(time * (enemy.discoTimer > 0 || enemy.cheered ? 14 : 7) + enemy.bobOffset) * 0.07;
  let scaleX = (1 + bounce) * shrinkMult;
  let scaleY = (1 - bounce) * shrinkMult;

  if (enemy.hitFlash > 0) {
    scaleX *= 1.24;
    scaleY *= 0.76;
  }
  if (enemy.discoTimer > 0 || (enemy.cheered && enemy.isBoss)) {
    ctx.rotate(Math.sin(time * 16) * 0.24);
  } else if (enemy.dizzyTimer > 0) {
    ctx.rotate(Math.sin(time * 12) * 0.35);
  } else if (slipRot) {
    ctx.rotate(slipRot);
  }
  ctx.scale(scaleX, scaleY);

  const r = size * 0.38;
  const happy = enemy.cheered;

  if (happy && !enemy.isBoss) {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(2, size * 0.025);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.quadraticCurveTo(r * 0.2, -r * 1.4, 0, -r * 1.8); ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.ellipse(0, -r * 2.15, r * 0.42, r * 0.52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.arc(-r * 0.14, -r * 2.3, r * 0.11, 0, Math.PI * 2); ctx.fill();
  }

  if (bubbleLift === 0 && cheerLift === 0) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, r * 1.08, r * 0.85, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (enemy.discoTimer > 0 || (happy && enemy.isBoss)) {
    const discoCols = ['rgba(244,114,182,0.3)', 'rgba(250,204,21,0.3)', 'rgba(56,189,248,0.3)', 'rgba(74,222,128,0.3)'];
    ctx.fillStyle = discoCols[Math.floor(time * 9) % discoCols.length];
    ctx.beginPath();
    ctx.ellipse(0, r * 1.05, r * 1.25, r * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  let bodyColor = enemy.color || '#a855f7';
  if (enemy.discoTimer > 0 || (happy && enemy.isBoss)) {
    const discoPalette = ['#f472b6', '#facc15', '#38bdf8', '#4ade80', '#c084fc'];
    bodyColor = discoPalette[Math.floor(time * 10) % discoPalette.length];
  } else if (enemy.hitFlash > 0) {
    bodyColor = '#ffffff';
  }

  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = Math.max(2.5, size * 0.045);

  if (enemy.kind === 'gumdrop' || enemy.kind === 'sprout') {
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(-r, r * 0.85);
    ctx.quadraticCurveTo(-r * 1.05, -r * 0.9, 0, -r);
    ctx.quadraticCurveTo(r * 1.05, -r * 0.9, r, r * 0.85);
    ctx.quadraticCurveTo(0, r * 1.05, -r, r * 0.85);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.ellipse(-r * 0.38, -r * 0.38, r * 0.18, r * 0.32, -0.4, 0, Math.PI * 2); ctx.fill();
    // Cute poppable polka-dot party hat!
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-r * 0.42, -r * 0.88);
      ctx.lineTo(0, -r * 1.56);
      ctx.lineTo(r * 0.42, -r * 0.88);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(0, -r * 1.58, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (enemy.kind === 'lemonbot') {
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(-r * 0.88, -r * 0.85, r * 1.76, r * 1.65, r * 0.45);
    ctx.fill(); ctx.stroke();
    if (!enemy.hatPopped) {
      ctx.beginPath(); ctx.moveTo(0, -r * 0.85); ctx.lineTo(0, -r * 1.32); ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(0, -r * 1.35, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      // Silly tiny cartoon spring-sparks where the antenna popped off!
      ctx.strokeStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(-r * 0.12, -r * 0.88); ctx.lineTo(-r * 0.24, -r * 1.15);
      ctx.moveTo(r * 0.12, -r * 0.88); ctx.lineTo(r * 0.24, -r * 1.15); ctx.stroke();
      ctx.strokeStyle = '#1e1b4b';
    }
    ctx.fillStyle = '#64748b';
    const kick = enemy.bubbleTimer > 0 ? Math.sin(time * 24) * r * 0.18 : 0;
    ctx.beginPath(); ctx.roundRect(-r * 0.6, r * 0.78 + kick, r * 0.4, r * 0.24, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.2, r * 0.78 - kick, r * 0.4, r * 0.24, r * 0.1); ctx.fill(); ctx.stroke();
  } else if (enemy.kind === 'penguin') {
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.88, r * 1.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(0, r * 0.15, r * 0.58, r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fb923c';
    ctx.beginPath(); ctx.moveTo(-r * 0.2, r * 0.02); ctx.lineTo(r * 0.2, r * 0.02); ctx.lineTo(0, r * 0.26); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Dapper poppable top hat!
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath(); ctx.roundRect(-r * 0.58, -r * 1.04, r * 1.16, r * 0.18, r * 0.08); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-r * 0.36, -r * 1.54, r * 0.72, r * 0.54, r * 0.1); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-r * 0.34, -r * 1.16, r * 0.68, r * 0.14);
    }
  } else if (enemy.kind === 'jackbox') {
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(-r * 0.75, r * 0.18, r * 1.5, r * 0.78, r * 0.22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.arc(0, -r * 0.35, r * 0.65, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.72); ctx.lineTo(0, -r * 1.42); ctx.lineTo(r * 0.6, -r * 0.72); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(0, -r * 1.44, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (enemy.kind === 'boss') {
    ctx.fillStyle = '#22c55e';
    [[-0.55, -0.5], [0.55, -0.5], [0, -0.78], [-0.3, -0.7], [0.3, -0.7]].forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.arc(ox * r, oy * r, r * 0.48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(-r * 0.86, -r * 0.45, r * 1.72, r * 1.38, r * 0.42);
    ctx.fill(); ctx.stroke();
    if (enemy.bossPhase >= 3 || happy) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.roundRect(-r * 0.82, r * 0.42, r * 1.64, r * 0.48, r * 0.16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      [-0.5, 0, 0.5].forEach((px) => {
        ctx.beginPath(); ctx.arc(px * r, r * 0.66, r * 0.13, 0, Math.PI * 2); ctx.fill();
      });
    }
    ctx.save();
    ctx.translate(0, -r * 1.18 + Math.sin(time * (enemy.bossPhase >= 2 ? 16 : 8)) * r * 0.08);
    ctx.rotate(Math.sin(time * (enemy.bossPhase >= 2 ? 14 : 5)) * 0.2);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, r * 0.2);
    ctx.lineTo(-r * 0.55, -r * 0.3);
    ctx.lineTo(-r * 0.2, -r * 0.05);
    ctx.lineTo(0, -r * 0.42);
    ctx.lineTo(r * 0.2, -r * 0.05);
    ctx.lineTo(r * 0.55, -r * 0.3);
    ctx.lineTo(r * 0.5, r * 0.2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  } else {
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (!enemy.hatPopped) {
      ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.8); ctx.lineTo(-r * 0.65, -r * 1.28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.4, -r * 0.8); ctx.lineTo(r * 0.65, -r * 1.28); ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(-r * 0.65, -r * 1.28, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(r * 0.65, -r * 1.28, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }

  const eyeY = enemy.kind === 'jackbox' ? -r * 0.42 : -r * 0.12;
  const eyeSep = r * 0.34;
  const stunnedLowHp = !happy && enemy.hp <= enemy.maxHp * 0.5;
  const eyeR = r * (stunnedLowHp ? 0.26 : 0.22);

  if (happy && enemy.isBoss) {
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.roundRect(-eyeSep - eyeR, eyeY - eyeR * 0.8, eyeR * 2.1, eyeR * 1.5, eyeR * 0.3); ctx.fill();
    ctx.beginPath(); ctx.roundRect(eyeSep - eyeR * 1.1, eyeY - eyeR * 0.8, eyeR * 2.1, eyeR * 1.5, eyeR * 0.3); ctx.fill();
    ctx.fillRect(-eyeSep, eyeY - eyeR * 0.2, eyeSep * 2, eyeR * 0.4);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-eyeSep, eyeY, eyeR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(eyeSep, eyeY, eyeR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#1e1b4b';
    const pupilShift = (enemy.bubbleTimer > 0 || enemy.dizzyTimer > 0) ? Math.sin(time * 18) * eyeR * 0.35 : 0;
    const pupilR = stunnedLowHp ? eyeR * 0.34 : eyeR * 0.45;
    ctx.beginPath(); ctx.arc(-eyeSep + pupilShift, eyeY, pupilR, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeSep - pupilShift, eyeY, pupilR, 0, Math.PI * 2); ctx.fill();
  }

  // Visible cartoon damage tell: animated forehead sweat-drop when <= 50% HP!
  if (stunnedLowHp) {
    const swDrop = Math.sin(time * 10) * r * 0.08;
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(1.8, size * 0.025);
    ctx.beginPath();
    ctx.moveTo(r * 0.72, eyeY - r * 0.56 + swDrop);
    ctx.quadraticCurveTo(r * 0.9, eyeY - r * 0.22 + swDrop, r * 0.72, eyeY - r * 0.14 + swDrop);
    ctx.quadraticCurveTo(r * 0.54, eyeY - r * 0.22 + swDrop, r * 0.72, eyeY - r * 0.56 + swDrop);
    ctx.fill(); ctx.stroke();
    ctx.lineWidth = Math.max(2.5, size * 0.045);
  }

  if (happy) {
    ctx.fillStyle = 'rgba(244, 114, 182, 0.72)';
    ctx.beginPath(); ctx.arc(-eyeSep * 1.35, eyeY + r * 0.3, r * 0.17, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeSep * 1.35, eyeY + r * 0.3, r * 0.17, 0, Math.PI * 2); ctx.fill();
  }

  if (!happy && enemy.discoTimer <= 0 && enemy.frostedTimer <= 0 && !stunnedLowHp) {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(2.5, size * 0.05);
    ctx.beginPath();
    ctx.moveTo(-eyeSep - eyeR * 1.1, eyeY - eyeR * 1.15);
    ctx.lineTo(-eyeSep + eyeR * 0.7, eyeY - eyeR * 0.6);
    ctx.moveTo(eyeSep + eyeR * 1.1, eyeY - eyeR * 1.15);
    ctx.lineTo(eyeSep - eyeR * 0.7, eyeY - eyeR * 0.6);
    ctx.stroke();
  }

  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = Math.max(2.5, size * 0.042);
  ctx.beginPath();
  if (happy || enemy.discoTimer > 0 || enemy.hitFlash > 0) {
    ctx.fillStyle = '#fb7185';
    ctx.arc(0, eyeY + r * 0.42, r * 0.3, 0, Math.PI);
    ctx.fill(); ctx.stroke();
  } else if (stunnedLowHp) {
    // Surprised cartoon "O" mouth when almost cheered!
    ctx.fillStyle = '#fb7185';
    ctx.ellipse(0, eyeY + r * 0.52, r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else {
    ctx.arc(0, eyeY + r * 0.62, r * 0.26, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  if (enemy.frostedTimer > 0 && !happy) {
    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = Math.max(2, size * 0.025);
    ctx.beginPath();
    ctx.arc(-eyeSep, eyeY, r * 0.35, 0, Math.PI * 2);
    ctx.arc(eyeSep, eyeY, r * 0.35, 0, Math.PI * 2);
    ctx.arc(0, eyeY + r * 0.08, r * 0.34, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }

  if (enemy.bubbleTimer > 0 && !happy) {
    ctx.fillStyle = 'rgba(125, 211, 252, 0.38)';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(3, size * 0.045);
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.36 + Math.sin(time * 12) * 3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.beginPath(); ctx.ellipse(-r * 0.55, -r * 0.55, r * 0.3, r * 0.16, -0.7, 0, Math.PI * 2); ctx.fill();
  }

  if (enemy.dizzyTimer > 0 || enemy.discoTimer > 0 || (happy && enemy.isBoss)) {
    for (let i = 0; i < 3; i++) {
      const ang = time * 6.5 + (i * Math.PI * 2) / 3;
      const sx = Math.cos(ang) * r * 0.95;
      const sy = -r * 1.2 + Math.sin(ang) * r * 0.22;
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#f472b6';
      ctx.font = `bold ${Math.max(12, Math.floor(size * 0.2))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(enemy.discoTimer > 0 || happy ? '🎵' : '★', sx, sy);
    }
  }

  if (!happy && enemy.kind !== 'boss' && enemy.hp < enemy.maxHp) {
    const bw = r * 1.5;
    const bh = Math.max(5, size * 0.07);
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(-bw / 2 - 2, -r * 1.5 - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-bw / 2, -r * 1.5, bw, bh);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(-bw / 2, -r * 1.5, bw * Math.max(0, enemy.hp / enemy.maxHp), bh);
  }

  ctx.restore();
}

// Soft-Beveled Cartoon Critters (Minecraft charm + rounded plush cartoon silhouettes — much less boxy!)
function drawBlockyCritter(ctx, x, y, size, critter, time) {
  ctx.save();

  const bubbleLift = critter.bubbleTimer > 0 ? -size * (0.28 + Math.sin(time * 8) * 0.05) : 0;
  const cheerLift = critter.cheered ? -critter.cheerFloat * size * 0.55 : 0;
  const beeHover = critter.kind === 'bee' && !critter.cheered ? -size * (0.22 + Math.sin(time * 9 + critter.bobOffset) * 0.08) : 0;
  const leapLift = critter.leapAir > 0 ? -Math.sin(critter.leapAir * Math.PI) * size * 0.34 : 0;
  const hop = !critter.cheered && critter.kind !== 'bee' ? -Math.abs(Math.sin(time * (critter.critterAggro ? 11 : 5) + critter.bobOffset)) * size * 0.09 : 0;

  ctx.translate(x, y + bubbleLift + cheerLift + beeHover + leapLift + hop);

  const shrinkMult = critter.shrinkTimer > 0 ? 0.52 : 1.0;
  const puffMult = critter.sneezeWindup > 0 ? 1 + Math.max(0, 1.25 - critter.sneezeWindup) * 0.32 : 1.0;
  let scaleX = shrinkMult * puffMult;
  let scaleY = shrinkMult * (critter.hitFlash > 0 ? 0.78 : 1) * puffMult;
  if (critter.hitFlash > 0) scaleX *= 1.22;

  if (critter.discoTimer > 0) ctx.rotate(Math.sin(time * 16) * 0.22);
  else if (critter.dizzyTimer > 0) ctx.rotate(Math.sin(time * 12) * 0.32);
  else if (critter.slipTimer > 0) ctx.rotate(Math.sin(time * 24) * 0.85);
  ctx.scale(scaleX, scaleY);

  const r = size * 0.36;
  const happy = critter.cheered;
  const aggro = critter.critterAggro && !happy;
  const lw = Math.max(2.5, size * 0.042);

  if (happy) {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(2, size * 0.024);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(0, -r * 1.75); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.ellipse(0, -r * 2.08, r * 0.38, r * 0.48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = `${Math.max(13, Math.floor(size * 0.24))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('❤️', -r * 0.8, -r * 1.1 + Math.sin(time * 7) * 6);
    ctx.fillText('❤️', r * 0.8, -r * 1.3 - Math.sin(time * 7) * 6);
  }

  // Soft elliptical shadow anchored firmly to the grass!
  if (bubbleLift === 0 && cheerLift === 0) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.98 - beeHover, r * 0.88, r * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';

  const flashWhite = critter.hitFlash > 0 || (critter.sneezeWindup > 0 && Math.floor(time * 18) % 2 === 0);
  const discoCol = ['#f472b6', '#facc15', '#38bdf8', '#4ade80', '#c084fc'][Math.floor(time * 10) % 5];
  const legSwing = Math.sin(time * (aggro ? 18 : 8) + critter.bobOffset) * r * 0.14;

  // Plush rounded cartoon-voxel helper (soft rounded corners + subtle top shine!)
  function plushBlock(bx, by, bw, bh, fill, rad = 0.26) {
    const cr = Math.min(bw, bh) * rad;
    ctx.fillStyle = flashWhite ? '#ffffff' : (critter.discoTimer > 0 ? discoCol : fill);
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, cr);
    ctx.fill();
    ctx.stroke();
  }

  let eyeY = -r * 0.16;
  let eyeSep = r * 0.36;

  if (critter.kind === 'pig') {
    // Soft plush Cartoon Piggy with floppy ears & curly tail!
    plushBlock(-r * 0.72, r * 0.44 + legSwing, r * 0.36, r * 0.48, '#f472b6', 0.35);
    plushBlock(r * 0.36, r * 0.44 - legSwing, r * 0.36, r * 0.48, '#f472b6', 0.35);
    plushBlock(-r * 0.86, -r * 0.32, r * 1.72, r * 0.88, '#f9a8d4', 0.35);
    // Floppy rounded ears!
    plushBlock(-r * 0.84, -r * 0.92, r * 0.38, r * 0.36, '#f472b6', 0.45);
    plushBlock(r * 0.46, -r * 0.92, r * 0.38, r * 0.36, '#f472b6', 0.45);
    plushBlock(-r * 0.74, -r * 0.82, r * 1.48, r * 1.12, '#fbcfe8', 0.32);
    plushBlock(-r * 0.38, -r * 0.08, r * 0.76, r * 0.42, '#f472b6', 0.42);
    ctx.fillStyle = '#831843';
    ctx.beginPath(); ctx.ellipse(-r * 0.16, r * 0.13, r * 0.08, r * 0.1, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(r * 0.16, r * 0.13, r * 0.08, r * 0.1, 0, 0, Math.PI * 2); ctx.fill();
    eyeY = -r * 0.34;
    eyeSep = r * 0.4;
  } else if (critter.kind === 'bee') {
    const wingFlap = Math.sin(time * 36) * r * 0.25;
    ctx.fillStyle = 'rgba(224, 242, 254, 0.88)';
    ctx.beginPath(); ctx.ellipse(-r * 0.72, -r * 0.76 + wingFlap, r * 0.44, r * 0.26, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.72, -r * 0.76 - wingFlap, r * 0.44, r * 0.26, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    plushBlock(-r * 0.82, -r * 0.6, r * 1.64, r * 1.2, '#facc15', 0.42);
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.roundRect(-r * 0.72, -r * 0.56, r * 0.26, r * 1.12, r * 0.1); ctx.fill();
    ctx.beginPath(); ctx.roundRect(r * 0.46, -r * 0.56, r * 0.26, r * 1.12, r * 0.1); ctx.fill();
    eyeY = -r * 0.12;
    eyeSep = r * 0.32;
  } else if (critter.kind === 'wolf') {
    plushBlock(-r * 0.7, r * 0.42 + legSwing, r * 0.34, r * 0.5, '#94a3b8', 0.35);
    plushBlock(r * 0.36, r * 0.42 - legSwing, r * 0.34, r * 0.5, '#94a3b8', 0.35);
    plushBlock(-r * 0.82, -r * 0.26, r * 1.64, r * 0.8, '#cbd5e1', 0.35);
    plushBlock(-r * 0.7, -r * 1.14, r * 0.34, r * 0.42, '#64748b', 0.4);
    plushBlock(r * 0.36, -r * 1.14, r * 0.34, r * 0.42, '#64748b', 0.4);
    plushBlock(-r * 0.74, -r * 0.82, r * 1.48, r * 1.08, '#e2e8f0', 0.32);
    if (happy) plushBlock(-r * 0.76, r * 0.22, r * 1.52, r * 0.22, '#ef4444', 0.4);
    plushBlock(-r * 0.32, -r * 0.05, r * 0.64, r * 0.38, '#94a3b8', 0.38);
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.ellipse(0, r * 0.06, r * 0.15, r * 0.1, 0, 0, Math.PI * 2); ctx.fill();
    eyeY = -r * 0.36;
    eyeSep = r * 0.4;
  } else if (critter.kind === 'spider') {
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 3; i++) {
        const w = Math.sin(time * 18 + i * 1.4) * r * 0.15;
        ctx.strokeStyle = '#1e1b4b';
        ctx.lineWidth = Math.max(3.5, size * 0.055);
        ctx.beginPath();
        ctx.moveTo(side * r * 0.58, -r * 0.1 + i * r * 0.22);
        ctx.quadraticCurveTo(side * r * 0.98, -r * 0.2 + i * r * 0.2, side * r * 1.24, r * 0.16 + i * r * 0.24 + w);
        ctx.stroke();
      }
    }
    ctx.lineWidth = lw;
    plushBlock(-r * 0.84, -r * 0.48, r * 1.68, r * 1.0, '#5b21b6', 0.42);
    plushBlock(-r * 0.66, -r * 0.64, r * 1.32, r * 0.94, '#7c3aed', 0.42);
    eyeY = -r * 0.2;
    eyeSep = r * 0.34;
  } else if (critter.kind === 'llama') {
    plushBlock(-r * 0.64, r * 0.4 + legSwing, r * 0.32, r * 0.54, '#fde68a', 0.35);
    plushBlock(r * 0.32, r * 0.4 - legSwing, r * 0.32, r * 0.54, '#fde68a', 0.35);
    plushBlock(-r * 0.78, -r * 0.18, r * 1.56, r * 0.72, '#fef3c7', 0.35);
    plushBlock(-r * 0.72, -r * 0.14, r * 1.44, r * 0.44, '#a855f7', 0.3);
    plushBlock(-r * 0.44, -r * 1.12, r * 0.88, r * 1.05, '#fef3c7', 0.34);
    plushBlock(-r * 0.42, -r * 1.5, r * 0.26, r * 0.42, '#fde68a', 0.45);
    plushBlock(r * 0.16, -r * 1.5, r * 0.26, r * 0.42, '#fde68a', 0.45);
    ctx.fillStyle = 'rgba(125, 211, 252, 0.28)';
    ctx.beginPath(); ctx.arc(0, -r * 0.78, r * 0.66, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    eyeY = -r * 0.84;
    eyeSep = r * 0.24;
  } else {
    plushBlock(-r * 0.64, r * 0.44 + legSwing, r * 0.46, r * 0.48, '#16a34a', 0.35);
    plushBlock(r * 0.18, r * 0.44 - legSwing, r * 0.46, r * 0.48, '#16a34a', 0.35);
    plushBlock(-r * 0.54, -r * 0.24, r * 1.08, r * 0.78, '#22c55e', 0.32);
    plushBlock(-r * 0.72, -r * 1.08, r * 1.44, r * 0.94, '#4ade80', 0.32);
    ctx.fillStyle = '#1e1b4b';
    if (!happy) {
      ctx.beginPath(); ctx.roundRect(-r * 0.22, -r * 0.56, r * 0.44, r * 0.22, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-r * 0.36, -r * 0.42, r * 0.2, r * 0.24, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(r * 0.16, -r * 0.42, r * 0.2, r * 0.24, 4); ctx.fill();
    } else {
      ctx.fillStyle = '#fb7185';
      ctx.beginPath(); ctx.arc(0, -r * 0.44, r * 0.26, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    if (critter.sneezeWindup > 0) {
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath(); ctx.arc(r * 0.26, -r * 0.44, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    eyeY = -r * 0.76;
    eyeSep = r * 0.34;
  }

  // Cute rounded-square cartoon eyes (turn glowing red when aggroed!)
  const eSize = r * 0.28;
  ctx.fillStyle = aggro ? '#ef4444' : '#ffffff';
  ctx.beginPath(); ctx.roundRect(-eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize, eSize * 0.32); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize, eSize * 0.32); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath(); ctx.arc(-eyeSep, eyeY, eSize * 0.26, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(eyeSep, eyeY, eSize * 0.26, 0, Math.PI * 2); ctx.fill();

  if (critter.kind === 'spider') {
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(-r * 0.1, eyeY - r * 0.18, r * 0.07, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.1, eyeY - r * 0.18, r * 0.07, 0, Math.PI * 2); ctx.fill();
  }

  if (critter.frostedTimer > 0 && !happy) {
    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = Math.max(2, size * 0.025);
    ctx.beginPath();
    ctx.arc(-eyeSep, eyeY, r * 0.3, 0, Math.PI * 2);
    ctx.arc(eyeSep, eyeY, r * 0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }

  if (critter.bubbleTimer > 0 && !happy) {
    ctx.fillStyle = 'rgba(125, 211, 252, 0.38)';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(3, size * 0.045);
    ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  if (critter.dizzyTimer > 0 || critter.discoTimer > 0) {
    for (let i = 0; i < 3; i++) {
      const ang = time * 6.5 + (i * Math.PI * 2) / 3;
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#f472b6';
      ctx.font = `bold ${Math.max(12, Math.floor(size * 0.18))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(critter.discoTimer > 0 ? '🎵' : '★', Math.cos(ang) * r * 0.9, -r * 1.25 + Math.sin(ang) * r * 0.2);
    }
  }

  if (!happy && critter.hp < critter.maxHp) {
    const bw = r * 1.4;
    const bh = Math.max(5, size * 0.065);
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(-bw / 2 - 2, -r * 1.55 - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-bw / 2, -r * 1.55, bw, bh);
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(-bw / 2, -r * 1.55, bw * Math.max(0, critter.hp / critter.maxHp), bh);
  }

  ctx.restore();
}

// Animated, Rounded Scenic & Interactive 3D Props (Spinning Pinwheels, Floating Balloons, Puffy Trees, Fizzy Geysers!)
function drawCartoonProp(ctx, x, y, size, prop, time) {
  ctx.save();
  ctx.translate(x, y);
  const r = size * 0.36;

  if (prop.kind === 'switch') {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(2.5, size * 0.042);

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(-r * 0.62, r * 0.08, r * 1.24, r * 0.9, r * 0.28);
    ctx.fill(); ctx.stroke();

    const pulse = 1 + Math.sin(time * 7) * 0.09;
    if (prop.activated) {
      ctx.fillStyle = 'rgba(74, 222, 128, 0.38)';
      ctx.beginPath(); ctx.arc(0, -r * 0.24, r * 1.02 * pulse, 0, Math.PI * 2); ctx.fill();
    } else if (prop.highlight) {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.5)';
      ctx.beginPath(); ctx.arc(0, -r * 0.24, r * 1.15 * pulse, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = prop.activated ? '#4ade80' : (prop.color || '#ef4444');
    ctx.beginPath();
    ctx.arc(0, -r * 0.24, r * 0.72, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.font = `bold ${Math.max(15, Math.floor(size * 0.3))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1e1b4b';
    ctx.fillText(prop.activated ? '✅' : (prop.displayIcon || prop.label || '!'), 0, -r * 0.22);

    if (!prop.activated) {
      const floatY = -r * 1.38 + Math.sin(time * 7) * r * 0.1;
      let badgeText = '';
      let badgeBg = '#fef08a';
      if (prop.targetIcon) {
        badgeText = `MATCH ${prop.targetIcon}`;
        badgeBg = '#fde047';
      } else if (prop.highlight && prop.isNext) {
        badgeText = '👇 HIT NEXT!';
        badgeBg = '#4ade80';
      } else if (prop.partName) {
        badgeText = prop.partName;
        badgeBg = '#bae6fd';
      }
      if (badgeText && size > 36) {
        const fs = Math.max(11, Math.min(20, Math.floor(size * 0.15)));
        ctx.font = `900 ${fs}px "Trebuchet MS", sans-serif`;
        const tw = ctx.measureText(badgeText).width + 16;
        const bh = fs + 10;
        ctx.fillStyle = badgeBg;
        ctx.beginPath();
        ctx.roundRect(-tw / 2, floatY - bh / 2, tw, bh, 10);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e1b4b';
        ctx.fillText(badgeText, 0, floatY + 1);
      }
    }
  } else if (prop.kind === 'lollipop') {
    // Swaying Spinning Pinwheel Candy Lollipop Tree!
    const sway = Math.sin(time * 2.5 + prop.x) * 0.06;
    ctx.rotate(sway);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.036);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(-r * 0.13, -r * 0.3, r * 0.26, r * 1.4, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.save();
    ctx.translate(0, -r * 0.65);
    ctx.rotate(time * 1.8 + prop.y);
    ctx.fillStyle = prop.color || '#f472b6';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, size * 0.032);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.44, 0, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.2, Math.PI, Math.PI * 2.4); ctx.stroke();
    ctx.restore();
  } else if (prop.kind === 'balloon') {
    // Bobbing Floating Party Balloon Cluster!
    const bob = Math.sin(time * 3.4 + prop.x) * r * 0.22;
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2, size * 0.03);
    const cols = ['#f43f5e', '#38bdf8', '#facc15'];
    [[-0.36, -0.75], [0.36, -0.68], [0, -1.08]].forEach(([bx, by], i) => {
      ctx.beginPath(); ctx.moveTo(0, r * 1.0); ctx.quadraticCurveTo(bx * r * 0.5, 0, bx * r, by * r + bob); ctx.stroke();
      ctx.fillStyle = cols[i];
      ctx.beginPath(); ctx.ellipse(bx * r, by * r + bob, r * 0.36, r * 0.46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath(); ctx.arc(bx * r - r * 0.12, by * r + bob - r * 0.14, r * 0.09, 0, Math.PI * 2); ctx.fill();
    });
  } else if (prop.kind === 'toytree') {
    // Soft Rounded Puffy Cartoon Tree with swaying canopy & apples!
    const sway = Math.sin(time * 2.2 + prop.x) * 0.05;
    ctx.rotate(sway);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.036);
    ctx.fillStyle = '#b45309';
    ctx.beginPath(); ctx.roundRect(-r * 0.24, -r * 0.1, r * 0.48, r * 1.2, r * 0.15); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(-r * 0.46, -r * 0.36, r * 0.54, 0, Math.PI * 2);
    ctx.arc(r * 0.46, -r * 0.36, r * 0.54, 0, Math.PI * 2);
    ctx.arc(0, -r * 0.82, r * 0.64, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Cute red apples!
    ctx.fillStyle = '#ef4444';
    [[-0.36, -0.32], [0.34, -0.45], [0.02, -0.78]].forEach(([ax, ay]) => {
      ctx.beginPath(); ctx.arc(ax * r, ay * r, r * 0.12, 0, Math.PI * 2); ctx.fill();
    });
  } else if (prop.kind === 'windmill') {
    // Spinning Cartoon Toy Pinwheel Windmill!
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.036);
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath(); ctx.roundRect(-r * 0.26, -r * 0.4, r * 0.52, r * 1.5, r * 0.16); ctx.fill(); ctx.stroke();
    ctx.save();
    ctx.translate(0, -r * 0.58);
    ctx.rotate(time * 3.2 + prop.x);
    const bladeCols = ['#fb7185', '#facc15', '#38bdf8', '#4ade80'];
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = bladeCols[i];
      ctx.beginPath();
      ctx.ellipse(r * 0.46, 0, r * 0.48, r * 0.22, 0.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  } else if (prop.kind === 'moonshroom') {
    // Pulsing Glowing Space Cheese-Moon Mushroom + rising fizzy bubbles!
    const pulse = 1 + Math.sin(time * 4 + prop.x) * 0.06;
    ctx.scale(pulse, 2 - pulse);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.036);
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath(); ctx.roundRect(-r * 0.24, 0, r * 0.48, r * 1.05, r * 0.16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = prop.color || '#c084fc';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.82, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(-r * 0.32, -r * 0.35, r * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.24, -r * 0.45, r * 0.16, 0, Math.PI * 2); ctx.fill();
    // Rising fizzy moon spores!
    const spY = -r * (0.9 + ((time * 0.9 + prop.x) % 1.1));
    ctx.fillStyle = 'rgba(253, 224, 71, 0.85)';
    ctx.beginPath(); ctx.arc(Math.sin(time * 5 + prop.y) * r * 0.25, spY, r * 0.11, 0, Math.PI * 2); ctx.fill();
  } else if (prop.kind === 'peel') {
    ctx.translate(0, r * 0.72);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2, size * 0.045);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-r * 0.7, r * 0.2);
    ctx.quadraticCurveTo(-r * 0.3, -r * 0.4, 0, -r * 0.35);
    ctx.quadraticCurveTo(r * 0.3, -r * 0.4, r * 0.7, r * 0.2);
    ctx.quadraticCurveTo(r * 0.2, 0, 0, r * 0.25);
    ctx.quadraticCurveTo(-r * 0.2, 0, -r * 0.7, r * 0.2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (prop.kind === 'cupcake') {
    const bob = Math.sin(time * 5 + prop.x) * r * 0.14;
    ctx.translate(0, bob);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2, size * 0.04);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(-r * 0.55, 0); ctx.lineTo(r * 0.55, 0);
    ctx.lineTo(r * 0.38, r * 0.65); ctx.lineTo(-r * 0.38, r * 0.65);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 0.62, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(0, -r * 0.62, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (prop.kind === 'gift') {
    const bob = Math.sin(time * 6) * r * 0.16;
    ctx.translate(0, bob);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.045);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-r * 0.72, -r * 0.55, r * 1.44, r * 1.25, r * 0.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-r * 0.18, -r * 0.55, r * 0.36, r * 1.25);
    ctx.fillRect(-r * 0.72, -r * 0.1, r * 1.44, r * 0.32);
    ctx.font = `${Math.max(16, Math.floor(size * 0.36))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(prop.icon || '🎁', 0, -r * 0.85);
  } else if (prop.kind === 'portal') {
    const colors = ['#f43f5e', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a855f7'];
    for (let i = 0; i < colors.length; i++) {
      const pr = r * (1.35 - i * 0.18) + Math.sin(time * 6 + i) * 3;
      ctx.fillStyle = colors[(i + Math.floor(time * 5)) % colors.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 0.84, pr * 1.14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.045);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.12, r * 1.46, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.max(11, Math.floor(size * 0.17))}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(prop.unlocked ? 'EXIT! 🌈' : 'CHEER GRUMPS!', 0, 5);
  } else if (prop.kind === 'stairs_up' || prop.kind === 'stairs_down') {
    // 3D Doom-Style Cartoon Staircase Teleporter!
    const goingUp = prop.kind === 'stairs_up';
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(2.5, size * 0.038);

    // Swirling Doom Warp Arch behind/atop the staircase!
    const spin = time * 4;
    const archY = goingUp ? -r * 0.62 : r * 0.1;
    const glowCol = goingUp ? '#38bdf8' : '#a855f7';
    ctx.fillStyle = goingUp ? 'rgba(56, 189, 248, 0.35)' : 'rgba(168, 85, 247, 0.35)';
    ctx.beginPath(); ctx.ellipse(0, archY, r * 1.15, r * 0.95, 0, 0, Math.PI * 2); ctx.fill();

    // Glowing concentric Doom warp rings
    for (let k = 0; k < 3; k++) {
      const rr = r * (0.9 - k * 0.24) + Math.sin(spin + k) * r * 0.06;
      ctx.fillStyle = k === 0 ? glowCol : k === 1 ? '#fde047' : '#ffffff';
      ctx.beginPath(); ctx.ellipse(0, archY, rr * 0.85, rr * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      if (k === 0) ctx.stroke();
    }

    // 4 Perspective Cartoon Stair Steps leading right into the teleporter!
    const stepCols = goingUp ? ['#f472b6', '#fb923c', '#facc15', '#4ade80'] : ['#4ade80', '#38bdf8', '#818cf8', '#c084fc'];
    for (let st = 0; st < 4; st++) {
      const sw = r * (1.75 - st * 0.24);
      const sh = r * 0.24;
      const sy = goingUp ? r * (0.82 - st * 0.27) : r * (0.04 + st * 0.27);
      ctx.fillStyle = stepCols[st];
      ctx.beginPath(); ctx.roundRect(-sw / 2, sy, sw, sh, r * 0.08); ctx.fill(); ctx.stroke();
    }

    // Bouncing floating label badge above the staircase!
    if (size > 34) {
      const floatY = -r * 1.55 + Math.sin(time * 6) * r * 0.1;
      const label = prop.label || (goingUp ? '🔼 STAIRS UP!' : '🔽 STAIRS DOWN!');
      const fs = Math.max(10, Math.min(18, Math.floor(size * 0.155)));
      ctx.font = `900 ${fs}px "Trebuchet MS", sans-serif`;
      const tw = ctx.measureText(label).width + 16;
      const bh = fs + 10;
      ctx.fillStyle = goingUp ? '#38bdf8' : '#c084fc';
      ctx.beginPath(); ctx.roundRect(-tw / 2, floatY - bh / 2, tw, bh, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, floatY + 1);
    }
  } else if (prop.kind === 'warp_pad') {
    // Classic Doom Express Arena Floor Teleporter Vortex!
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.036);
    ctx.translate(0, r * 0.55);
    const pulse = 1 + Math.sin(time * 8) * 0.08;
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.2 * pulse, r * 0.45 * pulse, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.26, 0, 0, Math.PI * 2); ctx.fill();
    // Rising Doom green/gold teleport sparkles!
    for (let s = 0; s < 5; s++) {
      const sy = -((time * 1.6 + s * 0.35) % 1.4) * r * 1.2;
      const sx = Math.sin(time * 5 + s * 2) * r * 0.65;
      ctx.fillStyle = s % 2 === 0 ? '#4ade80' : '#fde047';
      ctx.beginPath(); ctx.arc(sx, sy, r * 0.12, 0, Math.PI * 2); ctx.fill();
    }
    if (size > 38) {
      const fs = Math.max(10, Math.min(16, Math.floor(size * 0.145)));
      ctx.font = `900 ${fs}px "Trebuchet MS", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1e1b4b';
      ctx.fillText('🌀 WARP!', 0, -r * 1.35);
    }
  } else if (prop.kind === 'jumppad') {
    // Serious Sam Boing Trampoline Pad!
    ctx.translate(0, r * 0.55);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.04);
    const bounce = Math.abs(Math.sin(time * 7)) * r * 0.18;
    // Coiled spring base
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.ellipse(0, r * 0.18, r * 0.9, r * 0.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Top trampoline cushion
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.ellipse(0, -r * 0.12 - bounce, r * 1.05, r * 0.35, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.max(10, Math.floor(size * 0.16))}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('⏫ BOING!', 0, -r * 0.72 - bounce);
  } else if (prop.kind === 'turbo') {
    // Serious Sam-Style ⚡ GIGGLE TURBO STAR Power-Up!
    const bob = Math.sin(time * 6 + prop.x) * r * 0.18;
    ctx.translate(0, bob);
    ctx.rotate(Math.sin(time * 4) * 0.25);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.045);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r * 0.9 : r * 0.42;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.font = `900 ${Math.max(11, Math.floor(size * 0.24))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('⚡', 0, 2);
  } else if (prop.kind === 'shield') {
    // Serious Sam-Style 🛡️ BUBBLE SHIELD Power-Up!
    const bob = Math.sin(time * 5 + prop.y) * r * 0.16;
    ctx.translate(0, bob);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.42)';
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.042);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, size * 0.028);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.stroke();
    ctx.font = `${Math.max(14, Math.floor(size * 0.34))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🛡️', 0, 2);
  } else if (prop.kind === 'barrel') {
    // Explosive Fizzy Soda-Pop Barrel (classic Doom/Bulletstorm chain-reaction joy!)
    const fizzSpeed = prop.fuseTimer > 0 ? 38 : 11;
    const shakeAmt = prop.fuseTimer > 0 ? r * 0.14 : r * 0.03;
    const sx = Math.sin(time * fizzSpeed + prop.x) * shakeAmt;
    ctx.translate(sx, r * 0.12);
    ctx.rotate(Math.sin(time * (fizzSpeed * 0.7) + prop.y) * (prop.fuseTimer > 0 ? 0.14 : 0.035));

    // Ground shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    ctx.beginPath(); ctx.ellipse(0, r * 0.92, r * 0.85, r * 0.2, 0, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.044);
    const flash = prop.fuseTimer > 0 && Math.floor(time * 26) % 2 === 0;
    // Barrel drum body
    ctx.fillStyle = flash ? '#fef08a' : '#ef4444';
    ctx.beginPath(); ctx.roundRect(-r * 0.68, -r * 0.82, r * 1.36, r * 1.66, r * 0.28); ctx.fill(); ctx.stroke();
    // Bright cyan/white fizzy stripe band
    ctx.fillStyle = flash ? '#ffffff' : '#38bdf8';
    ctx.fillRect(-r * 0.66, -r * 0.24, r * 1.32, r * 0.56);
    ctx.beginPath(); ctx.moveTo(-r * 0.66, -r * 0.24); ctx.lineTo(r * 0.66, -r * 0.24);
    ctx.moveTo(-r * 0.66, r * 0.32); ctx.lineTo(r * 0.66, r * 0.32); ctx.stroke();
    // Bubbling soda foam cap!
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(-r * 0.34, -r * 0.82, r * 0.26, 0, Math.PI * 2);
    ctx.arc(0, -r * 0.94, r * 0.3, 0, Math.PI * 2);
    ctx.arc(r * 0.34, -r * 0.82, r * 0.24, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Rising fizz bubble
    const fbY = -r * (1.1 + ((time * 1.8 + prop.x) % 0.7));
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath(); ctx.arc(Math.sin(time * 8 + prop.y) * r * 0.22, fbY, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crisp 💥 icon
    ctx.font = `900 ${Math.max(13, Math.floor(size * 0.28))}px sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('💥', 0, r * 0.04);
  } else if (prop.kind === 'pinata') {
    // Destructible Rainbow Star Piñata (pops into healing Cupcake + Power-Up!)
    const sway = Math.sin(time * 4.5 + prop.x) * (prop.hitFlash > 0 ? 0.35 : 0.12);
    const bob = Math.sin(time * 5 + prop.y) * r * 0.14;
    ctx.translate(0, -r * 0.1 + bob);
    ctx.rotate(sway);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.04);
    // Hanging party ribbon above
    ctx.beginPath(); ctx.moveTo(0, -r * 0.92); ctx.lineTo(0, -r * 1.45); ctx.stroke();
    // Fluttering colorful paper tassels underneath
    const tasselCols = ['#f43f5e', '#facc15', '#38bdf8', '#4ade80'];
    tasselCols.forEach((col, ti) => {
      const tx = (-0.42 + ti * 0.28) * r;
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(3, size * 0.045);
      ctx.beginPath(); ctx.moveTo(tx, r * 0.65); ctx.lineTo(tx + Math.sin(time * 9 + ti) * r * 0.14, r * 1.08); ctx.stroke();
    });
    // Rainbow star body
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.04);
    ctx.fillStyle = prop.hitFlash > 0 ? '#ffffff' : '#f472b6';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r * 0.95 : r * 0.48;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Inner festive rainbow stripe circle
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2); ctx.fill();
    // Tiny label cleanly above the ribbon!
    if (size > 38) {
      ctx.font = `900 ${Math.max(10, Math.floor(size * 0.15))}px "Trebuchet MS", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1e1b4b';
      ctx.fillText('🪅 SMASH!', 0, -r * 1.58);
    }
  } else if (prop.kind === 'secret_duck') {
    // Hidden Secret Crowned Golden Rubber Ducky ("Secrets Galore!")
    const bob = Math.sin(time * 6 + prop.x) * r * 0.18;
    ctx.translate(0, bob);
    // Pulsing golden treasure aura
    const aura = 1 + Math.sin(time * 7) * 0.12;
    ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.25 * aura, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(2.5, size * 0.042);
    // Golden duck body + wing
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.ellipse(0, r * 0.32, r * 0.72, r * 0.48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.ellipse(-r * 0.06, r * 0.32, r * 0.36, r * 0.22, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Duck head
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(r * 0.22, -r * 0.28, r * 0.46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Orange beak
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.ellipse(r * 0.68, -r * 0.2, r * 0.26, r * 0.14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Happy eye
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(r * 0.34, -r * 0.36, r * 0.09, 0, Math.PI * 2); ctx.fill();
    // Mini golden sparkle crown!
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.moveTo(-r * 0.05, -r * 0.68); ctx.lineTo(r * 0.04, -r * 1.05); ctx.lineTo(r * 0.22, -r * 0.82);
    ctx.lineTo(r * 0.4, -r * 1.05); ctx.lineTo(r * 0.48, -r * 0.68); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Twinkling ✨
    ctx.font = `${Math.max(12, Math.floor(size * 0.24))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('✨', -r * 0.82, -r * 0.6 + Math.sin(time * 8) * 5);
  }

  ctx.restore();
}

function drawProjectile(ctx, x, y, size, proj, time) {
  ctx.save();
  ctx.translate(x, y);
  const r = Math.max(10, size * 0.34);
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = Math.max(2.5, r * 0.16);

  if (proj.kind === 'pie') {
    ctx.rotate(time * 16);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.ellipse(0, r * 0.36, r * 1.25, r * 0.48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath(); ctx.arc(0, -r * 0.04, r * 0.96, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(0, -r * 0.9, r * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (proj.kind === 'chicken') {
    ctx.rotate(Math.sin(time * 24) * 0.55);
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.1, r * 0.78, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(0, -r * 0.8, r * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.15, r * 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.28, -r * 0.15, r * 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.ellipse(0, r * 0.26, r * 0.36, r * 0.26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (proj.kind === 'bubble') {
    const wob = 1 + Math.sin(time * 14) * 0.11;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
    ctx.strokeStyle = '#1e1b4b';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.35 * wob, r * 1.35 / wob, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, r * 0.12);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.12 * wob, r * 1.12 / wob, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(244, 114, 182, 0.65)';
    ctx.beginPath(); ctx.arc(-r * 0.42, -r * 0.42, r * 0.34, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'trumpet') {
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.arc(-r * 0.48, 0, r * 0.72, 0, Math.PI * 2);
    ctx.arc(r * 0.48, 0, r * 0.72, 0, Math.PI * 2);
    ctx.arc(0, -r * 0.35, r * 0.82, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.1, r * 0.18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.arc(r * 0.3, -r * 0.2, r * 0.18, 0, Math.PI * 2); ctx.fill();
  } else if (proj.kind === 'disco') {
    ctx.rotate(time * 14);
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.95, 0.2 * Math.PI, 1.3 * Math.PI);
    ctx.quadraticCurveTo(-r * 0.15, -r * 0.15, r * 0.78, r * 0.56);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (proj.kind === 'squeak') {
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(4, r * 0.25);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.1, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#f472b6'; ctx.lineWidth = Math.max(3, r * 0.18);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.1, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (proj.kind === 'spit') {
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.arc(-r * 0.35, 0, r * 0.55, 0, Math.PI * 2);
    ctx.arc(r * 0.3, -r * 0.1, r * 0.65, 0, Math.PI * 2);
    ctx.arc(0, r * 0.25, r * 0.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.font = `bold ${Math.max(11, Math.floor(r * 1.15))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚡', 0, 1);
  }

  ctx.restore();
}

// Ultra-Sleek Serious Sam-Style First-Person Weapon Viewmodel (35% smaller: 0.42x scale tucked lower-right!)
function drawWeaponViewmodel(ctx, w, h, weaponId, recoil, walkBob, time, muzzleFlash, turboActive = false) {
  ctx.save();
  const bobX = Math.cos(walkBob) * 7;
  const bobY = Math.abs(Math.sin(walkBob)) * 6;
  const kickY = recoil * 24;
  const baseScale = 0.42;
  const kickScale = baseScale * (1 + recoil * 0.15);

  ctx.translate(w * 0.76 + bobX, h - 18 + bobY + kickY);
  ctx.scale(kickScale, kickScale);

  // Golden Turbo Star halo behind weapon when ⚡ Giggle Turbo is active!
  if (turboActive) {
    ctx.fillStyle = `rgba(253, 224, 71, ${0.32 + Math.sin(time * 18) * 0.14})`;
    ctx.beginPath(); ctx.arc(0, -135, 130, 0, Math.PI * 2); ctx.fill();
  }

  if (muzzleFlash > 0) {
    ctx.save();
    ctx.translate(0, -210);
    ctx.rotate(time * 22);
    const spikes = 10;
    const outerR = 88 * muzzleFlash;
    const innerR = 40 * muzzleFlash;
    ctx.fillStyle = weaponId === 'trumpet' ? '#4ade80' : weaponId === 'disco' ? '#f472b6' : '#fde047';
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const rr = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / spikes;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';

  if (weaponId === 'pie') {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath(); ctx.roundRect(-78, -165, 156, 175, 42); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    [[-36, -120], [32, -100], [-20, -60], [38, -45]].forEach(([px, py]) => {
      ctx.beginPath(); ctx.arc(px, py, 12, 0, Math.PI * 2); ctx.fill();
    });
    const jiggle = Math.sin(time * 7) * 3;
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath(); ctx.ellipse(0, -162, 68, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath(); ctx.arc(0, -166, 56, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(jiggle, -224, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (weaponId === 'chicken') {
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-72, -135, 144, 145, 36); ctx.fill(); ctx.stroke();
    const sq = Math.sin(time * 8) * 5;
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.roundRect(-42, -238 + sq, 84, 128, 38); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-16, -244 + sq, 15, 0, Math.PI * 2);
    ctx.arc(4, -252 + sq, 17, 0, Math.PI * 2);
    ctx.arc(22, -242 + sq, 14, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    const blink = (Math.floor(time * 2) % 7 === 0) && (time % 0.5 < 0.12);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-18, -206 + sq, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(18, -206 + sq, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (!blink) {
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath(); ctx.arc(-15 + Math.sin(time * 5) * 3, -206 + sq, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(21 + Math.sin(time * 5) * 3, -206 + sq, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.ellipse(0, -172 + sq, 26, 18 + recoil * 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (weaponId === 'bubble') {
    ctx.fillStyle = '#a855f7';
    ctx.beginPath(); ctx.roundRect(-64, -145, 128, 155, 38); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath(); ctx.roundRect(-38, -115, 76, 70, 20); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(0, -195, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, -195, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(125, 211, 252, ${0.38 + Math.sin(time * 7) * 0.14})`;
    ctx.beginPath(); ctx.arc(0, -195, 45, 0, Math.PI * 2); ctx.fill();
  } else if (weaponId === 'trumpet') {
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.roundRect(-55, -135, 110, 145, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(0, -182, 88 + recoil * 18, 60 + recoil * 12, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.ellipse(0, -182, 54, 34, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    [-26, 0, 26].forEach((vx) => {
      ctx.fillStyle = '#f472b6';
      ctx.beginPath(); ctx.arc(vx, -92, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
  } else if (weaponId === 'disco') {
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.roundRect(-62, -145, 124, 155, 36); ctx.fill(); ctx.stroke();
    const col = ['#38bdf8', '#facc15', '#4ade80', '#f472b6'][Math.floor(time * 8) % 4];
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath(); ctx.arc(0, -195, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col;
    for (let gx = -32; gx <= 24; gx += 20) {
      for (let gy = -225; gy <= -175; gy += 20) {
        if (gx * gx + (gy + 195) * (gy + 195) < 1600) {
          ctx.fillRect(gx + Math.sin(time * 8) * 6, gy, 12, 12);
        }
      }
    }
    ctx.font = '38px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('🍌', 0, -78);
  } else if (weaponId === 'squeak') {
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath(); ctx.roundRect(-60, -145, 120, 155, 36); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.roundRect(-44, -172, 88, 18, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.roundRect(-32, -196, 64, 18, 9); ctx.fill(); ctx.stroke();
    const dq = Math.sin(time * 10) * 4;
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, -225 + dq, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.ellipse(0, -217 + dq, 14, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(-9, -231 + dq, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(9, -231 + dq, 4.5, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

// Bulletstorm-Inspired Cartoon Super Spring-Shoe Boing Kick! (Right-Click / X)
function drawSpringKick(ctx, w, h, kickAnim) {
  if (kickAnim <= 0) return;
  ctx.save();
  // Instant-punch impact curve: full extension at kickAnim 1.0..0.72 (shines during hit-stop!), then springs cleanly back!
  const k = Math.max(0, Math.min(1, kickAnim));
  const thrust = k > 0.72 ? 0.92 + 0.08 * Math.sin(((1 - k) / 0.28) * Math.PI) : Math.pow(k / 0.72, 1.25);
  const startX = w * 0.24;
  const startY = h + 45;
  const tipX = w * 0.48;
  const tipY = h * 0.54;
  const curX = startX + (tipX - startX) * thrust;
  const curY = startY + (tipY - startY) * thrust;

  // Comic starburst impact shockwave at peak thrust!
  if (thrust > 0.6) {
    ctx.save();
    ctx.translate(curX + 18, curY - 12);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.72)';
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = 4;
    const spikes = 10;
    const outerR = 76 * thrust;
    const innerR = 38 * thrust;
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

  // Coiled yellow cartoon spring stretching from bottom-left to the shoe!
  const coils = 7;
  const dx = curX - startX;
  const dy = curY - startY;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  for (let i = 1; i < coils; i++) {
    const t = i / coils;
    const side = i % 2 === 0 ? 1 : -1;
    ctx.lineTo(startX + dx * t + nx * side * 24, startY + dy * t + ny * side * 24);
  }
  ctx.lineTo(curX, curY);
  ctx.stroke();

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 9;
  ctx.stroke();

  // Giant Chunky Cartoon Red High-Top Sneaker Sole!
  ctx.translate(curX, curY);
  ctx.rotate(-0.22 + thrust * 0.14);
  const sc = 0.72 + thrust * 0.42;
  ctx.scale(sc, sc);
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 6;
  // White rubber sole
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-58, -74, 116, 152, 44);
  ctx.fill(); ctx.stroke();
  // Red sneaker tread
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.roundRect(-44, -60, 88, 124, 34);
  ctx.fill(); ctx.stroke();
  // Zig-zag sneaker tread stripes
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 6;
  for (let ty = -34; ty <= 44; ty += 26) {
    ctx.beginPath();
    ctx.moveTo(-30, ty); ctx.lineTo(0, ty - 10); ctx.lineTo(30, ty);
    ctx.stroke();
  }
  // White toe-cap star
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -14, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.font = '900 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⭐', 0, -13);

  ctx.restore();
}

window.CartoonArt = {
  TEX_SIZE,
  buildWallTextures,
  paintToyFaceGate,
  drawCartoonEnemy,
  drawBlockyCritter,
  drawCartoonProp,
  drawProjectile,
  drawWeaponViewmodel,
  drawSpringKick,
};

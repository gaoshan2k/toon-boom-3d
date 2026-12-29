// Procedural HD Cartoon Texture & Sprite Factory v2 (256x256 razor-sharp cel-shaded art!)
const TEX_SIZE = 256;

function makeCanvas(w = TEX_SIZE, h = TEX_SIZE) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function outlineRect(ctx, x, y, w, h, fill, stroke = '#1e1b4b', lw = 8) {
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

  // Big cartoon toy head circle in center
  ctx.fillStyle = '#fef08a';
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(128, 128, 86, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Dashed outlines for missing parts, bold bright cartoon art for collected parts!
  if (parts.eyes) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(96, 102, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(160, 102, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(101, 102, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(165, 102, 10, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(96, 102, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(160, 102, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  if (parts.nose) {
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(128, 134, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.arc(122, 128, 5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(128, 134, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  if (parts.smile) {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath(); ctx.arc(128, 152, 42, 0.1 * Math.PI, 0.9 * Math.PI); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else {
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(128, 156, 36, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(24, 214, 208, 32);
  ctx.fillStyle = '#fde047';
  ctx.font = '900 20px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BUILD MY FACE!', 128, 237);

  ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 246);
}

function buildWallTextures() {
  const textures = {};

  // 1: Candy Pink Waffle Wall with Frosting Drip & Sprinkles (256x256)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f9a8d4';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 7;
    for (let i = 32; i < 256; i += 48) {
      ctx.beginPath(); ctx.moveTo(i, 60); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i + 28); ctx.lineTo(256, i + 28); ctx.stroke();
    }
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(256, 0); ctx.lineTo(256, 62);
    for (let x = 256; x >= 0; x -= 48) {
      ctx.quadraticCurveTo(x - 24, 102, x - 48, 58);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 7; ctx.stroke();
    const colors = ['#ef4444', '#3b82f6', '#22c55e', '#facc15', '#a855f7'];
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(14 + ((i * 39) % 218), 14 + ((i * 15) % 34), 16, 7);
    }
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 246);
    textures[1] = c;
  }

  // 2: Mint Peppermint Candy-Stripe Wall (256x256)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#a7f3d0';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#34d399';
    for (let x = -256; x < 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + 28, 0);
      ctx.lineTo(x + 156, 256); ctx.lineTo(x + 128, 256);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(128, 128, 56, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = '#f43f5e';
    for (let a = 0; a < 6; a++) {
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.arc(128, 128, 48, a * Math.PI / 3, a * Math.PI / 3 + 0.45);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 246);
    textures[2] = c;
  }

  // 3: Giant Toybox LEGO Brick Wall (256x256)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const brickColors = ['#ef4444', '#3b82f6', '#facc15', '#22c55e'];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 2; col++) {
        const bx = col * 128;
        const by = row * 64;
        outlineRect(ctx, bx, by, 128, 64, brickColors[(row + col) % brickColors.length], '#1e1b4b', 7);
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
        ctx.fillRect(bx + 14, by + 11, 100, 11);
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.beginPath(); ctx.arc(bx + 40, by + 38, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 88, by + 38, 12, 0, Math.PI * 2); ctx.fill();
      }
    }
    textures[3] = c;
  }

  // 4: Toybox Sunny Wood & Smiley Star Wall (256x256)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    outlineRect(ctx, 0, 0, 256, 256, '#fde68a', '#1e1b4b', 10);
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5;
    for (let y = 52; y < 240; y += 52) {
      ctx.beginPath(); ctx.moveTo(10, y); ctx.lineTo(246, y); ctx.stroke();
    }
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(128, 128, 68, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 8; ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(104, 116, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(152, 116, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(128, 134, 24, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    textures[4] = c;
  }

  // 5: Cheese Moon Swiss-Cheese Wall (256x256)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    outlineRect(ctx, 0, 0, 256, 256, '#fde047', '#1e1b4b', 10);
    const holes = [[60, 64, 28], [184, 72, 34], [124, 148, 38], [52, 192, 22], [200, 196, 26]];
    holes.forEach(([x, y, r]) => {
      ctx.fillStyle = '#eab308';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ca8a04';
      ctx.beginPath(); ctx.arc(x + 6, y + 6, r * 0.72, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    });
    textures[5] = c;
  }

  // 6: Space Circus Neon Tent Stripe Wall (256x256)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#a855f7' : '#f472b6';
      ctx.fillRect(i * 64, 0, 64, 256);
    }
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, 96, 256, 64);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 8;
    ctx.strokeRect(0, 96, 256, 64);
    ctx.fillStyle = '#1e1b4b';
    ctx.font = '900 38px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★ CIRCUS ★', 128, 141);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 246);
    textures[6] = c;
  }

  // 7: Locked Rainbow Padlock Puzzle Gate (Stages 1 & 3)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const rainbow = ['#fb7185', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#c084fc'];
    rainbow.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * (256 / 6), 256, 256 / 6 + 2);
    });
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 20;
    ctx.beginPath(); ctx.arc(128, 102, 40, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(128, 102, 40, Math.PI, 0); ctx.stroke();
    outlineRect(ctx, 72, 102, 112, 92, '#fde047', '#1e1b4b', 9);
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(128, 140, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(120, 146, 16, 28);
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(28, 206, 200, 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 22px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SOLVE PUZZLE!', 128, 231);
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 246);
    textures[7] = c;
  }

  // 12: Stage 2 Dynamic "Build-the-Giggle-Gate" Wall (updates live as face pieces snap on!)
  {
    const c = makeCanvas();
    paintToyFaceGate(c, { eyes: false, nose: false, smile: false });
    textures[12] = c;
  }

  // 8: Stage 1 Crisp Puzzle Signboard Wall (🍓 → 🍋 → 🫐)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    outlineRect(ctx, 0, 0, 256, 256, '#fef9c3', '#1e1b4b', 10);
    outlineRect(ctx, 18, 18, 220, 220, '#ffffff', '#ec4899', 8);
    ctx.fillStyle = '#db2777';
    ctx.font = '900 28px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HIT IN ORDER!', 128, 62);
    const cols = ['#ef4444', '#facc15', '#3b82f6'];
    const labels = ['1', '2', '3'];
    cols.forEach((col, i) => {
      const cx = 56 + i * 72;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(cx, 132, 28, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 6; ctx.stroke();
      ctx.fillStyle = i === 1 ? '#1e1b4b' : '#ffffff';
      ctx.font = '900 28px "Trebuchet MS", sans-serif';
      ctx.fillText(labels[i], cx, 142);
    });
    ctx.fillStyle = '#1e1b4b';
    ctx.font = '900 24px "Trebuchet MS", sans-serif';
    ctx.fillText('RED → YEL → BLU', 128, 206);
    textures[8] = c;
  }

  // 9: Stage 2 Crisp Puzzle Signboard Wall (BUILD THE GIGGLE FACE — ANY ORDER!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    outlineRect(ctx, 0, 0, 256, 256, '#dbeafe', '#1e1b4b', 10);
    outlineRect(ctx, 18, 18, 220, 220, '#ffffff', '#3b82f6', 8);
    ctx.fillStyle = '#2563eb';
    ctx.font = '900 25px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('BUILD THE FACE!', 128, 62);
    ctx.font = '48px sans-serif';
    ctx.fillText('👀 🔴 😄', 128, 142);
    ctx.fillStyle = '#16a34a';
    ctx.font = '900 24px "Trebuchet MS", sans-serif';
    ctx.fillText('HIT ANY ORDER!', 128, 206);
    textures[9] = c;
  }

  // 10: Stage 3 Crisp Puzzle Signboard Wall (Wanted Alien Combo: 🦆 🍕 ⭐)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    outlineRect(ctx, 0, 0, 256, 256, '#f3e8ff', '#1e1b4b', 10);
    outlineRect(ctx, 18, 18, 220, 220, '#1e1b4b', '#facc15', 8);
    ctx.fillStyle = '#fde047';
    ctx.font = '900 23px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('MATCH ALIEN CODE!', 128, 62);
    ctx.font = '48px sans-serif';
    ctx.fillText('🦆 🍕 ⭐', 128, 142);
    ctx.fillStyle = '#86efac';
    ctx.font = '900 24px "Trebuchet MS", sans-serif';
    ctx.fillText('SHOOT TO FLIP!', 128, 206);
    textures[10] = c;
  }

  // 11: Big Friendly Arrow Signpost pointing LEFT toward the Rainbow Gate!
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    outlineRect(ctx, 0, 0, 256, 256, '#bbf7d0', '#1e1b4b', 10);
    // Arrow pointing LEFT toward the gate!
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(222, 98); ctx.lineTo(108, 98); ctx.lineTo(108, 56);
    ctx.lineTo(34, 128); ctx.lineTo(108, 200); ctx.lineTo(108, 158); ctx.lineTo(222, 158);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 9; ctx.stroke();
    ctx.fillStyle = '#1e1b4b'; ctx.font = '900 26px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('GATE!', 152, 138);
    textures[11] = c;
  }

  return textures;
}

// Draw rich cartoon enemies (INCLUDING happy balloon-floating cheered state, blind frosting, lifted bubble, tiny shrunk state & 3-phase Boss!)
function drawCartoonEnemy(ctx, x, y, size, enemy, time) {
  ctx.save();

  // Bubble lifts enemy high into the air kicking their feet!
  const bubbleLift = enemy.bubbleTimer > 0 ? -size * (0.28 + Math.sin(time * 8) * 0.05) : 0;
  // Cheered non-boss enemies float cheerfully upward on a party balloon!
  const cheerLift = (enemy.cheered && !enemy.isBoss) ? -enemy.cheerFloat * size * 0.55 : 0;
  // Banana slip tumble!
  const slipRot = enemy.slipTimer > 0 ? Math.sin(time * 24) * 0.9 : 0;

  ctx.translate(x, y + bubbleLift + cheerLift);

  // Shrink-o-Ray shrinks them to adorable squeaky 52% size!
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

  // Party balloon string for cheered regular enemies!
  if (happy && !enemy.isBoss) {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(2, size * 0.025);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.quadraticCurveTo(r * 0.2, -r * 1.4, 0, -r * 1.8); ctx.stroke();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath(); ctx.ellipse(0, -r * 2.15, r * 0.42, r * 0.52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.arc(-r * 0.14, -r * 2.3, r * 0.11, 0, Math.PI * 2); ctx.fill();
  }

  // Drop shadow (stays softer if floating!)
  if (bubbleLift === 0 && cheerLift === 0) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, r * 1.08, r * 0.85, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Disco spotlight beam!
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
  ctx.lineWidth = Math.max(3, size * 0.048);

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
  } else if (enemy.kind === 'lemonbot') {
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(-r * 0.88, -r * 0.85, r * 1.76, r * 1.65, r * 0.25);
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -r * 0.85); ctx.lineTo(0, -r * 1.25); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(0, -r * 1.28, r * 0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#64748b';
    const kick = enemy.bubbleTimer > 0 ? Math.sin(time * 24) * r * 0.18 : 0;
    ctx.fillRect(-r * 0.6, r * 0.78 + kick, r * 0.4, r * 0.24);
    ctx.strokeRect(-r * 0.6, r * 0.78 + kick, r * 0.4, r * 0.24);
    ctx.fillRect(r * 0.2, r * 0.78 - kick, r * 0.4, r * 0.24);
    ctx.strokeRect(r * 0.2, r * 0.78 - kick, r * 0.4, r * 0.24);
  } else if (enemy.kind === 'penguin') {
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.88, r * 1.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(0, r * 0.15, r * 0.58, r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fb923c';
    ctx.beginPath(); ctx.moveTo(-r * 0.2, r * 0.02); ctx.lineTo(r * 0.2, r * 0.02); ctx.lineTo(0, r * 0.26); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (enemy.kind === 'jackbox') {
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-r * 0.75, r * 0.18, r * 1.5, r * 0.78);
    ctx.strokeRect(-r * 0.75, r * 0.18, r * 1.5, r * 0.78);
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.arc(0, -r * 0.35, r * 0.65, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.72); ctx.lineTo(0, -r * 1.32); ctx.lineTo(r * 0.6, -r * 0.72); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (enemy.kind === 'boss') {
    // KING GRUMP-A-LOT THE GIANT BROCCOLI-BOT!
    ctx.fillStyle = '#22c55e';
    [[-0.55, -0.5], [0.55, -0.5], [0, -0.78], [-0.3, -0.7], [0.3, -0.7]].forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.arc(ox * r, oy * r, r * 0.48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Phase 3 silly polka-dot boxers revealed when below 33% HP!
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(-r * 0.86, -r * 0.45, r * 1.72, r * 1.38, r * 0.25);
    ctx.fill(); ctx.stroke();
    if (enemy.bossPhase >= 3 || happy) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-r * 0.82, r * 0.42, r * 1.64, r * 0.48);
      ctx.strokeRect(-r * 0.82, r * 0.42, r * 1.64, r * 0.48);
      ctx.fillStyle = '#f43f5e';
      [-0.5, 0, 0.5].forEach((px) => {
        ctx.beginPath(); ctx.arc(px * r, r * 0.66, r * 0.13, 0, Math.PI * 2); ctx.fill();
      });
    }
    // Crooked spinning golden crown!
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
    ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.8); ctx.lineTo(-r * 0.65, -r * 1.25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.4, -r * 0.8); ctx.lineTo(r * 0.65, -r * 1.25); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(-r * 0.65, -r * 1.25, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.65, -r * 1.25, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Expressive Cartoon Eyes (or Cool Party Sunglasses when Boss is cheered!)
  const eyeY = enemy.kind === 'jackbox' ? -r * 0.42 : -r * 0.12;
  const eyeSep = r * 0.34;
  const eyeR = r * 0.22;

  if (happy && enemy.isBoss) {
    // Cool party sunglasses!
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(-eyeSep - eyeR, eyeY - eyeR * 0.8, eyeR * 2.1, eyeR * 1.5);
    ctx.fillRect(eyeSep - eyeR * 1.1, eyeY - eyeR * 0.8, eyeR * 2.1, eyeR * 1.5);
    ctx.fillRect(-eyeSep, eyeY - eyeR * 0.2, eyeSep * 2, eyeR * 0.4);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-eyeSep, eyeY, eyeR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(eyeSep, eyeY, eyeR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#1e1b4b';
    const pupilShift = (enemy.bubbleTimer > 0 || enemy.dizzyTimer > 0) ? Math.sin(time * 18) * eyeR * 0.35 : 0;
    ctx.beginPath(); ctx.arc(-eyeSep + pupilShift, eyeY, eyeR * 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeSep - pupilShift, eyeY, eyeR * 0.45, 0, Math.PI * 2); ctx.fill();
  }

  // Rosy giggle cheeks when happy!
  if (happy) {
    ctx.fillStyle = 'rgba(244, 114, 182, 0.72)';
    ctx.beginPath(); ctx.arc(-eyeSep * 1.35, eyeY + r * 0.3, r * 0.17, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(eyeSep * 1.35, eyeY + r * 0.3, r * 0.17, 0, Math.PI * 2); ctx.fill();
  }

  // Angry eyebrows only while grumpy
  if (!happy && enemy.discoTimer <= 0 && enemy.frostedTimer <= 0) {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(3, size * 0.055);
    ctx.beginPath();
    ctx.moveTo(-eyeSep - eyeR * 1.1, eyeY - eyeR * 1.15);
    ctx.lineTo(-eyeSep + eyeR * 0.7, eyeY - eyeR * 0.6);
    ctx.moveTo(eyeSep + eyeR * 1.1, eyeY - eyeR * 1.15);
    ctx.lineTo(eyeSep - eyeR * 0.7, eyeY - eyeR * 0.6);
    ctx.stroke();
  }

  // Mouth: Big Giggle Smile vs Grumpy Frown
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = Math.max(3, size * 0.045);
  ctx.beginPath();
  if (happy || enemy.discoTimer > 0 || enemy.hitFlash > 0) {
    ctx.fillStyle = '#fb7185';
    ctx.arc(0, eyeY + r * 0.42, r * 0.3, 0, Math.PI);
    ctx.fill(); ctx.stroke();
  } else {
    ctx.arc(0, eyeY + r * 0.62, r * 0.26, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  // Whipped-cream blindfold splat from Pie-Zooka!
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

  // Giant translucent iridescent soap bubble lifting enemy!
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

  // Orbiting dizzy stars or disco music notes!
  if (enemy.dizzyTimer > 0 || enemy.discoTimer > 0 || (happy && enemy.isBoss)) {
    for (let i = 0; i < 3; i++) {
      const ang = time * 6.5 + (i * Math.PI * 2) / 3;
      const sx = Math.cos(ang) * r * 0.95;
      const sy = -r * 1.2 + Math.sin(ang) * r * 0.22;
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#f472b6';
      ctx.font = `bold ${Math.max(13, Math.floor(size * 0.2))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(enemy.discoTimer > 0 || happy ? '🎵' : '★', sx, sy);
    }
  }

  // Cheerful health bar above non-boss grumpy enemies
  if (!happy && enemy.kind !== 'boss' && enemy.hp < enemy.maxHp) {
    const bw = r * 1.5;
    const bh = Math.max(6, size * 0.07);
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(-bw / 2 - 2, -r * 1.5 - 2, bw + 4, bh + 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-bw / 2, -r * 1.5, bw, bh);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(-bw / 2, -r * 1.5, bw * Math.max(0, enemy.hp / enemy.maxHp), bh);
  }

  ctx.restore();
}

// Minecraft-Style Blocky Cartoon Animal Critters! (Pig, Bee, Wolf, Spider, Space Llama, Sneeze-Creeper)
function drawBlockyCritter(ctx, x, y, size, critter, time) {
  ctx.save();

  const bubbleLift = critter.bubbleTimer > 0 ? -size * (0.28 + Math.sin(time * 8) * 0.05) : 0;
  const cheerLift = critter.cheered ? -critter.cheerFloat * size * 0.55 : 0;
  const beeHover = critter.kind === 'bee' && !critter.cheered ? -size * (0.18 + Math.sin(time * 9 + critter.bobOffset) * 0.07) : 0;
  const leapLift = critter.leapAir > 0 ? -Math.sin(critter.leapAir * Math.PI) * size * 0.34 : 0;
  const hop = !critter.cheered && critter.kind !== 'bee' ? -Math.abs(Math.sin(time * (critter.critterAggro ? 11 : 5) + critter.bobOffset)) * size * 0.08 : 0;

  ctx.translate(x, y + bubbleLift + cheerLift + beeHover + leapLift + hop);

  const shrinkMult = critter.shrinkTimer > 0 ? 0.52 : 1.0;
  // Creeper puffs up big & flashes while winding up "AH... AH... ACHOO!"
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
  const lw = Math.max(3, size * 0.045);

  // Floating Minecraft love hearts & party balloon when tamed/cheered!
  if (happy) {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(2, size * 0.024);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(0, -r * 1.75); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.ellipse(0, -r * 2.08, r * 0.38, r * 0.48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = `${Math.max(14, Math.floor(size * 0.24))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('❤️', -r * 0.8, -r * 1.1 + Math.sin(time * 7) * 6);
    ctx.fillText('❤️', r * 0.8, -r * 1.3 - Math.sin(time * 7) * 6);
  }

  // Ground shadow anchored firmly to the grass even when bees hover!
  if (bubbleLift === 0 && cheerLift === 0) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
    ctx.fillRect(-r * 0.85, r * 0.88 - beeHover, r * 1.7, r * 0.24);
  }

  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = lw;
  ctx.lineJoin = 'miter';

  const flashWhite = critter.hitFlash > 0 || (critter.sneezeWindup > 0 && Math.floor(time * 18) % 2 === 0);
  const discoCol = ['#f472b6', '#facc15', '#38bdf8', '#4ade80', '#c084fc'][Math.floor(time * 10) % 5];
  const legSwing = Math.sin(time * (aggro ? 18 : 8) + critter.bobOffset) * r * 0.14;

  function block(bx, by, bw, bh, fill) {
    ctx.fillStyle = flashWhite ? '#ffffff' : (critter.discoTimer > 0 ? discoCol : fill);
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeRect(bx, by, bw, bh);
  }

  let eyeY = -r * 0.16;
  let eyeSep = r * 0.36;

  if (critter.kind === 'pig') {
    // Minecraft-style chunky Pink Cube Pig!
    block(-r * 0.72, r * 0.45 + legSwing, r * 0.36, r * 0.48, '#f472b6');
    block(r * 0.36, r * 0.45 - legSwing, r * 0.36, r * 0.48, '#f472b6');
    block(-r * 0.88, -r * 0.32, r * 1.76, r * 0.88, '#f9a8d4'); // boxy body
    block(-r * 0.74, -r * 0.84, r * 1.48, r * 1.15, '#fbcfe8'); // big square pig head
    // Square snout!
    block(-r * 0.38, -r * 0.08, r * 0.76, r * 0.44, '#f472b6');
    ctx.fillStyle = '#831843';
    ctx.fillRect(-r * 0.24, r * 0.05, r * 0.14, r * 0.16);
    ctx.fillRect(r * 0.1, r * 0.05, r * 0.14, r * 0.16);
    eyeY = -r * 0.36;
    eyeSep = r * 0.42;
  } else if (critter.kind === 'bee') {
    // Iconic chunky Minecraft Cube Bumblebee with flapping wings!
    const wingFlap = Math.sin(time * 36) * r * 0.25;
    ctx.fillStyle = 'rgba(224, 242, 254, 0.86)';
    ctx.fillRect(-r * 1.15, -r * 0.95 + wingFlap, r * 0.75, r * 0.48);
    ctx.strokeRect(-r * 1.15, -r * 0.95 + wingFlap, r * 0.75, r * 0.48);
    ctx.fillRect(r * 0.4, -r * 0.95 - wingFlap, r * 0.75, r * 0.48);
    ctx.strokeRect(r * 0.4, -r * 0.95 - wingFlap, r * 0.75, r * 0.48);
    // Yellow cube body + black stripes
    block(-r * 0.82, -r * 0.62, r * 1.64, r * 1.24, '#facc15');
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(-r * 0.82, -r * 0.62, r * 0.3, r * 1.24);
    ctx.fillRect(r * 0.52, -r * 0.62, r * 0.3, r * 1.24);
    // Cute antennae
    ctx.fillRect(-r * 0.35, -r * 0.94, r * 0.12, r * 0.32);
    ctx.fillRect(r * 0.23, -r * 0.94, r * 0.12, r * 0.32);
    eyeY = -r * 0.12;
    eyeSep = r * 0.35;
  } else if (critter.kind === 'wolf') {
    // Minecraft-style Cube Wolf with pointy square ears!
    block(-r * 0.7, r * 0.42 + legSwing, r * 0.34, r * 0.52, '#94a3b8');
    block(r * 0.36, r * 0.42 - legSwing, r * 0.34, r * 0.52, '#94a3b8');
    block(-r * 0.84, -r * 0.26, r * 1.68, r * 0.82, '#cbd5e1');
    // Square ears
    block(-r * 0.72, -r * 1.14, r * 0.34, r * 0.38, '#64748b');
    block(r * 0.38, -r * 1.14, r * 0.34, r * 0.38, '#64748b');
    // Cube head
    block(-r * 0.76, -r * 0.82, r * 1.52, r * 1.1, '#e2e8f0');
    // Red collar when tamed!
    if (happy) block(-r * 0.78, r * 0.22, r * 1.56, r * 0.22, '#ef4444');
    // Snout
    block(-r * 0.32, -r * 0.05, r * 0.64, r * 0.38, '#94a3b8');
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(-r * 0.14, -r * 0.02, r * 0.28, r * 0.16);
    eyeY = -r * 0.36;
    eyeSep = r * 0.42;
  } else if (critter.kind === 'spider') {
    // Blocky Minecraft Cartoon Spider with 8 wiggling cube legs!
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 3; i++) {
        const w = Math.sin(time * 18 + i * 1.4) * r * 0.14;
        ctx.strokeStyle = '#1e1b4b';
        ctx.lineWidth = Math.max(4, size * 0.06);
        ctx.beginPath();
        ctx.moveTo(side * r * 0.6, -r * 0.1 + i * r * 0.22);
        ctx.lineTo(side * r * 1.25, r * 0.15 + i * r * 0.24 + w);
        ctx.stroke();
      }
    }
    ctx.lineWidth = lw;
    block(-r * 0.86, -r * 0.48, r * 1.72, r * 1.02, '#4c1d95');
    block(-r * 0.68, -r * 0.64, r * 1.36, r * 0.96, '#6d28d9');
    eyeY = -r * 0.2;
    eyeSep = r * 0.34;
  } else if (critter.kind === 'llama') {
    // Minecraft Spitty Space-Llama with tall cube neck + space helmet visor!
    block(-r * 0.66, r * 0.4 + legSwing, r * 0.32, r * 0.56, '#fde68a');
    block(r * 0.34, r * 0.4 - legSwing, r * 0.32, r * 0.56, '#fde68a');
    block(-r * 0.8, -r * 0.18, r * 1.6, r * 0.72, '#fef3c7');
    // Colorful space saddle blanket!
    block(-r * 0.74, -r * 0.14, r * 1.48, r * 0.45, '#a855f7');
    // Tall blocky llama neck + head + long ears
    block(-r * 0.44, -r * 1.12, r * 0.88, r * 1.05, '#fef3c7');
    block(-r * 0.42, -r * 1.5, r * 0.26, r * 0.42, '#fde68a');
    block(r * 0.16, -r * 1.5, r * 0.26, r * 0.42, '#fde68a');
    // Transparent space bubble helmet around llama head!
    ctx.fillStyle = 'rgba(125, 211, 252, 0.28)';
    ctx.beginPath(); ctx.arc(0, -r * 0.78, r * 0.66, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    eyeY = -r * 0.84;
    eyeSep = r * 0.24;
  } else {
    // Blocky Sneeze-Creeper! Cute chunky green voxel creeper with a tissue/runny nose!
    block(-r * 0.64, r * 0.46 + legSwing, r * 0.46, r * 0.48, '#16a34a');
    block(r * 0.18, r * 0.46 - legSwing, r * 0.46, r * 0.48, '#16a34a');
    block(-r * 0.54, -r * 0.24, r * 1.08, r * 0.78, '#22c55e'); // tall cube torso
    block(-r * 0.72, -r * 1.08, r * 1.44, r * 0.94, '#4ade80'); // iconic square creeper head
    // Iconic pixelated creeper frown (or big giggle smile when happy!)
    ctx.fillStyle = '#1e1b4b';
    if (!happy) {
      ctx.fillRect(-r * 0.22, -r * 0.56, r * 0.44, r * 0.22);
      ctx.fillRect(-r * 0.36, -r * 0.42, r * 0.2, r * 0.24);
      ctx.fillRect(r * 0.16, -r * 0.42, r * 0.2, r * 0.24);
    } else {
      ctx.fillStyle = '#fb7185';
      ctx.beginPath(); ctx.arc(0, -r * 0.44, r * 0.26, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    // Cute sniffle bubble if winding up sneeze!
    if (critter.sneezeWindup > 0) {
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath(); ctx.arc(r * 0.26, -r * 0.44, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    eyeY = -r * 0.76;
    eyeSep = r * 0.34;
  }

  // Blocky Pixel-Style Cartoon Eyes (turn glowing red when aggroed, like Minecraft bees/wolves!)
  const eSize = r * 0.28;
  ctx.fillStyle = aggro ? '#ef4444' : '#ffffff';
  ctx.fillRect(-eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize);
  ctx.strokeRect(-eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize);
  ctx.fillRect(eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize);
  ctx.strokeRect(eyeSep - eSize / 2, eyeY - eSize / 2, eSize, eSize);

  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(-eyeSep - eSize * 0.2, eyeY - eSize * 0.2, eSize * 0.45, eSize * 0.45);
  ctx.fillRect(eyeSep - eSize * 0.2, eyeY - eSize * 0.2, eSize * 0.45, eSize * 0.45);

  // Extra spider eyes!
  if (critter.kind === 'spider') {
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-r * 0.16, eyeY - r * 0.22, r * 0.12, r * 0.12);
    ctx.fillRect(r * 0.04, eyeY - r * 0.22, r * 0.12, r * 0.12);
  }

  // Frosting blindfold splat
  if (critter.frostedTimer > 0 && !happy) {
    ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = Math.max(2, size * 0.025);
    ctx.beginPath();
    ctx.arc(-eyeSep, eyeY, r * 0.3, 0, Math.PI * 2);
    ctx.arc(eyeSep, eyeY, r * 0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }

  // Floating soap bubble trap
  if (critter.bubbleTimer > 0 && !happy) {
    ctx.fillStyle = 'rgba(125, 211, 252, 0.38)';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(3, size * 0.045);
    ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Dizzy / Disco stars
  if (critter.dizzyTimer > 0 || critter.discoTimer > 0) {
    for (let i = 0; i < 3; i++) {
      const ang = time * 6.5 + (i * Math.PI * 2) / 3;
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#f472b6';
      ctx.font = `bold ${Math.max(12, Math.floor(size * 0.18))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(critter.discoTimer > 0 ? '🎵' : '★', Math.cos(ang) * r * 0.9, -r * 1.25 + Math.sin(ang) * r * 0.2);
    }
  }

  // Cheerful health bar if damaged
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

// Draw interactive & scenic open-world 3D props: Switches, Trees, Lollipops, Moon Mushrooms, Banana Peels, Gift Boxes, Cupcakes, Portal!
function drawCartoonProp(ctx, x, y, size, prop, time) {
  ctx.save();
  ctx.translate(x, y);
  const r = size * 0.36;

  if (prop.kind === 'switch') {
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = Math.max(3, size * 0.045);

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(-r * 0.65, r * 0.05, r * 1.3, r * 0.95, r * 0.2);
    ctx.fill(); ctx.stroke();

    const pulse = 1 + Math.sin(time * 7) * 0.09;
    if (prop.activated) {
      ctx.fillStyle = 'rgba(74, 222, 128, 0.38)';
      ctx.beginPath(); ctx.arc(0, -r * 0.25, r * 1.05 * pulse, 0, Math.PI * 2); ctx.fill();
    } else if (prop.highlight) {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.5)';
      ctx.beginPath(); ctx.arc(0, -r * 0.25, r * 1.18 * pulse, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = prop.activated ? '#4ade80' : (prop.color || '#ef4444');
    ctx.beginPath();
    ctx.arc(0, -r * 0.25, r * 0.74, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.font = `bold ${Math.max(16, Math.floor(size * 0.32))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1e1b4b';
    ctx.fillText(prop.activated ? '✅' : (prop.displayIcon || prop.label || '!'), 0, -r * 0.22);

    if (!prop.activated) {
      const floatY = -r * 1.42 + Math.sin(time * 7) * r * 0.1;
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
      if (badgeText && size > 42) {
        const fs = Math.max(11, Math.min(22, Math.floor(size * 0.145)));
        ctx.font = `900 ${fs}px "Trebuchet MS", sans-serif`;
        const tw = ctx.measureText(badgeText).width + 18;
        const bh = fs + 12;
        ctx.fillStyle = badgeBg;
        ctx.beginPath();
        ctx.roundRect(-tw / 2, floatY - bh / 2, tw, bh, 10);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e1b4b';
        ctx.fillText(badgeText, 0, floatY + 1);
      }
    }
  } else if (prop.kind === 'lollipop') {
    // Giant open-world Candy Lollipop Tree!
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(3, size * 0.04);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-r * 0.14, -r * 0.3, r * 0.28, r * 1.4);
    ctx.strokeRect(-r * 0.14, -r * 0.3, r * 0.28, r * 1.4);
    ctx.fillStyle = prop.color || '#f472b6';
    ctx.beginPath(); ctx.arc(0, -r * 0.65, r * 0.72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, size * 0.032);
    ctx.beginPath(); ctx.arc(0, -r * 0.65, r * 0.42, 0, Math.PI * 1.5); ctx.stroke();
  } else if (prop.kind === 'toytree') {
    // Chunky Minecraft-style Blocky Toy Tree!
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(3, size * 0.04);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(-r * 0.26, -r * 0.1, r * 0.52, r * 1.2);
    ctx.strokeRect(-r * 0.26, -r * 0.1, r * 0.52, r * 1.2);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(-r * 0.85, -r * 0.75, r * 1.7, r * 0.78);
    ctx.strokeRect(-r * 0.85, -r * 0.75, r * 1.7, r * 0.78);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(-r * 0.58, -r * 1.28, r * 1.16, r * 0.58);
    ctx.strokeRect(-r * 0.58, -r * 1.28, r * 1.16, r * 0.58);
  } else if (prop.kind === 'moonshroom') {
    // Glowing Space Cheese-Moon Mushroom!
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(3, size * 0.04);
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(-r * 0.25, 0, r * 0.5, r * 1.05);
    ctx.strokeRect(-r * 0.25, 0, r * 0.5, r * 1.05);
    ctx.fillStyle = prop.color || '#c084fc';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.82, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(-r * 0.32, -r * 0.35, r * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.24, -r * 0.45, r * 0.16, 0, Math.PI * 2); ctx.fill();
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
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(3, size * 0.045);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.48)';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-r * 0.72, -r * 0.55, r * 1.44, r * 1.25);
    ctx.strokeRect(-r * 0.72, -r * 0.55, r * 1.44, r * 1.25);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-r * 0.18, -r * 0.55, r * 0.36, r * 1.25);
    ctx.fillRect(-r * 0.72, -r * 0.1, r * 1.44, r * 0.32);
    ctx.font = `${Math.max(18, Math.floor(size * 0.36))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(prop.icon || '🎁', 0, -r * 0.85);
  } else if (prop.kind === 'portal') {
    const colors = ['#f43f5e', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a855f7'];
    for (let i = 0; i < colors.length; i++) {
      const pr = r * (1.38 - i * 0.18) + Math.sin(time * 6 + i) * 3;
      ctx.fillStyle = colors[(i + Math.floor(time * 5)) % colors.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 0.84, pr * 1.14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = Math.max(3, size * 0.045);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.15, r * 1.5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.max(12, Math.floor(size * 0.17))}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(prop.unlocked ? 'EXIT! 🌈' : 'CHEER GRUMPS!', 0, 5);
  }

  ctx.restore();
}

// Bigger, bolder, high-contrast cartoon 3D projectiles for all 6 weapons + enemy puffs + llama spit!
function drawProjectile(ctx, x, y, size, proj, time) {
  ctx.save();
  ctx.translate(x, y);
  const r = Math.max(12, size * 0.36);
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = Math.max(3, r * 0.16);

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
    // Funny white llama cartoon bubble-spit glob!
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
    ctx.font = `bold ${Math.max(12, Math.floor(r * 1.15))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚡', 0, 1);
  }

  ctx.restore();
}

// Hilarious animated first-person cartoon Weapon Viewmodels (ALL 6 + Comic Muzzle Starburst!)
function drawWeaponViewmodel(ctx, w, h, weaponId, recoil, walkBob, time, muzzleFlash) {
  ctx.save();
  const bobX = Math.cos(walkBob) * 14;
  const bobY = Math.abs(Math.sin(walkBob)) * 12;
  const kickY = recoil * 48;
  const kickScale = 1 + recoil * 0.15;

  ctx.translate(w * 0.5 + bobX, h - 8 + bobY + kickY);
  ctx.scale(kickScale, kickScale);

  // Comic starburst muzzle flash behind muzzle!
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
    ctx.beginPath(); ctx.roundRect(-78, -165, 156, 175, 28); ctx.fill(); ctx.stroke();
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
    ctx.beginPath(); ctx.roundRect(-72, -135, 144, 145, 24); ctx.fill(); ctx.stroke();
    const sq = Math.sin(time * 8) * 5;
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.roundRect(-42, -238 + sq, 84, 128, 36); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-16, -244 + sq, 15, 0, Math.PI * 2);
    ctx.arc(4, -252 + sq, 17, 0, Math.PI * 2);
    ctx.arc(22, -242 + sq, 14, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Blinking googly eyes!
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
    ctx.beginPath(); ctx.roundRect(-64, -145, 128, 155, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath(); ctx.roundRect(-38, -115, 76, 70, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(0, -195, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, -195, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(125, 211, 252, ${0.38 + Math.sin(time * 7) * 0.14})`;
    ctx.beginPath(); ctx.arc(0, -195, 45, 0, Math.PI * 2); ctx.fill();
  } else if (weaponId === 'trumpet') {
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.roundRect(-55, -135, 110, 145, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.ellipse(0, -182, 88 + recoil * 18, 60 + recoil * 12, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#92400e';
    ctx.beginPath(); ctx.ellipse(0, -182, 54, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    [-26, 0, 26].forEach((vx) => {
      ctx.fillStyle = '#f472b6';
      ctx.beginPath(); ctx.arc(vx, -92, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
  } else if (weaponId === 'disco') {
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.roundRect(-62, -145, 124, 155, 26); ctx.fill(); ctx.stroke();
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
    // 6th WEAPON: SQUEAK-O-RAY (Neon cyan toy shrink-ray topped with a bouncing rubber ducky!)
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath(); ctx.roundRect(-60, -145, 120, 155, 26); ctx.fill(); ctx.stroke();
    // Concentric shrink coils
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(-44, -172, 88, 18); ctx.strokeRect(-44, -172, 88, 18);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-32, -196, 64, 18); ctx.strokeRect(-32, -196, 64, 18);
    // Cute squeaky ducky dish on top!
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

window.CartoonArt = {
  TEX_SIZE,
  buildWallTextures,
  paintToyFaceGate,
  drawCartoonEnemy,
  drawBlockyCritter,
  drawCartoonProp,
  drawProjectile,
  drawWeaponViewmodel,
};

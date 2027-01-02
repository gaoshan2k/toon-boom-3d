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

  // 1: Emerald Valley Cliff Rock Wall (layered warm canyon stone + thick hanging green grass & vines!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#92400e');
    grad.addColorStop(0.55, '#78350f');
    grad.addColorStop(1, '#57534e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Sculpted cartoon canyon boulders
    ctx.strokeStyle = '#020617'; ctx.lineWidth = 5;
    for (let r = 0; r < 4; r++) {
      const y = 44 + r * 54;
      const off = (r % 2) * 56;
      for (let col = -1; col < 3; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#a16207' : '#854d0e';
        ctx.beginPath(); ctx.roundRect(col * 116 + off + 4, y, 108, 46, 14); ctx.fill(); ctx.stroke();
      }
    }
    // Lush hanging green meadow turf + scalloped grass cap along the cliff rim!
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(0, 0, 256, 42);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, 0, 256, 20);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(0, 34);
    for (let x = 0; x <= 256; x += 32) {
      ctx.quadraticCurveTo(x + 16, 62 + ((x / 32) % 2) * 14, x + 32, 34);
    }
    ctx.lineTo(256, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Cheerful tiny yellow/pink cliffside wildflowers
    const flCols = ['#fde047', '#f472b6', '#38bdf8'];
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = flCols[i % 3];
      ctx.beginPath(); ctx.arc(24 + i * 42, 24 + (i % 2) * 8, 5.5, 0, Math.PI * 2); ctx.fill();
    }
    textures[1] = c;
  }

  // 2: Mossy Canyon Totem Pillar (carved stone + glowing aqua water-rune + green moss cap!)
  {
    const c = makeCanvas();
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#64748b');
    grad.addColorStop(1, '#334155');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#020617'; ctx.lineWidth = 6;
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(14, 38, 228, 204, 16); ctx.fill(); ctx.stroke();

    // Glowing turquoise canyon rune medallion
    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath(); ctx.arc(128, 134, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#67e8f9';
    ctx.beginPath();
    ctx.moveTo(128, 92); ctx.lineTo(164, 134); ctx.lineTo(128, 176); ctx.lineTo(92, 134);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Lush mossy crown on top
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, 0, 256, 36);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, 0, 256, 16);
    ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(256, 36); ctx.stroke();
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

// 6 Unique Characterful Cartoon Monsters + Towering Overlord Boss (ZERO generic blobs!)
function drawCartoonEnemy(ctx, x, y, size, enemy, time) {
  ctx.save();

  const koProg = enemy.cheered ? Math.min(1, enemy.cheerFloat * 1.4) : 0;
  const leapLift = (!enemy.cheered && enemy.leapAir > 0) ? -Math.sin(enemy.leapAir * Math.PI) * size * 0.28 : 0;
  const isFlyer = enemy.kind === 'octo_ufo' || enemy.kind === 'wasp_bot' || enemy.kind === 'sprout';
  const hoverLift = isFlyer ? -size * (0.14 + Math.sin(time * 7 + enemy.bobOffset) * 0.07) : 0;
  ctx.translate(x, y + leapLift + hoverLift + (enemy.cheered ? koProg * size * 0.24 : 0));

  const walkCycle = time * 8.5 + enemy.bobOffset;
  const bounce = Math.sin(walkCycle) * 0.05;
  let scaleX = 1 + bounce;
  let scaleY = 1 - bounce;
  if (enemy.hitFlash > 0) {
    scaleX *= 1.22;
    scaleY *= 0.8;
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
  const charging = !enemy.cheered && enemy.chargeTimer > 0;
  const stepL = Math.sin(walkCycle) * r * 0.14;
  const stepR = -stepL;

  // Ground shadow
  if (!enemy.cheered) {
    ctx.fillStyle = 'rgba(2, 6, 23, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, r * (isFlyer ? 1.38 : 1.08), r * 0.92, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const bodyColor = enemy.hitFlash > 0 ? '#ffffff' : (enemy.color || '#38bdf8');
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.5, size * 0.042);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  let glintY = -r * 0.2;

  if (enemy.kind === 'dino_bot') {
    // 🦖 CYBER-REX MECH — Armored T-Rex silhouette with snapping jaw, back spikes, wagging tail & stomping claws!
    const wag = Math.sin(time * 9 + enemy.bobOffset) * r * 0.18;
    // Wagging spiked dino tail behind body
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(r * 0.45, r * 0.35);
    ctx.quadraticCurveTo(r * 1.25, r * 0.45 + wag, r * 1.48, -r * 0.05 + wag);
    ctx.lineTo(r * 0.72, r * 0.08);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Muscular stomping dino legs & claws
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-r * 0.62, r * 0.48 + stepL, r * 0.42, r * 0.56, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.18, r * 0.48 + stepR, r * 0.42, r * 0.56, r * 0.14); ctx.fill(); ctx.stroke();
    // Metal dino toe claws
    ctx.fillStyle = '#facc15';
    [-0.55, -0.34, 0.25, 0.46].forEach((tx, ti) => {
      const sy = ti < 2 ? stepL : stepR;
      ctx.beginPath();
      ctx.moveTo(tx * r - r * 0.06, r * 0.96 + sy);
      ctx.lineTo(tx * r, r * 1.12 + sy);
      ctx.lineTo(tx * r + r * 0.06, r * 0.96 + sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });

    // Armored T-Rex torso + golden belly plates
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.ellipse(0, r * 0.24, r * 0.72, r * 0.58, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.ellipse(0, r * 0.34, r * 0.42, r * 0.36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Stubby cyber-rex blaster arms!
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-r * 0.96, r * 0.08, r * 0.38, r * 0.22, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.58, r * 0.08, r * 0.38, r * 0.22, r * 0.08); ctx.fill(); ctx.stroke();

    // Big sculpted Dino Head + Back Crest Spikes (pops off crest on low HP!)
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#f97316';
      for (let sp = -1; sp <= 1; sp++) {
        ctx.beginPath();
        ctx.moveTo(sp * r * 0.28 - r * 0.14, -r * 0.92);
        ctx.lineTo(sp * r * 0.32, -r * 1.38);
        ctx.lineTo(sp * r * 0.28 + r * 0.14, -r * 0.92);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    const jawOpen = charging ? r * 0.24 : Math.abs(Math.sin(time * 5 + enemy.bobOffset)) * r * 0.1;
    // Lower jaw
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.roundRect(-r * 0.58, -r * 0.42 + jawOpen, r * 1.16, r * 0.32, r * 0.14); ctx.fill(); ctx.stroke();
    // Mouth interior + sharp cartoon teeth!
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(-r * 0.48, -r * 0.48, r * 0.96, r * 0.22 + jawOpen);
    ctx.fillStyle = '#ffffff';
    for (let tx = -0.36; tx <= 0.36; tx += 0.24) {
      ctx.beginPath();
      ctx.moveTo(tx * r - r * 0.08, -r * 0.48);
      ctx.lineTo(tx * r, -r * 0.28);
      ctx.lineTo(tx * r + r * 0.08, -r * 0.48);
      ctx.closePath(); ctx.fill();
    }
    // Upper snout & brow
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.roundRect(-r * 0.7, -r * 0.98, r * 1.4, r * 0.56, r * 0.22); ctx.fill(); ctx.stroke();
    // Fierce glowing Cyber-Rex eyes!
    ctx.fillStyle = lowHp ? '#fde047' : '#ef4444';
    ctx.beginPath(); ctx.ellipse(-r * 0.34, -r * 0.72, r * 0.18, r * 0.13, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.34, -r * 0.72, r * 0.18, r * 0.13, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    glintY = -r * 0.36;

  } else if (enemy.kind === 'octo_ufo') {
    // 🐙 OCTO-SAUCER — Hovering glass-dome alien UFO with 4 waving mechanical tentacles & blinking rainbow rim!
    // 4 animated curling tentacles dangling underneath!
    ctx.strokeStyle = '#020617';
    for (let t = 0; t < 4; t++) {
      const tx0 = (-0.66 + t * 0.44) * r;
      const sway = Math.sin(time * 7.5 + t * 1.4 + enemy.bobOffset) * r * 0.26;
      ctx.lineWidth = Math.max(5, size * 0.085);
      ctx.strokeStyle = '#020617';
      ctx.beginPath();
      ctx.moveTo(tx0, r * 0.26);
      ctx.quadraticCurveTo(tx0 + sway, r * 0.74, tx0 - sway * 0.5, r * 1.12);
      ctx.stroke();
      ctx.lineWidth = Math.max(3, size * 0.052);
      ctx.strokeStyle = bodyColor;
      ctx.stroke();
      // Glowing tentacle tip bulb
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2, size * 0.032);
      ctx.beginPath(); ctx.arc(tx0 - sway * 0.5, r * 1.12, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    ctx.lineWidth = Math.max(2.5, size * 0.042);
    // Wide Metallic UFO Saucer Ring
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.ellipse(0, r * 0.12, r * 1.28, r * 0.38, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.ellipse(0, r * 0.02, r * 1.12, r * 0.26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Blinking rainbow saucer rim lights!
    const rimCols = ['#f43f5e', '#facc15', '#4ade80', '#38bdf8', '#a855f7'];
    for (let k = -2; k <= 2; k++) {
      ctx.fillStyle = rimCols[(k + 2 + Math.floor(time * 8)) % rimCols.length];
      ctx.beginPath(); ctx.arc(k * r * 0.44, r * 0.12, r * 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Translucent Glass Dome + Goofy Alien Octo-Pilot inside!
    ctx.fillStyle = 'rgba(186, 230, 253, 0.52)';
    ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 0.82, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Little alien pilot head inside dome
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Big goofy glowing alien eyes (3 eyes!)
    [-0.2, 0, 0.2].forEach((ex, ei) => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex * r, -r * (ei === 1 ? 0.5 : 0.36), r * (ei === 1 ? 0.11 : 0.14), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#020617';
      ctx.beginPath(); ctx.arc(ex * r, -r * (ei === 1 ? 0.5 : 0.36), r * 0.055, 0, Math.PI * 2); ctx.fill();
    });
    // Poppable top antenna!
    if (!enemy.hatPopped) {
      ctx.beginPath(); ctx.moveTo(0, -r * 0.92); ctx.lineTo(0, -r * 1.28); ctx.stroke();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath(); ctx.arc(0, -r * 1.32, r * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    glintY = r * 0.12;

  } else if (enemy.kind === 'wasp_bot') {
    // 🐝 TURBO MECHA-WASP — Hovering sleek cyber-hornet with buzzing translucent neon wings & striped stinger!
    const wingFlap = Math.sin(time * 42 + enemy.bobOffset) * 0.45;
    // Rapidly buzzing translucent wings
    ctx.save(); ctx.translate(-r * 0.45, -r * 0.28); ctx.rotate(-0.4 + wingFlap);
    ctx.fillStyle = 'rgba(103, 232, 249, 0.68)';
    ctx.beginPath(); ctx.ellipse(-r * 0.68, -r * 0.18, r * 0.72, r * 0.28, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.translate(r * 0.45, -r * 0.28); ctx.rotate(0.4 - wingFlap);
    ctx.fillStyle = 'rgba(103, 232, 249, 0.68)';
    ctx.beginPath(); ctx.ellipse(r * 0.68, -r * 0.18, r * 0.72, r * 0.28, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Pointed Yellow-and-Black Striped Stinger Abdomen
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-r * 0.42, r * 0.15);
    ctx.quadraticCurveTo(0, r * 1.25, r * 0.42, r * 0.15);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-r * 0.34, r * 0.34, r * 0.68, r * 0.16);
    ctx.fillRect(-r * 0.22, r * 0.64, r * 0.44, r * 0.14);
    // Sharp metallic stinger tip
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.moveTo(-r * 0.12, r * 0.9); ctx.lineTo(0, r * 1.22); ctx.lineTo(r * 0.12, r * 0.9); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Twin Under-Wing Blaster Pods
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-r * 0.95, 0, r * 0.32, r * 0.42, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.63, 0, r * 0.32, r * 0.42, r * 0.1); ctx.fill(); ctx.stroke();

    // Sleek Armored Wasp Thorax & Head
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.ellipse(0, -r * 0.24, r * 0.62, r * 0.56, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Glowing Red Compound Goggles
    ctx.fillStyle = lowHp ? '#fde047' : '#ef4444';
    ctx.beginPath(); ctx.ellipse(-r * 0.28, -r * 0.28, r * 0.22, r * 0.26, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.28, -r * 0.28, r * 0.22, r * 0.26, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Jagged cyber antennae (pop off on low HP)
    if (!enemy.hatPopped) {
      ctx.beginPath();
      ctx.moveTo(-r * 0.24, -r * 0.76); ctx.lineTo(-r * 0.48, -r * 1.18); ctx.lineTo(-r * 0.68, -r * 1.08);
      ctx.moveTo(r * 0.24, -r * 0.76); ctx.lineTo(r * 0.48, -r * 1.18); ctx.lineTo(r * 0.68, -r * 1.08);
      ctx.stroke();
    }
    glintY = -r * 0.16;

  } else if (enemy.kind === 'golem') {
    // 🗿 LAVA CRAB-GOLEM — Wide volcanic rock-crab with 2 giant snapping magma pincers & glowing lava cracks!
    const snap = Math.abs(Math.sin(time * 7 + enemy.bobOffset)) * 0.38 + (charging ? 0.25 : 0);
    // Scuttling armored rock legs (2 per side)
    ctx.fillStyle = '#292524';
    for (const side of [-1, 1]) {
      const legBob = side < 0 ? stepL : stepR;
      ctx.beginPath(); ctx.roundRect(side * r * 0.72 - r * 0.16, r * 0.42 + legBob, r * 0.32, r * 0.6, r * 0.1); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(side * r * 1.02 - r * 0.14, r * 0.34 - legBob, r * 0.28, r * 0.56, r * 0.1); ctx.fill(); ctx.stroke();
    }

    // Giant Snapping Magma Pincer Claws (Left & Right!)
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * r * 1.12, -r * 0.22);
      ctx.fillStyle = bodyColor;
      // Outer claw half
      ctx.save(); ctx.rotate(side * (-0.35 - snap));
      ctx.beginPath(); ctx.arc(0, 0, r * 0.46, Math.PI * 0.2, Math.PI * 1.35); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      // Inner claw half
      ctx.save(); ctx.rotate(side * (0.25 + snap));
      ctx.beginPath(); ctx.arc(0, 0, r * 0.38, -Math.PI * 0.35, Math.PI * 0.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // Cracked Volcanic Rock Crab Carapace
    if (!enemy.hatPopped) {
      // Poppable Volcanic Magma Crown Spike!
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-r * 0.24, -r * 0.56);
      ctx.lineTo(0, -r * 1.12);
      ctx.lineTo(r * 0.24, -r * 0.56);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#44403c';
    ctx.beginPath(); ctx.ellipse(0, r * 0.08, r * 1.04, r * 0.76, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Glowing molten magma veins across carapace!
    ctx.strokeStyle = '#f97316'; ctx.lineWidth = Math.max(2.5, size * 0.036);
    ctx.beginPath();
    ctx.moveTo(-r * 0.68, -r * 0.18); ctx.lineTo(-r * 0.2, r * 0.14); ctx.lineTo(r * 0.28, -r * 0.12); ctx.lineTo(r * 0.68, r * 0.2);
    ctx.stroke();
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2.5, size * 0.042);

    // Eye Stalks with fierce glowing amber crab eyes!
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.roundRect(-r * 0.46, -r * 1.02, r * 0.22, r * 0.48, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.24, -r * 1.02, r * 0.22, r * 0.48, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(-r * 0.35, -r * 1.02, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.35, -r * 1.02, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(-r * 0.35, -r * 1.02, r * 0.09, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.35, -r * 1.02, r * 0.09, 0, Math.PI * 2); ctx.fill();
    glintY = -r * 0.18;

  } else if (enemy.kind === 'knight_bot') {
    // ⚔️ LASER KNIGHT-MECH — Tall armored sci-fi knight with crested plume helm, glowing energy shield & plasma lance!
    // Armored Greave Legs
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-r * 0.56, r * 0.42 + stepL, r * 0.4, r * 0.62, r * 0.12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.16, r * 0.42 + stepR, r * 0.4, r * 0.62, r * 0.12); ctx.fill(); ctx.stroke();

    // Armored Knight Breastplate + Shoulder Pauldrons
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-r * 0.72, -r * 0.44, r * 1.44, r * 0.96, r * 0.22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.arc(-r * 0.78, -r * 0.24, r * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.78, -r * 0.24, r * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Glowing Energy Kite-Shield on Left Arm!
    ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
    ctx.beginPath();
    ctx.moveTo(-r * 1.24, -r * 0.36);
    ctx.lineTo(-r * 0.58, -r * 0.36);
    ctx.lineTo(-r * 0.62, r * 0.38);
    ctx.lineTo(-r * 0.91, r * 0.72);
    ctx.lineTo(-r * 1.2, r * 0.38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(-r * 0.91, r * 0.08, r * 0.16, 0, Math.PI * 2); ctx.fill();

    // Crackling Plasma Lance on Right Arm!
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(r * 0.88, r * 0.35);
    ctx.lineTo(r * 1.12, -r * 1.18);
    ctx.lineTo(r * 1.26, r * 0.35);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Tall Crested Knight Helmet + Flowing Plume!
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(-r * 0.18, -r * 1.06);
      ctx.quadraticCurveTo(0, -r * 1.62, r * 0.58, -r * 1.28);
      ctx.lineTo(r * 0.18, -r * 1.02);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.roundRect(-r * 0.54, -r * 1.12, r * 1.08, r * 0.74, r * 0.24); ctx.fill(); ctx.stroke();
    // Glowing T-Visor Slit
    ctx.fillStyle = '#020617';
    ctx.fillRect(-r * 0.42, -r * 0.84, r * 0.84, r * 0.18);
    ctx.fillRect(-r * 0.1, -r * 0.84, r * 0.2, r * 0.42);
    ctx.fillStyle = lowHp ? '#fde047' : '#38bdf8';
    ctx.fillRect(-r * 0.34, -r * 0.8, r * 0.68, r * 0.1);
    glintY = -r * 0.74;

  } else if (enemy.kind === 'astro_squid') {
    // 👾 STAR-PHANTOM STRIDER — Towering tripod alien mech with glowing cyclops dome & twin orbiting satellites!
    // 3 Long Articulated Strider Tripod Legs!
    ctx.lineWidth = Math.max(4, size * 0.068);
    const legAngles = [[-0.95, stepL], [0, -stepL * 0.5], [0.95, stepR]];
    for (const [lx, lOff] of legAngles) {
      ctx.strokeStyle = '#020617';
      ctx.beginPath();
      ctx.moveTo(lx * r * 0.4, r * 0.12);
      ctx.lineTo(lx * r * 1.18, r * 0.45 + lOff * 0.5);
      ctx.lineTo(lx * r * 0.88, r * 1.08 + lOff);
      ctx.stroke();
      ctx.lineWidth = Math.max(2.4, size * 0.038);
      ctx.strokeStyle = '#64748b';
      ctx.stroke();
      ctx.lineWidth = Math.max(4, size * 0.068);
    }
    ctx.lineWidth = Math.max(2.5, size * 0.042);
    ctx.strokeStyle = '#020617';

    // Twin Orbiting Mini-Satellite Orbs!
    for (let s = 0; s < 2; s++) {
      const ang = time * 4.2 + s * Math.PI + enemy.bobOffset;
      const ox = Math.cos(ang) * r * 1.18;
      const oy = -r * 0.42 + Math.sin(ang) * r * 0.25;
      ctx.fillStyle = s === 0 ? '#22d3ee' : '#f43f5e';
      ctx.beginPath(); ctx.arc(ox, oy, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Poppable Cosmic Crystal Spire on Top of Strider Dome!
    if (!enemy.hatPopped) {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(-r * 0.2, -r * 1.12);
      ctx.lineTo(0, -r * 1.62);
      ctx.lineTo(r * 0.2, -r * 1.12);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Tall Crystal Strider Dome + Giant Glowing Cyclops Eye!
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, r * 0.26);
    ctx.quadraticCurveTo(-r * 0.82, -r * 1.12, 0, -r * 1.24);
    ctx.quadraticCurveTo(r * 0.82, -r * 1.12, r * 0.72, r * 0.26);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Giant Glowing Cyclops Visor Eye
    ctx.fillStyle = '#020617';
    ctx.beginPath(); ctx.arc(0, -r * 0.42, r * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = lowHp ? '#fde047' : '#38bdf8';
    ctx.beginPath(); ctx.arc(Math.sin(time * 5 + enemy.bobOffset) * r * 0.12, -r * 0.42, r * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-r * 0.08, -r * 0.5, r * 0.08, 0, Math.PI * 2); ctx.fill();
    glintY = -r * 0.42;

  } else if (enemy.kind === 'boss') {
    // 👑 OVERLORD MEGA-BOT — Towering Multi-Limbed 3-Phase Super-Mech Boss!
    // Heavy Hydraulic Stomping Legs
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-r * 0.74, r * 0.56 + stepL, r * 0.5, r * 0.56, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.24, r * 0.56 + stepR, r * 0.5, r * 0.56, r * 0.14); ctx.fill(); ctx.stroke();

    // Twin Heavy Plasma Cannon Arms!
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(-r * 1.48, -r * 0.05, r * 0.56, r * 0.52, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.92, -r * 0.05, r * 0.56, r * 0.52, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.arc(-r * 1.28, r * 0.22, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 1.28, r * 0.22, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Twin Shoulder Rocket Pods
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(-r * 1.32, -r * 0.88, r * 0.48, r * 0.72, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.84, -r * 0.88, r * 0.48, r * 0.72, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    [-1.08, 1.08].forEach((ox) => {
      ctx.beginPath(); ctx.arc(ox * r, -r * 0.64, r * 0.14, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ox * r, -r * 0.36, r * 0.14, 0, Math.PI * 2); ctx.fill();
    });

    // Armored Super-Mech Torso
    ctx.fillStyle = enemy.hitFlash > 0 ? '#ffffff' : (enemy.bossPhase === 3 ? '#dc2626' : '#334155');
    ctx.beginPath(); ctx.roundRect(-r * 0.94, -r * 0.84, r * 1.88, r * 1.56, r * 0.32); ctx.fill(); ctx.stroke();
    // Glowing Chest Reactor Core
    const corePulse = 1 + Math.sin(time * (enemy.bossPhase >= 2 ? 18 : 8)) * 0.14;
    ctx.fillStyle = enemy.bossPhase === 3 ? '#fde047' : '#38bdf8';
    ctx.beginPath(); ctx.arc(0, r * 0.28, r * 0.32 * corePulse, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Spiked Golden Mecha Crown Crest!
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-r * 0.65, -r * 0.84); ctx.lineTo(-r * 0.74, -r * 1.44); ctx.lineTo(-r * 0.24, -r * 1.06);
    ctx.lineTo(0, -r * 1.56); ctx.lineTo(r * 0.24, -r * 1.06); ctx.lineTo(r * 0.74, -r * 1.44); ctx.lineTo(r * 0.65, -r * 0.84);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Sweeping Red Boss Visor Bar
    ctx.fillStyle = '#020617';
    ctx.beginPath(); ctx.roundRect(-r * 0.68, -r * 0.52, r * 1.36, r * 0.42, r * 0.16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = lowHp ? '#fde047' : '#f43f5e';
    ctx.beginPath(); ctx.roundRect(-r * 0.56, -r * 0.41, r * 1.12, r * 0.2, r * 0.08); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(Math.sin(time * 9) * r * 0.32, -r * 0.31, r * 0.1, 0, Math.PI * 2); ctx.fill();
    glintY = -r * 0.31;

  } else {
    // Mini Boss Drone / Fallback Hover-Drone with twin rotor blades!
    const spin = Math.sin(time * 30) * r * 0.55;
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = Math.max(2.5, size * 0.04);
    ctx.beginPath(); ctx.moveTo(-spin, -r * 0.96); ctx.lineTo(spin, -r * 0.96); ctx.stroke();
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2.5, size * 0.042);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.65); ctx.lineTo(0, -r * 0.96); ctx.stroke();
    ctx.fillStyle = bodyColor;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.78, r * 0.58, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#020617';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
    glintY = 0;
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

  // Attack Charging Telegraph Glint (signals incoming bolt for dodging or Right-Click Kick-Parry!)
  if (charging) {
    const maxCharge = enemy.isBoss ? 0.5 : 0.65;
    const prog = Math.max(0, Math.min(1, 1 - enemy.chargeTimer / maxCharge));
    const glintR = r * (0.35 + prog * 0.52);
    ctx.save();
    ctx.translate(0, glintY);
    ctx.rotate(time * 24);
    ctx.fillStyle = (enemy.kind === 'golem' || enemy.kind === 'knight_bot') ? '#f97316' : '#fef08a';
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

  // Crisp HP Bar for damaged monsters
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
  } else if (prop.kind === 'tree') {
    // Lush Layered Cartoon Valley Pine / Meadow Tree!
    const sway = Math.sin(time * 2.4 + prop.x * 1.7) * r * 0.06;
    ctx.fillStyle = 'rgba(2, 6, 23, 0.24)';
    ctx.beginPath(); ctx.ellipse(0, r * 1.05, r * 0.72, r * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    // Sturdy brown trunk
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.roundRect(-r * 0.22, r * 0.15, r * 0.44, r * 0.9, r * 0.1); ctx.fill(); ctx.stroke();
    // 3 scalloped cartoon foliage tiers!
    const tiers = [
      { y: r * 0.26, w: r * 1.08, h: r * 0.75, col: '#15803d' },
      { y: -r * 0.24, w: r * 0.88, h: r * 0.68, col: '#16a34a' },
      { y: -r * 0.72, w: r * 0.62, h: r * 0.58, col: '#4ade80' },
    ];
    for (const tr of tiers) {
      ctx.fillStyle = tr.col;
      ctx.beginPath();
      ctx.moveTo(sway, tr.y - tr.h);
      ctx.lineTo(-tr.w + sway * 0.5, tr.y);
      ctx.quadraticCurveTo(0, tr.y + r * 0.16, tr.w + sway * 0.5, tr.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (prop.kind === 'lily') {
    // Floating Pond Lily Pad + Blooming Pink/Gold Lotus Flower!
    const bob = Math.sin(time * 3.8 + prop.x * 2) * r * 0.08;
    ctx.translate(0, r * 0.62 + bob);
    // Water ripple ring
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.75)';
    ctx.lineWidth = Math.max(1.8, size * 0.025);
    ctx.beginPath(); ctx.ellipse(0, r * 0.08, r * 0.96, r * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
    // Green notched lily pad
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2, size * 0.036);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.76, r * 0.24, 0, 0.28, Math.PI * 2 - 0.18); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Blooming pink lotus petals!
    ctx.fillStyle = '#f472b6';
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath(); ctx.ellipse(k * r * 0.2, -r * 0.16, r * 0.18, r * 0.26, k * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.13, 0, Math.PI * 2); ctx.fill();
  } else if (prop.kind === 'mushroom') {
    // Goofy Giant Cartoon Red-and-White Polka-Dot Toadstool!
    ctx.fillStyle = 'rgba(2, 6, 23, 0.24)';
    ctx.beginPath(); ctx.ellipse(0, r * 1.0, r * 0.68, r * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath(); ctx.roundRect(-r * 0.28, r * 0.08, r * 0.56, r * 0.92, r * 0.16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.ellipse(0, r * 0.06, r * 0.88, r * 0.54, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-r * 0.36, -r * 0.16, r * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.12, -r * 0.28, r * 0.16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.44, -r * 0.1, r * 0.12, 0, Math.PI * 2); ctx.fill();
  } else if (prop.kind === 'crystal') {
    // Glowing Faceted Magic Lagoon / Waterfall Crystal Cluster!
    const col = prop.color || '#22d3ee';
    const glow = 0.72 + Math.sin(time * 6 + prop.x) * 0.25;
    ctx.fillStyle = col;
    ctx.globalAlpha = glow * 0.35;
    ctx.beginPath(); ctx.arc(0, r * 0.15, r * 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    // Left & right side crystal shards
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(-r * 0.68, r * 0.98); ctx.lineTo(-r * 0.84, -r * 0.18); ctx.lineTo(-r * 0.36, -r * 0.42); ctx.lineTo(-r * 0.18, r * 0.98); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.2, r * 0.98); ctx.lineTo(r * 0.42, -r * 0.32); ctx.lineTo(r * 0.86, -r * 0.08); ctx.lineTo(r * 0.66, r * 0.98); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tall center prism
    ctx.beginPath(); ctx.moveTo(-r * 0.34, r * 1.0); ctx.lineTo(-r * 0.3, -r * 0.56); ctx.lineTo(0, -r * 1.08); ctx.lineTo(r * 0.3, -r * 0.56); ctx.lineTo(r * 0.34, r * 1.0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.86); ctx.lineTo(0, -r * 0.48); ctx.lineTo(-r * 0.16, r * 0.52); ctx.closePath(); ctx.fill();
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
      const pr = Math.max(1, r * (1.38 - i * 0.18) + Math.sin(time * 7 + i) * Math.min(3, r * 0.14));
      ctx.fillStyle = colors[(i + Math.floor(time * 6)) % colors.length];
      ctx.beginPath(); ctx.ellipse(0, 0, pr * 0.84, pr * 1.16, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.14, r * 1.48, 0, 0, Math.PI * 2); ctx.stroke();
    drawPropLabel(
      ctx,
      prop.unlocked ? '🏁 EXIT OPEN!' : '🔒 CLEAR MONSTERS!',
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
      const rr = Math.max(1, r * (0.9 - k * 0.24) + Math.sin(spin + k) * r * 0.06);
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
  } else if (prop.kind === 'zipline_start') {
    // 🎢 TALL GLOWING ZIPLINE LAUNCH TOWER (Walk up to auto-hook & zip across the map!)
    const col = prop.color || '#facc15';
    const pulse = 1 + Math.sin(time * 7 + prop.x) * 0.1;
    // Base ground ring
    ctx.fillStyle = 'rgba(250, 204, 21, 0.34)';
    ctx.beginPath(); ctx.ellipse(0, r * 1.15, r * 1.32 * pulse, r * 0.34, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, size * 0.032);
    ctx.beginPath(); ctx.ellipse(0, r * 1.15, r * 1.12 * pulse, r * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2.4, size * 0.042);

    // Twin steel-and-wood gantry legs rising up to overhead pulley crossbar!
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-r * 0.78, -r * 1.48, r * 0.28, r * 2.66, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.50, -r * 1.48, r * 0.28, r * 2.66, r * 0.08); ctx.fill(); ctx.stroke();
    // High-contrast hazard stripes on legs
    ctx.fillStyle = col;
    ctx.fillRect(-r * 0.76, -r * 0.55, r * 0.24, r * 0.28);
    ctx.fillRect(r * 0.52, -r * 0.55, r * 0.24, r * 0.28);
    ctx.fillRect(-r * 0.76, r * 0.28, r * 0.24, r * 0.28);
    ctx.fillRect(r * 0.52, r * 0.28, r * 0.24, r * 0.28);

    // Overhead crossbar + glowing chevron launch arch
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(-r * 0.96, -r * 1.66, r * 1.92, r * 0.36, r * 0.12); ctx.fill(); ctx.stroke();
    // Spinning gold pulley wheel & hanging yellow handlebar!
    ctx.save();
    ctx.translate(0, -r * 1.18);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.rotate(time * 9);
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2, size * 0.03);
    ctx.beginPath(); ctx.moveTo(-r * 0.26, 0); ctx.lineTo(r * 0.26, 0); ctx.moveTo(0, -r * 0.26); ctx.lineTo(0, r * 0.26); ctx.stroke();
    ctx.restore();
    // Hanging zipline handlebar ready for grab!
    const swing = Math.sin(time * 5 + prop.y) * r * 0.1;
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2.4, size * 0.04);
    ctx.beginPath(); ctx.moveTo(0, -r * 0.84); ctx.lineTo(swing, -r * 0.34); ctx.stroke();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(3, size * 0.055);
    ctx.beginPath(); ctx.moveTo(swing - r * 0.38, -r * 0.34); ctx.lineTo(swing + r * 0.38, -r * 0.34); ctx.stroke();
    // Animated launch chevron glow
    const chevOff = Math.sin(time * 8) * r * 0.08;
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2, size * 0.032);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.02 + chevOff); ctx.lineTo(r * 0.32, r * 0.32 + chevOff); ctx.lineTo(-r * 0.32, r * 0.32 + chevOff);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    if (size > 24) {
      drawPropLabel(ctx, prop.label || '🎢 ZIPLINE!', -r * 2.02, Math.max(size, 44), '#ca8a04', '#020617');
    }
  } else if (prop.kind === 'zipline_end') {
    // 🏁 CUSHIONED ZIPLINE LANDING PAD & ANCHOR PYLON!
    const col = prop.color || '#38bdf8';
    // Cushioned target landing mat on the ground
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.ellipse(0, r * 1.12, r * 1.24, r * 0.34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, r * 1.12, r * 0.88, r * 0.23, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(0, r * 1.12, r * 0.44, r * 0.12, 0, 0, Math.PI * 2); ctx.fill();
    // Sturdy cable anchor post behind pad
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(-r * 0.22, -r * 1.26, r * 0.44, r * 2.32, r * 0.1); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(0, -r * 1.14, r * 0.32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, -r * 1.14, r * 0.14, 0, Math.PI * 2); ctx.fill();
    if (size > 34) {
      drawPropLabel(ctx, '🏁 ZIP LANDING', -r * 1.66, Math.max(size, 40), '#0369a1', '#ffffff');
    }
  }

  ctx.restore();
}

// 6 Expressive Heroic Animal Companions (Cyber Pup, Turbo Fox, Robo Owl, Mecha Panda, Mini Dragon, Star Llama!)
// Actively stand in front to GUARD with energy shields, BLOCK/DEFLECT shots, LUNGE-ATTACK, FETCH loot & SCOUT!
function drawAnimalCompanion(ctx, x, y, size, animal, time) {
  ctx.save();
  const sp = animal.species || 'pup';
  const lvl = animal.level || 1;
  const aiState = animal.tamed ? (animal.aiState || 'scout') : 'wild';
  const isBlocking = animal.tamed && (animal.shieldFlash || 0) > 0;
  const isAttacking = animal.tamed && ((animal.attackAnim || 0) > 0 || aiState === 'attack');
  const isGuarding = animal.tamed && aiState === 'guard';
  const isFetching = animal.tamed && aiState === 'fetch';
  const isHeroPose = isBlocking || isAttacking || isGuarding;

  const bobFreq = isFetching ? 14 : (isGuarding ? 7.5 : (animal.tamed ? 9.5 : 5));
  const hover = (sp === 'owl' || sp === 'dragon')
    ? -size * (0.18 + Math.sin(time * 7 + (animal.bobOffset || 0)) * 0.08)
    : -Math.abs(Math.sin(time * bobFreq + (animal.bobOffset || 0))) * size * (isFetching ? 0.14 : 0.1);

  // Upgraded pets grow slightly bigger & prouder, and lunge dynamically when attacking or blocking!
  const attackBoost = (animal.attackAnim || 0) > 0 ? Math.sin(Math.min(1, animal.attackAnim / 0.42) * Math.PI) * 0.15 : 0;
  const blockBoost = isBlocking ? Math.min(0.14, animal.shieldFlash * 0.18) : 0;
  const lvlScale = (animal.tamed ? (1 + (lvl - 1) * 0.07) : 1.0) * (1 + attackBoost + blockBoost);
  const tilt = isAttacking
    ? Math.sin(time * 24) * 0.09
    : (isFetching ? Math.sin(time * 16 + (animal.bobOffset || 0)) * 0.1 : 0);

  ctx.translate(x, y + hover);
  if (tilt !== 0) ctx.rotate(tilt);
  ctx.scale(lvlScale, lvlScale);

  const r = size * 0.34;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.4, size * 0.042);
  ctx.lineJoin = 'round';

  // Ground shadow + glowing team/guard/wild halo
  ctx.fillStyle = 'rgba(2, 6, 23, 0.28)';
  ctx.beginPath(); ctx.ellipse(0, r * 1.08, r * 0.86, r * 0.22, 0, 0, Math.PI * 2); ctx.fill();

  const auraPulse = 1 + Math.sin(time * 7 + (animal.bobOffset || 0)) * 0.1;
  ctx.fillStyle = !animal.tamed
    ? 'rgba(244, 114, 182, 0.35)'
    : isBlocking
      ? 'rgba(56, 189, 248, 0.52)'
      : isGuarding
        ? 'rgba(34, 211, 238, 0.38)'
        : isFetching
          ? 'rgba(250, 204, 21, 0.40)'
          : (lvl >= 3 ? 'rgba(250, 204, 21, 0.35)' : 'rgba(74, 222, 128, 0.32)');
  ctx.beginPath(); ctx.arc(0, 0, r * (isGuarding || isBlocking ? 1.38 : 1.24) * auraPulse, 0, Math.PI * 2); ctx.fill();

  // Vanguard Guard Ground Ring when actively standing in front protecting the player!
  if (isGuarding || isBlocking) {
    ctx.save();
    ctx.strokeStyle = isBlocking ? '#facc15' : '#38bdf8';
    ctx.lineWidth = Math.max(2.2, size * 0.036);
    ctx.beginPath();
    ctx.ellipse(0, r * 1.04, r * 1.18 * auraPulse, r * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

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
    const flap = Math.sin(time * (isHeroPose ? 20 : 14) + (animal.bobOffset || 0)) * 0.46;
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
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.ellipse(-r * 0.34, -r * 0.08, r * 0.24, r * 0.2, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(r * 0.34, -r * 0.08, r * 0.24, r * 0.2, 0.2, 0, Math.PI * 2); ctx.fill();
  } else if (sp === 'dragon') {
    // 🐉 Mini Dragon — flapping crimson wings, gold horns & blazing belly!
    const flap = Math.sin(time * (isHeroPose ? 18 : 12) + (animal.bobOffset || 0)) * 0.42;
    ctx.fillStyle = '#f97316';
    ctx.save(); ctx.translate(-r * 0.68, -r * 0.1); ctx.rotate(flap);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-r * 0.9, -r * 0.52); ctx.lineTo(-r * 0.68, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(r * 0.68, -r * 0.1); ctx.rotate(-flap);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.9, -r * 0.52); ctx.lineTo(r * 0.68, r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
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

  // Expressive Eyes — Bright Sparkly when scouting/happy, Determined Superhero Brows when Guarding/Attacking!
  const eyeY = sp === 'pet_llama' ? -r * 0.34 : -r * 0.12;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-r * 0.32, eyeY, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(r * 0.32, eyeY, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = isBlocking ? '#0284c7' : '#020617';
  ctx.beginPath(); ctx.arc(-r * 0.3, eyeY, r * 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(r * 0.3, eyeY, r * 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-r * 0.34, eyeY - r * 0.05, r * 0.04, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(r * 0.26, eyeY - r * 0.05, r * 0.04, 0, Math.PI * 2); ctx.fill();

  if (isHeroPose) {
    // Determined heroic angled eyebrows!
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = Math.max(2.4, size * 0.044);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.56, eyeY - r * 0.28); ctx.lineTo(-r * 0.12, eyeY - r * 0.14);
    ctx.moveTo(r * 0.56, eyeY - r * 0.28); ctx.lineTo(r * 0.12, eyeY - r * 0.14);
    ctx.stroke();
  }

  if (sp !== 'owl') {
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2, size * 0.032);
    if (isAttacking) {
      // Energetic heroic battle shout!
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.ellipse(0, eyeY + r * 0.34, r * 0.22, r * 0.16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, eyeY + r * 0.32, r * 0.18, 0.15, Math.PI - 0.15); ctx.stroke();
    }
  }

  // Heroic Energy Star Burst when attacking!
  if ((animal.attackAnim || 0) > 0.05) {
    const aProg = Math.min(1, animal.attackAnim / 0.42);
    ctx.save();
    ctx.translate(r * 0.85, -r * 0.05);
    ctx.rotate(time * 22);
    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = Math.max(1.8, size * 0.028);
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const rr = (k % 2 === 0 ? r * 0.48 : r * 0.2) * aProg;
      const ang = (k * Math.PI) / 4;
      if (k === 0) ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
      else ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // Golden Sparkles when zooming out to Fetch Loot!
  if (isFetching) {
    ctx.save();
    for (let k = 0; k < 3; k++) {
      const sa = time * 8 + k * 2.1;
      ctx.fillStyle = k % 2 === 0 ? '#facc15' : '#ffffff';
      ctx.beginPath();
      ctx.arc(Math.cos(sa) * r * 1.05, Math.sin(sa) * r * 0.75, Math.max(2.5, r * 0.14), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Raised Energy Buckler Shield when actively GUARDING in front of player!
  if (isGuarding && !isBlocking) {
    ctx.save();
    ctx.translate(r * 0.78, r * 0.08);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = Math.max(2.2, size * 0.036);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.58);
    ctx.lineTo(r * 0.44, -r * 0.34);
    ctx.lineTo(r * 0.34, r * 0.34);
    ctx.lineTo(0, r * 0.62);
    ctx.lineTo(-r * 0.34, r * 0.34);
    ctx.lineTo(-r * 0.44, -r * 0.34);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // FULL HEXAGONAL ENERGY SHIELD BUBBLE when actively Blocking / Deflecting a shot!
  if (isBlocking) {
    const sf = Math.min(1, animal.shieldFlash / 0.7);
    ctx.save();
    ctx.globalAlpha = 0.38 + sf * 0.45;
    ctx.fillStyle = lvl >= 3 ? 'rgba(250, 204, 21, 0.38)' : 'rgba(56, 189, 248, 0.42)';
    ctx.strokeStyle = lvl >= 3 ? '#fde047' : '#7dd3fc';
    ctx.lineWidth = Math.max(3, size * 0.052);
    const sr = r * (1.42 + (1 - sf) * 0.28);
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 + time * 3;
      const hx = Math.cos(a) * sr;
      const hy = Math.sin(a) * sr;
      if (k === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(2, size * 0.028);
    ctx.beginPath(); ctx.arc(0, 0, sr * 0.86, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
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

  // Dynamic Action Pet / Wild Label!
  const topY = sp === 'pet_llama' ? -r * 1.72 : -r * 1.45;
  if (animal.tamed) {
    let badgeTxt = `${animal.emoji || '🐾'} Lv.${lvl}`;
    let badgeBg = lvl >= 3 ? '#ca8a04' : '#15803d';
    if (isBlocking) {
      badgeTxt = lvl >= 3 ? '🛡️ DEFLECT!' : '🛡️ BLOCKED!';
      badgeBg = '#0284c7';
    } else if (isAttacking) {
      badgeTxt = `${animal.emoji || '⚡'} ATTACK!`;
      badgeBg = '#ea580c';
    } else if (isFetching) {
      badgeTxt = '🎁 FETCH!';
      badgeBg = '#ca8a04';
    } else if (isGuarding) {
      badgeTxt = `🛡️ GUARD Lv.${lvl}`;
      badgeBg = '#0e7490';
    }
    drawPropLabel(ctx, badgeTxt, topY, Math.max(size, 44), badgeBg, '#ffffff');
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

// Expressive Animated 3D Cartoon Explorer Hero (Default Simple 3D Mode — Seen from Behind!)
// Displays running boots, glowing Jetpack with flames, fluttering scarf, all 8 blasters w/ recoil & muzzle flash,
// Rocket-Kick boot flare, shield/turbo auras, AND overhead Zipline Handlebar + spinning pulley grip!
function drawCartoonHero(ctx, x, y, size, hero, time) {
  ctx.save();
  const r = size * 0.34;
  const moving = Boolean(hero.isMoving && !hero.onZipline);
  const dashing = Boolean(hero.dashing);
  const onZip = Boolean(hero.onZipline);
  const airH = hero.jumpZ || 0;
  const walkBob = hero.walkBob || 0;
  const recoil = hero.recoil || 0;
  const muzzleFlash = hero.muzzleFlash || 0;
  const kickAnim = hero.kickAnim || 0;
  const wId = hero.weaponId || 'plasma';
  const alpha = hero.alpha != null ? hero.alpha : 1;

  ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
  ctx.translate(x, y);

  // Subtle lean when dashing, zipping, or bobbing while running
  const runHop = moving ? -Math.abs(Math.sin(walkBob)) * r * 0.16 : 0;
  const zipSway = onZip ? Math.sin(time * 9) * 0.08 : 0;
  const bodyTilt = zipSway + (moving ? Math.sin(walkBob) * 0.045 : 0);

  // Ground shadow right under feet (shrinks slightly when jumping/zipping high!)
  if (!onZip) {
    const shScale = Math.max(0.42, 1 - airH * 0.35);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, r * 1.4, r * 0.92 * shScale, r * 0.24 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.translate(0, runHop);
  if (bodyTilt !== 0) ctx.rotate(bodyTilt);

  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.4, size * 0.036);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Powerup auras behind hero
  if (hero.turbo > 0) {
    ctx.fillStyle = `rgba(249, 115, 22, ${0.28 + Math.sin(time * 18) * 0.1})`;
    ctx.beginPath(); ctx.arc(0, r * 0.05, r * 1.42, 0, Math.PI * 2); ctx.fill();
  }
  if (hero.shield > 0) {
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = Math.max(2.4, size * 0.034);
    ctx.beginPath(); ctx.arc(0, r * 0.04, r * 1.38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // ===== 1. ANIMATED LEGS & CARTOON ADVENTURE BOOTS =====
  const strideL = onZip ? Math.sin(time * 11) * r * 0.22 : (moving ? Math.sin(walkBob) * r * 0.26 : 0);
  const strideR = onZip ? -Math.sin(time * 11) * r * 0.22 : -strideL;
  const footBaseY = onZip ? r * 1.18 : r * 1.06;

  // Left Leg & Boot
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath(); ctx.roundRect(-r * 0.44, r * 0.42, r * 0.34, r * 0.62 + strideL * 0.35, r * 0.12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.roundRect(-r * 0.50, footBaseY - r * 0.18 + strideL * 0.42, r * 0.44, r * 0.42, r * 0.14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.fillRect(-r * 0.44, footBaseY + r * 0.10 + strideL * 0.42, r * 0.32, r * 0.09);

  // Right Leg & Boot (flares out as a blazing Rocket-Kick Boot when kickAnim > 0!)
  if (kickAnim > 0.05) {
    const k = Math.min(1, kickAnim);
    ctx.save();
    ctx.translate(r * 0.26, r * 0.72);
    ctx.rotate(-0.45 - k * 0.55);
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.ellipse(r * 0.52, 0, r * 0.55 * k, r * 0.28 * k, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(-r * 0.12, -r * 0.18, r * 0.68, r * 0.42, r * 0.16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(r * 0.62, 0, r * 0.26 * k, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  } else {
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath(); ctx.roundRect(r * 0.10, r * 0.42, r * 0.34, r * 0.62 + strideR * 0.35, r * 0.12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.roundRect(r * 0.06, footBaseY - r * 0.18 + strideR * 0.42, r * 0.44, r * 0.42, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(r * 0.12, footBaseY + r * 0.10 + strideR * 0.42, r * 0.32, r * 0.09);
  }

  // ===== 2. TORSO (HEROIC BLUE-AND-WHITE EXPLORER JACKET) =====
  ctx.fillStyle = hero.hurtFlash > 0 ? '#fecaca' : '#2563eb';
  ctx.beginPath(); ctx.roundRect(-r * 0.62, -r * 0.42, r * 1.24, r * 0.96, r * 0.28); ctx.fill(); ctx.stroke();
  // White shoulder armor pauldrons
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath(); ctx.roundRect(-r * 0.72, -r * 0.44, r * 0.34, r * 0.38, r * 0.14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(r * 0.38, -r * 0.44, r * 0.34, r * 0.38, r * 0.14); ctx.fill(); ctx.stroke();
  // Adventure belt + gold buckle
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-r * 0.58, r * 0.34, r * 1.16, r * 0.16);
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.roundRect(-r * 0.18, r * 0.32, r * 0.36, r * 0.20, r * 0.06); ctx.fill(); ctx.stroke();

  // ===== 3. ARMS (EITHER RAISED GRIPPING OVERHEAD ZIPLINE OR HOLDING BLASTER!) =====
  if (onZip) {
    // Both arms stretched UP gripping the glowing Zipline Trolley Handlebar!
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-r * 0.66, -r * 1.48, r * 0.26, r * 1.12, r * 0.12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(r * 0.40, -r * 1.48, r * 0.26, r * 1.12, r * 0.12); ctx.fill(); ctx.stroke();
    // Overhead yellow handlebar + spinning gold pulley gripping the 3D Zipline Cable!
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(4, size * 0.06);
    ctx.beginPath(); ctx.moveTo(-r * 0.74, -r * 1.46); ctx.lineTo(r * 0.74, -r * 1.46); ctx.stroke();
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(2.6, size * 0.036);
    ctx.beginPath(); ctx.moveTo(-r * 0.72, -r * 1.46); ctx.lineTo(r * 0.72, -r * 1.46); ctx.stroke();
    ctx.strokeStyle = '#020617'; ctx.lineWidth = Math.max(2.4, size * 0.036);
    // Connecting stem + pulley wheel + flying electric glide sparks!
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(-r * 0.12, -r * 1.88, r * 0.24, r * 0.44, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.save();
    ctx.translate(0, -r * 1.94);
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.rotate(time * 24);
    ctx.beginPath(); ctx.moveTo(-r * 0.20, 0); ctx.lineTo(r * 0.20, 0); ctx.moveTo(0, -r * 0.20); ctx.lineTo(0, r * 0.20); ctx.stroke();
    ctx.restore();
    // Bright cable glide sparks shooting behind the pulley!
    for (let s = 0; s < 3; s++) {
      const spX = Math.sin(time * 26 + s * 2.1) * r * 0.46;
      const spY = -r * 1.88 - Math.abs(Math.cos(time * 22 + s)) * r * 0.32;
      ctx.fillStyle = s % 2 === 0 ? '#fef08a' : '#38bdf8';
      ctx.beginPath(); ctx.arc(spX, spY, Math.max(2.2, r * 0.11), 0, Math.PI * 2); ctx.fill();
    }
  } else {
    // Left balancing arm
    const armSwing = moving ? -Math.sin(walkBob) * r * 0.16 : 0;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-r * 0.84, -r * 0.24 + armSwing * 0.5, r * 0.28, r * 0.68, r * 0.12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(-r * 0.70, r * 0.46 + armSwing * 0.5, r * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Right Arm + Active 3D Blaster (even usable mid-zipline on right side!)
  const wColors = {
    plasma: ['#0284c7', '#38bdf8'],
    shotgun: ['#dc2626', '#475569'],
    rocket: ['#dc2626', '#facc15'],
    minigun: ['#1e293b', '#facc15'],
    saw: ['#0f172a', '#22d3ee'],
    railgun: ['#6d28d9', '#38bdf8'],
    cluster: ['#ea580c', '#facc15'],
    bfg: ['#15803d', '#4ade80'],
  };
  const [wc1, wc2] = wColors[wId] || wColors.plasma;
  const gunX = r * 0.78;
  const gunY = (onZip ? -r * 0.46 : -r * 0.22) + recoil * r * 0.28;
  ctx.save();
  ctx.translate(gunX, gunY);
  // Muzzle flash star right at top of blaster barrel!
  if (muzzleFlash > 0.04) {
    ctx.save();
    ctx.translate(r * 0.12, -r * 0.66);
    ctx.rotate(time * 28);
    const fr = r * (wId === 'bfg' ? 0.65 : wId === 'rocket' || wId === 'shotgun' ? 0.54 : 0.42) * muzzleFlash;
    ctx.fillStyle = wId === 'bfg' ? '#4ade80' : (wId === 'plasma' || wId === 'railgun' ? '#38bdf8' : '#fef08a');
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const rr = k % 2 === 0 ? fr : fr * 0.45;
      const a = (k * Math.PI) / 5;
      if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  // Right armored glove holding the blaster
  if (!onZip) {
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.roundRect(-r * 0.20, r * 0.02, r * 0.28, r * 0.56, r * 0.12); ctx.fill(); ctx.stroke();
  }
  // Distinct cartoon blaster silhouette!
  const gunW = wId === 'bfg' || wId === 'rocket' ? r * 0.48 : r * 0.36;
  const gunH = wId === 'railgun' || wId === 'minigun' ? r * 0.92 : r * 0.78;
  ctx.fillStyle = wc1;
  ctx.beginPath(); ctx.roundRect(-gunW * 0.35, -gunH * 0.72, gunW, gunH, r * 0.12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = wc2;
  ctx.beginPath(); ctx.roundRect(-gunW * 0.24, -gunH * 0.86, gunW * 0.78, gunH * 0.34, r * 0.08); ctx.fill(); ctx.stroke();
  ctx.restore();

  // ===== 4. GLOWING JETPACK ON HERO'S BACK (FLARES ON DASH / HOP / ZIPLINE!) =====
  const jetFlames = dashing || airH > 0.10 || onZip;
  if (jetFlames) {
    const fl = r * (dashing ? 0.85 : 0.62) * (0.85 + Math.sin(time * 38) * 0.18);
    for (const nx of [-r * 0.26, r * 0.26]) {
      ctx.fillStyle = dashing ? '#38bdf8' : '#f97316';
      ctx.beginPath();
      ctx.moveTo(nx - r * 0.14, r * 0.34);
      ctx.lineTo(nx, r * 0.34 + fl);
      ctx.lineTo(nx + r * 0.14, r * 0.34);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(nx - r * 0.07, r * 0.34);
      ctx.lineTo(nx, r * 0.34 + fl * 0.62);
      ctx.lineTo(nx + r * 0.07, r * 0.34);
      ctx.closePath(); ctx.fill();
    }
  }
  // Twin jetpack canisters + central glowing energy core
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath(); ctx.roundRect(-r * 0.44, -r * 0.30, r * 0.34, r * 0.64, r * 0.14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(r * 0.10, -r * 0.30, r * 0.34, r * 0.64, r * 0.14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.fillRect(-r * 0.38, r * 0.26, r * 0.22, r * 0.14);
  ctx.fillRect(r * 0.16, r * 0.26, r * 0.22, r * 0.14);
  ctx.fillStyle = '#0284c7';
  ctx.beginPath(); ctx.roundRect(-r * 0.16, -r * 0.18, r * 0.32, r * 0.42, r * 0.1); ctx.fill(); ctx.stroke();
  ctx.fillStyle = jetFlames ? '#fef08a' : '#38bdf8';
  ctx.beginPath(); ctx.arc(0, r * 0.03, r * 0.12, 0, Math.PI * 2); ctx.fill();

  // Fluttering Red/Gold Adventure Scarf flowing behind neck!
  const scarfWave = Math.sin(time * (dashing || onZip ? 24 : 9)) * r * 0.18;
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(-r * 0.34, -r * 0.46);
  ctx.quadraticCurveTo(-r * 0.12, -r * 0.22 + scarfWave, -r * 0.56, r * 0.06 + scarfWave * 1.2);
  ctx.lineTo(-r * 0.34, r * 0.16 + scarfWave);
  ctx.quadraticCurveTo(0, -r * 0.18 + scarfWave * 0.5, r * 0.34, -r * 0.46);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // ===== 5. ROUND CARTOON EXPLORER HELMET (SEEN FROM BEHIND) =====
  // Antenna bobbing on top
  const antWave = Math.sin(time * 8 + walkBob) * r * 0.1;
  ctx.beginPath(); ctx.moveTo(0, -r * 1.06); ctx.lineTo(antWave, -r * 1.32); ctx.stroke();
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.arc(antWave, -r * 1.34, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Yellow ear-pods on helmet sides
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.roundRect(-r * 0.68, -r * 0.90, r * 0.20, r * 0.34, r * 0.08); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(r * 0.48, -r * 0.90, r * 0.20, r * 0.34, r * 0.08); ctx.fill(); ctx.stroke();
  // Main vibrant electric-blue helmet dome
  ctx.fillStyle = '#0284c7';
  ctx.beginPath(); ctx.arc(0, -r * 0.78, r * 0.56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Sleek white center racing stripe + glowing cyan rear visor trim
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.roundRect(-r * 0.12, -r * 1.32, r * 0.24, r * 0.72, r * 0.08); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath(); ctx.roundRect(-r * 0.44, -r * 0.68, r * 0.88, r * 0.18, r * 0.08); ctx.fill(); ctx.stroke();

  ctx.restore();
}

window.CartoonArt = {
  TEX_SIZE,
  buildWallTextures,
  drawCartoonEnemy,
  drawBlockyCritter,
  drawAnimalCompanion,
  drawCartoonProp,
  drawCartoonHero,
  drawProjectile,
  drawShockwave,
  drawWeaponViewmodel,
  drawSpringKick,
};

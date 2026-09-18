// test_artisan_masterpiece.mjs
// Hand-drawn editorial naturalism in the true Anthropic / Zeyan Liu style.
// Zero geometric slop: no radial spoke wheels, no concentric sine waves, no stacked circle clouds.
// Strictly authentic physical, botanical, and geological objects.

import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Artisan Masterpiece Field Studies</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

// ============================================================================
// 1. KOMODO DRAGON (Varanus komodoensis) — True Zoological Naturalism
// ============================================================================
function drawKomodoArtisan(c, cx, cy, scale = 1.8, pose = {}, seed = 101) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);
  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 10;
  const phB = Math.sin(walk * TAU + Math.PI) * 10;

  // Ground Shadow (Warm translucent earth tone on sunlit gravel)
  c.fillStyle = alpha('#1c1917', .12);
  c.beginPath();
  c.ellipse(15, 84, 380, 16, 0, 0, TAU);
  c.fill();
  c.fillStyle = alpha('#1c1917', .18);
  c.beginPath();
  c.ellipse(-15, 84, 230, 10, 0, 0, TAU);
  c.fill();

  // --- Background Limbs (In Shadow) ---
  // Left Forelimb (Elbow points BACK & UP, wrist plants forward)
  drawReptileLimb(c, 70, 8, 105, -2 + phB * 0.4, 45, 82, -1, false, seed + 10);
  // Left Hindlimb (Knee points FORWARD & UP, foot angles back)
  drawReptileLimb(c, -110, 10, -70, -2 + phF * 0.4, -165, 82, 1, false, seed + 20);

  // --- Heavy Undulating Tail ---
  const tailP = new Path2D();
  tailP.moveTo(-115, -6);
  tailP.bezierCurveTo(-185, -4 + phF * 0.3, -255, 6 + phB * 0.5, -325, 20 + phF * 0.7);
  tailP.bezierCurveTo(-385, 32 + phF, -440, 46 + phB, -490, 58 + phB);
  tailP.quadraticCurveTo(-498, 63 + phB, -486, 66 + phB);
  tailP.bezierCurveTo(-435, 60 + phB, -375, 48 + phF, -315, 36 + phB);
  tailP.bezierCurveTo(-245, 24, -175, 16, -108, 14);
  tailP.closePath();

  c.fillStyle = '#443d33'; c.fill(tailP);
  surface(c, tailP, [-495, -6, 390, 75], {
    finish: 'ink', seed: seed + 30, density: .36, angle: .12, color: '#27231c', gap: 5.5
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(tailP);

  // Double-keeled caudal crest
  c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.4;
  wob(c, [
    [-115, -4], [-185, -2 + phF * 0.3], [-255, 8 + phB * 0.5],
    [-325, 22 + phF * 0.7], [-405, 38 + phF], [-485, 60 + phB]
  ], 1.0, seed + 31);

  // --- Continuous Anatomical Body Contour (Torso + Seamless Muscular Neck) ---
  const bodyP = new Path2D();
  bodyP.moveTo(175, -8);                                      // Nape of neck
  bodyP.bezierCurveTo(210, -12, 248, -10, 278, -2);           // Dorsal head slope
  bodyP.bezierCurveTo(296, 4, 300, 12, 290, 18);              // Snout tip
  bodyP.bezierCurveTo(268, 24, 230, 28, 185, 30);             // Lower jaw line
  bodyP.bezierCurveTo(150, 32, 130, 30, 115, 26);             // Throat dewlap merging into chest
  bodyP.bezierCurveTo(90, 38, 55, 48, -25, 48);               // Heavy low-slung belly
  bodyP.bezierCurveTo(-75, 48, -115, 38, -128, 22);           // Pelvic flank
  bodyP.bezierCurveTo(-138, 4, -118, -14, -78, -20);          // Muscular rump arch
  bodyP.bezierCurveTo(-10, -28, 60, -26, 115, -18);           // Arched spine
  bodyP.bezierCurveTo(135, -14, 155, -10, 175, -8);           // Nape
  bodyP.closePath();

  c.fillStyle = '#4a4237'; c.fill(bodyP);
  surface(c, bodyP, [-138, -28, 440, 80], {
    finish: 'ink', seed: seed + 40, density: .52, angle: -.08, color: '#27221b', gap: 5
  });

  // Hanging throat dewlap wrinkles and flank folds
  c.save(); c.clip(bodyP);
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.3;
  for (let gx = 135; gx <= 255; gx += 14) {
    const sag = Math.sin((gx - 135) / 120 * Math.PI) * 12;
    wob(c, [[gx, -6], [gx + 4 + sag * 0.4, 12], [gx + sag, 28]], 0.8, seed + 50 + gx);
  }
  for (let fx = -75; fx <= 90; fx += 18) {
    const sag = Math.sin((fx + 75) / 165 * Math.PI) * 14;
    wob(c, [[fx, -18], [fx + 6 + sag * 0.4, 14], [fx + sag, 44]], 0.9, seed + 70 + fx);
  }
  // Pebble-like Osteoderm Rosettes
  c.fillStyle = alpha('#1c1917', .42);
  for (let ox = -95; ox <= 245; ox += 11) {
    for (let oy = -16; oy <= 34; oy += 10) {
      if (r() > 0.42) {
        c.beginPath();
        c.arc(ox + (r() - .5) * 6, oy + (r() - .5) * 5, 1.2 + r() * 0.8, 0, TAU);
        c.fill();
      }
    }
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(bodyP);

  // Head details: Jawline cleft, nostril, watchful amber eye
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
  wob(c, [[200, -2], [235, 4], [272, 12], [290, 16]], 0.6, seed + 80);
  wob(c, [[215, 16], [250, 18], [282, 18]], 0.6, seed + 81);

  // Nostril pit
  c.fillStyle = '#14120e';
  c.beginPath(); c.ellipse(278, 7, 3.2, 2.0, -0.25, 0, TAU); c.fill();

  // Watchful predatory eye (amber iris, slit pupil, heavy hooded brow)
  const eyeX = 238, eyeY = -4;
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(eyeX, eyeY, 6.0, 4.6, 0, 0, TAU); c.fill();
  c.fillStyle = '#dca032';
  c.beginPath(); c.arc(eyeX, eyeY, 4.0, 0, TAU); c.fill();
  c.fillStyle = '#0a0a0a';
  c.fillRect(eyeX - 0.9, eyeY - 3.8, 1.8, 7.6);
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(eyeX + 1.1, eyeY - 1.1, 0.8, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, [[eyeX - 8, eyeY - 4], [eyeX, eyeY - 6], [eyeX + 8, eyeY - 3]], 0.5, seed + 85);

  // Forked sensory yellow tongue
  if (pose.tongue !== false) {
    const tBaseX = 290, tBaseY = 17;
    const tMidX = 350, tMidY = 16 + Math.sin(walk * 16) * 4;
    c.strokeStyle = '#e2a336'; c.lineWidth = 3.0;
    wob(c, [[tBaseX, tBaseY], [tMidX, tMidY]], 0.5, seed + 90);
    c.lineWidth = 1.8;
    wob(c, [[tMidX, tMidY], [tMidX + 26, tMidY - 10], [tMidX + 42, tMidY - 6]], 0.5, seed + 91);
    wob(c, [[tMidX, tMidY], [tMidX + 26, tMidY + 10], [tMidX + 42, tMidY + 6]], 0.5, seed + 92);
  }

  // --- Foreground Limbs (True Reptilian Sprawling Gait) ---
  // Right Forelimb: Shoulder at (115, 14), Elbow points UP & BACK to (158, 6 + phF * 0.5),
  // Wrist at (180, 80).
  drawReptileLimb(c, 115, 14, 158, 6 + phF * 0.5, 180, 80, -1, true, seed + 110);
  // Right Hindlimb: Pelvis at (-85, 18), Knee points UP & FORWARD to (-45, 8 + phB * 0.5),
  // Ankle at (-30, 80).
  drawReptileLimb(c, -85, 18, -45, 8 + phB * 0.5, -30, 80, 1, true, seed + 120);

  // Helper: Anatomical Reptilian Limb with Natural Forward-Facing Digits
  function drawReptileLimb(c, hx, hy, jx, jy, fx, fy, dir, isFg, sId) {
    const wUpper = isFg ? 34 : 26;
    const wLower = isFg ? 24 : 18;

    // Muscular thigh/arm segment
    const legP = new Path2D();
    legP.moveTo(hx - wUpper * 0.45, hy - 4);
    legP.quadraticCurveTo(jx - wUpper * 0.3, jy - 10, fx - wLower * 0.5, fy);
    legP.lineTo(fx + wLower * 0.5, fy);
    legP.quadraticCurveTo(jx + wUpper * 0.4, jy + 8, hx + wUpper * 0.5, hy + 8);
    legP.closePath();

    c.fillStyle = isFg ? '#423b30' : '#2c2720';
    c.fill(legP);
    surface(c, legP, [Math.min(hx, jx, fx) - 15, Math.min(hy, jy, fy) - 10, 95, 105], {
      finish: 'ink', seed: sId + 1, density: isFg ? .48 : .32, color: '#1f1b15'
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = isFg ? 2.4 : 1.8;
    c.stroke(legP);

    // Tendon crease at joint
    c.strokeStyle = alpha('#1c1917', .65); c.lineWidth = 1.2;
    wob(c, [[jx - 6, jy - 3], [jx + 6, jy + 3]], 0.4, sId + 5);

    // Fleshy foot pad on the sand (longitudinal oval pointing forward)
    c.fillStyle = isFg ? '#363025' : '#221e17';
    c.beginPath();
    c.ellipse(fx + 6, fy + 2, isFg ? 14 : 10, isFg ? 5 : 4, 0.15, 0, TAU);
    c.fill();

    // 5 Anatomical Toes Facing FORWARD along the ground with curved sickle claws
    // Digits splay forward-facing (like a real lizard foot planted on dirt)
    const toes = [
      { dx: 14, dy: 6,  len: 12, w: 3.5, ang: 0.15 },
      { dx: 18, dy: 4,  len: 18, w: 4.2, ang: 0.08 },
      { dx: 22, dy: 1,  len: 25, w: 4.8, ang: -0.02 }, // longest middle toe
      { dx: 20, dy: -2, len: 21, w: 4.2, ang: -0.15 },
      { dx: 14, dy: -5, len: 14, w: 3.6, ang: -0.32 }
    ];

    toes.forEach((t, tIdx) => {
      const scaleF = isFg ? 1.0 : 0.78;
      const tLen = t.len * scaleF;
      const tW = t.w * scaleF;

      // Base of toe along the front edge of the foot pad
      const bx = fx + (tIdx - 2) * (isFg ? 3.8 : 2.8) + 4;
      const by = fy + (tIdx - 2) * 1.5 + 2;

      // Knuckle and tip extending forward
      const kx = bx + Math.cos(t.ang) * (tLen * 0.55);
      const ky = by + Math.sin(t.ang) * (tLen * 0.55);
      const tx = kx + Math.cos(t.ang + 0.05) * (tLen * 0.45);
      const ty = ky + Math.sin(t.ang + 0.05) * (tLen * 0.45);

      // Draw fleshy scaly toe
      c.strokeStyle = isFg ? '#363025' : '#221e17';
      c.lineWidth = tW;
      c.beginPath(); c.moveTo(bx, by); c.lineTo(kx, ky); c.lineTo(tx, ty); c.stroke();

      c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
      wob(c, [[bx, by], [kx, ky], [tx, ty]], 0.3, sId + 20 + tIdx);

      // Heavy curved sickle claw arching down into sand
      const clawLen = 8.5 * scaleF;
      const clawTipX = tx + Math.cos(t.ang + 0.35) * clawLen;
      const clawTipY = ty + Math.sin(t.ang + 0.35) * clawLen + 2.5;

      const clawP = new Path2D();
      clawP.moveTo(tx, ty - tW * 0.4);
      clawP.quadraticCurveTo(tx + 4, ty + 1, clawTipX, clawTipY);
      clawP.quadraticCurveTo(tx + 1, ty + 3, tx, ty + tW * 0.4);
      clawP.closePath();

      c.fillStyle = '#0a0a08'; c.fill(clawP);
      c.strokeStyle = '#1c1917'; c.lineWidth = 0.9; c.stroke(clawP);
    });
  }

  // Natural History Plate Caption
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 17px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 5 — Varanus komodoensis (Komodo Monitor, adult male)', 0, 130);
  c.font = '11px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .62);
  c.fillText('NATURAL HISTORY EXPEDITION · LOH LIANG VALLEY, KOMODO ISLAND · SUNDA SHELF', 0, 150);
  c.restore();

  c.restore();
}

// ============================================================================
// 2. CALDERA TENGGER — Franz Junghuhn Geological Vulcanology Etching
// ============================================================================
// Authentic landscape engraving:
// - Rugged, craggy Tengger caldera escarpment with stratified rock layers.
// - Mount Batok: conical extinct volcano with organic vertical erosion flutes (not a flat cone!).
// - Mount Bromo: active collapsed caldera with jagged rim, sulfur deposits, and
//   an organic, billowing, volumetric cumuliform vapor plume that drifts across the sky.
// - Distant Mount Semeru (Mahameru 3,676 m) towering with concave flanks and ash plume.
// - Segara Wedi (Sea of Sand): delicate windblown sand dunes.
// - Tengger horseman on a sturdy highland pony with saddle, bridle, and udeng.
function drawCalderaArtisan(c, cx, cy, scale = 1.0, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Archival Engraving Plate Double Border
  const bW = 860, bH = 470;
  c.strokeStyle = alpha('#1c1917', .3); c.lineWidth = 1.0;
  c.strokeRect(-bW, -bH + 110, bW * 2, bH * 2 - 50);
  c.strokeStyle = alpha('#1c1917', .85); c.lineWidth = 2.0;
  c.strokeRect(-bW + 7, -bH + 117, (bW - 7) * 2, (bH - 29) * 2);

  c.save();
  c.beginPath();
  c.rect(-bW + 8, -bH + 118, (bW - 8) * 2, (bH - 30) * 2);
  c.clip();

  // --- 1. Distant Caldera Escarpment (Penanjakan Wall) ---
  const escarpment = [
    [-bW, -40], [-680, -80], [-450, -65], [-240, -105],
    [30, -85], [310, -120], [580, -75], [bW, -50],
    [bW, 140], [-bW, 140]
  ];
  const escP = polyPath(escarpment);
  c.fillStyle = alpha('#4a575e', .55); c.fill(escP);
  surface(c, escP, [-bW, -120, bW * 2, 260], {
    finish: 'ink', seed: seed + 1, density: .18, angle: .08, color: '#273138'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, escarpment.slice(0, 8), 1.5, seed + 2);

  // --- 2. Mount Semeru (Mahameru - 3,676 m) in Hazy Distance ---
  const smX = 430, smBaseY = 140, smPeakY = -270, smHalfW = 310;
  const semeruP = new Path2D();
  semeruP.moveTo(smX - smHalfW, smBaseY);
  semeruP.bezierCurveTo(smX - smHalfW * .58, smBaseY - 145, smX - 90, smPeakY + 48, smX - 24, smPeakY);
  semeruP.lineTo(smX + 24, smPeakY);
  semeruP.bezierCurveTo(smX + 90, smPeakY + 48, smX + smHalfW * .58, smBaseY - 145, smX + smHalfW, smBaseY);
  semeruP.closePath();

  c.fillStyle = alpha('#3d4b56', .65); c.fill(semeruP);
  surface(c, semeruP, [smX - smHalfW, smPeakY, smHalfW * 2, smBaseY - smPeakY], {
    finish: 'ink', seed: seed + 5, density: .28, angle: .65, color: '#1c242b'
  });

  // Erosion barrancos on Semeru
  c.save(); c.clip(semeruP);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.1;
  for (let gx = smX - smHalfW * .75; gx <= smX + smHalfW * .75; gx += 18) {
    const apexX = smX + (gx - smX) * 0.08;
    const midX = (apexX + gx) * 0.5 + Math.sin(gx * .02) * 8;
    wob(c, [[apexX, smPeakY + 22], [midX, (smPeakY + smBaseY) * 0.5], [gx, smBaseY]], 1.2, seed + 10 + (gx | 0));
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2; c.stroke(semeruP);

  // Semeru Ash Puff
  for (let k = 0; k < 4; k++) {
    const px = smX + 6 + k * 16, py = smPeakY - 26 - k * 22, pr = 15 + k * 8;
    const ash = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .9); c.fill(ash);
    wob(c, ellPts(px, py, pr, pr * .82, 0, 16), 1.0, seed + 20 + k, true);
  }

  // --- 3. Mount Batok (2,440 m) — Fluted Erosion Ribs ---
  const btX = -310, btBaseY = 195, btPeakY = -135, btHalfW = 295;
  const batokP = new Path2D();
  batokP.moveTo(btX - btHalfW, btBaseY);
  batokP.bezierCurveTo(btX - btHalfW * .65, btBaseY - 90, btX - 110, btPeakY + 28, btX - 65, btPeakY);
  batokP.quadraticCurveTo(btX, btPeakY - 12, btX + 65, btPeakY);
  batokP.bezierCurveTo(btX + 110, btPeakY + 28, btX + btHalfW * .65, btBaseY - 90, btX + btHalfW, btBaseY);
  batokP.closePath();

  c.fillStyle = alpha('#425740', .75); c.fill(batokP);

  // 32 Distinct Vertical Fluted Ribs (Shadow lines + Highlight ridges)
  c.save(); c.clip(batokP);
  const nRibs = 32;
  for (let i = 0; i <= nRibs; i++) {
    const prog = i / nRibs;
    const baseX = btX - btHalfW + prog * (btHalfW * 2);
    const topX = btX - 60 + prog * 120;
    const midX = (topX + baseX) / 2 + (prog - 0.5) * 14;

    c.strokeStyle = alpha('#1c1917', .85); c.lineWidth = 2.0;
    wob(c, [[topX, btPeakY], [midX, (btPeakY + btBaseY) * 0.52], [baseX, btBaseY]], 1.1, seed + 40 + i);

    c.strokeStyle = alpha('#1c1917', .4); c.lineWidth = 1.0;
    for (let l = 0.2; l < 0.95; l += 0.12) {
      const rx = lerp(topX, baseX, l), ry = lerp(btPeakY, btBaseY, l);
      wob(c, [[rx - 4, ry - 2], [rx + 4, ry + 2]], 0.5, seed + 100 + i * 10 + (l * 10 | 0));
    }

    c.strokeStyle = alpha('#b2d8ad', .5); c.lineWidth = 1.3;
    wob(c, [[topX + 2.5, btPeakY], [midX + 2.5, (btPeakY + btBaseY) * 0.52], [baseX + 2.5, btBaseY]], 0.8, seed + 70 + i);
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(batokP);

  // --- 4. Mount Bromo Active Caldera (2,329 m) ---
  const brX = 75, brBaseY = 205;
  const bromoP = new Path2D();
  bromoP.moveTo(brX - 240, brBaseY);
  bromoP.bezierCurveTo(brX - 190, brBaseY - 65, brX - 130, brBaseY - 118, brX - 75, brBaseY - 130);
  bromoP.lineTo(brX + 185, brBaseY - 130);
  bromoP.bezierCurveTo(brX + 235, brBaseY - 118, brX + 295, brBaseY - 65, brX + 345, brBaseY);
  bromoP.closePath();

  c.fillStyle = alpha('#645548', .82); c.fill(bromoP);
  surface(c, bromoP, [brX - 240, brBaseY - 130, 585, 130], {
    finish: 'ink', seed: seed + 80, density: .42, angle: -.48, color: '#2b221c'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(bromoP);

  // Jagged crater rim edge with sulfur deposits
  const craterRim = ellPath(brX + 55, brBaseY - 130, 125, 29);
  c.fillStyle = '#c89d38'; c.fill(craterRim);
  wob(c, ellPts(brX + 55, brBaseY - 130, 125, 29, 0, 32), 1.5, seed + 85, true);

  // Dark Abyssal Vent Throat
  c.fillStyle = '#14120e';
  c.beginPath(); c.ellipse(brX + 55, brBaseY - 128, 98, 20, 0, 0, TAU); c.fill();

  // --- 5. Volumetric Billowing Steam Plume (True Organic Cumuliform Cloud) ---
  // Drawn as a unified, expanding, billowing cloud shape with scalloped billows (NOT stacked circles!)
  const cloudP = new Path2D();
  cloudP.moveTo(brX + 15, brBaseY - 130);
  // Left billowing edge expanding upward and to the right
  cloudP.bezierCurveTo(brX + 10, brBaseY - 180, brX + 40, brBaseY - 240, brX + 100, brBaseY - 290);
  cloudP.bezierCurveTo(brX + 150, brBaseY - 330, brX + 240, brBaseY - 370, brX + 360, brBaseY - 400);
  // Top rolling crest of the cloud
  cloudP.bezierCurveTo(brX + 440, brBaseY - 415, brX + 540, brBaseY - 400, brX + 620, brBaseY - 360);
  // Right trailing edge
  cloudP.bezierCurveTo(brX + 580, brBaseY - 310, brX + 480, brBaseY - 260, brX + 360, brBaseY - 210);
  cloudP.bezierCurveTo(brX + 260, brBaseY - 170, brX + 160, brBaseY - 140, brX + 95, brBaseY - 130);
  cloudP.closePath();

  c.fillStyle = alpha(PAL.paper, .96); c.fill(cloudP);
  surface(c, cloudP, [brX, brBaseY - 420, 650, 300], {
    finish: 'ink', seed: seed + 90, density: .16, angle: .25, color: alpha('#1c1917', .28)
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  c.stroke(cloudP);

  // Internal Billowing Scallop Arcs (Giving 3D volumetric turbulence to the cloud)
  const billows = [
    [[brX + 40, brBaseY - 160], [brX + 70, brBaseY - 185], [brX + 90, brBaseY - 165]],
    [[brX + 75, brBaseY - 200], [brX + 120, brBaseY - 235], [brX + 145, brBaseY - 205]],
    [[brX + 130, brBaseY - 245], [brX + 190, brBaseY - 285], [brX + 225, brBaseY - 250]],
    [[brX + 210, brBaseY - 295], [brX + 285, brBaseY - 340], [brX + 330, brBaseY - 300]],
    [[brX + 310, brBaseY - 335], [brX + 400, brBaseY - 375], [brX + 450, brBaseY - 330]],
    [[brX + 430, brBaseY - 355], [brX + 510, brBaseY - 380], [brX + 560, brBaseY - 335]]
  ];

  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.2;
  billows.forEach(([p0, p1, p2], bIdx) => {
    wob(c, [p0, p1, p2], 1.2, seed + 120 + bIdx);
  });

  // --- 6. Segara Wedi (Lautan Pasir - Sea of Sand) ---
  c.strokeStyle = alpha('#1c1917', .42); c.lineWidth = 1.3;
  for (let dy = brBaseY + 8; dy < bH + 110; dy += 32) {
    const dunePts = [
      [-bW, dy], [-500, dy + Math.sin(dy * .04) * 14],
      [10, dy - Math.cos(dy * .03) * 12], [520, dy + Math.sin(dy * .05) * 16], [bW, dy - 5]
    ];
    wob(c, dunePts, 1.6, seed + 130 + dy);
  }

  // --- 7. Tengger Horseman on Highland Pony ---
  const hx = -175, hy = brBaseY + 98;
  const ponyP = new Path2D();
  ponyP.moveTo(hx - 38, hy - 14);
  ponyP.quadraticCurveTo(hx - 6, hy - 24, hx + 30, hy - 12);
  ponyP.quadraticCurveTo(hx + 42, hy - 38, hx + 52, hy - 52);
  ponyP.lineTo(hx + 58, hy - 50);
  ponyP.quadraticCurveTo(hx + 54, hy - 28, hx + 36, hy - 4);
  ponyP.quadraticCurveTo(hx + 30, hy + 14, hx - 34, hy + 14);
  ponyP.closePath();
  c.fillStyle = '#261e18'; c.fill(ponyP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2; c.stroke(ponyP);

  // Pony legs
  c.lineWidth = 2.6; c.strokeStyle = '#1c1917';
  wob(c, [[hx - 28, hy + 14], [hx - 30, hy + 46]], 0.8, seed + 150);
  wob(c, [[hx - 22, hy + 14], [hx - 20, hy + 46]], 0.8, seed + 151);
  wob(c, [[hx + 22, hy + 14], [hx + 20, hy + 46]], 0.8, seed + 152);
  wob(c, [[hx + 28, hy + 14], [hx + 30, hy + 46]], 0.8, seed + 153);
  wob(c, [[hx - 38, hy - 8], [hx - 50, hy + 22]], 1.2, seed + 154);

  // Tengger rider
  const riderP = new Path2D();
  riderP.moveTo(hx - 8, hy - 22);
  riderP.lineTo(hx + 18, hy - 22);
  riderP.lineTo(hx + 12, hy - 58);
  riderP.lineTo(hx - 4, hy - 58);
  riderP.closePath();
  c.fillStyle = '#1c1917'; c.fill(riderP);
  c.beginPath(); c.arc(hx + 4, hy - 65, 8.5, 0, TAU); c.fill();
  c.fillRect(hx + 2, hy - 76, 5, 6);

  c.strokeStyle = alpha('#1c1917', .8); c.lineWidth = 1.2;
  wob(c, [[hx + 56, hy - 48], [hx + 10, hy - 42]], 0.6, seed + 155);

  c.restore(); // end plate clip

  // Plate Typography
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pl. II — Panoramic Survey of the Tengger Volcanic Complex, East Java', 0, bH - 18);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('MT. BATOK (2,440 M) · ACTIVE BROMO CALDERA (2,329 M) · MAHAMERU (3,676 M)', 0, bH + 2);
  c.restore();

  c.restore();
}

// ============================================================================
// 3. RAJA AMPAT KARST & 7-SAIL BUGIS PHINISI — Copperplate Maritime Draught
// ============================================================================
function drawPhinisiArtisan(c, cx, cy, scale = 1.35, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Translucent lagoon wash
  const reefP = new Path2D();
  reefP.moveTo(-720, 30);
  reefP.bezierCurveTo(-360, 25, 0, 35, 720, 30);
  reefP.lineTo(720, 260);
  reefP.lineTo(-720, 260);
  reefP.closePath();
  c.fillStyle = alpha('#2d7a82', .15); c.fill(reefP);

  // Coral reef fringing halo around islets
  c.fillStyle = alpha('#42a898', .22);
  c.beginPath();
  c.ellipse(-480, 52, 160, 24, 0, 0, TAU);
  c.ellipse(-230, 50, 130, 20, 0, 0, TAU);
  c.ellipse(370, 52, 200, 26, 0, 0, TAU);
  c.ellipse(650, 56, 120, 20, 0, 0, TAU);
  c.fill();

  // Rugged, Craggy Limestone Karst Sea Stacks (Asymmetrical, weathered rock faces)
  // Island 1: Jagged limestone pinnacle on far left
  const isl1 = new Path2D();
  isl1.moveTo(-605, 42);
  isl1.lineTo(-618, 22);
  isl1.lineTo(-602, 5);
  isl1.lineTo(-635, -45);
  isl1.lineTo(-615, -110);
  isl1.lineTo(-580, -175);
  isl1.lineTo(-560, -165);
  isl1.lineTo(-545, -120);
  isl1.lineTo(-535, -60);
  isl1.lineTo(-555, 18);
  isl1.lineTo(-540, 42);
  isl1.closePath();

  // Island 2: Iconic mushroom sea stack with deep wave undercut
  const isl2 = new Path2D();
  isl2.moveTo(-295, 38);
  isl2.lineTo(-315, 16);
  isl2.lineTo(-298, -8);
  isl2.lineTo(-325, -65);
  isl2.lineTo(-295, -145);
  isl2.lineTo(-260, -155);
  isl2.lineTo(-225, -120);
  isl2.lineTo(-235, -55);
  isl2.lineTo(-258, 14);
  isl2.lineTo(-242, 38);
  isl2.closePath();

  // Island 3: Broad asymmetrical double-spired karst ridge on right
  const isl3 = new Path2D();
  isl3.moveTo(275, 36);
  isl3.lineTo(295, 14);
  isl3.lineTo(270, -25);
  isl3.lineTo(315, -178);
  isl3.lineTo(345, -155);
  isl3.lineTo(385, -200);
  isl3.lineTo(435, -145);
  isl3.lineTo(418, -65);
  isl3.lineTo(458, 12);
  isl3.lineTo(432, 36);
  isl3.closePath();

  // Island 4: Leaning sea stack on far right
  const isl4 = new Path2D();
  isl4.moveTo(615, 44);
  isl4.lineTo(632, 18);
  isl4.lineTo(610, -28);
  isl4.lineTo(648, -145);
  isl4.lineTo(678, -132);
  isl4.lineTo(692, -55);
  isl4.lineTo(665, 16);
  isl4.lineTo(678, 44);
  isl4.closePath();

  const karstList = [
    { p: isl1, x: -575, notch: [-575, 28, 44, 11] },
    { p: isl2, x: -275, notch: [-275, 24, 38, 10] },
    { p: isl3, x: 355,  notch: [355, 24, 56, 12] },
    { p: isl4, x: 655,  notch: [655, 30, 38, 10] }
  ];

  karstList.forEach(({ p, x, notch }, k) => {
    c.fillStyle = '#2c4348'; c.fill(p);
    surface(c, p, [x - 90, -200, 180, 250], {
      finish: 'ink', seed: seed + k, density: .45, angle: .15, color: '#162428'
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(p);

    // Deep wave-cut horizontal notch shadow at water line
    c.fillStyle = '#0c161a';
    c.beginPath();
    c.ellipse(notch[0], notch[1], notch[2], notch[3], 0, 0, TAU);
    c.fill();

    // Tropical vegetation crowns (clinging shrubs & pandanus)
    c.fillStyle = '#265434';
    c.beginPath();
    c.arc(x, -162, 16, 0, TAU);
    c.arc(x - 12, -154, 13, 0, TAU);
    c.arc(x + 14, -152, 14, 0, TAU);
    c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
    wob(c, ellPts(x, -162, 16, 14, 0, 12), 0.6, seed + 50 + k, true);
  });

  // Sea wave ripples
  c.strokeStyle = alpha('#1c1917', .38); c.lineWidth = 1.2;
  for (let wy = 42; wy < 260; wy += 22) {
    const wavePts = [
      [-720, wy], [-360, wy + Math.sin(wy * .05 + tau) * 8],
      [40, wy - Math.cos(wy * .05 + tau) * 7], [420, wy + Math.sin(wy * .06 + tau) * 9], [720, wy]
    ];
    wob(c, wavePts, 1.3, seed + 50 + wy);
  }

  // Bugis Phinisi Schooner
  const boatX = lerp(-65, 65, sm(0, 5, tau % 5));
  const boatY = 92 + Math.sin(tau * 3) * 4;

  c.save();
  c.translate(boatX, boatY);
  c.rotate(Math.sin(tau * 3) * .03);

  // Hull
  const hullPts = [
    [-195, 18], [-175, 66], [-120, 76], [120, 76], [185, 46], [245, 2],
    [200, 2], [160, 22], [-130, 22], [-190, 16]
  ];
  const hp = polyPath(hullPts);
  c.fillStyle = '#62381f'; c.fill(hp);

  c.save(); c.clip(hp);
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.2;
  for (let y = 10; y < 76; y += 8) {
    c.beginPath(); c.moveTo(-210, y); c.lineTo(260, y); c.stroke();
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  wob(c, hullPts, 1.4, seed + 100, true);

  // Bowsprit
  wob(c, [[160, 22], [305, -28]], 1.4, seed + 101);
  wob(c, [[170, 28], [300, -26]], 1.2, seed + 102);

  // Poop Cabin
  const cabin = [[-138, 22], [-138, -8], [-52, -8], [-52, 22]];
  c.fillStyle = '#7a4624'; c.fill(polyPath(cabin));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, cabin, 1.2, seed + 103);

  // Lateral Rudders
  wob(c, [[-168, 46], [-200, 102]], 1.8, seed + 104);
  wob(c, [[-152, 50], [-184, 106]], 1.8, seed + 105);

  // Masts
  wob(c, [[-30, 22], [-46, -196]], 1.8, seed + 106);
  wob(c, [[96, 22], [84, -180]], 1.8, seed + 107);

  // Booms and Gaffs
  wob(c, [[-42, -92], [66, -76]], 1.2, seed + 108);
  wob(c, [[86, -82], [172, -68]], 1.2, seed + 109);

  // 7 Billowing Sails with Stitched Seams
  const sails = [
    { p0: [84, -156], p1: [152, 0],   p2: [84, 0],    belly: 16 },
    { p0: [84, -168], p1: [215, -10], p2: [138, -4],  belly: 22 },
    { p0: [84, -178], p1: [285, -22], p2: [200, -12], belly: 26 },
    { p0: [-42, -84],  p1: [62, -74],   p2: [-36, 8],   belly: 20 },
    { p0: [84, -78],   p1: [168, -66],  p2: [90, 10],   belly: 20 },
    { p0: [-44, -192], p1: [58, -118],  p2: [-42, -94], belly: 16 },
    { p0: [84, -174],  p1: [158, -110], p2: [84, -92],  belly: 16 }
  ];

  sails.forEach(({ p0, p1, p2, belly }, k) => {
    const sp = new Path2D();
    sp.moveTo(p0[0], p0[1]);
    sp.quadraticCurveTo((p0[0] + p1[0]) / 2 + belly * 0.45, (p0[1] + p1[1]) / 2 - belly * 0.2, p1[0], p1[1]);
    sp.quadraticCurveTo((p1[0] + p2[0]) / 2 + belly * 0.55, (p1[1] + p2[1]) / 2 + belly * 0.3, p2[0], p2[1]);
    sp.closePath();

    c.fillStyle = '#faf6ee'; c.fill(sp);

    c.save(); c.clip(sp);
    c.strokeStyle = alpha('#1c1917', .24); c.lineWidth = 1.0;
    const nSeams = 4;
    for (let s = 1; s <= nSeams; s++) {
      const spProg = s / (nSeams + 1);
      const sx0 = lerp(p0[0], p2[0], spProg), sy0 = lerp(p0[1], p2[1], spProg);
      const sx1 = lerp(p1[0], p2[0], spProg), sy1 = lerp(p1[1], p2[1], spProg);
      c.beginPath(); c.moveTo(sx0, sy0); c.lineTo(sx1, sy1); c.stroke();
    }
    surface(c, sp, [-45, -196, 335, 216], {
      finish: 'ink', seed: seed + 120 + k, density: .14, color: alpha('#1c1917', .25), gap: 7, len: 12
    });
    c.restore();

    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    c.stroke(sp);
  });

  // Rigging lines
  c.save();
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.0;
  wob(c, [[-46, -196], [-185, 22]], 0.8, seed + 140);
  wob(c, [[-46, -196], [84, -180]], 0.8, seed + 141);
  wob(c, [[84, -180], [300, -26]], 0.8, seed + 142);
  c.restore();

  // Flag
  const fWave = Math.sin(tau * 4) * 6;
  const flagRed = [[-190, 2], [-150, 6 + fWave], [-190, 14]];
  const flagWhite = [[-190, 14], [-150, 18 + fWave], [-190, 24]];
  c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
  c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
  wob(c, flagRed, 0.8, seed + 150, true);
  wob(c, flagWhite, 0.8, seed + 151, true);

  c.restore();

  // Bow Wave & Stern Wake
  c.strokeStyle = alpha('#ffffff', .92); c.lineWidth = 2.4;
  wob(c, [[boatX - 165, boatY + 62], [boatX - 310, boatY + 70]], 1.5, seed + 160);
  wob(c, [[boatX - 165, boatY + 66], [boatX - 275, boatY + 84]], 1.5, seed + 161);

  // Field Annotation
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 7 — Pinisi Nusantara in the Karst Archipelagos of Raja Ampat', 0, 250);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('BUGIS-MAKASSAR MARITIME HERITAGE · UNESCO INTANGIBLE CULTURAL HERITAGE', 0, 272);
  c.restore();

  c.restore();
}

// ============================================================================
// 4. BALINESE SUBAK RICE TERRACES — Authentic Landscape Plate
// ============================================================================
// Genuine landscape composition of Jatiluwih:
// - Airy ivory sky, mountain silhouette of Mount Batukaru.
// - Sinuous hillside terraces that step down organically into a central valley stream.
// - Terraces are rendered as individual reflective flooded pools with delicate water ripples.
// - True botanical coconut palms with arching, drooping fronds (NOT radial spoke wheels!).
// - Traditional Balinese stone water shrine (Pelinggih Subak).
function drawSubakArtisan(c, cx, cy, scale = 1.0, tau = 0, seed = 66) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Plate Double Border
  const pW = 850, pH = 460;
  c.strokeStyle = alpha('#1c1917', .28); c.lineWidth = 1.0;
  c.strokeRect(-pW, -pH + 110, pW * 2, pH * 2 - 50);
  c.strokeStyle = alpha('#1c1917', .8); c.lineWidth = 2.0;
  c.strokeRect(-pW + 7, -pH + 117, (pW - 7) * 2, (pH - 29) * 2);

  c.save();
  c.beginPath();
  c.rect(-pW + 8, -pH + 118, (pW - 8) * 2, (pH - 30) * 2);
  c.clip();

  // Distant Mountain Ridge (Mount Batukaru)
  const mtRidge = [
    [-pW, -130], [-540, -195], [-270, -170], [0, -230], [290, -185], [570, -215], [pW, -140]
  ];
  c.strokeStyle = alpha('#1c1917', .28); c.lineWidth = 1.6;
  wob(c, mtRidge, 2.0, seed + 1);

  const mtP = polyPath([...mtRidge, [pW, -50], [-pW, -50]]);
  c.fillStyle = alpha('#506655', .16); c.fill(mtP);

  // Sinuous Terraced Amphitheater: Individual steps with reflective flooded sawah
  // Terrace bunds step down with organic hillside curvature
  const bundLayers = [
    // Layer 0 (Top terrace)
    [[-pW, -30], [-450, -45], [-150, -15], [150, -35], [450, -20], [pW, -40]],
    // Layer 1
    [[-pW, 35], [-480, 20], [-180, 52], [120, 30], [420, 50], [pW, 25]],
    // Layer 2
    [[-pW, 105], [-460, 90], [-160, 125], [140, 100], [440, 120], [pW, 95]],
    // Layer 3
    [[-pW, 180], [-480, 165], [-170, 200], [130, 175], [430, 195], [pW, 170]],
    // Layer 4
    [[-pW, 260], [-470, 245], [-160, 280], [140, 255], [440, 275], [pW, 250]],
    // Layer 5 (Bottom terrace)
    [[-pW, 350], [-480, 335], [-170, 370], [130, 345], [430, 365], [pW, 340]]
  ];

  // Draw terrace steps between consecutive bunds
  for (let t = 0; t < bundLayers.length - 1; t++) {
    const topPts = bundLayers[t];
    const btmPts = bundLayers[t + 1];

    const stepP = new Path2D();
    stepP.moveTo(topPts[0][0], topPts[0][1]);
    for (let i = 1; i < topPts.length; i++) stepP.lineTo(topPts[i][0], topPts[i][1]);
    for (let i = btmPts.length - 1; i >= 0; i--) stepP.lineTo(btmPts[i][0], btmPts[i][1]);
    stepP.closePath();

    // Translucent celadon wash reflecting the pale sky
    const washCol = t % 2 === 0 ? '#486b46' : '#52774f';
    c.fillStyle = alpha(washCol, .32); c.fill(stepP);

    // Fine ink hatching on soil
    surface(c, stepP, [-pW, topPts[0][1], pW * 2, 100], {
      finish: 'ink', seed: seed + t * 10, color: '#273824',
      density: .18, angle: .12 + t * .08, gap: 9
    });

    // Raised muddy bund edge (Pematang)
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, btmPts, 1.4, seed + 100 + t);

    // Rice Seedlings (Padi)
    c.strokeStyle = alpha('#a4cf96', .85); c.lineWidth = 1.3;
    for (let i = 1; i < btmPts.length - 1; i++) {
      const [rx, ry] = btmPts[i];
      for (let ox = -80; ox <= 80; ox += 30) {
        wob(c, [[rx + ox - 2, ry - 6], [rx + ox, ry - 14]], 0.5, seed + 200 + t * 40 + i + ox);
        wob(c, [[rx + ox + 2, ry - 6], [rx + ox + 4, ry - 14]], 0.5, seed + 201 + t * 40 + i + ox);
      }
    }
  }

  // --- Master Botanical Coconut Palms (Cocos nucifera) ---
  // Realistic fronds: arching UPWARD, outward, and drooping down (NO wheel spokes!)
  function drawBotanicalPalmReal(px, py, h, lean, sId) {
    // Graceful curved trunk
    c.strokeStyle = '#443224'; c.lineWidth = 12;
    const trunk = [[px, py], [px + lean * 0.6, py - h * 0.52], [px + lean, py - h]];
    wob(c, trunk, 1.6, sId);

    // Ringed bark scars
    c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.2;
    for (let l = 0.1; l < 0.95; l += 0.05) {
      const rx = lerp(px, px + lean, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 6, ry - 2], [rx + 6, ry + 2]], 0.6, sId + 10 + (l * 100 | 0));
    }

    // Coconut bunch at crown
    const crownX = px + lean, crownY = py - h;
    c.fillStyle = '#5c4827';
    for (let cn = 0; cn < 7; cn++) {
      const ca = cn * 0.95;
      c.beginPath(); c.arc(crownX + Math.cos(ca) * 10, crownY + Math.sin(ca) * 8 + 4, 5.5, 0, TAU); c.fill();
    }

    // Handcrafted frond configurations (Realistic palm canopy):
    // Fronds arch up and out, drooping under gravity
    const fronds = [
      // Top crest fronds (reaching skyward)
      { ang: -Math.PI * 0.55, len: 110, drop: 30 },
      { ang: -Math.PI * 0.45, len: 115, drop: 32 },
      { ang: -Math.PI * 0.68, len: 125, drop: 45 },
      { ang: -Math.PI * 0.32, len: 125, drop: 45 },
      // Side arching fronds (curving out gracefully)
      { ang: -Math.PI * 0.85, len: 140, drop: 65 },
      { ang: -Math.PI * 0.15, len: 140, drop: 65 },
      { ang: -Math.PI * 0.98, len: 135, drop: 80 },
      { ang: -Math.PI * 0.02, len: 135, drop: 80 },
      // Lower drooping fronds (hanging down along the trunk)
      { ang: -Math.PI * 1.12, len: 120, drop: 95 },
      { ang: Math.PI * 0.12,  len: 120, drop: 95 }
    ];

    fronds.forEach((fr, fIdx) => {
      const midX = crownX + Math.cos(fr.ang) * (fr.len * 0.55);
      const midY = crownY + Math.sin(fr.ang) * (fr.len * 0.55) - 10;
      const tipX = crownX + Math.cos(fr.ang) * fr.len;
      const tipY = crownY + Math.sin(fr.ang) * fr.len + fr.drop;

      // Rachis (central frond spine)
      c.strokeStyle = '#1e4422'; c.lineWidth = 2.2;
      wob(c, [[crownX, crownY], [midX, midY], [tipX, tipY]], 1.3, sId + 30 + fIdx);

      // Drooping feathery leaflets (pinnules)
      c.strokeStyle = '#2d6232'; c.lineWidth = 1.0;
      for (let l = 0.18; l < 0.96; l += 0.08) {
        const lx = lerp(crownX, tipX, l);
        const ly = lerp(crownY, tipY, l);
        // Leaflets hang downward under gravity
        wob(c, [[lx, ly], [lx + (Math.cos(fr.ang) > 0 ? 6 : -6), ly + 18]], 0.6, sId + 60 + fIdx * 10 + (l * 10 | 0));
      }
    });
  }

  drawBotanicalPalmReal(-540, 90, 310, 42, seed + 300);
  drawBotanicalPalmReal(420, 20, 330, -35, seed + 350);
  drawBotanicalPalmReal(690, 130, 270, -28, seed + 400);

  // Balinese Water Temple Shrine (Pelinggih Subak)
  const sx = -160, sy = 135;
  c.fillStyle = '#383c40';
  c.fillRect(sx - 26, sy - 22, 52, 38);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.strokeRect(sx - 26, sy - 22, 52, 38);

  c.fillStyle = '#d9aa52';
  c.fillRect(sx - 26, sy - 10, 52, 14);

  for (let rT = 0; rT < 3; rT++) {
    const rw = 64 - rT * 14, rh = 30;
    const ry = sy - 22 - rT * 28;
    const roof = [[sx - rw / 2, ry], [sx, ry - rh], [sx + rw / 2, ry]];
    c.fillStyle = '#1c1917';
    c.fill(polyPath(roof));
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, roof, 1.2, seed + 500 + rT, true);
  }
  wob(c, [[sx, sy - 106], [sx, sy - 130]], 1.4, seed + 510);

  // Bamboo Sluice (Subak Temuku)
  wob(c, [[sx + 35, sy + 10], [sx + 65, sy + 25]], 1.6, seed + 520);
  c.strokeStyle = alpha('#ffffff', .8); c.lineWidth = 1.4;
  wob(c, [[sx + 65, sy + 25], [sx + 67, sy + 45]], 0.8, seed + 521);

  c.restore(); // end plate clip

  // Plate Typography
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pl. III — The Subak Agrarian Ecosystem & Terraced Hydraulics of Bali', 0, pH - 18);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('TRI HITA KARANA PHILOSOPHY · UNESCO WORLD HERITAGE CULTURAL LANDSCAPE', 0, pH + 2);
  c.restore();

  c.restore();
}

// ============================================================================
// TIMELINE
// ============================================================================
const TIMELINE = [
  { name: 'tKomodo',    dur: 1.0, fn: (c) => { paper(c); drawKomodoArtisan(c, CX, CY, 1.8, { walk: 0.4, tongue: true }, 101); } },
  { name: 'tCaldera',   dur: 1.0, fn: (c) => { paper(c); drawCalderaArtisan(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tPhinisi',   dur: 1.0, fn: (c) => { paper(c); drawPhinisiArtisan(c, CX, CY, 1.35, 0, 33); } },
  { name: 'tSubak',     dur: 1.0, fn: (c) => { paper(c); drawSubakArtisan(c, CX, CY, 1.0, 0, 66); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_artisan_masterpiece.html', html);
console.log('Successfully written test_artisan_masterpiece.html');

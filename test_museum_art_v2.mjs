// test_museum_art_v2.mjs
// True Anthropic editorial hand-drawn style following real physical objects ("ngikutin object asli").
// No flat polygon slabs, no geometric cones, no stick limbs, no stacked circle clouds.

import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Anthropic Masterpiece Editorial Studies v2</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

// ============================================================================
// 1. KOMODO MONITOR LIZARD (Varanus komodoensis) — Museum Natural History Plate
// ============================================================================
// Based on authentic zoological field lithographs:
// - Powerful predatory quadruped with low sprawling reptilian carriage.
// - Massive triangular skull, heavy temporal muscle bulge, sharp hooded eye.
// - Seamless, thick, muscular neck with deep throat dewlap folds.
// - Broad, powerful limbs with muscular thighs/shoulders, fleshy scaly feet,
//   and 5 distinct, articulated digits with formidable, sharp, curved sickle claws.
// - Thick laterally-compressed tail with undulating double-keeled crest.
// - Warm leathery sepia/umber tones with fine cross-hatching and osteoderm rosettes.
function drawKomodoMuseumV2(c, cx, cy, scale = 1.85, pose = {}, seed = 101) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);
  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 10;
  const phB = Math.sin(walk * TAU + Math.PI) * 10;

  // --- Ground Shadow (Soft warm sepia wash on sand) ---
  c.fillStyle = alpha('#1c1917', .12);
  c.beginPath();
  c.ellipse(20, 84, 380, 16, 0, 0, TAU);
  c.fill();
  c.fillStyle = alpha('#1c1917', .18);
  c.beginPath();
  c.ellipse(-10, 84, 240, 10, 0, 0, TAU);
  c.fill();

  // --- Background Left Forelimb (Shadowed) ---
  drawAnatomicalLeg(c, 75, 4, 52, 32 + phB, 38, 78, 1, false, seed + 10);

  // --- Background Left Hindlimb (Shadowed) ---
  drawAnatomicalLeg(c, -110, 6, -155, 34 + phF, -180, 78, -1, false, seed + 20);

  // --- Muscular Undulating Tail ---
  const tailP = new Path2D();
  tailP.moveTo(-112, -4);
  tailP.bezierCurveTo(-180, -2 + phF * 0.3, -250, 6 + phB * 0.5, -320, 20 + phF * 0.7);
  tailP.bezierCurveTo(-380, 32 + phF, -435, 46 + phB, -485, 58 + phB);
  // Rounded tail tip
  tailP.quadraticCurveTo(-494, 63 + phB, -482, 66 + phB);
  tailP.bezierCurveTo(-430, 60 + phB, -370, 48 + phF, -310, 36 + phB);
  tailP.bezierCurveTo(-240, 24, -170, 16, -105, 14);
  tailP.closePath();

  c.fillStyle = '#463f35'; c.fill(tailP);
  surface(c, tailP, [-490, -4, 390, 75], {
    finish: 'ink', seed: seed + 30, density: .38, angle: .12, color: '#27231c', gap: 5.5
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(tailP);

  // Double-keeled dorsal caudal crest (raised scales)
  c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.4;
  wob(c, [
    [-112, -2], [-180, 0 + phF * 0.3], [-250, 8 + phB * 0.5],
    [-320, 22 + phF * 0.7], [-400, 38 + phF], [-480, 60 + phB]
  ], 1.0, seed + 31);

  // --- Continuous Anatomical Body Contour (Torso + Seamless Muscular Neck) ---
  // No disjointed neck seams! Head, neck, and torso flow as one continuous animal.
  const bodyP = new Path2D();
  // Start at upper neck nape
  bodyP.moveTo(175, -8);
  bodyP.bezierCurveTo(210, -12, 245, -10, 275, -2);            // Dorsal head profile
  bodyP.bezierCurveTo(294, 4, 298, 12, 288, 18);               // Broad snout tip to upper lip
  bodyP.bezierCurveTo(265, 24, 230, 28, 185, 30);              // Jaw and upper throat
  bodyP.bezierCurveTo(150, 32, 130, 30, 115, 26);              // Heavy gular dewlap merging into chest
  bodyP.bezierCurveTo(90, 38, 55, 48, -25, 48);                // Heavy, low-slung belly
  bodyP.bezierCurveTo(-75, 48, -115, 38, -125, 22);            // Pelvis flank
  bodyP.bezierCurveTo(-135, 4, -115, -14, -75, -20);           // Rump arch
  bodyP.bezierCurveTo(-10, -28, 60, -26, 115, -18);            // Muscular arched spine
  bodyP.bezierCurveTo(135, -14, 155, -10, 175, -8);            // Base of neck nape
  bodyP.closePath();

  c.fillStyle = '#4c4438'; c.fill(bodyP);
  surface(c, bodyP, [-135, -28, 435, 80], {
    finish: 'ink', seed: seed + 40, density: .52, angle: -.08, color: '#29241d', gap: 5
  });

  // Loose skin folds on flanks and deep throat dewlap wrinkles
  c.save(); c.clip(bodyP);
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.3;
  // Gular throat wrinkles
  for (let gx = 135; gx <= 255; gx += 14) {
    const sag = Math.sin((gx - 135) / 120 * Math.PI) * 12;
    wob(c, [[gx, -6], [gx + 4 + sag * 0.4, 12], [gx + sag, 28]], 0.8, seed + 50 + gx);
  }
  // Lateral flank folds
  for (let fx = -75; fx <= 90; fx += 18) {
    const sag = Math.sin((fx + 75) / 165 * Math.PI) * 14;
    wob(c, [[fx, -18], [fx + 6 + sag * 0.4, 14], [fx + sag, 44]], 0.9, seed + 70 + fx);
  }
  // Scaly osteoderm rosettes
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

  // --- Head Details ---
  // Deep mouth cleft
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
  wob(c, [[200, -2], [235, 4], [270, 12], [288, 16]], 0.6, seed + 80);
  // Lower jaw boundary
  wob(c, [[215, 16], [250, 18], [280, 18]], 0.6, seed + 81);

  // Nostril pit near tip of snout
  c.fillStyle = '#14120e';
  c.beginPath(); c.ellipse(275, 7, 3.2, 2.0, -0.25, 0, TAU); c.fill();

  // Watchful predatory eye (amber iris, vertical slit pupil, heavy hooded brow)
  const eyeX = 236, eyeY = -4;
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(eyeX, eyeY, 6.0, 4.6, 0, 0, TAU); c.fill();
  c.fillStyle = '#dca032';
  c.beginPath(); c.arc(eyeX, eyeY, 4.0, 0, TAU); c.fill();
  c.fillStyle = '#0a0a0a';
  c.fillRect(eyeX - 0.9, eyeY - 3.8, 1.8, 7.6);
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(eyeX + 1.1, eyeY - 1.1, 0.8, 0, TAU); c.fill();
  // Hooded supraorbital brow ridge
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, [[eyeX - 8, eyeY - 4], [eyeX, eyeY - 6], [eyeX + 8, eyeY - 3]], 0.5, seed + 85);

  // Forked sensory yellow tongue
  if (pose.tongue !== false) {
    const tBaseX = 288, tBaseY = 17;
    const tMidX = 348, tMidY = 16 + Math.sin(walk * 16) * 4;
    c.strokeStyle = '#e2a336'; c.lineWidth = 3.0;
    wob(c, [[tBaseX, tBaseY], [tMidX, tMidY]], 0.5, seed + 90);
    c.lineWidth = 1.8;
    wob(c, [[tMidX, tMidY], [tMidX + 26, tMidY - 10], [tMidX + 42, tMidY - 6]], 0.5, seed + 91);
    wob(c, [[tMidX, tMidY], [tMidX + 26, tMidY + 10], [tMidX + 42, tMidY + 6]], 0.5, seed + 92);
  }

  // --- Foreground Limbs (Prominent muscular articulation & formidable talons) ---
  // Forelimb: extends forward from shoulder
  drawAnatomicalLeg(c, 115, 12, 162, 40 + phF, 186, 82, -1, true, seed + 110);
  // Hindlimb: extends back from hip
  drawAnatomicalLeg(c, -85, 16, -48, 44 + phB, -32, 82, 1, true, seed + 120);

  // Helper: Anatomical Reptilian Leg with volumetric toes & curved sickle claws
  function drawAnatomicalLeg(c, hx, hy, jx, jy, fx, fy, dir, isFg, sId) {
    const wUpper = isFg ? 32 : 24;
    const wLower = isFg ? 22 : 16;

    // Muscular thigh/arm polygon
    const legP = new Path2D();
    legP.moveTo(hx - wUpper * 0.45, hy - 4);
    legP.quadraticCurveTo(jx - wUpper * 0.35, jy - 8, fx - wLower * 0.5, fy);
    legP.lineTo(fx + wLower * 0.5, fy);
    legP.quadraticCurveTo(jx + wUpper * 0.45, jy + 6, hx + wUpper * 0.5, hy + 8);
    legP.closePath();

    c.fillStyle = isFg ? '#443d32' : '#2e2820';
    c.fill(legP);
    surface(c, legP, [Math.min(hx, jx, fx) - 15, Math.min(hy, jy, fy) - 10, 90, 100], {
      finish: 'ink', seed: sId + 1, density: isFg ? .48 : .32, color: '#1f1b15'
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = isFg ? 2.4 : 1.8;
    c.stroke(legP);

    // Tendon crease at the joint
    c.strokeStyle = alpha('#1c1917', .65); c.lineWidth = 1.2;
    wob(c, [[jx - 5, jy - 3], [jx + 5, jy + 3]], 0.4, sId + 5);

    // Broad fleshy foot sole
    c.fillStyle = isFg ? '#363025' : '#221e17';
    c.beginPath();
    c.ellipse(fx, fy + 2, isFg ? 16 : 12, isFg ? 5 : 4, 0, 0, TAU);
    c.fill();

    // 5 Volumetric Articulated Digits with Formidable Sickle Claws
    // Each toe is drawn as a filled contour tapering to a sharp black talon
    const digits = [
      { len: 14, ang: -0.65, w: 4.2 },
      { len: 21, ang: -0.32, w: 5.0 },
      { len: 28, ang: 0.04,  w: 5.5 }, // longest 3rd digit
      { len: 24, ang: 0.38,  w: 4.8 },
      { len: 16, ang: 0.70,  w: 4.0 }
    ];

    digits.forEach((dg, dIdx) => {
      const scaleF = isFg ? 1.0 : 0.78;
      const tLen = dg.len * scaleF;
      const tW = dg.w * scaleF;
      const angle = dg.ang + (dir > 0 ? 0.35 : -0.35);

      const baseOffset = (dIdx - 2) * (isFg ? 4.4 : 3.2);
      const bx = fx + baseOffset;
      const by = fy + 1;

      // Knuckle midpoint
      const mx = bx + Math.sin(angle) * tLen * 0.52 + dir * 3;
      const my = by + Math.cos(angle) * tLen * 0.45 + 2;

      // Toe tip (claw base)
      const tx = mx + Math.sin(angle) * tLen * 0.48 + dir * 2;
      const ty = my + Math.cos(angle) * tLen * 0.55 + 3;

      // Draw volumetric toe contour (tapered polygon)
      const normalX = -Math.cos(angle) * tW * 0.5;
      const normalY = Math.sin(angle) * tW * 0.5;

      const toeP = new Path2D();
      toeP.moveTo(bx + normalX, by + normalY);
      toeP.lineTo(mx + normalX * 0.8, my + normalY * 0.8);
      toeP.lineTo(tx, ty);
      toeP.lineTo(mx - normalX * 0.8, my - normalY * 0.8);
      toeP.lineTo(bx - normalX, by - normalY);
      toeP.closePath();

      c.fillStyle = isFg ? '#363025' : '#221e17';
      c.fill(toeP);
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.3;
      c.stroke(toeP);

      // Curved Sickle Claw (Thick base, razor point arching down into soil)
      const clawLen = 9.0 * scaleF;
      const tipClawX = tx + Math.sin(angle + (dir > 0 ? 0.45 : -0.45)) * clawLen;
      const tipClawY = ty + Math.cos(angle + 0.25) * clawLen * 0.95 + 2;

      const clawP = new Path2D();
      clawP.moveTo(tx - normalX * 0.6, ty - normalY * 0.6);
      clawP.quadraticCurveTo(tx + dir * 2.5, ty + 2.5, tipClawX, tipClawY);
      clawP.quadraticCurveTo(tx - dir * 0.5, ty + 3.5, tx + normalX * 0.6, ty + normalY * 0.6);
      clawP.closePath();

      c.fillStyle = '#0a0a08'; c.fill(clawP);
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
      c.stroke(clawP);
    });
  }

  // --- Natural History Plate Caption ---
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
// 2. CALDERA TENGGER (Franz Junghuhn Geological Field Etching)
// ============================================================================
// 19th-century scientific engraving of Java's grand volcanic amphitheater:
// - Outer caldera rim escarpment (Gunung Penanjakan) with stratified volcanic rock ledges.
// - Mount Semeru (Mahameru 3,676 m) towering in background with concave stratovolcano flanks & ash plume.
// - Mount Batok (2,440 m) with 32 razor-sharp fluted vertical erosion ribs etched with fine cross-hatching.
// - Mount Bromo (2,329 m) active collapsed caldera cone with dark exposed crater walls, sulfur rim,
//   and a continuous, billowing, volumetric cumuliform vapor column drifting eastward across the sky.
// - Segara Wedi (Lautan Pasir): windblown volcanic sand dune ripples.
// - Authentic Tengger horseman on a sturdy highland pony with saddle, bridle, and udeng headcloth.
function drawCalderaMuseumV2(c, cx, cy, scale = 1.0, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // --- Archival Engraving Plate Border ---
  const bW = 860, bH = 470;
  c.strokeStyle = alpha('#1c1917', .3); c.lineWidth = 1.0;
  c.strokeRect(-bW, -bH + 110, bW * 2, bH * 2 - 50);
  c.strokeStyle = alpha('#1c1917', .85); c.lineWidth = 2.0;
  c.strokeRect(-bW + 7, -bH + 117, (bW - 7) * 2, (bH - 29) * 2);

  c.save();
  c.beginPath();
  c.rect(-bW + 8, -bH + 118, (bW - 8) * 2, (bH - 30) * 2);
  c.clip();

  // --- 1. Distant Ancient Caldera Escarpment (Penanjakan Wall) ---
  const escarpment = [
    [-bW, -50], [-680, -90], [-450, -75], [-240, -115],
    [30, -95], [310, -130], [580, -85], [bW, -60],
    [bW, 140], [-bW, 140]
  ];
  const escP = polyPath(escarpment);
  c.fillStyle = '#4a575e'; c.fill(escP);
  surface(c, escP, [-bW, -130, bW * 2, 270], {
    finish: 'ink', seed: seed + 1, density: .22, angle: .08, color: '#313c42'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, escarpment.slice(0, 8), 1.5, seed + 2);

  // --- 2. Mount Semeru (Mahameru - 3,676 m) ---
  const smX = 430, smBaseY = 160, smPeakY = -270, smHalfW = 310;
  const semeruP = new Path2D();
  semeruP.moveTo(smX - smHalfW, smBaseY);
  semeruP.bezierCurveTo(smX - smHalfW * .58, smBaseY - 145, smX - 90, smPeakY + 48, smX - 24, smPeakY);
  semeruP.lineTo(smX + 24, smPeakY);
  semeruP.bezierCurveTo(smX + 90, smPeakY + 48, smX + smHalfW * .58, smBaseY - 145, smX + smHalfW, smBaseY);
  semeruP.closePath();

  c.fillStyle = '#394650'; c.fill(semeruP);
  surface(c, semeruP, [smX - smHalfW, smPeakY, smHalfW * 2, smBaseY - smPeakY], {
    finish: 'ink', seed: seed + 5, density: .34, angle: .65, color: '#242e36'
  });

  // Erosion gullies (Barrancos) radiating down Semeru flanks
  c.save(); c.clip(semeruP);
  c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.2;
  for (let gx = smX - smHalfW * .78; gx <= smX + smHalfW * .78; gx += 16) {
    const apexX = smX + (gx - smX) * 0.08;
    const midX = (apexX + gx) * 0.5 + Math.sin(gx * .02) * 8;
    wob(c, [[apexX, smPeakY + 22], [midX, (smPeakY + smBaseY) * 0.5], [gx, smBaseY]], 1.3, seed + 10 + (gx | 0));
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(semeruP);

  // Semeru Periodic Ash Plume (Wedhus Gembel)
  for (let k = 0; k < 4; k++) {
    const px = smX + 6 + k * 16, py = smPeakY - 26 - k * 22, pr = 15 + k * 8;
    const ash = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .88); c.fill(ash);
    wob(c, ellPts(px, py, pr, pr * .82, 0, 16), 1.0, seed + 20 + k, true);
  }

  // --- 3. Mount Batok (2,440 m) — 32 Fluted Vertical Erosion Ribs ---
  const btX = -310, btBaseY = 195, btPeakY = -135, btHalfW = 295;
  const batokP = new Path2D();
  batokP.moveTo(btX - btHalfW, btBaseY);
  batokP.bezierCurveTo(btX - btHalfW * .65, btBaseY - 90, btX - 110, btPeakY + 28, btX - 65, btPeakY);
  batokP.quadraticCurveTo(btX, btPeakY - 12, btX + 65, btPeakY);
  batokP.bezierCurveTo(btX + 110, btPeakY + 28, btX + btHalfW * .65, btBaseY - 90, btX + btHalfW, btBaseY);
  batokP.closePath();

  c.fillStyle = '#3a4e38'; c.fill(batokP);

  // 32 Distinct Vertical Fluted Ribs (Shadow lines + Highlight ridges)
  c.save(); c.clip(batokP);
  const nRibs = 32;
  for (let i = 0; i <= nRibs; i++) {
    const prog = i / nRibs;
    const baseX = btX - btHalfW + prog * (btHalfW * 2);
    const topX = btX - 60 + prog * 120;
    const midX = (topX + baseX) / 2 + (prog - 0.5) * 14;

    // Deep shadow line of the erosion furrow
    c.strokeStyle = alpha('#1c1917', .85); c.lineWidth = 2.0;
    wob(c, [[topX, btPeakY], [midX, (btPeakY + btBaseY) * 0.52], [baseX, btBaseY]], 1.1, seed + 40 + i);

    // Cross-hatching shadow inside each flute
    c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.0;
    for (let l = 0.2; l < 0.95; l += 0.12) {
      const rx = lerp(topX, baseX, l), ry = lerp(btPeakY, btBaseY, l);
      wob(c, [[rx - 4, ry - 2], [rx + 4, ry + 2]], 0.5, seed + 100 + i * 10 + (l * 10 | 0));
    }

    // Sunlit highlight ridge
    c.strokeStyle = alpha('#9ec49a', .45); c.lineWidth = 1.3;
    wob(c, [[topX + 2.5, btPeakY], [midX + 2.5, (btPeakY + btBaseY) * 0.52], [baseX + 2.5, btBaseY]], 0.8, seed + 70 + i);
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(batokP);

  // --- 4. Mount Bromo (2,329 m) — Active Caldera with Jagged Crater Lip ---
  const brX = 75, brBaseY = 205;
  const bromoP = new Path2D();
  bromoP.moveTo(brX - 240, brBaseY);
  bromoP.bezierCurveTo(brX - 190, brBaseY - 65, brX - 130, brBaseY - 118, brX - 75, brBaseY - 130);
  bromoP.lineTo(brX + 185, brBaseY - 130);
  bromoP.bezierCurveTo(brX + 235, brBaseY - 118, brX + 295, brBaseY - 65, brX + 345, brBaseY);
  bromoP.closePath();

  c.fillStyle = '#5c4e42'; c.fill(bromoP);
  surface(c, bromoP, [brX - 240, brBaseY - 130, 585, 130], {
    finish: 'ink', seed: seed + 80, density: .46, angle: -.48, color: '#332922'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(bromoP);

  // Crater Rim Edge with Sulfur Crust Tint
  const craterRim = ellPath(brX + 55, brBaseY - 130, 125, 29);
  c.fillStyle = '#c89d38'; c.fill(craterRim);
  wob(c, ellPts(brX + 55, brBaseY - 130, 125, 29, 0, 32), 1.5, seed + 85, true);

  // Dark Abyssal Crater Vent
  c.fillStyle = '#14120e';
  c.beginPath(); c.ellipse(brX + 55, brBaseY - 128, 98, 20, 0, 0, TAU); c.fill();

  // --- 5. Volumetric Billowing Steam Plume (Drifting Organic Cumulus) ---
  // Interlocking, expanding cauliflower lobes drifting eastward
  for (let k = 0; k < 11; k++) {
    const py = brBaseY - 155 - k * 35 - (tau * 18) % 35;
    const px = brX + 60 + k * 36 + Math.sin(k * 1.1 + tau) * 16;
    const pr = 36 + k * 14;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .94); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .84, 0, 24), 1.6, seed + 90 + k, true);
    surface(c, puff, [px - pr, py - pr, pr * 2, pr * 2], {
      finish: 'ink', seed: seed + 110 + k, density: .15, color: alpha('#1c1917', .28)
    });
  }

  // --- 6. Lautan Pasir (Segara Wedi - Sea of Sand) ---
  c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.3;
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

  // Pony Legs with Hooves
  c.lineWidth = 2.6; c.strokeStyle = '#1c1917';
  wob(c, [[hx - 28, hy + 14], [hx - 30, hy + 46]], 0.8, seed + 150);
  wob(c, [[hx - 22, hy + 14], [hx - 20, hy + 46]], 0.8, seed + 151);
  wob(c, [[hx + 22, hy + 14], [hx + 20, hy + 46]], 0.8, seed + 152);
  wob(c, [[hx + 28, hy + 14], [hx + 30, hy + 46]], 0.8, seed + 153);
  wob(c, [[hx - 38, hy - 8], [hx - 50, hy + 22]], 1.2, seed + 154);

  // Rider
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
// 3. RAJA AMPAT KARST & 7-SAIL BUGIS PHINISI
// ============================================================================
function drawPhinisiMuseumV2(c, cx, cy, scale = 1.35, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Subtle translucent lagoon watercolor wash ONLY around wave ripples (ivory paper breathes!)
  const reefP = new Path2D();
  reefP.moveTo(-720, 30);
  reefP.bezierCurveTo(-360, 25, 0, 35, 720, 30);
  reefP.lineTo(720, 260);
  reefP.lineTo(-720, 260);
  reefP.closePath();
  c.fillStyle = alpha('#2d7a82', .16); c.fill(reefP);

  // Coral reef fringing halo around islets
  c.fillStyle = alpha('#42a898', .25);
  c.beginPath();
  c.ellipse(-480, 52, 160, 24, 0, 0, TAU);
  c.ellipse(-230, 50, 130, 20, 0, 0, TAU);
  c.ellipse(370, 52, 200, 26, 0, 0, TAU);
  c.ellipse(650, 56, 120, 20, 0, 0, TAU);
  c.fill();

  // Asymmetrical Mushroom Karst Towers with Real Wave-Cut Undercut Notches
  const karstIsles = [
    {
      pts: [[-610, 42], [-595, 20], [-625, -60], [-605, -150], [-570, -175], [-545, -145], [-535, -70], [-558, 20], [-540, 42]],
      undercut: [-568, 22, 38, 10]
    },
    {
      pts: [[-305, 38], [-285, 12], [-325, -50], [-300, -140], [-250, -150], [-215, -110], [-235, -40], [-268, 12], [-245, 38]],
      undercut: [-266, 16, 32, 9]
    },
    {
      pts: [[275, 36], [300, 12], [265, -70], [310, -178], [350, -160], [390, -195], [440, -140], [420, -60], [460, 12], [430, 36]],
      undercut: [[335, 18, 44, 10], [400, 19, 40, 9]]
    },
    {
      pts: [[610, 46], [630, 20], [605, -50], [645, -148], [675, -130], [695, -50], [665, 20], [685, 46]],
      undercut: [650, 24, 34, 9]
    }
  ];

  karstIsles.forEach((isl, k) => {
    const kp = polyPath(isl.pts);
    c.fillStyle = '#2d454a'; c.fill(kp);
    surface(c, kp, [isl.pts[0][0] - 80, -200, 200, 250], {
      finish: 'ink', seed: seed + k, density: .48, angle: .15, color: '#18272a'
    });

    // Stunted vegetation tufts at summits
    c.fillStyle = '#265434';
    for (let i = 2; i < isl.pts.length - 3; i++) {
      const [px, py] = isl.pts[i];
      c.beginPath(); c.arc(px, py - 4, 12, 0, TAU); c.fill();
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
      wob(c, ellPts(px, py - 4, 12, 10, 0, 10), 0.6, seed + 10 + k + i, true);
    }

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, isl.pts, 1.8, seed + 20 + k, true);

    // Deep wave-cut undercut notch
    c.fillStyle = '#0e181c';
    if (Array.isArray(isl.undercut[0])) {
      isl.undercut.forEach(([ux, uy, uw, uh]) => {
        c.beginPath(); c.ellipse(ux, uy, uw, uh, 0, 0, TAU); c.fill();
      });
    } else {
      const [ux, uy, uw, uh] = isl.undercut;
      c.beginPath(); c.ellipse(ux, uy, uw, uh, 0, 0, TAU); c.fill();
    }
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
// 4. BALINESE SUBAK RICE TERRACE AMPHITHEATER (Landscape Plate)
// ============================================================================
// True landscape etching: ivory paper sky, open negative space,
// cascading stepped terraces with light reflective flooded water,
// muddy earthen bunds, delicate rice seedling rows, and true botanical coconut palms.
function drawSubakMuseumV2(c, cx, cy, scale = 1.0, tau = 0, seed = 66) {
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

  // Distant Misty Volcanic Ridge (Mount Batukaru)
  const mtRidge = [
    [-pW, -140], [-540, -210], [-270, -180], [0, -245], [290, -195], [570, -225], [pW, -150]
  ];
  c.strokeStyle = alpha('#1c1917', .28); c.lineWidth = 1.6;
  wob(c, mtRidge, 2.0, seed + 1);

  const mtP = polyPath([...mtRidge, [pW, -60], [-pW, -60]]);
  c.fillStyle = alpha('#506655', .18); c.fill(mtP);

  // Cascading Amphitheater of Terraces (Light, reflective paddies, NO solid screen fill!)
  const terraceSteps = [
    { y: -60,  colRefl: '#c8ded0', colWash: '#4a6746', depth: 38 },
    { y: 12,   colRefl: '#d2e6da', colWash: '#52724e', depth: 46 },
    { y: 88,   colRefl: '#cde2d5', colWash: '#4b6947', depth: 54 },
    { y: 170,  colRefl: '#d6eae0', colWash: '#567a52', depth: 62 },
    { y: 256,  colRefl: '#cee4d7', colWash: '#4e704a', depth: 70 },
    { y: 345,  colRefl: '#d8eee3', colWash: '#5a8256', depth: 78 }
  ];

  terraceSteps.forEach((tc, tIdx) => {
    const y0 = tc.y;
    const bundPts = [];
    for (let x = -pW; x <= pW; x += 50) {
      const normX = x / pW;
      const valleyDip = Math.cos(normX * Math.PI) * tc.depth;
      const wiggle = Math.sin(normX * 6 + tIdx) * 10;
      bundPts.push([x, y0 + valleyDip + wiggle]);
    }

    const bandPts = [...bundPts, [pW, pH + 120], [-pW, pH + 120]];
    const bp = polyPath(bandPts);

    // Subtle watercolor wash
    c.fillStyle = alpha(tc.colWash, .36); c.fill(bp);

    // Flooded water glints
    c.save(); c.clip(bp);
    c.fillStyle = alpha(tc.colRefl, .65);
    for (let x = -pW + 25; x < pW; x += 90) {
      const idx = Math.min(Math.floor((x + pW) / 50), bundPts.length - 1);
      const [bx, by] = bundPts[idx];
      c.beginPath();
      c.ellipse(x, by + 14, 36, 6, 0, 0, TAU);
      c.fill();
    }
    surface(c, bp, [-pW, y0, pW * 2, 110], {
      finish: 'ink', seed: seed + tIdx * 10, color: '#273824',
      density: .20, angle: .12 + tIdx * .08, gap: 9
    });
    c.restore();

    // Raised Earthen Bund (Pematang)
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, bundPts, 1.4, seed + 100 + tIdx);

    // Rice Seedlings (Padi)
    c.strokeStyle = alpha('#a4cf96', .85); c.lineWidth = 1.3;
    for (let i = 2; i < bundPts.length - 2; i += 2) {
      const [rx, ry] = bundPts[i];
      wob(c, [[rx, ry + 2], [rx + 2, ry + 12]], 0.5, seed + 200 + tIdx * 30 + i);
      wob(c, [[rx + 5, ry + 4], [rx + 8, ry + 14]], 0.5, seed + 201 + tIdx * 30 + i);
    }
  });

  // Authentic Coconut Palms with 16 drooping feathery fronds
  function drawMasterPalm(px, py, h, lean, sId) {
    c.strokeStyle = '#443224'; c.lineWidth = 12;
    const trunk = [[px, py], [px + lean * 0.6, py - h * 0.52], [px + lean, py - h]];
    wob(c, trunk, 1.6, sId);

    c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.2;
    for (let l = 0.1; l < 0.95; l += 0.05) {
      const rx = lerp(px, px + lean, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 6, ry - 2], [rx + 6, ry + 2]], 0.6, sId + 10 + (l * 100 | 0));
    }

    c.fillStyle = '#5c4827';
    for (let cn = 0; cn < 7; cn++) {
      const ca = cn * 0.95;
      c.beginPath(); c.arc(px + lean + Math.cos(ca) * 10, py - h + Math.sin(ca) * 8 + 4, 5.5, 0, TAU); c.fill();
    }

    for (let f = 0; f < 16; f++) {
      const a = (f / 16) * TAU;
      const frondLen = 125 + Math.sin(f * 2.5) * 20;
      const crownX = px + lean, crownY = py - h;
      const midX = crownX + Math.cos(a) * frondLen * 0.55;
      const midY = crownY + Math.sin(a) * 35 - 18;
      const tipX = crownX + Math.cos(a) * frondLen;
      const tipY = crownY + Math.sin(a) * 65 + 32;

      c.strokeStyle = '#1e4422'; c.lineWidth = 2.2;
      wob(c, [[crownX, crownY], [midX, midY], [tipX, tipY]], 1.3, sId + 30 + f);

      c.strokeStyle = '#2d6232'; c.lineWidth = 1.0;
      for (let l = 0.18; l < 0.96; l += 0.07) {
        const lx = lerp(crownX, tipX, l);
        const ly = lerp(crownY, tipY, l);
        const pinAngle = a + Math.PI / 2 * (Math.cos(a) > 0 ? 1 : -1);
        wob(c, [[lx, ly], [lx + Math.cos(pinAngle) * 14, ly + 15]], 0.7, sId + 60 + f * 10 + (l * 10 | 0));
      }
    }
  }

  drawMasterPalm(-540, 80, 310, 42, seed + 300);
  drawMasterPalm(420, 15, 330, -35, seed + 350);
  drawMasterPalm(690, 120, 270, -28, seed + 400);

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
  { name: 'tKomodo',    dur: 1.0, fn: (c) => { paper(c); drawKomodoMuseumV2(c, CX, CY, 1.85, { walk: 0.4, tongue: true }, 101); } },
  { name: 'tCaldera',   dur: 1.0, fn: (c) => { paper(c); drawCalderaMuseumV2(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tPhinisi',   dur: 1.0, fn: (c) => { paper(c); drawPhinisiMuseumV2(c, CX, CY, 1.35, 0, 33); } },
  { name: 'tSubak',     dur: 1.0, fn: (c) => { paper(c); drawSubakMuseumV2(c, CX, CY, 1.0, 0, 66); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_museum_art_v2.html', html);
console.log('Successfully written test_museum_art_v2.html');

// test_master_realism.mjs
// Definitively eliminates all vector slop.
// Implements true 19th-century scientific lithograph & field journal realism:
// 1. Komodo Dragon (Varanus komodoensis): True reptilian anatomy, sprawling gait, heavy skull, dewlap folds, osteoderm scales, 5 scaly forward-facing toes with curved sickle claws.
// 2. Caldera Tengger: Franz Junghuhn style vulcanological engraving. Organic billowing ash cloud plume, pleated Batok with 32 fluted erosion gullies, active crater with sulfur vents, distant Semeru stratovolcano, articulated Tengger horseman.
// 3. Raja Ampat & Phinisi: Tower karst limestone islands with wave-cut undercut notch caves & bonsai summits; 7-sail Bugis Phinisi schooner with sheer line, billowing stitched canvas sails, standing & running rigging.
// 4. Balinese Subak: Natural amphitheater valley with sinuous terraced contours, reflective flooded sawah, botanical coconut palms with arching, drooping fronds, and thatched water temple shrine.

import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Museum Grade Realism Test</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

// ============================================================================
// 1. ANATOMICAL KOMODO MONITOR LIZARD (Varanus komodoensis)
// ============================================================================
function drawKomodoTrueMaster(c, cx, cy, scale = 1.3, pose = {}, seed = 101) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const walk = pose.walk || 0;
  // Natural reptilian sprawling gait: front and hind legs move in lateral undulation
  const phF = Math.sin(walk * TAU);
  const phB = Math.sin(walk * TAU + Math.PI);

  // Archival double border for scientific plate
  const bW = 680, bH = 340;
  c.strokeStyle = alpha('#1c1917', .25); c.lineWidth = 1.0;
  c.strokeRect(-bW, -bH, bW * 2, bH * 2);
  c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 2.0;
  c.strokeRect(-bW + 6, -bH + 6, (bW - 6) * 2, (bH - 6) * 2);

  // Sun-baked ground: cast shadows and coarse volcanic gravel
  c.fillStyle = alpha('#1c1917', .10);
  c.beginPath();
  c.ellipse(20, 115, 520, 22, 0, 0, TAU);
  c.fill();
  c.fillStyle = alpha('#1c1917', .16);
  c.beginPath();
  c.ellipse(10, 115, 360, 14, 0, 0, TAU);
  c.fill();

  // Background Limbs (Right Fore & Right Hind)
  // Drawn first so body occludes them naturally
  drawReptileLimb(c, 90, 25, 120, -10 + phB * 14, 150, 112, 1, false, seed + 10);
  drawReptileLimb(c, -140, 20, -180, -5 + phF * 14, -205, 112, -1, false, seed + 20);

  // Sinuous Muscular Tail (tapering from massive pelvic base to whiplash tip)
  const tailP = new Path2D();
  tailP.moveTo(-160, -5);
  // Upper crest contour with subtle serpentine undulation
  tailP.bezierCurveTo(-230, -12 + phF * 6, -310, -5 + phB * 10, -390, 15 + phF * 14);
  tailP.bezierCurveTo(-460, 32 + phB * 16, -530, 52 + phF * 18, -600, 75 + phB * 20);
  // Whiplash tip
  tailP.quadraticCurveTo(-610, 80 + phB * 20, -595, 84 + phB * 20);
  // Lower ventral contour
  tailP.bezierCurveTo(-525, 68 + phF * 18, -450, 50 + phB * 16, -380, 35 + phF * 14);
  tailP.bezierCurveTo(-300, 22 + phB * 10, -220, 20 + phF * 6, -150, 25);
  tailP.closePath();

  c.fillStyle = '#443d32'; c.fill(tailP);
  surface(c, tailP, [-610, -15, 470, 105], {
    finish: 'ink', seed: seed + 30, density: .38, angle: .14, color: '#25211b', gap: 5.5
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(tailP);

  // Double-keeled caudal crest running down top of tail
  c.strokeStyle = alpha('#1c1917', .8); c.lineWidth = 1.6;
  wob(c, [
    [-160, -3], [-230, -10 + phF * 6], [-310, -3 + phB * 10],
    [-390, 17 + phF * 14], [-475, 38 + phB * 16], [-570, 68 + phB * 20]
  ], 1.2, seed + 32);

  // Continuous Muscular Body Contour:
  // Snout -> Flattened Cranium -> Muscular Arching Neck -> Massive Torso -> Pelvis -> Belly -> Deep Gular Throat
  const bodyP = new Path2D();
  // Start at snout tip
  bodyP.moveTo(275, -2);
  // Convex snout to brow ridge
  bodyP.bezierCurveTo(250, -14, 215, -16, 185, -12);
  // Low flattened cranial roof to muscular nape
  bodyP.bezierCurveTo(155, -8, 125, 2, 85, 4);
  // Massive arched muscular back over ribcage
  bodyP.bezierCurveTo(35, -8, -35, -12, -105, -6);
  // Hip / Pelvic girdle
  bodyP.bezierCurveTo(-140, -4, -165, 4, -175, 20);
  // Inguinal flank fold
  bodyP.bezierCurveTo(-165, 48, -135, 62, -90, 64);
  // Heavy pendulous belly sag between fore and hind limbs
  bodyP.bezierCurveTo(-25, 66, 45, 62, 85, 48);
  // Axillary chest to deep gular neck folds
  bodyP.bezierCurveTo(120, 42, 145, 36, 175, 30);
  // Loose throat skin hanging down (dewlap)
  bodyP.bezierCurveTo(210, 28, 245, 24, 270, 14);
  // Snout tip return
  bodyP.quadraticCurveTo(280, 6, 275, -2);
  bodyP.closePath();

  c.fillStyle = '#4d4538'; c.fill(bodyP);
  surface(c, bodyP, [-175, -16, 455, 82], {
    finish: 'ink', seed: seed + 40, density: .52, angle: -.08, color: '#27221b', gap: 5
  });

  // Loose neck wrinkles and gular folds (drawing the loose, elastic reptilian skin)
  c.save(); c.clip(bodyP);
  c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.4;
  for (let gx = 115; gx <= 245; gx += 16) {
    const sag = Math.sin((gx - 115) / 130 * Math.PI) * 16;
    wob(c, [[gx, -8], [gx + 6, 12], [gx + sag, 32]], 0.8, seed + 50 + gx);
  }
  // Lateral flank folds along ribcage
  for (let fx = -90; fx <= 65; fx += 20) {
    const sag = Math.sin((fx + 90) / 155 * Math.PI) * 18;
    wob(c, [[fx, -10], [fx + 8, 20], [fx + sag, 64]], 1.0, seed + 70 + fx);
  }
  // Osteoderm Rosettes / Granular scales
  const rScale = rng(seed + 99);
  c.fillStyle = alpha('#1c1917', .38);
  for (let ox = -140; ox <= 240; ox += 12) {
    for (let oy = -10; oy <= 55; oy += 10) {
      if (rScale() > 0.4) {
        c.beginPath();
        c.arc(ox + (rScale() - .5) * 6, oy + (rScale() - .5) * 6, 1.2 + rScale() * 0.9, 0, TAU);
        c.fill();
      }
    }
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(bodyP);

  // Distinct head landmarks: jawline, ear opening, eye, nostril
  // Downturned mouth slit with serrated tooth margin
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, [[180, 4], [215, 10], [255, 12], [275, 5]], 0.6, seed + 80);
  // External auditory opening (tympanum)
  c.fillStyle = '#221c17';
  c.beginPath(); c.ellipse(170, 2, 4.5, 7.0, 0.2, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
  wob(c, ellPts(170, 2, 4.5, 7.0, 0.2, 12), 0.5, seed + 82, true);

  // Nostril pit near snout tip
  c.fillStyle = '#14120e';
  c.beginPath(); c.ellipse(262, 0, 3.8, 2.2, -0.3, 0, TAU); c.fill();

  // Watchful predatory eye with amber iris and vertical pupil
  const eyeX = 222, eyeY = -6;
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(eyeX, eyeY, 6.5, 5.0, 0, 0, TAU); c.fill();
  c.fillStyle = '#dca032';
  c.beginPath(); c.arc(eyeX, eyeY, 4.2, 0, TAU); c.fill();
  c.fillStyle = '#0a0a0a';
  c.fillRect(eyeX - 1.0, eyeY - 4.0, 2.0, 8.0);
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(eyeX + 1.2, eyeY - 1.2, 1.0, 0, TAU); c.fill();
  // Prominent supraorbital brow ridge
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[eyeX - 10, eyeY - 4], [eyeX, eyeY - 7], [eyeX + 10, eyeY - 3]], 0.5, seed + 85);

  // Long slender yellow forked sensory tongue
  if (pose.tongue !== false) {
    const tBaseX = 275, tBaseY = 6;
    const tMidX = 345, tMidY = 6 + Math.sin(walk * 16) * 5;
    c.strokeStyle = '#e2a336'; c.lineWidth = 3.2;
    wob(c, [[tBaseX, tBaseY], [tMidX, tMidY]], 0.5, seed + 90);
    c.lineWidth = 2.0;
    wob(c, [[tMidX, tMidY], [tMidX + 32, tMidY - 12], [tMidX + 50, tMidY - 8]], 0.5, seed + 91);
    wob(c, [[tMidX, tMidY], [tMidX + 32, tMidY + 12], [tMidX + 50, tMidY + 8]], 0.5, seed + 92);
  }

  // Foreground Limbs (Left Fore & Left Hind)
  // Left Forelimb: Muscular shoulder, humerus projecting out/back, elbow flexing, forearm planting forward
  drawReptileLimb(c, 105, 32, 145, 15 + phF * 14, 185, 114, -1, true, seed + 110);
  // Left Hindlimb: Massive thigh extending forward, knee flexed, calf planting down
  drawReptileLimb(c, -115, 30, -75, 18 + phB * 14, -45, 114, 1, true, seed + 120);

  // Realistic Reptile Limb Function with 5 Articulated Clawed Digits
  function drawReptileLimb(c, hx, hy, jx, jy, fx, fy, dir, isFg, sId) {
    const wUpper = isFg ? 38 : 28;
    const wLower = isFg ? 26 : 20;

    const legP = new Path2D();
    legP.moveTo(hx - wUpper * 0.45, hy - 6);
    legP.quadraticCurveTo(jx - wUpper * 0.25, jy - 12, fx - wLower * 0.5, fy);
    legP.lineTo(fx + wLower * 0.5, fy);
    legP.quadraticCurveTo(jx + wUpper * 0.35, jy + 10, hx + wUpper * 0.5, hy + 8);
    legP.closePath();

    c.fillStyle = isFg ? '#443c30' : '#2d2720';
    c.fill(legP);
    surface(c, legP, [Math.min(hx, jx, fx) - 15, Math.min(hy, jy, fy) - 10, 110, 120], {
      finish: 'ink', seed: sId + 1, density: isFg ? .48 : .32, color: '#1f1a14'
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = isFg ? 2.4 : 1.8;
    c.stroke(legP);

    // Muscular joint crease
    c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.4;
    wob(c, [[jx - 8, jy - 4], [jx + 8, jy + 4]], 0.5, sId + 5);

    // Fleshy foot pad on ground
    c.fillStyle = isFg ? '#363025' : '#201c16';
    c.beginPath();
    c.ellipse(fx + 8, fy + 2, isFg ? 16 : 11, isFg ? 6 : 4, 0.1, 0, TAU);
    c.fill();

    // 5 Anatomically Articulated Forward-Facing Toes with Curved Sickle Claws
    const toes = [
      { dx: 14, dy: 7,  len: 14, w: 4.2, ang: 0.18 },
      { dx: 19, dy: 4,  len: 22, w: 4.8, ang: 0.08 },
      { dx: 24, dy: 1,  len: 30, w: 5.2, ang: -0.02 }, // longest middle digit
      { dx: 21, dy: -3, len: 25, w: 4.6, ang: -0.16 },
      { dx: 15, dy: -6, len: 17, w: 4.0, ang: -0.32 }
    ];

    toes.forEach((t, tIdx) => {
      const scaleF = isFg ? 1.0 : 0.76;
      const tLen = t.len * scaleF;
      const tW = t.w * scaleF;

      const bx = fx + (tIdx - 2) * (isFg ? 4.2 : 3.0) + 4;
      const by = fy + (tIdx - 2) * 1.6 + 2;

      // Knuckle joint
      const kx = bx + Math.cos(t.ang) * (tLen * 0.55);
      const ky = by + Math.sin(t.ang) * (tLen * 0.55);
      // Digit tip
      const tx = kx + Math.cos(t.ang + 0.06) * (tLen * 0.45);
      const ty = ky + Math.sin(t.ang + 0.06) * (tLen * 0.45);

      c.strokeStyle = isFg ? '#363025' : '#201c16';
      c.lineWidth = tW;
      c.beginPath(); c.moveTo(bx, by); c.lineTo(kx, ky); c.lineTo(tx, ty); c.stroke();

      c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
      wob(c, [[bx, by], [kx, ky], [tx, ty]], 0.3, sId + 20 + tIdx);

      // Curved Horn Talon (sharp, predatory)
      const clawLen = 10.5 * scaleF;
      const clawTipX = tx + Math.cos(t.ang + 0.4) * clawLen;
      const clawTipY = ty + Math.sin(t.ang + 0.4) * clawLen + 3.0;

      const clawP = new Path2D();
      clawP.moveTo(tx, ty - tW * 0.4);
      clawP.quadraticCurveTo(tx + 5, ty + 1, clawTipX, clawTipY);
      clawP.quadraticCurveTo(tx + 1, ty + 3.5, tx, ty + tW * 0.4);
      clawP.closePath();

      c.fillStyle = '#0a0a08'; c.fill(clawP);
      c.strokeStyle = '#1c1917'; c.lineWidth = 0.9; c.stroke(clawP);
    });
  }

  // Archival Scientific Plate Caption
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 5 — Varanus komodoensis (Komodo Monitor, adult male)', 0, bH - 30);
  c.font = '11px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('NATURAL HISTORY EXPEDITION · LOH LIANG VALLEY, KOMODO NATIONAL PARK · SUNDA SHELF ENDEMIC', 0, bH - 12);
  c.restore();

  c.restore();
}

// ============================================================================
// 2. CALDERA TENGGER — Franz Junghuhn Vulcanological Field Etching
// ============================================================================
function drawCalderaTrueMaster(c, cx, cy, scale = 1.0, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const bW = 860, bH = 470;
  // Archival Double Border
  c.strokeStyle = alpha('#1c1917', .28); c.lineWidth = 1.0;
  c.strokeRect(-bW, -bH + 90, bW * 2, bH * 2 - 40);
  c.strokeStyle = alpha('#1c1917', .85); c.lineWidth = 2.0;
  c.strokeRect(-bW + 7, -bH + 97, (bW - 7) * 2, (bH - 24) * 2);

  c.save();
  c.beginPath();
  c.rect(-bW + 8, -bH + 98, (bW - 8) * 2, (bH - 25) * 2);
  c.clip();

  // 1. Distant Caldera Rim (Penanjakan Escarpment)
  const escarpment = [
    [-bW, -20], [-680, -60], [-450, -45], [-240, -85],
    [30, -65], [310, -100], [580, -55], [bW, -30],
    [bW, 160], [-bW, 160]
  ];
  const escP = polyPath(escarpment);
  c.fillStyle = alpha('#4a575e', .45); c.fill(escP);
  surface(c, escP, [-bW, -100, bW * 2, 260], {
    finish: 'ink', seed: seed + 1, density: .18, angle: .08, color: '#273138'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, escarpment.slice(0, 8), 1.5, seed + 2);

  // 2. Mount Semeru (Mahameru - 3,676 m) towering in distant haze
  const smX = 440, smBaseY = 160, smPeakY = -280, smHalfW = 320;
  const semeruP = new Path2D();
  semeruP.moveTo(smX - smHalfW, smBaseY);
  semeruP.bezierCurveTo(smX - smHalfW * .6, smBaseY - 150, smX - 90, smPeakY + 50, smX - 22, smPeakY);
  semeruP.lineTo(smX + 22, smPeakY);
  semeruP.bezierCurveTo(smX + 90, smPeakY + 50, smX + smHalfW * .6, smBaseY - 150, smX + smHalfW, smBaseY);
  semeruP.closePath();

  c.fillStyle = alpha('#3d4b56', .68); c.fill(semeruP);
  surface(c, semeruP, [smX - smHalfW, smPeakY, smHalfW * 2, smBaseY - smPeakY], {
    finish: 'ink', seed: seed + 5, density: .26, angle: .65, color: '#1c242b'
  });

  // Semeru erosion ravines (besuk)
  c.save(); c.clip(semeruP);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.1;
  for (let gx = smX - smHalfW * .75; gx <= smX + smHalfW * .75; gx += 18) {
    const apexX = smX + (gx - smX) * 0.08;
    const midX = (apexX + gx) * 0.5 + Math.sin(gx * .02) * 8;
    wob(c, [[apexX, smPeakY + 22], [midX, (smPeakY + smBaseY) * 0.5], [gx, smBaseY]], 1.2, seed + 10 + (gx | 0));
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2; c.stroke(semeruP);

  // Periodic summit ash puff from Semeru (Jonggring Saloko crater)
  for (let k = 0; k < 4; k++) {
    const px = smX + 6 + k * 18, py = smPeakY - 24 - k * 20, pr = 16 + k * 9;
    const ash = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .88); c.fill(ash);
    wob(c, ellPts(px, py, pr, pr * .82, 0, 16), 1.0, seed + 20 + k, true);
  }

  // 3. Mount Batok (2,440 m) — Distinctive Pleated Volcano with 32 Fluted Erosion Ribs
  const btX = -310, btBaseY = 215, btPeakY = -125, btHalfW = 310;
  const batokP = new Path2D();
  batokP.moveTo(btX - btHalfW, btBaseY);
  batokP.bezierCurveTo(btX - btHalfW * .65, btBaseY - 95, btX - 110, btPeakY + 28, btX - 65, btPeakY);
  batokP.quadraticCurveTo(btX, btPeakY - 14, btX + 65, btPeakY);
  batokP.bezierCurveTo(btX + 110, btPeakY + 28, btX + btHalfW * .65, btBaseY - 95, btX + btHalfW, btBaseY);
  batokP.closePath();

  c.fillStyle = alpha('#425740', .82); c.fill(batokP);

  // 32 Deep Fluted Ribs with light and shade sides
  c.save(); c.clip(batokP);
  const nRibs = 32;
  for (let i = 0; i <= nRibs; i++) {
    const prog = i / nRibs;
    const baseX = btX - btHalfW + prog * (btHalfW * 2);
    const topX = btX - 60 + prog * 120;
    const midX = (topX + baseX) / 2 + (prog - 0.5) * 16;

    // Dark shadow ravine
    c.strokeStyle = alpha('#1c1917', .85); c.lineWidth = 2.0;
    wob(c, [[topX, btPeakY], [midX, (btPeakY + btBaseY) * 0.52], [baseX, btBaseY]], 1.1, seed + 40 + i);

    // Cross-hatching down each rib
    c.strokeStyle = alpha('#1c1917', .4); c.lineWidth = 1.0;
    for (let l = 0.2; l < 0.95; l += 0.12) {
      const rx = lerp(topX, baseX, l), ry = lerp(btPeakY, btBaseY, l);
      wob(c, [[rx - 5, ry - 2], [rx + 5, ry + 2]], 0.5, seed + 100 + i * 10 + (l * 10 | 0));
    }

    // Subtle sunlit ridge highlight on eastern flank
    c.strokeStyle = alpha('#b2d8ad', .45); c.lineWidth = 1.4;
    wob(c, [[topX + 2.5, btPeakY], [midX + 2.5, (btPeakY + btBaseY) * 0.52], [baseX + 2.5, btBaseY]], 0.8, seed + 70 + i);
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(batokP);

  // 4. Mount Bromo Active Caldera (2,329 m) — Jagged, Tiered Volcanic Caldera
  const brX = 85, brBaseY = 225;
  const bromoP = new Path2D();
  bromoP.moveTo(brX - 250, brBaseY);
  bromoP.bezierCurveTo(brX - 200, brBaseY - 65, brX - 140, brBaseY - 118, brX - 85, brBaseY - 130);
  // Broken, jagged crater lip
  bromoP.lineTo(brX + 195, brBaseY - 130);
  bromoP.bezierCurveTo(brX + 245, brBaseY - 118, brX + 310, brBaseY - 65, brX + 360, brBaseY);
  bromoP.closePath();

  c.fillStyle = alpha('#645548', .85); c.fill(bromoP);
  surface(c, bromoP, [brX - 250, brBaseY - 130, 610, 130], {
    finish: 'ink', seed: seed + 80, density: .42, angle: -.48, color: '#2b221c'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(bromoP);

  // Fissured crater rim with rich sulfur deposits
  const craterRim = ellPath(brX + 55, brBaseY - 130, 135, 30);
  c.fillStyle = '#c89d38'; c.fill(craterRim);
  wob(c, ellPts(brX + 55, brBaseY - 130, 135, 30, 0, 32), 1.5, seed + 85, true);

  // Abyssal inner vent
  c.fillStyle = '#14120e';
  c.beginPath(); c.ellipse(brX + 55, brBaseY - 128, 105, 22, 0, 0, TAU); c.fill();

  // 5. Volumetric Billowing Steam & Ash Cloud Plume (Organic Multi-lobed Fractal Cumulus)
  // Billowing up and expanding eastward in the trade wind
  const cloudNodes = [
    { x: brX + 50,  y: brBaseY - 150, r: 35 },
    { x: brX + 75,  y: brBaseY - 180, r: 46 },
    { x: brX + 115, y: brBaseY - 225, r: 60 },
    { x: brX + 170, y: brBaseY - 270, r: 76 },
    { x: brX + 245, y: brBaseY - 315, r: 95 },
    { x: brX + 335, y: brBaseY - 355, r: 118 },
    { x: brX + 445, y: brBaseY - 390, r: 140 },
    { x: brX + 575, y: brBaseY - 415, r: 165 }
  ];

  cloudNodes.forEach((cn, k) => {
    const px = cn.x + Math.sin(k * 1.3 + tau) * 10;
    const py = cn.y - (tau * 14) % 28;

    // Organic scalloped perimeter
    const bp = new Path2D();
    const lobes = 12;
    for (let s = 0; s <= lobes; s++) {
      const sa = (s / lobes) * TAU;
      const rad = cn.r + Math.sin(s * 3.1 + k) * (cn.r * 0.22);
      const lx = px + Math.cos(sa) * rad;
      const ly = py + Math.sin(sa) * rad * 0.85;
      if (s === 0) bp.moveTo(lx, ly);
      else bp.lineTo(lx, ly);
    }
    bp.closePath();

    c.fillStyle = alpha(PAL.paper, .95); c.fill(bp);
    surface(c, bp, [px - cn.r, py - cn.r, cn.r * 2, cn.r * 2], {
      finish: 'ink', seed: seed + 110 + k, density: .14, color: alpha('#1c1917', .24)
    });
    c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.3;
    wob(c, ellPts(px, py, cn.r, cn.r * 0.85, 0, 20), 1.2, seed + 130 + k, true);
  });

  // 6. Lautan Pasir (Sea of Sand) Dune Ridges
  c.strokeStyle = alpha('#1c1917', .42); c.lineWidth = 1.3;
  for (let dy = brBaseY + 8; dy < bH + 90; dy += 32) {
    const dunePts = [
      [-bW, dy], [-500, dy + Math.sin(dy * .04) * 14],
      [10, dy - Math.cos(dy * .03) * 12], [520, dy + Math.sin(dy * .05) * 16], [bW, dy - 5]
    ];
    wob(c, dunePts, 1.6, seed + 130 + dy);
  }

  // 7. Tengger Horseman on Highland Mountain Pony (Authentic Equine Silhouette)
  const hx = -175, hy = brBaseY + 112;
  const ponyP = new Path2D();
  ponyP.moveTo(hx - 42, hy - 16);
  ponyP.quadraticCurveTo(hx - 8, hy - 26, hx + 32, hy - 14);
  ponyP.quadraticCurveTo(hx + 46, hy - 42, hx + 58, hy - 58); // arched neck
  ponyP.lineTo(hx + 64, hy - 55);                             // pricked ears & muzzle
  ponyP.quadraticCurveTo(hx + 60, hy - 32, hx + 40, hy - 6);  // chest
  ponyP.quadraticCurveTo(hx + 34, hy + 16, hx - 38, hy + 16); // belly
  ponyP.closePath();
  c.fillStyle = '#261e18'; c.fill(ponyP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2; c.stroke(ponyP);

  // Sturdy Pony Legs with hooves
  c.lineWidth = 2.6; c.strokeStyle = '#1c1917';
  wob(c, [[hx - 32, hy + 16], [hx - 34, hy + 50]], 0.8, seed + 150);
  wob(c, [[hx - 24, hy + 16], [hx - 22, hy + 50]], 0.8, seed + 151);
  wob(c, [[hx + 24, hy + 16], [hx + 22, hy + 50]], 0.8, seed + 152);
  wob(c, [[hx + 32, hy + 16], [hx + 34, hy + 50]], 0.8, seed + 153);
  // Flowing tail
  wob(c, [[hx - 42, hy - 10], [hx - 55, hy + 26]], 1.2, seed + 154);

  // Tenggerese Rider in Woven Poncho and Headcloth (Udeng)
  const riderP = new Path2D();
  riderP.moveTo(hx - 10, hy - 24);
  riderP.lineTo(hx + 20, hy - 24);
  riderP.lineTo(hx + 14, hy - 64);
  riderP.lineTo(hx - 6, hy - 64);
  riderP.closePath();
  c.fillStyle = '#1c1917'; c.fill(riderP);
  c.beginPath(); c.arc(hx + 4, hy - 72, 9.0, 0, TAU); c.fill(); // head with udeng
  c.fillRect(hx + 2, hy - 84, 6, 7);                            // knot

  // Reins
  c.strokeStyle = alpha('#1c1917', .8); c.lineWidth = 1.2;
  wob(c, [[hx + 62, hy - 52], [hx + 12, hy - 46]], 0.6, seed + 155);

  c.restore();

  // Caption
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pl. II — Panoramic Survey of the Tengger Volcanic Complex, East Java', 0, bH - 30);
  c.font = '11px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('MT. BATOK (2,440 M) · ACTIVE BROMO CALDERA (2,329 M) · MAHAMERU (3,676 M)', 0, bH - 12);
  c.restore();

  c.restore();
}

// ============================================================================
// 3. RAJA AMPAT KARST & 7-SAIL BUGIS PHINISI
// ============================================================================
function drawPhinisiTrueMaster(c, cx, cy, scale = 1.35, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const bW = 680, bH = 340;
  // Archival double border
  c.strokeStyle = alpha('#1c1917', .25); c.lineWidth = 1.0;
  c.strokeRect(-bW, -bH, bW * 2, bH * 2);
  c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 2.0;
  c.strokeRect(-bW + 6, -bH + 6, (bW - 6) * 2, (bH - 6) * 2);

  c.save();
  c.beginPath();
  c.rect(-bW + 7, -bH + 7, (bW - 7) * 2, (bH - 7) * 2);
  c.clip();

  // Translucent turquoise lagoon flat
  const reefP = new Path2D();
  reefP.moveTo(-bW, 20);
  reefP.bezierCurveTo(-300, 15, 0, 25, bW, 20);
  reefP.lineTo(bW, bH);
  reefP.lineTo(-bW, bH);
  reefP.closePath();
  c.fillStyle = alpha('#2d7a82', .18); c.fill(reefP);

  // Shallow coral reef fringes around karst towers
  c.fillStyle = alpha('#42a898', .25);
  c.beginPath();
  c.ellipse(-460, 42, 140, 20, 0, 0, TAU);
  c.ellipse(-210, 40, 110, 18, 0, 0, TAU);
  c.ellipse(320, 42, 160, 22, 0, 0, TAU);
  c.ellipse(540, 44, 110, 18, 0, 0, TAU);
  c.fill();

  // Natural Limestone Karst Pinnacles with Authentic Wave-cut Undercut Caves
  // Island 1: Steep limestone stack on left with concave undercut waist
  const isl1 = new Path2D();
  isl1.moveTo(-510, 36);
  isl1.bezierCurveTo(-500, 26, -495, 12, -525, -15);     // Wave undercut notch cutting inward!
  isl1.bezierCurveTo(-540, -50, -520, -100, -485, -160); // craggy vertical limestone face
  isl1.bezierCurveTo(-465, -150, -450, -110, -440, -55);
  isl1.bezierCurveTo(-435, -10, -450, 18, -455, 26);
  isl1.bezierCurveTo(-452, 34, -448, 36, -445, 36);
  isl1.closePath();

  // Island 2: Mushroom pinnacle with deep undercut cave
  const isl2 = new Path2D();
  isl2.moveTo(-250, 34);
  isl2.bezierCurveTo(-238, 22, -232, 10, -265, -14);    // Deep wave notch
  isl2.bezierCurveTo(-278, -60, -252, -135, -220, -145);
  isl2.bezierCurveTo(-188, -110, -198, -50, -208, -10);
  isl2.bezierCurveTo(-212, 14, -204, 26, -206, 34);
  isl2.closePath();

  // Island 3: Double-spired karst ridge
  const isl3 = new Path2D();
  isl3.moveTo(250, 32);
  isl3.bezierCurveTo(262, 20, 268, 8, 245, -22);
  isl3.bezierCurveTo(285, -165, 312, -142, 348, -185);
  isl3.bezierCurveTo(392, -135, 378, -60, 395, -14);
  isl3.bezierCurveTo(400, 10, 386, 25, 392, 32);
  isl3.closePath();

  // Island 4: Slender leaning sea stack
  const isl4 = new Path2D();
  isl4.moveTo(505, 38);
  isl4.bezierCurveTo(516, 22, 518, 10, 500, -25);
  isl4.bezierCurveTo(535, -135, 560, -122, 572, -50);
  isl4.bezierCurveTo(566, -10, 552, 14, 560, 38);
  isl4.closePath();

  const karstList = [
    { p: isl1, x: -475, summitY: -155 },
    { p: isl2, x: -230, summitY: -140 },
    { p: isl3, x: 320,  summitY: -175 },
    { p: isl4, x: 535,  summitY: -125 }
  ];

  karstList.forEach(({ p, x, summitY }, k) => {
    c.fillStyle = '#2d444a'; c.fill(p);
    surface(c, p, [x - 80, -190, 160, 230], {
      finish: 'ink', seed: seed + k, density: .45, angle: .15, color: '#162428'
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(p);

    // Weathered horizontal bedding planes and solution flutes
    c.save(); c.clip(p);
    c.strokeStyle = alpha('#1c1917', .65); c.lineWidth = 1.2;
    for (let ly = summitY + 25; ly < 30; ly += 24) {
      wob(c, [[x - 65, ly], [x + 65, ly + (k % 2 ? 4 : -4)]], 0.8, seed + 40 + k * 10 + ly);
    }
    c.restore();

    // Clinging tropical bonsai vegetation & pandanus palms on summit
    c.fillStyle = '#265434';
    c.beginPath();
    c.arc(x, summitY - 5, 14, 0, TAU);
    c.arc(x - 10, summitY + 2, 11, 0, TAU);
    c.arc(x + 12, summitY + 4, 12, 0, TAU);
    c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
    wob(c, ellPts(x, summitY - 5, 14, 12, 0, 12), 0.6, seed + 60 + k, true);
  });

  // Sea wave ripples
  c.strokeStyle = alpha('#1c1917', .35); c.lineWidth = 1.2;
  for (let wy = 36; wy < bH; wy += 20) {
    const wavePts = [
      [-bW, wy], [-300, wy + Math.sin(wy * .05 + tau) * 7],
      [30, wy - Math.cos(wy * .05 + tau) * 6], [350, wy + Math.sin(wy * .06 + tau) * 8], [bW, wy]
    ];
    wob(c, wavePts, 1.2, seed + 70 + wy);
  }

  // Bugis Phinisi Schooner under Sail
  const boatX = lerp(-50, 50, sm(0, 5, tau % 5));
  const boatY = 75 + Math.sin(tau * 3) * 3;

  c.save();
  c.translate(boatX, boatY);
  c.rotate(Math.sin(tau * 3) * .025);

  // Authentic Hull with Graceful Sheer Line
  const hullPts = [
    [-175, 16], [-155, 60], [-105, 68], [105, 68], [165, 42], [220, 2],
    [180, 2], [145, 20], [-115, 20], [-170, 14]
  ];
  const hp = polyPath(hullPts);
  c.fillStyle = '#62381f'; c.fill(hp);

  c.save(); c.clip(hp);
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.2;
  for (let y = 10; y < 68; y += 7) {
    c.beginPath(); c.moveTo(-190, y); c.lineTo(235, y); c.stroke();
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, hullPts, 1.3, seed + 100, true);

  // Extended Bowsprit (Cucur / Anjung)
  wob(c, [[145, 20], [275, -25]], 1.3, seed + 101);
  wob(c, [[155, 25], [270, -23]], 1.1, seed + 102);

  // Poop Deck Cabin (Anjungan)
  const cabin = [[-125, 20], [-125, -6], [-48, -6], [-48, 20]];
  c.fillStyle = '#7a4624'; c.fill(polyPath(cabin));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, cabin, 1.2, seed + 103);

  // Authentic Twin Quarter Rudders (Guling) mounted on stern brackets
  wob(c, [[-150, 42], [-180, 92]], 1.8, seed + 104);
  wob(c, [[-136, 45], [-165, 96]], 1.8, seed + 105);

  // Twin Masts (Tiang Agung & Tiang Palinggih)
  wob(c, [[-26, 20], [-40, -175]], 1.8, seed + 106);
  wob(c, [[86, 20], [75, -160]], 1.8, seed + 107);

  // Booms and Gaff Poles
  wob(c, [[-38, -82], [58, -68]], 1.2, seed + 108);
  wob(c, [[77, -72], [154, -60]], 1.2, seed + 109);

  // 7 Billowing Sails with Stitched Sailcloth Panels
  const sails = [
    // 3 Flying Jibs along bowsprit
    { p0: [75, -140], p1: [136, 0],   p2: [75, 0],    belly: 14 },
    { p0: [75, -150], p1: [192, -9],  p2: [124, -3],  belly: 20 },
    { p0: [75, -160], p1: [255, -20], p2: [178, -10], belly: 24 },
    // Gaff Mainsails
    { p0: [-38, -75],  p1: [55, -66],   p2: [-32, 6],   belly: 18 },
    { p0: [75, -70],   p1: [150, -58],  p2: [80, 8],    belly: 18 },
    // Topsails
    { p0: [-40, -172], p1: [52, -105],  p2: [-38, -84], belly: 15 },
    { p0: [75, -155],  p1: [142, -98],  p2: [75, -82],  belly: 15 }
  ];

  sails.forEach(({ p0, p1, p2, belly }, k) => {
    const sp = new Path2D();
    sp.moveTo(p0[0], p0[1]);
    sp.quadraticCurveTo((p0[0] + p1[0]) / 2 + belly * 0.45, (p0[1] + p1[1]) / 2 - belly * 0.2, p1[0], p1[1]);
    sp.quadraticCurveTo((p1[0] + p2[0]) / 2 + belly * 0.55, (p1[1] + p2[1]) / 2 + belly * 0.3, p2[0], p2[1]);
    sp.closePath();

    c.fillStyle = '#faf6ee'; c.fill(sp);

    // Stitched vertical sail panels
    c.save(); c.clip(sp);
    c.strokeStyle = alpha('#1c1917', .22); c.lineWidth = 1.0;
    const nSeams = 4;
    for (let s = 1; s <= nSeams; s++) {
      const spProg = s / (nSeams + 1);
      const sx0 = lerp(p0[0], p2[0], spProg), sy0 = lerp(p0[1], p2[1], spProg);
      const sx1 = lerp(p1[0], p2[0], spProg), sy1 = lerp(p1[1], p2[1], spProg);
      c.beginPath(); c.moveTo(sx0, sy0); c.lineTo(sx1, sy1); c.stroke();
    }
    surface(c, sp, [-45, -180, 305, 195], {
      finish: 'ink', seed: seed + 120 + k, density: .14, color: alpha('#1c1917', .25), gap: 7, len: 12
    });
    c.restore();

    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    c.stroke(sp);
  });

  // Standing & Running Rigging
  c.save();
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.0;
  wob(c, [[-40, -175], [-165, 20]], 0.8, seed + 140);
  wob(c, [[-40, -175], [75, -160]], 0.8, seed + 141);
  wob(c, [[75, -160], [270, -23]], 0.8, seed + 142);
  c.restore();

  // Waving Merah Putih Banner
  const fWave = Math.sin(tau * 4) * 5;
  const flagRed = [[-170, 2], [-135, 6 + fWave], [-170, 13]];
  const flagWhite = [[-170, 13], [-135, 17 + fWave], [-170, 22]];
  c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
  c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
  wob(c, flagRed, 0.8, seed + 150, true);
  wob(c, flagWhite, 0.8, seed + 151, true);

  c.restore();

  // Bow Wake and Water Foam
  c.strokeStyle = alpha('#ffffff', .92); c.lineWidth = 2.2;
  wob(c, [[boatX - 150, boatY + 56], [boatX - 280, boatY + 64]], 1.5, seed + 160);
  wob(c, [[boatX - 150, boatY + 60], [boatX - 250, boatY + 76]], 1.5, seed + 161);

  c.restore();

  // Plate Caption
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 7 — Pinisi Nusantara in the Karst Archipelagos of Raja Ampat', 0, bH - 30);
  c.font = '11px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('BUGIS-MAKASSAR MARITIME HERITAGE · UNESCO INTANGIBLE CULTURAL HERITAGE', 0, bH - 12);
  c.restore();

  c.restore();
}

// ============================================================================
// 4. BALINESE SUBAK RICE TERRACES — Authentic Landscape Plate
// ============================================================================
function drawSubakTrueMaster(c, cx, cy, scale = 1.0, tau = 0, seed = 66) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const bW = 860, bH = 470;
  // Plate Double Border
  c.strokeStyle = alpha('#1c1917', .28); c.lineWidth = 1.0;
  c.strokeRect(-bW, -bH + 90, bW * 2, bH * 2 - 40);
  c.strokeStyle = alpha('#1c1917', .85); c.lineWidth = 2.0;
  c.strokeRect(-bW + 7, -bH + 97, (bW - 7) * 2, (bH - 24) * 2);

  c.save();
  c.beginPath();
  c.rect(-bW + 8, -bH + 98, (bW - 8) * 2, (bH - 25) * 2);
  c.clip();

  // Distant Sacred Volcanic Mountain Ridge (Mount Batukaru / Agung)
  const mtRidge = [
    [-bW, -120], [-540, -185], [-270, -160], [0, -220], [290, -175], [570, -205], [bW, -130]
  ];
  c.strokeStyle = alpha('#1c1917', .3); c.lineWidth = 1.6;
  wob(c, mtRidge, 2.0, seed + 1);

  const mtP = polyPath([...mtRidge, [bW, -40], [-bW, -40]]);
  c.fillStyle = alpha('#506655', .18); c.fill(mtP);

  // Sinuous Terraced Valley: Cascading Contour Shelves with Reflective Water
  const bundLayers = [
    [[-bW, -20], [-450, -35], [-150, -5], [150, -25], [450, -10], [bW, -30]],
    [[-bW, 45],  [-480, 30],  [-180, 62], [120, 40],  [420, 60],  [bW, 35]],
    [[-bW, 115], [-460, 100], [-160, 135], [140, 110], [440, 130], [bW, 105]],
    [[-bW, 190], [-480, 175], [-170, 210], [130, 185], [430, 205], [bW, 180]],
    [[-bW, 270], [-470, 255], [-160, 290], [140, 265], [440, 285], [bW, 260]],
    [[-bW, 360], [-480, 345], [-170, 380], [130, 355], [430, 375], [bW, 350]]
  ];

  for (let t = 0; t < bundLayers.length - 1; t++) {
    const topPts = bundLayers[t];
    const btmPts = bundLayers[t + 1];

    const stepP = new Path2D();
    stepP.moveTo(topPts[0][0], topPts[0][1]);
    for (let i = 1; i < topPts.length; i++) stepP.lineTo(topPts[i][0], topPts[i][1]);
    for (let i = btmPts.length - 1; i >= 0; i--) stepP.lineTo(btmPts[i][0], btmPts[i][1]);
    stepP.closePath();

    // Alternating water mirror and rich green terrace wash
    const washCol = t % 2 === 0 ? '#4a6f48' : '#557d52';
    c.fillStyle = alpha(washCol, .34); c.fill(stepP);

    surface(c, stepP, [-bW, topPts[0][1], bW * 2, 100], {
      finish: 'ink', seed: seed + t * 10, color: '#273824',
      density: .18, angle: .12 + t * .08, gap: 9
    });

    // Dark packed earth bund ridge (pematang sawah)
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, btmPts, 1.4, seed + 100 + t);

    // Rice Seedlings (Padi) in neat quincunx tufts
    c.strokeStyle = alpha('#a4cf96', .88); c.lineWidth = 1.3;
    for (let i = 1; i < btmPts.length - 1; i++) {
      const [rx, ry] = btmPts[i];
      for (let ox = -80; ox <= 80; ox += 28) {
        wob(c, [[rx + ox - 2, ry - 6], [rx + ox, ry - 14]], 0.5, seed + 200 + t * 40 + i + ox);
        wob(c, [[rx + ox + 2, ry - 6], [rx + ox + 4, ry - 14]], 0.5, seed + 201 + t * 40 + i + ox);
      }
    }
  }

  // Botanical Coconut Palms (Cocos nucifera) with natural curved trunks & arching, drooping fronds
  function drawBotanicalPalm(px, py, h, lean, sId) {
    // Graceful curved ring-scarred trunk swelling at base
    c.strokeStyle = '#443224'; c.lineWidth = 14;
    const trunk = [[px, py], [px + lean * 0.58, py - h * 0.52], [px + lean, py - h]];
    wob(c, trunk, 1.6, sId);

    // Bark ring texture
    c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.2;
    for (let l = 0.1; l < 0.95; l += 0.05) {
      const rx = lerp(px, px + lean, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 7, ry - 2], [rx + 7, ry + 2]], 0.6, sId + 10 + (l * 100 | 0));
    }

    const crownX = px + lean, crownY = py - h;
    // Coconuts clustering at crown base
    c.fillStyle = '#5c4827';
    for (let cn = 0; cn < 7; cn++) {
      const ca = cn * 0.95;
      c.beginPath(); c.arc(crownX + Math.cos(ca) * 11, crownY + Math.sin(ca) * 9 + 4, 6.0, 0, TAU); c.fill();
    }

    // Realistic arching and drooping pinnate fronds (tapered crescent leaves with feathery leaflets)
    const fronds = [
      { ang: -Math.PI * 0.55, len: 120, drop: 30 },
      { ang: -Math.PI * 0.45, len: 125, drop: 32 },
      { ang: -Math.PI * 0.68, len: 135, drop: 45 },
      { ang: -Math.PI * 0.32, len: 135, drop: 45 },
      { ang: -Math.PI * 0.85, len: 150, drop: 60 },
      { ang: -Math.PI * 0.15, len: 150, drop: 60 },
      { ang: -Math.PI * 0.98, len: 145, drop: 78 },
      { ang: -Math.PI * 0.02, len: 145, drop: 78 },
      { ang: -Math.PI * 1.10, len: 130, drop: 92 },
      { ang: Math.PI * 0.10,  len: 130, drop: 92 }
    ];

    fronds.forEach((fr, fIdx) => {
      const midX = crownX + Math.cos(fr.ang) * (fr.len * 0.55);
      const midY = crownY + Math.sin(fr.ang) * (fr.len * 0.55) - 8;
      const tipX = crownX + Math.cos(fr.ang) * fr.len;
      const tipY = crownY + Math.sin(fr.ang) * fr.len + fr.drop;

      // Frond blade
      const fp = new Path2D();
      fp.moveTo(crownX, crownY);
      fp.quadraticCurveTo(midX - 5, midY - 6, tipX, tipY);
      fp.quadraticCurveTo(midX + 5, midY + 12, crownX, crownY);
      fp.closePath();

      c.fillStyle = '#265430'; c.fill(fp);
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.4; c.stroke(fp);

      // Central rachis
      c.strokeStyle = '#3d8248'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(crownX, crownY); c.quadraticCurveTo(midX, midY, tipX, tipY); c.stroke();

      // Feathery leaflet fringe
      c.strokeStyle = '#1e4624'; c.lineWidth = 1.0;
      for (let l = 0.2; l < 0.95; l += 0.08) {
        const lx = lerp(crownX, tipX, l);
        const ly = lerp(crownY, tipY, l);
        wob(c, [[lx, ly], [lx + (Math.cos(fr.ang) > 0 ? 6 : -6), ly + 15]], 0.5, sId + 60 + fIdx * 10 + (l * 10 | 0));
      }
    });
  }

  drawBotanicalPalm(-540, 100, 320, 45, seed + 300);
  drawBotanicalPalm(430, 30, 340, -38, seed + 350);
  drawBotanicalPalm(700, 145, 280, -30, seed + 400);

  // Traditional Balinese Subak Water Temple Shrine (Pelinggih Bedugul)
  const sx = -160, sy = 145;
  // Stone plinth
  c.fillStyle = '#383c40';
  c.fillRect(sx - 28, sy - 24, 56, 40);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.strokeRect(sx - 28, sy - 24, 56, 40);

  // Yellow ceremonial sash (wasra)
  c.fillStyle = '#d9aa52';
  c.fillRect(sx - 28, sy - 12, 56, 16);

  // 3-tiered thatched black ijuk palm-fiber roofs
  for (let rT = 0; rT < 3; rT++) {
    const rw = 68 - rT * 15, rh = 32;
    const ry = sy - 24 - rT * 29;
    const roof = [[sx - rw / 2, ry], [sx, ry - rh], [sx + rw / 2, ry]];
    c.fillStyle = '#1c1917';
    c.fill(polyPath(roof));
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, roof, 1.2, seed + 500 + rT, true);
  }
  // Finial spire
  wob(c, [[sx, sy - 110], [sx, sy - 135]], 1.4, seed + 510);

  // Bamboo water distribution sluice (Subak Temuku)
  wob(c, [[sx + 38, sy + 12], [sx + 70, sy + 28]], 1.6, seed + 520);
  c.strokeStyle = alpha('#ffffff', .85); c.lineWidth = 1.4;
  wob(c, [[sx + 70, sy + 28], [sx + 72, sy + 50]], 0.8, seed + 521);

  c.restore();

  // Plate Caption
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pl. III — The Subak Agrarian Ecosystem & Terraced Hydraulics of Bali', 0, bH - 30);
  c.font = '11px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('TRI HITA KARANA PHILOSOPHY · UNESCO WORLD HERITAGE CULTURAL LANDSCAPE', 0, bH - 12);
  c.restore();

  c.restore();
}

// ============================================================================
// TIMELINE
// ============================================================================
const TIMELINE = [
  { name: 'tKomodo',  dur: 1.0, fn: (c) => { paper(c); drawKomodoTrueMaster(c, CX, CY, 1.3, { walk: 0.4, tongue: true }, 101); } },
  { name: 'tCaldera', dur: 1.0, fn: (c) => { paper(c); drawCalderaTrueMaster(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tPhinisi', dur: 1.0, fn: (c) => { paper(c); drawPhinisiTrueMaster(c, CX, CY, 1.35, 0, 33); } },
  { name: 'tSubak',   dur: 1.0, fn: (c) => { paper(c); drawSubakTrueMaster(c, CX, CY, 1.0, 0, 66); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_master_realism.html', html);
console.log('Successfully written test_master_realism.html');

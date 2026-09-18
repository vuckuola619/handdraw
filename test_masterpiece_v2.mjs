// test_masterpiece_v2.mjs
// Museum-grade, anatomically authentic hand-drawn subjects in Anthropic editorial style.
import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Authentic Field Etchings Test</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

// Disable default paper bands so we have pure warm ivory parchment
PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';

const pal = makePalette({
  paper: '#faf6ee',
  paperBand: null,
  ink: '#1c1917',
  fills: ['#cc785c', '#4a614e', '#c6943f', '#364a56', '#8c4a34', '#eadecb', '#253526', '#802a24'],
  night: '#13110f',
  accents: ['#cc785c', '#4a614e', '#c6943f', '#d97757'],
  inks: ['#cc785c', '#4a614e', '#364a56', '#c6943f'],
  finish: 'ink'
}, 'paperInk');
usePalette(pal);

// ============================================================
// 1. ANATOMICAL KOMODO MONITOR LIZARD (Varanus komodoensis)
// ============================================================
// True physical anatomy: low splayed gait, broad depressed skull,
// heavy muscular neck with loose gular dewlap, wrinkled flanks,
// thick muscular limbs with 5 curved clawed digits (digit 4 longest),
// thick sinuous tail with double dorsal crest, and osteoderm stippling.
function drawKomodoAuthentic(c, cx, cy, scale = 1.35, pose = {}, seed = 77) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);
  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 16;
  const phB = Math.sin(walk * TAU + Math.PI) * 16;

  // 1. Dry savanna ground with stones & dry grass clumps
  c.save();
  c.strokeStyle = alpha('#1c1917', .35);
  c.lineWidth = 1.0;
  for (let gx = -450; gx < 450; gx += 70) {
    const gy = 115 + Math.sin(gx * .03) * 6;
    for (let f = -2; f <= 2; f++) {
      wob(c, [[gx + f * 4, gy], [gx + f * 5 + f * 4, gy - 16 - Math.abs(f) * 4]], 0.8, seed + gx + f);
    }
  }
  // Ground shadow underneath heavy body
  c.fillStyle = alpha('#1c1917', .15);
  c.beginPath();
  c.ellipse(20, 118, 340, 18, 0, 0, TAU);
  c.fill();
  c.restore();

  // 2. Muscular Heavy Tail (Double S-curve tapering to tip)
  const tail = new Path2D();
  tail.moveTo(-120, 24);
  tail.bezierCurveTo(-200, 22 + phF * .5, -280, 10 + phB * .7, -360, 25 + phF);
  tail.bezierCurveTo(-410, 36 + phF, -460, 48 + phB, -510, 56 + phB); // tail tip
  tail.bezierCurveTo(-450, 72 + phB, -390, 62 + phF, -330, 50 + phB);
  tail.bezierCurveTo(-260, 54, -190, 48, -120, 42);
  tail.closePath();

  c.fillStyle = '#3a4435'; c.fill(tail);
  // Tail scale texture
  surface(c, tail, [-510, 10, 400, 70], { finish: 'ink', seed: seed + 1, density: .35, color: '#222b1f' });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(tail);

  // Dorsal caudal crest (double row of raised scales along tail spine)
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.4;
  wob(c, [
    [-120, 24], [-200, 22 + phF * .5], [-280, 10 + phB * .7], [-360, 25 + phF], [-500, 55 + phB]
  ], 1.2, seed + 2);

  // 3. Robust Splayed Limbs (Hind Left & Fore Left in background)
  function drawReptileLimb(hx, hy, kx, ky, fx, fy, dir, isForeground, sId) {
    // Upper limb (femur/humerus held laterally)
    const upperW = isForeground ? 24 : 18;
    const lowerW = isForeground ? 18 : 14;

    c.strokeStyle = isForeground ? '#323c2e' : '#262f23';
    c.lineWidth = upperW;
    wob(c, [[hx, hy], [kx, ky]], 1.2, sId);
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, [[hx - 4, hy - 6], [kx - 4, ky - 6]], 0.8, sId + 1);
    wob(c, [[hx + 4, hy + 6], [kx + 4, ky + 6]], 0.8, sId + 2);

    // Lower limb (crus/forearm descending to ground)
    c.strokeStyle = isForeground ? '#323c2e' : '#262f23';
    c.lineWidth = lowerW;
    wob(c, [[kx, ky], [fx, fy]], 1.2, sId + 3);
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, [[kx - 3, ky], [fx - 3, fy]], 0.8, sId + 4);
    wob(c, [[kx + 3, ky], [fx + 3, fy]], 0.8, sId + 5);

    // Wide plantigrade foot pad
    c.fillStyle = '#1c1917';
    c.beginPath(); c.ellipse(fx, fy + 2, isForeground ? 14 : 10, isForeground ? 8 : 6, 0, 0, TAU); c.fill();

    // 5 Articulated curved clawed digits (Digit 4 is conspicuously longest!)
    const digitLengths = [12, 18, 26, 32, 20]; // 1 to 5
    for (let d = 0; d < 5; d++) {
      const dLen = (digitLengths[d] * (isForeground ? 1.0 : 0.75));
      const angle = (d - 2) * 0.28 + (dir > 0 ? 0.35 : -0.35);
      const baseX = fx + (d - 2) * (isForeground ? 4.5 : 3.5);
      const baseY = fy + 4;
      const knuckleX = baseX + Math.sin(angle) * dLen * 0.55 + dir * 6;
      const knuckleY = baseY + Math.cos(angle) * dLen * 0.4 + 4;
      const tipX = knuckleX + Math.sin(angle) * dLen * 0.45 + dir * 6;
      const tipY = knuckleY + Math.cos(angle) * dLen * 0.6 + 6;

      // Digit bones
      c.strokeStyle = '#1c1917'; c.lineWidth = isForeground ? 2.4 : 1.6;
      wob(c, [[baseX, baseY], [knuckleX, knuckleY], [tipX, tipY]], 0.6, sId + 10 + d);

      // Sharp raptorial black claw curving down
      c.fillStyle = '#0a0a0a';
      const clawP = new Path2D();
      clawP.moveTo(knuckleX, knuckleY);
      clawP.quadraticCurveTo(tipX + dir * 4, tipY + 2, tipX + dir * 8, tipY + 7);
      clawP.quadraticCurveTo(tipX + dir * 2, tipY + 8, knuckleX - dir * 2, knuckleY + 3);
      clawP.closePath();
      c.fill(clawP);
    }
  }

  // Background Limbs (Drawn first so body overlaps them)
  // Hind Left
  drawReptileLimb(-110, 32, -155, 62 + phF, -185, 108, -1, false, seed + 10);
  // Fore Left
  drawReptileLimb(75, 30, 45, 60 + phB, 32, 108, 1, false, seed + 20);

  // 4. Massive Torso (Arched muscular back, heavy belly, wrinkled flanks)
  const torso = new Path2D();
  torso.moveTo(115, 12);
  torso.bezierCurveTo(70, -12, -20, -16, -95, 2);      // arching muscular spine
  torso.bezierCurveTo(-140, 10, -155, 32, -145, 52);    // lumbar to pelvic flank
  torso.bezierCurveTo(-110, 68, -40, 74, 30, 65);       // sagging belly fold
  torso.bezierCurveTo(85, 58, 125, 45, 135, 28);       // chest brisket
  torso.bezierCurveTo(135, 20, 128, 14, 115, 12);
  torso.closePath();

  c.fillStyle = '#3a4435'; c.fill(torso);

  // Osteoderm dermal armor stippling across torso
  surface(c, torso, [-155, -16, 290, 90], { finish: 'ink', seed: seed + 30, density: .52, color: '#1f261c' });

  // Flank skin folds (Loose lateral skin wrinkles where the body flexes)
  c.save();
  c.clip(torso);
  c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.4;
  for (let fx = -90; fx <= 70; fx += 24) {
    const bend = Math.sin((fx + 90) / 160 * Math.PI) * 12;
    wob(c, [[fx, 0], [fx + 8 + bend, 35], [fx + bend * .5, 65]], 1.2, seed + 40 + fx);
  }
  c.restore();

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(torso);

  // 5. Foreground Limbs (Overlapping torso)
  // Hind Right (weight-bearing forward stride)
  drawReptileLimb(-85, 40, -50, 68 + phB, -35, 112, 1, true, seed + 50);
  // Fore Right (extended forward)
  drawReptileLimb(115, 36, 165, 66 + phF, 195, 112, -1, true, seed + 60);

  // 6. Heavily Armored Head & Neck with Loose Gular Dewlap Folds
  const headP = new Path2D();
  headP.moveTo(115, 12);
  headP.bezierCurveTo(155, 0, 195, -8, 235, -4);        // muscular neck to temporal crest
  headP.bezierCurveTo(265, -2, 285, 6, 305, 18);        // brow to rounded snout tip
  headP.bezierCurveTo(308, 26, 298, 32, 282, 34);       // tip to corner of mouth
  headP.bezierCurveTo(240, 42, 190, 48, 145, 52);       // lower jaw margin
  headP.bezierCurveTo(120, 56, 105, 48, 100, 36);       // throat to brisket
  headP.closePath();

  c.fillStyle = '#3f4a3a'; c.fill(headP);
  surface(c, headP, [100, -8, 210, 65], { finish: 'ink', seed: seed + 70, density: .45, color: '#20281e' });

  // Loose hanging gular dewlap folds underneath throat
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.6;
  for (let gx = 135; gx < 230; gx += 18) {
    wob(c, [[gx, 15], [gx + 8, 48]], 1.0, seed + 75 + gx);
  }

  // Heavy jawline cleft & temporal skull ridge
  wob(c, [[200, 2], [245, 4], [285, 18], [298, 24]], 0.8, seed + 80);
  wob(c, [[225, 24], [260, 26], [290, 28]], 0.8, seed + 81); // mouth cleft

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(headP);

  // External nostril pit near snout tip
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(290, 14, 3.5, 2.0, -0.3, 0, TAU); c.fill();

  // Watchful amber eye with vertical pupil under heavy supraorbital scale
  const eyeX = 242, eyeY = 6;
  c.fillStyle = '#e5b342';
  c.beginPath(); c.arc(eyeX, eyeY, 5.0, 0, TAU); c.fill();
  c.fillStyle = '#1c1917';
  c.fillRect(eyeX - 1.0, eyeY - 4.5, 2.0, 9.0); // slit pupil
  // Supraorbital brow ridge
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[eyeX - 8, eyeY - 4], [eyeX, eyeY - 7], [eyeX + 8, eyeY - 4]], 0.6, seed + 85);

  // Deeply forked yellow Jacobson's organ tongue flicking outward
  if (pose.tongue !== false) {
    const tBaseX = 300, tBaseY = 25;
    const tMidX = 360, tMidY = 24 + Math.sin(walk * 16) * 6;
    c.strokeStyle = '#e29b38'; c.lineWidth = 3.2;
    wob(c, [[tBaseX, tBaseY], [tMidX, tMidY]], 0.8, seed + 90);
    // Forked tines curling gracefully
    c.lineWidth = 2.2;
    wob(c, [[tMidX, tMidY], [tMidX + 30, tMidY - 12], [tMidX + 45, tMidY - 8]], 0.8, seed + 91);
    wob(c, [[tMidX, tMidY], [tMidX + 30, tMidY + 12], [tMidX + 45, tMidY + 8]], 0.8, seed + 92);
  }

  // Field sketch taxonomy caption
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 5 — Varanus komodoensis (Adult male)', 0, 160);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('KOMODO ISLAND · SUNDA SHELF OSTEODERM SYSTEM', 0, 182);
  c.restore();

  c.restore();
}

// ============================================================
// 2. GEOLOGICAL ETCHING: CALDERA TENGGER (Bromo, Batok & Semeru)
// ============================================================
// Organic volcanic contours: Batok with 32 sharp vertical erosion flutes,
// Semeru with concave stratovolcano flanks & scree gullies,
// Bromo with active crater abyss & billowing volumetric cloud lobes drifting rightwards,
// Lautan Pasir with dune ripples, and Tengger horseman on horseback.
function drawCalderaAuthentic(c, cx, cy, scale = 1, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Mount Semeru (Mahameru - 3,676 m) in distant background right
  // Elegant concave stratovolcano flanks
  const smX = 420, smBaseY = 160, smPeakY = -240, smHalfW = 280;
  const semeruP = new Path2D();
  semeruP.moveTo(smX - smHalfW, smBaseY);
  semeruP.bezierCurveTo(smX - smHalfW * .6, smBaseY - 120, smX - 80, smPeakY + 40, smX - 25, smPeakY);
  semeruP.lineTo(smX + 25, smPeakY);
  semeruP.bezierCurveTo(smX + 80, smPeakY + 40, smX + smHalfW * .6, smBaseY - 120, smX + smHalfW, smBaseY);
  semeruP.closePath();

  c.fillStyle = '#3a4854'; c.fill(semeruP);
  surface(c, semeruP, [smX - smHalfW, smPeakY, smHalfW * 2, smBaseY - smPeakY], {
    finish: 'ink', seed: seed + 1, density: .32, angle: .72
  });

  // Semeru erosion ravines (radial lahar gullies carving the cone)
  c.save(); c.clip(semeruP);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.2;
  for (let gx = smX - smHalfW * .7; gx <= smX + smHalfW * .7; gx += 22) {
    const topX = smX + (gx - smX) * 0.12;
    wob(c, [[topX, smPeakY + 15], [(topX + gx) / 2 + (r() - .5) * 8, (smPeakY + smBaseY) / 2], [gx, smBaseY]], 1.2, seed + 5 + (gx | 0));
  }
  c.restore();

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.stroke(semeruP);

  // Semeru small active summit ash puff (Jonggring Saloko)
  for (let k = 0; k < 3; k++) {
    const px = smX + 10 + k * 16, py = smPeakY - 18 - k * 16, pr = 14 + k * 8;
    c.fillStyle = alpha(PAL.paper, .85); c.fill(circPath(px, py, pr));
    wob(c, ellPts(px, py, pr, pr * .8, 0, 16), 1.0, seed + 10 + k, true);
  }

  // 2. Mount Batok (Extinct Cinder Cone with 32 Deep Radiating Erosion Flutes)
  const btX = -320, btBaseY = 180, btPeakY = -120, btHalfW = 280;
  const batokP = new Path2D();
  batokP.moveTo(btX - btHalfW, btBaseY);
  batokP.bezierCurveTo(btX - btHalfW * .7, btBaseY - 80, btX - 110, btPeakY + 25, btX - 65, btPeakY);
  batokP.quadraticCurveTo(btX, btPeakY - 8, btX + 65, btPeakY);
  batokP.bezierCurveTo(btX + 110, btPeakY + 25, btX + btHalfW * .7, btBaseY - 80, btX + btHalfW, btBaseY);
  batokP.closePath();

  c.fillStyle = '#425640'; c.fill(batokP); // rich volcanic moss green

  // 32 Deep Vertical Fluted Ribs radiating from crest to base (Chiaroscuro: shadow & highlight)
  c.save(); c.clip(batokP);
  const nRibs = 32;
  for (let i = 0; i <= nRibs; i++) {
    const prog = i / nRibs; // 0 to 1
    const baseX = btX - btHalfW + prog * (btHalfW * 2);
    const topX = btX - 60 + prog * 120;
    const midX = (topX + baseX) / 2 + (prog - 0.5) * 18;

    // Shadow side of rib
    c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.8;
    wob(c, [[topX, btPeakY], [midX, (btPeakY + btBaseY) / 2], [baseX, btBaseY]], 1.2, seed + 20 + i);

    // Highlight side of rib
    c.strokeStyle = alpha('#a8cba4', .38); c.lineWidth = 1.1;
    wob(c, [[topX + 2.5, btPeakY], [midX + 2.5, (btPeakY + btBaseY) / 2], [baseX + 2.5, btBaseY]], 0.8, seed + 60 + i);
  }
  c.restore();

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(batokP);

  // 3. Mount Bromo Caldera & Active Crater Abyss
  const brX = 60, brBaseY = 190;
  const bromoP = new Path2D();
  bromoP.moveTo(brX - 220, brBaseY);
  bromoP.bezierCurveTo(brX - 170, brBaseY - 60, brX - 110, brBaseY - 110, brX - 60, brBaseY - 120);
  bromoP.lineTo(brX + 160, brBaseY - 120);
  bromoP.bezierCurveTo(brX + 210, brBaseY - 110, brX + 270, brBaseY - 60, brX + 320, brBaseY);
  bromoP.closePath();

  c.fillStyle = '#6e5e4e'; c.fill(bromoP);
  surface(c, bromoP, [brX - 220, brBaseY - 120, 540, 120], {
    finish: 'ink', seed: seed + 80, density: .42, angle: -.55
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(bromoP);

  // Jagged active crater rim with golden sulfur crust
  const craterRim = ellPath(brX + 50, brBaseY - 120, 110, 26);
  c.fillStyle = '#c6943f'; c.fill(craterRim);
  wob(c, ellPts(brX + 50, brBaseY - 120, 110, 26, 0, 32), 1.5, seed + 85, true);

  // Deep dark crater abyss
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(brX + 50, brBaseY - 118, 85, 18, 0, 0, TAU); c.fill();

  // 4. Volumetric Billowing Steam Plumes (Rising toward upper right away from title!)
  for (let k = 0; k < 10; k++) {
    const py = brBaseY - 145 - k * 36 - (tau * 22) % 36;
    const px = brX + 60 + k * 28 + Math.sin(k * 1.1 + tau) * 22;
    const pr = 34 + k * 14;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .92); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .84, 0, 22), 1.6, seed + 90 + k, true);
    // Subtle internal shadow hatch
    surface(c, puff, [px - pr, py - pr, pr * 2, pr * 2], {
      finish: 'ink', seed: seed + 110 + k, density: .16, color: alpha('#1c1917', .28)
    });
  }

  // 5. Lautan Pasir (Sea of Sand / Segara Wedi)
  c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.3;
  for (let dy = brBaseY + 15; dy < 340; dy += 35) {
    const dune = [
      [-960, dy],
      [-480, dy + Math.sin(dy * .04) * 14],
      [40, dy - Math.cos(dy * .03) * 12],
      [560, dy + Math.sin(dy * .05) * 16],
      [960, dy - 8]
    ];
    wob(c, dune, 1.6, seed + 130 + dy);
  }

  // 6. Authentic Tenggerese Horseman on Mountain Pony
  const hx = -160, hy = brBaseY + 80;
  // Pony anatomy (rounded barrel, muscular croup, slender legs, alert ears)
  const ponyP = new Path2D();
  ponyP.moveTo(hx - 32, hy - 12);
  ponyP.quadraticCurveTo(hx - 5, hy - 20, hx + 24, hy - 10);
  ponyP.quadraticCurveTo(hx + 36, hy - 32, hx + 44, hy - 44); // arched neck
  ponyP.lineTo(hx + 50, hy - 42);                             // ears
  ponyP.quadraticCurveTo(hx + 46, hy - 24, hx + 30, hy - 4);  // muzzle & throat
  ponyP.quadraticCurveTo(hx + 24, hy + 10, hx - 28, hy + 10); // chest & belly
  ponyP.closePath();

  c.fillStyle = '#1c1917'; c.fill(ponyP);

  // Slender articulated horse legs with hooves
  c.lineWidth = 2.4; c.strokeStyle = '#1c1917';
  wob(c, [[hx - 24, hy + 10], [hx - 26, hy + 38]], 0.8, seed + 150);
  wob(c, [[hx - 18, hy + 10], [hx - 16, hy + 38]], 0.8, seed + 151);
  wob(c, [[hx + 16, hy + 10], [hx + 14, hy + 38]], 0.8, seed + 152);
  wob(c, [[hx + 22, hy + 10], [hx + 24, hy + 38]], 0.8, seed + 153);
  // Flowing tail
  wob(c, [[hx - 32, hy - 8], [hx - 44, hy + 16]], 1.2, seed + 154);

  // Tenggerese Rider with sarong poncho & headcloth (udeng)
  const riderP = new Path2D();
  riderP.moveTo(hx - 6, hy - 18);
  riderP.lineTo(hx + 14, hy - 18);
  riderP.lineTo(hx + 8, hy - 48);
  riderP.lineTo(hx - 2, hy - 48);
  riderP.closePath();
  c.fill(riderP);
  c.beginPath(); c.arc(hx + 3, hy - 54, 7.5, 0, TAU); c.fill();

  c.restore();
}

// ============================================================
// 3. TOPOGRAPHIC LANDSCAPE: BALINESE SUBAK CASCADING TERRACES
// ============================================================
// Curved amphitheater terraces following river gorge contours,
// pematang sawah bund lips with water reflections and rice seedlings,
// botanical coconut palms with ringed trunks and drooping fronds with leaflets,
// Balinese Pelinggih Meru water shrine with 3-tiered ijuk thatched roofs.
function drawSubakAuthentic(c, cx, cy, scale = 1, tau = 0, seed = 66) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Cascading Sinuous Topographic Terraces curving across the ravine
  const tiers = [
    { y: -180, col: '#3d543b', hCol: '#263825' },
    { y: -95,  col: '#4c6849', hCol: '#30442e' },
    { y: -10,  col: '#3f583d', hCol: '#273b26' },
    { y: 75,   col: '#52724f', hCol: '#344b32' },
    { y: 160,  col: '#466244', hCol: '#2c402b' },
    { y: 245,  col: '#5a7c56', hCol: '#384f36' },
    { y: 330,  col: '#4a6648', hCol: '#2f422d' }
  ];

  tiers.forEach((tier, t) => {
    const y0 = tier.y;
    // Organic amphitheater curve dipping toward a central ravine
    const pts = [
      [-960, y0 + 35],
      [-540, y0 + 10 + Math.sin(t * 1.5) * 32],
      [-120, y0 + 55 - Math.cos(t * 1.2) * 26],
      [340, y0 + 18 + Math.sin(t * 1.7) * 28],
      [720, y0 + 48 - Math.cos(t * 1.4) * 22],
      [960, y0 + 32],
      [960, 540], [-960, 540]
    ];
    const sp = polyPath(pts);
    c.fillStyle = tier.col; c.fill(sp);

    // Terraced rice paddy texture (directional hatch & sky glint)
    surface(c, sp, [-960, y0, 1920, 540 - y0], {
      finish: 'ink', seed: seed + t * 10, color: tier.hCol,
      density: .32, angle: .22 + t * .1, gap: 8
    });

    // Pematang sawah (Terrace mud bund lip)
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, pts.slice(0, 6), 1.8, seed + 100 + t);

    // Rhythmic clumps of young emerald rice seedlings (padi muda)
    c.strokeStyle = alpha('#a8c99e', .7); c.lineWidth = 1.2;
    for (let rx = -900; rx < 900; rx += 45) {
      const ry = y0 + 26 + Math.sin(rx * .02 + t) * 16;
      wob(c, [[rx, ry], [rx + 3, ry + 12]], 0.8, seed + 200 + t * 40 + (rx | 0));
      wob(c, [[rx + 5, ry + 2], [rx + 9, ry + 14]], 0.8, seed + 201 + t * 40 + (rx | 0));
    }
  });

  // 2. Botanical Coconut Palms (Cocos nucifera)
  function drawBotanicalPalm(px, py, h, sId) {
    // Slender, gracefully curving ringed trunk
    c.strokeStyle = '#483324'; c.lineWidth = 11;
    const trunk = [[px, py], [px + 36, py - h * .52], [px + 22, py - h]];
    wob(c, trunk, 1.8, sId);

    // Trunk ring fissures
    c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.3;
    for (let l = 0.12; l < 0.95; l += 0.07) {
      const rx = lerp(px, px + 22, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 6, ry - 2], [rx + 6, ry + 2]], 0.8, sId + 10 + (l * 100 | 0));
    }

    // Cluster of coconuts under the frond base
    c.fillStyle = '#6e542d';
    for (let cn = 0; cn < 6; cn++) {
      const ca = cn * 1.1;
      c.beginPath(); c.arc(px + 22 + Math.cos(ca) * 9, py - h + Math.sin(ca) * 7 + 4, 5.5, 0, TAU); c.fill();
    }

    // 12 Drooping pinnate fronds arching with gravity
    for (let f = 0; f < 12; f++) {
      const a = (f / 12) * TAU;
      const frondLen = 120 + Math.sin(f * 2) * 22;
      const tipX = px + 22 + Math.cos(a) * frondLen;
      const tipY = py - h + Math.sin(a) * 70 + 35; // downward drape
      const midX = px + 22 + Math.cos(a) * frondLen * .6;
      const midY = py - h + Math.sin(a) * 42 - 16; // crown arch peak

      // Frond main spine
      c.strokeStyle = '#204824'; c.lineWidth = 2.4;
      wob(c, [[px + 22, py - h], [midX, midY], [tipX, tipY]], 1.5, sId + 30 + f);

      // Double row of slender drooping leaflets
      c.strokeStyle = '#2e6434'; c.lineWidth = 1.0;
      for (let l = 0.22; l < 0.96; l += 0.1) {
        const lx = lerp(px + 22, tipX, l);
        const ly = lerp(py - h, tipY, l);
        wob(c, [[lx, ly], [lx + Math.cos(a + 1.2) * 18, ly + 16]], 0.8, sId + 50 + f * 10 + (l * 10 | 0));
      }
    }
  }

  drawBotanicalPalm(-520, 90, 310, seed + 300);
  drawBotanicalPalm(410, 10, 330, seed + 350);
  drawBotanicalPalm(690, 130, 270, seed + 400);

  // 3. Balinese Water Temple Shrine (Pelinggih Bedugul) on a terrace knoll
  const sx = -160, sy = 120;
  // Carved volcanic tuff pedestal
  c.fillStyle = '#383c40';
  c.fillRect(sx - 26, sy - 22, 52, 38);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.strokeRect(sx - 26, sy - 22, 52, 38);

  // Sacred Yellow Ceremonial Cloth (Wastra)
  c.fillStyle = '#d9aa52';
  c.fillRect(sx - 26, sy - 10, 52, 14);

  // 3-Tiered Black Ijuk (Sugar Palm Fiber) Thatched Roofs
  for (let rT = 0; rT < 3; rT++) {
    const rw = 62 - rT * 13, rh = 30;
    const ry = sy - 22 - rT * 28;
    const roof = [
      [sx - rw / 2, ry], [sx, ry - rh], [sx + rw / 2, ry]
    ];
    c.fillStyle = '#1c1917'; // jet black ijuk
    c.fill(polyPath(roof));
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, roof, 1.2, seed + 500 + rT, true);
  }
  // Finial crowning spire
  wob(c, [[sx, sy - 106], [sx, sy - 128]], 1.4, seed + 510);

  c.restore();
}

// ============================================================
// 4. NAVAL SCHOONER & RAJA AMPAT KARST ISLANDS
// ============================================================
// Dramatic mushroom-undercut limestone pillars with sheer cliffs and summit foliage,
// Bugis-Makassar Phinisi schooner with authentic Palari hull, 7 billowing sails with seams,
// dual steering rudders (guling), and white boat wake.
function drawPhinisiAuthentic(c, cx, cy, scale = 1.35, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Raja Ampat Karst Limestone Islands (Dramatic Wave-Cut Notches!)
  const karsts = [
    [-520, 40, 180, 240, seed + 1],
    [-240, 15, 140, 190, seed + 2],
    [320, 25, 200, 260, seed + 3],
    [620, 55, 160, 210, seed + 4]
  ];

  karsts.forEach(([kx, ky, kw, kh, kSeed]) => {
    // True mushroom-shaped karst profile: wave-cut undercut notch at sea level,
    // sheer craggy limestone cliffs, jagged pinnacle
    const kp = polyPath([
      [kx - kw * .26, ky],            // undercut base at waterline
      [kx - kw * .16, ky - 30],       // roof of sea-level wave notch
      [kx - kw * .44, ky - kh * .62], // sheer flaring limestone cliff
      [kx - kw * .22, ky - kh * .94], // rocky shoulder
      [kx, ky - kh],                  // jagged limestone summit pinnacle
      [kx + kw * .22, ky - kh * .94],
      [kx + kw * .44, ky - kh * .62],
      [kx + kw * .16, ky - 30],
      [kx + kw * .26, ky]
    ]);
    c.fillStyle = '#26444f'; // marine limestone
    c.fill(kp);
    dotScreen(c, kp, [kx - kw / 2, ky - kh, kw, kh], { cell: 6, color: '#13262e', density: .55, seed: kSeed });

    // Wild equatorial summit flora (pandanus, cycads, hanging vines)
    c.fillStyle = '#245634';
    for (let vx = kx - kw * .26; vx <= kx + kw * .26; vx += 15) {
      c.beginPath(); c.arc(vx, ky - kh + Math.abs(vx - kx) * .55, 10, 0, TAU); c.fill();
    }

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, [
      [kx - kw * .26, ky], [kx - kw * .16, ky - 30], [kx - kw * .44, ky - kh * .62],
      [kx, ky - kh], [kx + kw * .44, ky - kh * .62], [kx + kw * .16, ky - 30], [kx + kw * .26, ky]
    ], 2.0, kSeed + 10);
  });

  // 2. Rolling Sea Surface Waves
  c.strokeStyle = alpha('#20667a', .45); c.lineWidth = 1.4;
  for (let wy = 35; wy < 280; wy += 26) {
    const wavePts = [
      [-720, wy],
      [-360, wy + Math.sin(wy * .05 + tau) * 10],
      [50, wy - Math.cos(wy * .05 + tau) * 8],
      [420, wy + Math.sin(wy * .06 + tau) * 11],
      [720, wy]
    ];
    wob(c, wavePts, 1.4, seed + 50 + wy);
  }

  // 3. Moving Bugis Phinisi Schooner
  const boatX = lerp(-60, 60, sm(0, 5, tau % 5));
  const boatY = 90 + Math.sin(tau * 3) * 5;
  c.save();
  c.translate(boatX, boatY);
  c.rotate(Math.sin(tau * 3) * .035);

  // Traditional Bugis Timber Hull (Palari sheer lines)
  const hullPts = [
    [-190, 22], [-170, 68], [-120, 78], [120, 78], [180, 46], [240, 2],
    [195, 2], [155, 22], [-125, 22], [-185, 18]
  ];
  const hp = polyPath(hullPts);
  c.fillStyle = '#62371e'; c.fill(hp);

  // Timber hull planks
  c.save(); c.clip(hp);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.2;
  for (let y = 10; y < 80; y += 8) {
    c.beginPath(); c.moveTo(-210, y); c.lineTo(260, y); c.stroke();
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  wob(c, hullPts, 1.4, seed + 100, true);

  // Bowsprit (Anjungan)
  wob(c, [[155, 22], [300, -28]], 1.4, seed + 101);
  wob(c, [[165, 28], [295, -26]], 1.2, seed + 102);

  // Raised Aft Poop Deck & Timber Cabin
  const cabin = [[-135, 22], [-135, -6], [-55, -6], [-55, 22]];
  c.fillStyle = '#824b27'; c.fill(polyPath(cabin));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, cabin, 1.2, seed + 103);

  // Twin Steering Rudders (Guling) angled into water
  wob(c, [[-165, 48], [-195, 105]], 1.6, seed + 104);
  wob(c, [[-150, 52], [-180, 108]], 1.6, seed + 105);

  // Twin Raked Masts (Tiang Agung & Tiang Palinggih)
  wob(c, [[-30, 22], [-44, -195]], 1.8, seed + 106);
  wob(c, [[95, 22], [82, -178]], 1.8, seed + 107);

  // Gaff Booms & Spars
  wob(c, [[-40, -90], [65, -75]], 1.2, seed + 108);
  wob(c, [[84, -80], [170, -66]], 1.2, seed + 109);

  // 7 Billowing Traditional Canvas Sails (Layar Tujuh)
  // Curved trailing edges with quadraticCurveTo to look filled with sea wind!
  const sails = [
    // 3 Flying Jibs (Cocor) along bowsprit
    [[82, -155], [150, 0], [82, 0]],
    [[82, -166], [210, -10], [135, -4]],
    [[82, -175], [280, -20], [195, -12]],
    // Main Gaff Sails (Sombala)
    [[-40, -82], [60, -72], [-34, 8]],
    [[-42, -190], [55, -115], [-40, -92]],
    // Forward Gaff Sails
    [[82, -76], [165, -64], [88, 10]],
    [[82, -172], [155, -108], [82, -90]]
  ];

  sails.forEach((pts, k) => {
    const sp = polyPath(pts);
    c.fillStyle = '#faf5ea'; c.fill(sp); // warm billowing sailcloth
    surface(c, sp, [-45, -195, 335, 215], {
      finish: 'ink', seed: seed + 120 + k,
      density: .18, color: alpha('#1c1917', .28), gap: 7, len: 12
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    wob(c, pts, 1.4, seed + 130 + k, true);
  });

  // Rigging ropes & stays
  c.save();
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.0;
  wob(c, [[-44, -195], [-180, 22]], 0.8, seed + 140);
  wob(c, [[-44, -195], [82, -178]], 0.8, seed + 141);
  wob(c, [[82, -178], [295, -26]], 0.8, seed + 142);
  c.restore();

  // Merah Putih Flag at masthead
  const fWave = Math.sin(tau * 4) * 5;
  const flagRed = [[-185, 4], [-148, 8 + fWave], [-185, 15]];
  const flagWhite = [[-185, 15], [-148, 19 + fWave], [-185, 25]];
  c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
  c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
  wob(c, flagRed, 0.8, seed + 150, true);
  wob(c, flagWhite, 0.8, seed + 151, true);

  c.restore();

  // White foam boat wake
  c.strokeStyle = alpha('#ffffff', .85); c.lineWidth = 2.2;
  wob(c, [[boatX - 160, boatY + 60], [boatX - 290, boatY + 68]], 1.5, seed + 160);
  wob(c, [[boatX - 160, boatY + 65], [boatX - 260, boatY + 80]], 1.5, seed + 161);

  c.restore();
}

// ============================================================
// TEST TIMELINE
// ============================================================
const TIMELINE = [
  { name: 'tKomodo',    dur: 1.0, fn: (c) => { paper(c); drawKomodoAuthentic(c, CX, CY, 1.4, { walk: 0.4, tongue: true }, 77); } },
  { name: 'tCaldera',   dur: 1.0, fn: (c) => { paper(c); drawCalderaAuthentic(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tSubak',     dur: 1.0, fn: (c) => { paper(c); drawSubakAuthentic(c, CX, CY, 1.0, 0, 66); } },
  { name: 'tPhinisi',   dur: 1.0, fn: (c) => { paper(c); drawPhinisiAuthentic(c, CX, CY, 1.35, 0, 33); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_masterpiece_v2.html', html);
console.log('Written test_masterpiece_v2.html');

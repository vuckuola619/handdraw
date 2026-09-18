// test_new_drawings.mjs
// Test script with full anatomical and botanical fidelity.
import fs from 'fs';

const testHtml = `<!doctype html>
<meta charset="utf-8">
<title>Test Organic Drawings</title>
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
// 1. ANATOMICAL BORNEAN ORANGUTAN (Pongo pygmaeus)
// ============================================================
function drawOrangutanMasterpiece(c, cx, cy, scale = 1, pose = {}, seed = 88) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.rotate(pose.swing || 0);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Heavy Weathered Rainforest Ironwood Branch
  const bY = -230;
  const branchPts = [
    [-420, bY - 10], [-250, bY + 5], [-80, bY - 8], [90, bY + 6], [280, bY - 5], [440, bY + 12]
  ];
  // Thick branch core
  c.strokeStyle = '#4a3325'; c.lineWidth = 32;
  wob(c, branchPts, 2.0, seed + 1);
  // Bark lines & texture
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.6;
  wob(c, branchPts.map(([x, y]) => [x, y - 6]), 1.2, seed + 2);
  wob(c, branchPts.map(([x, y]) => [x, y + 6]), 1.2, seed + 3);
  // Epiphytic moss & lichens on branch
  c.fillStyle = '#637a4e';
  for (let mx = -380; mx < 380; mx += 35) {
    const my = bY - 14 + Math.sin(mx * .05) * 4;
    c.beginPath(); c.ellipse(mx, my, 18, 6, 0, 0, TAU); c.fill();
  }

  // 2. Hanging Tropical Liana Vines draped around branch
  c.strokeStyle = '#5a4632'; c.lineWidth = 4;
  wob(c, [[-280, bY + 15], [-290, bY + 120], [-270, bY + 240]], 2.5, seed + 4);
  wob(c, [[310, bY + 15], [330, bY + 140], [300, bY + 280]], 2.5, seed + 5);

  // 3. Left & Right Hands gripping the branch (Curled fingers over top, thumb under)
  function drawGraspingHand(hx, hy, sId) {
    // Palm / wrist
    c.fillStyle = '#2d1810';
    c.beginPath(); c.ellipse(hx, hy, 22, 14, 0, 0, TAU); c.fill();
    // 4 Long articulated fingers curling over branch
    c.strokeStyle = '#1c1917'; c.lineWidth = 5.5;
    for (let f = 0; f < 4; f++) {
      const fx = hx - 14 + f * 9;
      const finger = [[fx, hy + 12], [fx, hy - 14], [fx + 4, hy - 26], [fx + 8, hy - 20]];
      wob(c, finger, 0.8, sId + f);
      // Knuckle highlight
      c.fillStyle = '#6b3620';
      c.beginPath(); c.arc(fx, hy - 14, 3.2, 0, TAU); c.fill();
    }
    // Opposable thumb below
    wob(c, [[hx - 15, hy + 6], [hx - 22, hy + 14], [hx - 14, hy + 20]], 0.8, sId + 10);
  }
  drawGraspingHand(-160, bY, seed + 10);
  drawGraspingHand(160, bY, seed + 20);

  // 4. Massive Muscular Arms reaching up
  // Left Arm (bicep, elbow, forearm)
  const leftArmOuter = [
    [-65, -30], [-115, -95], [-145, -155], [-160, bY + 10]
  ];
  const leftArmInner = [
    [-35, -20], [-80, -90], [-115, -150], [-140, bY + 10]
  ];
  // Right Arm
  const rightArmOuter = [
    [65, -30], [115, -95], [145, -155], [160, bY + 10]
  ];
  const rightArmInner = [
    [35, -20], [80, -90], [115, -150], [140, bY + 10]
  ];

  // Fill and stroke arms with muscular volume and shaggy fur
  for (const [outer, inner, sId] of [[leftArmOuter, leftArmInner, 30], [rightArmOuter, rightArmInner, 40]]) {
    const armPts = [...outer, ...[...inner].reverse()];
    const ap = polyPath(armPts);
    c.fillStyle = '#8a3c1e'; c.fill(ap);
    // Arm fur fringe
    surface(c, ap, [-200, -230, 400, 250], { finish: 'ink', seed: seed + sId, density: .45, color: '#4a1e0e', len: 35 });
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, outer, 1.4, seed + sId + 1);
    wob(c, inner, 1.4, seed + sId + 2);
  }

  // 5. Massive Primate Torso & Shoulders (Hunched, barrel-chested, draped in thick shaggy coat)
  const bodyPath = new Path2D();
  bodyPath.moveTo(-65, -30);
  bodyPath.bezierCurveTo(-140, 10, -170, 80, -155, 160);   // left shoulder to flank
  bodyPath.bezierCurveTo(-140, 230, -90, 275, 0, 280);      // lower belly
  bodyPath.bezierCurveTo(90, 275, 140, 230, 155, 160);      // right flank
  bodyPath.bezierCurveTo(170, 80, 140, 10, 65, -30);        // right shoulder
  bodyPath.bezierCurveTo(35, -45, -35, -45, -65, -30);
  bodyPath.closePath();

  c.fillStyle = '#83391b'; // rich orangutan cinnamon coat
  c.fill(bodyPath);

  // Directional flowing fur strokes cascading downward
  c.save();
  c.clip(bodyPath);
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.4;
  for (let fx = -140; fx <= 140; fx += 14) {
    for (let fy = 0; fy < 260; fy += 28) {
      const angle = Math.PI / 2 + (fx / 160) * 0.35 + (r() - .5) * .25;
      const len = 30 + r() * 25;
      c.beginPath();
      c.moveTo(fx, fy);
      c.lineTo(fx + Math.cos(angle) * len, fy + Math.sin(angle) * len);
      c.stroke();
    }
  }
  c.restore();

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8;
  c.stroke(bodyPath);

  // 6. Bowed Muscular Legs & Grasping Feet below
  const leftLeg = [[-85, 220], [-130, 275], [-115, 335]];
  const rightLeg = [[85, 220], [130, 275], [115, 335]];
  c.strokeStyle = '#1c1917'; c.lineWidth = 22;
  wob(c, leftLeg, 1.5, seed + 50);
  wob(c, rightLeg, 1.5, seed + 51);
  c.lineWidth = 16; c.strokeStyle = '#83391b';
  wob(c, leftLeg, 1.2, seed + 52);
  wob(c, rightLeg, 1.2, seed + 53);

  // Grasping prehensile toes
  for (const [footX, footY, dir] of [[-115, 335, -1], [115, 335, 1]]) {
    c.strokeStyle = '#1c1917'; c.lineWidth = 4.5;
    for (let t = 0; t < 4; t++) {
      wob(c, [[footX + t * 6 * dir, footY], [footX + (t * 7 + 8) * dir, footY + 16]], 0.8, seed + 55 + t);
    }
    // Opposable hallux (big toe)
    wob(c, [[footX - 8 * dir, footY + 2], [footX - 16 * dir, footY + 12]], 0.8, seed + 60);
  }

  // 7. Head, Sagittal Crest, and Gular Throat Pouch
  const gularPouch = new Path2D();
  gularPouch.moveTo(-45, 10);
  gularPouch.quadraticCurveTo(0, 55, 45, 10);
  gularPouch.closePath();
  c.fillStyle = '#5c2210'; c.fill(gularPouch);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0; c.stroke(gularPouch);

  // Peaked Head Crest with radiating hair
  const headP = new Path2D();
  headP.moveTo(0, -115);
  headP.bezierCurveTo(45, -110, 75, -85, 80, -45);
  headP.bezierCurveTo(82, -15, 55, 10, 0, 15);
  headP.bezierCurveTo(-55, 10, -82, -15, -80, -45);
  headP.bezierCurveTo(-75, -85, -45, -110, 0, -115);
  headP.closePath();
  c.fillStyle = '#8a3c1e'; c.fill(headP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(headP);

  // Radiating hair strokes on crown
  c.save();
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.5;
  for (let a = -Math.PI * .8; a <= -Math.PI * .2; a += .12) {
    const x0 = Math.cos(a) * 55, y0 = -60 + Math.sin(a) * 45;
    const x1 = Math.cos(a) * 85, y1 = -60 + Math.sin(a) * 75;
    wob(c, [[x0, y0], [x1, y1]], 1.0, seed + 65 + (a * 10 | 0));
  }
  c.restore();

  // 8. Distinctive Adult Male Cheek Flanges (Bantalan Pipi)
  for (const s of [-1, 1]) {
    const flangePts = [
      [s * 38, -80], [s * 88, -55], [s * 95, -20], [s * 82, 15], [s * 42, 20], [s * 45, -30]
    ];
    const fp = polyPath(flangePts);
    c.fillStyle = '#5c2210'; // dark tough leathery skin
    c.fill(fp);
    c.save(); c.clip(fp);
    // Dermal texture on cheek pads
    c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.0;
    for (let ly = -70; ly < 20; ly += 7) {
      c.beginPath(); c.moveTo(s * 35, ly); c.lineTo(s * 100, ly + 6); c.stroke();
    }
    c.restore();
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, flangePts, 1.2, seed + 70 + s, true);
  }

  // 9. Expressive Face Disc (Dark bare skin, deep soulful eyes, muzzle)
  const faceOutline = [
    [-36, -70], [0, -74], [36, -70], [42, -35], [38, 2], [0, 8], [-38, 2], [-42, -35]
  ];
  const fcp = polyPath(faceOutline);
  c.fillStyle = '#3a1a0f'; c.fill(fcp);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, faceOutline, 1.0, seed + 75, true);

  // Heavy Brow Ridge (Torus supraorbitalis)
  c.strokeStyle = '#1c1917'; c.lineWidth = 3.2;
  wob(c, [[-28, -52], [-10, -56], [0, -55], [10, -56], [28, -52]], 0.8, seed + 80);

  // Soulful Deep-Set Eyes with warm amber iris & dark pupil
  for (const [ex, ey] of [[-15, -44], [15, -44]]) {
    // Sclera/shadow
    c.fillStyle = '#1c1917';
    c.beginPath(); c.ellipse(ex, ey, 6.5, 4.5, 0, 0, TAU); c.fill();
    // Warm amber iris
    c.fillStyle = '#c67832';
    c.beginPath(); c.arc(ex, ey, 3.2, 0, TAU); c.fill();
    // Black pupil
    c.fillStyle = '#000000';
    c.beginPath(); c.arc(ex, ey, 1.8, 0, TAU); c.fill();
    // Tiny white highlight/reflection
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(ex + 1.0, ey - 1.0, 0.9, 0, TAU); c.fill();
    // Upper eyelid crease
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
    wob(c, [[ex - 7, ey - 3], [ex, ey - 5], [ex + 7, ey - 3]], 0.5, seed + 82);
  }

  // Flattened Broad Nose with wide nostrils
  c.fillStyle = '#220e06';
  c.beginPath(); c.ellipse(-7, -24, 3.5, 2.5, .3, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(7, -24, 3.5, 2.5, -.3, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
  wob(c, [[-12, -26], [-7, -20], [0, -22], [7, -20], [12, -26]], 0.6, seed + 85);

  // Thoughtful Gentle Mouth & Muzzle Wrinkles
  wob(c, [[-16, -8], [-5, -6], [0, -7], [5, -6], [16, -8]], 1.0, seed + 86);
  wob(c, [[-12, -2], [0, 0], [12, -2]], 0.8, seed + 87); // lower lip fold

  // Fine age wrinkles around muzzle
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 0.9;
  wob(c, [[-22, -32], [-25, -15], [-20, -5]], 0.6, seed + 88);
  wob(c, [[22, -32], [25, -15], [20, -5]], 0.6, seed + 89);

  c.restore();
}

// ============================================================
// 2. ANATOMICAL KOMODO MONITOR LIZARD (Varanus komodoensis)
// ============================================================
function drawKomodoMasterpiece(c, cx, cy, scale = 1, pose = {}, seed = 77) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);
  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 18;
  const phB = Math.sin(walk * TAU + Math.PI) * 18;

  // 1. Muscular Sinuous Tail undulating in natural horizontal S-curve
  const tail = new Path2D();
  tail.moveTo(-135, 18);
  tail.quadraticCurveTo(-220, 15 + phF * .6, -300, 5 + phB * .9);
  tail.quadraticCurveTo(-380, 12 + phF, -460, 22 + phB);
  // Tail tip to ventral margin
  tail.quadraticCurveTo(-370, 38 + phF, -280, 28 + phB);
  tail.quadraticCurveTo(-200, 30, -135, 28);
  tail.closePath();

  c.fillStyle = '#3a4435'; c.fill(tail);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(tail);

  // Dorsal tail ridge / crest
  c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.4;
  wob(c, [
    [-135, 18], [-220, 15 + phF * .6], [-300, 5 + phB * .9], [-380, 12 + phF], [-460, 22 + phB]
  ], 1.2, seed + 1);

  // 2. Broad Heavy Torso (Arched muscular back, sagging flank skin, vertebral spine)
  const torso = new Path2D();
  torso.moveTo(90, 8);
  torso.quadraticCurveTo(25, -16, -45, -18);   // deep muscular neck to mid-back
  torso.quadraticCurveTo(-100, -15, -145, 14); // mid-back to hip
  torso.quadraticCurveTo(-140, 36, -80, 44);   // rear belly
  torso.quadraticCurveTo(10, 42, 85, 26);      // belly to chest
  torso.closePath();

  c.fillStyle = '#384233'; c.fill(torso);

  // Osteoderm dermal scale stippling and flank skin folds
  surface(c, torso, [-145, -18, 235, 62], { finish: 'ink', seed: seed + 5, density: .48, color: '#1f261c' });

  c.save();
  c.clip(torso);
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.2;
  // Flank wrinkle lines where body flexes
  for (let wx = -90; wx <= 50; wx += 22) {
    wob(c, [[wx, -5], [wx + 10, 32]], 1.0, seed + 10 + wx);
  }
  c.restore();

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(torso);

  // 3. Robust Splayed Limbs with articulated joints & 5 formidable claws
  function drawMonitorLeg(hx, hy, kneeX, kneeY, footX, footY, dir, sId) {
    // Upper thigh / arm
    c.strokeStyle = '#1c1917'; c.lineWidth = 15;
    wob(c, [[hx, hy], [kneeX, kneeY]], 1.2, sId);
    c.strokeStyle = '#384233'; c.lineWidth = 11;
    wob(c, [[hx, hy], [kneeX, kneeY]], 0.8, sId + 1);

    // Shin / forearm
    c.strokeStyle = '#1c1917'; c.lineWidth = 12;
    wob(c, [[kneeX, kneeY], [footX, footY]], 1.2, sId + 2);
    c.strokeStyle = '#384233'; c.lineWidth = 8.5;
    wob(c, [[kneeX, kneeY], [footX, footY]], 0.8, sId + 3);

    // Wrist / ankle pad
    c.fillStyle = '#222920';
    c.beginPath(); c.ellipse(footX, footY, 8, 5, 0, 0, TAU); c.fill();

    // 5 Splayed curved digits with sharp black hooked claws
    c.lineWidth = 2.0; c.strokeStyle = '#1c1917';
    for (let d = -2; d <= 2; d++) {
      const toeBaseX = footX + d * 6.0, toeBaseY = footY + 2;
      const toeMidX = toeBaseX + dir * 10 + d * 2, toeMidY = toeBaseY + 8;
      const clawTipX = toeMidX + dir * 8 + d * 2, clawTipY = toeMidY + 5;
      wob(c, [[toeBaseX, toeBaseY], [toeMidX, toeMidY], [clawTipX, clawTipY]], 0.8, sId + 10 + d);
      // Sharp black claw
      c.fillStyle = '#111111';
      c.beginPath();
      c.moveTo(toeMidX, toeMidY - 1);
      c.lineTo(clawTipX, clawTipY);
      c.lineTo(toeMidX - dir * 2, toeMidY + 3);
      c.closePath(); c.fill();
    }
  }

  // 4 Limbs positioned in realistic low reptile stance
  // Hind Left (in background / forward stride)
  drawMonitorLeg(-115, 20, -155, 48 + phF, -180, 80, -1, seed + 20);
  // Fore Left (background)
  drawMonitorLeg(60, 18, 30, 44 + phB, 18, 80, 1, seed + 30);
  // Hind Right (foreground)
  drawMonitorLeg(-95, 24, -60, 50 + phB, -46, 82, 1, seed + 40);
  // Fore Right (foreground / reaching forward)
  drawMonitorLeg(95, 20, 140, 46 + phF, 168, 82, -1, seed + 50);

  // 4. Heavily Armored Head & Neck with Loose Gular Dewlap Folds
  const head = new Path2D();
  head.moveTo(85, 8);
  head.quadraticCurveTo(125, -2, 165, -8);   // neck to temporal brow
  head.quadraticCurveTo(195, -6, 220, 6);     // brow to snout tip
  head.quadraticCurveTo(225, 14, 218, 18);    // snout tip curvature
  head.quadraticCurveTo(185, 24, 145, 26);    // lower jawline
  head.quadraticCurveTo(110, 34, 80, 24);     // throat & gular pouch
  head.closePath();

  c.fillStyle = '#3c4737'; c.fill(head);

  // Loose throat skin folds (gular dewlap)
  c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.5;
  for (let gx = 95; gx < 170; gx += 16) {
    wob(c, [[gx, 6], [gx + 6, 28]], 0.8, seed + 60 + gx);
  }

  // Temporal bone ridge & jawline
  wob(c, [[145, -5], [185, -2], [215, 10]], 0.8, seed + 65);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(head);

  // External nostril near tip of snout
  c.fillStyle = '#1c1917';
  c.beginPath(); c.arc(210, 8, 2.2, 0, TAU); c.fill();

  // Watchful amber eye with vertical slit pupil & heavy brow
  const eyeX = 168, eyeY = 0;
  c.fillStyle = '#d9aa52';
  c.beginPath(); c.arc(eyeX, eyeY, 4.5, 0, TAU); c.fill();
  c.fillStyle = '#1c1917';
  c.fillRect(eyeX - 0.8, eyeY - 4.2, 1.6, 8.4); // vertical pupil
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
  wob(c, [[eyeX - 6, eyeY - 4], [eyeX, eyeY - 6], [eyeX + 6, eyeY - 4]], 0.6, seed + 70); // brow

  // Long slender yellow forked tongue testing the air
  if (pose.tongue !== false) {
    const tBase = [[218, 14], [275, 14 + Math.sin(walk * 18) * 6]];
    c.strokeStyle = '#e29b38'; c.lineWidth = 2.8;
    wob(c, tBase, 0.8, seed + 80);
    // Forked tines
    wob(c, [[275, 14], [305, 4]], 0.8, seed + 81);
    wob(c, [[275, 14], [305, 24]], 0.8, seed + 82);
  }

  c.restore();
}

// ============================================================
// 3. GEOLOGICAL ETCHING: BROMO, BATOK & SEMERU
// ============================================================
function drawBromoMasterpiece(c, cx, cy, scale = 1, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Towering Mount Semeru in the Far Background Right
  // Conical stratovolcano with steep concave slopes and radiating ash gullies
  const smX = 390, smY = 160, smH = 430, smW = 480;
  const semeruPts = [
    [smX - smW / 2, smY],
    [smX - smW * .3, smY - smH * .4],
    [smX - 30, smY - smH],
    [smX + 30, smY - smH],
    [smX + smW * .3, smY - smH * .4],
    [smX + smW / 2, smY]
  ];
  const sp = polyPath(semeruPts);
  c.fillStyle = '#3a4752'; c.fill(sp);
  surface(c, sp, [smX - smW / 2, smY - smH, smW, smH], { finish: 'ink', seed: seed + 1, density: .35, angle: .75 });

  // Semeru erosion scree gullies
  c.save(); c.clip(sp);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.3;
  for (let rx = smX - smW * .35; rx <= smX + smW * .35; rx += 25) {
    const topX = smX + (rx - smX) * 0.15;
    wob(c, [[topX, smY - smH + 10], [rx, smY]], 1.5, seed + 5 + (rx | 0));
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, semeruPts, 1.8, seed + 2);

  // Semeru small active summit steam puff
  for (let k = 0; k < 3; k++) {
    const px = smX + 15 + k * 14, py = smY - smH - 22 - k * 16, pr = 16 + k * 8;
    c.fillStyle = alpha(PAL.paper, .9); c.fill(circPath(px, py, pr));
    wob(c, ellPts(px, py, pr, pr * .85, 0, 16), 1.2, seed + 10 + k, true);
  }

  // 2. Mount Batok (Truncated cinder cone with 32 deep vertical fluted ribs)
  const btX = -280, btY = 190, btH = 320, btW = 520;
  const batokPts = [
    [btX - btW / 2, btY],
    [btX - btW * .32, btY - btH * .5],
    [btX - 85, btY - btH],
    [btX + 85, btY - btH],
    [btX + btW * .32, btY - btH * .5],
    [btX + btW / 2, btY]
  ];
  const bp = polyPath(batokPts);
  c.fillStyle = '#445842'; c.fill(bp); // lush volcanic moss green

  // 32 Deep Fluted Vertical Ribs radiating from crest to base
  c.save(); c.clip(bp);
  for (let x = btX - btW / 2 + 10; x <= btX + btW / 2 - 10; x += 15) {
    const prog = (x - (btX - btW / 2)) / btW;
    const topX = btX - 80 + prog * 160;
    // Shade western side of each rib, highlight eastern side
    c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.8;
    wob(c, [[topX, btY - btH], [(topX + x) / 2 + (prog - .5) * 22, btY - btH * .5], [x, btY]], 1.4, seed + 20 + (x | 0));
    c.strokeStyle = alpha('#a4be9a', .35); c.lineWidth = 1.0;
    wob(c, [[topX + 3, btY - btH], [(topX + x) / 2 + (prog - .5) * 22 + 3, btY - btH * .5], [x + 3, btY]], 1.0, seed + 21 + (x | 0));
  }
  c.restore();

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8;
  wob(c, batokPts, 1.8, seed + 25, true);

  // 3. Mount Bromo Caldera & Active Crater
  const brX = 90, brY = 190;
  const bromoPts = [
    [-130, brY],
    [-20, brY - 145],
    [190, brY - 145],
    [320, brY]
  ];
  const brp = polyPath(bromoPts);
  c.fillStyle = '#655646'; c.fill(brp);
  surface(c, brp, [-130, brY - 145, 450, 145], { finish: 'ink', seed: seed + 30, density: .4, angle: -.6 });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8;
  wob(c, bromoPts, 2.0, seed + 31);

  // Sulfur-crusted Crater Abyss
  const crater = ellPath(85, brY - 145, 105, 28);
  c.fillStyle = '#c6943f'; c.fill(crater);
  wob(c, ellPts(85, brY - 145, 105, 28, 0, 32), 1.5, seed + 32, true);
  // Inner dark abyss
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(85, brY - 143, 75, 18, 0, 0, TAU); c.fill();

  // 4. Volumetric Billowing Volcanic Ash & Steam Plumes (Rising toward upper right)
  for (let k = 0; k < 9; k++) {
    const py = brY - 175 - k * 42 - (tau * 22) % 42;
    const px = 95 + k * 34 + Math.sin(k * 1.2 + tau) * 26;
    const pr = 36 + k * 15;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .93); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .82, 0, 24), 1.8, seed + 40 + k, true);
    // Subtle internal shading
    surface(c, puff, [px - pr, py - pr, pr * 2, pr * 2], {
      finish: 'ink', seed: seed + 50 + k, density: .15, color: alpha('#1c1917', .25)
    });
  }

  // 5. Lautan Pasir (Sea of Sand) Dune Ridges
  c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.4;
  for (let dy = brY + 20; dy < 380; dy += 45) {
    const dune = [
      [-960, dy],
      [-420, dy + 16],
      [110, dy - 14],
      [580, dy + 18],
      [960, dy - 10]
    ];
    wob(c, dune, 1.8, seed + 60 + dy);
  }

  // 6. Realistic Tenggerese Mountain Pony & Rider
  const hx = -140, hy = brY + 110;
  // Horse Body & Legs
  c.fillStyle = '#1c1917';
  const horseBody = new Path2D();
  horseBody.moveTo(hx - 28, hy - 10);
  horseBody.quadraticCurveTo(hx, hy - 18, hx + 24, hy - 8);
  horseBody.quadraticCurveTo(hx + 36, hy - 32, hx + 42, hy - 40); // arched neck
  horseBody.lineTo(hx + 48, hy - 38);                            // ears
  horseBody.lineTo(hx + 42, hy - 20);                            // snout
  horseBody.quadraticCurveTo(hx + 28, hy - 2, hx + 22, hy + 8);  // chest
  horseBody.lineTo(hx - 26, hy + 8);                             // belly
  horseBody.closePath();
  c.fill(horseBody);

  // Slender horse legs
  c.lineWidth = 2.4; c.strokeStyle = '#1c1917';
  wob(c, [[hx - 22, hy + 8], [hx - 24, hy + 38]], 0.8, seed + 70); // hind 1
  wob(c, [[hx - 16, hy + 8], [hx - 14, hy + 38]], 0.8, seed + 71); // hind 2
  wob(c, [[hx + 14, hy + 8], [hx + 12, hy + 38]], 0.8, seed + 72); // fore 1
  wob(c, [[hx + 20, hy + 8], [hx + 22, hy + 38]], 0.8, seed + 73); // fore 2

  // Flowing tail
  wob(c, [[hx - 28, hy - 6], [hx - 38, hy + 18]], 1.2, seed + 74);

  // Tenggerese Rider with poncho/sarong & headcloth (udeng)
  const rider = new Path2D();
  rider.moveTo(hx - 4, hy - 16);
  rider.lineTo(hx + 12, hy - 16);
  rider.lineTo(hx + 8, hy - 44);
  rider.lineTo(hx - 2, hy - 44);
  rider.closePath();
  c.fill(rider);
  c.beginPath(); c.arc(hx + 3, hy - 50, 7.5, 0, TAU); c.fill(); // head with udeng

  c.restore();
}

// ============================================================
// 4. BALINESE SUBAK CASCADING RICE TERRACES
// ============================================================
function drawSubakMasterpiece(c, cx, cy, scale = 1, tau = 0, seed = 66) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Cascading Sinuous Topographic Terraces curving across the ravine
  const terraceTiers = [
    { y: -160, color: '#3f563d', cCol: '#273826' },
    { y: -80,  color: '#4e6b4b', cCol: '#30422e' },
    { y: 0,    color: '#3d543b', cCol: '#263625' },
    { y: 80,   color: '#537250', cCol: '#354833' },
    { y: 160,  color: '#466044', cCol: '#2a3a29' },
    { y: 240,  color: '#5c7e59', cCol: '#384d36' },
    { y: 320,  color: '#4b6549', cCol: '#2e3e2c' }
  ];

  terraceTiers.forEach((tier, t) => {
    const y0 = tier.y;
    const pts = [
      [-960, y0 + 35],
      [-550, y0 + 10 + Math.sin(t * 1.4) * 28],
      [-120, y0 + 50 - Math.cos(t * 1.2) * 24],
      [320, y0 + 15 + Math.sin(t * 1.6) * 25],
      [700, y0 + 45 - Math.cos(t * 1.5) * 20],
      [960, y0 + 30],
      [960, 540], [-960, 540]
    ];
    const sp = polyPath(pts);
    c.fillStyle = tier.color;
    c.fill(sp);

    // Terraced rice paddy texture (fine directional hatch and water glint)
    surface(c, sp, [-960, y0, 1920, 540 - y0], {
      finish: 'ink', seed: seed + t * 10, color: tier.cCol,
      density: .32, angle: .2 + t * .1, gap: 8
    });

    // Pematang sawah (Terrace bund lip)
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, pts.slice(0, 6), 1.8, seed + 100 + t);

    // Overhanging lush grasses along the terrace edge
    c.strokeStyle = alpha('#a8c99e', .55); c.lineWidth = 1.2;
    for (let gx = -920; gx < 920; gx += 40) {
      const gy = y0 + 25 + Math.sin(gx * .02 + t) * 15;
      wob(c, [[gx, gy], [gx + 4, gy + 12]], 0.8, seed + 200 + t * 50 + (gx | 0));
    }
  });

  // 2. Realistic Coconut Palms with curved ringed trunks & drooping fronds
  function drawRealisticPalm(px, py, h, sId) {
    // Gracefully curved trunk
    c.strokeStyle = '#4a3325'; c.lineWidth = 10;
    const trunk = [[px, py], [px + 35, py - h * .5], [px + 20, py - h]];
    wob(c, trunk, 1.8, sId);
    // Trunk ring marks
    c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.4;
    for (let l = 0.15; l < 0.95; l += 0.08) {
      const rx = lerp(px, px + 20, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 6, ry - 2], [rx + 6, ry + 2]], 0.8, sId + 10 + (l * 100 | 0));
    }

    // Coconuts cluster at crown
    c.fillStyle = '#7a6035';
    for (let cn = 0; cn < 5; cn++) {
      const ca = cn * 1.2;
      c.beginPath(); c.arc(px + 20 + Math.cos(ca) * 8, py - h + Math.sin(ca) * 6, 5, 0, TAU); c.fill();
    }

    // Drooping pinnate fronds with leaflets
    for (let f = 0; f < 12; f++) {
      const a = (f / 12) * TAU;
      const frondLen = 110 + Math.sin(f * 2) * 20;
      const tipX = px + 20 + Math.cos(a) * frondLen;
      const tipY = py - h + Math.sin(a) * 65 + 30; // arching down with gravity
      const midX = px + 20 + Math.cos(a) * frondLen * .6;
      const midY = py - h + Math.sin(a) * 40 - 15; // arc peak

      // Main frond spine
      c.strokeStyle = '#224a25'; c.lineWidth = 2.4;
      wob(c, [[px + 20, py - h], [midX, midY], [tipX, tipY]], 1.5, sId + 30 + f);

      // Delicate drooping leaflets along spine
      c.strokeStyle = '#326838'; c.lineWidth = 1.0;
      for (let l = 0.25; l < 0.95; l += 0.12) {
        const lx = lerp(px + 20, tipX, l);
        const ly = lerp(py - h, tipY, l);
        wob(c, [[lx, ly], [lx + Math.cos(a + 1.2) * 16, ly + 14]], 0.8, sId + 50 + f * 10 + (l * 10 | 0));
      }
    }
  }

  drawRealisticPalm(-540, 100, 290, seed + 300);
  drawRealisticPalm(420, 20, 310, seed + 350);
  drawRealisticPalm(680, 140, 260, seed + 400);

  // 3. Balinese Water Temple Shrine (Pelinggih Bedugul) on a terrace knoll
  const sx = -150, sy = 130;
  // Carved volcanic stone pedestal
  c.fillStyle = '#3a3e42';
  c.fillRect(sx - 24, sy - 20, 48, 35);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
  c.strokeRect(sx - 24, sy - 20, 48, 35);

  // Wrapped yellow ceremonial cloth (wastra)
  c.fillStyle = '#d9aa52';
  c.fillRect(sx - 24, sy - 8, 48, 12);

  // 3-Tiered Black Ijuk (Sugar Palm Fiber) Thatched Roofs
  for (let rT = 0; rT < 3; rT++) {
    const rw = 58 - rT * 12, rh = 28;
    const ry = sy - 20 - rT * 26;
    const roof = [
      [sx - rw / 2, ry], [sx, ry - rh], [sx + rw / 2, ry]
    ];
    c.fillStyle = '#1c1917'; // jet black ijuk
    c.fill(polyPath(roof));
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, roof, 1.2, seed + 500 + rT, true);
  }
  // Finial crowning spire
  wob(c, [[sx, sy - 98], [sx, sy - 118]], 1.4, seed + 510);

  c.restore();
}

// ============================================================
// 5. NAVAL SCHOONER: BUGIS PHINISI IN RAJA AMPAT
// ============================================================
function drawPhinisiMasterpiece(c, cx, cy, scale = 1, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Dramatic Raja Ampat Karst Limestone Islands (Mushroom Undercuts!)
  const karsts = [
    [-680, 70, 220, 310, seed + 1],
    [-310, 35, 170, 240, seed + 2],
    [410, 50, 250, 320, seed + 3],
    [780, 85, 190, 260, seed + 4]
  ];

  karsts.forEach(([kx, ky, kw, kh, kSeed]) => {
    // Distinctive mushroom-shaped profile with wave-cut notch at sea level
    const kp = polyPath([
      [kx - kw * .28, ky],          // sea level undercut base
      [kx - kw * .18, ky - 35],     // notch roof
      [kx - kw * .48, ky - kh * .65], // sheer flaring cliff
      [kx - kw * .25, ky - kh * .95], // craggy summit shoulder
      [kx, ky - kh],                // highest jagged limestone pinnacle
      [kx + kw * .25, ky - kh * .95],
      [kx + kw * .48, ky - kh * .65],
      [kx + kw * .18, ky - 35],
      [kx + kw * .28, ky]
    ]);
    c.fillStyle = '#2b4d59'; // deep marine limestone
    c.fill(kp);
    dotScreen(c, kp, [kx - kw / 2, ky - kh, kw, kh], { cell: 6, color: '#162e36', density: .55, seed: kSeed });

    // Craggy vegetation crowning the summit
    c.fillStyle = '#285e3a';
    for (let vx = kx - kw * .3; vx <= kx + kw * .3; vx += 18) {
      c.beginPath(); c.arc(vx, ky - kh + Math.abs(vx - kx) * .6, 12, 0, TAU); c.fill();
    }

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, [
      [kx - kw * .28, ky], [kx - kw * .18, ky - 35], [kx - kw * .48, ky - kh * .65],
      [kx, ky - kh], [kx + kw * .48, ky - kh * .65], [kx + kw * .18, ky - 35], [kx + kw * .28, ky]
    ], 2.0, kSeed + 10);
  });

  // 2. Rolling Emerald Sea Surface & Rippling Wake
  c.strokeStyle = alpha('#20667a', .45); c.lineWidth = 1.4;
  for (let wy = 55; wy < 380; wy += 32) {
    const wavePts = [
      [-960, wy],
      [-480, wy + Math.sin(wy * .05 + tau) * 12],
      [60, wy - Math.cos(wy * .05 + tau) * 10],
      [580, wy + Math.sin(wy * .06 + tau) * 14],
      [960, wy]
    ];
    wob(c, wavePts, 1.4, seed + 50 + wy);
  }

  // 3. Moving Bugis Phinisi Schooner
  const boatX = lerp(-80, 80, sm(0, 5, tau % 5));
  const boatY = 120 + Math.sin(tau * 3) * 6;
  c.save();
  c.translate(boatX, boatY);
  c.rotate(Math.sin(tau * 3) * .04);

  // Traditional Bugis Timber Hull (Palari sheer lines)
  const hullPts = [
    [-230, 25], [-205, 78], [-145, 88], [145, 88], [215, 52], [285, 2],
    [235, 2], [185, 25], [-150, 25], [-225, 20]
  ];
  const hp = polyPath(hullPts);
  c.fillStyle = '#63371e'; c.fill(hp);

  // Horizontal wood planking
  c.save(); c.clip(hp);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.3;
  for (let y = 10; y < 90; y += 9) {
    c.beginPath(); c.moveTo(-250, y); c.lineTo(310, y); c.stroke();
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8;
  wob(c, hullPts, 1.4, seed + 100, true);

  // High Bowsprit (Anjungan)
  wob(c, [[185, 25], [350, -32]], 1.4, seed + 101);
  wob(c, [[195, 32], [345, -30]], 1.2, seed + 102);

  // Raised Aft Poop Deck & Timber Cabin
  const cabin = [[-165, 25], [-165, -8], [-70, -8], [-70, 25]];
  c.fillStyle = '#834b28'; c.fill(polyPath(cabin));
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
  wob(c, cabin, 1.2, seed + 103);

  // Twin Steering Rudders (Guling) angled into water
  wob(c, [[-200, 55], [-235, 120]], 1.6, seed + 104);
  wob(c, [[-185, 58], [-218, 124]], 1.6, seed + 105);

  // Twin Raked Masts (Tiang Agung & Tiang Depan)
  wob(c, [[-35, 25], [-50, -225]], 1.8, seed + 106);
  wob(c, [[115, 25], [100, -205]], 1.8, seed + 107);

  // Gaff Booms & Spars
  wob(c, [[-45, -105], [75, -88]], 1.2, seed + 108);
  wob(c, [[102, -95], [200, -78]], 1.2, seed + 109);

  // 7 Billowing Traditional Canvas Sails (Layar Tujuh)
  const sails = [
    // 3 Flying Jibs (Cocor) along bowsprit
    [[100, -180], [180, 0], [100, 0]],
    [[100, -192], [250, -12], [165, -4]],
    [[100, -200], [330, -22], [235, -14]],
    // Main Gaff Sails (Sombala)
    [[-45, -95], [70, -84], [-38, 10]],
    [[-48, -220], [65, -135], [-45, -110]],
    // Forward Gaff Sails
    [[100, -90], [195, -74], [105, 12]],
    [[100, -200], [185, -125], [100, -105]]
  ];

  sails.forEach((pts, k) => {
    const sp = polyPath(pts);
    c.fillStyle = '#faf4e6'; c.fill(sp); // warm billowing sailcloth
    surface(c, sp, [-50, -225, 390, 245], {
      finish: 'ink', seed: seed + 120 + k,
      density: .18, color: alpha('#1c1917', .3), gap: 7, len: 14
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, pts, 1.4, seed + 130 + k, true);
  });

  // Rigging ropes & stays
  c.save();
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.0;
  wob(c, [[-50, -225], [-215, 25]], 0.8, seed + 140);
  wob(c, [[-50, -225], [100, -205]], 0.8, seed + 141);
  wob(c, [[100, -205], [345, -28]], 0.8, seed + 142);
  c.restore();

  // Merah Putih Flag at masthead
  const fWave = Math.sin(tau * 4) * 6;
  const flagRed = [[-220, 5], [-175, 10 + fWave], [-220, 18]];
  const flagWhite = [[-220, 18], [-175, 23 + fWave], [-220, 30]];
  c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
  c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
  wob(c, flagRed, 0.8, seed + 150, true);
  wob(c, flagWhite, 0.8, seed + 151, true);

  c.restore();

  // White foam boat wake
  c.strokeStyle = alpha('#ffffff', .85); c.lineWidth = 2.4;
  wob(c, [[boatX - 190, boatY + 70], [boatX - 350, boatY + 78]], 1.5, seed + 160);
  wob(c, [[boatX - 190, boatY + 76], [boatX - 310, boatY + 92]], 1.5, seed + 161);

  c.restore();
}

// ============================================================
// 6. OFFICIAL HERALDIC GARUDA PANCASILA
// ============================================================
function drawGarudaMasterpiece(c, cx, cy, scale = 1, seed = 99) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. 17 Flight Feathers on Each Wing (17 Agustus)
  // Gracefully curving eagle flight feathers overlapping with visible quills
  for (const s of [-1, 1]) {
    for (let k = 0; k < 17; k++) {
      const prog = k / 16;
      const a = prog * 1.34 - 0.67;
      const len = 155 + Math.sin(prog * Math.PI) * 175;
      const x0 = s * 48, y0 = -28 + k * 4.6;
      const x1 = s * (48 + Math.cos(a) * len);
      const y1 = y0 - Math.sin(a) * len;
      const tipX = x1 + s * 20, tipY = y1 - 14;

      // Curved feather contour
      const fPts = [
        [x0, y0],
        [x1, y1],
        [tipX, tipY],
        [x1 - s * 14, y1 + 16],
        [x0, y0 + 13]
      ];
      const fp = polyPath(fPts);
      c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d9aa52';
      c.fill(fp);

      // Feather central quill/shaft
      c.strokeStyle = alpha('#8c5a24', .6); c.lineWidth = 1.0;
      wob(c, [[x0, y0 + 6], [tipX - s * 4, tipY + 4]], 0.8, seed + k + (s === 1 ? 50 : 0));

      c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
      wob(c, fPts, 1.4, seed + 100 + k + (s === 1 ? 50 : 0), true);
    }
  }

  // 2. 8 Tail Feathers (Bulan 8 - Agustus)
  for (let k = 0; k < 8; k++) {
    const a = (k - 3.5) * 0.18;
    const len = 165 + Math.cos(a) * 30;
    const x0 = (k - 3.5) * 11, y0 = 105;
    const x1 = Math.sin(a) * len, y1 = y0 + Math.cos(a) * len;
    const tPts = [[x0 - 9, y0], [x1, y1], [x0 + 9, y0]];
    const tp = polyPath(tPts);
    c.fillStyle = '#c6943f'; c.fill(tp);
    // Tail quill
    c.strokeStyle = alpha('#8c5a24', .6); c.lineWidth = 1.0;
    wob(c, [[x0, y0], [x1, y1 - 8]], 0.8, seed + 150 + k);
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, tPts, 1.4, seed + 160 + k, true);
  }

  // 3. 19 Feathers at Base of Tail (Tahun 19xx)
  for (let k = -9; k <= 9; k++) {
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
    wob(c, [[k * 6.5, 86], [k * 7.5, 108]], 0.8, seed + 200 + k);
  }

  // 4. 45 Neck Feathers (Tahun xx45)
  for (let row = 0; row < 5; row++) {
    for (let col = -4; col <= 4; col++) {
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
      wob(c, [[col * 8.5, -52 + row * 7.5], [col * 8.5, -45 + row * 7.5]], 0.8, seed + 220 + row * 10 + col);
    }
  }

  // 5. Raptor Head Facing Right (Dexter) with Golden Crest
  const headPts = [
    [0, -100], [32, -95], [58, -86], [45, -68], [22, -52], [0, -52], [-28, -68], [-22, -95]
  ];
  const hp = polyPath(headPts);
  c.fillStyle = '#c6943f'; c.fill(hp);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  wob(c, headPts, 1.6, seed + 250, true);

  // Backward-Sweeping Crest
  wob(c, [[-6, -100], [6, -126], [22, -110], [35, -124], [32, -95]], 1.5, seed + 251);

  // Hooked Raptor Beak
  const beakPts = [[32, -88], [72, -78], [32, -72]];
  c.fillStyle = '#8c4a34'; c.fill(polyPath(beakPts));
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, beakPts, 1.2, seed + 252, true);

  // Piercing Raptor Eye
  c.fillStyle = '#f4d160';
  c.beginPath(); c.arc(28, -80, 4.5, 0, TAU); c.fill();
  c.fillStyle = '#1c1917';
  c.beginPath(); c.arc(28, -80, 2.2, 0, TAU); c.fill();

  // 6. Central Shield (Perisai Pancasila)
  const shieldPts = [[-58, -48], [58, -48], [55, 48], [0, 102], [-55, 48]];
  const sp = polyPath(shieldPts);
  c.fillStyle = '#faf6ee'; c.fill(sp);
  surface(c, sp, [-58, -48, 116, 150], { finish: 'ink', seed: seed + 260, density: .2, color: PAL.light });

  // Equator Line & Division Lines
  c.strokeStyle = '#1c1917'; c.lineWidth = 3.2;
  wob(c, [[0, -48], [0, 102]], 1.0, seed + 261);
  wob(c, [[-57, 16], [57, 16]], 1.0, seed + 262);

  // Red & White Heraldic Fields
  c.fillStyle = '#cc3333';
  c.fillRect(1, -47, 56, 62);  // top right
  c.fillRect(-54, 17, 54, 60); // bottom left

  // Sila 1: Bintang Emas di Pusat (Golden Star on Black Shield)
  const starShield = circPath(0, 16, 24);
  c.fillStyle = '#1c1917'; c.fill(starShield);
  aster(c, 0, 16, 5, 20, '#f4d160', seed + 265, 1);

  // Sila 2: Rantai Emas (Golden Chain)
  seedDot(c, 30, -16, 7, '#f4d160', null);

  // Sila 3: Pohon Beringin (Sacred Banyan Tree)
  plant(c, -28, 2, 22, 2, seed + 270, { leaf: '#4a614e', stem: '#1c1917' });

  // Sila 4: Kepala Banteng (Wild Bull Head)
  c.fillStyle = '#1c1917';
  c.beginPath(); c.arc(30, 48, 9, 0, TAU); c.fill();
  // Bull Horns
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[23, 44], [18, 36], [22, 30]], 0.8, seed + 275);
  wob(c, [[37, 44], [42, 36], [38, 30]], 0.8, seed + 276);

  // Sila 5: Padi dan Kapas (Rice & Cotton)
  seedDot(c, -30, 48, 6, '#f4d160', '#ffffff');

  // Shield Golden Rim
  c.strokeStyle = '#c6943f'; c.lineWidth = 3.6;
  wob(c, shieldPts, 1.8, seed + 280, true);

  // 7. Muscular Eagle Talons Gripping the White Ribbon
  const ribbonPts = [[-170, 110], [170, 110], [160, 142], [-160, 142]];
  const rp = polyPath(ribbonPts);
  c.fillStyle = '#faf6ee'; c.fill(rp);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, ribbonPts, 1.5, seed + 290, true);

  // Golden Talons
  for (const s of [-1, 1]) {
    const tx = s * 65, ty = 108;
    c.strokeStyle = '#c6943f'; c.lineWidth = 6;
    wob(c, [[tx - s * 10, ty - 15], [tx, ty]], 1.0, seed + 300 + s);
    // Sharp Black Claws wrapping over ribbon
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.8;
    for (let cl = -1; cl <= 1; cl++) {
      wob(c, [[tx + cl * 7, ty - 2], [tx + cl * 7 + s * 2, ty + 12]], 0.8, seed + 305 + cl);
    }
  }

  // Clear Inscription: BHINNEKA TUNGGAL IKA
  c.fillStyle = '#1c1917';
  c.font = 'bold 14px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('BHINNEKA TUNGGAL IKA', 0, 132);

  c.restore();
}

// ============================================================
// TEST TIMELINE
// ============================================================
const TIMELINE = [
  { name: 'tOrangutan', dur: 1.0, fn: (c) => { paper(c); drawOrangutanMasterpiece(c, CX, CY, 1.4, {}, 88); } },
  { name: 'tKomodo',    dur: 1.0, fn: (c) => { paper(c); drawKomodoMasterpiece(c, CX, CY, 1.45, { walk: 0.5, tongue: true }, 77); } },
  { name: 'tBromo',     dur: 1.0, fn: (c) => { paper(c); drawBromoMasterpiece(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tSubak',     dur: 1.0, fn: (c) => { paper(c); drawSubakMasterpiece(c, CX, CY, 1.0, 0, 66); } },
  { name: 'tPhinisi',   dur: 1.0, fn: (c) => { paper(c); drawPhinisiMasterpiece(c, CX, CY, 1.35, 0, 33); } },
  { name: 'tGaruda',    dur: 1.0, fn: (c) => { paper(c); drawGarudaMasterpiece(c, CX, CY, 1.5, 99); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_new_art.html', testHtml);
console.log('Written test_new_art.html');

// make_test_orangutan.mjs
// Museum-grade natural history field sketch of adult male Bornean Orangutan (Pongo pygmaeus)
// Seated in naturalistic pose in the rainforest canopy with wild orchids.
import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Orangutan Field Sketch</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

function drawOrangutanFieldSketch(c, cx, cy, scale = 1.35, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // ----------------------------------------------------
  // 1. DIAGONAL IRONWOOD TREE TRUNK & BRANCHES
  // ----------------------------------------------------
  // Main supporting bough
  const bPts = [
    [-460, 160], [-200, 140], [0, 150], [220, 135], [460, 110]
  ];
  c.strokeStyle = '#3e2a1e'; c.lineWidth = 42;
  wob(c, bPts, 2.0, seed + 1);
  c.strokeStyle = '#22150d'; c.lineWidth = 2.4;
  wob(c, bPts.map(([x, y]) => [x, y - 14]), 1.4, seed + 2);
  wob(c, bPts.map(([x, y]) => [x, y + 14]), 1.4, seed + 3);

  // Tree bark fissures
  c.strokeStyle = alpha('#1c1917', .4); c.lineWidth = 1.2;
  for (let bx = -420; bx < 440; bx += 30) {
    const by = 145 + (bx / 400) * -20;
    wob(c, [[bx, by - 12], [bx + 8, by + 12]], 0.8, seed + 5 + bx);
  }

  // Upper diagonal branch reaching into canopy
  const ubPts = [[-180, 130], [-260, -80], [-340, -260]];
  c.strokeStyle = '#3e2a1e'; c.lineWidth = 28;
  wob(c, ubPts, 1.8, seed + 10);

  // Lush Tropical Leaves (Ficus & Dipterocarp)
  for (const [lx, ly, rot, s] of [
    [-320, -180, 0.4, 1.2], [-280, -240, -0.3, 1.0], [-360, -90, 0.8, 1.1],
    [260, 60, -0.4, 1.3], [340, 80, 0.2, 1.1], [380, 20, -0.6, 1.2]
  ]) {
    c.save();
    c.translate(lx, ly);
    c.rotate(rot);
    c.scale(s, s);
    c.fillStyle = '#3a5838';
    c.beginPath();
    c.ellipse(0, 0, 45, 18, 0, 0, TAU);
    c.fill();
    // Leaf vein
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
    wob(c, [[-45, 0], [45, 0]], 0.8, seed + lx);
    wob(c, ellPts(0, 0, 45, 18, 0, 18), 1.0, seed + ly, true);
    c.restore();
  }

  // Indonesian Moon Orchid (Anggrek Bulan - Phalaenopsis amabilis) spray
  for (let o = 0; o < 3; o++) {
    const ox = 220 + o * 40, oy = -40 + o * 35;
    // White flower petals with yellow-gold labellum
    c.fillStyle = '#fbf9f4';
    c.beginPath(); c.ellipse(ox, oy - 12, 14, 10, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox - 14, oy + 4, 12, 9, -0.4, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox + 14, oy + 4, 12, 9, 0.4, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox - 9, oy + 15, 10, 7, 0.3, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox + 9, oy + 15, 10, 7, -0.3, 0, TAU); c.fill();
    // Golden lip
    c.fillStyle = '#c6943f';
    c.beginPath(); c.ellipse(ox, oy + 6, 6, 4, 0, 0, TAU); c.fill();
    c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.0;
    wob(c, ellPts(ox, oy - 12, 14, 10, 0, 12), 0.6, seed + o);
  }

  // ----------------------------------------------------
  // 2. SEATED ADULT MALE ORANGUTAN
  // ----------------------------------------------------
  // Hunched posture: back curves from left to right, seated heavily on the branch.
  // Left arm reaches diagonally up to grasp the climbing branch [-260, -80].
  // Right arm rests casually on the right knee/branch.

  // MASSIVE SHAGGY TORSO & HUNCHED SHOULDERS
  const torsoP = new Path2D();
  torsoP.moveTo(-75, -20);                          // left shoulder
  torsoP.bezierCurveTo(-125, 10, -145, 65, -135, 125);  // left flank
  torsoP.bezierCurveTo(-125, 165, -75, 185, -20, 180);  // belly resting near branch
  torsoP.bezierCurveTo(40, 180, 95, 160, 115, 120);     // right hip
  torsoP.bezierCurveTo(125, 65, 105, 10, 65, -20);      // right shoulder
  torsoP.bezierCurveTo(35, -45, -45, -45, -75, -20);    // heavy hunched neck
  torsoP.closePath();

  c.fillStyle = '#7a3418'; c.fill(torsoP);

  // Directional Shaggy Fur: Long flowing locks hanging down
  c.save();
  c.clip(torsoP);
  // Rich shadow under chin and belly
  c.fillStyle = '#441a0b';
  c.beginPath(); c.ellipse(0, 110, 85, 65, 0, 0, TAU); c.fill();

  // Naturalistic fur clumps (curves, varying lengths, natural gravity drape)
  c.strokeStyle = '#381408'; c.lineWidth = 1.5;
  for (let fx = -120; fx <= 100; fx += 8) {
    for (let fy = -10; fy < 170; fy += 18) {
      const strandLen = 32 + r() * 30;
      const strandAngle = Math.PI / 2 + (fx / 150) * 0.35 + (r() - .5) * 0.25;
      c.beginPath();
      c.moveTo(fx, fy);
      c.quadraticCurveTo(
        fx + Math.cos(strandAngle) * strandLen * 0.5 + (r() - .5) * 8,
        fy + Math.sin(strandAngle) * strandLen * 0.5,
        fx + Math.cos(strandAngle) * strandLen,
        fy + Math.sin(strandAngle) * strandLen
      );
      c.stroke();
    }
  }

  // Golden copper highlights on shoulder fur
  c.strokeStyle = alpha('#c86c28', .8); c.lineWidth = 1.2;
  for (let hx = -80; hx <= 70; hx += 10) {
    const hy = -15 + Math.abs(hx) * 0.2;
    wob(c, [[hx, hy], [hx + (hx > 0 ? 6 : -6), hy + 30]], 0.8, seed + 50 + hx);
  }
  c.restore();

  // Shaggy fur fringe spilling outside the torso outline
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.6;
  for (let sx = -135; sx <= 115; sx += 12) {
    if (Math.abs(sx) > 40) {
      const sy = 120 + Math.sin(sx * .05) * 40;
      wob(c, [[sx, sy], [sx + (sx > 0 ? 12 : -12), sy + 25 + r() * 15]], 1.0, seed + 80 + sx);
    }
  }

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(torsoP);

  // ----------------------------------------------------
  // 3. ARTICULATED ARMS IN NATURAL ASYMMETRICAL POSE
  // ----------------------------------------------------
  // LEFT ARM: Reaching up-left to grasp the upper diagonal branch
  const lArmOuter = [[-75, -20], [-140, -55], [-195, -100], [-230, -115]];
  const lArmInner = [[-45, -10], [-105, -45], [-160, -90], [-210, -110]];
  const lArmP = polyPath([...lArmOuter, ...[...lArmInner].reverse()]);
  c.fillStyle = '#7a3418'; c.fill(lArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, lArmOuter, 1.2, seed + 90);
  wob(c, lArmInner, 1.2, seed + 91);

  // Fur fringe hanging down from left forearm
  c.strokeStyle = '#3e170a'; c.lineWidth = 1.4;
  for (let i = 0; i < 7; i++) {
    const p = i / 6;
    const ax = lerp(-140, -210, p), ay = lerp(-55, -110, p);
    wob(c, [[ax, ay], [ax - 15, ay + 28]], 0.8, seed + 100 + i);
  }

  // Left Hand gripping upper branch at [-230, -115]
  c.fillStyle = '#220e06';
  c.beginPath(); c.ellipse(-230, -115, 14, 10, -0.4, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.2;
  for (let f = 0; f < 4; f++) {
    const hfx = -222 - f * 6, hfy = -110 - f * 4;
    wob(c, [[hfx, hfy], [hfx - 6, hfy - 14], [hfx - 14, hfy - 10]], 0.8, seed + 110 + f);
  }

  // RIGHT ARM: Resting relaxed on right knee/bough
  const rArmOuter = [[65, -20], [125, 25], [140, 95], [120, 145]];
  const rArmInner = [[45, -10], [95, 25], [110, 85], [95, 140]];
  const rArmP = polyPath([...rArmOuter, ...[...rArmInner].reverse()]);
  c.fillStyle = '#7a3418'; c.fill(rArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, rArmOuter, 1.2, seed + 120);
  wob(c, rArmInner, 1.2, seed + 121);

  // Right hand resting on bough at [120, 145]
  c.fillStyle = '#220e06';
  c.beginPath(); c.ellipse(120, 145, 15, 11, 0.2, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.0;
  for (let f = 0; f < 4; f++) {
    const rfx = 112 + f * 7, rfy = 145 + f * 3;
    wob(c, [[rfx, rfy], [rfx + 5, rfy + 14], [rfx + 10, rfy + 10]], 0.8, seed + 130 + f);
  }

  // ----------------------------------------------------
  // 4. LEGS BENT NATURALLY AROUND THE SUPPORT BOUGH
  // ----------------------------------------------------
  // Left Leg
  c.strokeStyle = '#1c1917'; c.lineWidth = 26;
  wob(c, [[-60, 150], [-105, 185], [-80, 205]], 1.2, seed + 140);
  c.strokeStyle = '#7a3418'; c.lineWidth = 20;
  wob(c, [[-60, 150], [-105, 185], [-80, 205]], 0.8, seed + 141);

  // Left grasping foot on branch
  c.fillStyle = '#220e06';
  c.beginPath(); c.ellipse(-80, 205, 14, 9, 0, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 3.6;
  for (let t = 0; t < 4; t++) {
    wob(c, [[-86 + t * 6, 205], [-84 + t * 6, 218]], 0.6, seed + 145 + t);
  }
  // Opposable big toe gripping under branch
  wob(c, [[-94, 205], [-102, 212]], 0.8, seed + 150);

  // Right Leg
  c.strokeStyle = '#1c1917'; c.lineWidth = 24;
  wob(c, [[50, 150], [85, 180], [65, 205]], 1.2, seed + 155);
  c.strokeStyle = '#7a3418'; c.lineWidth = 18;
  wob(c, [[50, 150], [85, 180], [65, 205]], 0.8, seed + 156);

  // Right foot gripping branch
  c.fillStyle = '#220e06';
  c.beginPath(); c.ellipse(65, 205, 13, 8, 0, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 3.6;
  for (let t = 0; t < 4; t++) {
    wob(c, [[58 + t * 5, 205], [60 + t * 5, 217]], 0.6, seed + 160 + t);
  }

  // ----------------------------------------------------
  // 5. MASTERPIECE HEAD & FACIAL DISC (Adult Flanged Male)
  // ----------------------------------------------------
  // Sagittal Crest / Crown
  const crestP = new Path2D();
  crestP.moveTo(-40, -55);
  crestP.quadraticCurveTo(0, -98, 40, -55);
  crestP.quadraticCurveTo(0, -45, -40, -55);
  crestP.closePath();
  c.fillStyle = '#8a3c1e'; c.fill(crestP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0; c.stroke(crestP);

  // Radiating crown fur
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.2;
  for (let a = -Math.PI * .82; a <= -Math.PI * .18; a += .09) {
    const x0 = Math.cos(a) * 32, y0 = -68 + Math.sin(a) * 20;
    const x1 = Math.cos(a) * 50, y1 = -68 + Math.sin(a) * 36;
    wob(c, [[x0, y0], [x1, y1]], 0.8, seed + 170 + (a * 10 | 0));
  }

  // Distinctive Adult Male Cheek Pads (Flanges / Bantalan Pipi)
  for (const s of [-1, 1]) {
    const flangePts = [
      [s * 32, -65],
      [s * 76, -48],
      [s * 85, -12],
      [s * 78, 24],
      [s * 50, 42],
      [s * 30, 24],
      [s * 28, -25]
    ];
    const fp = polyPath(flangePts);
    c.fillStyle = '#4e2012'; c.fill(fp);

    // Natural dermal wrinkles on cheek pads
    c.save(); c.clip(fp);
    c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.0;
    for (let ly = -55; ly <= 35; ly += 7) {
      c.beginPath();
      c.moveTo(s * 25, ly);
      c.quadraticCurveTo(s * 58, ly + 3, s * 88, ly - 2);
      c.stroke();
    }
    c.restore();

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, flangePts, 1.2, seed + 180 + s, true);
  }

  // Gular Pouch (Throat Sac) beneath chin
  const gularP = new Path2D();
  gularP.moveTo(-38, 15);
  gularP.bezierCurveTo(-42, 54, 42, 54, 38, 15);
  gularP.closePath();
  c.fillStyle = '#3c180c'; c.fill(gularP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0; c.stroke(gularP);
  // Throat fold wrinkles
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.0;
  wob(c, [[-25, 28], [0, 34], [25, 28]], 0.6, seed + 190);
  wob(c, [[-20, 40], [0, 45], [20, 40]], 0.6, seed + 191);

  // Bare Dark Facial Skin Disc
  const faceP = new Path2D();
  faceP.moveTo(-28, -52);
  faceP.bezierCurveTo(-34, -28, -32, 0, -24, 15);
  faceP.bezierCurveTo(-12, 22, 12, 22, 24, 15);
  faceP.bezierCurveTo(32, 0, 34, -28, 28, -52);
  faceP.bezierCurveTo(12, -58, -12, -58, -28, -52);
  faceP.closePath();

  c.fillStyle = '#261108'; c.fill(faceP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2; c.stroke(faceP);

  // Heavy Brow Ridge (Supraorbital Torus)
  c.strokeStyle = '#1c1917'; c.lineWidth = 3.2;
  wob(c, [[-24, -38], [-10, -42], [0, -41], [10, -42], [24, -38]], 0.8, seed + 200);

  // Soulful Primate Eyes (Wise, gentle, intelligent gaze)
  for (const ex of [-13, 13]) {
    const ey = -32;
    // Dark socket
    c.fillStyle = '#100502';
    c.beginPath(); c.ellipse(ex, ey, 6.0, 4.4, 0, 0, TAU); c.fill();
    // Warm amber iris
    c.fillStyle = '#b86828';
    c.beginPath(); c.arc(ex, ey, 3.2, 0, TAU); c.fill();
    // Black pupil
    c.fillStyle = '#000000';
    c.beginPath(); c.arc(ex, ey, 1.7, 0, TAU); c.fill();
    // White reflection catchlight
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(ex + 1.0, ey - 1.0, 0.8, 0, TAU); c.fill();

    // Eyelid creases
    c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.0;
    wob(c, [[ex - 5, ey - 5], [ex, ey - 6], [ex + 5, ey - 5]], 0.5, seed + 205 + ex);
    wob(c, [[ex - 5, ey + 5], [ex, ey + 6], [ex + 5, ey + 5]], 0.5, seed + 206 + ex);
  }

  // Broad Flattened Nose with upturned nostrils
  c.fillStyle = '#140603';
  c.beginPath(); c.ellipse(-6, -14, 3.6, 2.5, 0.35, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(6, -14, 3.6, 2.5, -0.35, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
  wob(c, [[-10, -17], [-6, -11], [0, -13], [6, -11], [10, -17]], 0.6, seed + 210);

  // Thoughtful Gentle Mouth & Muzzle
  wob(c, [[-14, -2], [-5, 0], [0, -1], [5, 0], [14, -2]], 0.8, seed + 215);
  wob(c, [[-10, 5], [0, 7], [10, 5]], 0.8, seed + 216);

  // Muzzle age wrinkles
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 0.9;
  wob(c, [[-18, -20], [-21, -6], [-15, 4]], 0.6, seed + 220);
  wob(c, [[18, -20], [21, -6], [15, 4]], 0.6, seed + 221);

  // Editorial Colophon Label
  c.fillStyle = '#1c1917';
  c.font = 'italic 16px "Georgia", Baskerville, serif';
  c.textAlign = 'left';
  c.fillText('Pongo pygmaeus (Bornean Orangutan · Adult Flanged Male)', -420, 360);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha('#1c1917', .65);
  c.fillText('NATURAL HISTORY FIELD ETCHING · PEAT-SWAMP CANOPY · TANJUNG PUTING', -420, 385);

  c.restore();
}

const TIMELINE = [
  { name: 'orangutan', dur: 1.0, fn: (c) => { paper(c); drawOrangutanFieldSketch(c, CX, CY - 30, 1.35, 55); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_orangutan.html', html);
console.log('Written test_orangutan.html');

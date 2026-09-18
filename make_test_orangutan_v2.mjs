// make_test_orangutan_v2.mjs
// Museum-grade natural history field study of an adult flanged male Bornean Orangutan (Pongo pygmaeus)
// Seated naturally in the rainforest canopy with authentic anatomy, cascading shaggy fur, and Moon Orchids.
import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Orangutan Masterpiece v2</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

function drawOrangutanMasterpieceV2(c, cx, cy, scale = 1.35, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // -----------------------------------------------------------
  // 1. MASSIVE MOSSY IRONWOOD TREE BOUGH & CANOPY BRANCHES
  // -----------------------------------------------------------
  // Main supporting bough crossing diagonally
  const boughPts = [
    [-460, 165], [-220, 145], [0, 150], [220, 135], [460, 110]
  ];
  // Thick core bough
  c.strokeStyle = '#3e2a1e'; c.lineWidth = 44;
  wob(c, boughPts, 2.0, seed + 1);

  // Upper diagonal climbing branch
  const climbBranch = [[-180, 135], [-260, -70], [-340, -250]];
  c.strokeStyle = '#3e2a1e'; c.lineWidth = 26;
  wob(c, climbBranch, 1.8, seed + 2);

  // Bark contour lines & fissures
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, boughPts.map(([x, y]) => [x, y - 16]), 1.4, seed + 3);
  wob(c, boughPts.map(([x, y]) => [x, y + 16]), 1.4, seed + 4);
  wob(c, climbBranch.map(([x, y]) => [x - 10, y]), 1.2, seed + 5);
  wob(c, climbBranch.map(([x, y]) => [x + 10, y]), 1.2, seed + 6);

  // Tree bark texture fissures
  c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.2;
  for (let bx = -420; bx < 440; bx += 28) {
    const by = 145 + (bx / 400) * -20;
    wob(c, [[bx, by - 12], [bx + 8, by + 12]], 0.8, seed + 10 + bx);
  }

  // Epiphytic green moss & lichens on bark
  c.fillStyle = '#557248';
  for (let mx = -380; mx < 380; mx += 36) {
    const my = 135 + (mx / 400) * -18;
    c.beginPath(); c.ellipse(mx, my - 12, 16, 6, 0, 0, TAU); c.fill();
  }

  // -----------------------------------------------------------
  // 2. RAINFOREST FOLIAGE & INDONESIAN MOON ORCHID SPRAY
  // -----------------------------------------------------------
  // Dipterocarp canopy leaves
  for (const [lx, ly, rot, s] of [
    [-330, -170, 0.4, 1.2], [-290, -230, -0.3, 1.0], [-370, -80, 0.8, 1.1],
    [260, 50, -0.4, 1.3], [340, 70, 0.2, 1.1], [390, 10, -0.6, 1.2]
  ]) {
    c.save();
    c.translate(lx, ly);
    c.rotate(rot);
    c.scale(s, s);
    c.fillStyle = '#3a5638';
    c.beginPath();
    c.ellipse(0, 0, 46, 18, 0, 0, TAU);
    c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.6;
    wob(c, [[-46, 0], [46, 0]], 0.8, seed + lx); // midrib vein
    wob(c, ellPts(0, 0, 46, 18, 0, 18), 1.0, seed + ly, true);
    c.restore();
  }

  // Wild Moon Orchid spray (Anggrek Bulan - Phalaenopsis amabilis)
  // White petals with golden-yellow labellum
  for (let o = 0; o < 3; o++) {
    const ox = 240 + o * 42, oy = -30 + o * 32;
    // Arching floral stem
    c.strokeStyle = '#4a614e'; c.lineWidth = 2.0;
    wob(c, [[ox - 20, oy + 20], [ox, oy]], 0.8, seed + 30 + o);

    // 5 Pure white petals
    c.fillStyle = '#fbf9f4';
    c.beginPath(); c.ellipse(ox, oy - 12, 15, 11, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox - 14, oy + 4, 13, 9, -0.4, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox + 14, oy + 4, 13, 9, 0.4, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox - 9, oy + 16, 11, 7, 0.3, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox + 9, oy + 16, 11, 7, -0.3, 0, TAU); c.fill();
    // Golden labellum / lip
    c.fillStyle = '#c6943f';
    c.beginPath(); c.ellipse(ox, oy + 6, 6, 4, 0, 0, TAU); c.fill();
    c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.0;
    wob(c, ellPts(ox, oy - 12, 15, 11, 0, 12), 0.6, seed + o);
  }

  // -----------------------------------------------------------
  // 3. SEATED ADULT MALE BORNEAN ORANGUTAN
  // -----------------------------------------------------------
  // Natural asymmetrical seated pose:
  // Hunched pear-shaped torso resting firmly on the bough.
  // Left arm reaches diagonally upward to grip the climbing branch.
  // Right arm rests relaxed across the right knee/bough.
  // Cascading shaggy cinnamon-rust hair draping naturally with gravity.

  // TORSO SILHOUETTE (Hunched, conical ape posture)
  const torsoP = new Path2D();
  torsoP.moveTo(-70, -25);                          // left hunched shoulder
  torsoP.bezierCurveTo(-125, 5, -145, 65, -135, 125);  // shaggy left flank
  torsoP.bezierCurveTo(-125, 168, -75, 185, -15, 180); // heavy belly seated on bough
  torsoP.bezierCurveTo(45, 180, 95, 160, 115, 120);    // right flank
  torsoP.bezierCurveTo(125, 65, 105, 5, 65, -25);      // right hunched shoulder
  torsoP.bezierCurveTo(35, -48, -45, -48, -70, -25);   // thick muscular neck
  torsoP.closePath();

  c.fillStyle = '#7a3418'; c.fill(torsoP);

  // Cascading Fur Texture: Individual directional hair locks draping with gravity
  c.save();
  c.clip(torsoP);
  // Deep shadow under chin and in belly hollow
  c.fillStyle = '#421a0a';
  c.beginPath(); c.ellipse(0, 110, 85, 65, 0, 0, TAU); c.fill();

  // Fine directional fur strokes hanging down
  c.strokeStyle = '#381408'; c.lineWidth = 1.5;
  for (let fx = -120; fx <= 100; fx += 8) {
    for (let fy = -15; fy < 170; fy += 18) {
      const strandLen = 32 + r() * 28;
      const strandAngle = Math.PI / 2 + (fx / 160) * 0.35 + (r() - .5) * 0.25;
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

  // Golden copper highlights on shoulder & flank fur
  c.strokeStyle = alpha('#c86c28', .75); c.lineWidth = 1.2;
  for (let hx = -80; hx <= 70; hx += 10) {
    const hy = -18 + Math.abs(hx) * 0.22;
    wob(c, [[hx, hy], [hx + (hx > 0 ? 6 : -6), hy + 32]], 0.8, seed + 50 + hx);
  }
  c.restore();

  // Shaggy fur locks spilling outside the torso silhouette
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.8;
  for (let sx = -135; sx <= 115; sx += 12) {
    if (Math.abs(sx) > 35) {
      const sy = 120 + Math.sin(sx * .05) * 40;
      wob(c, [[sx, sy], [sx + (sx > 0 ? 14 : -14), sy + 26 + r() * 14]], 1.0, seed + 80 + sx);
    }
  }

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(torsoP);

  // -----------------------------------------------------------
  // 4. ARTICULATED ASYMMETRICAL ARMS & HANDS
  // -----------------------------------------------------------
  // LEFT ARM: Reaching up-left to grasp the diagonal climbing branch
  const lArmOuter = [[-70, -25], [-135, -60], [-190, -105], [-230, -118]];
  const lArmInner = [[-42, -15], [-100, -50], [-155, -95], [-210, -112]];
  const lArmP = polyPath([...lArmOuter, ...[...lArmInner].reverse()]);
  c.fillStyle = '#7a3418'; c.fill(lArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, lArmOuter, 1.2, seed + 90);
  wob(c, lArmInner, 1.2, seed + 91);

  // Long shaggy fur fringe hanging from left forearm
  c.strokeStyle = '#3e170a'; c.lineWidth = 1.5;
  for (let i = 0; i < 7; i++) {
    const p = i / 6;
    const ax = lerp(-135, -210, p), ay = lerp(-60, -112, p);
    wob(c, [[ax, ay], [ax - 16, ay + 30]], 0.8, seed + 100 + i);
  }

  // Left Hand gripping climbing branch at [-230, -118]
  c.fillStyle = '#1c100a';
  c.beginPath(); c.ellipse(-230, -118, 14, 10, -0.4, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.2;
  for (let f = 0; f < 4; f++) {
    const hfx = -222 - f * 6, hfy = -112 - f * 4;
    wob(c, [[hfx, hfy], [hfx - 7, hfy - 14], [hfx - 15, hfy - 10]], 0.8, seed + 110 + f);
  }

  // RIGHT ARM: Resting naturally on right knee/bough
  const rArmOuter = [[65, -25], [125, 20], [140, 90], [120, 142]];
  const rArmInner = [[45, -15], [95, 20], [110, 80], [95, 138]];
  const rArmP = polyPath([...rArmOuter, ...[...rArmInner].reverse()]);
  c.fillStyle = '#7a3418'; c.fill(rArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, rArmOuter, 1.2, seed + 120);
  wob(c, rArmInner, 1.2, seed + 121);

  // Right hand resting on bough at [120, 142]
  c.fillStyle = '#1c100a';
  c.beginPath(); c.ellipse(120, 142, 15, 11, 0.2, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.0;
  for (let f = 0; f < 4; f++) {
    const rfx = 112 + f * 7, rfy = 142 + f * 3;
    wob(c, [[rfx, rfy], [rfx + 5, rfy + 14], [rfx + 11, rfy + 10]], 0.8, seed + 130 + f);
  }

  // Bowed legs tucked under torso
  wob(c, [[-50, 175], [-65, 205], [-50, 220]], 2.4, seed + 140);
  wob(c, [[45, 175], [60, 205], [50, 220]], 2.4, seed + 141);

  // -----------------------------------------------------------
  // 5. REGAL ADULT FLANGED HEAD & FACE
  // -----------------------------------------------------------
  // Crown with peaked sagittal crest and flowing long hair
  const headP = new Path2D();
  headP.moveTo(0, -95);
  headP.bezierCurveTo(36, -92, 54, -76, 58, -52);
  headP.bezierCurveTo(60, -32, 42, -14, 0, -12);
  headP.bezierCurveTo(-42, -14, -60, -32, -58, -52);
  headP.bezierCurveTo(-54, -76, -36, -92, 0, -95);
  headP.closePath();

  c.fillStyle = '#7a3418'; c.fill(headP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(headP);

  // Peaked hair on sagittal crest radiating outward
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.4;
  for (let a = -Math.PI * 0.85; a <= -Math.PI * 0.15; a += 0.12) {
    const hx0 = Math.cos(a) * 38, hy0 = -60 + Math.sin(a) * 35;
    const hx1 = Math.cos(a) * (52 + r() * 12), hy1 = -60 + Math.sin(a) * (48 + r() * 12);
    wob(c, [[hx0, hy0], [hx1, hy1]], 0.8, seed + 150 + (a * 10 | 0));
  }

  // Crescent-Shaped Cheek Flanges (Bantal Pipi - Distinctive Adult Male Trait!)
  for (const s of [-1, 1]) {
    const flangeP = new Path2D();
    flangeP.moveTo(s * 26, -75);
    flangeP.bezierCurveTo(s * 68, -58, s * 72, -18, s * 30, 2);
    flangeP.bezierCurveTo(s * 22, -12, s * 22, -60, s * 26, -75);
    flangeP.closePath();

    c.fillStyle = '#4a2012'; c.fill(flangeP);
    // Fibrous texture of cheek pad
    c.save(); c.clip(flangeP);
    c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.0;
    for (let py = -70; py < 0; py += 6) {
      wob(c, [[s * 24, py], [s * 66, py + 8]], 0.8, seed + 160 + py + s);
    }
    c.restore();

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
    c.stroke(flangeP);
  }

  // Bare Leathery Facial Disc
  const faceDisc = new Path2D();
  faceDisc.moveTo(0, -72);
  faceDisc.bezierCurveTo(24, -72, 32, -58, 30, -38);
  faceDisc.bezierCurveTo(28, -18, 18, -4, 0, -2);
  faceDisc.bezierCurveTo(-18, -4, -28, -18, -30, -38);
  faceDisc.bezierCurveTo(-32, -58, -24, -72, 0, -72);
  faceDisc.closePath();

  c.fillStyle = '#220e06'; c.fill(faceDisc);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
  c.stroke(faceDisc);

  // Intelligent, Gentle Deep-Set Eyes
  for (const s of [-1, 1]) {
    const eyeX = s * 12, eyeY = -48;
    // Eye socket shadow
    c.fillStyle = '#140602';
    c.beginPath(); c.ellipse(eyeX, eyeY, 7, 5, 0, 0, TAU); c.fill();
    // Warm amber iris
    c.fillStyle = '#d9822b';
    c.beginPath(); c.arc(eyeX, eyeY, 3.8, 0, TAU); c.fill();
    // Dark pupil
    c.fillStyle = '#0a0402';
    c.beginPath(); c.arc(eyeX, eyeY, 2.0, 0, TAU); c.fill();
    // Catchlight
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(eyeX + 1.0, eyeY - 1.0, 0.8, 0, TAU); c.fill();
  }

  // Thoughtful Brow Wrinkles
  c.strokeStyle = alpha('#421e10', .8); c.lineWidth = 1.2;
  wob(c, [[-16, -58], [16, -58]], 0.6, seed + 170);
  wob(c, [[-12, -63], [12, -63]], 0.6, seed + 171);

  // Flat Broad Ape Nose & Nostrils
  c.fillStyle = '#110502';
  c.beginPath(); c.ellipse(-6, -34, 3.2, 2.2, 0.3, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(6, -34, 3.2, 2.2, -0.3, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
  wob(c, [[-10, -36], [-6, -30], [0, -32], [6, -30], [10, -36]], 0.6, seed + 175);

  // Expressive Gentle Mouth with slight lower lip protrusion
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, [[-14, -18], [-4, -16], [0, -17], [4, -16], [14, -18]], 0.8, seed + 180);
  wob(c, [[-10, -11], [0, -9], [10, -11]], 0.8, seed + 181); // lower lip crease

  // Hanging Laryngeal Throat Pouch under chin
  const pouchP = new Path2D();
  pouchP.moveTo(-25, 0);
  pouchP.bezierCurveTo(-20, 26, 20, 26, 25, 0);
  pouchP.closePath();
  c.fillStyle = '#421a0a'; c.fill(pouchP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  c.stroke(pouchP);

  // Field sketch taxonomy caption
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 6 — Pongo pygmaeus (Adult flanged male)', 0, 260);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('NATURAL HISTORY FIELD SURVEY · TANJUNG PUTING, CENTRAL BORNEO', 0, 282);
  c.restore();

  c.restore();
}

const TIMELINE = [
  { name: 'orangutanV2', dur: 1.0, fn: (c) => { paper(c); drawOrangutanMasterpieceV2(c, CX, CY, 1.4, 55); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_orangutan_v2.html', html);
console.log('Written test_orangutan_v2.html');

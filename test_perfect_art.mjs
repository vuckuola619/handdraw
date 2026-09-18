// test_perfect_art.mjs
// Museum-grade, authentic Anthropic editorial field etchings for Orangutan, Komodo, Caldera, Phinisi, and Subak.
import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Anthropic Masterpiece Field Studies</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

// ============================================================
// 1. ADULT MALE BORNEAN ORANGUTAN (Pongo pygmaeus)
// ============================================================
// Seated peacefully on a massive weathered rainforest bough.
// Heavy hunched shoulders, magnificent cascading cinnamon-rust fur,
// adult cheek flanges (bantal pipi), gentle soulful eyes,
// articulated grasping hands & feet resting naturally on the bough.
function drawOrangutanPerfect(c, cx, cy, scale = 1.35, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Massive Mossy Ironwood Tree Bough
  const boughPts = [[-480, 160], [-220, 145], [0, 150], [220, 138], [480, 115]];
  c.strokeStyle = '#3e2a1e'; c.lineWidth = 44;
  wob(c, boughPts, 2.0, seed + 1);

  // Climbing liana branch on left
  const liana = [[-240, 145], [-310, -20], [-360, -220]];
  c.strokeStyle = '#4a3324'; c.lineWidth = 20;
  wob(c, liana, 1.8, seed + 2);

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, boughPts.map(([x, y]) => [x, y - 16]), 1.4, seed + 3);
  wob(c, boughPts.map(([x, y]) => [x, y + 16]), 1.4, seed + 4);
  wob(c, liana.map(([x, y]) => [x - 8, y]), 1.2, seed + 5);
  wob(c, liana.map(([x, y]) => [x + 8, y]), 1.2, seed + 6);

  // Organic moss & lichen washes (not peas!)
  c.fillStyle = alpha('#527248', .45);
  for (let mx = -400; mx < 400; mx += 80) {
    const my = 145 + (mx / 400) * -18;
    c.beginPath();
    c.ellipse(mx + (r() - .5) * 20, my - 12, 35 + r() * 20, 9 + r() * 4, (r() - .5) * .2, 0, TAU);
    c.fill();
  }

  // 2. Rainforest Canopy Leaves & Wild Moon Orchids
  for (const [lx, ly, rot, s] of [
    [-340, -140, 0.4, 1.2], [-300, -200, -0.3, 1.0], [-380, -60, 0.8, 1.1],
    [260, 50, -0.4, 1.3], [340, 70, 0.2, 1.1], [390, 10, -0.6, 1.2]
  ]) {
    c.save();
    c.translate(lx, ly);
    c.rotate(rot);
    c.scale(s, s);
    c.fillStyle = '#3a5638';
    c.beginPath(); c.ellipse(0, 0, 46, 18, 0, 0, TAU); c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.6;
    wob(c, [[-46, 0], [46, 0]], 0.8, seed + lx);
    wob(c, ellPts(0, 0, 46, 18, 0, 18), 1.0, seed + ly, true);
    c.restore();
  }

  // Wild Moon Orchid spray (Anggrek Bulan)
  for (let o = 0; o < 3; o++) {
    const ox = 240 + o * 42, oy = -30 + o * 32;
    c.strokeStyle = '#4a614e'; c.lineWidth = 2.0;
    wob(c, [[ox - 20, oy + 20], [ox, oy]], 0.8, seed + 30 + o);

    c.fillStyle = '#fbf9f4';
    c.beginPath(); c.ellipse(ox, oy - 12, 15, 11, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox - 14, oy + 4, 13, 9, -0.4, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox + 14, oy + 4, 13, 9, 0.4, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox - 9, oy + 16, 11, 7, 0.3, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(ox + 9, oy + 16, 11, 7, -0.3, 0, TAU); c.fill();
    c.fillStyle = '#c6943f';
    c.beginPath(); c.ellipse(ox, oy + 6, 6, 4, 0, 0, TAU); c.fill();
    c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.0;
    wob(c, ellPts(ox, oy - 12, 15, 11, 0, 12), 0.6, seed + o);
  }

  // 3. Realistic Ape Torso Silhouette (Hunched, conical, heavy draped body)
  const torsoP = new Path2D();
  torsoP.moveTo(-80, -25);                          // left shoulder
  torsoP.bezierCurveTo(-145, 15, -165, 80, -150, 135); // heavy shaggy left flank
  torsoP.bezierCurveTo(-135, 175, -85, 190, -10, 185); // belly resting on bough
  torsoP.bezierCurveTo(55, 185, 115, 170, 135, 130);   // right flank
  torsoP.bezierCurveTo(145, 75, 120, 15, 75, -25);     // right shoulder
  torsoP.bezierCurveTo(40, -50, -45, -50, -80, -25);   // thick nape
  torsoP.closePath();

  c.fillStyle = '#7a3418'; c.fill(torsoP);

  // Cascading Fur Texture: Individual curved locks of long hair draping naturally
  c.save();
  c.clip(torsoP);
  c.fillStyle = '#3e170a';
  c.beginPath(); c.ellipse(0, 115, 95, 70, 0, 0, TAU); c.fill();

  // Directional fur strokes flowing downward
  c.strokeStyle = '#321206'; c.lineWidth = 1.6;
  for (let fx = -140; fx <= 125; fx += 9) {
    for (let fy = -20; fy < 175; fy += 20) {
      const strandLen = 34 + r() * 30;
      const strandAngle = Math.PI / 2 + (fx / 160) * 0.35 + (r() - .5) * 0.2;
      c.beginPath();
      c.moveTo(fx, fy);
      c.quadraticCurveTo(
        fx + Math.cos(strandAngle) * strandLen * 0.5,
        fy + Math.sin(strandAngle) * strandLen * 0.5,
        fx + Math.cos(strandAngle) * strandLen,
        fy + Math.sin(strandAngle) * strandLen
      );
      c.stroke();
    }
  }

  // Golden copper highlights on shoulder fur
  c.strokeStyle = alpha('#c86c28', .75); c.lineWidth = 1.2;
  for (let hx = -85; hx <= 75; hx += 10) {
    const hy = -20 + Math.abs(hx) * 0.22;
    wob(c, [[hx, hy], [hx + (hx > 0 ? 6 : -6), hy + 32]], 0.8, seed + 50 + hx);
  }
  c.restore();

  // Natural shaggy fringe spilling outside the torso outline
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.8;
  for (let sx = -150; sx <= 135; sx += 12) {
    if (Math.abs(sx) > 35) {
      const sy = 125 + Math.sin(sx * .05) * 45;
      wob(c, [[sx, sy], [sx + (sx > 0 ? 14 : -14), sy + 28 + r() * 16]], 1.0, seed + 80 + sx);
    }
  }
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(torsoP);

  // 4. Natural Relaxed Arms & Grasping Hands
  // LEFT ARM: Reaches naturally to grip the climbing liana at [-240, 45]
  const lArmP = new Path2D();
  lArmP.moveTo(-80, -25);
  lArmP.bezierCurveTo(-140, -5, -195, 15, -235, 45); // curved bicep & forearm
  lArmP.lineTo(-220, 62);
  lArmP.bezierCurveTo(-170, 35, -115, 12, -45, -15);
  lArmP.closePath();
  c.fillStyle = '#7a3418'; c.fill(lArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.stroke(lArmP);

  // Left hand gripping the liana at [-235, 45]
  c.fillStyle = '#1c100a';
  c.beginPath(); c.ellipse(-235, 45, 15, 12, 0.4, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.0;
  for (let f = 0; f < 4; f++) {
    const hfx = -230 - f * 5, hfy = 40 + f * 5;
    wob(c, [[hfx, hfy], [hfx - 12, hfy + 4], [hfx - 16, hfy - 4]], 0.8, seed + 110 + f);
  }

  // RIGHT ARM: Resting heavily on right thigh and bough at [135, 135]
  const rArmP = new Path2D();
  rArmP.moveTo(75, -25);
  rArmP.bezierCurveTo(135, 15, 155, 75, 140, 130);
  rArmP.lineTo(110, 132);
  rArmP.bezierCurveTo(120, 80, 105, 25, 45, -15);
  rArmP.closePath();
  c.fillStyle = '#7a3418'; c.fill(rArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.stroke(rArmP);

  // Right hand resting on bough at [130, 135]
  c.fillStyle = '#1c100a';
  c.beginPath(); c.ellipse(130, 135, 16, 12, 0.2, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.0;
  for (let f = 0; f < 4; f++) {
    const rfx = 122 + f * 7, rfy = 135 + f * 3;
    wob(c, [[rfx, rfy], [rfx + 5, rfy + 14], [rfx + 11, rfy + 10]], 0.8, seed + 130 + f);
  }

  // Grasping feet firmly wrapped around the bough
  for (const [ftX, ftY, s] of [[-65, 168, -1], [55, 162, 1]]) {
    c.fillStyle = '#1c100a';
    c.beginPath(); c.ellipse(ftX, ftY, 17, 12, s * 0.25, 0, TAU); c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 3.6;
    for (let t = 0; t < 4; t++) {
      const tx = ftX + s * (t * 6 - 8), ty = ftY + 6;
      wob(c, [[tx, ty], [tx + s * 4, ty + 12], [tx + s * 2, ty + 16]], 0.8, seed + 140 + t + s);
    }
  }

  // 5. Adult Male Flanged Head & Face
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

  // Crown hair radiating
  c.strokeStyle = '#4e1e0c'; c.lineWidth = 1.4;
  for (let a = -Math.PI * 0.85; a <= -Math.PI * 0.15; a += 0.12) {
    const hx0 = Math.cos(a) * 38, hy0 = -60 + Math.sin(a) * 35;
    const hx1 = Math.cos(a) * (52 + r() * 12), hy1 = -60 + Math.sin(a) * (48 + r() * 12);
    wob(c, [[hx0, hy0], [hx1, hy1]], 0.8, seed + 150 + (a * 10 | 0));
  }

  // Cheek Flanges (Bantal Pipi)
  for (const s of [-1, 1]) {
    const flangeP = new Path2D();
    flangeP.moveTo(s * 26, -75);
    flangeP.bezierCurveTo(s * 68, -58, s * 72, -18, s * 30, 2);
    flangeP.bezierCurveTo(s * 22, -12, s * 22, -60, s * 26, -75);
    flangeP.closePath();

    c.fillStyle = '#4a2012'; c.fill(flangeP);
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

  // Soulful amber eyes
  for (const s of [-1, 1]) {
    const eyeX = s * 12, eyeY = -48;
    c.fillStyle = '#140602';
    c.beginPath(); c.ellipse(eyeX, eyeY, 7, 5, 0, 0, TAU); c.fill();
    c.fillStyle = '#d9822b';
    c.beginPath(); c.arc(eyeX, eyeY, 3.8, 0, TAU); c.fill();
    c.fillStyle = '#0a0402';
    c.beginPath(); c.arc(eyeX, eyeY, 2.0, 0, TAU); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(eyeX + 1.0, eyeY - 1.0, 0.8, 0, TAU); c.fill();
  }

  c.strokeStyle = alpha('#421e10', .8); c.lineWidth = 1.2;
  wob(c, [[-16, -58], [16, -58]], 0.6, seed + 170);

  // Nose & gentle mouth
  c.fillStyle = '#110502';
  c.beginPath(); c.ellipse(-6, -34, 3.2, 2.2, 0.3, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(6, -34, 3.2, 2.2, -0.3, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
  wob(c, [[-10, -36], [-6, -30], [0, -32], [6, -30], [10, -36]], 0.6, seed + 175);

  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, [[-14, -18], [-4, -16], [0, -17], [4, -16], [14, -18]], 0.8, seed + 180);
  wob(c, [[-10, -11], [0, -9], [10, -11]], 0.8, seed + 181);

  // Throat pouch
  const pouchP = new Path2D();
  pouchP.moveTo(-25, 0);
  pouchP.bezierCurveTo(-20, 26, 20, 26, 25, 0);
  pouchP.closePath();
  c.fillStyle = '#421a0a'; c.fill(pouchP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  c.stroke(pouchP);

  // Taxonomy caption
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

// ============================================================
// 2. ANATOMICAL KOMODO MONITOR LIZARD (Varanus komodoensis)
// ============================================================
// True physical anatomy: low sprawling reptilian gait, muscular thighs,
// smooth organic leg joints (no black rings!), 5 curved articulated claws,
// heavy muscular neck with gular folds, long S-curved tail, osteoderm stippling.
function drawKomodoPerfect(c, cx, cy, scale = 1.4, pose = {}, seed = 77) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);
  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 16;
  const phB = Math.sin(walk * TAU + Math.PI) * 16;

  // Ground shadow
  c.fillStyle = alpha('#1c1917', .15);
  c.beginPath();
  c.ellipse(20, 118, 340, 18, 0, 0, TAU);
  c.fill();

  // Tail (Thick muscular base tapering gracefully)
  const tail = new Path2D();
  tail.moveTo(-120, 24);
  tail.bezierCurveTo(-200, 22 + phF * .5, -280, 10 + phB * .7, -360, 25 + phF);
  tail.bezierCurveTo(-410, 36 + phF, -460, 48 + phB, -510, 56 + phB);
  tail.bezierCurveTo(-450, 72 + phB, -390, 62 + phF, -330, 50 + phB);
  tail.bezierCurveTo(-260, 54, -190, 48, -120, 42);
  tail.closePath();

  c.fillStyle = '#3a4435'; c.fill(tail);
  surface(c, tail, [-510, 10, 400, 70], { finish: 'ink', seed: seed + 1, density: .35, color: '#222b1f' });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(tail);

  // Caudal spine ridge
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.4;
  wob(c, [
    [-120, 24], [-200, 22 + phF * .5], [-280, 10 + phB * .7], [-360, 25 + phF], [-500, 55 + phB]
  ], 1.2, seed + 2);

  // Organic Muscular Limbs (Smooth contours, natural scaly feet, NO black rings!)
  function drawLizardLimb(hx, hy, kx, ky, fx, fy, dir, isForeground, sId) {
    const limbP = new Path2D();
    const wThigh = isForeground ? 24 : 18;
    const wShin = isForeground ? 16 : 12;

    limbP.moveTo(hx - wThigh * 0.5, hy);
    limbP.quadraticCurveTo(kx - wThigh * 0.5, ky - 6, fx - wShin * 0.5, fy);
    limbP.lineTo(fx + wShin * 0.5, fy);
    limbP.quadraticCurveTo(kx + wThigh * 0.5, ky + 6, hx + wThigh * 0.5, hy);
    limbP.closePath();

    c.fillStyle = isForeground ? '#354030' : '#283224';
    c.fill(limbP);
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    c.stroke(limbP);

    // 5 Articulated toes spreading naturally on the ground
    const dLens = [10, 16, 24, 30, 18];
    for (let d = 0; d < 5; d++) {
      const dLen = dLens[d] * (isForeground ? 1.0 : 0.75);
      const angle = (d - 2) * 0.25 + (dir > 0 ? 0.35 : -0.35);
      const bx = fx + (d - 2) * (isForeground ? 4.0 : 3.0);
      const by = fy + 2;
      const kx = bx + Math.sin(angle) * dLen * 0.55 + dir * 5;
      const ky = by + Math.cos(angle) * dLen * 0.4 + 4;
      const tx = kx + Math.sin(angle) * dLen * 0.45 + dir * 5;
      const ty = ky + Math.cos(angle) * dLen * 0.6 + 5;

      c.strokeStyle = isForeground ? '#242e20' : '#1c2419';
      c.lineWidth = isForeground ? 3.0 : 2.0;
      c.beginPath(); c.moveTo(bx, by); c.lineTo(kx, ky); c.lineTo(tx, ty); c.stroke();

      c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
      wob(c, [[bx, by], [kx, ky], [tx, ty]], 0.5, sId + 10 + d);

      // Sharp curved black claw
      c.fillStyle = '#0a0a0a';
      const clawP = new Path2D();
      clawP.moveTo(kx, ky);
      clawP.quadraticCurveTo(tx + dir * 4, ty + 2, tx + dir * 7, ty + 6);
      clawP.quadraticCurveTo(tx + dir * 2, ty + 7, kx - dir * 2, ky + 3);
      clawP.closePath();
      c.fill(clawP);
    }
  }

  // Background Limbs
  drawLizardLimb(-110, 32, -155, 62 + phF, -185, 108, -1, false, seed + 10);
  drawLizardLimb(75, 30, 45, 60 + phB, 32, 108, 1, false, seed + 20);

  // Massive Torso
  const torso = new Path2D();
  torso.moveTo(115, 12);
  torso.bezierCurveTo(70, -12, -20, -16, -95, 2);
  torso.bezierCurveTo(-140, 10, -155, 32, -145, 52);
  torso.bezierCurveTo(-110, 68, -40, 74, 30, 65);
  torso.bezierCurveTo(85, 58, 125, 45, 135, 28);
  torso.bezierCurveTo(135, 20, 128, 14, 115, 12);
  torso.closePath();

  c.fillStyle = '#3a4435'; c.fill(torso);
  surface(c, torso, [-155, -16, 290, 90], { finish: 'ink', seed: seed + 30, density: .52, color: '#1f261c' });

  // Loose skin folds on flanks
  c.save();
  c.clip(torso);
  c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.4;
  for (let fx = -90; fx <= 70; fx += 24) {
    const bend = Math.sin((fx + 90) / 160 * Math.PI) * 12;
    wob(c, [[fx, 0], [fx + 8 + bend, 35], [fx + bend * .5, 65]], 1.2, seed + 40 + fx);
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(torso);

  // Foreground Limbs
  drawLizardLimb(-85, 40, -50, 68 + phB, -35, 112, 1, true, seed + 50);
  drawLizardLimb(115, 36, 165, 66 + phF, 195, 112, -1, true, seed + 60);

  // Head & Neck (Integrated smooth contour, no artificial neck line!)
  const headP = new Path2D();
  headP.moveTo(115, 12);
  headP.bezierCurveTo(155, 0, 195, -8, 235, -4);
  headP.bezierCurveTo(265, -2, 285, 6, 305, 18);
  headP.bezierCurveTo(308, 26, 298, 32, 282, 34);
  headP.bezierCurveTo(240, 42, 190, 48, 145, 52);
  headP.bezierCurveTo(120, 56, 105, 48, 100, 36);
  headP.closePath();

  c.fillStyle = '#3f4a3a'; c.fill(headP);
  surface(c, headP, [100, -8, 210, 65], { finish: 'ink', seed: seed + 70, density: .45, color: '#20281e' });

  // Loose hanging gular dewlap folds underneath throat
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.6;
  for (let gx = 135; gx < 230; gx += 18) {
    wob(c, [[gx, 15], [gx + 8, 48]], 1.0, seed + 75 + gx);
  }

  // Temporal bone ridge & mouth cleft
  wob(c, [[200, 2], [245, 4], [285, 18], [298, 24]], 0.8, seed + 80);
  wob(c, [[225, 24], [260, 26], [290, 28]], 0.8, seed + 81);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(headP);

  // Nostril pit
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(290, 14, 3.5, 2.0, -0.3, 0, TAU); c.fill();

  // Watchful amber eye with vertical pupil
  const eyeX = 242, eyeY = 6;
  c.fillStyle = '#e5b342';
  c.beginPath(); c.arc(eyeX, eyeY, 5.0, 0, TAU); c.fill();
  c.fillStyle = '#1c1917';
  c.fillRect(eyeX - 1.0, eyeY - 4.5, 2.0, 9.0);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[eyeX - 8, eyeY - 4], [eyeX, eyeY - 7], [eyeX + 8, eyeY - 4]], 0.6, seed + 85);

  // Long forked yellow tongue
  if (pose.tongue !== false) {
    const tBaseX = 300, tBaseY = 25;
    const tMidX = 360, tMidY = 24 + Math.sin(walk * 16) * 6;
    c.strokeStyle = '#e29b38'; c.lineWidth = 3.2;
    wob(c, [[tBaseX, tBaseY], [tMidX, tMidY]], 0.8, seed + 90);
    c.lineWidth = 2.2;
    wob(c, [[tMidX, tMidY], [tMidX + 30, tMidY - 12], [tMidX + 45, tMidY - 8]], 0.8, seed + 91);
    wob(c, [[tMidX, tMidY], [tMidX + 30, tMidY + 12], [tMidX + 45, tMidY + 8]], 0.8, seed + 92);
  }

  // Caption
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
// 3. PANORAMIC GEOLOGICAL ETCHING: CALDERA TENGGER (Bromo & Batok)
// ============================================================
function drawCalderaPerfect(c, cx, cy, scale = 1, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Distant Ancient Caldera Ridge (Mount Bromo sits inside this huge caldera)
  const ridge = [
    [-960, 40], [-680, 0], [-380, 30], [-100, -10], [250, 40], [600, -15], [960, 20]
  ];
  c.strokeStyle = alpha('#1c1917', .35); c.lineWidth = 1.6;
  wob(c, ridge, 2.0, seed + 1);

  // 2. Mount Semeru (Mahameru - 3,676 m) towering in distant right
  const smX = 420, smBaseY = 160, smPeakY = -240, smHalfW = 280;
  const semeruP = new Path2D();
  semeruP.moveTo(smX - smHalfW, smBaseY);
  semeruP.bezierCurveTo(smX - smHalfW * .6, smBaseY - 120, smX - 80, smPeakY + 40, smX - 25, smPeakY);
  semeruP.lineTo(smX + 25, smPeakY);
  semeruP.bezierCurveTo(smX + 80, smPeakY + 40, smX + smHalfW * .6, smBaseY - 120, smX + smHalfW, smBaseY);
  semeruP.closePath();

  c.fillStyle = '#3a4854'; c.fill(semeruP);
  surface(c, semeruP, [smX - smHalfW, smPeakY, smHalfW * 2, smBaseY - smPeakY], {
    finish: 'ink', seed: seed + 2, density: .32, angle: .72
  });

  c.save(); c.clip(semeruP);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.2;
  for (let gx = smX - smHalfW * .7; gx <= smX + smHalfW * .7; gx += 22) {
    const topX = smX + (gx - smX) * 0.12;
    wob(c, [[topX, smPeakY + 15], [gx, smBaseY]], 1.2, seed + 5 + (gx | 0));
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2; c.stroke(semeruP);

  // Semeru steam puff
  for (let k = 0; k < 3; k++) {
    const px = smX + 10 + k * 16, py = smPeakY - 18 - k * 16, pr = 14 + k * 8;
    c.fillStyle = alpha(PAL.paper, .85); c.fill(circPath(px, py, pr));
    wob(c, ellPts(px, py, pr, pr * .8, 0, 16), 1.0, seed + 10 + k, true);
  }

  // 3. Mount Batok (32 Fluted Vertical Erosion Ribs)
  const btX = -320, btBaseY = 180, btPeakY = -120, btHalfW = 280;
  const batokP = new Path2D();
  batokP.moveTo(btX - btHalfW, btBaseY);
  batokP.bezierCurveTo(btX - btHalfW * .7, btBaseY - 80, btX - 110, btPeakY + 25, btX - 65, btPeakY);
  batokP.quadraticCurveTo(btX, btPeakY - 8, btX + 65, btPeakY);
  batokP.bezierCurveTo(btX + 110, btPeakY + 25, btX + btHalfW * .7, btBaseY - 80, btX + btHalfW, btBaseY);
  batokP.closePath();

  c.fillStyle = '#425640'; c.fill(batokP);

  c.save(); c.clip(batokP);
  const nRibs = 32;
  for (let i = 0; i <= nRibs; i++) {
    const prog = i / nRibs;
    const baseX = btX - btHalfW + prog * (btHalfW * 2);
    const topX = btX - 60 + prog * 120;
    const midX = (topX + baseX) / 2 + (prog - 0.5) * 18;

    c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.8;
    wob(c, [[topX, btPeakY], [midX, (btPeakY + btBaseY) / 2], [baseX, btBaseY]], 1.2, seed + 20 + i);

    c.strokeStyle = alpha('#a8cba4', .38); c.lineWidth = 1.1;
    wob(c, [[topX + 2.5, btPeakY], [midX + 2.5, (btPeakY + btBaseY) / 2], [baseX + 2.5, btBaseY]], 0.8, seed + 60 + i);
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(batokP);

  // 4. Mount Bromo Active Caldera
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

  const craterRim = ellPath(brX + 50, brBaseY - 120, 110, 26);
  c.fillStyle = '#c6943f'; c.fill(craterRim);
  wob(c, ellPts(brX + 50, brBaseY - 120, 110, 26, 0, 32), 1.5, seed + 85, true);

  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(brX + 50, brBaseY - 118, 85, 18, 0, 0, TAU); c.fill();

  // 5. Billowing Volumetric Steam Lobes drifting gracefully rightwards
  for (let k = 0; k < 9; k++) {
    const py = brBaseY - 145 - k * 36 - (tau * 22) % 36;
    const px = brX + 60 + k * 35 + Math.sin(k * 1.1 + tau) * 20;
    const pr = 34 + k * 14;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .92); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .84, 0, 22), 1.6, seed + 90 + k, true);
    surface(c, puff, [px - pr, py - pr, pr * 2, pr * 2], {
      finish: 'ink', seed: seed + 110 + k, density: .16, color: alpha('#1c1917', .28)
    });
  }

  // 6. Lautan Pasir (Sea of Sand) Dunes
  c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.3;
  for (let dy = brBaseY + 15; dy < 340; dy += 35) {
    const dune = [
      [-960, dy], [-480, dy + Math.sin(dy * .04) * 14],
      [40, dy - Math.cos(dy * .03) * 12], [560, dy + Math.sin(dy * .05) * 16], [960, dy - 8]
    ];
    wob(c, dune, 1.6, seed + 130 + dy);
  }

  // 7. Tengger Horseman
  const hx = -160, hy = brBaseY + 80;
  const ponyP = new Path2D();
  ponyP.moveTo(hx - 32, hy - 12);
  ponyP.quadraticCurveTo(hx - 5, hy - 20, hx + 24, hy - 10);
  ponyP.quadraticCurveTo(hx + 36, hy - 32, hx + 44, hy - 44);
  ponyP.lineTo(hx + 50, hy - 42);
  ponyP.quadraticCurveTo(hx + 46, hy - 24, hx + 30, hy - 4);
  ponyP.quadraticCurveTo(hx + 24, hy + 10, hx - 28, hy + 10);
  ponyP.closePath();
  c.fillStyle = '#1c1917'; c.fill(ponyP);

  c.lineWidth = 2.4; c.strokeStyle = '#1c1917';
  wob(c, [[hx - 24, hy + 10], [hx - 26, hy + 38]], 0.8, seed + 150);
  wob(c, [[hx - 18, hy + 10], [hx - 16, hy + 38]], 0.8, seed + 151);
  wob(c, [[hx + 16, hy + 10], [hx + 14, hy + 38]], 0.8, seed + 152);
  wob(c, [[hx + 22, hy + 10], [hx + 24, hy + 38]], 0.8, seed + 153);
  wob(c, [[hx - 32, hy - 8], [hx - 44, hy + 16]], 1.2, seed + 154);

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
// 4. BUGIS PHINISI & ASYMMETRICAL RAJA AMPAT KARST ISLANDS
// ============================================================
function drawPhinisiPerfect(c, cx, cy, scale = 1.35, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Asymmetrical Craggy Karst Islands with Deep Wave Caves
  // Distinct shapes for each island (NOT identical bowling pins!)
  const karstIsles = [
    // Island 1: Steep jagged limestone pinnacle on far left
    [[-580, 50], [-560, 20], [-590, -90], [-570, -170], [-540, -190], [-510, -160], [-500, -80], [-530, 20], [-510, 50]],
    // Island 2: Overhanging mushroom karst tower with deep sea-level notch
    [[-290, 40], [-270, 10], [-310, -50], [-280, -140], [-230, -150], [-200, -110], [-220, -40], [-250, 10], [-230, 40]],
    // Island 3: Broad rugged limestone ridge with two spires on right
    [[310, 35], [330, 10], [290, -70], [330, -180], [370, -160], [410, -195], [460, -140], [440, -60], [480, 10], [450, 35]],
    // Island 4: Solitary leaning sea stack on far right
    [[640, 55], [660, 25], [630, -50], [670, -150], [700, -130], [720, -50], [690, 25], [710, 55]]
  ];

  karstIsles.forEach((pts, k) => {
    const kp = polyPath(pts);
    c.fillStyle = '#26444f'; c.fill(kp);
    dotScreen(c, kp, [pts[0][0] - 100, -220, 200, 280], { cell: 6, color: '#13262e', density: .55, seed: seed + k });

    // Wild greenery crowning the rocky summits
    c.fillStyle = '#245634';
    for (let i = 2; i < pts.length - 3; i++) {
      const [px, py] = pts[i];
      c.beginPath(); c.arc(px, py - 4, 12, 0, TAU); c.fill();
    }

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, pts, 1.8, seed + 10 + k, true);

    // Deep wave-cut cave shadow at the waterline
    c.fillStyle = '#0f1a20';
    c.beginPath();
    c.ellipse((pts[0][0] + pts[pts.length - 1][0]) / 2, 28, 18, 7, 0, 0, TAU);
    c.fill();
  });

  // 2. Rolling Sea Waves
  c.strokeStyle = alpha('#20667a', .45); c.lineWidth = 1.4;
  for (let wy = 35; wy < 280; wy += 26) {
    const wavePts = [
      [-720, wy], [-360, wy + Math.sin(wy * .05 + tau) * 10],
      [50, wy - Math.cos(wy * .05 + tau) * 8], [420, wy + Math.sin(wy * .06 + tau) * 11], [720, wy]
    ];
    wob(c, wavePts, 1.4, seed + 50 + wy);
  }

  // 3. Moving Phinisi Schooner
  const boatX = lerp(-60, 60, sm(0, 5, tau % 5));
  const boatY = 90 + Math.sin(tau * 3) * 5;
  c.save();
  c.translate(boatX, boatY);
  c.rotate(Math.sin(tau * 3) * .035);

  const hullPts = [
    [-190, 22], [-170, 68], [-120, 78], [120, 78], [180, 46], [240, 2],
    [195, 2], [155, 22], [-125, 22], [-185, 18]
  ];
  const hp = polyPath(hullPts);
  c.fillStyle = '#62371e'; c.fill(hp);

  c.save(); c.clip(hp);
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.2;
  for (let y = 10; y < 80; y += 8) {
    c.beginPath(); c.moveTo(-210, y); c.lineTo(260, y); c.stroke();
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  wob(c, hullPts, 1.4, seed + 100, true);

  // Bowsprit
  wob(c, [[155, 22], [300, -28]], 1.4, seed + 101);
  wob(c, [[165, 28], [295, -26]], 1.2, seed + 102);

  const cabin = [[-135, 22], [-135, -6], [-55, -6], [-55, 22]];
  c.fillStyle = '#824b27'; c.fill(polyPath(cabin));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, cabin, 1.2, seed + 103);

  // Steering rudders (Guling)
  wob(c, [[-165, 48], [-195, 105]], 1.6, seed + 104);
  wob(c, [[-150, 52], [-180, 108]], 1.6, seed + 105);

  // Masts
  wob(c, [[-30, 22], [-44, -195]], 1.8, seed + 106);
  wob(c, [[95, 22], [82, -178]], 1.8, seed + 107);

  // Booms
  wob(c, [[-40, -90], [65, -75]], 1.2, seed + 108);
  wob(c, [[84, -80], [170, -66]], 1.2, seed + 109);

  // 7 Billowing Sails with wind curvature (quadratic curves)
  const sails = [
    [[82, -155], [150, 0], [82, 0], 15],
    [[82, -166], [210, -10], [135, -4], 20],
    [[82, -175], [280, -20], [195, -12], 25],
    [[-40, -82], [60, -72], [-34, 8], 18],
    [[-42, -190], [55, -115], [-40, -92], 16],
    [[82, -76], [165, -64], [88, 10], 18],
    [[82, -172], [155, -108], [82, -90], 16]
  ];

  sails.forEach(([p0, p1, p2, belly], k) => {
    const sp = new Path2D();
    sp.moveTo(p0[0], p0[1]);
    sp.quadraticCurveTo((p0[0] + p1[0]) / 2 + belly * 0.4, (p0[1] + p1[1]) / 2 - belly * 0.2, p1[0], p1[1]);
    sp.quadraticCurveTo((p1[0] + p2[0]) / 2 + belly * 0.5, (p1[1] + p2[1]) / 2 + belly * 0.3, p2[0], p2[1]);
    sp.closePath();

    c.fillStyle = '#faf5ea'; c.fill(sp);
    surface(c, sp, [-45, -195, 335, 215], {
      finish: 'ink', seed: seed + 120 + k,
      density: .18, color: alpha('#1c1917', .28), gap: 7, len: 12
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    c.stroke(sp);
  });

  c.save();
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.0;
  wob(c, [[-44, -195], [-180, 22]], 0.8, seed + 140);
  wob(c, [[-44, -195], [82, -178]], 0.8, seed + 141);
  wob(c, [[82, -178], [295, -26]], 0.8, seed + 142);
  c.restore();

  // Flag
  const fWave = Math.sin(tau * 4) * 5;
  const flagRed = [[-185, 4], [-148, 8 + fWave], [-185, 15]];
  const flagWhite = [[-185, 15], [-148, 19 + fWave], [-185, 25]];
  c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
  c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
  wob(c, flagRed, 0.8, seed + 150, true);
  wob(c, flagWhite, 0.8, seed + 151, true);

  c.restore();

  // Wake
  c.strokeStyle = alpha('#ffffff', .85); c.lineWidth = 2.2;
  wob(c, [[boatX - 160, boatY + 60], [boatX - 290, boatY + 68]], 1.5, seed + 160);
  wob(c, [[boatX - 160, boatY + 65], [boatX - 260, boatY + 80]], 1.5, seed + 161);

  c.restore();
}

// ============================================================
// 5. FRAMED BALINESE SUBAK VALLEY (Clean landscape plate!)
// ============================================================
function drawSubakPerfect(c, cx, cy, scale = 1, tau = 0, seed = 66) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Distant Mountain Ridges in atmospheric haze
  const mtRidge2 = [[-850, -180], [-400, -230], [100, -190], [550, -240], [850, -170]];
  c.strokeStyle = alpha('#1c1917', .25); c.lineWidth = 1.4;
  wob(c, mtRidge2, 2.0, seed + 1);

  const mtRidge1 = [[-850, -110], [-350, -160], [150, -120], [600, -170], [850, -100]];
  c.strokeStyle = alpha('#1c1917', .4); c.lineWidth = 1.8;
  wob(c, mtRidge1, 2.0, seed + 2);

  // Stepped valley terraces (Framed naturally, NOT flat solid screen fill!)
  const terraceContours = [
    { y: -60,  w: 750, col: '#3a5438' },
    { y: 10,   w: 790, col: '#466444' },
    { y: 80,   w: 830, col: '#3d583b' },
    { y: 155,  w: 870, col: '#4d6d4a' },
    { y: 230,  w: 910, col: '#435f41' },
    { y: 310,  w: 950, col: '#557752' }
  ];

  terraceContours.forEach((tc, t) => {
    const y0 = tc.y;
    const pts = [];
    // Nested amphitheater S-curves
    for (let x = -tc.w; x <= tc.w; x += 60) {
      const normX = x / tc.w;
      const dip = Math.cos(normX * Math.PI) * 45; // valley center dips down
      const wave = Math.sin(normX * 5 + t) * 14;
      pts.push([x, y0 + dip + wave]);
    }

    // Connect into a terrace band
    const bandPts = [...pts, [tc.w, 480], [-tc.w, 480]];
    const bp = polyPath(bandPts);
    c.fillStyle = tc.col; c.fill(bp);

    // Rice paddy texture & sky glint
    surface(c, bp, [-tc.w, y0, tc.w * 2, 480 - y0], {
      finish: 'ink', seed: seed + t * 10, color: '#243822',
      density: .3, angle: .22 + t * .1, gap: 8
    });

    // Pematang sawah (bund edge)
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, pts, 1.6, seed + 100 + t);

    // Rhythmic rice seedling tufts
    c.strokeStyle = alpha('#a8c99e', .75); c.lineWidth = 1.2;
    for (let i = 2; i < pts.length - 2; i += 2) {
      const [rx, ry] = pts[i];
      wob(c, [[rx, ry], [rx + 3, ry + 12]], 0.8, seed + 200 + t * 30 + i);
      wob(c, [[rx + 5, ry + 2], [rx + 8, ry + 14]], 0.8, seed + 201 + t * 30 + i);
    }
  });

  // Gracefully arching coconut palms on the slopes
  function drawBotanicalPalm(px, py, h, sId) {
    c.strokeStyle = '#483324'; c.lineWidth = 11;
    const trunk = [[px, py], [px + 38, py - h * .52], [px + 24, py - h]];
    wob(c, trunk, 1.8, sId);

    c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.3;
    for (let l = 0.12; l < 0.95; l += 0.07) {
      const rx = lerp(px, px + 24, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 6, ry - 2], [rx + 6, ry + 2]], 0.8, sId + 10 + (l * 100 | 0));
    }

    c.fillStyle = '#6e542d';
    for (let cn = 0; cn < 6; cn++) {
      const ca = cn * 1.1;
      c.beginPath(); c.arc(px + 24 + Math.cos(ca) * 9, py - h + Math.sin(ca) * 7 + 4, 5.5, 0, TAU); c.fill();
    }

    for (let f = 0; f < 12; f++) {
      const a = (f / 12) * TAU;
      const frondLen = 120 + Math.sin(f * 2) * 22;
      const tipX = px + 24 + Math.cos(a) * frondLen;
      const tipY = py - h + Math.sin(a) * 70 + 35;
      const midX = px + 24 + Math.cos(a) * frondLen * .6;
      const midY = py - h + Math.sin(a) * 42 - 16;

      c.strokeStyle = '#204824'; c.lineWidth = 2.4;
      wob(c, [[px + 24, py - h], [midX, midY], [tipX, tipY]], 1.5, sId + 30 + f);

      c.strokeStyle = '#2e6434'; c.lineWidth = 1.0;
      for (let l = 0.22; l < 0.96; l += 0.1) {
        const lx = lerp(px + 24, tipX, l);
        const ly = lerp(py - h, tipY, l);
        wob(c, [[lx, ly], [lx + Math.cos(a + 1.2) * 18, ly + 16]], 0.8, sId + 50 + f * 10 + (l * 10 | 0));
      }
    }
  }

  drawBotanicalPalm(-520, 80, 310, seed + 300);
  drawBotanicalPalm(410, 20, 330, seed + 350);
  drawBotanicalPalm(680, 130, 270, seed + 400);

  // Water Temple Shrine (Pelinggih Bedugul)
  const sx = -160, sy = 140;
  c.fillStyle = '#383c40';
  c.fillRect(sx - 26, sy - 22, 52, 38);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.strokeRect(sx - 26, sy - 22, 52, 38);

  c.fillStyle = '#d9aa52';
  c.fillRect(sx - 26, sy - 10, 52, 14);

  for (let rT = 0; rT < 3; rT++) {
    const rw = 62 - rT * 13, rh = 30;
    const ry = sy - 22 - rT * 28;
    const roof = [[sx - rw / 2, ry], [sx, ry - rh], [sx + rw / 2, ry]];
    c.fillStyle = '#1c1917';
    c.fill(polyPath(roof));
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, roof, 1.2, seed + 500 + rT, true);
  }
  wob(c, [[sx, sy - 106], [sx, sy - 128]], 1.4, seed + 510);

  c.restore();
}

// ============================================================
// TIMELINE
// ============================================================
const TIMELINE = [
  { name: 'tOrangutan', dur: 1.0, fn: (c) => { paper(c); drawOrangutanPerfect(c, CX, CY, 1.35, 55); } },
  { name: 'tKomodo',    dur: 1.0, fn: (c) => { paper(c); drawKomodoPerfect(c, CX, CY, 1.4, { walk: 0.4, tongue: true }, 77); } },
  { name: 'tCaldera',   dur: 1.0, fn: (c) => { paper(c); drawCalderaPerfect(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tPhinisi',   dur: 1.0, fn: (c) => { paper(c); drawPhinisiPerfect(c, CX, CY, 1.35, 0, 33); } },
  { name: 'tSubak',     dur: 1.0, fn: (c) => { paper(c); drawSubakPerfect(c, CX, CY, 1.0, 0, 66); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_perfect_art.html', html);
console.log('Written test_perfect_art.html');

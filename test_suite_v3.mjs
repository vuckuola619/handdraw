// test_suite_v3.mjs
// Comprehensive test suite for all 6 core subjects with true anatomical, geological, and architectural fidelity.
import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Anthropic Editorial Field Studies v3</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

// ============================================================
// 1. OFFICIAL HERALDIC GARUDA PANCASILA (v3 - Masterpiece)
// ============================================================
function drawGarudaV3(c, cx, cy, scale = 1.65, seed = 42) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. 17 FLIGHT FEATHERS ON EACH WING (17 Agustus)
  for (const s of [-1, 1]) {
    c.save();
    for (let k = 0; k < 17; k++) {
      const prog = k / 16;
      const baseDist = lerp(45, 140, prog);
      const baseY = lerp(-40, 45, prog);
      const baseX = s * baseDist;

      const angle = lerp(0.58, -0.05, Math.pow(prog, 0.85));
      const length = lerp(280, 165, Math.pow(prog, 0.65));

      const midCtrlX = baseX + s * Math.cos(angle + 0.12) * (length * 0.55);
      const midCtrlY = baseY - Math.sin(angle + 0.12) * (length * 0.55) - 15;
      const tipX = baseX + s * Math.cos(angle) * length;
      const tipY = baseY - Math.sin(angle) * length;

      const vW = lerp(14, 10, prog);

      const fp = new Path2D();
      fp.moveTo(baseX, baseY);
      fp.quadraticCurveTo(midCtrlX - s * Math.sin(angle) * vW * 1.1, midCtrlY - Math.cos(angle) * vW * 1.1, tipX, tipY);
      fp.quadraticCurveTo(midCtrlX + s * Math.sin(angle) * vW * 0.9, midCtrlY + Math.cos(angle) * vW * 0.9, baseX + s * 5, baseY + 9);
      fp.closePath();

      c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d8a74b';
      c.fill(fp);

      surface(c, fp, [Math.min(baseX, tipX) - 20, Math.min(baseY, tipY) - 20, Math.abs(tipX - baseX) + 40, Math.abs(tipY - baseY) + 40], {
        finish: 'ink', seed: seed + k + (s === 1 ? 50 : 0),
        density: .12, color: alpha('#8a5220', .35), gap: 6, len: 14
      });

      // Quill (Rachis)
      c.strokeStyle = '#8a5220'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(baseX, baseY);
      c.quadraticCurveTo(midCtrlX, midCtrlY, tipX - s * 2, tipY + 1);
      c.stroke();

      c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
      c.stroke(fp);
    }

    // Coverts at wing base
    for (let cv = 0; cv < 8; cv++) {
      const p = cv / 7;
      const cx0 = s * (48 + p * 95), cy0 = -32 + p * 42;
      const cW = 28, cH = 38;
      const cp = new Path2D();
      cp.moveTo(cx0, cy0);
      cp.quadraticCurveTo(cx0 + s * cW, cy0 - cH * 0.4, cx0 + s * (cW + 8), cy0 + cH * 0.2);
      cp.quadraticCurveTo(cx0 + s * cW * 0.6, cy0 + cH * 0.8, cx0 + s * 4, cy0 + cH * 0.5);
      cp.closePath();

      c.fillStyle = cv % 2 === 0 ? '#b88534' : '#c6943f';
      c.fill(cp);
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
      c.stroke(cp);
    }
    c.restore();
  }

  // 2. 8 TAIL FEATHERS (Bulan 8 - Agustus)
  for (let k = 0; k < 8; k++) {
    const prog = (k - 3.5) / 3.5;
    const a = prog * 0.26;
    const len = 185 + Math.cos(a) * 35;
    const origX = prog * 38, origY = 108;
    const tipX = Math.sin(a) * len * 1.25, tipY = origY + Math.cos(a) * len;
    const w = 20 - Math.abs(prog) * 3.5;

    const midX = (origX + tipX) / 2, midY = (origY + tipY) / 2;

    const tp = new Path2D();
    tp.moveTo(origX - w * 0.4, origY);
    tp.quadraticCurveTo(midX - w * 0.7, midY, tipX - w * 0.5, tipY - 8);
    tp.quadraticCurveTo(tipX, tipY, tipX + w * 0.5, tipY - 8);
    tp.quadraticCurveTo(midX + w * 0.7, midY, origX + w * 0.4, origY);
    tp.closePath();

    c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d8a74b';
    c.fill(tp);

    c.strokeStyle = '#8a5220'; c.lineWidth = 1.3;
    wob(c, [[origX, origY], [tipX, tipY - 6]], 0.8, seed + 350 + k);
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    c.stroke(tp);
  }

  // 3. 19 BASE TAIL FEATHERS (Tahun 19xx)
  for (let k = -9; k <= 9; k++) {
    const fx = k * 6.5, fy0 = 88, fy1 = 112 + Math.cos(k * 0.3) * 6;
    c.fillStyle = '#b88534';
    c.beginPath(); c.ellipse(fx, (fy0 + fy1) / 2, 4.0, 11, 0, 0, TAU); c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
    wob(c, [[fx - 3.5, fy0], [fx, fy1], [fx + 3.5, fy0]], 0.6, seed + 400 + k, true);
  }

  // 4. 45 NECK FEATHERS (Tahun xx45)
  for (let row = 0; row < 5; row++) {
    const nCols = 9 - (row % 2);
    for (let col = 0; col < nCols; col++) {
      const cxF = (col - (nCols - 1) / 2) * 7.8;
      const cyF = -55 + row * 7.5;
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
      wob(c, [[cxF - 3.5, cyF], [cxF, cyF + 6.5], [cxF + 3.5, cyF]], 0.6, seed + 450 + row * 10 + col);
    }
  }

  // 5. RAPTOR HEAD & CREST (Elang Jawa Profile)
  const headP = new Path2D();
  headP.moveTo(-25, -46);
  headP.bezierCurveTo(-34, -75, -25, -112, 10, -124);
  headP.bezierCurveTo(26, -124, 40, -115, 48, -102);
  headP.lineTo(54, -86);
  headP.bezierCurveTo(40, -74, 20, -60, 5, -46);
  headP.closePath();

  c.fillStyle = '#c6943f'; c.fill(headP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(headP);

  // 3 Regal Crest Plumes
  const crestPlumes = [
    [[-4, -120], [-42, -150], [-20, -132]],
    [[4, -124], [-55, -140], [-25, -122]],
    [[12, -122], [-46, -124], [-18, -112]]
  ];
  crestPlumes.forEach(([b, t, m], cr) => {
    const cp = new Path2D();
    cp.moveTo(b[0], b[1]);
    cp.quadraticCurveTo(m[0] - 8, m[1] - 12, t[0], t[1]);
    cp.quadraticCurveTo(m[0] + 10, m[1] + 8, b[0] + 8, b[1] + 6);
    cp.closePath();

    c.fillStyle = cr % 2 === 0 ? '#d8a74b' : '#c6943f';
    c.fill(cp);
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    c.stroke(cp);
  });

  // Sharp Hooked Raptor Beak
  const beakP = new Path2D();
  beakP.moveTo(48, -102);
  beakP.bezierCurveTo(72, -98, 92, -88, 96, -72);
  beakP.bezierCurveTo(94, -60, 84, -54, 78, -58); // sharp hooked taloned tip
  beakP.lineTo(68, -72);
  beakP.lineTo(54, -86);
  beakP.closePath();

  c.fillStyle = '#6e3512'; c.fill(beakP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  c.stroke(beakP);

  // Cere
  const cereP = new Path2D();
  cereP.moveTo(44, -104);
  cereP.lineTo(52, -100);
  cereP.lineTo(56, -85);
  cereP.lineTo(47, -88);
  cereP.closePath();
  c.fillStyle = '#f4d160'; c.fill(cereP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.4; c.stroke(cereP);

  // Nostril slit
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(50, -94, 3.2, 1.5, 0.45, 0, TAU); c.fill();

  // Golden Raptor Eye with Hooded Brow
  const eyeX = 26, eyeY = -98;
  c.fillStyle = '#f4d160';
  c.beginPath(); c.arc(eyeX, eyeY, 5.5, 0, TAU); c.fill();
  c.fillStyle = '#1c1917';
  c.beginPath(); c.arc(eyeX, eyeY, 2.8, 0, TAU); c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(eyeX + 1.4, eyeY - 1.4, 1.2, 0, TAU); c.fill();

  c.strokeStyle = '#1c1917'; c.lineWidth = 3.0;
  wob(c, [[eyeX - 10, eyeY - 6], [eyeX, eyeY - 8], [eyeX + 12, eyeY - 5]], 0.6, seed + 515);

  // 6. OFFICIAL HERALDIC SHIELD (Perisai Pancasila)
  const sw = 62, shTop = -46, shBot = 105, shMid = 46;
  const shieldPts = [
    [-sw, shTop], [sw, shTop], [sw * 0.94, shMid], [0, shBot], [-sw * 0.94, shMid]
  ];
  const sp = polyPath(shieldPts);
  c.fillStyle = '#faf6ee'; c.fill(sp);

  // Red & White Quarters
  c.fillStyle = '#cc3333';
  c.fillRect(1, shTop + 2, sw - 3, (shMid - shTop) * 0.65);
  c.fillRect(-sw * 0.92 + 2, shTop + (shMid - shTop) * 0.65, sw * 0.92 - 2, 60);

  // Equator Line
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.2;
  wob(c, [[0, shTop], [0, shBot - 4]], 0.6, seed + 600);
  wob(c, [[-sw + 4, shTop + (shMid - shTop) * 0.65], [sw - 4, shTop + (shMid - shTop) * 0.65]], 0.6, seed + 601);

  // Sila 1: Bintang Emas
  const starShield = circPath(0, 16, 24);
  c.fillStyle = '#1c1917'; c.fill(starShield);
  c.strokeStyle = '#f4d160'; c.lineWidth = 1.4;
  aster(c, 0, 16, 5, 21, '#f4d160', seed + 610, 1);

  // Sila 2: Rantai Emas
  c.fillStyle = '#f4d160';
  for (let cl = 0; cl < 4; cl++) {
    const lkX = 32 + (cl % 2) * 5, lkY = -18 + cl * 8;
    if (cl % 2 === 0) c.fillRect(lkX - 3, lkY - 3, 6, 6);
    else { c.beginPath(); c.arc(lkX, lkY, 3.5, 0, TAU); c.fill(); }
  }

  // Sila 3: Pohon Beringin
  const treeX = -32, treeY = 0;
  c.fillStyle = '#3a623e';
  c.beginPath(); c.arc(treeX, treeY - 18, 14, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX - 10, treeY - 14, 10, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX + 10, treeY - 14, 10, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX - 5, treeY - 26, 9, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX + 5, treeY - 26, 9, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[treeX, treeY - 8], [treeX, treeY + 12]], 0.6, seed + 620);
  c.lineWidth = 1.0;
  wob(c, [[treeX - 6, treeY - 6], [treeX - 8, treeY + 10]], 0.6, seed + 621);
  wob(c, [[treeX + 6, treeY - 6], [treeX + 8, treeY + 10]], 0.6, seed + 622);

  // Sila 4: Kepala Banteng
  const bX = 32, bY = 52;
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(bX, bY + 4, 9, 11, 0, 0, TAU); c.fill();
  c.beginPath(); c.arc(bX, bY - 4, 11, 0, TAU); c.fill();
  c.strokeStyle = '#faf6ee'; c.lineWidth = 2.4;
  wob(c, [[bX - 6, bY - 6], [bX - 14, bY - 14], [bX - 8, bY - 22]], 0.8, seed + 630);
  wob(c, [[bX + 6, bY - 6], [bX + 14, bY - 14], [bX + 8, bY - 22]], 0.8, seed + 631);
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(bX - 12, bY - 2, 5, 2.5, -0.4, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(bX + 12, bY - 2, 5, 2.5, 0.4, 0, TAU); c.fill();

  // Sila 5: Padi dan Kapas
  const pkX = -32, pkY = 52;
  c.fillStyle = '#f4d160';
  for (let g = 0; g < 5; g++) {
    c.beginPath(); c.ellipse(pkX - 8 + (g % 2) * 3, pkY - 15 + g * 7, 3.5, 2, 0.5, 0, TAU); c.fill();
  }
  for (let ct = 0; ct < 3; ct++) {
    const cY = pkY - 10 + ct * 11;
    c.fillStyle = '#4a614e'; c.beginPath(); c.arc(pkX + 6, cY + 3, 3, 0, TAU); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(pkX + 6, cY, 4.5, 0, TAU); c.fill();
  }

  // Golden Shield Rim
  c.strokeStyle = '#c6943f'; c.lineWidth = 4.2;
  wob(c, shieldPts, 1.4, seed + 640, true);
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
  wob(c, shieldPts, 1.0, seed + 641, true);

  // 7. GOLDEN TALONS & WHITE BANNER
  const ribbonPts = [[-175, 114], [175, 114], [165, 148], [-165, 148]];
  const rp = polyPath(ribbonPts);
  c.fillStyle = '#faf6ee'; c.fill(rp);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, ribbonPts, 1.4, seed + 650, true);

  for (const s of [-1, 1]) {
    const endPts = [[s * 175, 114], [s * 208, 120], [s * 194, 134], [s * 210, 150], [s * 165, 148]];
    c.fillStyle = '#ede5d5'; c.fill(polyPath(endPts));
    wob(c, endPts, 1.2, seed + 655 + s, true);
  }

  for (const s of [-1, 1]) {
    const legX = s * 68, legY = 112;
    c.strokeStyle = '#c6943f'; c.lineWidth = 9.0;
    wob(c, [[legX - s * 14, legY - 18], [legX, legY]], 0.8, seed + 660 + s);
    c.strokeStyle = '#8a5220'; c.lineWidth = 1.0;
    for (let sc = 0; sc < 4; sc++) {
      const sy = legY - 15 + sc * 4;
      wob(c, [[legX - s * 14 + sc * 3 * s - 4, sy], [legX - s * 14 + sc * 3 * s + 4, sy]], 0.6, seed + 665 + sc);
    }
    for (let cl = -1; cl <= 1; cl++) {
      const cxCl = legX + cl * 8;
      c.fillStyle = '#1c1917';
      const claw = [
        [cxCl - 3, legY - 4], [cxCl + 3, legY - 4],
        [cxCl + 4 + s * 2, legY + 12], [cxCl - 1 + s * 2, legY + 16], [cxCl - 4, legY + 8]
      ];
      c.fill(polyPath(claw));
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
      wob(c, claw, 0.6, seed + 670 + cl + s * 10, true);
    }
  }

  c.fillStyle = '#1c1917';
  c.font = 'bold 15px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('BHINNEKA TUNGGAL IKA', 0, 137);

  c.restore();
}

// ============================================================
// 2. NATURAL HISTORY FIELD STUDY: SEATED ORANGUTAN (v3)
// ============================================================
function drawOrangutanV3(c, cx, cy, scale = 1.35, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Weathered Ironwood Bough & Climbing Branch
  const boughPts = [[-460, 160], [-220, 142], [0, 148], [220, 132], [460, 108]];
  c.strokeStyle = '#3e2a1e'; c.lineWidth = 42;
  wob(c, boughPts, 2.0, seed + 1);

  const climbBranch = [[-180, 132], [-260, -75], [-340, -255]];
  c.strokeStyle = '#3e2a1e'; c.lineWidth = 26;
  wob(c, climbBranch, 1.8, seed + 2);

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, boughPts.map(([x, y]) => [x, y - 15]), 1.4, seed + 3);
  wob(c, boughPts.map(([x, y]) => [x, y + 15]), 1.4, seed + 4);

  // Soft moss wash on bark
  c.fillStyle = alpha('#557248', .5);
  for (let mx = -380; mx < 380; mx += 60) {
    const my = 135 + (mx / 400) * -18;
    c.beginPath(); c.ellipse(mx, my - 12, 28, 8, 0, 0, TAU); c.fill();
  }

  // 2. Rainforest Leaves & Moon Orchids
  for (const [lx, ly, rot, s] of [
    [-330, -170, 0.4, 1.2], [-290, -230, -0.3, 1.0], [-370, -80, 0.8, 1.1],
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

  // 3. Seated Adult Male Orangutan Torso
  const torsoP = new Path2D();
  torsoP.moveTo(-75, -20);
  torsoP.bezierCurveTo(-130, 8, -150, 70, -140, 125);
  torsoP.bezierCurveTo(-130, 168, -80, 185, -15, 180);
  torsoP.bezierCurveTo(45, 180, 95, 160, 115, 120);
  torsoP.bezierCurveTo(125, 65, 105, 8, 65, -20);
  torsoP.bezierCurveTo(35, -45, -45, -45, -75, -20);
  torsoP.closePath();

  c.fillStyle = '#7a3418'; c.fill(torsoP);

  // Cascading shaggy fur
  c.save();
  c.clip(torsoP);
  c.fillStyle = '#421a0a';
  c.beginPath(); c.ellipse(0, 110, 85, 65, 0, 0, TAU); c.fill();

  c.strokeStyle = '#381408'; c.lineWidth = 1.6;
  for (let fx = -125; fx <= 105; fx += 9) {
    for (let fy = -12; fy < 170; fy += 19) {
      const strandLen = 32 + r() * 26;
      const strandAngle = Math.PI / 2 + (fx / 160) * 0.35 + (r() - .5) * 0.25;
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

  c.strokeStyle = alpha('#c86c28', .75); c.lineWidth = 1.2;
  for (let hx = -80; hx <= 70; hx += 10) {
    const hy = -18 + Math.abs(hx) * 0.22;
    wob(c, [[hx, hy], [hx + (hx > 0 ? 6 : -6), hy + 30]], 0.8, seed + 50 + hx);
  }
  c.restore();

  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(torsoP);

  // 4. Arms & Grasping Hands
  // LEFT ARM: Curved muscular arm reaching to climbing branch
  const lArmP = new Path2D();
  lArmP.moveTo(-75, -20);
  lArmP.quadraticCurveTo(-140, -55, -230, -118);
  lArmP.lineTo(-210, -112);
  lArmP.quadraticCurveTo(-135, -40, -42, -12);
  lArmP.closePath();
  c.fillStyle = '#7a3418'; c.fill(lArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.stroke(lArmP);

  // Fur fringe on left forearm (natural curved tufts)
  c.strokeStyle = '#3e170a'; c.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) {
    const p = i / 5;
    const ax = lerp(-140, -210, p), ay = lerp(-50, -110, p);
    wob(c, [[ax, ay], [ax - 12, ay + 20], [ax - 18, ay + 28]], 0.8, seed + 100 + i);
  }

  // Left hand gripping branch at [-230, -118]
  c.fillStyle = '#1c100a';
  c.beginPath(); c.ellipse(-230, -118, 14, 10, -0.4, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.0;
  for (let f = 0; f < 4; f++) {
    const hfx = -222 - f * 6, hfy = -112 - f * 4;
    wob(c, [[hfx, hfy], [hfx - 7, hfy - 14], [hfx - 15, hfy - 10]], 0.8, seed + 110 + f);
  }

  // RIGHT ARM: Resting on right bough
  const rArmP = new Path2D();
  rArmP.moveTo(65, -20);
  rArmP.quadraticCurveTo(125, 20, 135, 90);
  rArmP.quadraticCurveTo(130, 125, 120, 142);
  rArmP.lineTo(95, 138);
  rArmP.quadraticCurveTo(105, 80, 45, -12);
  rArmP.closePath();
  c.fillStyle = '#7a3418'; c.fill(rArmP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.stroke(rArmP);

  // Right hand resting on bough at [120, 142]
  c.fillStyle = '#1c100a';
  c.beginPath(); c.ellipse(120, 142, 15, 11, 0.2, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.0;
  for (let f = 0; f < 4; f++) {
    const rfx = 112 + f * 7, rfy = 142 + f * 3;
    wob(c, [[rfx, rfy], [rfx + 5, rfy + 14], [rfx + 11, rfy + 10]], 0.8, seed + 130 + f);
  }

  // Grasping feet anchored around the bough
  for (const [ftX, ftY, s] of [[-60, 165, -1], [50, 160, 1]]) {
    c.fillStyle = '#1c100a';
    c.beginPath(); c.ellipse(ftX, ftY, 16, 12, s * 0.3, 0, TAU); c.fill();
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

  // Peaked hair on crown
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

  // Facial Disc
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

  // Eyes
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

  // Nose & Mouth
  c.fillStyle = '#110502';
  c.beginPath(); c.ellipse(-6, -34, 3.2, 2.2, 0.3, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(6, -34, 3.2, 2.2, -0.3, 0, TAU); c.fill();
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
  wob(c, [[-10, -36], [-6, -30], [0, -32], [6, -30], [10, -36]], 0.6, seed + 175);

  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, [[-14, -18], [-4, -16], [0, -17], [4, -16], [14, -18]], 0.8, seed + 180);
  wob(c, [[-10, -11], [0, -9], [10, -11]], 0.8, seed + 181);

  // Throat Pouch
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
// 3. ANATOMICAL KOMODO MONITOR LIZARD (v3)
// ============================================================
function drawKomodoV3(c, cx, cy, scale = 1.4, pose = {}, seed = 77) {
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

  // Tail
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

  // Double caudal crest
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.4;
  wob(c, [
    [-120, 24], [-200, 22 + phF * .5], [-280, 10 + phB * .7], [-360, 25 + phF], [-500, 55 + phB]
  ], 1.2, seed + 2);

  // Background Limbs
  function drawReptileLeg(hx, hy, kx, ky, fx, fy, dir, isForeground, sId) {
    // Muscular limb contours using bezier curves
    const legP = new Path2D();
    const wUpper = isForeground ? 22 : 16;
    const wLower = isForeground ? 16 : 12;

    legP.moveTo(hx - wUpper * 0.5, hy);
    legP.quadraticCurveTo(kx - wUpper * 0.6, ky - 8, fx - wLower * 0.5, fy);
    legP.lineTo(fx + wLower * 0.5, fy);
    legP.quadraticCurveTo(kx + wUpper * 0.6, ky + 8, hx + wUpper * 0.5, hy);
    legP.closePath();

    c.fillStyle = isForeground ? '#354030' : '#283224';
    c.fill(legP);
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    c.stroke(legP);

    // Foot & 5 articulated toes
    c.fillStyle = '#1c1917';
    c.beginPath(); c.ellipse(fx, fy + 2, isForeground ? 14 : 10, isForeground ? 8 : 6, 0, 0, TAU); c.fill();

    const dLens = [10, 16, 24, 30, 18];
    for (let d = 0; d < 5; d++) {
      const dLen = dLens[d] * (isForeground ? 1.0 : 0.75);
      const angle = (d - 2) * 0.25 + (dir > 0 ? 0.35 : -0.35);
      const bx = fx + (d - 2) * (isForeground ? 4.5 : 3.5);
      const by = fy + 4;
      const kx = bx + Math.sin(angle) * dLen * 0.55 + dir * 6;
      const ky = by + Math.cos(angle) * dLen * 0.4 + 4;
      const tx = kx + Math.sin(angle) * dLen * 0.45 + dir * 6;
      const ty = ky + Math.cos(angle) * dLen * 0.6 + 6;

      c.strokeStyle = '#1c1917'; c.lineWidth = isForeground ? 2.4 : 1.6;
      wob(c, [[bx, by], [kx, ky], [tx, ty]], 0.6, sId + 10 + d);

      // Black claw
      c.fillStyle = '#0a0a0a';
      const clawP = new Path2D();
      clawP.moveTo(kx, ky);
      clawP.quadraticCurveTo(tx + dir * 4, ty + 2, tx + dir * 8, ty + 7);
      clawP.quadraticCurveTo(tx + dir * 2, ty + 8, kx - dir * 2, ky + 3);
      clawP.closePath();
      c.fill(clawP);
    }
  }

  drawReptileLeg(-110, 32, -155, 62 + phF, -185, 108, -1, false, seed + 10);
  drawReptileLeg(75, 30, 45, 60 + phB, 32, 108, 1, false, seed + 20);

  // Torso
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
  drawReptileLeg(-85, 40, -50, 68 + phB, -35, 112, 1, true, seed + 50);
  drawReptileLeg(115, 36, 165, 66 + phF, 195, 112, -1, true, seed + 60);

  // Head & Neck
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

  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.6;
  for (let gx = 135; gx < 230; gx += 18) {
    wob(c, [[gx, 15], [gx + 8, 48]], 1.0, seed + 75 + gx);
  }

  wob(c, [[200, 2], [245, 4], [285, 18], [298, 24]], 0.8, seed + 80);
  wob(c, [[225, 24], [260, 26], [290, 28]], 0.8, seed + 81);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(headP);

  // Nostril
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(290, 14, 3.5, 2.0, -0.3, 0, TAU); c.fill();

  // Eye
  const eyeX = 242, eyeY = 6;
  c.fillStyle = '#e5b342';
  c.beginPath(); c.arc(eyeX, eyeY, 5.0, 0, TAU); c.fill();
  c.fillStyle = '#1c1917';
  c.fillRect(eyeX - 1.0, eyeY - 4.5, 2.0, 9.0);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[eyeX - 8, eyeY - 4], [eyeX, eyeY - 7], [eyeX + 8, eyeY - 4]], 0.6, seed + 85);

  // Tongue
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
// 4. PANORAMIC GEOLOGICAL ETCHING: CALDERA TENGGER (v3)
// ============================================================
function drawCalderaV3(c, cx, cy, scale = 1, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Distant Outer Caldera Rim Mountain Ridge
  const ridge = [
    [-960, 40], [-600, -20], [-250, 10], [150, -40], [550, 0], [960, 30]
  ];
  c.strokeStyle = alpha('#1c1917', .35); c.lineWidth = 1.6;
  wob(c, ridge, 2.0, seed + 1);

  // 1. Mount Semeru (Mahameru - 3,676 m) towering in the distance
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

  // Semeru summit steam puff
  for (let k = 0; k < 3; k++) {
    const px = smX + 10 + k * 16, py = smPeakY - 18 - k * 16, pr = 14 + k * 8;
    c.fillStyle = alpha(PAL.paper, .85); c.fill(circPath(px, py, pr));
    wob(c, ellPts(px, py, pr, pr * .8, 0, 16), 1.0, seed + 10 + k, true);
  }

  // 2. Mount Batok (32 Deep Vertical Erosion Flutes)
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

  // 3. Mount Bromo Active Caldera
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

  // 4. Volumetric Steam Plumes drifting rightwards
  for (let k = 0; k < 10; k++) {
    const py = brBaseY - 145 - k * 36 - (tau * 22) % 36;
    const px = brX + 60 + k * 32 + Math.sin(k * 1.1 + tau) * 22;
    const pr = 34 + k * 14;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .92); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .84, 0, 22), 1.6, seed + 90 + k, true);
    surface(c, puff, [px - pr, py - pr, pr * 2, pr * 2], {
      finish: 'ink', seed: seed + 110 + k, density: .16, color: alpha('#1c1917', .28)
    });
  }

  // 5. Lautan Pasir Dunes
  c.strokeStyle = alpha('#1c1917', .45); c.lineWidth = 1.3;
  for (let dy = brBaseY + 15; dy < 340; dy += 35) {
    const dune = [
      [-960, dy], [-480, dy + Math.sin(dy * .04) * 14],
      [40, dy - Math.cos(dy * .03) * 12], [560, dy + Math.sin(dy * .05) * 16], [960, dy - 8]
    ];
    wob(c, dune, 1.6, seed + 130 + dy);
  }

  // 6. Tengger Horseman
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
// 5. NAVAL ETCHING: PHINISI & RAJA AMPAT (v3)
// ============================================================
function drawPhinisiV3(c, cx, cy, scale = 1.35, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Natural Mushroom-Undercut Karst Limestone Islands
  const karsts = [
    [-520, 40, 180, 240, seed + 1],
    [-240, 15, 140, 190, seed + 2],
    [320, 25, 200, 260, seed + 3],
    [620, 55, 160, 210, seed + 4]
  ];

  karsts.forEach(([kx, ky, kw, kh, kSeed]) => {
    // Natural karst tower silhouette
    const kp = new Path2D();
    kp.moveTo(kx - kw * .26, ky);
    kp.bezierCurveTo(kx - kw * .18, ky - 32, kx - kw * .44, ky - kh * .55, kx - kw * .42, ky - kh * .7);
    kp.bezierCurveTo(kx - kw * .38, ky - kh * .88, kx - kw * .18, ky - kh * .96, kx, ky - kh);
    kp.bezierCurveTo(kx + kw * .18, ky - kh * .96, kx + kw * .38, ky - kh * .88, kx + kw * .42, ky - kh * .7);
    kp.bezierCurveTo(kx + kw * .44, ky - kh * .55, kx + kw * .18, ky - 32, kx + kw * .26, ky);
    kp.closePath();

    c.fillStyle = '#26444f'; c.fill(kp);
    dotScreen(c, kp, [kx - kw / 2, ky - kh, kw, kh], { cell: 6, color: '#13262e', density: .55, seed: kSeed });

    c.fillStyle = '#245634';
    for (let vx = kx - kw * .26; vx <= kx + kw * .26; vx += 15) {
      c.beginPath(); c.arc(vx, ky - kh + Math.abs(vx - kx) * .55, 10, 0, TAU); c.fill();
    }

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    c.stroke(kp);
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

  wob(c, [[155, 22], [300, -28]], 1.4, seed + 101);
  wob(c, [[165, 28], [295, -26]], 1.2, seed + 102);

  const cabin = [[-135, 22], [-135, -6], [-55, -6], [-55, 22]];
  c.fillStyle = '#824b27'; c.fill(polyPath(cabin));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, cabin, 1.2, seed + 103);

  wob(c, [[-165, 48], [-195, 105]], 1.6, seed + 104);
  wob(c, [[-150, 52], [-180, 108]], 1.6, seed + 105);

  wob(c, [[-30, 22], [-44, -195]], 1.8, seed + 106);
  wob(c, [[95, 22], [82, -178]], 1.8, seed + 107);

  wob(c, [[-40, -90], [65, -75]], 1.2, seed + 108);
  wob(c, [[84, -80], [170, -66]], 1.2, seed + 109);

  // 7 Billowing Sails with wind curvature (quadratic curves)
  const sails = [
    // 3 Jibs along bowsprit
    [[82, -155], [150, 0], [82, 0], 15],
    [[82, -166], [210, -10], [135, -4], 20],
    [[82, -175], [280, -20], [195, -12], 25],
    // Main Gaff Sails
    [[-40, -82], [60, -72], [-34, 8], 18],
    [[-42, -190], [55, -115], [-40, -92], 16],
    // Forward Gaff Sails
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
// 6. TOPOGRAPHIC LANDSCAPE: BALINESE SUBAK (v3)
// ============================================================
function drawSubakV3(c, cx, cy, scale = 1, tau = 0, seed = 66) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Distant Mountain Ridge behind terraces
  const mtRidge = [[-960, -120], [-450, -180], [0, -150], [450, -210], [960, -130]];
  c.strokeStyle = alpha('#1c1917', .35); c.lineWidth = 1.8;
  wob(c, mtRidge, 2.0, seed + 1);

  // Cascading Amphitheater Terraces
  const tiers = [
    { y: -80,  col: '#3d543b', hCol: '#263825' },
    { y: -10,  col: '#4c6849', hCol: '#30442e' },
    { y: 65,   col: '#3f583d', hCol: '#273b26' },
    { y: 145,  col: '#52724f', hCol: '#344b32' },
    { y: 225,  col: '#466244', hCol: '#2c402b' },
    { y: 310,  col: '#5a7c56', hCol: '#384f36' }
  ];

  tiers.forEach((tier, t) => {
    const y0 = tier.y;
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

    surface(c, sp, [-960, y0, 1920, 540 - y0], {
      finish: 'ink', seed: seed + t * 10, color: tier.hCol,
      density: .32, angle: .22 + t * .1, gap: 8
    });

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, pts.slice(0, 6), 1.8, seed + 100 + t);

    // Rice seedlings
    c.strokeStyle = alpha('#a8c99e', .7); c.lineWidth = 1.2;
    for (let rx = -900; rx < 900; rx += 45) {
      const ry = y0 + 26 + Math.sin(rx * .02 + t) * 16;
      wob(c, [[rx, ry], [rx + 3, ry + 12]], 0.8, seed + 200 + t * 40 + (rx | 0));
      wob(c, [[rx + 5, ry + 2], [rx + 9, ry + 14]], 0.8, seed + 201 + t * 40 + (rx | 0));
    }
  });

  // Coconut Palms
  function drawBotanicalPalm(px, py, h, sId) {
    c.strokeStyle = '#483324'; c.lineWidth = 11;
    const trunk = [[px, py], [px + 36, py - h * .52], [px + 22, py - h]];
    wob(c, trunk, 1.8, sId);

    c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.3;
    for (let l = 0.12; l < 0.95; l += 0.07) {
      const rx = lerp(px, px + 22, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 6, ry - 2], [rx + 6, ry + 2]], 0.8, sId + 10 + (l * 100 | 0));
    }

    c.fillStyle = '#6e542d';
    for (let cn = 0; cn < 6; cn++) {
      const ca = cn * 1.1;
      c.beginPath(); c.arc(px + 22 + Math.cos(ca) * 9, py - h + Math.sin(ca) * 7 + 4, 5.5, 0, TAU); c.fill();
    }

    for (let f = 0; f < 12; f++) {
      const a = (f / 12) * TAU;
      const frondLen = 120 + Math.sin(f * 2) * 22;
      const tipX = px + 22 + Math.cos(a) * frondLen;
      const tipY = py - h + Math.sin(a) * 70 + 35;
      const midX = px + 22 + Math.cos(a) * frondLen * .6;
      const midY = py - h + Math.sin(a) * 42 - 16;

      c.strokeStyle = '#204824'; c.lineWidth = 2.4;
      wob(c, [[px + 22, py - h], [midX, midY], [tipX, tipY]], 1.5, sId + 30 + f);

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

  // Water Temple Shrine
  const sx = -160, sy = 120;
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
  { name: 'tGaruda',    dur: 1.0, fn: (c) => { paper(c); drawGarudaV3(c, CX, CY, 1.7, 42); } },
  { name: 'tOrangutan', dur: 1.0, fn: (c) => { paper(c); drawOrangutanV3(c, CX, CY, 1.35, 55); } },
  { name: 'tKomodo',    dur: 1.0, fn: (c) => { paper(c); drawKomodoV3(c, CX, CY, 1.4, { walk: 0.4, tongue: true }, 77); } },
  { name: 'tCaldera',   dur: 1.0, fn: (c) => { paper(c); drawCalderaV3(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tPhinisi',   dur: 1.0, fn: (c) => { paper(c); drawPhinisiV3(c, CX, CY, 1.35, 0, 33); } },
  { name: 'tSubak',     dur: 1.0, fn: (c) => { paper(c); drawSubakV3(c, CX, CY, 1.0, 0, 66); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_suite_v3.html', html);
console.log('Written test_suite_v3.html');

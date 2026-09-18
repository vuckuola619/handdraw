// make_test_garuda.mjs
// Crafting an authentic, anatomical, heraldic Garuda Pancasila that follows the real official emblem and eagle anatomy.
import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Garuda Pancasila Masterpiece</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

function drawGarudaAuthentic(c, cx, cy, scale = 1.6, seed = 42) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // ----------------------------------------------------
  // 1. 17 FLIGHT FEATHERS ON EACH WING (17 Agustus)
  // ----------------------------------------------------
  // In the official emblem, wings are spread horizontally and curved upward at tips:
  for (const s of [-1, 1]) {
    c.save();

    // 17 Primary & Secondary Flight Feathers
    for (let k = 0; k < 17; k++) {
      const prog = k / 16; // 0 (top outermost) to 1 (bottom innermost)
      // Heraldic eagle wing: top feathers sweep outward and upward, bottom sweep horizontally
      const featherAngle = lerp(0.52, -0.12, prog);
      const length = lerp(270, 160, Math.pow(prog, 0.7));

      const origX = s * (52 + prog * 105);
      const origY = -38 + prog * 68;

      const tipX = origX + s * Math.cos(featherAngle) * length;
      const tipY = origY - Math.sin(featherAngle) * length;

      const w = lerp(16, 11, prog); // feather vane half-width
      const midX = (origX + tipX) / 2;
      const midY = (origY + tipY) / 2;

      // Organic curved feather vane
      const fp = new Path2D();
      fp.moveTo(origX, origY);
      // Leading edge (outer curve)
      fp.quadraticCurveTo(midX - s * Math.sin(featherAngle) * w * 1.2, midY - Math.cos(featherAngle) * w * 1.2, tipX, tipY);
      // Trailing edge (inner curve)
      fp.quadraticCurveTo(midX + s * Math.sin(featherAngle) * w * 0.9, midY + Math.cos(featherAngle) * w * 0.9, origX + s * 4, origY + 8);
      fp.closePath();

      c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d8a74b';
      c.fill(fp);

      // Central Quill / Shaft
      c.strokeStyle = '#8a5220'; c.lineWidth = 1.2;
      wob(c, [[origX, origY], [tipX - s * 2, tipY + 1]], 0.8, seed + 100 + k + (s === 1 ? 50 : 0));

      // Feather outline with crisp ink stroke
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
      c.stroke(fp);
    }

    // Covert Feathers (Base of wing)
    for (let cv = 0; cv < 7; cv++) {
      const p = cv / 6;
      const cx0 = s * (55 + p * 90), cy0 = -30 + p * 35;
      const cPts = [
        [cx0, cy0],
        [cx0 + s * 45, cy0 - 15],
        [cx0 + s * 55, cy0],
        [cx0 + s * 15, cy0 + 20]
      ];
      c.fillStyle = '#b88534'; c.fill(polyPath(cPts));
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
      wob(c, cPts, 1.0, seed + 300 + cv + (s === 1 ? 20 : 0), true);
    }

    c.restore();
  }

  // ----------------------------------------------------
  // 2. 8 TAIL FEATHERS (Bulan 8 - Agustus)
  // ----------------------------------------------------
  // Fanning downward gracefully from beneath the tail base
  for (let k = 0; k < 8; k++) {
    const prog = (k - 3.5) / 3.5; // -1 to +1
    const a = prog * 0.28; // fan angle
    const len = 175 + Math.cos(a) * 35;
    const origX = prog * 36, origY = 105;
    const tipX = Math.sin(a) * len * 1.3, tipY = origY + Math.cos(a) * len;
    const w = 18 - Math.abs(prog) * 3;

    const tPts = [
      [origX - w * 0.4, origY],
      [(origX + tipX) / 2 - w * 0.7, (origY + tipY) / 2],
      [tipX - w * 0.5, tipY - 8],
      [tipX, tipY],
      [tipX + w * 0.5, tipY - 8],
      [(origX + tipX) / 2 + w * 0.7, (origY + tipY) / 2],
      [origX + w * 0.4, origY]
    ];
    const tp = polyPath(tPts);
    c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d8a74b';
    c.fill(tp);

    // Tail quill
    c.strokeStyle = '#8a5220'; c.lineWidth = 1.1;
    wob(c, [[origX, origY], [tipX, tipY - 6]], 0.8, seed + 350 + k);

    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    wob(c, tPts, 1.2, seed + 370 + k, true);
  }

  // ----------------------------------------------------
  // 3. 19 BASE TAIL FEATHERS (Tahun 19xx)
  // ----------------------------------------------------
  for (let k = -9; k <= 9; k++) {
    const fx = k * 6.8, fy0 = 85, fy1 = 110 + Math.cos(k * 0.3) * 6;
    c.fillStyle = '#b88534';
    c.beginPath(); c.ellipse(fx, (fy0 + fy1) / 2, 4.5, 12, 0, 0, TAU); c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.3;
    wob(c, [[fx - 3.5, fy0], [fx, fy1], [fx + 3.5, fy0]], 0.8, seed + 400 + k, true);
  }

  // ----------------------------------------------------
  // 4. 45 NECK FEATHERS (Tahun xx45)
  // ----------------------------------------------------
  // Finely layered imbricated throat feathers
  for (let row = 0; row < 5; row++) {
    const nCols = 9 - (row % 2);
    for (let col = 0; col < nCols; col++) {
      const cxF = (col - (nCols - 1) / 2) * 8.0;
      const cyF = -56 + row * 7.5;
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
      wob(c, [[cxF - 3.5, cyF], [cxF, cyF + 6.5], [cxF + 3.5, cyF]], 0.6, seed + 450 + row * 10 + col);
    }
  }

  // ----------------------------------------------------
  // 5. RAPTOR HEAD & GOLDEN CREST (Elang Jawa Profile)
  // ----------------------------------------------------
  // Noble eagle head facing dexter (to its right)
  const headP = new Path2D();
  headP.moveTo(0, -50);
  headP.bezierCurveTo(28, -52, 48, -65, 54, -72);   // throat to mouth corner
  headP.bezierCurveTo(62, -80, 52, -92, 28, -98);   // forehead to crown
  headP.bezierCurveTo(5, -104, -15, -102, -26, -88);// crown to nape
  headP.bezierCurveTo(-30, -70, -15, -55, 0, -50);  // nape to neck
  headP.closePath();

  c.fillStyle = '#c6943f'; c.fill(headP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  c.stroke(headP);

  // Backward-Sweeping Eagle Crest (3 curved plumes curving back and down)
  for (let cr = 0; cr < 3; cr++) {
    const cP = new Path2D();
    const crBaseX = -5 - cr * 8, crBaseY = -96 + cr * 5;
    const crTipX = -32 - cr * 14, crTipY = -120 + cr * 12;
    cP.moveTo(crBaseX, crBaseY);
    cP.bezierCurveTo(crBaseX - 5, crBaseY - 20, crTipX + 10, crTipY - 8, crTipX, crTipY);
    cP.bezierCurveTo(crTipX + 12, crTipY + 8, crBaseX + 8, crBaseY - 8, crBaseX + 6, crBaseY + 6);
    cP.closePath();
    c.fillStyle = '#d8a74b'; c.fill(cP);
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.6;
    c.stroke(cP);
  }

  // Hooked Raptor Beak
  const beakP = new Path2D();
  beakP.moveTo(48, -90);
  beakP.bezierCurveTo(62, -85, 82, -80, 92, -72);    // upper beak ridge
  beakP.bezierCurveTo(90, -64, 82, -60, 72, -64);    // sharp hooked tip curve
  beakP.bezierCurveTo(60, -66, 52, -70, 52, -72);    // lower cutting edge
  beakP.closePath();

  c.fillStyle = '#7a3e1a'; c.fill(beakP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.stroke(beakP);

  // Beak cere line & nostril
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
  wob(c, [[52, -88], [58, -74]], 0.6, seed + 511);
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(60, -80, 2.8, 1.4, 0.35, 0, TAU); c.fill();

  // Piercing Raptor Eye with Golden Iris & Brow Ridge
  const eyeX = 32, eyeY = -82;
  c.fillStyle = '#f4d160';
  c.beginPath(); c.arc(eyeX, eyeY, 5.0, 0, TAU); c.fill();
  c.fillStyle = '#1c1917';
  c.beginPath(); c.arc(eyeX, eyeY, 2.5, 0, TAU); c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(eyeX + 1.2, eyeY - 1.2, 1.0, 0, TAU); c.fill();
  // Prominent supraorbital eagle brow
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[eyeX - 8, eyeY - 5], [eyeX, eyeY - 7], [eyeX + 10, eyeY - 4]], 0.6, seed + 515);

  // ----------------------------------------------------
  // 6. OFFICIAL HERALDIC SHIELD (Perisai Pancasila)
  // ----------------------------------------------------
  const sw = 60, shTop = -46, shBot = 104, shMid = 48;
  const shieldPts = [
    [-sw, shTop],
    [sw, shTop],
    [sw * 0.94, shMid],
    [0, shBot],
    [-sw * 0.94, shMid]
  ];
  const sp = polyPath(shieldPts);
  c.fillStyle = '#faf6ee'; c.fill(sp);

  // Red & White Heraldic Quarters (Checkerboard pattern)
  // Top-Right: Red (Banteng/Chain)
  // Top-Left: White (Beringin)
  // Bottom-Left: Red (Padi Kapas)
  // Bottom-Right: White
  c.fillStyle = '#cc3333';
  // Top right field
  c.fillRect(1, shTop + 2, sw - 3, (shMid - shTop) * 0.65);
  // Bottom left field
  c.fillRect(-sw * 0.92 + 2, shTop + (shMid - shTop) * 0.65, sw * 0.92 - 2, 58);

  // Central Thick Equator Line (Garis Khatulistiwa)
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.0;
  wob(c, [[0, shTop], [0, shBot - 4]], 0.6, seed + 600);
  wob(c, [[-sw + 4, shTop + (shMid - shTop) * 0.65], [sw - 4, shTop + (shMid - shTop) * 0.65]], 0.6, seed + 601);

  // Sila 1: Bintang Emas (Center Heart Escutcheon)
  const starBox = circPath(0, 16, 24);
  c.fillStyle = '#1c1917'; c.fill(starBox);
  c.strokeStyle = '#f4d160'; c.lineWidth = 1.4;
  aster(c, 0, 16, 5, 21, '#f4d160', seed + 610, 1);

  // Sila 2: Rantai Emas (Golden Chain - Round & Square Links)
  c.fillStyle = '#f4d160';
  for (let cl = 0; cl < 4; cl++) {
    const lkX = 32 + (cl % 2) * 5, lkY = -18 + cl * 8;
    if (cl % 2 === 0) {
      c.fillRect(lkX - 3, lkY - 3, 6, 6);
    } else {
      c.beginPath(); c.arc(lkX, lkY, 3.5, 0, TAU); c.fill();
    }
  }

  // Sila 3: Pohon Beringin (Sacred Banyan Tree with Spreading Canopy & Roots)
  const treeX = -32, treeY = 0;
  // Dense rounded foliage clusters
  c.fillStyle = '#3e6344';
  c.beginPath(); c.arc(treeX, treeY - 18, 14, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX - 10, treeY - 14, 10, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX + 10, treeY - 14, 10, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX - 5, treeY - 26, 9, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX + 5, treeY - 26, 9, 0, TAU); c.fill();
  // Trunk & aerial hanging roots
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[treeX, treeY - 8], [treeX, treeY + 12]], 0.6, seed + 620);
  c.lineWidth = 1.0;
  wob(c, [[treeX - 6, treeY - 6], [treeX - 8, treeY + 10]], 0.6, seed + 621);
  wob(c, [[treeX + 6, treeY - 6], [treeX + 8, treeY + 10]], 0.6, seed + 622);

  // Sila 4: Kepala Banteng (Powerful Bull Head with Curved Horns)
  const bX = 32, bY = 52;
  c.fillStyle = '#1c1917';
  // Muzzle & Head
  c.beginPath(); c.ellipse(bX, bY + 4, 9, 11, 0, 0, TAU); c.fill();
  c.beginPath(); c.arc(bX, bY - 4, 11, 0, TAU); c.fill();
  // Curved Symmetrical Horns
  c.strokeStyle = '#faf6ee'; c.lineWidth = 2.4;
  wob(c, [[bX - 6, bY - 6], [bX - 14, bY - 14], [bX - 8, bY - 22]], 0.8, seed + 630);
  wob(c, [[bX + 6, bY - 6], [bX + 14, bY - 14], [bX + 8, bY - 22]], 0.8, seed + 631);
  // Alert Ears
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(bX - 12, bY - 2, 5, 2.5, -0.4, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(bX + 12, bY - 2, 5, 2.5, 0.4, 0, TAU); c.fill();

  // Sila 5: Padi dan Kapas (Rice Sheaf on left, Cotton Blossoms on right)
  const pkX = -32, pkY = 52;
  // Golden Rice Grains (Padi)
  c.fillStyle = '#f4d160';
  for (let g = 0; g < 5; g++) {
    c.beginPath(); c.ellipse(pkX - 8 + (g % 2) * 3, pkY - 15 + g * 7, 3.5, 2, 0.5, 0, TAU); c.fill();
  }
  // White Cotton Blossoms (Kapas)
  for (let ct = 0; ct < 3; ct++) {
    const cY = pkY - 10 + ct * 11;
    c.fillStyle = '#4a614e';
    c.beginPath(); c.arc(pkX + 6, cY + 3, 3, 0, TAU); c.fill(); // sepal
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(pkX + 6, cY, 4.5, 0, TAU); c.fill(); // boll
  }

  // Golden Heraldic Shield Border
  c.strokeStyle = '#c6943f'; c.lineWidth = 4.2;
  wob(c, shieldPts, 1.4, seed + 640, true);
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
  wob(c, shieldPts, 1.0, seed + 641, true);

  // ----------------------------------------------------
  // 7. GOLDEN TALONS GRIPPING THE WHITE BANNER
  // ----------------------------------------------------
  const ribbonPts = [
    [-175, 112], [175, 112], [165, 146], [-165, 146]
  ];
  const rp = polyPath(ribbonPts);
  c.fillStyle = '#faf6ee'; c.fill(rp);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, ribbonPts, 1.4, seed + 650, true);

  // Folded ribbon swallow-tail ends
  for (const s of [-1, 1]) {
    const endPts = [
      [s * 175, 112], [s * 205, 118], [s * 192, 132], [s * 208, 148], [s * 165, 146]
    ];
    c.fillStyle = '#ede5d5'; c.fill(polyPath(endPts));
    wob(c, endPts, 1.2, seed + 655 + s, true);
  }

  // Muscular Raptor Legs & 4 Hooked Black Claws wrapping around ribbon
  for (const s of [-1, 1]) {
    const legX = s * 68, legY = 110;
    // Golden scaled tarsus
    c.strokeStyle = '#c6943f'; c.lineWidth = 8.5;
    wob(c, [[legX - s * 14, legY - 18], [legX, legY]], 0.8, seed + 660 + s);
    c.strokeStyle = '#8a5220'; c.lineWidth = 1.0;
    // Scale marks
    for (let sc = 0; sc < 4; sc++) {
      const sy = legY - 15 + sc * 4;
      wob(c, [[legX - s * 14 + sc * 3 * s - 4, sy], [legX - s * 14 + sc * 3 * s + 4, sy]], 0.6, seed + 665 + sc);
    }
    // 3 Front Claws gripping over ribbon edge
    for (let cl = -1; cl <= 1; cl++) {
      const cxCl = legX + cl * 8;
      c.fillStyle = '#1c1917';
      const claw = [
        [cxCl - 3, legY - 4],
        [cxCl + 3, legY - 4],
        [cxCl + 4 + s * 2, legY + 12],
        [cxCl - 1 + s * 2, legY + 16],
        [cxCl - 4, legY + 8]
      ];
      c.fill(polyPath(claw));
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
      wob(c, claw, 0.6, seed + 670 + cl + s * 10, true);
    }
  }

  // Clean Typography on the Ribbon: BHINNEKA TUNGGAL IKA
  c.fillStyle = '#1c1917';
  c.font = 'bold 15px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('BHINNEKA TUNGGAL IKA', 0, 135);

  c.restore();
}

const TIMELINE = [
  { name: 'garuda', dur: 1.0, fn: (c) => { paper(c); drawGarudaAuthentic(c, CX, CY, 1.8, 42); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_garuda.html', html);
console.log('Written test_garuda.html');

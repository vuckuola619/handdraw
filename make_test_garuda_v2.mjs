// make_test_garuda_v2.mjs
// Authentic heraldic and anatomical Garuda Pancasila following the real national emblem.
import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Garuda Pancasila Masterpiece v2</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

function drawGarudaMasterpieceV2(c, cx, cy, scale = 1.65, seed = 42) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // -----------------------------------------------------------
  // 1. 17 FLIGHT FEATHERS ON EACH WING (17 Agustus)
  // -----------------------------------------------------------
  // The official Indonesian Garuda has wings that sweep majestically outward
  // and upward. Each wing has 17 distinct feathers with natural curved vanes,
  // rounded tips, and visible central quills.
  for (const s of [-1, 1]) {
    c.save();

    // 17 Primary and Secondary feathers
    for (let k = 0; k < 17; k++) {
      const prog = k / 16; // 0 (top/outermost) to 1 (bottom/innermost)
      
      // Outer feathers sweep up and out; inner feathers sweep horizontally
      // Natural arching curve:
      const shoulderX = s * 45, shoulderY = -20;
      const baseDist = lerp(45, 140, prog);
      const baseY = lerp(-40, 45, prog);
      const baseX = s * baseDist;

      // Feather length and angle
      const angle = lerp(0.58, -0.05, Math.pow(prog, 0.85)); // radians above horizontal
      const length = lerp(280, 165, Math.pow(prog, 0.65));

      // Natural curved path for the quill
      const midCtrlX = baseX + s * Math.cos(angle + 0.12) * (length * 0.55);
      const midCtrlY = baseY - Math.sin(angle + 0.12) * (length * 0.55) - 15;
      const tipX = baseX + s * Math.cos(angle) * length;
      const tipY = baseY - Math.sin(angle) * length;

      // Vane width
      const vW = lerp(14, 10, prog);

      // Feather contour using quadratic/bezier curves
      const fp = new Path2D();
      fp.moveTo(baseX, baseY);
      // Leading (outer) edge - graceful upward arch
      fp.quadraticCurveTo(
        midCtrlX - s * Math.sin(angle) * vW * 1.1,
        midCtrlY - Math.cos(angle) * vW * 1.1,
        tipX, tipY
      );
      // Trailing (inner) edge - slightly wider vane
      fp.quadraticCurveTo(
        midCtrlX + s * Math.sin(angle) * vW * 0.9,
        midCtrlY + Math.cos(angle) * vW * 0.9,
        baseX + s * 5, baseY + 9
      );
      fp.closePath();

      // Alternating golden feather tones
      c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d8a74b';
      c.fill(fp);

      // Subtle feather vane hatching
      surface(c, fp, [Math.min(baseX, tipX) - 20, Math.min(baseY, tipY) - 20, Math.abs(tipX - baseX) + 40, Math.abs(tipY - baseY) + 40], {
        finish: 'ink', seed: seed + k + (s === 1 ? 50 : 0),
        density: .12, color: alpha('#8a5220', .35), gap: 6, len: 14
      });

      // Central Quill / Shaft (Rachis)
      c.strokeStyle = '#8a5220'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(baseX, baseY);
      c.quadraticCurveTo(midCtrlX, midCtrlY, tipX - s * 2, tipY + 1);
      c.stroke();

      // Sharp ink contour
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
      c.stroke(fp);
    }

    // Covert Feathers (Base of wing / shoulder covert layers)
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

  // -----------------------------------------------------------
  // 2. 8 TAIL FEATHERS (Bulan 8 - Agustus)
  // -----------------------------------------------------------
  // Splayed gracefully downward in an authentic fan
  for (let k = 0; k < 8; k++) {
    const prog = (k - 3.5) / 3.5; // -1 to +1
    const a = prog * 0.26; // fan angle
    const len = 185 + Math.cos(a) * 35;
    const origX = prog * 38, origY = 108;
    const tipX = Math.sin(a) * len * 1.25, tipY = origY + Math.cos(a) * len;
    const w = 20 - Math.abs(prog) * 3.5;

    const midX = (origX + tipX) / 2;
    const midY = (origY + tipY) / 2;

    const tp = new Path2D();
    tp.moveTo(origX - w * 0.4, origY);
    tp.quadraticCurveTo(midX - w * 0.7, midY, tipX - w * 0.5, tipY - 8);
    tp.quadraticCurveTo(tipX, tipY, tipX + w * 0.5, tipY - 8);
    tp.quadraticCurveTo(midX + w * 0.7, midY, origX + w * 0.4, origY);
    tp.closePath();

    c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d8a74b';
    c.fill(tp);

    // Quill
    c.strokeStyle = '#8a5220'; c.lineWidth = 1.3;
    wob(c, [[origX, origY], [tipX, tipY - 6]], 0.8, seed + 350 + k);

    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    c.stroke(tp);
  }

  // -----------------------------------------------------------
  // 3. 19 BASE TAIL FEATHERS (Tahun 19xx)
  // -----------------------------------------------------------
  for (let k = -9; k <= 9; k++) {
    const fx = k * 6.5, fy0 = 88, fy1 = 112 + Math.cos(k * 0.3) * 6;
    c.fillStyle = '#b88534';
    c.beginPath(); c.ellipse(fx, (fy0 + fy1) / 2, 4.0, 11, 0, 0, TAU); c.fill();
    c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
    wob(c, [[fx - 3.5, fy0], [fx, fy1], [fx + 3.5, fy0]], 0.6, seed + 400 + k, true);
  }

  // -----------------------------------------------------------
  // 4. 45 NECK FEATHERS (Tahun xx45)
  // -----------------------------------------------------------
  // 5 rows of finely layered imbricated neck feathers
  for (let row = 0; row < 5; row++) {
    const nCols = 9 - (row % 2);
    for (let col = 0; col < nCols; col++) {
      const cxF = (col - (nCols - 1) / 2) * 7.8;
      const cyF = -55 + row * 7.5;
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.2;
      wob(c, [[cxF - 3.5, cyF], [cxF, cyF + 6.5], [cxF + 3.5, cyF]], 0.6, seed + 450 + row * 10 + col);
    }
  }

  // -----------------------------------------------------------
  // 5. RAPTOR HEAD & CREST (Elang Jawa Profile - Majestic & Proud)
  // -----------------------------------------------------------
  // Powerful, elevated eagle head facing right (dexter)
  const headP = new Path2D();
  headP.moveTo(-25, -46);                             // back of neck at shield
  headP.bezierCurveTo(-34, -75, -25, -112, 10, -124);  // nape up to regal crown
  headP.bezierCurveTo(26, -124, 40, -115, 48, -102);  // crown to forehead & cere base
  headP.lineTo(54, -86);                              // cere base to gape
  headP.bezierCurveTo(40, -74, 20, -60, 5, -46);      // throat and throat ruff down to shield
  headP.closePath();

  c.fillStyle = '#c6943f'; c.fill(headP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  c.stroke(headP);

  // Layered feather ruff on neck (overlapping curved feather groups)
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.3;
  for (let r = 0; r < 4; r++) {
    const yR = -60 - r * 14;
    for (let f = -1; f <= 1; f++) {
      const xF = f * 12;
      wob(c, [[xF - 7, yR], [xF, yR + 8], [xF + 7, yR]], 0.6, seed + 480 + r * 5 + f);
    }
  }

  // 3 Regal Backward-Sweeping Crest Plumes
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

  // Sharp Hooked Raptor Beak (Bold culmen curving sharply downward)
  const beakP = new Path2D();
  beakP.moveTo(48, -102);                             // top of beak at cere
  beakP.bezierCurveTo(72, -98, 92, -88, 96, -72);     // culmen ridge curving down
  beakP.bezierCurveTo(94, -62, 85, -60, 80, -64);     // sharp curved taloned hook tip
  beakP.bezierCurveTo(72, -74, 62, -82, 54, -86);     // cutting tomium edge back to gape
  beakP.closePath();

  c.fillStyle = '#6e3512'; c.fill(beakP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  c.stroke(beakP);

  // Cere (Bright yellow-gold fleshy nasal base)
  const cereP = new Path2D();
  cereP.moveTo(44, -104);
  cereP.lineTo(52, -100);
  cereP.lineTo(56, -85);
  cereP.lineTo(47, -88);
  cereP.closePath();
  c.fillStyle = '#f4d160'; c.fill(cereP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.4; c.stroke(cereP);

  // Oval nostril slit in cere
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(50, -94, 3.2, 1.5, 0.45, 0, TAU); c.fill();

  // Fierce Piercing Raptor Eye with Hooded Supraorbital Brow Ridge
  const eyeX = 26, eyeY = -98;
  c.fillStyle = '#f4d160'; // bright amber golden iris
  c.beginPath(); c.arc(eyeX, eyeY, 5.5, 0, TAU); c.fill();
  c.fillStyle = '#1c1917'; // pupil
  c.beginPath(); c.arc(eyeX, eyeY, 2.8, 0, TAU); c.fill();
  c.fillStyle = '#ffffff'; // specular catchlight
  c.beginPath(); c.arc(eyeX + 1.4, eyeY - 1.4, 1.2, 0, TAU); c.fill();

  // Heavy Hooded Brow Ridge
  c.strokeStyle = '#1c1917'; c.lineWidth = 3.0;
  wob(c, [[eyeX - 10, eyeY - 6], [eyeX, eyeY - 8], [eyeX + 12, eyeY - 5]], 0.6, seed + 515);

  // -----------------------------------------------------------
  // 6. OFFICIAL HERALDIC SHIELD (Perisai Pancasila)
  // -----------------------------------------------------------
  const sw = 62, shTop = -46, shBot = 105, shMid = 46;
  const shieldPts = [
    [-sw, shTop],
    [sw, shTop],
    [sw * 0.94, shMid],
    [0, shBot],
    [-sw * 0.94, shMid]
  ];
  const sp = polyPath(shieldPts);
  c.fillStyle = '#faf6ee'; c.fill(sp);

  // Red & White Quarters
  c.fillStyle = '#cc3333';
  // Top right (Banteng / Chain)
  c.fillRect(1, shTop + 2, sw - 3, (shMid - shTop) * 0.65);
  // Bottom left (Padi Kapas)
  c.fillRect(-sw * 0.92 + 2, shTop + (shMid - shTop) * 0.65, sw * 0.92 - 2, 60);

  // Equator Line (Thick black horizontal line across center)
  c.strokeStyle = '#1c1917'; c.lineWidth = 4.2;
  wob(c, [[0, shTop], [0, shBot - 4]], 0.6, seed + 600);
  wob(c, [[-sw + 4, shTop + (shMid - shTop) * 0.65], [sw - 4, shTop + (shMid - shTop) * 0.65]], 0.6, seed + 601);

  // Sila 1: Golden Star on Black Shield in Center (Bintang Emas)
  const starShield = circPath(0, 16, 24);
  c.fillStyle = '#1c1917'; c.fill(starShield);
  c.strokeStyle = '#f4d160'; c.lineWidth = 1.4;
  aster(c, 0, 16, 5, 21, '#f4d160', seed + 610, 1);

  // Sila 2: Rantai Emas (Golden Chain - Alternating Square & Round Links)
  c.fillStyle = '#f4d160';
  for (let cl = 0; cl < 4; cl++) {
    const lkX = 32 + (cl % 2) * 5, lkY = -18 + cl * 8;
    if (cl % 2 === 0) {
      c.fillRect(lkX - 3, lkY - 3, 6, 6);
    } else {
      c.beginPath(); c.arc(lkX, lkY, 3.5, 0, TAU); c.fill();
    }
  }

  // Sila 3: Pohon Beringin (Sacred Banyan Tree with Hanging Aerial Roots)
  const treeX = -32, treeY = 0;
  c.fillStyle = '#3a623e';
  c.beginPath(); c.arc(treeX, treeY - 18, 14, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX - 10, treeY - 14, 10, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX + 10, treeY - 14, 10, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX - 5, treeY - 26, 9, 0, TAU); c.fill();
  c.beginPath(); c.arc(treeX + 5, treeY - 26, 9, 0, TAU); c.fill();
  // Trunk & aerial roots
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, [[treeX, treeY - 8], [treeX, treeY + 12]], 0.6, seed + 620);
  c.lineWidth = 1.0;
  wob(c, [[treeX - 6, treeY - 6], [treeX - 8, treeY + 10]], 0.6, seed + 621);
  wob(c, [[treeX + 6, treeY - 6], [treeX + 8, treeY + 10]], 0.6, seed + 622);

  // Sila 4: Kepala Banteng (Wild Bull Head with Curved Horns)
  const bX = 32, bY = 52;
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(bX, bY + 4, 9, 11, 0, 0, TAU); c.fill();
  c.beginPath(); c.arc(bX, bY - 4, 11, 0, TAU); c.fill();
  // Curved Horns
  c.strokeStyle = '#faf6ee'; c.lineWidth = 2.4;
  wob(c, [[bX - 6, bY - 6], [bX - 14, bY - 14], [bX - 8, bY - 22]], 0.8, seed + 630);
  wob(c, [[bX + 6, bY - 6], [bX + 14, bY - 14], [bX + 8, bY - 22]], 0.8, seed + 631);
  // Alert Ears
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(bX - 12, bY - 2, 5, 2.5, -0.4, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(bX + 12, bY - 2, 5, 2.5, 0.4, 0, TAU); c.fill();

  // Sila 5: Padi dan Kapas (Rice Sheaf on left, Cotton on right)
  const pkX = -32, pkY = 52;
  c.fillStyle = '#f4d160';
  for (let g = 0; g < 5; g++) {
    c.beginPath(); c.ellipse(pkX - 8 + (g % 2) * 3, pkY - 15 + g * 7, 3.5, 2, 0.5, 0, TAU); c.fill();
  }
  for (let ct = 0; ct < 3; ct++) {
    const cY = pkY - 10 + ct * 11;
    c.fillStyle = '#4a614e';
    c.beginPath(); c.arc(pkX + 6, cY + 3, 3, 0, TAU); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(pkX + 6, cY, 4.5, 0, TAU); c.fill();
  }

  // Golden Shield Rim
  c.strokeStyle = '#c6943f'; c.lineWidth = 4.2;
  wob(c, shieldPts, 1.4, seed + 640, true);
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.4;
  wob(c, shieldPts, 1.0, seed + 641, true);

  // -----------------------------------------------------------
  // 7. GOLDEN TALONS GRIPPING THE WHITE BANNER
  // -----------------------------------------------------------
  const ribbonPts = [
    [-175, 114], [175, 114], [165, 148], [-165, 148]
  ];
  const rp = polyPath(ribbonPts);
  c.fillStyle = '#faf6ee'; c.fill(rp);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
  wob(c, ribbonPts, 1.4, seed + 650, true);

  // Swallowtail folded ribbon ends
  for (const s of [-1, 1]) {
    const endPts = [
      [s * 175, 114], [s * 208, 120], [s * 194, 134], [s * 210, 150], [s * 165, 148]
    ];
    c.fillStyle = '#ede5d5'; c.fill(polyPath(endPts));
    wob(c, endPts, 1.2, seed + 655 + s, true);
  }

  // Scaled Golden Legs & 4 Hooked Black Claws wrapping over ribbon
  for (const s of [-1, 1]) {
    const legX = s * 68, legY = 112;
    c.strokeStyle = '#c6943f'; c.lineWidth = 9.0;
    wob(c, [[legX - s * 14, legY - 18], [legX, legY]], 0.8, seed + 660 + s);
    c.strokeStyle = '#8a5220'; c.lineWidth = 1.0;
    for (let sc = 0; sc < 4; sc++) {
      const sy = legY - 15 + sc * 4;
      wob(c, [[legX - s * 14 + sc * 3 * s - 4, sy], [legX - s * 14 + sc * 3 * s + 4, sy]], 0.6, seed + 665 + sc);
    }
    // 3 Front Claws gripping over ribbon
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
  c.fillText('BHINNEKA TUNGGAL IKA', 0, 137);

  c.restore();
}

const TIMELINE = [
  { name: 'garudaV2', dur: 1.0, fn: (c) => { paper(c); drawGarudaMasterpieceV2(c, CX, CY, 1.7, 42); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_garuda_v2.html', html);
console.log('Written test_garuda_v2.html');

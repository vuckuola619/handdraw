// test_masterpiece_drawings.mjs
// Generates test_art.html to spot-check all authentic organic drawing functions.
import fs from 'fs';

const testHtml = `<!doctype html>
<meta charset="utf-8">
<title>Test Anthropic Editorial Art</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

const palAnthropic = makePalette({
  paper: '#faf6ee',
  paperBand: null,
  ink: '#1c1917',
  fills: ['#cc785c', '#4a614e', '#c6943f', '#364a56', '#8c4a34', '#eadecb', '#253526', '#802a24'],
  night: '#13110f',
  accents: ['#cc785c', '#4a614e', '#c6943f', '#d97757'],
  inks: ['#cc785c', '#4a614e', '#364a56', '#c6943f'],
  finish: 'ink'
}, 'paperInk');
usePalette(palAnthropic);

// ----------------------------------------------------
// 1. ACCURATE ARCHIPELAGO CARTOGRAPHY
// ----------------------------------------------------
function drawArchipelagoRealistic(c, cx, cy, scale, color, seed = 1) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.fillStyle = color;
  c.strokeStyle = PAL.ink;
  c.lineWidth = 1.3;
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const drawIsle = (pts, sId, close = true, withWaterline = true) => {
    const p = polyPath(pts, close);
    c.fill(p);
    wob(c, pts, 0.8, seed + sId, close);
    if (withWaterline) {
      c.save();
      c.strokeStyle = alpha(PAL.accents[0], .28);
      c.lineWidth = 0.75;
      c.setLineDash([3, 3]);
      wob(c, pts.map(([x, y]) => [x * 1.025, y * 1.025]), 1.0, seed + sId + 50, close);
      c.restore();
    }
  };

  // SUMATRA (Curved realistic coastline with Bukit Barisan spine)
  const sumatra = [
    [-555, -230], [-542, -218], [-528, -200], [-510, -175], [-492, -150],
    [-472, -125], [-450, -95], [-428, -65], [-405, -30], [-380, 5],
    [-355, 42], [-328, 80], [-300, 118], [-272, 150], [-250, 172],
    [-230, 185], [-218, 180], [-225, 162], [-238, 138], [-252, 108],
    [-270, 72], [-292, 35], [-315, -2], [-340, -38], [-368, -72],
    [-400, -108], [-435, -145], [-470, -180], [-505, -210], [-535, -228], [-555, -230]
  ];
  drawIsle(sumatra, 1);

  // Bukit Barisan mountain ridges
  c.save();
  c.strokeStyle = alpha(PAL.ink, .6);
  c.lineWidth = 1.0;
  for (let i = 2; i < sumatra.length - 6; i += 2) {
    const [mx, my] = sumatra[i];
    const px = mx + 9, py = my - 6;
    wob(c, [[px - 5, py + 4], [px, py - 4], [px + 5, py + 4]], 0.8, seed + 100 + i);
  }
  c.restore();

  // Sumatra offshore islands
  drawIsle([[-558, -242], [-548, -246], [-550, -236]], 2); // Weh
  drawIsle([[-475, -82], [-458, -60], [-462, -40], [-478, -62]], 3); // Nias
  drawIsle([[-410, 8], [-392, 34], [-396, 54], [-414, 28]], 4); // Siberut
  drawIsle([[-376, 64], [-364, 78], [-368, 90], [-380, 74]], 5); // Sipora
  drawIsle([[-356, 100], [-344, 114], [-348, 128], [-360, 110]], 6); // Pagai
  drawIsle([[-302, 172], [-290, 182], [-296, 192], [-306, 180]], 7); // Enggano
  drawIsle([[-248, 32], [-228, 46], [-232, 76], [-254, 60], [-258, 42]], 8); // Bangka
  drawIsle([[-212, 70], [-198, 80], [-202, 96], [-218, 86]], 9); // Belitung
  drawIsle([[-306, -65], [-292, -56], [-294, -44], [-308, -52]], 10); // Batam/Bintan

  // JAVA & MADURA (Volcanic spine, Muria bulge, Blambangan)
  const java = [
    [-225, 172], [-202, 170], [-175, 172], [-150, 173], [-125, 173],
    [-98, 176], [-70, 178], [-44, 180], [-15, 180], [10, 164],
    [26, 162], [38, 172], [52, 177], [80, 180], [105, 184],
    [130, 190], [150, 193], [172, 194], [192, 190], [206, 196],
    [210, 212], [195, 220], [165, 220], [128, 218], [75, 216],
    [28, 214], [-22, 212], [-66, 210], [-102, 210], [-152, 204],
    [-215, 188], [-225, 172]
  ];
  drawIsle(java, 11);

  // Madura
  drawIsle([[118, 174], [158, 168], [188, 172], [184, 182], [138, 184], [118, 180]], 12);

  // Java Volcano peaks
  c.save();
  c.strokeStyle = alpha(PAL.ink, .65);
  c.lineWidth = 1.0;
  for (const vx of [-180, -115, -40, 48, 130, 180]) {
    wob(c, [[vx - 4, 198], [vx, 190], [vx + 4, 198]], 0.8, seed + 120 + vx);
  }
  c.restore();

  // KALIMANTAN (BORNEO) (Real organic coastline with deltas and peninsulas)
  const kalimantan = [
    [-212, -82], [-220, -52], [-218, -25], [-215, 4], [-206, 34],
    [-190, 66], [-175, 88], [-145, 96], [-125, 88], [-95, 86],
    [-68, 80], [-64, 60], [-52, 30], [-36, 4], [-22, -26],
    [-35, -66], [-40, -94], [-44, -116], [-54, -136], [-84, -150],
    [-124, -130], [-160, -100], [-194, -80], [-212, -82]
  ];
  drawIsle(kalimantan, 13);

  // SULAWESI (Accurate 4 organic peninsulas & 3 gulfs)
  const sulawesi = [
    [30, 22],
    // North Peninsula
    [32, -18], [36, -48], [44, -78], [70, -96], [96, -102], [108, -95],
    [96, -78], [76, -60], [54, -38], [42, -12],
    // East Peninsula
    [68, -10], [98, -2], [122, 10], [96, 16], [52, 20],
    // Southeast Peninsula
    [68, 40], [82, 70], [72, 92], [54, 74], [42, 46],
    // South Peninsula
    [38, 74], [28, 104], [14, 124], [4, 104], [16, 66], [22, 34],
    [30, 22]
  ];
  drawIsle(sulawesi, 14);

  // Buton & Muna
  drawIsle([[72, 102], [82, 118], [70, 132], [60, 114]], 15);
  drawIsle([[54, 100], [62, 114], [52, 124], [46, 110]], 16);

  // LESSER SUNDAS
  drawIsle([[212, 196], [232, 192], [240, 204], [222, 208], [210, 202]], 17); // Bali
  drawIsle([[248, 194], [268, 192], [272, 206], [252, 208]], 18); // Lombok
  drawIsle([[280, 193], [318, 191], [326, 206], [284, 208]], 19); // Sumbawa
  drawIsle([[334, 198], [342, 195], [344, 203], [336, 204]], 20); // Komodo
  drawIsle([[352, 194], [402, 192], [410, 204], [356, 206]], 21); // Flores
  drawIsle([[322, 222], [362, 218], [370, 232], [328, 234]], 22); // Sumba
  drawIsle([[424, 204], [480, 186], [490, 200], [434, 216]], 23); // Timor

  // MALUKU
  const halmahera = [
    [154, -88], [162, -112], [174, -92], [186, -72], [172, -58],
    [188, -38], [168, -32], [176, -10], [156, -20], [144, -58], [154, -88]
  ];
  drawIsle(halmahera, 24);
  drawIsle([[178, 20], [232, 16], [238, 28], [184, 32]], 25); // Seram
  drawIsle([[142, 18], [166, 16], [168, 30], [144, 32]], 26); // Buru
  drawIsle([[216, 46], [222, 43], [218, 50]], 27); // Banda

  // PAPUA (Bird's Head, Bomberai, Cenderawasih Bay, South plains)
  const papua = [
    [254, -38], [270, -56], [300, -58], [312, -40], [298, -18],
    [304, 8], [274, 10], [254, 26], [280, 36], [300, 20],
    [318, -12], [366, -28], [426, -30], [464, -30],
    [464, 86],
    [424, 100], [380, 76], [340, 50], [304, 14],
    [254, -38]
  ];
  drawIsle(papua, 28);

  // Puncak Jaya Snowcaps
  c.save();
  c.strokeStyle = '#faf6ee';
  c.lineWidth = 2.4;
  wob(c, [[334, 26], [364, 20], [394, 23], [434, 18]], 1.2, seed + 140);
  c.restore();

  drawIsle([[242, -54], [252, -64], [246, -52]], 29); // Waigeo
  drawIsle([[238, -8], [250, 4], [242, 6]], 30); // Misool
  drawIsle([[328, -56], [348, -52], [342, -42], [324, -46]], 31); // Biak

  c.restore();
}

// ----------------------------------------------------
// 2. GEOLOGICAL ETCHING: BROMO, BATOK & SEMERU
// ----------------------------------------------------
function drawBromoAccurate(c, cx, cy, tau = 0, seed = 50) {
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // 1. Mount Semeru in the background (stratovolcano with steep scree slopes)
  const smX = cx + 380, smY = cy + 120, smH = 380, smW = 440;
  const semeruPts = [
    [smX - smW / 2, smY],
    [smX - 35, smY - smH],
    [smX + 35, smY - smH],
    [smX + smW / 2, smY]
  ];
  const sp = polyPath(semeruPts);
  c.fillStyle = '#414e59'; c.fill(sp);
  surface(c, sp, [smX - smW / 2, smY - smH, smW, smH], { finish: 'ink', seed: seed + 1, density: .35, angle: .75 });
  c.strokeStyle = PAL.ink; c.lineWidth = 2.2;
  wob(c, semeruPts, 1.6, seed + 2);
  // Semeru small summit puff
  for (let k = 0; k < 3; k++) {
    const puff = circPath(smX + 15 + k * 14, smY - smH - 20 - k * 18, 16 + k * 8);
    c.fillStyle = alpha(PAL.paper, .85); c.fill(puff);
    wob(c, ellPts(smX + 15 + k * 14, smY - smH - 20 - k * 18, 16 + k * 8, 14 + k * 7, 0, 16), 1.2, seed + 3 + k, true);
  }

  // 2. Mount Batok (Truncated cone with 28 vertical erosion gullies/ribs)
  const btX = cx - 260, btY = cy + 150, btH = 290, btW = 500;
  const batokPts = [
    [btX - btW / 2, btY],
    [btX - 80, btY - btH],
    [btX + 80, btY - btH],
    [btX + btW / 2, btY]
  ];
  const bp = polyPath(batokPts);
  c.fillStyle = '#485e49'; c.fill(bp); // lush volcanic moss green
  c.save(); c.clip(bp);
  // Vertical fluting / erosion gullies radiating down from crater rim
  c.strokeStyle = alpha(PAL.ink, .75); c.lineWidth = 1.8;
  for (let x = btX - btW / 2 + 10; x <= btX + btW / 2 - 10; x += 16) {
    const progress = (x - (btX - btW / 2)) / btW;
    const topX = btX - 75 + progress * 150;
    const ribPts = [[topX, btY - btH], [(topX + x) / 2 + (progress - 0.5) * 20, btY - btH * 0.45], [x, btY]];
    wob(c, ribPts, 1.4, seed + 10 + (x | 0));
  }
  c.restore();
  c.strokeStyle = PAL.ink; c.lineWidth = 2.6;
  wob(c, batokPts, 1.8, seed + 11, true);

  // 3. Mount Bromo Caldera & Rugged Active Crater
  const brX = cx + 110, brY = cy + 150;
  const bromoPts = [
    [cx - 110, brY],
    [cx + 10, brY - 140],
    [cx + 210, brY - 140],
    [cx + 340, brY]
  ];
  const brp = polyPath(bromoPts);
  c.fillStyle = '#6e5e4d'; c.fill(brp);
  surface(c, brp, [cx - 110, brY - 140, 450, 140], { finish: 'ink', seed: seed + 20, density: .38, angle: -.6 });
  c.strokeStyle = PAL.ink; c.lineWidth = 2.6;
  wob(c, bromoPts, 1.8, seed + 21);

  // Bromo Crater Ellipse with Sulfur crust
  const crater = ellPath(cx + 110, brY - 140, 105, 26);
  c.fillStyle = '#c6943f'; c.fill(crater);
  wob(c, ellPts(cx + 110, brY - 140, 105, 26, 0, 32), 1.5, seed + 22, true);

  // 4. Volcanic Billowing Ash Plumes rising toward upper right (CLEAR OF TITLE)
  for (let k = 0; k < 8; k++) {
    const py = brY - 170 - k * 38 - (tau * 20) % 38;
    const px = cx + 120 + k * 28 + Math.sin(k * 1.2 + tau) * 25;
    const pr = 34 + k * 14;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .92); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .82, 0, 24), 1.8, seed + 30 + k, true);
  }

  // 5. Lautan Pasir (Sea of Sand) Dune Ridges
  c.save();
  c.strokeStyle = alpha(PAL.ink, .45);
  c.lineWidth = 1.3;
  for (let dy = brY + 15; dy < 1080 - 70; dy += 45) {
    const dune = [
      [0, dy],
      [cx - 380, dy + 16],
      [cx + 120, dy - 14],
      [cx + 520, dy + 18],
      [1920, dy - 10]
    ];
    wob(c, dune, 1.6, seed + 40 + dy);
  }

  // Tengger horse and rider
  const hx = cx - 120, hy = brY + 110;
  c.fillStyle = PAL.ink;
  c.fillRect(hx - 24, hy - 14, 48, 18);
  c.fillRect(hx + 18, hy - 32, 14, 24);
  c.fillRect(hx - 20, hy + 4, 6, 26);
  c.fillRect(hx + 14, hy + 4, 6, 26);
  c.fillRect(hx - 6, hy - 40, 16, 26);
  c.beginPath(); c.arc(hx + 2, hy - 46, 7, 0, TAU); c.fill();
  c.restore();

  c.restore();
}

// ----------------------------------------------------
// 3. ANATOMICAL KOMODO MONITOR LIZARD
// ----------------------------------------------------
function drawKomodoAnatomical(c, mode, pose = {}, seed = 70) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 16;
  const phB = Math.sin(walk * TAU + Math.PI) * 16;

  const body = new Path2D();
  body.moveTo(190, 8);
  body.quadraticCurveTo(165, -12, 125, -14);
  body.quadraticCurveTo(85, -12, 60, -2);
  body.quadraticCurveTo(15, -20, -45, -22);
  body.quadraticCurveTo(-100, -18, -145, 6);
  body.quadraticCurveTo(-210, 8 + phF * .6, -280, 2 + phB * .8);
  body.quadraticCurveTo(-345, 18 + phF, -410, 28 + phB);
  body.quadraticCurveTo(-335, 42 + phF, -260, 28 + phB);
  body.quadraticCurveTo(-190, 30, -135, 28);
  body.quadraticCurveTo(-60, 44, 15, 38);
  body.quadraticCurveTo(75, 34, 110, 26);
  body.quadraticCurveTo(150, 28, 185, 20);
  body.quadraticCurveTo(195, 14, 190, 8);
  body.closePath();

  if (ink) {
    c.fillStyle = '#3a4436';
    c.fill(body);
    surface(c, body, [-410, -22, 605, 66], { finish: 'ink', seed: seed + 1, density: .45, color: PAL.shade });
  }
  c.strokeStyle = line; c.lineWidth = ink ? 2.6 : 1.8;
  c.stroke(body);

  const limbs = [
    [-105, 20, -140, 45 + phF, -165, 76, -1],
    [50, 18, 20, 42 + phB, 8, 76, 1],
    [-85, 22, -50, 46 + phB, -38, 76, 1],
    [90, 18, 130, 44 + phF, 155, 76, -1]
  ];

  limbs.forEach(([hx, hy, ex, ey, fx, fy, dir], k) => {
    c.strokeStyle = line; c.lineWidth = ink ? 11.0 : 2.8;
    wob(c, [[hx, hy], [ex, ey]], 1.2, seed + 10 + k);
    c.lineWidth = ink ? 8.5 : 2.2;
    wob(c, [[ex, ey], [fx, fy]], 1.2, seed + 15 + k);

    c.lineWidth = ink ? 2.2 : 1.2;
    for (let d = -2; d <= 2; d++) {
      const tx = fx + d * 5.5, ty = fy;
      const claw = [[tx, ty], [tx + dir * 8 + d * 2, ty + 7], [tx + dir * 14 + d * 2, ty + 9]];
      wob(c, claw, 0.8, seed + 20 + k * 5 + d);
    }
  });

  if (ink) {
    c.fillStyle = '#d9aa52';
    c.beginPath(); c.arc(135, -2, 4.2, 0, TAU); c.fill();
    c.fillStyle = '#1c1917';
    c.fillRect(134.5, -5, 1.4, 6.0);
    c.beginPath(); c.arc(182, 5, 2.0, 0, TAU); c.fill();
    c.strokeStyle = alpha(PAL.ink, .55); c.lineWidth = 1.2;
    for (let wx = 65; wx < 140; wx += 16) {
      wob(c, [[wx, 2], [wx + 8, 24]], 0.8, seed + 30 + wx);
    }
  }

  if (pose.tongue) {
    const tBase = [[190, 12], [245, 12 + Math.sin(walk * 16) * 6]];
    c.strokeStyle = '#e29b38'; c.lineWidth = 2.4;
    wob(c, tBase, 0.8, seed + 40);
    wob(c, [[245, 12], [268, 3]], 0.8, seed + 41);
    wob(c, [[245, 12], [268, 21]], 0.8, seed + 42);
  }

  if (!ink) {
    c.strokeStyle = PAL.chalkDim; c.lineWidth = 1.2;
    for (let x = -135; x < 105; x += 12) {
      wob(c, [[x, -8], [x, 28]], 0.8, seed + 60 + x);
    }
    wob(c, [[110, 0], [165, -6], [190, 6], [155, 14], [110, 14]], 1.0, seed + 75, true);
    construction(c, 0, 8, 170, seed + 80, alpha(PAL.chalk, .4));
  }

  c.restore();
}

// ----------------------------------------------------
// 4. NATURAL HISTORY FIELD STUDY: BORNEAN ORANGUTAN
// ----------------------------------------------------
function drawOrangutanAnatomical(c, mode, pose = {}, seed = 80) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.rotate(pose.swing || 0);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const branchPts = [[-320, -185], [-160, -182], [0, -186], [160, -182], [320, -185]];
  c.strokeStyle = '#5a3d2c'; c.lineWidth = 18;
  wob(c, branchPts, 2.0, seed + 99);
  c.strokeStyle = alpha(PAL.ink, .5); c.lineWidth = 1.2;
  wob(c, [[-300, -182], [300, -182]], 1.0, seed + 98);

  const leftArm = [[-55, 15], [-105, -60], [-145, -170]];
  const rightArm = [[55, 15], [105, -65], [145, -175]];
  c.strokeStyle = line; c.lineWidth = ink ? 22 : 4.0;
  wob(c, leftArm, 1.4, seed + 1);
  wob(c, rightArm, 1.4, seed + 2);

  for (const [hx, hy] of [[-145, -170], [145, -175]]) {
    for (let f = 0; f < 4; f++) {
      wob(c, [[hx + f * 7 - 10, hy + 6], [hx + f * 7 - 8, hy - 16]], 0.8, seed + 5 + f);
    }
  }

  const body = new Path2D();
  body.moveTo(-55, 15);
  body.bezierCurveTo(-115, 45, -135, 105, -125, 160);
  body.bezierCurveTo(-115, 210, -70, 240, 0, 244);
  body.bezierCurveTo(70, 240, 115, 210, 125, 160);
  body.bezierCurveTo(135, 105, 115, 45, 55, 15);
  body.closePath();

  if (ink) {
    c.fillStyle = '#8a3c1e';
    c.fill(body);
    surface(c, body, [-135, 15, 270, 230], { finish: 'ink', seed: seed + 10, density: .52, color: '#441a0e', len: 32 });
  }
  c.strokeStyle = line; c.lineWidth = ink ? 2.8 : 1.8;
  c.stroke(body);

  const head = new Path2D();
  head.moveTo(0, -68);
  head.bezierCurveTo(38, -62, 60, -46, 65, -24);
  head.bezierCurveTo(68, -4, 48, 16, 0, 18);
  head.bezierCurveTo(-48, 16, -68, -4, -65, -24);
  head.bezierCurveTo(-60, -46, -38, -62, 0, -68);
  head.closePath();

  if (ink) { c.fillStyle = '#8a3c1e'; c.fill(head); }
  c.strokeStyle = line; c.lineWidth = ink ? 2.6 : 1.6;
  c.stroke(head);

  for (const s of [-1, 1]) {
    const flange = [[s * 32, -50], [s * 72, -26], [s * 36, 4]];
    if (ink) { c.fillStyle = '#5c2210'; c.fill(polyPath(flange)); }
    wob(c, flange, 1.2, seed + 20 + s);
  }

  const faceDisc = circPath(0, -22, 30);
  if (ink) {
    c.fillStyle = '#a65232'; c.fill(faceDisc);
    c.fillStyle = '#1c1917';
    c.beginPath(); c.arc(-12, -26, 4.0, 0, TAU); c.fill();
    c.beginPath(); c.arc(12, -26, 4.0, 0, TAU); c.fill();
    wob(c, [[-16, -34], [16, -34]], 0.8, seed + 25);
    wob(c, [[-6, -18], [6, -18]], 0.8, seed + 26);
    wob(c, [[-10, -7], [0, -5], [10, -7]], 0.8, seed + 27);
  }

  wob(c, [[-55, 210], [-75, 260]], 3.0, seed + 30);
  wob(c, [[55, 210], [75, 260]], 3.0, seed + 31);

  c.restore();
}

// ----------------------------------------------------
// 5. NAVAL SCHOONER: BUGIS PHINISI IN RAJA AMPAT
// ----------------------------------------------------
function drawPhinisiAccurate(c, mode, pose = {}, seed = 30) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.rotate(pose.tilt || 0);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const hullOutline = [
    [-210, 25], [-190, 72], [-135, 82], [135, 82], [195, 48], [260, 5],
    [215, 5], [170, 25], [-140, 25], [-205, 20]
  ];
  const hp = polyPath(hullOutline);
  if (ink) {
    c.fillStyle = '#6e3f24';
    c.fill(hp);
    c.save(); c.clip(hp);
    c.strokeStyle = alpha(PAL.shade, .45); c.lineWidth = 1.3;
    for (let y = 10; y < 85; y += 8) {
      c.beginPath(); c.moveTo(-225, y); c.lineTo(285, y); c.stroke();
    }
    c.restore();
  }
  c.strokeStyle = line; c.lineWidth = ink ? 2.8 : 2.0;
  wob(c, hullOutline, 1.4, seed + 1, true);

  wob(c, [[170, 25], [330, -28]], 1.3, seed + 2);
  wob(c, [[180, 32], [325, -26]], 1.1, seed + 3);

  const cabin = [[-150, 25], [-150, -6], [-60, -6], [-60, 25]];
  if (ink) { c.fillStyle = '#8f5632'; c.fill(polyPath(cabin)); }
  wob(c, cabin, 1.2, seed + 4);

  wob(c, [[-185, 50], [-215, 110]], 1.5, seed + 5);
  wob(c, [[-170, 54], [-198, 114]], 1.5, seed + 6);

  wob(c, [[-30, 25], [-45, -210]], 1.6, seed + 7);
  wob(c, [[105, 25], [90, -190]], 1.6, seed + 8);

  wob(c, [[-40, -95], [70, -78]], 1.2, seed + 9);
  wob(c, [[92, -85], [185, -70]], 1.2, seed + 10);

  const sails = [
    [[90, -165], [165, 0], [90, 0]],
    [[90, -178], [230, -10], [150, -4]],
    [[90, -185], [305, -20], [215, -12]],
    [[-40, -85], [65, -74], [-34, 10]],
    [[-42, -205], [60, -124], [-40, -100]],
    [[90, -80], [178, -66], [96, 12]],
    [[90, -185], [168, -116], [90, -95]]
  ];

  sails.forEach((pts, k) => {
    const sp = polyPath(pts);
    if (ink) {
      c.fillStyle = '#faf5ea';
      c.fill(sp);
      surface(c, sp, [-45, -210, 360, 230], {
        finish: 'ink', seed: seed + 20 + k,
        density: .18, color: alpha(PAL.shade, .3), gap: 7, len: 12
      });
    }
    c.strokeStyle = line; c.lineWidth = ink ? 2.0 : 1.6;
    wob(c, pts, 1.3, seed + 30 + k, true);
  });

  c.save();
  c.strokeStyle = alpha(line, .5); c.lineWidth = 1.0;
  wob(c, [[-45, -210], [-195, 25]], 0.8, seed + 40);
  wob(c, [[-45, -210], [90, -190]], 0.8, seed + 41);
  wob(c, [[90, -190], [320, -26]], 0.8, seed + 42);
  c.restore();

  const flagRed = [[-200, 5], [-160, 10 + Math.sin(pose.wave || 0) * 5], [-200, 18]];
  const flagWhite = [[-200, 18], [-160, 23 + Math.sin(pose.wave || 0) * 5], [-200, 30]];
  if (ink) {
    c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
    c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  }
  c.strokeStyle = line; c.lineWidth = 1.2;
  wob(c, flagRed, 1.0, seed + 45, true);
  wob(c, flagWhite, 1.0, seed + 46, true);

  c.restore();
}

// ----------------------------------------------------
// 6. OFFICIAL HERALDIC GARUDA PANCASILA
// ----------------------------------------------------
function drawGarudaAccurate(c, mode, pose = {}, seed = 90) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  for (const s of [-1, 1]) {
    for (let k = 0; k < 17; k++) {
      const a = (k / 17) * 1.32 - 0.66;
      const len = 145 + Math.sin(k / 17 * Math.PI) * 165;
      const x0 = s * 45, y0 = -25 + k * 4.5;
      const x1 = s * (45 + Math.cos(a) * len);
      const y1 = y0 - Math.sin(a) * len;
      const tipX = x1 + s * 18, tipY = y1 - 12;
      const fPts = [[x0, y0], [x1, y1], [tipX, tipY], [x1 - s * 12, y1 + 14], [x0, y0 + 12]];
      const fp = polyPath(fPts);
      if (ink) {
        c.fillStyle = k % 2 === 0 ? '#c6943f' : '#d9aa52';
        c.fill(fp);
      }
      c.strokeStyle = line; c.lineWidth = ink ? 2.0 : 1.4;
      wob(c, fPts, 1.4, seed + k + (s === 1 ? 50 : 0), true);
    }
  }

  for (let k = 0; k < 8; k++) {
    const a = (k - 3.5) * 0.17;
    const len = 155 + Math.cos(a) * 25;
    const x0 = (k - 3.5) * 10, y0 = 100;
    const x1 = Math.sin(a) * len, y1 = y0 + Math.cos(a) * len;
    const tPts = [[x0 - 8, y0], [x1, y1], [x0 + 8, y0]];
    const tp = polyPath(tPts);
    if (ink) { c.fillStyle = '#c6943f'; c.fill(tp); }
    c.strokeStyle = line; c.lineWidth = 1.8;
    wob(c, tPts, 1.4, seed + 100 + k, true);
  }

  for (let k = -9; k <= 9; k++) {
    wob(c, [[k * 6, 82], [k * 7, 102]], 1.0, seed + 150 + k);
  }

  for (let r = 0; r < 5; r++) {
    for (let cF = -4; cF <= 4; cF++) {
      wob(c, [[cF * 8, -48 + r * 7], [cF * 8, -42 + r * 7]], 0.8, seed + 180 + r * 10 + cF);
    }
  }

  const headPts = [
    [0, -95], [30, -90], [55, -82], [42, -65], [20, -50], [0, -50], [-25, -65], [-20, -90]
  ];
  const hp = polyPath(headPts);
  if (ink) { c.fillStyle = '#c6943f'; c.fill(hp); }
  c.strokeStyle = line; c.lineWidth = 2.4;
  wob(c, headPts, 1.6, seed + 120, true);

  wob(c, [[-5, -95], [5, -120], [20, -105], [32, -118], [30, -90]], 1.5, seed + 121);
  const beakPts = [[30, -84], [68, -75], [30, -68]];
  if (ink) { c.fillStyle = '#8c4a34'; c.fill(polyPath(beakPts)); }
  wob(c, beakPts, 1.2, seed + 122, true);

  const shieldPts = [[-55, -45], [55, -45], [52, 45], [0, 95], [-52, 45]];
  const sp = polyPath(shieldPts);
  if (ink) {
    c.fillStyle = '#faf6ee';
    c.fill(sp);
    surface(c, sp, [-55, -45, 110, 140], { finish: 'ink', seed: seed + 130, density: .2, color: PAL.light });
    c.strokeStyle = PAL.ink; c.lineWidth = 2.8;
    wob(c, [[0, -45], [0, 95]], 1, seed + 131);
    wob(c, [[-54, 15], [54, 15]], 1, seed + 132);

    c.fillStyle = '#cc3333';
    c.fillRect(1, -44, 53, 58);
    c.fillRect(-51, 16, 51, 56);

    const starShield = circPath(0, 15, 22);
    c.fillStyle = '#1c1917'; c.fill(starShield);
    aster(c, 0, 15, 5, 18, '#f4d160', seed + 133, 1);

    seedDot(c, 28, -15, 6, '#f4d160', null);
    plant(c, -26, 0, 20, 2, seed + 134, { leaf: '#4a614e', stem: '#1c1917' });
    c.fillStyle = '#1c1917'; c.beginPath(); c.arc(28, 45, 8, 0, TAU); c.fill();
    seedDot(c, -28, 45, 5, '#f4d160', '#ffffff');
  }
  c.strokeStyle = line; c.lineWidth = 3.2;
  wob(c, shieldPts, 1.8, seed + 135, true);

  const ribbonPts = [[-160, 105], [160, 105], [150, 135], [-150, 135]];
  const rp = polyPath(ribbonPts);
  if (ink) { c.fillStyle = '#faf6ee'; c.fill(rp); }
  c.strokeStyle = line; c.lineWidth = 2.2;
  wob(c, ribbonPts, 1.5, seed + 140, true);
  if (ink) {
    c.fillStyle = '#1c1917';
    c.font = 'bold 13px "Georgia", Baskerville, serif';
    c.textAlign = 'center';
    c.fillText('BHINNEKA TUNGGAL IKA', 0, 126);
  }

  c.restore();
}

// ----------------------------------------------------
// TEST SCENES
// ----------------------------------------------------
const TIMELINE = [
  { name: 'tArchipelago', dur: 1.0, fn: (c) => { paper(c); drawArchipelagoRealistic(c, CX, CY, 1.45, PAL.fills[1], 1); } },
  { name: 'tBromo', dur: 1.0, fn: (c) => { paper(c); drawBromoAccurate(c, CX, CY, 0, 50); } },
  { name: 'tKomodo', dur: 1.0, fn: (c) => { paper(c); c.save(); c.translate(CX, CY); c.scale(1.5, 1.5); drawKomodoAnatomical(c, 'ink', { walk: 0.5, tongue: true }, 70); c.restore(); } },
  { name: 'tOrangutan', dur: 1.0, fn: (c) => { paper(c); c.save(); c.translate(CX, CY); c.scale(1.4, 1.4); drawOrangutanAnatomical(c, 'ink', {}, 80); c.restore(); } },
  { name: 'tPhinisi', dur: 1.0, fn: (c) => { paper(c); c.save(); c.translate(CX, CY); c.scale(1.4, 1.4); drawPhinisiAccurate(c, 'ink', {}, 30); c.restore(); } },
  { name: 'tGaruda', dur: 1.0, fn: (c) => { paper(c); c.save(); c.translate(CX, CY); c.scale(1.5, 1.5); drawGarudaAccurate(c, 'ink', {}, 90); c.restore(); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_art.html', testHtml);
console.log('Written test_art.html');

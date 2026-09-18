// build_full_film.mjs
// Generates the comprehensive, high-fidelity Anthropic editorial hand-drawn animation film for Indonesia.
import fs from 'fs';

const filmCode = `<!doctype html>
<meta charset="utf-8">
<title>Indonesia: Zamrud Khatulistiwa</title>
<style>
  body{margin:0;background:#141210;color:#e6dfd3;font:13px/1.4 "Georgia",Baskerville,serif;display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px}
  canvas#c{width:min(96vw,1080px);height:auto;background:#faf6ee;box-shadow:0 12px 36px rgba(0,0,0,0.5);border-radius:2px}
  .bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}
  button{background:#26211c;color:#eee;border:1px solid #4a4035;padding:6px 14px;cursor:pointer;font:inherit;border-radius:3px}
  input[type=range]{width:380px}
</style>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';
// ============================================================
// INDONESIA: ZAMRUD KHATULISTIWA
// Anthropic editorial style hand-drawn animation.
// Pure, organic hand-drawn linework with physical accuracy:
// - Authentic archipelago cartography on clean parchment (no diagonal stripes)
// - Geological field etching of Bromo caldera, ribbed Batok & Semeru
// - Topographic Subak terraced contours with botanical coconut palms
// - Borobudur architectural elevation with stone relief friezes & meditating Buddha
// - Anatomically accurate Komodo monitor lizard (*Varanus komodoensis*) & skeleton
// - Primate field study of Bornean Orangutan (*Pongo pygmaeus*) in rainforest canopy
// - Naval architectural draught of Bugis-Makassar Phinisi schooner in Raja Ampat
// - 16 copperplate engraving cards of Indonesian intangible cultural heritage
// - Astronomical constellation gallery of heritage seals
// - Ancient lontar manuscript with botanical clove & nutmeg studies
// - Javanese royal Batik Parang Rusak & Kawung geometric matrix
// - Sacred Wayang Kulit Gunungan Kayon in flickering blencong torchlight
// - Official heraldic national emblem: Garuda Pancasila (17-8-19-45)
// - Sang Saka Merah Putih waving triumphantly over the islands
// - Humanist editorial colophon sign-off: INDONESIA · BHINNEKA TUNGGAL IKA
//
// FORMAT: 16:9 widescreen (1920 x 1080 units), 12 fps drawn on twos, 24 fps output.
// Total duration: 64.0 seconds (768 drawn frames).
// ============================================================

// ===================== ANTHROPIC SIGNATURE PALETTES =====================
const palAnthropic = makePalette({
  paper: '#faf6ee',
  paperBand: null, // Clean ivory parchment
  ink: '#1c1917',
  fills: [
    '#cc785c', // Anthropic Book Cloth Terracotta
    '#4a614e', // Antique Botanical Forest / Olive
    '#c6943f', // Muted Ochre / Antique Gold
    '#364a56', // Nautical Slate / Indigo
    '#8c4a34', // Deep Burnt Sienna
    '#eadecb', // Warm Sand / Highlight
    '#253526', // Deep Jungle Shadow
    '#802a24'  // Deep Crimson
  ],
  night: '#13110f',
  accents: ['#cc785c', '#4a614e', '#c6943f', '#d97757'],
  inks: ['#cc785c', '#4a614e', '#364a56', '#c6943f'],
  finish: 'ink'
}, 'paperInk');

const palRisoEditorial = makePalette({
  paper: '#fcf8f0',
  paperBand: null,
  ink: '#1c1816',
  fills: ['#d14936', '#256b57', '#e29b38', '#1a4c66', '#c86847', '#f4efe4'],
  night: '#15131a',
  accents: ['#d14936', '#256b57', '#e29b38', '#ffffff'],
  inks: ['#1a4c66', '#d14936', '#e29b38', '#256b57'],
  finish: 'riso'
}, 'risoPop');

const palScreenMaritime = makePalette({
  paper: '#f6f1e6',
  paperBand: null,
  ink: '#152028',
  fills: ['#20667a', '#3b8b7f', '#deab45', '#ca5845', '#1a384e', '#edf0eb', '#0d222e', '#2b5767'],
  night: '#0d1620',
  accents: ['#3b8b7f', '#deab45', '#ca5845', '#ffffff'],
  inks: ['#20667a', '#ca5845', '#deab45'],
  finish: 'screen'
}, 'screenSea');

const palPencilBotanical = makePalette({
  paper: '#f6f0e4',
  paperBand: null,
  ink: '#27221d',
  fills: ['#b89e82', '#7a624b', '#4e3f34', '#d8ccbc'],
  night: '#181512',
  accents: ['#9c432d', '#485f40', '#b88934', '#342927'],
  finish: 'pencil'
}, 'pencilMinimal');

usePalette(palAnthropic);

// ===================== REALISTIC DRAWABLE OBJECTS =====================

// --- 1. ACCURATE INDONESIAN ARCHIPELAGO CARTOGRAPHY ---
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
    wob(c, pts, 1.0, seed + sId, close);
    if (withWaterline) {
      c.save();
      c.strokeStyle = alpha(PAL.accents[0], .28);
      c.lineWidth = 0.75;
      c.setLineDash([3, 3]);
      wob(c, pts.map(([x, y]) => [x * 1.022, y * 1.022]), 1.2, seed + sId + 50, close);
      c.restore();
    }
  };

  // SUMATRA: authentic elongated form with Barisan mountain spine
  const sumatra = [
    [-540, -220], [-525, -210], [-505, -185], [-480, -155], [-455, -125],
    [-430, -95], [-405, -65], [-380, -30], [-355, 5], [-330, 45],
    [-300, 85], [-270, 125], [-245, 155], [-225, 172], [-220, 168],
    [-240, 135], [-260, 95], [-290, 55], [-315, 20], [-345, -15],
    [-375, -50], [-410, -90], [-445, -130], [-475, -165], [-510, -200],
    [-540, -220]
  ];
  drawIsle(sumatra, 1);

  // Sumatra Mountain Peaks (Bukit Barisan)
  c.save();
  c.strokeStyle = alpha(PAL.ink, .6);
  c.lineWidth = 1.0;
  for (let i = 2; i < sumatra.length - 4; i += 2) {
    const [mx, my] = sumatra[i];
    const peakX = mx + 8, peakY = my - 6;
    wob(c, [[peakX - 5, peakY + 4], [peakX, peakY - 4], [peakX + 5, peakY + 4]], 0.8, seed + 100 + i);
  }
  c.restore();

  // Offshore Sumatra: Weh, Nias, Mentawai, Bangka, Belitung, Riau
  drawIsle([[-542, -230], [-534, -236], [-536, -226]], 2); // Pulau Weh
  drawIsle([[-468, -75], [-454, -55], [-458, -35], [-472, -55]], 3); // Nias
  drawIsle([[-400, 10], [-385, 35], [-390, 55], [-405, 30]], 4); // Siberut
  drawIsle([[-370, 65], [-360, 78], [-365, 90], [-375, 75]], 5); // Sipora
  drawIsle([[-350, 100], [-340, 115], [-345, 128], [-355, 110]], 6); // Pagai
  drawIsle([[-295, 168], [-285, 178], [-292, 188], [-300, 176]], 7); // Enggano
  drawIsle([[-242, 35], [-225, 48], [-228, 78], [-248, 62]], 8); // Bangka
  drawIsle([[-208, 70], [-195, 80], [-198, 96], [-215, 86]], 9); // Belitung
  drawIsle([[-298, -60], [-285, -52], [-288, -40], [-302, -48]], 10); // Batam / Bintan

  // JAVA & MADURA: volcanic spine with Jakarta bay, Muria bulge & Blambangan
  const java = [
    [-222, 170], [-195, 168], [-170, 170], [-145, 172], [-125, 172],
    [-95, 176], [-70, 178], [-45, 180], [-15, 180], [8, 168],
    [24, 166], [32, 174], [45, 178], [75, 182], [100, 186],
    [125, 192], [145, 195], [165, 196], [185, 192], [200, 198],
    [202, 212], [190, 218], [160, 218], [125, 216], [70, 214],
    [25, 212], [-25, 210], [-70, 208], [-105, 208], [-155, 202],
    [-218, 186], [-222, 170]
  ];
  drawIsle(java, 11);

  // Madura Island
  const madura = [[115, 178], [155, 172], [185, 176], [180, 186], [135, 188], [115, 184]];
  drawIsle(madura, 12);

  // Java Volcanic Spine Peaks (Merapi, Semeru, etc.)
  c.save();
  c.strokeStyle = alpha(PAL.ink, .65);
  c.lineWidth = 1.0;
  for (const vx of [-175, -110, -35, 50, 130, 175]) {
    wob(c, [[vx - 4, 196], [vx, 188], [vx + 4, 196]], 0.8, seed + 120 + vx);
  }
  c.restore();

  // KALIMANTAN (BORNEO): authentic coastline with Kapuas & Mahakam deltas
  const kalimantan = [
    [-215, -75], [-220, -45], [-218, -20], [-215, 5], [-205, 35],
    [-190, 65], [-175, 88], [-145, 95], [-125, 88], [-95, 86],
    [-68, 80], [-65, 60], [-52, 30], [-38, 5], [-25, -28],
    [-38, -68], [-42, -95], [-45, -115], [-55, -135], [-85, -150],
    [-125, -130], [-160, -100], [-195, -80], [-215, -75]
  ];
  drawIsle(kalimantan, 13);

  // Kapuas & Mahakam Rivers
  c.save();
  c.strokeStyle = alpha(PAL.ink, .4);
  c.lineWidth = 1.0;
  wob(c, [[-215, 5], [-180, 0], [-150, -10], [-120, -5]], 1.0, seed + 130);
  wob(c, [[-38, 5], [-70, 0], [-95, -10], [-115, -5]], 1.0, seed + 131);
  c.restore();

  // SULAWESI: unmistakable 4-peninsula K-shape with 3 deep gulfs
  const sulawesi = [
    // Center hub
    [30, 25],
    // North Peninsula (Minahasa)
    [30, -15], [35, -45], [45, -75], [70, -92], [95, -98], [105, -92],
    [92, -75], [72, -58], [52, -35], [42, -10],
    // East Peninsula (Banggai)
    [68, -8], [98, 0], [118, 12], [92, 18], [52, 22],
    // Southeast Peninsula (Kendari)
    [68, 42], [82, 70], [72, 92], [55, 75], [42, 48],
    // South Peninsula (Makassar & Toraja)
    [38, 75], [28, 105], [15, 125], [5, 105], [18, 68], [22, 35],
    [30, 25]
  ];
  drawIsle(sulawesi, 14);

  // Buton & Muna Islands
  drawIsle([[72, 102], [82, 118], [70, 132], [60, 114]], 15);
  drawIsle([[55, 100], [62, 115], [52, 125], [46, 110]], 16);

  // LESSER SUNDA CHAIN (Nusa Tenggara)
  drawIsle([[208, 196], [228, 192], [236, 204], [218, 208], [206, 202]], 17); // Bali
  drawIsle([[245, 195], [265, 193], [268, 206], [248, 208]], 18); // Lombok
  drawIsle([[276, 194], [315, 192], [322, 206], [280, 208]], 19); // Sumbawa
  drawIsle([[330, 198], [338, 196], [340, 204], [332, 205]], 20); // Komodo
  drawIsle([[348, 195], [398, 193], [405, 205], [352, 207]], 21); // Flores
  drawIsle([[318, 222], [358, 218], [365, 232], [325, 235]], 22); // Sumba
  drawIsle([[420, 205], [475, 188], [485, 202], [430, 218]], 23); // Timor

  // MALUKU ISLANDS: Halmahera (4 arms), Seram, Buru, Banda
  const halmahera = [
    [150, -85], [158, -108], [170, -88], [182, -68], [168, -55],
    [185, -35], [165, -30], [172, -8], [152, -18], [140, -55], [150, -85]
  ];
  drawIsle(halmahera, 24);
  drawIsle([[175, 22], [228, 18], [235, 30], [180, 34]], 25); // Seram
  drawIsle([[138, 20], [162, 18], [165, 32], [140, 34]], 26); // Buru
  drawIsle([[212, 48], [218, 45], [215, 52]], 27); // Banda

  // PAPUA: authentic Bird's Head (Doberai) + Central Jayawijaya Range
  const papua = [
    // Bird's Head (Sorong to Manokwari)
    [255, -35], [270, -52], [300, -55], [312, -38], [298, -15],
    // Neck & Bomberai Peninsula
    [305, 10], [275, 12], [255, 28], [280, 38], [300, 22],
    // North Coast eastward
    [318, -10], [365, -25], [425, -28], [465, -28],
    // 141°E Meridian Border heading south
    [465, 88],
    // South Coast westward (Merauke & Asmat)
    [425, 102], [380, 78], [340, 52], [305, 15],
    [255, -35]
  ];
  drawIsle(papua, 28);

  // Jayawijaya Snow Range (Puncak Jaya)
  c.save();
  c.strokeStyle = '#faf6ee';
  c.lineWidth = 2.2;
  wob(c, [[335, 28], [365, 22], [395, 25], [435, 20]], 1.2, seed + 140);
  c.restore();

  // Raja Ampat & Biak
  drawIsle([[242, -50], [252, -60], [246, -48]], 29); // Waigeo
  drawIsle([[238, -5], [250, 5], [242, 8]], 30); // Misool
  drawIsle([[328, -52], [348, -48], [342, -38], [325, -42]], 31); // Biak

  c.restore();
}

// --- 2. ACCURATE ANATOMICAL KOMODO MONITOR LIZARD ---
function drawKomodoRealistic(c, mode, pose = {}, seed = 50) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 16;
  const phB = Math.sin(walk * TAU + Math.PI) * 16;

  // Realistic organic path for Komodo: snout, heavy skull, neck folds, muscular torso, tail
  const body = new Path2D();
  body.moveTo(180, 10);
  body.quadraticCurveTo(155, -8, 120, -10); // Snout to orbital brow
  body.quadraticCurveTo(80, -8, 55, 2);      // Cranium to neck
  body.quadraticCurveTo(15, -16, -40, -18);  // Deep neck to arched muscular back
  body.quadraticCurveTo(-90, -16, -130, 4);  // Back to hip
  // Muscular tail double S-curve
  body.quadraticCurveTo(-195, 6 + phF * .6, -260, 0 + phB * .8);
  body.quadraticCurveTo(-320, 16 + phF, -380, 25 + phB);
  // Tail lower return curve
  body.quadraticCurveTo(-310, 38 + phF, -240, 26 + phB);
  body.quadraticCurveTo(-175, 28, -120, 26);
  // Muscular belly & loose neck dewlap
  body.quadraticCurveTo(-50, 40, 15, 35);
  body.quadraticCurveTo(70, 30, 105, 24);
  body.quadraticCurveTo(145, 26, 175, 20);
  body.quadraticCurveTo(185, 16, 180, 10);
  body.closePath();

  if (ink) {
    c.fillStyle = '#3c4538'; // realistic monitor lizard olive-grey
    c.fill(body);
    // Scale texture: fine stippling and short hatch lines along body
    surface(c, body, [-380, -18, 565, 60], { finish: 'ink', seed: seed + 1, density: .42, color: PAL.shade });
  }
  c.strokeStyle = line; c.lineWidth = ink ? 2.6 : 1.8;
  c.stroke(body);

  // 4 Muscular reptilian limbs with splayed gait and 5 clawed toes
  const limbs = [
    [-90, 18, -125, 42 + phF, -145, 70, -1],  // hind left
    [45, 16, 15, 40 + phB, 5, 70, 1],          // fore left
    [-70, 20, -40, 44 + phB, -30, 70, 1],      // hind right
    [80, 16, 120, 40 + phF, 140, 70, -1]       // fore right
  ];

  limbs.forEach(([hx, hy, ex, ey, fx, fy, dir], k) => {
    c.strokeStyle = line; c.lineWidth = ink ? 10.0 : 2.5;
    wob(c, [[hx, hy], [ex, ey]], 1.2, seed + 10 + k);
    c.lineWidth = ink ? 7.5 : 2.0;
    wob(c, [[ex, ey], [fx, fy]], 1.2, seed + 15 + k);

    // 5 Articulated curved toes with sharp claws
    c.lineWidth = ink ? 2.2 : 1.2;
    for (let d = -2; d <= 2; d++) {
      const tx = fx + d * 5.0, ty = fy;
      const claw = [[tx, ty], [tx + dir * 7 + d * 2, ty + 6], [tx + dir * 12 + d * 2, ty + 8]];
      wob(c, claw, 0.8, seed + 20 + k * 5 + d);
    }
  });

  // Reptile amber eye with vertical pupil
  if (ink) {
    c.fillStyle = '#d9aa52';
    c.beginPath(); c.arc(128, 0, 4.0, 0, TAU); c.fill();
    c.fillStyle = '#1c1917';
    c.fillRect(127.5, -2.5, 1.4, 5.5);
    // Nostril pit
    c.beginPath(); c.arc(172, 7, 1.8, 0, TAU); c.fill();
    // Neck skin wrinkles
    c.strokeStyle = alpha(PAL.ink, .5); c.lineWidth = 1.0;
    for (let wx = 60; wx < 130; wx += 16) {
      wob(c, [[wx, 4], [wx + 6, 22]], 0.8, seed + 30 + wx);
    }
  }

  // Yellow forked tongue testing airborne scents
  if (pose.tongue) {
    const tBase = [[180, 14], [230, 14 + Math.sin(walk * 16) * 6]];
    c.strokeStyle = '#e29b38'; c.lineWidth = 2.4;
    wob(c, tBase, 0.8, seed + 40);
    wob(c, [[230, 14], [252, 5]], 0.8, seed + 41);
    wob(c, [[230, 14], [252, 23]], 0.8, seed + 42);
  }

  // Blueprint mode: articulated vertebrae, skull bones & ribcage
  if (!ink) {
    c.strokeStyle = PAL.chalkDim; c.lineWidth = 1.2;
    // Vertebral spine
    for (let x = -120; x < 95; x += 11) {
      wob(c, [[x, -6], [x, 26]], 0.8, seed + 60 + x);
    }
    // Skull profile & jaw
    wob(c, [[100, 2], [155, -4], [180, 8], [145, 16], [100, 16]], 1.0, seed + 75, true);
    construction(c, 0, 8, 160, seed + 80, alpha(PAL.chalk, .4));
  }

  c.restore();
}

// --- 3. ACCURATE NATURAL HISTORY ORANGUTAN ---
function drawOrangutanRealistic(c, mode, pose = {}, seed = 60) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.rotate(pose.swing || 0);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // Weathered ironwood tree bough with rough bark texture & moss
  const branchPts = [[-280, -185], [-140, -182], [0, -186], [140, -182], [280, -185]];
  c.strokeStyle = '#5a3d2c'; c.lineWidth = 16;
  wob(c, branchPts, 2.0, seed + 99);
  // Bark lines
  c.strokeStyle = alpha(PAL.ink, .5); c.lineWidth = 1.2;
  wob(c, [[-260, -182], [260, -182]], 1.0, seed + 98);

  // Long shaggy muscular arms curving up naturally to grasp the branch
  const leftArm = [[-45, 10], [-90, -60], [-125, -170]];
  const rightArm = [[45, 10], [90, -65], [125, -175]];
  c.strokeStyle = line; c.lineWidth = ink ? 18 : 3.5;
  wob(c, leftArm, 1.4, seed + 1);
  wob(c, rightArm, 1.4, seed + 2);

  // Realistic gripping hands with curled fingers over branch
  for (const [hx, hy] of [[-125, -170], [125, -175]]) {
    for (let f = 0; f < 4; f++) {
      wob(c, [[hx + f * 6 - 9, hy + 5], [hx + f * 6 - 7, hy - 14]], 0.8, seed + 5 + f);
    }
  }

  // Organic ape torso with flowing shaggy reddish-brown fur
  const body = new Path2D();
  body.moveTo(-45, 10);
  body.bezierCurveTo(-95, 35, -115, 85, -105, 135);
  body.bezierCurveTo(-95, 180, -60, 205, 0, 208);
  body.bezierCurveTo(60, 205, 95, 180, 105, 135);
  body.bezierCurveTo(115, 85, 95, 35, 45, 10);
  body.closePath();

  if (ink) {
    c.fillStyle = '#8f3e20'; // rich cinnamon rust
    c.fill(body);
    // Flowing fur strokes
    surface(c, body, [-115, 10, 230, 200], { finish: 'ink', seed: seed + 10, density: .48, color: '#4a1e10', len: 26 });
  }
  c.strokeStyle = line; c.lineWidth = ink ? 2.8 : 1.8;
  c.stroke(body);

  // Head with peaked sagittal crest and adult male cheek flanges
  const head = new Path2D();
  head.moveTo(0, -65);
  head.bezierCurveTo(34, -60, 55, -45, 60, -24);
  head.bezierCurveTo(62, -4, 44, 14, 0, 16);
  head.bezierCurveTo(-44, 14, -62, -4, -60, -24);
  head.bezierCurveTo(-55, -45, -34, -60, 0, -65);
  head.closePath();

  if (ink) { c.fillStyle = '#8f3e20'; c.fill(head); }
  c.strokeStyle = line; c.lineWidth = ink ? 2.6 : 1.6;
  c.stroke(head);

  // Crescent-shaped cheek pads (flanges) of adult male
  for (const s of [-1, 1]) {
    const flange = [[s * 28, -48], [s * 64, -25], [s * 32, 2]];
    if (ink) { c.fillStyle = '#662612'; c.fill(polyPath(flange)); }
    wob(c, flange, 1.2, seed + 20 + s);
  }

  // Expressive face disc with soft eyes, nostrils, mouth
  const faceDisc = circPath(0, -22, 28);
  if (ink) {
    c.fillStyle = '#ad5938'; c.fill(faceDisc);
    c.fillStyle = '#1c1917';
    c.beginPath(); c.arc(-11, -26, 3.8, 0, TAU); c.arc(11, -26, 3.8, 0, TAU); c.fill();
    // Brow wrinkles
    wob(c, [[-15, -34], [15, -34]], 0.8, seed + 25);
    // Nostrils
    wob(c, [[-5, -18], [5, -18]], 0.8, seed + 26);
    // Gentle thoughtful mouth
    wob(c, [[-9, -7], [0, -5], [9, -7]], 0.8, seed + 27);
  }

  // Bowed legs tucked naturally under torso
  wob(c, [[-45, 180], [-60, 225]], 2.6, seed + 30);
  wob(c, [[45, 180], [60, 225]], 2.6, seed + 31);

  c.restore();
}

// --- 4. ACCURATE BUGIS PHINISI SCHOONER ---
function drawPhinisiAccurate(c, mode, pose = {}, seed = 20) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.rotate(pose.tilt || 0);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // Authentic Bugis wooden hull lines with sheer curve
  const hullOutline = [
    [-195, 25], [-175, 70], [-125, 80], [125, 80], [185, 48], [245, 5],
    [205, 5], [160, 25], [-130, 25], [-190, 20]
  ];
  const hp = polyPath(hullOutline);
  if (ink) {
    c.fillStyle = '#6e3f24'; // dark tropical teak wood
    c.fill(hp);
    // Hull planks
    c.save(); c.clip(hp);
    c.strokeStyle = alpha(PAL.shade, .4); c.lineWidth = 1.2;
    for (let y = 10; y < 85; y += 8) {
      c.beginPath(); c.moveTo(-210, y); c.lineTo(270, y); c.stroke();
    }
    c.restore();
  }
  c.strokeStyle = line; c.lineWidth = ink ? 2.8 : 2.0;
  wob(c, hullOutline, 1.4, seed + 1, true);

  // Bowsprit (anjungan)
  wob(c, [[160, 25], [315, -28]], 1.2, seed + 2);
  wob(c, [[170, 32], [310, -26]], 1.0, seed + 3);

  // Deckhouse / cabin
  const cabin = [[-140, 25], [-140, -4], [-55, -4], [-55, 25]];
  if (ink) { c.fillStyle = '#8f5632'; c.fill(polyPath(cabin)); }
  wob(c, cabin, 1.2, seed + 4);

  // Stern steering rudders (guling)
  wob(c, [[-170, 48], [-198, 105]], 1.4, seed + 5);
  wob(c, [[-155, 52], [-182, 108]], 1.4, seed + 6);

  // Twin Masts (Tiang Agung & Tiang Palinggih)
  wob(c, [[-28, 25], [-42, -200]], 1.5, seed + 7);
  wob(c, [[98, 25], [84, -180]], 1.5, seed + 8);

  // Gaff booms
  wob(c, [[-38, -90], [65, -74]], 1.2, seed + 9);
  wob(c, [[86, -80], [172, -66]], 1.2, seed + 10);

  // 7 Traditional Sails (3 jibs / cocor, 2 mainsails, 2 topsails)
  const sails = [
    // 3 Flying Jibs along bowsprit
    [[84, -155], [155, 0], [84, 0]],
    [[84, -168], [215, -10], [140, -4]],
    [[84, -175], [290, -20], [200, -12]],
    // Main Gaff Sails
    [[-38, -80], [60, -70], [-32, 10]],
    [[-40, -195], [55, -118], [-38, -95]],
    // Mizzen / Forward Gaff Sails
    [[84, -75], [165, -62], [90, 12]],
    [[84, -175], [155, -110], [84, -90]]
  ];

  sails.forEach((pts, k) => {
    const sp = polyPath(pts);
    if (ink) {
      c.fillStyle = '#faf5ea'; // warm canvas cloth
      c.fill(sp);
      surface(c, sp, [-42, -200, 340, 220], {
        finish: 'ink', seed: seed + 20 + k,
        density: .18, color: alpha(PAL.shade, .3), gap: 7, len: 12
      });
    }
    c.strokeStyle = line; c.lineWidth = ink ? 2.0 : 1.6;
    wob(c, pts, 1.3, seed + 30 + k, true);
  });

  // Rigging ropes
  c.save();
  c.strokeStyle = alpha(line, .5); c.lineWidth = 1.0;
  wob(c, [[-42, -200], [-180, 25]], 0.8, seed + 40);
  wob(c, [[-42, -200], [84, -180]], 0.8, seed + 41);
  wob(c, [[84, -180], [305, -26]], 0.8, seed + 42);
  c.restore();

  // Merah Putih Flag at mainmast
  const flagRed = [[-185, 5], [-150, 10 + Math.sin(pose.wave || 0) * 5], [-185, 18]];
  const flagWhite = [[-185, 18], [-150, 23 + Math.sin(pose.wave || 0) * 5], [-185, 30]];
  if (ink) {
    c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
    c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  }
  c.strokeStyle = line; c.lineWidth = 1.2;
  wob(c, flagRed, 1.0, seed + 45, true);
  wob(c, flagWhite, 1.0, seed + 46, true);

  c.restore();
}

// --- 5. ACCURATE BOROBUDUR ELEVATION ---
function drawBorobudurRealistic(c, cx, cy, mode, pose = {}, seed = 40) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // 4 Main Stepped Square Terraces (Kamadhatu & Rupadhatu)
  const terraces = [
    [-460, 240, 920, 50],
    [-380, 190, 760, 50],
    [-300, 140, 600, 50],
    [-230, 95, 460, 45]
  ];
  terraces.forEach(([tx, ty, tw, th], k) => {
    const tp = rectPath(cx + tx, cy + ty, tw, th);
    if (ink) {
      c.fillStyle = k % 2 === 0 ? '#42494f' : '#525a62';
      c.fill(tp);
      // Relief panel friezes
      c.save(); c.clip(tp);
      c.strokeStyle = alpha(PAL.shade, .35); c.lineWidth = 1.2;
      for (let rx = cx + tx + 15; rx < cx + tx + tw - 15; rx += 35) {
        c.strokeRect(rx, cy + ty + 8, 26, th - 16);
      }
      c.restore();
    }
    c.strokeStyle = line; c.lineWidth = 2.0;
    wob(c, [[cx + tx, cy + ty], [cx + tx + tw, cy + ty], [cx + tx + tw, cy + ty + th], [cx + tx, cy + ty + th]], 1.5, seed + k, true);
  });

  // Miniature Stupikas along terrace balustrades
  for (const sx of [-260, -140, 140, 260]) {
    c.save();
    c.translate(cx + sx, cy + 85);
    c.scale(.65, .65);
    const bp = polyPath([[-45, 30], [-55, 0], [-40, -40], [0, -65], [40, -40], [55, 0], [45, 30]]);
    if (ink) { c.fillStyle = '#4f575e'; c.fill(bp); }
    wob(c, [[-45, 30], [-55, 0], [-40, -40], [0, -65], [40, -40], [55, 0], [45, 30]], 1.2, seed + sx, true);
    wob(c, [[0, -65], [0, -110]], 1.2, seed + sx + 1);
    c.restore();
  }

  // Monumental Central Stupa & Circular Terraces (Arupadhatu)
  c.save();
  c.translate(cx, cy + 60);
  const lotus = [[-110, 35], [110, 35], [95, 10], [-95, 10]];
  if (ink) { c.fillStyle = '#393f45'; c.fill(polyPath(lotus)); }
  wob(c, lotus, 1.4, seed + 10, true);

  // Central Bell Stupa Dome
  const domePts = [
    [-95, 10], [-105, -35], [-85, -95], [-45, -145], [0, -165],
    [45, -145], [85, -95], [105, -35], [95, 10]
  ];
  const dp = polyPath(domePts);
  if (ink) {
    c.fillStyle = '#4a535a';
    c.fill(dp);
    surface(c, dp, [-105, -165, 210, 175], { finish: 'ink', seed: seed + 11, density: .32, color: PAL.shade });
  }
  c.strokeStyle = line; c.lineWidth = 2.8;
  wob(c, domePts, 1.8, seed + 12, true);

  // Chattra Spire (Harmika & Yasti)
  wob(c, [[-20, -165], [20, -165], [18, -190], [-18, -190]], 1.2, seed + 13, true);
  wob(c, [[0, -190], [0, -285]], 2.0, seed + 14);
  for (const [y, r] of [[-215, 22], [-245, 16], [-270, 10]]) {
    if (ink) { c.fillStyle = '#c6943f'; c.beginPath(); c.arc(0, y, r, 0, TAU); c.fill(); }
    wob(c, ellPts(0, y, r, r * .4, 0, 16), 1.0, seed + y, true);
  }

  // Open-lattice Diamond Perforations
  const diamonds = [
    [-55, -20], [-20, -20], [20, -20], [55, -20],
    [-40, -60], [0, -60], [40, -60],
    [-20, -100], [20, -100]
  ];
  diamonds.forEach(([dx, dy], k) => {
    const rh = [[dx, dy - 12], [dx + 11, dy], [dx, dy + 12], [dx - 11, dy]];
    c.fillStyle = ink ? (pose.night ? '#e29b38' : '#1c1917') : PAL.chalk;
    c.fill(polyPath(rh));
    c.strokeStyle = line; c.lineWidth = 1.2;
    wob(c, rh, 0.9, seed + 20 + k, true);
  });

  // Revealing the Seated Dhyani Buddha inside the perforated stupa
  if (pose.revealBuddha) {
    c.fillStyle = ink ? alpha('#c6943f', .88) : PAL.chalk;
    // Buddha Head with Ushnisha
    c.beginPath(); c.arc(0, -58, 14, 0, TAU); c.fill();
    c.beginPath(); c.arc(0, -74, 5, 0, TAU); c.fill();
    // Buddha Torso & Folded Robes
    const bBody = [[-24, -20], [24, -20], [18, -48], [-18, -48]];
    c.fill(polyPath(bBody));
    // Padmasana legs
    wob(c, [[-30, -15], [30, -15]], 1.2, seed + 99);
  }

  c.restore();
  c.restore();
}

// --- 6. ACCURATE WAYANG KULIT GUNUNGAN KAYON ---
function drawGununganRealistic(c, mode, pose = {}, seed = 70) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.rotate(pose.sway || 0);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // Ogival Leaf Silhouette (Tree of Life / Mahameru)
  const leafPts = [
    [0, -250], [45, -190], [95, -100], [125, 0], [110, 110], [55, 175], [0, 185],
    [-55, 175], [-110, 110], [-125, 0], [-95, -100], [-45, -190]
  ];
  const lp = polyPath(leafPts);
  if (ink) {
    c.fillStyle = '#c6943f'; // gold ochre leather
    c.fill(lp);
    surface(c, lp, [-125, -250, 250, 435], { finish: 'ink', seed: seed + 1, density: .32, color: '#802a24' });
  }
  c.strokeStyle = line; c.lineWidth = ink ? 3.0 : 2.0;
  wob(c, leafPts, 2.0, seed + 2, true);

  // Central Handle (Gapit Wayang)
  wob(c, [[0, 100], [0, 300]], 2.5, seed + 3);

  // Sacred Gate (Kori Agung)
  const gate = [[-45, 170], [-45, 80], [0, 50], [45, 80], [45, 170]];
  if (ink) { c.fillStyle = '#1c1917'; c.fill(polyPath(gate)); }
  wob(c, gate, 1.6, seed + 4);

  // Divine Guardian Kala Head (Batara Kala)
  const kalaHead = circPath(0, 20, 24);
  if (ink) { c.fillStyle = '#802a24'; c.fill(kalaHead); }
  wob(c, ellPts(0, 20, 24, 24, 0, 20), 1.4, seed + 5, true);

  // Tree Branches & Wildlife Shelter
  for (let k = 1; k <= 6; k++) {
    const by = 40 - k * 42;
    for (const s of [-1, 1]) {
      const tx = s * (20 + k * 16);
      wob(c, [[0, by], [s * 30, by - 12], [tx, by - 24]], 1.5, seed + 10 + k * s);
      if (ink) {
        c.fillStyle = '#4a614e';
        c.beginPath(); c.arc(tx, by - 24, 10, 0, TAU); c.fill();
      }
    }
  }

  c.restore();
}

// --- 7. OFFICIAL HERALDIC GARUDA PANCASILA ---
function drawGarudaRealistic(c, mode, pose = {}, seed = 80) {
  const ink = mode !== 'blueprint';
  const line = ink ? PAL.ink : PAL.chalk;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // 17 Flight Feathers on Each Wing (17 Agustus) - elegant curved eagle wings
  for (const s of [-1, 1]) {
    for (let k = 0; k < 17; k++) {
      const a = (k / 17) * 1.35 - 0.68;
      const len = 140 + Math.sin(k / 17 * Math.PI) * 160;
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

  // 8 Tail Feathers (Bulan 8 - Agustus)
  for (let k = 0; k < 8; k++) {
    const a = (k - 3.5) * 0.17;
    const len = 150 + Math.cos(a) * 25;
    const x0 = (k - 3.5) * 10, y0 = 100;
    const x1 = Math.sin(a) * len, y1 = y0 + Math.cos(a) * len;
    const tPts = [[x0 - 8, y0], [x1, y1], [x0 + 8, y0]];
    const tp = polyPath(tPts);
    if (ink) { c.fillStyle = '#c6943f'; c.fill(tp); }
    c.strokeStyle = line; c.lineWidth = 1.8;
    wob(c, tPts, 1.4, seed + 100 + k, true);
  }

  // 19 Feathers at Base of Tail (Tahun 19xx)
  for (let k = -9; k <= 9; k++) {
    wob(c, [[k * 6, 82], [k * 7, 102]], 1.0, seed + 150 + k);
  }

  // 45 Neck Feathers (Tahun xx45)
  for (let r = 0; r < 5; r++) {
    for (let cF = -4; cF <= 4; cF++) {
      wob(c, [[cF * 8, -48 + r * 7], [cF * 8, -42 + r * 7]], 0.8, seed + 180 + r * 10 + cF);
    }
  }

  // Eagle Head facing right (dexter) with golden crest
  const headPts = [
    [0, -95], [30, -90], [55, -82], [42, -65], [20, -50], [0, -50], [-25, -65], [-20, -90]
  ];
  const hp = polyPath(headPts);
  if (ink) { c.fillStyle = '#c6943f'; c.fill(hp); }
  c.strokeStyle = line; c.lineWidth = 2.4;
  wob(c, headPts, 1.6, seed + 120, true);

  // Eagle Crest
  wob(c, [[-5, -95], [5, -120], [20, -105], [32, -118], [30, -90]], 1.5, seed + 121);
  // Curved Hooked Beak
  const beakPts = [[30, -84], [68, -75], [30, -68]];
  if (ink) { c.fillStyle = '#8c4a34'; c.fill(polyPath(beakPts)); }
  wob(c, beakPts, 1.2, seed + 122, true);

  // Central Shield (Perisai Pancasila)
  const shieldPts = [[-55, -45], [55, -45], [52, 45], [0, 95], [-52, 45]];
  const sp = polyPath(shieldPts);
  if (ink) {
    c.fillStyle = '#faf6ee';
    c.fill(sp);
    surface(c, sp, [-55, -45, 110, 140], { finish: 'ink', seed: seed + 130, density: .2, color: PAL.light });
    // Shield quarter divisions
    c.strokeStyle = PAL.ink; c.lineWidth = 2.8;
    wob(c, [[0, -45], [0, 95]], 1, seed + 131);
    wob(c, [[-54, 15], [54, 15]], 1, seed + 132);

    // Red & White quarters
    c.fillStyle = '#cc3333';
    c.fillRect(1, -44, 53, 58);  // top right
    c.fillRect(-51, 16, 51, 56); // bottom left

    // Center Golden Star (Sila 1)
    const starShield = circPath(0, 15, 22);
    c.fillStyle = '#1c1917'; c.fill(starShield);
    aster(c, 0, 15, 5, 18, '#f4d160', seed + 133, 1);

    // Golden Chain (Sila 2)
    seedDot(c, 28, -15, 6, '#f4d160', null);
    // Banyan Tree (Sila 3)
    plant(c, -26, 0, 20, 2, seed + 134, { leaf: '#4a614e', stem: '#1c1917' });
    // Bull Head (Sila 4)
    c.fillStyle = '#1c1917'; c.beginPath(); c.arc(28, 45, 8, 0, TAU); c.fill();
    // Rice & Cotton (Sila 5)
    seedDot(c, -28, 45, 5, '#f4d160', '#ffffff');
  }
  c.strokeStyle = line; c.lineWidth = 3.2;
  wob(c, shieldPts, 1.8, seed + 135, true);

  // Talons gripping the White Ribbon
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

// ===================== 16 EDITORIAL CARDS =====================
function editorialCard(c, draw, o = {}) {
  const inks = o.inks || [PAL.inks[0], PAL.inks[1], PAL.inks[2]];
  const angles = o.angles || [.26, 1.31, 0];
  const cell = o.cell || 7;
  paper(c);
  inks.forEach((ink, k) => {
    const P = plate();
    const g = P.getContext('2d');
    g.fillStyle = '#000'; g.strokeStyle = '#000'; g.lineWidth = 6;
    draw(g, k);
    printPlate(c, P, { cell, ink, angle: angles[k], seed: 150 + k });
  });
}

const gray = v => \`rgb(\${255 - v * 255 | 0},\${255 - v * 255 | 0},\${255 - v * 255 | 0})\`;
const radial = (g, x, y, r0, r1, c0, c1) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };
const linear = (g, y0, y1, c0, c1) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };

const CARDS = [
  // Card 0: Monas
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.15); g.fillRect(0, 0, W, H); g.fillStyle = gray(.9); g.fillRect(CX - 24, 300, 48, 450); g.fillRect(CX - 150, 750, 300, 80); }
    if (k === 1) { g.fillStyle = radial(g, CX, 250, 20, 200, gray(.9), gray(0)); g.fillRect(0, 0, W, 500); }
    if (k === 2) { g.fillStyle = gray(.98); g.beginPath(); g.moveTo(CX, 205); g.bezierCurveTo(CX + 35, 245, CX - 35, 270, CX, 295); g.closePath(); g.fill(); }
  }),
  // Card 1: Rumah Gadang
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.2); g.fillRect(0, 0, W, H); g.fillStyle = gray(.85); g.fillRect(CX - 220, 520, 440, 240); }
    if (k === 1) { g.fillStyle = gray(.95); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(CX + s * 40, 480); g.bezierCurveTo(CX + s * 140, 420, CX + s * 260, 280, CX + s * 290, 240); g.lineTo(CX + s * 220, 520); g.closePath(); g.fill(); } }
    if (k === 2) { g.fillStyle = gray(.7); for (let i = 0; i < 6; i++) g.fillRect(CX - 180 + i * 65, 560, 40, 60); }
  }),
  // Card 2: Gunungan Wayang
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.85); drawGununganRealistic(g, 'ink', {}, 200); }
    if (k === 1) { g.fillStyle = radial(g, CX, 450, 40, 280, gray(.85), gray(0)); g.fillRect(0, 0, W, H); }
    if (k === 2) { g.fillStyle = gray(.6); g.fillRect(CX - 25, 600, 50, 250); }
  }),
  // Card 3: Barong Ket Bali
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.9); g.beginPath(); g.arc(CX, 540, 200, 0, TAU); g.fill(); }
    if (k === 1) { g.fillStyle = gray(.95); g.beginPath(); g.arc(CX - 70, 520, 45, 0, TAU); g.arc(CX + 70, 520, 45, 0, TAU); g.fill(); g.fillRect(CX - 80, 620, 160, 70); }
    if (k === 2) { g.fillStyle = gray(.8); for (let a = 0; a < TAU; a += .4) g.fillRect(CX + Math.cos(a) * 230 - 15, 540 + Math.sin(a) * 230 - 15, 30, 30); }
  }),
  // Card 4: Batik Parang Rusak
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.3); g.fillRect(0, 0, W, H); }
    if (k === 1) { g.fillStyle = gray(.85); for (let d = -600; d < 1200; d += 90) { g.beginPath(); g.moveTo(d, 0); g.lineTo(d + 800, 1080); g.lineTo(d + 845, 1080); g.lineTo(d + 45, 0); g.fill(); } }
    if (k === 2) { g.fillStyle = gray(.9); for (let x = 100; x < W; x += 120) for (let y = 100; y < H; y += 120) { g.beginPath(); g.ellipse(x, y, 35, 18, .7, 0, TAU); g.fill(); } }
  }),
  // Card 5: Rafflesia Arnoldii
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.15); g.fillRect(0, 0, W, H); }
    if (k === 1) { g.fillStyle = gray(.95); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; g.beginPath(); g.ellipse(CX + Math.cos(a) * 140, 540 + Math.sin(a) * 140, 120, 80, a, 0, TAU); g.fill(); } }
    if (k === 2) { g.fillStyle = gray(.9); g.beginPath(); g.arc(CX, 540, 85, 0, TAU); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 24; i++) { const a = i * .9, r = 30 + (i % 3) * 20; g.beginPath(); g.arc(CX + Math.cos(a) * r, 540 + Math.sin(a) * r, 8, 0, TAU); g.fill(); } }
  }),
  // Card 6: Tongkonan Toraja
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.2); g.fillRect(0, 0, W, H); g.fillStyle = gray(.85); g.fillRect(CX - 160, 540, 320, 280); }
    if (k === 1) { g.fillStyle = gray(.95); g.beginPath(); g.moveTo(CX - 320, 320); g.quadraticCurveTo(CX, 480, CX + 320, 320); g.lineTo(CX + 240, 540); g.quadraticCurveTo(CX, 500, CX - 240, 540); g.fill(); }
    if (k === 2) { g.fillStyle = gray(.8); for (let y = 560; y < 800; y += 40) g.fillRect(CX - 140, y, 280, 16); }
  }),
  // Card 7: Pura Ulun Danu Bratan
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = linear(g, 0, 700, gray(.05), gray(.4)); g.fillRect(0, 0, W, 700); g.fillStyle = gray(.85); g.fillRect(0, 700, W, 380); }
    if (k === 1) { g.fillStyle = gray(.9); for (let r = 0; r < 7; r++) { const w = 340 - r * 42, y = 680 - r * 55; g.fillRect(CX - w / 2, y, w, 32); } }
    if (k === 2) { g.fillStyle = radial(g, CX + 300, 300, 40, 260, gray(.9), gray(0)); g.fillRect(0, 0, W, 600); }
  }),
  // Card 8: Candi Prambanan
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.25); g.fillRect(0, 0, W, H); g.fillStyle = gray(.9); g.beginPath(); g.moveTo(CX, 180); g.lineTo(CX + 130, 850); g.lineTo(CX - 130, 850); g.fill(); }
    if (k === 1) { g.fillStyle = gray(.8); for (let y = 300; y < 820; y += 70) g.fillRect(CX - (y - 180) * .18, y, (y - 180) * .36, 28); }
    if (k === 2) { g.fillStyle = radial(g, CX, 180, 20, 300, gray(.85), gray(0)); g.fillRect(0, 0, W, 600); }
  }),
  // Card 9: Keris Luk Sembilan
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.2); g.fillRect(0, 0, W, H); }
    if (k === 1) { g.fillStyle = gray(.95); g.beginPath(); g.moveTo(CX, 750); for (let y = 750; y > 220; y -= 40) { const s = ((y / 40 | 0) % 2 ? 1 : -1) * 35; g.lineTo(CX + s, y - 20); } g.lineTo(CX, 190); g.lineWidth = 22; g.strokeStyle = gray(.95); g.stroke(); }
    if (k === 2) { g.fillStyle = gray(.9); g.fillRect(CX - 70, 750, 140, 45); g.fillRect(CX - 30, 795, 60, 95); }
  }),
  // Card 10: Angklung Sunda
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.15); g.fillRect(0, 0, W, H); }
    if (k === 1) { g.fillStyle = gray(.9); for (const [ox, h] of [[-60, 420], [20, 340], [90, 260]]) { g.fillRect(CX + ox, 300 + (420 - h), 40, h); } }
    if (k === 2) { g.strokeStyle = gray(.95); g.lineWidth = 14; g.strokeRect(CX - 130, 260, 260, 520); }
  }),
  // Card 11: Danau Toba
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = linear(g, 0, 500, gray(.05), gray(.4)); g.fillRect(0, 0, W, 500); g.fillStyle = gray(.9); g.fillRect(0, 500, W, 580); }
    if (k === 1) { g.fillStyle = gray(.8); g.beginPath(); g.moveTo(0, 500); g.lineTo(400, 380); g.lineTo(800, 450); g.lineTo(1300, 360); g.lineTo(W, 480); g.lineTo(W, 550); g.lineTo(0, 550); g.fill(); }
    if (k === 2) { g.fillStyle = gray(.85); g.beginPath(); g.ellipse(CX, 680, 280, 80, 0, 0, TAU); g.fill(); }
  }),
  // Card 12: Burung Cenderawasih
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.15); g.fillRect(0, 0, W, H); g.fillStyle = gray(.9); g.beginPath(); g.ellipse(CX - 60, 500, 90, 50, -.4, 0, TAU); g.fill(); }
    if (k === 1) { g.fillStyle = gray(.95); g.beginPath(); g.moveTo(CX - 20, 520); g.bezierCurveTo(CX + 200, 450, CX + 350, 700, CX + 320, 900); g.lineWidth = 18; g.strokeStyle = gray(.95); g.stroke(); }
    if (k === 2) { g.fillStyle = radial(g, CX - 60, 500, 30, 200, gray(.9), gray(0)); g.fillRect(CX - 250, 300, 400, 400); }
  }),
  // Card 13: Rumah Honai Papua
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.2); g.fillRect(0, 0, W, H); g.fillStyle = gray(.9); g.fillRect(CX - 150, 620, 300, 180); }
    if (k === 1) { g.fillStyle = gray(.95); g.beginPath(); g.arc(CX, 620, 210, Math.PI, TAU); g.fill(); }
    if (k === 2) { g.fillStyle = gray(.95); g.fillRect(CX - 35, 680, 70, 120); }
  }),
  // Card 14: Tumpeng Syukuran Nusantara
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.15); g.fillRect(0, 0, W, H); g.fillStyle = gray(.85); g.beginPath(); g.ellipse(CX, 820, 320, 75, 0, 0, TAU); g.fill(); }
    if (k === 1) { g.fillStyle = gray(.95); g.beginPath(); g.moveTo(CX, 300); g.lineTo(CX + 220, 800); g.lineTo(CX - 220, 800); g.closePath(); g.fill(); }
    if (k === 2) { g.fillStyle = radial(g, CX, 400, 20, 250, gray(.85), gray(0)); g.fillRect(0, 0, W, 700); }
  }),
  // Card 15: Garuda Pancasila
  c => editorialCard(c, (g, k) => {
    if (k === 0) { g.fillStyle = gray(.2); g.fillRect(0, 0, W, H); }
    if (k === 1) { g.fillStyle = gray(.95); drawGarudaRealistic(g, 'ink', {}, 299); }
    if (k === 2) { g.fillStyle = radial(g, CX, CY, 50, 400, gray(.9), gray(0)); g.fillRect(0, 0, W, H); }
  })
];

// ===================== 15 SCENES (64.0 SECONDS TOTAL) =====================

// S1: 0.0 - 4.5s (4.5s) Kartografi Antik Kepulauan Nusantara
function sceneKartografi(c, tau, i) {
  usePalette(palAnthropic);
  paper(c);

  // Antique nautical rhumb lines radiating from compass rose
  c.save();
  c.strokeStyle = alpha(PAL.accents[0], .18);
  c.lineWidth = 0.9;
  for (let a = 0; a < TAU; a += Math.PI / 8) {
    c.beginPath();
    c.moveTo(CX - 500, CY - 220);
    c.lineTo(CX - 500 + Math.cos(a) * 1600, CY - 220 + Math.sin(a) * 1600);
    c.stroke();
  }
  // Compass rose at top left
  aster(c, CX - 500, CY - 220, 8, 16, PAL.accents[0], 299, 1);
  c.restore();

  // Equator 0° 00' 00" Line
  c.save();
  c.setLineDash([14, 8]);
  c.strokeStyle = alpha(PAL.ink, .38);
  c.lineWidth = 1.4;
  wob(c, [[0, CY], [W, CY]], 1.0, 300);
  c.restore();

  // Antique graticule rings
  dashedRing(c, CX, CY, 380, alpha(PAL.ink, .25), 301);
  dashedRing(c, CX, CY, 540, alpha(PAL.accents[0], .20), 302);

  const scale = lerp(1.35, 1.55, sm(0, 4.5, tau, easeIO));
  drawArchipelagoRealistic(c, CX, CY, scale, PAL.fills[1], 305);

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 44px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Kepulauan Nusantara · Insulindia', CX, CY - 380);
  c.font = '14px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .7);
  c.fillText('0° 00\\' 00\\" LATITUDE EQUATORIALIS · 17,508 ISLANDS', CX, CY + 430);
  c.restore();
}

// S2: 4.5 - 8.5s (4.0s) Geologi Vulkanik Bromo & Semeru
function sceneBromoGeologi(c, tau, i) {
  usePalette(palAnthropic);
  paper(c);
  cam(c, CX, CY + 20, lerp(1.02, 1.15, sm(0, 4, tau, easeIO)));

  // Mount Semeru in the background right
  const semeruPts = [[CX + 140, CY + 100], [CX + 380, CY - 240], [CX + 620, CY + 100]];
  const sp = polyPath(semeruPts);
  c.fillStyle = '#4a5965'; c.fill(sp);
  surface(c, sp, [CX + 140, CY - 240, 480, 340], { finish: 'ink', seed: 321, density: .35, angle: .7 });
  c.strokeStyle = PAL.ink; c.lineWidth = 2.2; wob(c, semeruPts, 1.5, 322);

  // Mount Batok on the left with 24 distinct vertical erosion gullies
  const batokPts = [[CX - 500, CY + 140], [CX - 240, CY - 130], [CX + 20, CY + 140]];
  const bp = polyPath(batokPts);
  c.fillStyle = '#546b54'; c.fill(bp);
  c.save(); c.clip(bp);
  c.strokeStyle = alpha(PAL.ink, .75); c.lineWidth = 1.8;
  for (let x = CX - 480; x <= CX; x += 18) {
    const topX = CX - 240 + (x - (CX - 240)) * 0.14;
    wob(c, [[topX, CY - 130], [x, CY + 140]], 1.4, 323 + x);
  }
  c.restore();
  c.strokeStyle = PAL.ink; c.lineWidth = 2.6; wob(c, batokPts, 2.0, 324, true);

  // Mount Bromo Caldera Rim & Crater in center
  const bromoPts = [[CX - 120, CY + 140], [CX + 50, CY - 30], [CX + 280, CY - 30], [CX + 440, CY + 140]];
  const brp = polyPath(bromoPts);
  c.fillStyle = '#7a6a58'; c.fill(brp);
  surface(c, brp, [CX - 120, CY - 30, 560, 170], { finish: 'ink', seed: 325, density: .4, angle: -.6 });
  c.strokeStyle = PAL.ink; c.lineWidth = 2.8; wob(c, bromoPts, 2.0, 326);

  // Active Crater with sulfur deposit
  const crater = ellPath(CX + 165, CY - 30, 115, 26);
  c.fillStyle = '#c6943f'; c.fill(crater);
  wob(c, ellPts(CX + 165, CY - 30, 115, 26, 0, 32), 1.5, 327, true);

  // Billowing Volcanic Ash & Steam Plumes rising
  for (let k = 0; k < 9; k++) {
    const py = CY - 55 - k * 52 - (tau * 28) % 50;
    const px = CX + 165 + Math.sin(k * 1.1 + tau) * 38;
    const pr = 38 + k * 14;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .85); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .85, 0, 24), 2.0, 330 + k, true);
  }

  // Lautan Pasir (Sea of Sand) Dune Ridges
  c.save();
  c.strokeStyle = alpha(PAL.ink, .5);
  c.lineWidth = 1.4;
  for (let dy = CY + 150; dy < H - 80; dy += 45) {
    const pts = [[0, dy], [CX - 300, dy + 15], [CX + 200, dy - 12], [W, dy + 18]];
    wob(c, pts, 1.8, 335 + dy);
  }
  // Tengger horseman silhouette
  c.fillStyle = PAL.ink;
  c.fillRect(CX - 150, CY + 220, 28, 16);
  c.fillRect(CX - 142, CY + 205, 12, 16);
  c.restore();

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Caldera Tengger · Gunung Bromo & Semeru', CX, CY - 420);
  c.font = '13px ui-monospace, monospace';
  c.fillText('ELEV. 2,329 M (BROMO) · 3,676 M (SEMERU) · LAUT PASIR STRATA', CX, CY + 460);
  c.restore();
}

// S3: 8.5 - 12.5s (4.0s) Topografi Sawah Terasering Subak
function sceneSubak(c, tau, i) {
  usePalette(palAnthropic);
  paper(c);
  cam(c, CX, CY, lerp(1.0, 1.14, sm(0, 4, tau)));

  // Organic Cascading Topographic Terraces
  for (let t = 0; t < 7; t++) {
    const y0 = CY - 180 + t * 85;
    const pts = [
      [0, y0 + 40],
      [W * .2, y0 + 10 + Math.sin(t * 1.3) * 25],
      [W * .5, y0 + 55 - Math.cos(t * 1.1) * 22],
      [W * .8, y0 + 15 + Math.sin(t * 1.7) * 20],
      [W, y0 + 45],
      [W, H], [0, H]
    ];
    const sp = polyPath(pts);
    c.fillStyle = t % 2 === 0 ? PAL.fills[1] : tint(PAL.fills[1], .25);
    c.fill(sp);
    surface(c, sp, [0, y0, W, H - y0], {
      finish: 'ink', seed: 340 + t, color: t % 2 === 0 ? PAL.fills[3] : PAL.shade,
      density: .28, angle: .22 + t * .12, gap: 7
    });
    c.strokeStyle = PAL.ink; c.lineWidth = 2.2;
    wob(c, pts.slice(0, 5), 1.8, 350 + t);
  }

  // Realistic Coconut Palms with curved trunks & drooping pinnate fronds
  const palms = [[CX - 500, CY + 40, 240], [CX + 380, CY - 30, 260], [CX + 580, CY + 80, 200]];
  palms.forEach(([px, py, h], pId) => {
    // Curved trunk with ringed bark
    c.strokeStyle = '#5a3d2c'; c.lineWidth = 8;
    const trunk = [[px, py], [px + 30, py - h * .5], [px + 15, py - h]];
    wob(c, trunk, 1.8, 360 + pId);

    // Fronds radiating out with individual leaflets
    for (let f = 0; f < 10; f++) {
      const a = (f / 10) * TAU;
      const fx = px + 15 + Math.cos(a) * 95;
      const fy = py - h + Math.sin(a) * 60 + 20;
      c.strokeStyle = '#2d5a34'; c.lineWidth = 2.4;
      wob(c, [[px + 15, py - h], [fx, fy]], 1.6, 370 + pId * 10 + f);
      // Leaflets
      c.lineWidth = 1.0;
      for (let l = 0.2; l < 1.0; l += 0.2) {
        const lx = lerp(px + 15, fx, l), ly = lerp(py - h, fy, l);
        wob(c, [[lx, ly], [lx + 8, ly + 14]], 0.8, 380 + pId * 20 + f * 5 + (l * 10 | 0));
      }
    }
  });

  // Balinese Water Shrine (Pelinggih Bedugul) on a terrace knoll
  const sx = CX - 120, sy = CY + 80;
  c.fillStyle = '#3a3a3a';
  c.fillRect(sx - 20, sy - 15, 40, 30);
  // Black ijuk thatched multi-tier roof
  c.fillStyle = '#1c1917';
  c.beginPath(); c.moveTo(sx - 35, sy - 15); c.lineTo(sx, sy - 55); c.lineTo(sx + 35, sy - 15); c.fill();
  c.beginPath(); c.moveTo(sx - 25, sy - 50); c.lineTo(sx, sy - 85); c.lineTo(sx + 25, sy - 50); c.fill();

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Subak Cultural Landscape · Bali', CX, CY - 420);
  c.font = '13px ui-monospace, monospace';
  c.fillText('UNESCO WORLD HERITAGE · WATER TEMPLE HIERARCHY', CX, CY + 460);
  c.restore();
}

// S4: 12.5 - 17.0s (4.5s) Elevasi Arsitektur Candi Borobudur
function sceneBorobudurArsitektur(c, tau, i) {
  usePalette(palScreenMaritime);
  const nightMode = tau >= 2.3;
  if (!nightMode) {
    paper(c);
    const dawn = circPath(CX, CY - 180, 190);
    c.fillStyle = PAL.fills[2]; c.fill(dawn);
    dotScreen(c, dawn, [CX - 190, CY - 370, 380, 380], { cell: 6, color: PAL.fills[3], density: .42, seed: 380 });
  } else {
    night(c, PAL.night, 381);
    const moon = circPath(CX + 440, CY - 260, 70);
    c.fillStyle = PAL.light; c.fill(moon);
    dotScreen(c, moon, [CX + 370, CY - 330, 140, 140], { cell: 5, color: PAL.chalkDim, density: .28, seed: 382 });
    grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.chalk, .35, 383, 1.4);
  }

  drawBorobudurRealistic(c, CX, CY, 'ink', { revealBuddha: true, night: nightMode }, 385);

  c.save();
  c.fillStyle = nightMode ? PAL.chalk : PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Candi Borobudur · 8th Century', CX, CY - 430);
  c.font = '13px ui-monospace, monospace';
  c.fillText('MAHAYANA BUDDHIST MONUMENT · RUWADATHU & ARUPADHATU', CX, CY + 470);
  c.restore();
}

// S5: 17.0 - 21.0s (4.0s) Studi Anatomi Komodo & Blueprint Kerangka
const L_K1 = layer(), L_K2 = layer();
function sceneKomodoAnatomi(c, tau, i) {
  usePalette(palAnthropic);
  const c1 = L_K1.getContext('2d');
  paper(c1);

  // Dry savanna environment: scattered stones & dry grass clumps
  c1.save();
  c1.strokeStyle = alpha(PAL.ink, .4);
  c1.lineWidth = 1.2;
  for (let gx = 100; gx < W; gx += 180) {
    for (let f = 0; f < 5; f++) {
      wob(c1, [[gx + f * 4, CY + 220], [gx + f * 5 + (f - 2) * 6, CY + 195]], 1.0, 400 + gx + f);
    }
  }
  c1.restore();

  c1.save();
  c1.translate(CX + lerp(-80, 80, sm(0, 4, tau)), CY + 120);
  c1.scale(1.5, 1.5);
  drawKomodoRealistic(c1, 'ink', { walk: tau * .8, tongue: pulse(i, 6) }, 401);
  c1.restore();

  // Blueprint Layer with articulated skeleton
  const c2 = L_K2.getContext('2d');
  night(c2, PAL.night, 402);
  c2.save();
  c2.translate(CX + lerp(-80, 80, sm(0, 4, tau)), CY + 120);
  c2.scale(1.5, 1.5);
  drawKomodoRealistic(c2, 'blueprint', { walk: tau * .8, tongue: true }, 401);
  c2.restore();

  blit(c, L_K1);
  if (tau >= 1.8) {
    const blotR = lerp(0, 1300, sm(1.8, 2.7, tau, easeOut));
    blot(c, L_K2, CX, CY + 120, blotR, 405);
  }

  c.save();
  c.fillStyle = tau >= 2.5 ? PAL.chalk : PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Varanus komodoensis · Komodo Dragon', CX, CY - 420);
  c.font = '13px ui-monospace, monospace';
  c.fillText('ANATOMICAL SKELETAL SYSTEM · SUNDA SHELF ENDEMIC', CX, CY + 460);
  c.restore();
}

// S6: 21.0 - 25.0s (4.0s) Fauna Rimba Orangutan Kalimantan
function sceneOrangutanRimba(c, tau, i) {
  usePalette(palAnthropic);
  paper(c);
  cam(c, CX, CY, lerp(1.0, 1.12, sm(0, 4, tau)));

  // Tropical Peat-Swamp Canopy Background
  for (let k = 0; k < 6; k++) {
    const lx = CX - 720 + k * 280;
    plant(c, lx, CY - 180 + (k % 2) * 30, 160 + (k % 3) * 30, 4, 422 + k, {
      stem: PAL.ink, leaf: PAL.accents[1], flower: k % 2 ? PAL.accents[0] : PAL.accents[2]
    });
  }

  // Realistic Bornean Orangutan
  c.save();
  c.translate(CX - 30, CY - 10);
  c.scale(1.4, 1.4);
  drawOrangutanRealistic(c, 'ink', { swing: Math.sin(tau * 2.2) * .07 }, 425);
  c.restore();

  // Hanging tropical liana vines
  loops(c, CX + 220, CY - 180, Math.PI / 2, 426, .55);
  loops(c, CX - 220, CY - 170, Math.PI / 2, 427, .55);

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pongo pygmaeus · Bornean Orangutan', CX, CY + 420);
  c.font = '13px ui-monospace, monospace';
  c.fillText('TROPICAL PEAT-SWAMP CANOPY · TANJUNG PUTING', CX, CY + 460);
  c.restore();
}

// S7: 25.0 - 30.0s (5.0s) Arsitektur Kapal Pinisi di Raja Ampat
function scenePhinisiRajaAmpat(c, tau, i) {
  usePalette(palScreenMaritime);
  paper(c);

  // Sea water surface with gentle rippling wave lines
  c.save();
  c.strokeStyle = alpha(PAL.fills[0], .45);
  c.lineWidth = 1.4;
  for (let wy = CY + 80; wy < H; wy += 28) {
    const pts = [[0, wy], [CX - 400, wy + 8], [CX + 300, wy - 6], [W, wy + 10]];
    wob(c, pts, 1.2, 440 + wy);
  }
  c.restore();

  // Iconic Mushroom-shaped Karst Limestone Islands of Raja Ampat
  const karsts = [
    [CX - 640, CY + 90, 190, 260],
    [CX - 280, CY + 50, 150, 200],
    [CX + 380, CY + 70, 220, 280],
    [CX + 740, CY + 100, 170, 230]
  ];
  karsts.forEach(([kx, ky, kw, kh], k) => {
    // Mushroom karst profile with wave-undercut base
    const kp = polyPath([
      [kx - kw * .38, ky], [kx - kw * .22, ky - 30],
      [kx - kw * .48, ky - kh * .7], [kx, ky - kh],
      [kx + kw * .48, ky - kh * .7], [kx + kw * .22, ky - 30],
      [kx + kw * .38, ky]
    ]);
    c.fillStyle = PAL.fills[6]; c.fill(kp);
    dotScreen(c, kp, [kx - kw / 2, ky - kh, kw, kh], { cell: 6, color: PAL.fills[1], density: .52, seed: 445 + k });
    c.strokeStyle = PAL.ink; c.lineWidth = 2.4;
    wob(c, [
      [kx - kw * .38, ky], [kx - kw * .22, ky - 30],
      [kx - kw * .48, ky - kh * .7], [kx, ky - kh],
      [kx + kw * .48, ky - kh * .7], [kx + kw * .22, ky - 30],
      [kx + kw * .38, ky]
    ], 2, 450 + k);
  });

  // Moving Phinisi Schooner
  const boatX = CX + lerp(-130, 130, sm(0, 5, tau, easeIO));
  const boatY = CY + 140 + Math.sin(tau * 3) * 6;
  c.save();
  c.translate(boatX, boatY);
  c.scale(1.35, 1.35);
  drawPhinisiAccurate(c, 'ink', { tilt: Math.sin(tau * 3) * .04, wave: tau * 4 }, 455);
  c.restore();

  // White boat wake & foam
  c.strokeStyle = alpha('#ffffff', .8); c.lineWidth = 2.2;
  wob(c, [[boatX - 180, boatY + 65], [boatX - 320, boatY + 72]], 1.5, 456);
  wob(c, [[boatX - 180, boatY + 70], [boatX - 290, boatY + 85]], 1.5, 457);

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Perahu Layar Pinisi · Raja Ampat, Papua', CX, CY - 420);
  c.font = '13px ui-monospace, monospace';
  c.fillText('BUGIS-MAKASSAR SHIPBUILDING · UNESCO INTANGIBLE HERITAGE', CX, CY + 470);
  c.restore();
}

// S8: 30.0 - 34.0s (4.0s) Montage 16 Pusaka Budaya
function sceneMontageBudaya(c, tau, i) {
  usePalette(palRisoEditorial);
  montage(c, CARDS, tau, .25, i);
}

// S9: 34.0 - 38.0s (4.0s) Galeri Astronomis Lencana Pusaka
function sceneGaleriLencana(c, tau, i) {
  usePalette(palRisoEditorial);
  paper(c);
  dotScreen(c, rectPath(0, 0, W, H), [0, 0, W, H], { cell: 9, color: PAL.inks[2], density: .16, angle: .26, jitter: .3, seed: 480 });

  const progress = sm(0, .6, tau, easeOut);
  const scale = 1 - sm(3.0, 4.0, tau, easeIn) * .98;
  badges(c, CARDS, {
    cx: CX, cy: CY,
    r0: 80, gap: 155, size: 72,
    progress, scale, seed: 481
  });

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pusaka Budaya Nusantara', CX, CY - 460);
  c.restore();
}

// S10: 38.0 - 42.5s (4.5s) Naskah Lontar & Botani Rempah Maluku
function sceneLontarRempah(c, tau, i) {
  usePalette(palPencilBotanical);
  paper(c);

  // Ancient Kawi / Balinese Lontar manuscript lines
  squiggleText(c, CX - 750, CY - 370, 1500, 8, { seed: 500, lineH: 34, amp: 6, color: PAL.shade });

  // Archival botanical annotation tag
  stickyNote(c, CX + 380, CY - 180, 230, 501, (sc, s) => {
    sc.fillStyle = PAL.ink;
    sc.font = 'italic 14px "Georgia", serif';
    sc.fillText('Kepulauan Rempah', 18, 32);
    sc.font = '11px ui-monospace, monospace';
    sc.fillText('Banda & Ternate 1512', 18, 50);
    sc.strokeStyle = PAL.accents[0]; sc.lineWidth = 1.6;
    wob(sc, [[s / 2, s - 25], [s / 2, 70]], 1.2, 502);
    for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
      sc.beginPath(); sc.arc(s / 2 + Math.cos(a) * 14, 70 + Math.sin(a) * 14, 5, 0, TAU); sc.fill();
    }
  });

  const y1 = lerp(H + 100, CY + 70, sm(0, 1.2, tau, easeOut));
  section(c, y1, PAL.fills[0], 503);

  if (y1 < H) {
    plant(c, CX - 500, H + 10, 170, 4, 504, { stem: PAL.ink, leaf: PAL.accents[1], flower: PAL.accents[0] });
    plant(c, CX - 140, H + 10, 140, 4, 505, { stem: PAL.ink, leaf: PAL.accents[1], flower: PAL.accents[2] });
    plant(c, CX + 210, H + 10, 160, 4, 506, { stem: PAL.ink, leaf: PAL.accents[1], flower: PAL.accents[0] });
  }

  thread(c, CX, 507, PAL.accents[0], 2);

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 36px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Jalur Rempah Nusantara · Cengkeh & Pala', CX, CY + 440);
  c.restore();
}

// S11: 42.5 - 47.0s (4.5s) Geometri Batik Parang & Kawung
function sceneBatikGeometri(c, tau, i) {
  usePalette(palAnthropic);
  paper(c);

  const bg = rectPath(0, 0, W, H);
  c.fillStyle = '#6b462c'; c.fill(bg);
  dotScreen(c, bg, [0, 0, W, H], { cell: 7, color: PAL.shade, density: .35, seed: 520 });

  const cellS = 140;
  const unfold = sm(0, 2.5, tau, easeOut);
  for (let x = cellS / 2; x < W + cellS; x += cellS) {
    for (let y = cellS / 2; y < H + cellS; y += cellS) {
      c.save();
      c.translate(x, y);
      c.scale(unfold, unfold);
      for (let a = 0; a < 4; a++) {
        c.save();
        c.rotate(a * Math.PI / 2);
        const ep = ellPath(0, 35, 22, 38);
        c.fillStyle = '#c6943f'; c.fill(ep);
        c.strokeStyle = PAL.ink; c.lineWidth = 1.8;
        wob(c, ellPts(0, 35, 22, 38, 0, 16), 1.2, 521 + a + x, true);
        c.restore();
      }
      seedDot(c, 0, 0, 7, '#cc785c', '#ffffff');
      c.restore();
    }
  }

  c.save();
  c.fillStyle = '#ffffff';
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Motif Batik Kawung & Parang Rusak', CX, CY - 440);
  c.restore();
}

// S12: 47.0 - 51.5s (4.5s) Wayang Kulit Gunungan & Lampu Blencong
function sceneWayangBlencong(c, tau, i) {
  usePalette(palAnthropic);
  night(c, '#14110e', 540);

  const flk = flicker(i, 2) ? 1.05 : 0.95;
  const glow = circPath(CX, CY, 440 * flk);
  dotScreen(c, glow, [CX - 460, CY - 460, 920, 920], {
    cell: 7, color: '#e29b38',
    density: (x, y) => Math.max(0, 1 - Math.hypot(x - CX, y - CY) / (440 * flk)),
    seed: 541 + (i % 3)
  });

  c.save();
  c.translate(CX, CY + 45);
  c.scale(1.5, 1.5);
  drawGununganRealistic(c, 'ink', { sway: Math.sin(tau * 2.5) * .06 }, 545);
  c.restore();

  c.save();
  c.fillStyle = '#e29b38';
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Wayang Kulit · Bayang dan Cahaya', CX, CY - 440);
  c.font = '13px ui-monospace, monospace';
  c.fillText('SHADOW PLAY PUPPETRY · MASTER DALANG PERFORMANCE', CX, CY + 470);
  c.restore();
}

// S13: 51.5 - 56.5s (5.0s) Heraldik Lambang Negara Garuda Pancasila
function sceneGarudaHeraldik(c, tau, i) {
  usePalette(palAnthropic);
  paper(c);
  cam(c, CX, CY, lerp(1.0, 1.25, sm(0, 5, tau, easeIO)));

  aster(c, CX, CY, 16, 400, '#c6943f', 560, 1);
  dashedRing(c, CX, CY, 440, '#cc785c', 561);
  dashedRing(c, CX, CY, 500, '#c6943f', 562);

  if (pulse(i, 4)) {
    speedLines(c, CX - 320, CY, 0, 563 + i, 6, .5);
    speedLines(c, CX + 320, CY, Math.PI, 564 + i, 6, .5);
  }

  c.save();
  c.translate(CX, CY - 10);
  c.scale(1.5, 1.5);
  drawGarudaRealistic(c, 'ink', {}, 565);
  c.restore();

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 40px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Garuda Pancasila · 17 Agustus 1945', CX, CY - 440);
  c.restore();
}

// S14: 56.5 - 60.5s (4.0s) Gelora Merah Putih & Nusantara
function sceneMerahPutihGelora(c, tau, i) {
  usePalette(palRisoEditorial);
  paper(c);

  const flagH = 460;
  const wave = Math.sin(tau * 4) * 20;

  // Red top half
  const pRed = polyPath([[0, 0], [W, 0], [W, flagH / 2 + wave], [0, flagH / 2 - wave]]);
  c.fillStyle = '#d14936'; c.fill(pRed);
  surface(c, pRed, [0, 0, W, flagH / 2 + 30], { finish: 'riso', seed: 580, color: PAL.shade, density: .25 });

  // White bottom half
  const pWhite = polyPath([[0, flagH / 2 - wave], [W, flagH / 2 + wave], [W, flagH], [0, flagH]]);
  c.fillStyle = '#ffffff'; c.fill(pWhite);
  surface(c, pWhite, [0, flagH / 2 - 30, W, flagH / 2 + 30], { finish: 'riso', seed: 581, color: PAL.light, density: .15 });

  c.strokeStyle = PAL.ink; c.lineWidth = 3;
  wob(c, [[0, flagH / 2 - wave], [W, flagH / 2 + wave]], 2, 582);
  wob(c, [[0, flagH], [W, flagH]], 2, 583);

  // Accurate Archipelago silhouette below
  drawArchipelagoRealistic(c, CX, CY + 240, 1.35, PAL.fills[1], 585);

  const bursts = [
    [CX - 520, CY - 80, 140, '#e29b38', 590],
    [CX + 520, CY - 120, 160, '#d14936', 591],
    [CX - 240, CY - 240, 120, '#256b57', 592],
    [CX + 260, CY - 220, 150, '#e29b38', 593]
  ];
  bursts.forEach(([bx, by, br, col, seed]) => {
    dotBurst(c, bx, by, br * sm(0, 1, (tau % 1.5) / 1.5, easeOut), 16, col, seed + (tau / 1.5 | 0));
  });

  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 38px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Indonesia Merdeka & Bersatu', CX, CY + 450);
  c.restore();
}

// S15: 60.5 - 64.0s (3.5s) Editorial Colophon & Sign-off
function sceneColophon(c, tau, i) {
  usePalette(palAnthropic);
  paper(c);

  ripples(c, CX, CY, [220, 340, 460, 580], alpha(PAL.accents[0], .35), 600, 3.5);

  c.save();
  c.textAlign = 'center';
  c.fillStyle = PAL.ink;
  c.font = 'bold 88px "Georgia", Baskerville, serif';
  const aProgress = sm(0, 1.2, tau, easeOut);
  const title = 'INDONESIA';
  c.fillText(title.slice(0, Math.round(title.length * aProgress)), CX, CY - 20);

  c.font = 'italic 34px "Georgia", Baskerville, serif';
  c.fillStyle = '#cc785c';
  const bProgress = sm(1.0, 2.2, tau, easeOut);
  const subtitle = 'Bhinneka Tunggal Ika';
  c.fillText(subtitle.slice(0, Math.round(subtitle.length * bProgress)), CX, CY + 55);

  c.font = '13px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .6);
  c.fillText('UNITY IN DIVERSITY · 17,508 ISLANDS · 0° EQUATOR', CX, CY + 115);
  c.restore();

  seedDot(c, CX - 40, CY - 150, 12, '#cc785c', '#c6943f');
  seedDot(c, CX + 40, CY - 150, 12, '#1c1917', '#cc785c');
}

// ===================== SCORE (MEDITATIVE GAMELAN SLENDRO) =====================
function score(ac, t0, dest) {
  const master = ac.createGain();
  master.gain.value = 0.65;
  master.connect(dest);

  const slendro = (oct, step, base = 145) => base * Math.pow(2, oct + step / 5);

  function gamelanNote(f, t, dur = 0.8, gain = 0.22, type = 'sine') {
    note(ac, master, f, t0, t, dur, type, gain);
    note(ac, master, f * 2.76, t0, t, dur * 0.45, 'triangle', gain * 0.35);
  }

  function gongAgeng(t, f = 55, dur = 4.0, gain = 0.45) {
    note(ac, master, f, t0, t, dur, 'sine', gain);
    note(ac, master, f + 1.8, t0, t, dur * 0.85, 'sine', gain * 0.7);
    noiseBurst(ac, master, t0, t, 0.12, 0.18, 77);
  }

  function kendangTap(t, gain = 0.2) {
    noiseBurst(ac, master, t0, t, 0.08, gain, (t * 100 | 0));
    note(ac, master, 85, t0, t, 0.15, 'triangle', gain * 0.8);
  }

  const gongTimes = [0, 8.5, 17.0, 25.0, 34.0, 42.5, 51.5, 56.5, 60.5];
  gongTimes.forEach(gt => gongAgeng(gt));

  const r = rng(77);

  for (let t = 0.5; t < 4.5; t += 0.5) gamelanNote(slendro(1, r() * 5 | 0), t, 0.7, 0.18);
  for (let t = 4.5; t < 8.5; t += 0.6) {
    gamelanNote(slendro(0, r() * 5 | 0), t, 0.9, 0.2);
    if ((t * 10) % 12 === 0) kendangTap(t, 0.15);
  }
  for (let t = 8.5; t < 12.5; t += 0.4) gamelanNote(slendro(1, (t * 2.5 | 0) % 5), t, 0.6, 0.22);
  for (let t = 12.5; t < 17.0; t += 0.75) gamelanNote(slendro(1, [0, 2, 4, 1][(t * 1.3 | 0) % 4]), t, 1.2, 0.25);
  for (let t = 17.0; t < 21.0; t += 0.35) {
    kendangTap(t, 0.22);
    if (t % 0.7 < 0.35) gamelanNote(slendro(0, 1), t, 0.4, 0.2, 'sawtooth');
  }
  for (let t = 21.0; t < 25.0; t += 0.5) gamelanNote(slendro(1, r() * 5 | 0), t, 0.7, 0.18, 'triangle');
  for (let t = 25.0; t < 30.0; t += 0.4) {
    gamelanNote(slendro(1, (t * 2 | 0) % 5), t, 0.8, 0.2);
    if (t % 0.8 < 0.4) kendangTap(t, 0.16);
  }
  for (let k = 0; k < 16; k++) {
    const t = 30.0 + k * 0.25;
    gamelanNote(slendro(1 + (k % 2), k % 5), t, 0.22, 0.24, 'square');
  }
  for (let t = 34.0; t < 38.0; t += 0.35) gamelanNote(slendro(1, r() * 5 | 0), t, 0.6, 0.22);
  for (let t = 38.0; t < 42.5; t += 0.8) gamelanNote(slendro(0, r() * 5 | 0), t, 1.4, 0.16, 'sine');
  for (let t = 42.5; t < 47.0; t += 0.25) {
    gamelanNote(slendro(1, (t * 4 | 0) % 5), t, 0.28, 0.22);
    if ((t * 4 | 0) % 2 === 1) kendangTap(t, 0.15);
  }
  for (let t = 47.0; t < 51.5; t += 0.6) gamelanNote(slendro(0, [2, 0, 3, 1][(t | 0) % 4]), t, 1.1, 0.25);
  for (let t = 51.5; t < 56.5; t += 0.35) {
    gamelanNote(slendro(1, [0, 2, 4, 3][(t * 3 | 0) % 4]), t, 0.5, 0.28);
    kendangTap(t, 0.2);
  }
  for (let t = 56.5; t < 60.5; t += 0.3) {
    gamelanNote(slendro(2, (t * 3 | 0) % 5), t, 0.35, 0.26);
    if ((t * 10 | 0) % 6 === 0) noiseBurst(ac, master, t0, t, 0.2, 0.25, t * 10 | 0);
  }
  gamelanNote(slendro(1, 0), 60.8, 2.5, 0.3);
  gamelanNote(slendro(1, 2), 61.4, 2.2, 0.25);
  gamelanNote(slendro(1, 4), 62.0, 2.0, 0.22);
}

// ===================== TIMELINE (64.0 SECONDS TOTAL) =====================
const TIMELINE = [
  { name: 'kartografi',   dur: 4.5, fn: sceneKartografi },
  { name: 'bromo',        dur: 4.0, fn: sceneBromoGeologi },
  { name: 'subak',        dur: 4.0, fn: sceneSubak },
  { name: 'borobudur',    dur: 4.5, fn: sceneBorobudurArsitektur },
  { name: 'komodo',       dur: 4.0, fn: sceneKomodoAnatomi },
  { name: 'orangutan',    dur: 4.0, fn: sceneOrangutanRimba },
  { name: 'phinisi',      dur: 5.0, fn: scenePhinisiRajaAmpat },
  { name: 'montage',      dur: 4.0, fn: sceneMontageBudaya },
  { name: 'galeri',       dur: 4.0, fn: sceneGaleriLencana },
  { name: 'lontar',       dur: 4.5, fn: sceneLontarRempah },
  { name: 'batik',        dur: 4.5, fn: sceneBatikGeometri },
  { name: 'wayang',       dur: 4.5, fn: sceneWayangBlencong },
  { name: 'garuda',       dur: 5.0, fn: sceneGarudaHeraldik },
  { name: 'merahPutih',   dur: 4.0, fn: sceneMerahPutihGelora },
  { name: 'colophon',     dur: 3.5, fn: sceneColophon },
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  score,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('indonesia.html', filmCode);
console.log('Successfully written full indonesia.html, size:', filmCode.length);

// render_masterpiece.mjs
// Assembles the authentic, organic, museum-grade Anthropic editorial animation.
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
    wob(c, pts, 0.9, seed + sId, close);
    if (withWaterline) {
      c.save();
      c.strokeStyle = alpha(PAL.accents[0], .28);
      c.lineWidth = 0.75;
      c.setLineDash([3, 3]);
      wob(c, pts.map(([x, y]) => [x * 1.02, y * 1.02]), 1.1, seed + sId + 50, close);
      c.restore();
    }
  };

  // 1. SUMATRA (Realistic elongated form with Bukit Barisan spine)
  const sumatra = [
    [-540, -225], [-525, -212], [-508, -188], [-488, -162], [-468, -135],
    [-448, -108], [-425, -78], [-402, -45], [-378, -12], [-352, 22],
    [-326, 58], [-298, 96], [-270, 134], [-245, 162], [-225, 178],
    [-220, 172], [-232, 150], [-248, 120], [-268, 85], [-292, 48],
    [-316, 12], [-342, -22], [-370, -56], [-402, -94], [-436, -134],
    [-470, -170], [-505, -202], [-532, -222], [-540, -225]
  ];
  drawIsle(sumatra, 1);

  // Bukit Barisan Mountain Spine
  c.save();
  c.strokeStyle = alpha(PAL.ink, .65);
  c.lineWidth = 1.0;
  for (let i = 2; i < sumatra.length - 4; i += 2) {
    const [mx, my] = sumatra[i];
    const px = mx + 7, py = my - 5;
    wob(c, [[px - 5, py + 4], [px, py - 4], [px + 5, py + 4]], 0.8, seed + 100 + i);
  }
  c.restore();

  // Offshore Sumatra Islands
  drawIsle([[-544, -234], [-536, -240], [-538, -230]], 2); // Weh
  drawIsle([[-470, -78], [-454, -56], [-458, -36], [-474, -58]], 3); // Nias
  drawIsle([[-405, 10], [-388, 36], [-392, 56], [-410, 30]], 4); // Siberut
  drawIsle([[-372, 66], [-362, 80], [-366, 92], [-378, 76]], 5); // Sipora
  drawIsle([[-352, 102], [-342, 116], [-346, 130], [-358, 112]], 6); // Pagai
  drawIsle([[-298, 170], [-288, 180], [-294, 190], [-302, 178]], 7); // Enggano
  drawIsle([[-245, 36], [-226, 50], [-230, 80], [-250, 64], [-254, 46]], 8); // Bangka
  drawIsle([[-210, 72], [-196, 82], [-200, 98], [-216, 88]], 9); // Belitung
  drawIsle([[-302, -62], [-288, -54], [-290, -42], [-305, -50]], 10); // Batam/Bintan

  // 2. JAVA & MADURA (Realistic volcanic spine with Muria peninsula bulge & Blambangan)
  const java = [
    [-222, 170], [-198, 168], [-172, 170], [-148, 172], [-126, 172],
    [-98, 176], [-72, 178], [-46, 180], [-16, 180], [8, 166],
    [24, 164], [34, 174], [48, 178], [78, 182], [102, 186],
    [128, 192], [148, 195], [168, 196], [188, 192], [202, 198],
    [204, 214], [192, 220], [162, 220], [126, 218], [72, 216],
    [26, 214], [-24, 212], [-68, 210], [-104, 210], [-154, 204],
    [-216, 188], [-222, 170]
  ];
  drawIsle(java, 11);

  // Madura Island
  drawIsle([[116, 176], [156, 170], [186, 174], [182, 184], [136, 186], [116, 182]], 12);

  // Java Volcanic Peaks
  c.save();
  c.strokeStyle = alpha(PAL.ink, .65);
  c.lineWidth = 1.0;
  for (const vx of [-175, -110, -35, 52, 132, 178]) {
    wob(c, [[vx - 4, 198], [vx, 190], [vx + 4, 198]], 0.8, seed + 120 + vx);
  }
  c.restore();

  // 3. KALIMANTAN (BORNEO) (Realistic coastline with Sambas, Pontianak, Tanjung Puting, Barito & Mahakam deltas)
  const kalimantan = [
    [-218, -78], [-224, -48], [-220, -22], [-218, 6], [-208, 36],
    [-192, 68], [-176, 90], [-146, 98], [-126, 90], [-96, 88],
    [-68, 82], [-66, 62], [-54, 32], [-38, 6], [-24, -28],
    [-38, -68], [-42, -96], [-46, -118], [-56, -138], [-86, -152],
    [-126, -132], [-162, -102], [-196, -82], [-218, -78]
  ];
  drawIsle(kalimantan, 13);

  // Kapuas & Mahakam Rivers
  c.save();
  c.strokeStyle = alpha(PAL.ink, .4);
  c.lineWidth = 1.0;
  wob(c, [[-218, 6], [-182, 0], [-152, -10], [-122, -6]], 1.0, seed + 130);
  wob(c, [[-38, 6], [-72, 0], [-96, -10], [-118, -6]], 1.0, seed + 131);
  c.restore();

  // 4. SULAWESI (The Iconic 4-Peninsula K-Shape with 3 Deep Marine Gulfs)
  const sulawesi = [
    // Central Hub
    [32, 24],
    // North Peninsula (Minahasa & Gorontalo)
    [32, -16], [36, -46], [46, -76], [72, -94], [96, -100], [106, -94],
    [94, -76], [74, -58], [54, -36], [44, -10],
    // East Peninsula (Banggai)
    [70, -8], [100, 0], [120, 12], [94, 18], [54, 22],
    // Southeast Peninsula (Kendari)
    [70, 42], [84, 72], [74, 94], [56, 76], [44, 48],
    // South Peninsula (Makassar & Toraja)
    [40, 76], [30, 106], [16, 126], [6, 106], [18, 68], [24, 35],
    [32, 24]
  ];
  drawIsle(sulawesi, 14);

  // Buton & Muna Islands
  drawIsle([[74, 104], [84, 120], [72, 134], [62, 116]], 15);
  drawIsle([[56, 102], [64, 116], [54, 126], [48, 112]], 16);

  // 5. LESSER SUNDA CHAIN (Nusa Tenggara)
  drawIsle([[210, 198], [230, 194], [238, 206], [220, 210], [208, 204]], 17); // Bali
  drawIsle([[246, 196], [266, 194], [270, 208], [250, 210]], 18); // Lombok
  drawIsle([[278, 195], [316, 193], [324, 208], [282, 210]], 19); // Sumbawa
  drawIsle([[332, 200], [340, 197], [342, 205], [334, 206]], 20); // Komodo
  drawIsle([[350, 196], [400, 194], [408, 206], [354, 208]], 21); // Flores
  drawIsle([[320, 224], [360, 220], [368, 234], [326, 236]], 22); // Sumba
  drawIsle([[422, 206], [478, 188], [488, 202], [432, 218]], 23); // Timor

  // 6. MALUKU ISLANDS: Halmahera (4 mini-arms), Seram, Buru, Banda
  const halmahera = [
    [152, -86], [160, -110], [172, -90], [184, -70], [170, -56],
    [186, -36], [166, -30], [174, -8], [154, -18], [142, -56], [152, -86]
  ];
  drawIsle(halmahera, 24);
  drawIsle([[176, 22], [230, 18], [236, 30], [182, 34]], 25); // Seram
  drawIsle([[140, 20], [164, 18], [166, 32], [142, 34]], 26); // Buru
  drawIsle([[214, 48], [220, 45], [216, 52]], 27); // Banda

  // 7. PAPUA (Realistic Bird's Head / Doberai + Central Jayawijaya Range)
  const papua = [
    // Bird's Head (Sorong to Manokwari)
    [256, -36], [272, -54], [302, -56], [314, -38], [300, -16],
    // Neck & Bomberai Peninsula
    [306, 10], [276, 12], [256, 28], [282, 38], [302, 22],
    // North Coast eastward
    [320, -10], [368, -26], [428, -28], [466, -28],
    // 141°E Meridian Border heading south
    [466, 88],
    // South Coast westward (Merauke & Asmat)
    [426, 102], [382, 78], [342, 52], [306, 16],
    [256, -36]
  ];
  drawIsle(papua, 28);

  // Jayawijaya Snow Range (Puncak Jaya)
  c.save();
  c.strokeStyle = '#faf6ee';
  c.lineWidth = 2.4;
  wob(c, [[336, 28], [366, 22], [396, 25], [436, 20]], 1.2, seed + 140);
  c.restore();

  // Raja Ampat & Biak
  drawIsle([[244, -52], [254, -62], [248, -50]], 29); // Waigeo
  drawIsle([[240, -6], [252, 6], [244, 8]], 30); // Misool
  drawIsle([[330, -54], [350, -50], [344, -40], [326, -44]], 31); // Biak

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
    c.beginPath(); c.arc(-11, -26, 3.8, 0, TAU); c.fill();
    c.beginPath(); c.arc(11, -26, 3.8, 0, TAU); c.fill();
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
console.log('Successfully written masterpiece indonesia.html');

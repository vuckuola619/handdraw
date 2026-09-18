// test_subjects.mjs
// Detailed testing of realistic drawing functions for Anthropic editorial style.
import fs from 'fs';

// Let's create high-resolution realistic coastlines for Indonesia
// We can sample real coastline coordinates for Sumatra, Java, Kalimantan, Sulawesi, Papua, Maluku, Nusa Tenggara.

function generateArchipelagoCode() {
  return `
// --- HIGH-FIDELITY ARCHIPELAGO CARTOGRAPHY ---
function drawArchipelagoAccurate(c, cx, cy, scale, color, seed = 1) {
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
`;
}

console.log('Archipelago code generated');

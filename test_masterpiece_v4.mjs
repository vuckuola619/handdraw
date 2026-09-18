// test_masterpiece_v4.mjs
// Refined, authentic Anthropic editorial drawings for:
// 1. Komodo Dragon (anatomical reptilian gait, no ankle blobs, smooth caudal contour, sharp talons)
// 2. Caldera Tengger (integrated geological etching, 32-fluted Batok, active Bromo caldera, volumetric steam, Tengger horseman)
// 3. Raja Ampat & Phinisi (asymmetric mushroom karst with wave-cut notches, coral reef lagoon, 7-sail Phinisi with rigging)
// 4. Subak Terraces (archival framed amphitheater, reflective flooded paddies, bamboo aqueduct, Ulun Danu shrine, coconut palms)

import fs from 'fs';

const html = `<!doctype html>
<meta charset="utf-8">
<title>Anthropic Editorial Studies v4</title>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

// ============================================================
// 1. ANATOMICAL KOMODO MONITOR LIZARD (Varanus komodoensis)
// ============================================================
// Low sprawling predatory posture, muscular limbs tapering smoothly into 5 articulated clawed digits,
// natural scaly skin with osteoderm stipple, long sinuous tail with smooth caudal curve,
// heavy muscular neck with loose gular dewlap folds, watchful golden eye, forked sensory tongue.
function drawKomodoRefined(c, cx, cy, scale = 1.45, pose = {}, seed = 88) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);
  const walk = pose.walk || 0;
  const phF = Math.sin(walk * TAU) * 12;
  const phB = Math.sin(walk * TAU + Math.PI) * 12;

  // 1. Ground Shadow on warm sunlit gravel
  c.fillStyle = alpha('#1c1917', .14);
  c.beginPath();
  c.ellipse(10, 118, 360, 22, 0, 0, TAU);
  c.fill();

  // 2. Muscular Tail (Heavy at base, tapering smoothly in a sinuous S-curve)
  // Continuous smooth cubic beziers (no sudden kinks or tent spikes)
  const tail = new Path2D();
  tail.moveTo(-115, 24);
  tail.bezierCurveTo(-185, 26 + phF * 0.4, -260, 36 + phB * 0.6, -340, 52 + phF * 0.8);
  tail.bezierCurveTo(-400, 64 + phF, -460, 78 + phB, -510, 92 + phB);
  tail.bezierCurveTo(-455, 98 + phB, -390, 88 + phF, -330, 75 + phB);
  tail.bezierCurveTo(-250, 62, -180, 50, -115, 42);
  tail.closePath();

  c.fillStyle = '#3c4535'; c.fill(tail);
  surface(c, tail, [-510, 20, 400, 85], {
    finish: 'ink', seed: seed + 1, density: .38, color: '#232a20', gap: 6
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(tail);

  // Dorsal Caudal Ridge (smooth longitudinal crest of enlarged scales)
  c.strokeStyle = alpha('#1c1917', .65); c.lineWidth = 1.3;
  wob(c, [
    [-115, 26], [-185, 28 + phF * 0.4], [-260, 38 + phB * 0.6],
    [-340, 54 + phF * 0.8], [-420, 72 + phF], [-500, 90 + phB]
  ], 1.0, seed + 2);

  // 3. Sprawling Reptilian Limbs
  // Forelimb and hindlimb are thick and muscular, tapering into slender wrists/ankles,
  // then radiating into 5 distinct, cleanly separated clawed toes.
  function drawReptileLeg(hx, hy, kx, ky, wx, wy, dir, isForeground, sId) {
    // Muscular thigh/upper arm + shank/forearm contour
    const wThigh = isForeground ? 26 : 20;
    const wShank = isForeground ? 18 : 14;

    const legP = new Path2D();
    // Upper contour from hip/shoulder through elbow/knee to wrist
    legP.moveTo(hx - wThigh * 0.45, hy - 4);
    legP.quadraticCurveTo(kx - wThigh * 0.3, ky - 8, wx - wShank * 0.5, wy);
    // Lower contour from wrist back through joint to hip
    legP.lineTo(wx + wShank * 0.5, wy);
    legP.quadraticCurveTo(kx + wThigh * 0.4, ky + 6, hx + wThigh * 0.5, hy + 8);
    legP.closePath();

    c.fillStyle = isForeground ? '#353f2e' : '#273023';
    c.fill(legP);
    surface(c, legP, [Math.min(hx, kx, wx) - 20, Math.min(hy, ky, wy) - 10, 100, 120], {
      finish: 'ink', seed: sId + 1, density: isForeground ? .45 : .3, color: '#1a2217'
    });
    c.strokeStyle = '#1c1917'; c.lineWidth = isForeground ? 2.4 : 1.8;
    c.stroke(legP);

    // Muscular tendon creases at the elbow/knee
    c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.1;
    wob(c, [[kx - 6, ky - 2], [kx + 6, ky + 4]], 0.5, sId + 5);

    // Scaly carpus/tarsus (wrist/ankle) - clean transition into 5 radiating clawed digits
    const toeConfigs = [
      { len: 14, ang: -0.65 },
      { len: 20, ang: -0.32 },
      { len: 26, ang: 0.02 },  // longest middle toe
      { len: 22, ang: 0.35 },
      { len: 15, ang: 0.68 }
    ];

    toeConfigs.forEach((tc, tIdx) => {
      const scaleF = isForeground ? 1.0 : 0.78;
      const tLen = tc.len * scaleF;
      const angle = tc.ang + (dir > 0 ? 0.35 : -0.35);

      // Clean separation of toe origin along the wrist line
      const baseSpacing = (tIdx - 2) * (isForeground ? 3.5 : 2.6);
      const bx = wx + baseSpacing;
      const by = wy + 1;

      // Knuckle midpoint
      const mx = bx + Math.sin(angle) * tLen * 0.55 + dir * 4;
      const my = by + Math.cos(angle) * tLen * 0.45 + 3;

      // Toe tip (where claw emerges)
      const tx = mx + Math.sin(angle) * tLen * 0.45 + dir * 3;
      const ty = my + Math.cos(angle) * tLen * 0.55 + 3;

      // Scaly toe segment
      c.strokeStyle = isForeground ? '#242c20' : '#192015';
      c.lineWidth = isForeground ? 2.8 : 2.0;
      c.beginPath();
      c.moveTo(bx, by);
      c.lineTo(mx, my);
      c.lineTo(tx, ty);
      c.stroke();

      // Sharp ink accent along toe spine
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.3;
      wob(c, [[bx, by], [mx, my], [tx, ty]], 0.4, sId + 20 + tIdx);

      // Sharp curved claw at the tip only (curving downward into soil)
      const clawLen = 7.5 * scaleF;
      const clawTipX = tx + Math.sin(angle + (dir > 0 ? 0.4 : -0.4)) * clawLen;
      const clawTipY = ty + Math.cos(angle + 0.3) * clawLen * 0.9 + 2;

      const clawP = new Path2D();
      clawP.moveTo(tx - 1.2, ty);
      clawP.quadraticCurveTo(tx + dir * 2, ty + 2, clawTipX, clawTipY);
      clawP.quadraticCurveTo(tx, ty + 3, tx + 1.2, ty);
      clawP.closePath();

      c.fillStyle = '#0a0a0a';
      c.fill(clawP);
      c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
      c.stroke(clawP);
    });
  }

  // Background Limbs (shadowed, lower opacity)
  drawReptileLeg(-110, 30, -155, 60 + phF, -180, 106, -1, false, seed + 10);
  drawReptileLeg(75, 28, 48, 58 + phB, 32, 106, 1, false, seed + 20);

  // 4. Massive Torso & Low Predatory Carriage
  const torso = new Path2D();
  torso.moveTo(115, 12);
  torso.bezierCurveTo(70, -12, -20, -16, -95, 2);     // dorsal spine with muscular arch
  torso.bezierCurveTo(-140, 10, -155, 32, -145, 52); // pelvis flank
  torso.bezierCurveTo(-110, 70, -35, 76, 35, 66);    // heavy sagging belly
  torso.bezierCurveTo(85, 58, 125, 45, 135, 28);     // pectoral girdle
  torso.bezierCurveTo(135, 20, 128, 14, 115, 12);
  torso.closePath();

  c.fillStyle = '#3c4737'; c.fill(torso);
  surface(c, torso, [-155, -16, 290, 92], {
    finish: 'ink', seed: seed + 30, density: .55, color: '#1f261c', gap: 5.5
  });

  // Loose skin folds on the lateral flanks (draping organically as lizard walks)
  c.save();
  c.clip(torso);
  c.strokeStyle = alpha('#1c1917', .65); c.lineWidth = 1.3;
  for (let fx = -85; fx <= 75; fx += 20) {
    const sag = Math.sin((fx + 85) / 160 * Math.PI) * 14;
    wob(c, [[fx, 2], [fx + 7 + sag * 0.5, 36], [fx + sag, 68]], 1.0, seed + 40 + fx);
  }
  // Osteoderm rosettes stippling on the back
  c.fillStyle = alpha('#1c1917', .45);
  for (let ox = -120; ox <= 110; ox += 14) {
    for (let oy = 6; oy <= 55; oy += 12) {
      if (r() > 0.4) {
        c.beginPath();
        c.arc(ox + (r() - .5) * 8, oy + (r() - .5) * 6, 1.4 + r() * 1.0, 0, TAU);
        c.fill();
      }
    }
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(torso);

  // Foreground Limbs (Prominent muscular articulation)
  drawReptileLeg(-85, 38, -48, 66 + phB, -35, 112, 1, true, seed + 50);
  drawReptileLeg(115, 34, 168, 64 + phF, 196, 112, -1, true, seed + 60);

  // 5. Head & Muscular Neck (Continuous organic transition, no seam)
  const headP = new Path2D();
  headP.moveTo(115, 12);
  headP.bezierCurveTo(155, 0, 195, -8, 235, -4);       // strong dorsal neck arch
  headP.bezierCurveTo(265, -2, 288, 6, 310, 18);       // broad flattened snout tip
  headP.bezierCurveTo(312, 26, 302, 33, 285, 35);      // rounded anterior jaw
  headP.bezierCurveTo(242, 44, 190, 52, 142, 54);      // heavy gular throat pouch
  headP.bezierCurveTo(120, 56, 105, 46, 100, 36);
  headP.closePath();

  c.fillStyle = '#404c3c'; c.fill(headP);
  surface(c, headP, [100, -8, 215, 66], {
    finish: 'ink', seed: seed + 70, density: .46, color: '#20281e', gap: 5.5
  });

  // Hanging gular dewlap wrinkles under the throat
  c.strokeStyle = alpha('#1c1917', .7); c.lineWidth = 1.4;
  for (let gx = 135; gx < 235; gx += 16) {
    wob(c, [[gx, 18], [gx + 6, 50]], 0.8, seed + 75 + gx);
  }

  // Snout cleft, temporal muscle bulge, and jaw line
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, [[200, 2], [245, 4], [285, 18], [302, 24]], 0.8, seed + 80);
  wob(c, [[220, 26], [260, 28], [294, 30]], 0.8, seed + 81);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(headP);

  // Nostril pit on side of snout
  c.fillStyle = '#141712';
  c.beginPath(); c.ellipse(294, 15, 3.8, 2.2, -0.25, 0, TAU); c.fill();

  // Watchful reptilian eye with golden iris & slit pupil
  const eyeX = 244, eyeY = 6;
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(eyeX, eyeY, 6.5, 5.0, 0, 0, TAU); c.fill();
  c.fillStyle = '#dca032';
  c.beginPath(); c.arc(eyeX, eyeY, 4.4, 0, TAU); c.fill();
  c.fillStyle = '#0a0a0a';
  c.fillRect(eyeX - 1.0, eyeY - 4.2, 2.0, 8.4);
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(eyeX + 1.2, eyeY - 1.2, 0.9, 0, TAU); c.fill();
  // Heavy supraorbital brow ridge
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  wob(c, [[eyeX - 8, eyeY - 5], [eyeX, eyeY - 7], [eyeX + 8, eyeY - 4]], 0.5, seed + 85);

  // Long Forked Sensory Tongue (Deep yellow, undulating)
  if (pose.tongue !== false) {
    const tBaseX = 305, tBaseY = 25;
    const tMidX = 368, tMidY = 24 + Math.sin(walk * 16) * 5;
    c.strokeStyle = '#e29e36'; c.lineWidth = 3.2;
    wob(c, [[tBaseX, tBaseY], [tMidX, tMidY]], 0.6, seed + 90);
    c.lineWidth = 2.0;
    wob(c, [[tMidX, tMidY], [tMidX + 32, tMidY - 12], [tMidX + 48, tMidY - 8]], 0.6, seed + 91);
    wob(c, [[tMidX, tMidY], [tMidX + 32, tMidY + 12], [tMidX + 48, tMidY + 8]], 0.6, seed + 92);
  }

  // Botanical Field Annotation
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 5 — Varanus komodoensis (Adult male, Komodo Dragon)', 0, 162);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('NATURAL HISTORY EXPEDITION · LOH LIANG, KOMODO NATIONAL PARK', 0, 184);
  c.restore();

  c.restore();
}

// ============================================================
// 2. PANORAMIC GEOLOGICAL ETCHING: CALDERA TENGGER
// ============================================================
// Integrated geological landscape etching:
// - Outer caldera rim (Penanjakan) framing the massive amphitheater
// - Towering stratovolcano Semeru (Mahameru 3,676 m) with concave slopes & ash plume
// - Conical Mount Batok with 32 razor-sharp fluted vertical erosion gullies
// - Active Mount Bromo caldera with collapsed jagged rim and organic billowing steam clouds
// - Segara Wedi (Lautan Pasir) sand dunes with wind-rippled textures
// - Authentic Tengger horseman on a sturdy highland pony
function drawCalderaRefined(c, cx, cy, scale = 1.0, tau = 0, seed = 55) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Archival Field Plate Frame
  const fW = 860, fH = 460;
  c.strokeStyle = alpha('#1c1917', .3); c.lineWidth = 1.0;
  c.strokeRect(-fW, -fH + 120, fW * 2, fH * 2 - 60);
  c.strokeStyle = alpha('#1c1917', .8); c.lineWidth = 2.0;
  c.strokeRect(-fW + 6, -fH + 126, (fW - 6) * 2, (fH - 33) * 2);

  // Clip within plate boundary
  c.save();
  c.beginPath();
  c.rect(-fW + 7, -fH + 127, (fW - 7) * 2, (fH - 34) * 2);
  c.clip();

  // 1. Distant Ancient Caldera Wall (Tengger Rim / Penanjakan)
  const rimPts = [
    [-fW, -60], [-640, -110], [-420, -85], [-200, -130],
    [50, -100], [320, -140], [600, -95], [fW, -70],
    [fW, 180], [-fW, 180]
  ];
  const rimP = polyPath(rimPts);
  c.fillStyle = '#4a5b66'; c.fill(rimP);
  surface(c, rimP, [-fW, -140, fW * 2, 320], {
    finish: 'ink', seed: seed + 1, density: .24, angle: 0.1, color: '#334149'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
  wob(c, rimPts.slice(0, 8), 1.6, seed + 2);

  // 2. Mount Semeru (Mahameru - 3,676 m) — Majestic background stratovolcano
  const smX = 420, smBaseY = 160, smPeakY = -260, smHalfW = 290;
  const semeruP = new Path2D();
  semeruP.moveTo(smX - smHalfW, smBaseY);
  semeruP.bezierCurveTo(smX - smHalfW * .55, smBaseY - 140, smX - 85, smPeakY + 45, smX - 22, smPeakY);
  semeruP.lineTo(smX + 22, smPeakY);
  semeruP.bezierCurveTo(smX + 85, smPeakY + 45, smX + smHalfW * .55, smBaseY - 140, smX + smHalfW, smBaseY);
  semeruP.closePath();

  c.fillStyle = '#384855'; c.fill(semeruP);
  surface(c, semeruP, [smX - smHalfW, smPeakY, smHalfW * 2, smBaseY - smPeakY], {
    finish: 'ink', seed: seed + 3, density: .35, angle: .65, color: '#25323c'
  });

  // Scree gullies (Barrancos) cascading down Semeru flanks
  c.save(); c.clip(semeruP);
  c.strokeStyle = alpha('#1c1917', .6); c.lineWidth = 1.2;
  for (let gx = smX - smHalfW * .75; gx <= smX + smHalfW * .75; gx += 18) {
    const topX = smX + (gx - smX) * 0.10;
    wob(c, [[topX, smPeakY + 20], [(topX + gx) * 0.5, (smPeakY + smBaseY) * 0.5], [gx, smBaseY]], 1.4, seed + 5 + (gx | 0));
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.4; c.stroke(semeruP);

  // Semeru Periodic Ash Plume (Wedhus Gembel eruption puff)
  for (let k = 0; k < 4; k++) {
    const px = smX + 8 + k * 18, py = smPeakY - 24 - k * 20, pr = 16 + k * 9;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .9); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .82, 0, 16), 1.0, seed + 10 + k, true);
  }

  // 3. Mount Batok (Perfect cinder cone with 32 deeply fluted erosion ribs)
  const btX = -320, btBaseY = 190, btPeakY = -125, btHalfW = 275;
  const batokP = new Path2D();
  batokP.moveTo(btX - btHalfW, btBaseY);
  batokP.bezierCurveTo(btX - btHalfW * .65, btBaseY - 85, btX - 105, btPeakY + 28, btX - 60, btPeakY);
  batokP.quadraticCurveTo(btX, btPeakY - 10, btX + 60, btPeakY);
  batokP.bezierCurveTo(btX + 105, btPeakY + 28, btX + btHalfW * .65, btBaseY - 85, btX + btHalfW, btBaseY);
  batokP.closePath();

  c.fillStyle = '#3c5239'; c.fill(batokP);

  // 32 Distinct Vertical Flutes with light and shadow sides
  c.save(); c.clip(batokP);
  const nRibs = 32;
  for (let i = 0; i <= nRibs; i++) {
    const prog = i / nRibs;
    const baseX = btX - btHalfW + prog * (btHalfW * 2);
    const topX = btX - 55 + prog * 110;
    const midX = (topX + baseX) / 2 + (prog - 0.5) * 16;

    // Shadow rib
    c.strokeStyle = alpha('#1c1917', .8); c.lineWidth = 1.9;
    wob(c, [[topX, btPeakY], [midX, (btPeakY + btBaseY) * 0.52], [baseX, btBaseY]], 1.2, seed + 20 + i);

    // Highlight ridge
    c.strokeStyle = alpha('#a8cba4', .4); c.lineWidth = 1.2;
    wob(c, [[topX + 2.5, btPeakY], [midX + 2.5, (btPeakY + btBaseY) * 0.52], [baseX + 2.5, btBaseY]], 0.8, seed + 60 + i);
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6; c.stroke(batokP);

  // 4. Mount Bromo (Active caldera with collapsed crater rim & sulfur deposits)
  const brX = 65, brBaseY = 200;
  const bromoP = new Path2D();
  bromoP.moveTo(brX - 230, brBaseY);
  bromoP.bezierCurveTo(brX - 180, brBaseY - 65, brX - 120, brBaseY - 115, brX - 70, brBaseY - 126);
  bromoP.lineTo(brX + 175, brBaseY - 126);
  bromoP.bezierCurveTo(brX + 225, brBaseY - 115, brX + 285, brBaseY - 65, brX + 335, brBaseY);
  bromoP.closePath();

  c.fillStyle = '#65574a'; c.fill(bromoP);
  surface(c, bromoP, [brX - 230, brBaseY - 126, 565, 126], {
    finish: 'ink', seed: seed + 80, density: .44, angle: -.5, color: '#382f27'
  });
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.8; c.stroke(bromoP);

  // Crater Rim Lip with sulfur tint
  const craterRim = ellPath(brX + 52, brBaseY - 126, 118, 28);
  c.fillStyle = '#c6943f'; c.fill(craterRim);
  wob(c, ellPts(brX + 52, brBaseY - 126, 118, 28, 0, 32), 1.5, seed + 85, true);

  // Dark Vent Throat
  c.fillStyle = '#1c1917';
  c.beginPath(); c.ellipse(brX + 52, brBaseY - 124, 92, 19, 0, 0, TAU); c.fill();

  // 5. Volumetric Billowing Steam Plume
  // Organic, continuous cauliflower lobes drifting rightward across the sky
  for (let k = 0; k < 10; k++) {
    const py = brBaseY - 150 - k * 36 - (tau * 20) % 36;
    const px = brX + 55 + k * 38 + Math.sin(k * 1.1 + tau) * 18;
    const pr = 36 + k * 14;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha(PAL.paper, .93); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * .85, 0, 24), 1.6, seed + 90 + k, true);
    surface(c, puff, [px - pr, py - pr, pr * 2, pr * 2], {
      finish: 'ink', seed: seed + 110 + k, density: .16, color: alpha('#1c1917', .3)
    });
  }

  // 6. Lautan Pasir (Segara Wedi) — Volcanic sand sea dunes
  c.strokeStyle = alpha('#1c1917', .5); c.lineWidth = 1.4;
  for (let dy = brBaseY + 10; dy < fH + 100; dy += 34) {
    const dunePts = [
      [-fW, dy], [-480, dy + Math.sin(dy * .04) * 14],
      [20, dy - Math.cos(dy * .03) * 12], [540, dy + Math.sin(dy * .05) * 16], [fW, dy - 6]
    ];
    wob(c, dunePts, 1.8, seed + 130 + dy);
  }

  // 7. Authentic Tengger Horseman on Highland Pony
  const hx = -170, hy = brBaseY + 95;
  // Pony body contour
  const ponyP = new Path2D();
  ponyP.moveTo(hx - 36, hy - 14);
  ponyP.quadraticCurveTo(hx - 5, hy - 24, hx + 28, hy - 12); // sturdy back
  ponyP.quadraticCurveTo(hx + 40, hy - 36, hx + 50, hy - 50); // neck
  ponyP.lineTo(hx + 56, hy - 48);                             // head/ears
  ponyP.quadraticCurveTo(hx + 52, hy - 28, hx + 34, hy - 4);  // throat
  ponyP.quadraticCurveTo(hx + 28, hy + 12, hx - 32, hy + 12); // chest & belly
  ponyP.closePath();
  c.fillStyle = '#2c221a'; c.fill(ponyP);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2; c.stroke(ponyP);

  // 4 Articulated pony legs with hooves
  c.lineWidth = 2.6; c.strokeStyle = '#1c1917';
  wob(c, [[hx - 26, hy + 12], [hx - 28, hy + 44]], 0.8, seed + 150);
  wob(c, [[hx - 20, hy + 12], [hx - 18, hy + 44]], 0.8, seed + 151);
  wob(c, [[hx + 20, hy + 12], [hx + 18, hy + 44]], 0.8, seed + 152);
  wob(c, [[hx + 26, hy + 12], [hx + 28, hy + 44]], 0.8, seed + 153);
  // Swishing tail
  wob(c, [[hx - 36, hy - 8], [hx - 48, hy + 20]], 1.2, seed + 154);

  // Tengger rider in traditional sarong and headcloth (udeng)
  const riderP = new Path2D();
  riderP.moveTo(hx - 8, hy - 22);
  riderP.lineTo(hx + 16, hy - 22);
  riderP.lineTo(hx + 10, hy - 56);
  riderP.lineTo(hx - 4, hy - 56);
  riderP.closePath();
  c.fillStyle = '#1c1917'; c.fill(riderP);
  // Head with udeng crest
  c.beginPath(); c.arc(hx + 4, hy - 63, 8.5, 0, TAU); c.fill();
  c.fillRect(hx + 2, hy - 74, 5, 6); // knot

  // Reins & bridle
  c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 1.2;
  wob(c, [[hx + 54, hy - 46], [hx + 8, hy - 40]], 0.6, seed + 155);

  c.restore(); // end plate clipping

  // Plate Typography
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pl. II — Panoramic Survey of the Tengger Volcanic Complex, East Java', 0, fH - 18);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('FEATURING MT. BATOK (2,440 M), ACTIVE BROMO CRATER (2,329 M) & MAHAMERU (3,676 M)', 0, fH + 2);
  c.restore();

  c.restore();
}

// ============================================================
// 3. ASYMMETRICAL RAJA AMPAT KARST & 7-SAIL BUGIS PHINISI
// ============================================================
// Authentic naval draught & coral lagoon landscape:
// - Steep, asymmetrical limestone mushroom karst towers (Wayag / Piaynemo)
//   with genuine wave-cut undercut notches, solution fissures, and summit shrubbery
// - Multi-tonal coral reef drop-off lagoon (#2a8070 to deep indigo) with wave crests
// - Authentic Bugis Phinisi schooner (Palari / Lambo) with curved sheer line,
//   high duck stern (pantat bebek), bowsprit, and 7 wind-filled billowing sails
//   (2 mainsails, 2 topsails, 3 jibs) with visible canvas seams & rigging lines.
function drawPhinisiRefined(c, cx, cy, scale = 1.35, tau = 0, seed = 33) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // 1. Turquoise Coral Reef Lagoon Background & Drop-off Shelf
  const shelfP = new Path2D();
  shelfP.moveTo(-720, 20);
  shelfP.bezierCurveTo(-360, 15, 0, 25, 720, 20);
  shelfP.lineTo(720, 320);
  shelfP.lineTo(-720, 320);
  shelfP.closePath();
  c.fillStyle = '#26626e'; c.fill(shelfP);

  // Shallow turquoise coral fringe around islands
  c.fillStyle = alpha('#3d9694', .4);
  c.beginPath();
  c.ellipse(-480, 50, 180, 28, 0, 0, TAU);
  c.ellipse(-230, 48, 140, 24, 0, 0, TAU);
  c.ellipse(380, 52, 220, 32, 0, 0, TAU);
  c.ellipse(660, 55, 130, 22, 0, 0, TAU);
  c.fill();

  // 2. Asymmetrical Craggy Karst Sea Stacks with Deep Wave-cut Undercuts
  // Distinct natural contours for each karst island:
  const karstIsles = [
    // Island 1: Jagged crag with overhanging undercut on left
    {
      pts: [[-620, 38], [-600, 15], [-630, -70], [-610, -160], [-575, -185], [-545, -155], [-535, -75], [-560, 15], [-540, 38]],
      undercut: [-570, 22, 42, 12]
    },
    // Island 2: Iconic mushroom karst tower (narrow neck at waterline, wide crown)
    {
      pts: [[-310, 34], [-290, 8], [-330, -55], [-305, -145], [-250, -155], [-215, -115], [-235, -45], [-270, 8], [-245, 34]],
      undercut: [-268, 16, 36, 10]
    },
    // Island 3: Broad asymmetrical double-spired karst ridge on right
    {
      pts: [[280, 32], [305, 8], [270, -75], [315, -185], [355, -165], [395, -200], [445, -145], [425, -65], [465, 8], [435, 32]],
      undercut: [[340, 16, 48, 11], [405, 17, 44, 10]]
    },
    // Island 4: Solitary leaning spire on far right
    {
      pts: [[615, 45], [635, 18], [610, -55], [650, -155], [680, -135], [700, -55], [670, 18], [690, 45]],
      undercut: [-655, 24, 38, 10]
    }
  ];

  karstIsles.forEach((isl, k) => {
    const kp = polyPath(isl.pts);
    c.fillStyle = '#223c46'; c.fill(kp);
    dotScreen(c, kp, [isl.pts[0][0] - 100, -220, 220, 280], {
      cell: 6, color: '#112228', density: .58, seed: seed + k
    });

    // Lush summit vegetation (pitcher plants, Pandanus, stunted orchids)
    c.fillStyle = '#285e3a';
    for (let i = 2; i < isl.pts.length - 3; i++) {
      const [px, py] = isl.pts[i];
      c.beginPath(); c.arc(px, py - 5, 14, 0, TAU); c.fill();
    }

    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, isl.pts, 1.8, seed + 10 + k, true);

    // Deep horizontal wave-cut undercut notch (bioerosion shadow at sea level)
    c.fillStyle = '#0a1418';
    if (Array.isArray(isl.undercut[0])) {
      isl.undercut.forEach(([ux, uy, uw, uh]) => {
        c.beginPath(); c.ellipse(ux, uy, uw, uh, 0, 0, TAU); c.fill();
      });
    } else {
      const [ux, uy, uw, uh] = isl.undercut;
      c.beginPath(); c.ellipse(ux, uy, uw, uh, 0, 0, TAU); c.fill();
    }
  });

  // 3. Rolling Swell & Water Texture
  c.strokeStyle = alpha('#1c1917', .35); c.lineWidth = 1.3;
  for (let wy = 38; wy < 280; wy += 25) {
    const wavePts = [
      [-720, wy], [-360, wy + Math.sin(wy * .05 + tau) * 10],
      [40, wy - Math.cos(wy * .05 + tau) * 8], [420, wy + Math.sin(wy * .06 + tau) * 11], [720, wy]
    ];
    wob(c, wavePts, 1.4, seed + 50 + wy);
  }

  // 4. Bugis Phinisi Schooner Sailing Gracefully
  const boatX = lerp(-70, 70, sm(0, 5, tau % 5));
  const boatY = 92 + Math.sin(tau * 3) * 5;

  c.save();
  c.translate(boatX, boatY);
  c.rotate(Math.sin(tau * 3) * .032);

  // Hull (Curved sheer line, proud clipper bow, rounded duck stern / pantat bebek)
  const hullPts = [
    [-195, 18], [-175, 68], [-120, 78], [120, 78], [185, 46], [245, 2],
    [200, 2], [160, 22], [-130, 22], [-190, 16]
  ];
  const hp = polyPath(hullPts);
  c.fillStyle = '#5c331c'; c.fill(hp);

  // Teak wood planking lines
  c.save(); c.clip(hp);
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.3;
  for (let y = 10; y < 80; y += 8) {
    c.beginPath(); c.moveTo(-210, y); c.lineTo(260, y); c.stroke();
  }
  c.restore();
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.6;
  wob(c, hullPts, 1.4, seed + 100, true);

  // Bowsprit (Anjungan) projecting proud & forward
  wob(c, [[160, 22], [305, -28]], 1.4, seed + 101);
  wob(c, [[170, 28], [300, -26]], 1.2, seed + 102);

  // Deckhouse / Poop cabin (Amben)
  const cabin = [[-138, 22], [-138, -8], [-52, -8], [-52, 22]];
  c.fillStyle = '#7a4522'; c.fill(polyPath(cabin));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
  wob(c, cabin, 1.2, seed + 103);

  // Twin lateral steering rudders (Guling / Kemudi samping)
  wob(c, [[-168, 46], [-200, 105]], 1.8, seed + 104);
  wob(c, [[-152, 50], [-184, 108]], 1.8, seed + 105);

  // Two Main Masts (Mizzen & Main)
  wob(c, [[-30, 22], [-46, -198]], 1.8, seed + 106); // Mizzen
  wob(c, [[96, 22], [84, -182]], 1.8, seed + 107);   // Fore/Main

  // Booms and gaffs
  wob(c, [[-42, -92], [66, -76]], 1.2, seed + 108);
  wob(c, [[86, -82], [172, -68]], 1.2, seed + 109);

  // 7 Wind-Filled Billowing Sails (2 mainsails, 2 topsails, 3 jibs)
  // Each sail has an authentic curved belly and visible canvas seams
  const sails = [
    // 3 Headsails / Jibs (Cocor) from bowsprit to foremast
    { p0: [84, -158], p1: [152, 0],   p2: [84, 0],    belly: 16, sId: 1 },
    { p0: [84, -170], p1: [215, -10], p2: [138, -4],  belly: 22, sId: 2 },
    { p0: [84, -180], p1: [285, -22], p2: [200, -12], belly: 26, sId: 3 },
    // 2 Ketch Mainsails (Layar Sombal)
    { p0: [-42, -84],  p1: [62, -74],   p2: [-36, 8],   belly: 20, sId: 4 },
    { p0: [84, -78],   p1: [168, -66],  p2: [90, 10],   belly: 20, sId: 5 },
    // 2 Topsails (Layar Tampa)
    { p0: [-44, -194], p1: [58, -118],  p2: [-42, -94], belly: 16, sId: 6 },
    { p0: [84, -175],  p1: [158, -110], p2: [84, -92],  belly: 16, sId: 7 }
  ];

  sails.forEach(({ p0, p1, p2, belly, sId }, k) => {
    const sp = new Path2D();
    sp.moveTo(p0[0], p0[1]);
    sp.quadraticCurveTo((p0[0] + p1[0]) / 2 + belly * 0.45, (p0[1] + p1[1]) / 2 - belly * 0.2, p1[0], p1[1]);
    sp.quadraticCurveTo((p1[0] + p2[0]) / 2 + belly * 0.55, (p1[1] + p2[1]) / 2 + belly * 0.3, p2[0], p2[1]);
    sp.closePath();

    c.fillStyle = '#fbf7ee'; c.fill(sp);

    // Canvas texture and stitched seam lines
    c.save(); c.clip(sp);
    c.strokeStyle = alpha('#1c1917', .22); c.lineWidth = 1.0;
    const nSeams = 4;
    for (let s = 1; s <= nSeams; s++) {
      const spProg = s / (nSeams + 1);
      const sx0 = lerp(p0[0], p2[0], spProg);
      const sy0 = lerp(p0[1], p2[1], spProg);
      const sx1 = lerp(p1[0], p2[0], spProg);
      const sy1 = lerp(p1[1], p2[1], spProg);
      c.beginPath(); c.moveTo(sx0, sy0); c.lineTo(sx1, sy1); c.stroke();
    }
    surface(c, sp, [-45, -200, 340, 220], {
      finish: 'ink', seed: seed + 120 + k, density: .16, color: alpha('#1c1917', .25), gap: 7, len: 12
    });
    c.restore();

    c.strokeStyle = '#1c1917'; c.lineWidth = 1.8;
    c.stroke(sp);
  });

  // Standing and running rigging (Forestay, backstays, halyards)
  c.save();
  c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.0;
  wob(c, [[-46, -198], [-185, 22]], 0.8, seed + 140);
  wob(c, [[-46, -198], [84, -182]], 0.8, seed + 141);
  wob(c, [[84, -182], [300, -26]], 0.8, seed + 142);
  c.restore();

  // Sang Saka Merah Putih waving from the stern flagstaff
  const fWave = Math.sin(tau * 4) * 6;
  const flagRed = [[-190, 2], [-150, 6 + fWave], [-190, 14]];
  const flagWhite = [[-190, 14], [-150, 18 + fWave], [-190, 24]];
  c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
  c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
  wob(c, flagRed, 0.8, seed + 150, true);
  wob(c, flagWhite, 0.8, seed + 151, true);

  c.restore();

  // Peeling Frothy Bow Wave & Stern Wake
  c.strokeStyle = alpha('#ffffff', .88); c.lineWidth = 2.4;
  wob(c, [[boatX - 165, boatY + 62], [boatX - 310, boatY + 70]], 1.5, seed + 160);
  wob(c, [[boatX - 165, boatY + 66], [boatX - 275, boatY + 84]], 1.5, seed + 161);

  // Field Annotation
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Fig. 7 — Pinisi Nusantara in the Karst Archipelagos of Raja Ampat', 0, 260);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('BUGIS-MAKASSAR MARITIME HERITAGE · UNESCO INTANGIBLE CULTURAL HERITAGE', 0, 282);
  c.restore();

  c.restore();
}

// ============================================================
// 4. BALINESE SUBAK RICE TERRACE AMPHITHEATER (Archival Plate)
// ============================================================
// Clean archival landscape plate with generous breathing room:
// - Soft ivory sky with distant misty volcanic ridge (Mount Batukaru)
// - Cascading amphitheater of nested crescent terraces with reflective flooded paddies (sawah becek)
// - Muddy raised bunds (pematang) with neat grassy crests
// - Orderly emerald green rice seedling tufts (padi)
// - Leaning botanical coconut palms (Cocos nucifera) framing the scene
// - Traditional Balinese water temple shrine (Pelinggih Subak / Ulun Danu) with tiered meru roof
function drawSubakRefined(c, cx, cy, scale = 1.0, tau = 0, seed = 66) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  const r = rng(seed);

  // Archival Plate Border
  const pW = 850, pH = 450;
  c.strokeStyle = alpha('#1c1917', .28); c.lineWidth = 1.0;
  c.strokeRect(-pW, -pH + 110, pW * 2, pH * 2 - 50);
  c.strokeStyle = alpha('#1c1917', .75); c.lineWidth = 2.0;
  c.strokeRect(-pW + 6, -pH + 116, (pW - 6) * 2, (pH - 28) * 2);

  c.save();
  c.beginPath();
  c.rect(-pW + 7, -pH + 117, (pW - 7) * 2, (pH - 29) * 2);
  c.clip();

  // 1. Distant Misty Volcanic Ridge (Mount Batukaru silhouette)
  const mtRidge = [
    [-pW, -140], [-520, -210], [-260, -180], [0, -240], [280, -195], [560, -225], [pW, -150]
  ];
  c.strokeStyle = alpha('#1c1917', .3); c.lineWidth = 1.6;
  wob(c, mtRidge, 2.0, seed + 1);

  // Soft atmospheric haze wash on mountains
  const mtP = polyPath([...mtRidge, [pW, -50], [-pW, -50]]);
  c.fillStyle = alpha('#526558', .22); c.fill(mtP);

  // 2. Cascading Stepped Amphitheater of Terraces
  // Nested crescent curves with reflective flooded paddies and rich earthen bunds
  const terraces = [
    { y: -65,  colRefl: '#b4c9be', colPaddy: '#41593e', depth: 40 },
    { y: 5,    colRefl: '#c3d6cb', colPaddy: '#4d694a', depth: 48 },
    { y: 80,   colRefl: '#b9cfc3', colPaddy: '#435e40', depth: 55 },
    { y: 160,  colRefl: '#c8dbcf', colPaddy: '#52724e', depth: 64 },
    { y: 245,  colRefl: '#bdd2c6', colPaddy: '#486445', depth: 72 },
    { y: 335,  colRefl: '#cde0d5', colPaddy: '#597b54', depth: 80 }
  ];

  terraces.forEach((tc, tIdx) => {
    const y0 = tc.y;
    const bundPts = [];
    // Elegant amphitheater curve dipping in center valley
    for (let x = -pW; x <= pW; x += 55) {
      const normX = x / pW;
      const valleyDip = Math.cos(normX * Math.PI) * tc.depth;
      const naturalWiggle = Math.sin(normX * 6 + tIdx) * 12;
      bundPts.push([x, y0 + valleyDip + naturalWiggle]);
    }

    // Terrace floor polygon (flooded mirror reflecting sky)
    const bandPts = [...bundPts, [pW, pH + 100], [-pW, pH + 100]];
    const bp = polyPath(bandPts);

    // Base rice-green tone
    c.fillStyle = tc.colPaddy; c.fill(bp);

    // Flooded water reflection band (sky glint on sawah becek)
    c.save(); c.clip(bp);
    c.fillStyle = alpha(tc.colRefl, .55);
    for (let x = -pW + 20; x < pW; x += 110) {
      const idx = Math.min(Math.floor((x + pW) / 55), bundPts.length - 1);
      const [bx, by] = bundPts[idx];
      c.beginPath();
      c.ellipse(x, by + 16, 42, 7, 0, 0, TAU);
      c.fill();
    }
    // Fine hatching texture
    surface(c, bp, [-pW, y0, pW * 2, 120], {
      finish: 'ink', seed: seed + tIdx * 10, color: '#273b25',
      density: .28, angle: .15 + tIdx * .08, gap: 8
    });
    c.restore();

    // Raised muddy earthen bund (pematang sawah)
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.4;
    wob(c, bundPts, 1.4, seed + 100 + tIdx);

    // Orderly emerald green rice seedling tufts (padi) along the terrace
    c.strokeStyle = alpha('#b2d4a6', .85); c.lineWidth = 1.3;
    for (let i = 2; i < bundPts.length - 2; i += 2) {
      const [rx, ry] = bundPts[i];
      // Quincunx seedling tufts
      wob(c, [[rx, ry + 2], [rx + 2, ry + 12]], 0.6, seed + 200 + tIdx * 30 + i);
      wob(c, [[rx + 5, ry + 4], [rx + 8, ry + 14]], 0.6, seed + 201 + tIdx * 30 + i);
    }
  });

  // 3. Botanical Coconut Palms (Cocos nucifera) leaning gracefully
  function drawArtisanalPalm(px, py, h, sId) {
    // Curved trunk with ringed bark scars
    c.strokeStyle = '#443122'; c.lineWidth = 12;
    const trunk = [[px, py], [px + 40, py - h * .52], [px + 26, py - h]];
    wob(c, trunk, 1.8, sId);

    c.strokeStyle = alpha('#1c1917', .55); c.lineWidth = 1.3;
    for (let l = 0.12; l < 0.95; l += 0.06) {
      const rx = lerp(px, px + 26, l), ry = lerp(py, py - h, l);
      wob(c, [[rx - 6, ry - 2], [rx + 6, ry + 2]], 0.8, sId + 10 + (l * 100 | 0));
    }

    // Cluster of green/brown coconuts at crown
    c.fillStyle = '#5c4827';
    for (let cn = 0; cn < 7; cn++) {
      const ca = cn * 0.95;
      c.beginPath(); c.arc(px + 26 + Math.cos(ca) * 10, py - h + Math.sin(ca) * 8 + 4, 6.0, 0, TAU); c.fill();
    }

    // 12 Radiating Feathery Palm Fronds
    for (let f = 0; f < 12; f++) {
      const a = (f / 12) * TAU;
      const frondLen = 125 + Math.sin(f * 2) * 20;
      const tipX = px + 26 + Math.cos(a) * frondLen;
      const tipY = py - h + Math.sin(a) * 72 + 38;
      const midX = px + 26 + Math.cos(a) * frondLen * .6;
      const midY = py - h + Math.sin(a) * 44 - 14;

      c.strokeStyle = '#1e4422'; c.lineWidth = 2.4;
      wob(c, [[px + 26, py - h], [midX, midY], [tipX, tipY]], 1.4, sId + 30 + f);

      // Delicate individual pinnules (leaflets)
      c.strokeStyle = '#2d6232'; c.lineWidth = 1.0;
      for (let l = 0.2; l < 0.96; l += 0.08) {
        const lx = lerp(px + 26, tipX, l);
        const ly = lerp(py - h, tipY, l);
        wob(c, [[lx, ly], [lx + Math.cos(a + 1.2) * 18, ly + 16]], 0.8, sId + 50 + f * 10 + (l * 10 | 0));
      }
    }
  }

  drawArtisanalPalm(-540, 80, 310, seed + 300);
  drawArtisanalPalm(420, 15, 330, seed + 350);
  drawArtisanalPalm(690, 120, 270, seed + 400);

  // 4. Balinese Water Temple Shrine (Pelinggih Subak / Ulun Danu)
  const sx = -160, sy = 135;
  // Stone plinth with carved relief
  c.fillStyle = '#383c40';
  c.fillRect(sx - 26, sy - 22, 52, 38);
  c.strokeStyle = '#1c1917'; c.lineWidth = 2.2;
  c.strokeRect(sx - 26, sy - 22, 52, 38);

  // Golden sacrificial sash cloth (Kain Poleng / Kuning)
  c.fillStyle = '#d9aa52';
  c.fillRect(sx - 26, sy - 10, 52, 14);

  // 3-Tiered Black Sugar-Palm Fiber Meru Roofs (Ijuk)
  for (let rT = 0; rT < 3; rT++) {
    const rw = 64 - rT * 14, rh = 30;
    const ry = sy - 22 - rT * 28;
    const roof = [[sx - rw / 2, ry], [sx, ry - rh], [sx + rw / 2, ry]];
    c.fillStyle = '#1c1917';
    c.fill(polyPath(roof));
    c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
    wob(c, roof, 1.2, seed + 500 + rT, true);
  }
  // Finial spire
  wob(c, [[sx, sy - 106], [sx, sy - 130]], 1.4, seed + 510);

  // Bamboo Irrigation Sluice (Subak Temuku) trickling water into terrace
  wob(c, [[sx + 35, sy + 10], [sx + 65, sy + 25]], 1.6, seed + 520);
  c.strokeStyle = alpha('#ffffff', .75); c.lineWidth = 1.4;
  wob(c, [[sx + 65, sy + 25], [sx + 67, sy + 45]], 0.8, seed + 521);

  c.restore(); // end plate clip

  // Plate Typography
  c.save();
  c.fillStyle = PAL.ink;
  c.font = 'italic 18px "Georgia", Baskerville, serif';
  c.textAlign = 'center';
  c.fillText('Pl. III — The Subak Agrarian Ecosystem & Terraced Hydraulics of Bali', 0, pH - 18);
  c.font = '12px ui-monospace, monospace';
  c.fillStyle = alpha(PAL.ink, .65);
  c.fillText('TRI HITA KARANA PHILOSOPHY · UNESCO WORLD HERITAGE CULTURAL LANDSCAPE', 0, pH + 2);
  c.restore();

  c.restore();
}

// ============================================================
// TIMELINE
// ============================================================
const TIMELINE = [
  { name: 'tKomodo',    dur: 1.0, fn: (c) => { paper(c); drawKomodoRefined(c, CX, CY, 1.45, { walk: 0.4, tongue: true }, 88); } },
  { name: 'tCaldera',   dur: 1.0, fn: (c) => { paper(c); drawCalderaRefined(c, CX, CY, 1.0, 0, 55); } },
  { name: 'tPhinisi',   dur: 1.0, fn: (c) => { paper(c); drawPhinisiRefined(c, CX, CY, 1.35, 0, 33); } },
  { name: 'tSubak',     dur: 1.0, fn: (c) => { paper(c); drawSubakRefined(c, CX, CY, 1.0, 0, 66); } }
];

defineFilm({
  palette: 'paperInk',
  timeline: TIMELINE,
  format: { ar: '16:9', width: 1920 }
});
</script>
`;

fs.writeFileSync('test_masterpiece_v4.html', html);
console.log('Successfully written test_masterpiece_v4.html');

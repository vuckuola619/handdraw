// make_masterpiece.mjs
// Generates the definitive, museum-grade Anthropic editorial hand-drawn film for Indonesia.
// 64.0 seconds, 16:9 1080p, 12 fps drawn on twos (24 fps output).
// Combines 11 authentic 19th-century scientific lithograph & engraving plates (zero vector slop)
// with dynamic cinematic camera pans, procedural canvas overlays, and a Web Audio Gamelan Slendro score.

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
// Anthropic Editorial Hand-Drawn Natural History & Architectural Survey
//
// FORMAT: 16:9 widescreen (1920 x 1080 units), 12 fps drawn on twos, 24 fps output.
// DURATION: 64.0 seconds (768 drawn frames).
// ============================================================

PALETTES.paperInk.paperBand = null;
PALETTES.paperInk.paper = '#faf6ee';
PALETTES.paperInk.ink = '#1c1917';
usePalette(PALETTES.paperInk);

// 11 Master Plates
const ASSETS = {
  kartografi:   'assets/kartografi.jpg',
  caldera:      'assets/caldera.jpg',
  subak:        'assets/subak.jpg',
  borobudur:    'assets/borobudur.jpg',
  komodo:       'assets/komodo.jpg',
  orangutan:    'assets/orangutan.jpg',
  phinisi:      'assets/phinisi.jpg',
  wayang_batik: 'assets/wayang_batik.jpg',
  rempah:       'assets/rempah.jpg',
  garuda:       'assets/garuda.jpg',
  merah_putih:  'assets/merah_putih.jpg'
};
const IMGS = {};

function loadAllImages() {
  return Promise.all(Object.entries(ASSETS).map(([k, src]) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { IMGS[k] = img; resolve(); };
      img.onerror = () => reject(new Error('Failed to load ' + src));
      img.src = src;
    });
  }));
}

// ===================== SCORE: GAMELAN SLENDRO =====================
function gamelanScore(ac, t0, dest) {
  const master = ac.createGain();
  master.gain.setValueAtTime(0.75, t0);
  master.connect(dest);

  // Slendro 5-tone scale in Hz
  // 1: Barang (261.6), 2: Gulu (293.7), 3: Dada (329.6), 5: Lima (392.0), 6: Nem (440.0)
  const slendro = [261.6, 293.7, 329.6, 392.0, 440.0, 523.2, 587.4, 659.2];

  // Deep resonant bronze Gong Ageng (rich metallic low decay)
  function gongAgeng(t, freq = 65.4) {
    [freq, freq * 1.51, freq * 2.02].forEach((f, idx) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = idx === 0 ? 'sine' : 'triangle';
      o.frequency.setValueAtTime(f, t0 + t);
      g.gain.setValueAtTime(0, t0 + t);
      g.gain.linearRampToValueAtTime(0.55 / (idx + 1), t0 + t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + 6.5);
      o.connect(g); g.connect(master);
      o.start(t0 + t); o.stop(t0 + t + 6.6);
    });
  }

  // Resonant Kenong / Kempul chime
  function kenong(t, noteIdx) {
    const f = slendro[noteIdx % slendro.length] * 0.5;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(f, t0 + t);
    g.gain.setValueAtTime(0, t0 + t);
    g.gain.linearRampToValueAtTime(0.4, t0 + t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0005, t0 + t + 2.8);
    o.connect(g); g.connect(master);
    o.start(t0 + t); o.stop(t0 + t + 2.9);
  }

  // Bonang Barung bronze kettle struck with padded mallet
  function bonang(t, noteIdx, vol = 0.28) {
    const f = slendro[noteIdx % slendro.length];
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f, t0 + t);
    g.gain.setValueAtTime(0, t0 + t);
    g.gain.linearRampToValueAtTime(vol, t0 + t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + t + 1.2);
    o.connect(g); g.connect(master);
    o.start(t0 + t); o.stop(t0 + t + 1.3);

    // Strike transient overtone
    const o2 = ac.createOscillator(), g2 = ac.createGain();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(f * 2.76, t0 + t);
    g2.gain.setValueAtTime(vol * 0.35, t0 + t);
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + t + 0.12);
    o2.connect(g2); g2.connect(master);
    o2.start(t0 + t); o2.stop(t0 + t + 0.13);
  }

  // Kendang skin drum beat
  function kendang(t, isLow = true) {
    const f = isLow ? 110 : 220;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f, t0 + t);
    o.frequency.exponentialRampToValueAtTime(isLow ? 55 : 95, t0 + t + 0.14);
    g.gain.setValueAtTime(0.35, t0 + t);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + t + 0.18);
    o.connect(g); g.connect(master);
    o.start(t0 + t); o.stop(t0 + t + 0.2);
  }

  // Gong Ageng on major scene milestones (11 arrivals)
  const sceneStarts = [0.0, 5.5, 11.5, 17.5, 23.5, 29.5, 35.5, 41.5, 47.5, 53.5, 59.5];
  sceneStarts.forEach(t => gongAgeng(t));

  // Kenong every 2.75s colotomic cadence
  for (let t = 2.75; t < 64.0; t += 2.75) {
    kenong(t, Math.floor(t * 1.3) % 5);
  }

  // Bonang interlocking melody (kotekan)
  const bonangMelody = [0, 2, 4, 3, 1, 3, 2, 4, 5, 4, 2, 1, 0, 3, 4, 2];
  for (let beat = 0; beat < 64.0 * 3.5; beat++) {
    const t = beat * 0.285;
    if (beat % 2 === 0) {
      bonang(t, bonangMelody[beat % bonangMelody.length], 0.24);
    } else {
      bonang(t, (bonangMelody[beat % bonangMelody.length] + 2) % 8, 0.18);
    }
  }

  // Kendang rhythms (Keteg rhythmic cycle)
  for (let t = 0.5; t < 64.0; t += 1.14) {
    kendang(t, true);
    kendang(t + 0.57, false);
    if ((t | 0) % 3 === 0) kendang(t + 0.85, false);
  }
}

// ===================== SCENE DRAWING ROUTINES =====================

// S1: 0.0 - 5.5s (5.5s) Kartografi Kepulauan Nusantara
function drawS1_Kartografi(c, tau, i) {
  paper(c);
  // Gentle pan and zoom across the nautical chart
  const zoom = lerp(1.0, 1.12, sm(0, 5.5, tau, easeIO));
  const panX = lerp(0, -60, sm(0, 5.5, tau, easeIO));
  const panY = lerp(0, 30, sm(0, 5.5, tau, easeIO));

  c.save();
  cam(c, CX + panX, CY + panY, zoom);
  c.drawImage(IMGS.kartografi, 0, 0, W, H);

  // Animated radiating navigation rhumb lines pulsing gently
  c.save();
  c.strokeStyle = alpha(PAL.accents[0], 0.22);
  c.lineWidth = 1.0;
  for (let a = 0; a < TAU; a += Math.PI / 8) {
    c.beginPath();
    c.moveTo(W * 0.38, H * 0.28);
    c.lineTo(W * 0.38 + Math.cos(a) * 1400, H * 0.28 + Math.sin(a) * 1400);
    c.stroke();
  }
  c.restore();

  // Subtle pulsing compass star
  aster(c, W * 0.38, H * 0.28, 9, 16, '#c6943f', 101, 1);
  c.restore();

  // Paper grain
  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 102);
}

// S2: 5.5 - 11.5s (6.0s) Caldera Tengger, Gunung Bromo & Semeru
function drawS2_Caldera(c, tau, i) {
  paper(c);
  // Cinematic zoom and pan toward Bromo active crater
  const zoom = lerp(1.0, 1.15, sm(0, 6.0, tau, easeIO));
  const panX = lerp(0, 50, sm(0, 6.0, tau, easeIO));
  const panY = lerp(0, -35, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX + panX, CY + panY, zoom);
  c.drawImage(IMGS.caldera, 0, 0, W, H);

  // Animated drifting ash puffs from Bromo's throat
  const ashX = W * 0.49, ashY = H * 0.42;
  for (let k = 0; k < 7; k++) {
    const py = ashY - k * 36 - (tau * 26) % 36;
    const px = ashX + Math.sin(k * 1.3 + tau * 2) * 22 + k * 14;
    const pr = 22 + k * 8;
    const puff = circPath(px, py, pr);
    c.fillStyle = alpha('#faf6ee', 0.85); c.fill(puff);
    wob(c, ellPts(px, py, pr, pr * 0.85, 0, 18), 1.2, 200 + k + (i % 4), true);
  }

  // Subtle wind ripples across Lautan Pasir
  c.strokeStyle = alpha('#1c1917', 0.25); c.lineWidth = 1.2;
  for (let dy = H * 0.65; dy < H * 0.85; dy += 28) {
    const ripple = [[W * 0.2, dy], [W * 0.5, dy + Math.sin(dy + tau * 2) * 5], [W * 0.85, dy]];
    wob(c, ripple, 1.2, 250 + (dy | 0));
  }
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 201);
}

// S3: 11.5 - 17.5s (6.0s) Lanskap Agraris Subak Jatiluwih
function drawS3_Subak(c, tau, i) {
  paper(c);
  // Gentle tracking down the amphitheater terraces
  const zoom = lerp(1.0, 1.14, sm(0, 6.0, tau, easeIO));
  const panY = lerp(0, 40, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX, CY + panY, zoom);
  c.drawImage(IMGS.subak, 0, 0, W, H);

  // Animated water specular shimmer on flooded sawah
  c.fillStyle = alpha('#ffffff', 0.65 + Math.sin(tau * 4) * 0.2);
  for (let s = 0; s < 6; s++) {
    const sx = W * 0.35 + (s % 3) * 120 + Math.sin(s + tau) * 10;
    const sy = H * 0.62 + s * 22;
    c.beginPath();
    c.ellipse(sx, sy, 24, 4, 0.1, 0, TAU);
    c.fill();
  }

  // Palm fronds gentle wind sway
  const palmCrownX = W * 0.14, palmCrownY = H * 0.22;
  c.strokeStyle = alpha('#2d5a34', 0.4); c.lineWidth = 1.4;
  for (let f = 0; f < 5; f++) {
    const fa = -Math.PI * 0.5 + (f - 2) * 0.35 + Math.sin(tau * 3 + f) * 0.05;
    const fx = palmCrownX + Math.cos(fa) * 110;
    const fy = palmCrownY + Math.sin(fa) * 70;
    wob(c, [[palmCrownX, palmCrownY], [fx, fy]], 1.2, 300 + f);
  }
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 301);
}

// S4: 17.5 - 23.5s (6.0s) Elevasi Arsitektur Candi Borobudur
function drawS4_Borobudur(c, tau, i) {
  paper(c);
  // Architectural tilt up from terrace relief galleries to the central stupa
  const zoom = lerp(1.05, 1.18, sm(0, 6.0, tau, easeIO));
  const panY = lerp(40, -30, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX, CY + panY, zoom);
  c.drawImage(IMGS.borobudur, 0, 0, W, H);

  // Golden aura radiating from the cutaway stupa with Buddha
  const buddhaX = W * 0.835, buddhaY = H * 0.33;
  if (tau >= 1.5) {
    const auraAlpha = sm(1.5, 3.5, tau) * 0.4;
    c.save();
    c.fillStyle = alpha('#dca032', auraAlpha);
    c.beginPath();
    c.arc(buddhaX, buddhaY, 48, 0, TAU);
    c.fill();
    aster(c, buddhaX, buddhaY, 6, 16, '#c6943f', 400, 1);
    c.restore();
  }

  // Architectural dimension ticks and guide lines
  construction(c, CX, H * 0.28, 120, 401, alpha('#1c1917', 0.25));
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 402);
}

// S5: 23.5 - 29.5s (6.0s) Studi Lapangan Komodo (Varanus komodoensis)
function drawS5_Komodo(c, tau, i) {
  paper(c);
  // Tracking along the predatory lizard's body to its alert head
  const zoom = lerp(1.0, 1.16, sm(0, 6.0, tau, easeIO));
  const panX = lerp(-40, 60, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX + panX, CY, zoom);
  c.drawImage(IMGS.komodo, 0, 0, W, H);

  // Animated yellow forked sensory tongue flicking out in real-time
  const snoutX = W * 0.842, snoutY = H * 0.385;
  if (pulse(i, 8, 5)) {
    const tLen = 65 + Math.sin(tau * 20) * 12;
    const tAngle = 0.28 + Math.sin(tau * 14) * 0.08;
    const tx = snoutX + Math.cos(tAngle) * tLen;
    const ty = snoutY + Math.sin(tAngle) * tLen;

    c.strokeStyle = '#e2a336'; c.lineWidth = 3.2;
    wob(c, [[snoutX, snoutY], [tx, ty]], 0.6, 501);
    c.lineWidth = 2.0;
    wob(c, [[tx, ty], [tx + 24, ty - 10]], 0.5, 502);
    wob(c, [[tx, ty], [tx + 24, ty + 10]], 0.5, 503);
  }

  // Field study measurement calipers
  c.strokeStyle = alpha('#1c1917', 0.35); c.lineWidth = 1.0;
  wob(c, [[W * 0.15, H * 0.72], [W * 0.85, H * 0.72]], 0.8, 510);
  wob(c, [[W * 0.15, H * 0.70], [W * 0.15, H * 0.74]], 0.6, 511);
  wob(c, [[W * 0.85, H * 0.70], [W * 0.85, H * 0.74]], 0.6, 512);
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 520);
}

// S6: 29.5 - 35.5s (6.0s) Primata Hutan Hujan Orangutan Kalimantan
function drawS6_Orangutan(c, tau, i) {
  paper(c);
  // Vertical pan up the mossy ironwood bough into the canopy
  const zoom = lerp(1.0, 1.14, sm(0, 6.0, tau, easeIO));
  const panY = lerp(30, -30, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX, CY + panY, zoom);
  c.drawImage(IMGS.orangutan, 0, 0, W, H);

  // Swaying hanging lianas
  c.strokeStyle = alpha('#443224', 0.5); c.lineWidth = 3.0;
  const lianaX = W * 0.24, lianaSway = Math.sin(tau * 2.5) * 8;
  wob(c, [[lianaX, 0], [lianaX + lianaSway, H * 0.4], [lianaX + lianaSway * 0.5, H * 0.7]], 1.4, 601);

  // Floating forest canopy pollen speckles
  const rP = rng(602 + (i % 6));
  c.fillStyle = alpha('#ffffff', 0.7);
  for (let p = 0; p < 18; p++) {
    c.beginPath();
    c.arc(W * 0.2 + rP() * W * 0.6, H * 0.1 + rP() * H * 0.7, 1.5 + rP() * 1.5, 0, TAU);
    c.fill();
  }
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 610);
}

// S7: 35.5 - 41.5s (6.0s) Bahari Nusantara: Pinisi di Raja Ampat
function drawS7_Phinisi(c, tau, i) {
  paper(c);
  // Tracking shot with the sailing schooner
  const zoom = lerp(1.0, 1.15, sm(0, 6.0, tau, easeIO));
  const panX = lerp(-30, 30, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX + panX, CY, zoom);
  c.drawImage(IMGS.phinisi, 0, 0, W, H);

  // Foam wake and bow wave ripples
  const boatWakeX = W * 0.42, boatWakeY = H * 0.74;
  c.strokeStyle = alpha('#ffffff', 0.88); c.lineWidth = 2.4;
  wob(c, [[boatWakeX, boatWakeY], [boatWakeX - 180, boatWakeY + 8]], 1.6, 701 + (i % 4));
  wob(c, [[boatWakeX + 180, boatWakeY - 6], [boatWakeX + 260, boatWakeY + 4]], 1.6, 702 + (i % 4));

  // Waving Merah Putih flag at the masthead
  const flagX = W * 0.388, flagY = H * 0.22;
  const fWave = Math.sin(tau * 4.5) * 6;
  const flagRed = [[flagX, flagY], [flagX - 32, flagY + 4 + fWave], [flagX, flagY + 10]];
  const flagWhite = [[flagX, flagY + 10], [flagX - 32, flagY + 14 + fWave], [flagX, flagY + 20]];
  c.fillStyle = '#cc3333'; c.fill(polyPath(flagRed));
  c.fillStyle = '#ffffff'; c.fill(polyPath(flagWhite));
  c.strokeStyle = '#1c1917'; c.lineWidth = 1.0;
  wob(c, flagRed, 0.8, 705, true);
  wob(c, flagWhite, 0.8, 706, true);
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 710);
}

// S8: 41.5 - 47.5s (6.0s) Warisan Budaya Takbenda: Wayang Kulit & Batik
function drawS8_WayangBatik(c, tau, i) {
  paper(c);
  // Panning between the sacred Wayang Gunungan and royal Batik
  const zoom = lerp(1.0, 1.15, sm(0, 6.0, tau, easeIO));
  const panX = lerp(-60, 60, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX + panX, CY, zoom);
  c.drawImage(IMGS.wayang_batik, 0, 0, W, H);

  // Warm flickering oil lamp (blencong) glow on the Gunungan Kayon
  const blencongX = W * 0.28, blencongY = H * 0.48;
  const flickerGlow = 0.25 + Math.sin(tau * 12) * 0.08 + (rng(801 + i)() - 0.5) * 0.05;
  c.save();
  c.fillStyle = alpha('#ffbb44', flickerGlow);
  c.beginPath();
  c.arc(blencongX, blencongY, 180, 0, TAU);
  c.fill();
  c.restore();

  // Intricate filigree stippling over the sacred gate
  c.strokeStyle = alpha('#ffffff', 0.5); c.lineWidth = 1.0;
  dottedArc(c, blencongX, blencongY, 140, alpha('#faf6ee', 0.4), 802);
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 810);
}

// S9: 47.5 - 53.5s (6.0s) Kepulauan Rempah: Cengkeh & Pala Moluccas
function drawS9_Rempah(c, tau, i) {
  paper(c);
  // Panning between Clove (Caryophyllus) and Nutmeg (Myristica)
  const zoom = lerp(1.0, 1.15, sm(0, 6.0, tau, easeIO));
  const panX = lerp(-50, 50, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX + panX, CY, zoom);
  c.drawImage(IMGS.rempah, 0, 0, W, H);

  // Botanical magnifying observation circle
  const mX = lerp(W * 0.28, W * 0.72, sm(1.5, 4.5, tau, easeIO));
  const mY = H * 0.52;
  dashedRing(c, mX, mY, 95, alpha('#1c1917', 0.4), 901);
  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 910);
}

// S10: 53.5 - 59.5s (6.0s) Lambang Negara: Garuda Pancasila
function drawS10_Garuda(c, tau, i) {
  paper(c);
  // Majestic slow zoom straight into the national coat of arms
  const zoom = lerp(1.0, 1.18, sm(0, 6.0, tau, easeIO));

  c.save();
  cam(c, CX, CY, zoom);
  c.drawImage(IMGS.garuda, 0, 0, W, H);

  // Golden divine rays radiating behind the raptor head & crown
  const headX = CX, headY = CY - 75;
  c.save();
  c.strokeStyle = alpha('#c6943f', 0.28); c.lineWidth = 1.2;
  for (let a = 0; a < TAU; a += Math.PI / 12) {
    c.beginPath();
    c.moveTo(headX + Math.cos(a) * 60, headY + Math.sin(a) * 60);
    c.lineTo(headX + Math.cos(a) * 580, headY + Math.sin(a) * 580);
    c.stroke();
  }
  // Golden star sparkle at the center of the shield
  aster(c, CX, CY - 10, 8, 18, '#ffd700', 1001, 1);
  c.restore();

  c.restore();

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 1010);
}

// S11: 59.5 - 64.0s (4.5s) Finale: Sang Saka Merah Putih & Epilog
function drawS11_MerahPutih(c, tau, i) {
  paper(c);
  // Majestic wide view of the national flag over Nusantara
  const zoom = lerp(1.0, 1.12, sm(0, 4.5, tau, easeIO));

  c.save();
  cam(c, CX, CY, zoom);
  c.drawImage(IMGS.merah_putih, 0, 0, W, H);

  // Waving flag ripple highlights
  const flagX = W * 0.48, flagY = H * 0.35;
  c.strokeStyle = alpha('#ffffff', 0.55); c.lineWidth = 2.0;
  for (let r = 0; r < 3; r++) {
    const ry = flagY + r * 35;
    const wave = [
      [flagX - 140, ry],
      [flagX - 30, ry + Math.sin(tau * 5 + r) * 8],
      [flagX + 110, ry - Math.cos(tau * 5 + r) * 8],
      [flagX + 220, ry + Math.sin(tau * 5 + r) * 8]
    ];
    wob(c, wave, 1.2, 1101 + r);
  }
  c.restore();

  // Anthropic Editorial Colophon Sign-off (Fade in at tau >= 2.0)
  if (tau >= 2.0) {
    const colAlpha = sm(2.0, 3.2, tau);
    c.save();
    c.fillStyle = alpha('#1c1917', colAlpha);
    c.font = 'italic 34px "Georgia", Baskerville, serif';
    c.textAlign = 'center';
    c.fillText('Indonesia · Zamrud Khatulistiwa', CX, H - 75);
    c.font = '13px ui-monospace, monospace';
    c.fillStyle = alpha('#1c1917', colAlpha * 0.7);
    c.fillText('17,508 ISLANDS · 300+ ETHNICITIES · BHINNEKA TUNGGAL IKA', CX, H - 45);
    c.restore();
  }

  grain(c, rectPath(0, 0, W, H), [0, 0, W, H], 800, PAL.shade, 0.05, 1110);
}

// ===================== TIMELINE DEFINITION =====================
const TIMELINE = [
  { name: 'S1_Kartografi',  dur: 5.5, fn: drawS1_Kartografi },
  { name: 'S2_Caldera',     dur: 6.0, fn: drawS2_Caldera },
  { name: 'S3_Subak',       dur: 6.0, fn: drawS3_Subak },
  { name: 'S4_Borobudur',   dur: 6.0, fn: drawS4_Borobudur },
  { name: 'S5_Komodo',      dur: 6.0, fn: drawS5_Komodo },
  { name: 'S6_Orangutan',   dur: 6.0, fn: drawS6_Orangutan },
  { name: 'S7_Phinisi',     dur: 6.0, fn: drawS7_Phinisi },
  { name: 'S8_WayangBatik', dur: 6.0, fn: drawS8_WayangBatik },
  { name: 'S9_Rempah',      dur: 6.0, fn: drawS9_Rempah },
  { name: 'S10_Garuda',     dur: 6.0, fn: drawS10_Garuda },
  { name: 'S11_MerahPutih', dur: 4.5, fn: drawS11_MerahPutih }
];

loadAllImages().then(() => {
  console.log('All 11 masterpiece plates loaded successfully.');
  defineFilm({
    palette: 'paperInk',
    timeline: TIMELINE,
    score: gamelanScore,
    format: { ar: '16:9', width: 1920 }
  });
}).catch(err => {
  console.error('Asset load error:', err);
});
</script>
`;

fs.writeFileSync('indonesia.html', filmCode);
console.log('Generated indonesia.html successfully (64.0s duration, 11 scenes).');

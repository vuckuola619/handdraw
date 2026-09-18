// build_anthropic_official_film.mjs
// Generates indonesia_anthropic.html: A 100% pure procedural film built strictly in
// the official Anthropic Brand Art System (HalfAI1102/anthropic-art & Zeyan Liu).
// Three visual layers:
// 1. Full-frame opaque accent field (verified Anthropic palette: cactus, heather, oat, clay, sky, fig, olive, coral).
// 2. Large organic ivory carrier shape (#FAF9F5, ~55-80% of canvas).
// 3. Bold, gestural near-black linework (#141413, rounded caps) with solid feature dots and minimal spot color.

import fs from 'fs';

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>Indonesia: Pusaka Nusantara — Anthropic Brand Art Edition</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #0e0e0d;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      overflow: hidden;
    }
    #stage {
      position: relative;
      width: 450px;
      height: 800px;
      max-height: 96vh;
      max-width: 54vh;
      aspect-ratio: 9 / 16;
      box-shadow: 0 30px 90px rgba(0,0,0,0.9);
      border-radius: 18px;
      overflow: hidden;
      background: #FAF9F5;
    }
    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    #playOverlay {
      position: absolute;
      inset: 0;
      background: rgba(20, 20, 19, 0.82);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: #FAF9F5;
      cursor: pointer;
      z-index: 100;
      text-align: center;
      padding: 30px;
      transition: opacity 0.3s;
    }
    #playOverlay .pill {
      font-size: 11px;
      letter-spacing: 3px;
      text-transform: uppercase;
      background: #D97757;
      color: #FAF9F5;
      padding: 6px 18px;
      border-radius: 20px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    #playOverlay h1 {
      font-family: "Times New Roman", Georgia, serif;
      font-size: 28px;
      font-weight: 400;
      letter-spacing: 2px;
      line-height: 1.3;
      margin-bottom: 8px;
      color: #FAF9F5;
    }
    #playOverlay p {
      font-size: 13px;
      color: #BCD1CA;
      margin-bottom: 28px;
      line-height: 1.5;
    }
    #playBtn {
      padding: 14px 40px;
      border: none;
      background: #FAF9F5;
      color: #141413;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      border-radius: 30px;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      transition: transform 0.2s, background 0.2s;
    }
    #playBtn:hover {
      transform: scale(1.05);
      background: #FFFFFF;
    }
  </style>
</head>
<body>
  <div id="stage">
    <canvas id="c" width="1080" height="1920"></canvas>
    <div id="playOverlay">
      <div class="pill">Anthropic Art System</div>
      <h1>Indonesia : Pusaka Nusantara</h1>
      <p>100% Procedural Canvas 2D & Web Audio Gamelan<br>Official 3-Layer Editorial Aesthetic</p>
      <button id="playBtn">Putar Film (9:16)</button>
    </div>
  </div>

  <script>
  (function () {
    'use strict';

    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1920;
    const TOTAL_DURATION = 62.0; // 62 seconds
    const FPS = 12; // on twos
    const TOTAL_FRAMES = Math.round(TOTAL_DURATION * FPS); // 744 frames

    // Official Anthropic Brand Palette Tokens
    const ANTHROPIC = {
      line: '#141413',       // Dominant near-black gestural linework
      ivory: '#FAF9F5',      // Internal organic carrier shape
      cactus: '#BCD1CA',     // Sage / thoughtful green
      heather: '#CBCADB',    // Lavender / reflective research
      oat: '#E3DACC',        // Warm oat / calm partnership
      clay: '#D97757',       // Terracotta / editorial energy
      olive: '#788C5D',      // Forest / natural resilience
      sky: '#6A9BCC',        // Sky blue / open infrastructure
      fig: '#C46686',        // Fig magenta / culture & identity
      coral: '#EBCECE',      // Blush / community & warmth
      white: '#FFFFFF'
    };

    // Smooth spline interpolation for organic shapes
    function smoothPoints(pts) {
      if (pts.length < 3) return pts;
      let res = [pts[0]];
      for (let i = 0; i < pts.length; i++) {
        let p0 = pts[(i - 1 + pts.length) % pts.length];
        let p1 = pts[i];
        let p2 = pts[(i + 1) % pts.length];
        let p3 = pts[(i + 2) % pts.length];
        for (let t = 0.2; t <= 1; t += 0.2) {
          let t2 = t * t, t3 = t2 * t;
          let x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
          let y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
          res.push([x, y]);
        }
      }
      return res;
    }

    // Layer 2: Organic Ivory Carrier Shape Generator (~65% of canvas)
    function drawOrganicCarrier(c, cx, cy, rx, ry, seed = 1, morph = 0) {
      c.save();
      c.fillStyle = ANTHROPIC.ivory;
      c.beginPath();
      let N = 24;
      let pts = [];
      for (let i = 0; i < N; i++) {
        let a = (i * Math.PI * 2) / N;
        let wobble = Math.sin(a * 3 + seed + morph) * 28 + Math.cos(a * 4 + seed * 1.5) * 16;
        pts.push([cx + Math.cos(a) * (rx + wobble), cy + Math.sin(a) * (ry + wobble * 1.08)]);
      }
      let sm = smoothPoints(pts);
      c.moveTo(sm[0][0], sm[0][1]);
      for (let p of sm) c.lineTo(p[0], p[1]);
      c.closePath();
      c.fill();
      c.restore();
    }

    // Layer 3: Bold Gestural Linework Helpers
    function drawWobblyStroke(c, pts, closed = false, width = 7, color = ANTHROPIC.line) {
      if (pts.length < 2) return;
      c.save();
      c.strokeStyle = color;
      c.lineWidth = width;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        c.lineTo(pts[i][0], pts[i][1]);
      }
      if (closed) c.closePath();
      c.stroke();
      c.restore();
    }

    function drawDot(c, x, y, r = 7, color = ANTHROPIC.line) {
      c.save();
      c.fillStyle = color;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // Editorial Framing & Typography
    function drawEditorialHeaderAndFooter(c, title, subtitle, bgToken) {
      let cx = W / 2;
      c.save();
      c.fillStyle = ANTHROPIC.line;

      // Top Category Pill
      c.font = '600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      c.textAlign = 'center';
      c.letterSpacing = '3px';
      c.fillText('PUSAKA NUSANTARA  ·  ANTHROPIC ART', cx, 130);

      // Bottom Title (Anthropic Serif Style)
      c.font = '500 34px "Times New Roman", Georgia, serif';
      c.letterSpacing = '2px';
      c.fillText(title.toUpperCase(), cx, H - 230);

      // Subtitle
      c.font = 'italic 19px "Times New Roman", Georgia, serif';
      c.fillStyle = ANTHROPIC.line;
      c.fillText(subtitle, cx, H - 190);

      // Subtle Palette Dot Indicator at Bottom
      let colors = [ANTHROPIC.cactus, ANTHROPIC.heather, ANTHROPIC.clay, ANTHROPIC.sky, ANTHROPIC.fig, ANTHROPIC.coral];
      for (let i = 0; i < colors.length; i++) {
        drawDot(c, cx - 60 + i * 24, H - 135, 4, colors[i]);
      }

      c.restore();
    }

    // =========================================================================
    // 11 MASTER SCENES IN OFFICIAL ANTHROPIC ART SYSTEM
    // =========================================================================
    const SCENES = [
      // -----------------------------------------------------------------------
      // 1. NUSANTARA ARCHIPELAGO & PLAYFUL DOLPHIN (Sky Blue)
      // -----------------------------------------------------------------------
      {
        title: 'Zamrud Khatulistiwa',
        subtitle: '17.508 Pulau Menari di Lautan Samudra',
        bg: ANTHROPIC.sky,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 1.2, Math.sin(tau * 1.5) * 6);

          c.save();
          c.translate(cx, cy);

          // Gestural Island Silhouettes (Sumatra, Java, Kalimantan, Sulawesi, Papua)
          function drawIslandBlob(pts, fillDots = []) {
            let sm = smoothPoints(pts);
            drawWobblyStroke(c, sm, true, 6.5);
            for (let d of fillDots) drawDot(c, d[0], d[1], 5);
          }

          // Sumatra
          drawIslandBlob([[-260, -120], [-200, -60], [-150, 0], [-120, 60], [-150, 80], [-190, 20], [-240, -50], [-280, -100]], [[-200, -20], [-160, 40]]);
          // Java
          drawIslandBlob([[-130, 90], [-60, 95], [20, 100], [90, 95], [60, 115], [-20, 120], [-90, 115]], [[-30, 105], [40, 105]]);
          // Kalimantan
          drawIslandBlob([[-80, -90], [-10, -110], [40, -80], [60, -20], [30, 20], [-30, 25], [-80, -20]], [[-10, -50], [15, -10]]);
          // Sulawesi
          drawIslandBlob([[70, -80], [110, -85], [120, -40], [90, -20], [130, 15], [105, 45], [80, -5], [60, 30]], [[95, -50], [100, 10]]);
          // Papua
          drawIslandBlob([[160, -70], [230, -50], [270, -20], [260, 30], [210, 40], [180, 10], [150, -30]], [[205, -20], [235, 10]]);

          // CUTE ANTHROPIC LEAPING DOLPHIN
          let dt = (tau * 1.8) % 3.0;
          let dx = -140 + dt * 110;
          let dy = -210 - Math.sin(dt / 3.0 * Math.PI) * 90;
          let drot = Math.cos(dt / 3.0 * Math.PI) * -0.5;

          c.save();
          c.translate(dx, dy);
          c.rotate(drot);
          // Curved dolphin body
          c.beginPath();
          c.moveTo(-35, 0);
          c.bezierCurveTo(-15, -28, 25, -24, 40, 0);
          c.bezierCurveTo(25, 18, 0, 16, -35, 0);
          drawWobblyStroke(c, [[-35, 0], [0, -24], [40, 0], [15, 16], [-35, 0]], true, 6);
          // Beak & eye
          drawDot(c, 28, -6, 3.5);
          drawDot(c, 38, 2, 2.5);
          // Tail flukes
          drawWobblyStroke(c, [[-35, 0], [-50, -12], [-42, 0], [-52, 12]], false, 5);
          c.restore();

          // Water ripple arcs
          c.lineWidth = 4;
          c.strokeStyle = ANTHROPIC.line;
          c.beginPath(); c.arc(dx, -200, 16, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
          c.beginPath(); c.arc(dx, -190, 26, Math.PI * 0.1, Math.PI * 0.9); c.stroke();

          // Anthropic Radiating Compass Sun at Top
          c.save();
          c.translate(180, -260);
          drawDot(c, 0, 0, 9);
          for (let i = 0; i < 8; i++) {
            let sa = (i * Math.PI) / 4;
            drawDot(c, Math.cos(sa) * 26, Math.sin(sa) * 26, 3.5);
          }
          c.restore();

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 2. GUNUNG BROMO & SMILING PUFFY RINGS (Clay / Terracotta)
      // -----------------------------------------------------------------------
      {
        title: 'Kaldera Bromo & Batok',
        subtitle: 'Kepulan Awan Bahagia di Lautan Pasir',
        bg: ANTHROPIC.clay,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 2.0, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Batok Cone with Iconic Ribs
          let batokPts = [[40, 140], [140, -40], [240, 140]];
          drawWobblyStroke(c, batokPts, false, 7);
          for (let r = 0; r < 7; r++) {
            let rx = 70 + r * 20;
            drawWobblyStroke(c, [[140, -40], [rx, 140]], false, 4);
          }

          // Bromo Crater Bowl
          let bromoPts = [[-240, 140], [-160, 20], [-40, 30], [50, 140]];
          drawWobblyStroke(c, bromoPts, false, 7);
          // Crater rim ellipse
          c.beginPath();
          c.ellipse(-100, 25, 60, 18, 0, 0, Math.PI * 2);
          c.strokeStyle = ANTHROPIC.line;
          c.lineWidth = 6;
          c.stroke();

          // CUTE ANTHROPIC PUFFY STEAM RINGS RISING
          for (let k = 0; k < 3; k++) {
            let age = (tau * 0.8 + k * 0.9) % 2.7;
            let sy = 0 - age * 110;
            let sx = -100 + Math.sin(age * 2.5) * 18;
            let r = 20 + age * 16;
            c.save();
            c.translate(sx, sy);
            // Puffy circle
            c.beginPath();
            c.arc(0, 0, r, 0, Math.PI * 2);
            c.strokeStyle = ANTHROPIC.line;
            c.lineWidth = 5;
            c.stroke();
            // Two cute dot eyes + smile
            drawDot(c, -r * 0.35, -r * 0.15, 3);
            drawDot(c, r * 0.35, -r * 0.15, 3);
            c.beginPath();
            c.arc(0, r * 0.15, r * 0.35, 0.2, Math.PI - 0.2);
            c.lineWidth = 3.5;
            c.stroke();
            c.restore();
          }

          // Cute Mountain Pony Trotting on Sand
          let ponyT = (tau * 1.3) % 3.0;
          let px = -160 + ponyT * 100;
          let py = 190 + Math.sin(ponyT * 8) * 3;
          c.save();
          c.translate(px, py);
          // Body oval & head
          c.beginPath(); c.ellipse(0, 0, 26, 16, 0, 0, Math.PI * 2); c.stroke();
          c.beginPath(); c.ellipse(22, -12, 12, 9, -0.3, 0, Math.PI * 2); c.stroke();
          // Ears
          drawWobblyStroke(c, [[24, -20], [28, -28], [32, -18]], false, 4);
          // 4 Legs
          let legPhase = Math.sin(ponyT * 16);
          drawWobblyStroke(c, [[-12, 12], [-18 + legPhase * 6, 32]], false, 4.5);
          drawWobblyStroke(c, [[-4, 12], [-8 - legPhase * 6, 32]], false, 4.5);
          drawWobblyStroke(c, [[10, 12], [14 - legPhase * 6, 32]], false, 4.5);
          drawWobblyStroke(c, [[18, 10], [22 + legPhase * 6, 32]], false, 4.5);
          // Tail
          drawWobblyStroke(c, [[-26, -4], [-38, 10]], false, 4);
          c.restore();

          // Crescent Moon & Twinkling Star (Anthropic signature)
          c.save();
          c.translate(-180, -250);
          c.beginPath();
          c.arc(0, 0, 24, 0.5, Math.PI * 1.5);
          c.arc(-8, 2, 20, Math.PI * 1.5, 0.5, true);
          c.strokeStyle = ANTHROPIC.line;
          c.lineWidth = 5;
          c.stroke();
          drawDot(c, 40, -10, 5);
          c.restore();

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 3. SUBAK JATILUWIH & DUCKLINGS (Cactus Sage Green)
      // -----------------------------------------------------------------------
      {
        title: 'Subak Jatiluwih Bali',
        subtitle: 'Harmoni Air & Pawai Bebek Sawah',
        bg: ANTHROPIC.cactus,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 3.1, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Flowing stepped terrace arcs
          for (let k = 0; k < 5; k++) {
            let ty = -140 + k * 65;
            let pts = [];
            for (let x = -280; x <= 280; x += 70) {
              pts.push([x, ty + Math.sin((x + k * 90) * 0.015) * 20]);
            }
            drawWobblyStroke(c, smoothPoints(pts), false, 6);
            // Little rice sprout tufts
            for (let rx = -200; rx <= 200; rx += 80) {
              let ry = ty + 18 + Math.sin(rx * 0.02) * 8;
              drawWobblyStroke(c, [[rx, ry], [rx - 6, ry - 14]], false, 3.5);
              drawWobblyStroke(c, [[rx, ry], [rx + 6, ry - 14]], false, 3.5);
            }
          }

          // Coconut Palm
          let px = 180, py = -160;
          drawWobblyStroke(c, [[px, 140], [px - 15, -40], [px - 10, py]], false, 7);
          // 5 Fronds
          for (let f = -2; f <= 2; f++) {
            let fa = f * 0.35;
            let fx = px - 10 + Math.cos(fa - Math.PI * 0.5) * 75;
            let fy = py + Math.sin(fa - Math.PI * 0.5) * 45;
            drawWobblyStroke(c, [[px - 10, py], [fx, fy]], false, 5);
          }

          // CUTE MOTHER DUCK & 4 TINY DUCKLINGS MARCHING
          let duckT = (tau * 1.1) % 3.6;
          let dx = -180 + duckT * 110;
          let dy = 160;

          // Mother Duck
          c.save();
          c.translate(dx, dy);
          let waddle = Math.sin(tau * 14) * 0.12;
          c.rotate(waddle);
          c.beginPath(); c.ellipse(0, 0, 24, 16, 0, 0, Math.PI * 2); c.lineWidth = 6; c.stroke();
          c.beginPath(); c.arc(18, -12, 10, 0, Math.PI * 2); c.stroke();
          // Beak
          drawWobblyStroke(c, [[26, -12], [36, -10], [26, -7]], false, 4.5);
          drawDot(c, 21, -14, 2.5);
          c.restore();

          // 4 Baby Ducklings in a row
          for (let b = 1; b <= 4; b++) {
            let bx = dx - b * 42;
            let bw = Math.sin(tau * 16 + b) * 0.18;
            c.save();
            c.translate(bx, dy + 2);
            c.rotate(bw);
            c.beginPath(); c.ellipse(0, 0, 12, 9, 0, 0, Math.PI * 2); c.lineWidth = 4.5; c.stroke();
            c.beginPath(); c.arc(9, -7, 6, 0, Math.PI * 2); c.stroke();
            drawWobblyStroke(c, [[14, -7], [20, -6]], false, 3.5);
            drawDot(c, 11, -8, 2);
            c.restore();
          }

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 4. TARSIUS SPECTRUM (Heather Lavender Gray)
      // -----------------------------------------------------------------------
      {
        title: 'Tarsius Spectrum',
        subtitle: 'Si Mungil Pemilik Mata Terbesar di Dunia',
        bg: ANTHROPIC.heather,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 4.2, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Vertical Bamboo Stalk
          drawWobblyStroke(c, [[-40, -320], [-40, 320]], false, 9);
          drawWobblyStroke(c, [[0, -320], [0, 320]], false, 9);
          for (let by = -240; by <= 240; by += 120) {
            drawWobblyStroke(c, [[-48, by], [8, by]], false, 11);
          }

          // Tarsius Clinging to Bamboo
          let blink = (Math.sin(tau * 3.5) > 0.9) ? 0.15 : 1.0;
          let tilt = Math.sin(tau * 2.2) * 0.12;

          c.save();
          c.translate(40, 20);

          // Long curled tail
          c.beginPath();
          c.moveTo(-30, 80);
          c.bezierCurveTo(-80, 150, -40, 220, -70, 280);
          c.lineWidth = 6; c.strokeStyle = ANTHROPIC.line; c.stroke();
          drawDot(c, -72, 285, 8);

          // Body oval
          c.beginPath(); c.ellipse(0, 40, 55, 75, 0, 0, Math.PI * 2); c.lineWidth = 6.5; c.stroke();

          // Padded finger clamps on bamboo
          for (let f = -1; f <= 1; f++) {
            drawWobblyStroke(c, [[-30, 20 + f * 18], [-55, 20 + f * 18]], false, 5);
            drawDot(c, -58, 20 + f * 18, 5);
          }

          // Head with tilt
          c.save();
          c.translate(0, -40);
          c.rotate(tilt);

          // Large Bat-like Ears
          drawWobblyStroke(c, [[-45, -20], [-80, -45], [-55, -70], [-25, -45]], true, 5);
          drawWobblyStroke(c, [[45, -20], [80, -45], [55, -70], [25, -45]], true, 5);

          // Head Round Contour
          c.beginPath(); c.ellipse(0, -10, 68, 60, 0, 0, Math.PI * 2); c.lineWidth = 6.5; c.stroke();

          // CUTE ANTHROPIC SIGNATURE: GIGANTIC ROUND AMBER GLASS EYES
          function drawBigEye(ex, ey) {
            c.save();
            c.translate(ex, ey);
            c.scale(1, blink);
            // Outer eye circle
            c.beginPath(); c.arc(0, 0, 28, 0, Math.PI * 2); c.lineWidth = 6; c.stroke();
            // Solid dark pupil
            drawDot(c, 0, 0, 16);
            // Shiny highlight
            drawDot(c, -7, -7, 6, ANTHROPIC.ivory);
            c.restore();
          }
          drawBigEye(-30, -14);
          drawBigEye(30, -14);

          // Tiny cute button nose & smile
          drawDot(c, 0, 18, 4);
          c.beginPath();
          c.arc(-8, 28, 8, 0.2, Math.PI * 0.7);
          c.arc(8, 28, 8, Math.PI * 0.3, Math.PI * 0.8);
          c.lineWidth = 4; c.stroke();

          c.restore(); // end head
          c.restore(); // end tarsius

          // Glowing Firefly (Kunang-Kunang)
          let fx = -160 + Math.sin(tau * 3) * 30;
          let fy = -80 + Math.cos(tau * 2.5) * 40;
          drawDot(c, fx, fy, 8, ANTHROPIC.clay);
          drawDot(c, fx, fy, 4, ANTHROPIC.ivory);
          c.beginPath(); c.arc(fx, fy, 20, 0, Math.PI * 2); c.lineWidth = 2.5; c.setLineDash([4, 4]); c.stroke(); c.setLineDash([]);

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 5. ORANGUTAN & BAYI (Oat Sand Warmth)
      // -----------------------------------------------------------------------
      {
        title: 'Pongo Pygmaeus',
        subtitle: 'Pelukan Hangat Mama & Bayi di Rimba Hujan',
        bg: ANTHROPIC.oat,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 5.3, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Ancient Canopy Branch
          drawWobblyStroke(c, [[-260, 140], [0, 160], [260, 120]], false, 9);

          // MAMA ORANGUTAN
          let breath = Math.sin(tau * 2.5) * 4;
          c.save();
          c.translate(0, breath);

          // Heavy Fur Contour
          c.beginPath(); c.ellipse(0, 30, 140, 120, 0, 0, Math.PI * 2); c.lineWidth = 7; c.stroke();

          // Mama Head with Cheek Flanges
          c.beginPath(); c.arc(0, -90, 75, 0, Math.PI * 2); c.stroke();
          // Flanges
          drawWobblyStroke(c, [[-65, -120], [-88, -90], [-65, -60]], false, 6);
          drawWobblyStroke(c, [[65, -120], [88, -90], [65, -60]], false, 6);

          // Gentle Muzzle & Kind Eyes
          c.beginPath(); c.ellipse(0, -75, 40, 32, 0, 0, Math.PI * 2); c.lineWidth = 5; c.stroke();
          drawDot(c, -18, -95, 5);
          drawDot(c, 18, -95, 5);
          drawDot(c, -6, -78, 3.5);
          drawDot(c, 6, -78, 3.5);
          c.beginPath(); c.arc(0, -65, 14, 0.2, Math.PI - 0.2); c.lineWidth = 4; c.stroke();

          // Mama Arm Hugging Baby
          c.beginPath();
          c.moveTo(-110, -20);
          c.bezierCurveTo(-140, 60, -80, 100, 0, 100);
          c.bezierCurveTo(60, 100, 80, 60, 40, 20);
          c.lineWidth = 7; c.stroke();

          // CUTE BABY ORANGUTAN CLINGING TO CHEST
          c.save();
          c.translate(15, 25);
          // Baby body & head
          c.beginPath(); c.arc(0, 0, 38, 0, Math.PI * 2); c.lineWidth = 5.5; c.stroke();
          c.beginPath(); c.arc(0, -42, 30, 0, Math.PI * 2); c.stroke();

          // Spiky hair tuft on baby head!
          drawWobblyStroke(c, [[-10, -72], [-14, -86]], false, 4);
          drawWobblyStroke(c, [[0, -72], [0, -90]], false, 4);
          drawWobblyStroke(c, [[10, -72], [14, -86]], false, 4);

          // Baby Big Curious Eyes
          drawDot(c, -10, -42, 6);
          drawDot(c, 10, -42, 6);
          drawDot(c, -8, -44, 2, ANTHROPIC.ivory);
          drawDot(c, 12, -44, 2, ANTHROPIC.ivory);

          // Baby reaching out arm holding wild fruit (Anthropic spot color)
          let reach = Math.sin(tau * 3) * 10;
          drawWobblyStroke(c, [[20, -10], [50 + reach, -20]], false, 5);
          drawDot(c, 58 + reach, -22, 10, ANTHROPIC.clay);
          c.restore();

          c.restore(); // end mama

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 6. VARANUS KOMODOENSIS (Coral Blush)
      // -----------------------------------------------------------------------
      {
        title: 'Varanus Komodoensis',
        subtitle: 'Kadal Purba yang Hobi Berjemur di Pasir Merah Muda',
        bg: ANTHROPIC.coral,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 6.4, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          let tailWiggle = Math.sin(tau * 2.5) * 22;
          let breath = Math.sin(tau * 3) * 5;

          // Swishing Tail
          c.beginPath();
          c.moveTo(-110, 120);
          c.bezierCurveTo(-200, 160, -260, 240 + tailWiggle, -310, 320 + tailWiggle);
          c.strokeStyle = ANTHROPIC.line; c.lineWidth = 12; c.stroke();

          // Body Outline
          let bodyPts = [
            [-130, 110], [-170, 10], [-120, -80], [-10, -110],
            [110, -70], [170, 10], [150, 100], [30, 140 + breath], [-130, 110]
          ];
          drawWobblyStroke(c, smoothPoints(bodyPts), true, 7);

          // Claws / Paws
          drawWobblyStroke(c, [[-120, 80], [-140, 130]], false, 6);
          drawDot(c, -150, 134, 4); drawDot(c, -140, 138, 4); drawDot(c, -130, 134, 4);

          drawWobblyStroke(c, [[100, 70], [120, 120]], false, 6);
          drawDot(c, 110, 124, 4); drawDot(c, 120, 128, 4); drawDot(c, 130, 124, 4);

          // Head & Snout
          let headPts = [[90, -60], [150, -90], [240, -60], [270, -20], [240, 20], [170, 20], [90, -10]];
          drawWobblyStroke(c, smoothPoints(headPts), false, 7);

          // Sleepy Smiling Eyes
          c.beginPath(); c.arc(200, -50, 12, 0.2, Math.PI - 0.2); c.lineWidth = 5; c.stroke();
          drawDot(c, 200, -42, 4);
          drawDot(c, 255, -35, 5);

          // Playful Forked Tongue Flicking Out
          let tongueOut = Math.max(0, Math.sin(tau * 5));
          if (tongueOut > 0.1) {
            c.save();
            c.strokeStyle = ANTHROPIC.clay; c.lineWidth = 6; c.lineCap = 'round';
            c.beginPath();
            c.moveTo(265, -10);
            c.lineTo(305 + tongueOut * 30, -10);
            c.lineTo(325 + tongueOut * 30, -24);
            c.moveTo(305 + tongueOut * 30, -10);
            c.lineTo(325 + tongueOut * 30, 4);
            c.stroke();
            c.restore();
          }

          // Scattered Anthropic Feature Dots
          drawDot(c, -50, -20, 7); drawDot(c, 10, 10, 8); drawDot(c, 60, -10, 6); drawDot(c, -80, 40, 7);

          // Cute Butterfly perched on tail
          c.save();
          c.translate(-250, 210 + tailWiggle * 0.7);
          c.fillStyle = ANTHROPIC.clay;
          c.beginPath(); c.ellipse(-10, -10, 9, 15, -0.4, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.ellipse(10, -10, 9, 15, 0.4, 0, Math.PI * 2); c.fill();
          drawDot(c, 0, 0, 5);
          c.restore();

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 7. RAFFLESIA & SANG KANCIL (Fig Magenta)
      // -----------------------------------------------------------------------
      {
        title: 'Rafflesia & Sang Kancil',
        subtitle: 'Si Bunga Raksasa & Cerdik Pemalu di Balik Kelopak',
        bg: ANTHROPIC.fig,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 7.1, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // CUTE SANG KANCIL (MOUSE DEER) PEEKING OUT BEHIND FLOWER
          let peek = Math.sin(tau * 2) * 16;
          c.save();
          c.translate(0, -110 + peek);

          // Alert Ears
          drawWobblyStroke(c, [[-30, -30], [-45, -75], [-20, -50]], true, 5);
          drawWobblyStroke(c, [[30, -30], [45, -75], [20, -50]], true, 5);

          // Slender Head & Big Doe Eyes
          c.beginPath(); c.ellipse(0, 0, 42, 48, 0, 0, Math.PI * 2); c.lineWidth = 6; c.stroke();
          drawDot(c, -20, -6, 11);
          drawDot(c, 20, -6, 11);
          drawDot(c, -17, -9, 4, ANTHROPIC.ivory);
          drawDot(c, 23, -9, 4, ANTHROPIC.ivory);
          // Nose
          drawDot(c, 0, 22, 5);
          c.restore();

          // GIANT 5-PETAL RAFFLESIA ARNOLDII
          c.save();
          c.translate(0, 40);

          for (let p = 0; p < 5; p++) {
            let a = (p * Math.PI * 2) / 5 - Math.PI * 0.5;
            let px = Math.cos(a) * 130;
            let py = Math.sin(a) * 120;
            c.save();
            c.translate(px, py);
            c.rotate(a + Math.PI * 0.5);
            // Thick petal contour
            c.beginPath(); c.ellipse(0, 0, 68, 75, 0, 0, Math.PI * 2); c.lineWidth = 6.5; c.stroke();
            // Raised warty spots
            drawDot(c, -20, -15, 6); drawDot(c, 20, -15, 6);
            drawDot(c, 0, 15, 7); drawDot(c, 0, -35, 5);
            c.restore();
          }

          // Central Corona Rim
          c.beginPath(); c.arc(0, 0, 75, 0, Math.PI * 2); c.lineWidth = 7; c.stroke();
          c.beginPath(); c.arc(0, 0, 40, 0, Math.PI * 2); c.lineWidth = 5; c.stroke();
          // Central spikes (processes)
          for (let s = 0; s < 8; s++) {
            let sa = (s * Math.PI * 2) / 8;
            drawDot(c, Math.cos(sa) * 25, Math.sin(sa) * 25, 4);
          }

          c.restore(); // end flower

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 8. BOROBUDUR & DHYANI BUDDHA (Heather Lavender)
      // -----------------------------------------------------------------------
      {
        title: 'Candi Borobudur Agung',
        subtitle: 'Senyum Damai Seribu Stupa & Kamboja Merekah',
        bg: ANTHROPIC.heather,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 8.2, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Terrace Base Line
          drawWobblyStroke(c, [[-260, 140], [260, 140]], false, 7);

          // Two Side Stupas
          function drawSmallStupa(sx, sy) {
            c.save();
            c.translate(sx, sy);
            c.beginPath(); c.arc(0, 0, 40, Math.PI, Math.PI * 2); c.lineWidth = 5.5; c.stroke();
            drawWobblyStroke(c, [[-40, 0], [40, 0]], false, 5.5);
            drawWobblyStroke(c, [[0, -40], [0, -70]], false, 5.5);
            drawDot(c, 0, -72, 4);
            c.restore();
          }
          drawSmallStupa(-160, 140);
          drawSmallStupa(160, 140);

          // Central Main Bell Stupa (Cutaway)
          c.save();
          c.translate(0, 70);
          c.beginPath(); c.arc(0, 0, 110, Math.PI, Math.PI * 2); c.lineWidth = 7; c.stroke();
          drawWobblyStroke(c, [[-110, 0], [110, 0]], false, 7);
          // Spire (Yasti)
          drawWobblyStroke(c, [[0, -110], [0, -180]], false, 7);
          drawDot(c, 0, -185, 6);

          // SEATED DHYANI BUDDHA INSIDE
          // Ushnisha & Head
          c.beginPath(); c.arc(0, -30, 24, 0, Math.PI * 2); c.lineWidth = 5; c.stroke();
          drawDot(c, 0, -56, 8);
          // Serene Smile & Downcast Eyes
          drawWobblyStroke(c, [[-8, -32], [-4, -30]], false, 3.5);
          drawWobblyStroke(c, [[8, -32], [4, -30]], false, 3.5);
          c.beginPath(); c.arc(0, -20, 10, 0.3, Math.PI - 0.3); c.lineWidth = 3.5; c.stroke();

          // Meditating Body & Folded Hands
          c.beginPath(); c.ellipse(0, 18, 42, 34, 0, 0, Math.PI * 2); c.lineWidth = 5; c.stroke();

          // Cute Bird Perched on Spire Top (Gelatik Jawa)
          c.save();
          c.translate(14, -185);
          c.beginPath(); c.ellipse(0, 0, 12, 8, -0.4, 0, Math.PI * 2); c.lineWidth = 4; c.stroke();
          drawWobblyStroke(c, [[8, -2], [16, -1]], false, 3.5, ANTHROPIC.clay);
          drawDot(c, 4, -2, 2.5);
          c.restore();

          c.restore(); // end stupa

          // Drifting Frangipani Petals
          for (let f = 0; f < 5; f++) {
            let fa = (tau * 0.7 + f * 0.9) % 3.5;
            let fx = -160 + f * 75 + Math.sin(fa * 2) * 20;
            let fy = -180 + fa * 90;
            c.save();
            c.translate(fx, fy);
            drawDot(c, 0, 0, 5, ANTHROPIC.coral);
            c.beginPath(); c.arc(0, 0, 12, 0, Math.PI * 2); c.lineWidth = 2.5; c.setLineDash([3, 3]); c.stroke(); c.setLineDash([]);
            c.restore();
          }

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 9. SEKUNAR PHINISI & PAUS RAMAH (Sky Blue)
      // -----------------------------------------------------------------------
      {
        title: 'Sekunar Phinisi di Raja Ampat',
        subtitle: 'Menjelajah Labirin Karst Bersama Sahabat Samudra',
        bg: ANTHROPIC.sky,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 9.3, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Karst Sea Stacks in Background
          drawWobblyStroke(c, [[-200, 40], [-210, -80], [-170, -110], [-130, -80], [-140, 40]], true, 6);
          drawDot(c, -170, -95, 6);

          // Wave Arcs
          for (let w = 0; w < 3; w++) {
            let wy = 60 + w * 45;
            let pts = [];
            for (let x = -260; x <= 260; x += 65) {
              pts.push([x, wy + Math.sin((x + tau * 70) * 0.02) * 12]);
            }
            drawWobblyStroke(c, smoothPoints(pts), false, 5);
          }

          // Phinisi Schooner Bobbing
          let bob = Math.sin(tau * 2.8) * 6;
          c.save();
          c.translate(-30, 40 + bob);

          // Hull
          let hullPts = [[-110, 0], [-80, 35], [70, 35], [120, -10], [140, -25], [100, -5], [-100, -5]];
          drawWobblyStroke(c, smoothPoints(hullPts), true, 6.5);

          // 2 Tall Masts
          drawWobblyStroke(c, [[-30, 0], [-30, -150]], false, 6);
          drawWobblyStroke(c, [[40, 0], [40, -165]], false, 6);

          // Billowing Canvas Sails
          function drawCurvedSail(x0, y0, x1, y1, x2, y2) {
            c.beginPath();
            c.moveTo(x0, y0);
            c.quadraticCurveTo(x1 + 18, (y0 + y1) / 2, x1, y1);
            c.lineTo(x2, y2);
            c.closePath();
            c.lineWidth = 5.5; c.stroke();
          }
          drawCurvedSail(-30, -140, 20, -90, -30, -30);
          drawCurvedSail(40, -155, 95, -105, 40, -40);
          drawCurvedSail(40, -150, 130, -20, 40, -20);
          c.restore();

          // Friendly Whale Breaching & Spouting Heart
          let wx = 170, wy = 140 + Math.sin(tau * 2) * 8;
          c.save();
          c.translate(wx, wy);
          c.beginPath(); c.ellipse(0, 0, 55, 28, 0.1, 0, Math.PI * 2); c.lineWidth = 6; c.stroke();
          // Smile & Eye
          c.beginPath(); c.arc(-30, -2, 5, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
          c.beginPath(); c.arc(-34, 8, 8, 0.2, Math.PI * 0.8); c.stroke();

          // Heart Spout
          c.save();
          c.strokeStyle = ANTHROPIC.coral; c.lineWidth = 5;
          c.beginPath();
          c.bezierCurveTo(-10, -25, -30, -55, -15, -68);
          c.bezierCurveTo(-4, -60, -10, -35, -10, -25);
          c.bezierCurveTo(-10, -25, 10, -55, -5, -68);
          c.stroke();
          drawDot(c, -10, -75, 6, ANTHROPIC.coral);
          c.restore();

          c.restore(); // end whale

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 10. GATOTKACA SATRIA (Olive Green)
      // -----------------------------------------------------------------------
      {
        title: 'Satria Gatotkaca',
        subtitle: 'Otot Kawat, Tulang Besi, Hati yang Periang',
        bg: ANTHROPIC.olive,
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 10.4, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Mega Mendung Swirling Cloud Arcs in Background
          for (let row = -1; row <= 1; row++) {
            let my = row * 160;
            let mx = (tau * 40 + row * 100) % 360 - 180;
            drawWobblyStroke(c, [[mx - 70, my], [mx - 30, my - 35], [mx + 30, my - 35], [mx + 70, my]], false, 4.5);
          }

          // CUTE CHIBI FLYING GATOTKACA
          let flyX = Math.sin(tau * 3) * 25;
          let flyY = Math.cos(tau * 2.5) * 15;
          c.save();
          c.translate(flyX, flyY);
          c.rotate(0.08);

          // Wing Armor (Badhong) Outspread
          drawWobblyStroke(c, [[-20, 0], [-110, -50], [-130, 20], [-60, 45]], true, 6);
          for (let w = 0; w < 3; w++) drawDot(c, -90 + w * 20, 0, 4);

          // Chibi Torso & Star Emblem
          c.beginPath(); c.ellipse(0, 15, 32, 40, 0, 0, Math.PI * 2); c.lineWidth = 6; c.stroke();
          drawDot(c, 0, 10, 8, ANTHROPIC.clay);

          // Head & Crown (Makuta Kasatriyan)
          c.beginPath(); c.arc(0, -40, 30, 0, Math.PI * 2); c.stroke();
          drawWobblyStroke(c, [[-26, -55], [0, -95], [26, -55]], true, 5.5);

          // Bold Cute Wayang Eyes & Curled Mustache
          drawDot(c, -10, -42, 5);
          drawDot(c, 10, -42, 5);
          // Mustache
          drawWobblyStroke(c, [[-14, -28], [-6, -32], [0, -28], [6, -32], [14, -28]], false, 4.5);
          // Smile
          c.beginPath(); c.arc(0, -24, 8, 0.2, Math.PI - 0.2); c.lineWidth = 3.5; c.stroke();

          // Flying Fist Punch Forward!
          drawDot(c, 52, -15, 12);
          drawWobblyStroke(c, [[18, 0], [45, -12]], false, 6);

          // Red Waving Sash Ribbon (Sampur)
          drawWobblyStroke(c, [[-20, 20], [-70, 50], [-110, 15], [-150, 45]], false, 6.5, ANTHROPIC.clay);

          c.restore();

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 11. GARUDA PANCASILA & SANG SAKA (Clay Terracotta)
      // -----------------------------------------------------------------------
      {
        title: 'Indonesia Pusaka Merdeka',
        subtitle: 'Bhinneka Tunggal Ika: Berbeda Namun Tetap Satu Jua',
        bg: ANTHROPIC.clay,
        dur: 7.0,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;
          drawOrganicCarrier(c, cx, cy, 380, 500, 11.2, Math.sin(tau * 1.5) * 5);

          c.save();
          c.translate(cx, cy);

          // Sang Saka Merah Putih Billowing Banner at Top
          let flagW = 420, flagH = 140;
          let fx = -flagW / 2, fy = -250;
          // Red top stripe
          c.save();
          c.fillStyle = ANTHROPIC.clay;
          c.fillRect(fx, fy, flagW, flagH / 2);
          c.restore();
          drawWobblyStroke(c, [[fx, fy], [fx + flagW, fy], [fx + flagW, fy + flagH], [fx, fy + flagH]], true, 6);
          drawWobblyStroke(c, [[fx, fy + flagH / 2], [fx + flagW, fy + flagH / 2]], false, 5);

          // MAJESTIC YET ENDEARING GARUDA PANCASILA
          c.save();
          c.translate(0, 50);

          // Wings Outspread (Gestural feather scallops)
          function drawWing(flip) {
            c.save();
            c.scale(flip, 1);
            let pts = [[20, -50], [100, -130], [190, -80], [220, 0], [170, 35], [90, 30], [20, 0]];
            drawWobblyStroke(c, smoothPoints(pts), true, 6);
            for (let f = 1; f <= 5; f++) {
              let fa = f / 6;
              drawDot(c, 40 + fa * 130, -30 + fa * 20, 4.5);
            }
            c.restore();
          }
          drawWing(1);
          drawWing(-1);

          // Tail Fan
          drawWobblyStroke(c, [[-30, 50], [0, 130], [30, 50]], true, 6);

          // Pancasila Shield with Star
          let shieldPts = [[-42, -35], [42, -35], [38, 25], [0, 55], [-38, 25]];
          drawWobblyStroke(c, shieldPts, true, 6.5);
          drawDot(c, 0, 5, 10, ANTHROPIC.clay); // Golden Star

          // Garuda Head & Crest
          c.beginPath(); c.arc(0, -65, 24, 0, Math.PI * 2); c.lineWidth = 6; c.stroke();
          drawWobblyStroke(c, [[-8, -86], [0, -104], [8, -86]], true, 5); // Crest
          // Proud Beak
          drawWobblyStroke(c, [[10, -65], [30, -60], [10, -53]], true, 5.5);
          drawDot(c, 4, -70, 4);

          // Sacred Scroll: BHINNEKA TUNGGAL IKA
          drawWobblyStroke(c, [[-130, 80], [130, 80], [130, 110], [-130, 110]], true, 5.5);
          c.font = 'bold 13px "Times New Roman", serif';
          c.fillStyle = ANTHROPIC.line;
          c.textAlign = 'center';
          c.fillText('BHINNEKA TUNGGAL IKA', 0, 101);

          c.restore(); // end garuda

          // Cascading Melati Petals
          for (let m = 0; m < 12; m++) {
            let mAge = (tau * 0.8 + m * 0.5) % 3.0;
            let mx = -180 + (m * 42) % 360 + Math.sin(mAge * 3) * 15;
            let my = -200 + mAge * 420;
            drawDot(c, mx, my, 4, ANTHROPIC.ivory);
            c.beginPath(); c.arc(mx, my, 8, 0, Math.PI * 2); c.lineWidth = 2; c.stroke();
          }

          // TikTok Call to Action Heart
          drawDot(c, -90, 240, 10, ANTHROPIC.clay);
          c.font = 'bold 13px -apple-system, sans-serif';
          c.fillStyle = ANTHROPIC.line;
          c.textAlign = 'left';
          c.fillText('Aku Cinta Indonesia 🇮🇩', -72, 244);

          c.restore();
        }
      }
    ];

    // Compute Timeline
    let accum = 0;
    for (let sc of SCENES) {
      sc.start = accum;
      sc.end = accum + sc.dur;
      accum += sc.dur;
    }

    function renderFrame(globalT) {
      let t = Math.max(0, Math.min(TOTAL_DURATION - 0.001, globalT));
      let activeIndex = SCENES.length - 1;
      for (let i = 0; i < SCENES.length; i++) {
        if (t >= SCENES[i].start && t < SCENES[i].end) {
          activeIndex = i;
          break;
        }
      }
      let activeScene = SCENES[activeIndex];
      let localT = t - activeScene.start;

      // Layer 1: Full-bleed Opaque Accent Background
      ctx.fillStyle = activeScene.bg;
      ctx.fillRect(0, 0, W, H);

      // Layer 2 & 3: Organic Carrier & Gestural Linework
      activeScene.draw(ctx, localT);

      // Layer 4: Editorial Typography & Header
      drawEditorialHeaderAndFooter(ctx, activeScene.title, activeScene.subtitle, activeScene.bg);
    }

    // =========================================================================
    // WEB AUDIO API GAMELAN SYNTHESIS
    // =========================================================================
    let audioCtx = null;
    function initAudio() {
      if (audioCtx) return;
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    function playGong(ac, dest, time, freq) {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.7, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 4.5);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + 4.6);
    }

    function playBonang(ac, dest, time, freq, dur = 0.5) {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.28, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    }

    function playBell(ac, dest, time, freq) {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.2);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + 1.25);
    }

    function scheduleScore(ac, t0, dest) {
      for (let sc of SCENES) {
        playGong(ac, dest, t0 + sc.start, 55);
        playGong(ac, dest, t0 + sc.start + 0.04, 110);
        playBell(ac, dest, t0 + sc.start, 880);
      }
      const slendro = [261.6, 293.7, 329.6, 392.0, 440.0, 523.2];
      for (let sec = 0; sec < TOTAL_DURATION; sec += 0.32) {
        let note = slendro[Math.floor(sec * 4.2) % slendro.length];
        playBonang(ac, dest, t0 + sec, note, 0.45);
        if (Math.floor(sec * 3.1) % 5 === 0) {
          playBell(ac, dest, t0 + sec, note * 2);
        }
      }
    }

    function startGamelanScore() {
      initAudio();
      scheduleScore(audioCtx, audioCtx.currentTime, audioCtx.destination);
    }

    // Export frame renderer & hooks for render.mjs
    window.__NDRAW = TOTAL_FRAMES;
    window.__size = { w: W, h: H, W: W, H: H, S: 1 };
    window.__frame = function(i) {
      renderFrame(i / FPS);
      return canvas.toDataURL('image/png');
    };
    window.__grid = function(n = 24, cellW = 240) {
      const cols = 6, rows = Math.ceil(n / cols);
      const cellH = Math.round(cellW * H / W), pad = 18;
      const sheet = document.createElement('canvas');
      sheet.width = cols * cellW;
      sheet.height = rows * (cellH + pad);
      const g = sheet.getContext('2d');
      g.fillStyle = '#141413';
      g.fillRect(0, 0, sheet.width, sheet.height);
      g.font = '12px ui-monospace, Menlo, monospace';
      g.fillStyle = '#FAF9F5';
      for (let k = 0; k < n; k++) {
        const i = Math.round(k * (TOTAL_FRAMES - 1) / Math.max(1, n - 1));
        renderFrame(i / FPS);
        const x = (k % cols) * cellW;
        const y = Math.floor(k / cols) * (cellH + pad);
        g.drawImage(canvas, x, y, cellW, cellH);
        g.fillText(String(i).padStart(3, '0') + ' ' + (i / FPS).toFixed(2) + 's', x + 4, y + cellH + 13);
      }
      return sheet.toDataURL('image/jpeg', 0.9);
    };
    window.__FILM = {
      score: scheduleScore,
      DUR: TOTAL_DURATION,
      NDRAW: TOTAL_FRAMES
    };
    window.renderAt = function(globalTime) {
      renderFrame(globalTime);
    };
    window.TOTAL_DURATION = TOTAL_DURATION;
    window.TOTAL_FRAMES = TOTAL_FRAMES;
    window.FPS = FPS;

    const qs = new URLSearchParams(window.location.search);
    if (qs.has('bare')) {
      const overlay = document.getElementById('playOverlay');
      if (overlay) overlay.style.display = 'none';
    }

    window.__ready = true;

    // Interactive Loop
    let isPlaying = false;
    let startTime = 0;

    function loop(nowMs) {
      if (!isPlaying) return;
      let elapsed = (nowMs - startTime) / 1000;
      if (elapsed >= TOTAL_DURATION) {
        elapsed = TOTAL_DURATION - 0.01;
        isPlaying = false;
        document.getElementById('playOverlay').style.display = 'flex';
      }
      renderFrame(elapsed);
      if (isPlaying) requestAnimationFrame(loop);
    }

    document.getElementById('playOverlay').addEventListener('click', function () {
      this.style.display = 'none';
      isPlaying = true;
      startTime = performance.now();
      startGamelanScore();
      requestAnimationFrame(loop);
    });

    // Initial poster frame
    renderFrame(0);
  })();
  </script>
</body>
</html>
`;

fs.writeFileSync('indonesia_anthropic.html', html, 'utf8');
console.log('Successfully generated pure procedural Anthropic Brand Art film: indonesia_anthropic.html');

// build_tiktok_film.mjs
// Generates a 100% self-contained 9:16 vertical TikTok procedural film: indonesia_tiktok.html
// Features non-plain layered antique parchment background, charming cute characters ("lucuu"),
// hyper-detailed copperplate engravings, and Web Audio API Gamelan synthesis.

import fs from 'fs';

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>Indonesia: Pusaka Nusantara - Edisi TikTok (9:16)</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #0d0c0a;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      font-family: 'Times New Roman', Georgia, serif;
      overflow: hidden;
    }
    #stage {
      position: relative;
      width: 450px;
      height: 800px;
      max-height: 96vh;
      max-width: 54vh;
      aspect-ratio: 9 / 16;
      box-shadow: 0 30px 80px rgba(0,0,0,0.9);
      background: #f8f4eb;
      border-radius: 12px;
      overflow: hidden;
    }
    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    #playOverlay {
      position: absolute;
      inset: 0;
      background: rgba(13,12,10,0.75);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: #faf6ee;
      cursor: pointer;
      z-index: 100;
      text-align: center;
      padding: 24px;
      transition: opacity 0.3s;
    }
    #playOverlay .badge {
      font-size: 11px;
      letter-spacing: 4px;
      color: #d4af37;
      text-transform: uppercase;
      margin-bottom: 12px;
      border: 1px solid #d4af37;
      padding: 4px 14px;
      border-radius: 20px;
    }
    #playOverlay h1 {
      font-size: 26px;
      letter-spacing: 3px;
      margin-bottom: 10px;
      text-transform: uppercase;
      font-weight: 500;
      color: #faf6ee;
      line-height: 1.3;
    }
    #playOverlay p {
      font-size: 13px;
      letter-spacing: 1.5px;
      color: #c5a059;
      margin-bottom: 30px;
      font-style: italic;
    }
    #playBtn {
      padding: 14px 38px;
      border: 1px solid #d4af37;
      background: #d4af37;
      color: #111;
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 3px;
      cursor: pointer;
      text-transform: uppercase;
      border-radius: 30px;
      box-shadow: 0 4px 20px rgba(212,175,55,0.4);
      transition: all 0.2s;
    }
    #playBtn:hover {
      transform: scale(1.05);
      background: #f1c40f;
    }
  </style>
</head>
<body>
  <div id="stage">
    <canvas id="c" width="1080" height="1920"></canvas>
    <div id="playOverlay">
      <div class="badge">Edisi Vertikal TikTok</div>
      <h1>Indonesia : Pusaka Nusantara</h1>
      <p>100% Procedural Canvas 2D & Web Audio Gamelan</p>
      <button id="playBtn">▶ Putar Film (9:16)</button>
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

    // Color Palette
    const PAL = {
      paper: '#faf4eb',
      paperDark: '#ede2ce',
      paperEdge: '#dccbb0',
      ink: '#1c1917',
      inkLight: '#44403c',
      inkWash: 'rgba(28,25,23,0.06)',
      gold: '#c59b27',
      goldDim: '#8c6e26',
      red: '#b91c1c',
      redSoft: '#c8473f',
      green: '#2d6a4f',
      greenLight: '#52b788',
      terracotta: '#c85a32',
      terracottaLight: '#e07a5f',
      seaBlue: '#1d4ed8',
      seaCyan: '#0284c7',
      seaWash: '#e0f2fe',
      white: '#ffffff',
      cream: '#fefae0',
      pink: '#f472b6'
    };

    // Deterministic random generator
    function sfc32(a, b, c, d) {
      return function() {
        a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
        var t = (a + b | 0) + d | 0;
        d = d + 1 | 0;
        a = b ^ b >>> 9;
        b = c + (c << 3) | 0;
        c = (c << 21 | c >>> 11);
        c = c + t | 0;
        return (t >>> 0) / 4294967296;
      };
    }
    const rng = sfc32(0x9E3779B9, 0x243F6A88, 0xB7E15162, 0x12345678);

    // Geometry Helpers
    function smoothPts(pts) {
      if (pts.length < 3) return pts;
      let res = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        let p0 = i > 0 ? pts[i - 1] : pts[i];
        let p1 = pts[i];
        let p2 = pts[i + 1];
        let p3 = i < pts.length - 2 ? pts[i + 2] : p2;
        for (let t = 0.25; t <= 1; t += 0.25) {
          let t2 = t * t, t3 = t2 * t;
          let x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
          let y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
          res.push([x, y]);
        }
      }
      return res;
    }

    function drawWobblyPath(c, pts, closed = false, jitter = 1.2) {
      if (pts.length < 2) return;
      c.beginPath();
      c.moveTo(pts[0][0] + (rng() - 0.5) * jitter, pts[0][1] + (rng() - 0.5) * jitter);
      for (let i = 1; i < pts.length; i++) {
        c.lineTo(pts[i][0] + (rng() - 0.5) * jitter, pts[i][1] + (rng() - 0.5) * jitter);
      }
      if (closed) c.closePath();
      c.stroke();
    }

    function hatchShape(c, pathFn, angle = 0.7, spacing = 8, color = 'rgba(28,25,23,0.3)', width = 0.8) {
      c.save();
      c.beginPath();
      pathFn(c);
      c.clip();
      c.strokeStyle = color;
      c.lineWidth = width;
      let cos = Math.cos(angle), sin = Math.sin(angle);
      let diag = Math.sqrt(W * W + H * H);
      for (let d = -diag; d <= diag; d += spacing) {
        c.beginPath();
        let x0 = W / 2 + cos * d - sin * diag;
        let y0 = H / 2 + sin * d + cos * diag;
        let x1 = W / 2 + cos * d + sin * diag;
        let y1 = H / 2 + sin * d - cos * diag;
        c.moveTo(x0, y0);
        c.lineTo(x1, y1);
        c.stroke();
      }
      c.restore();
    }

    function crossHatchShape(c, pathFn, spacing = 8, color = 'rgba(28,25,23,0.3)', width = 0.8) {
      hatchShape(c, pathFn, 0.75, spacing, color, width);
      hatchShape(c, pathFn, -0.65, spacing, color, width);
    }

    // =========================================================================
    // LAYERED NON-PLAIN BACKGROUND & FRAME
    // =========================================================================
    function drawLayeredBackground(c, globalT, sceneTitle, sceneSubtitle, sceneIndex, totalScenes) {
      // 1. Radial Parchment Tone
      let grad = c.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 1000);
      grad.addColorStop(0, PAL.paper);
      grad.addColorStop(0.7, PAL.paperDark);
      grad.addColorStop(1, PAL.paperEdge);
      c.fillStyle = grad;
      c.fillRect(0, 0, W, H);

      // 2. Laid Paper Lines & Watermark Grid
      c.save();
      c.strokeStyle = 'rgba(120, 95, 60, 0.05)';
      c.lineWidth = 1;
      for (let y = 20; y < H; y += 18) {
        c.beginPath();
        c.moveTo(30, y);
        c.lineTo(W - 30, y);
        c.stroke();
      }
      for (let x = 60; x < W; x += 120) {
        c.beginPath();
        c.moveTo(x, 30);
        c.lineTo(x, H - 30);
        c.stroke();
      }

      // Faint Topographic Isobars
      c.strokeStyle = 'rgba(180, 140, 90, 0.08)';
      c.lineWidth = 1.2;
      for (let r = 180; r <= 800; r += 140) {
        c.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.2) {
          let rad = r + Math.sin(a * 4 + globalT * 0.2) * 20 + Math.cos(a * 7) * 12;
          let px = W / 2 + Math.cos(a) * rad;
          let py = H / 2 + Math.sin(a) * (rad * 1.3);
          if (a === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.stroke();
      }

      // Compass Rose Watermark in Background
      let cx = W / 2, cy = H / 2;
      c.save();
      c.translate(cx, cy);
      c.rotate(globalT * 0.02);
      c.strokeStyle = 'rgba(197, 155, 39, 0.07)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(0, 0, 320, 0, Math.PI * 2);
      c.stroke();
      for (let i = 0; i < 16; i++) {
        let ang = (i * Math.PI) / 8;
        let len = (i % 2 === 0) ? 320 : 260;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
        c.stroke();
      }
      c.restore();

      // 3. Antique Double Architectural Border
      let pad = 36;
      c.strokeStyle = PAL.ink;
      c.lineWidth = 2.5;
      c.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

      let padInner = pad + 12;
      c.strokeStyle = 'rgba(28,25,23,0.5)';
      c.lineWidth = 1;
      c.strokeRect(padInner, padInner, W - padInner * 2, H - padInner * 2);

      // Corner Filigree Knots
      function drawCornerKnot(x, y, flipX, flipY) {
        c.save();
        c.translate(x, y);
        c.scale(flipX, flipY);
        c.strokeStyle = PAL.goldDim;
        c.lineWidth = 1.8;
        c.beginPath();
        c.arc(0, 0, 24, 0, Math.PI * 0.5);
        c.moveTo(8, 0); c.arc(0, 0, 16, 0, Math.PI * 0.5);
        c.stroke();
        c.fillStyle = PAL.goldDim;
        c.beginPath(); c.arc(28, 6, 3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(6, 28, 3, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      drawCornerKnot(pad + 6, pad + 6, 1, 1);
      drawCornerKnot(W - pad - 6, pad + 6, -1, 1);
      drawCornerKnot(pad + 6, H - pad - 6, 1, -1);
      drawCornerKnot(W - pad - 6, H - pad - 6, -1, -1);

      // Top Vintage Header Ribbon Cartouche
      let topY = 75;
      c.fillStyle = PAL.paper;
      c.fillRect(W / 2 - 200, topY - 14, 400, 28);
      c.strokeStyle = PAL.ink;
      c.lineWidth = 1.2;
      c.strokeRect(W / 2 - 200, topY - 14, 400, 28);
      
      c.font = 'bold 12px "Times New Roman", Georgia, serif';
      c.fillStyle = PAL.goldDim;
      c.textAlign = 'center';
      c.letterSpacing = '3px';
      c.fillText('ARCHIVUM NUSANTARA · EDISI TIKTOK 9:16', W / 2, topY + 4);

      // Vintage Postal Seal Stamp (Top Right)
      c.save();
      c.translate(W - 120, 130);
      c.rotate(0.08);
      c.strokeStyle = 'rgba(185, 28, 28, 0.4)';
      c.lineWidth = 2;
      c.setLineDash([4, 3]);
      c.beginPath(); c.arc(0, 0, 36, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
      c.font = 'bold 8px "Courier New", monospace';
      c.fillStyle = 'rgba(185, 28, 28, 0.5)';
      c.fillText('POS RI · 1945', 0, -6);
      c.fillText('PUSAKA ALAM', 0, 8);
      c.restore();

      // Bottom Lore Card & Educational Caption (TikTok Safe Zone Friendly)
      let bottomY = H - 180;
      c.fillStyle = 'rgba(250, 246, 238, 0.94)';
      c.fillRect(60, bottomY - 30, W - 120, 110);
      c.strokeStyle = PAL.goldDim;
      c.lineWidth = 1.5;
      c.strokeRect(60, bottomY - 30, W - 120, 110);

      // Inner flourish
      c.beginPath();
      c.moveTo(80, bottomY - 24); c.lineTo(W - 80, bottomY - 24);
      c.strokeStyle = 'rgba(197, 155, 39, 0.3)';
      c.stroke();

      // Scene Title
      c.font = 'bold 24px "Times New Roman", Georgia, serif';
      c.fillStyle = PAL.ink;
      c.textAlign = 'center';
      c.fillText(sceneTitle.toUpperCase(), W / 2, bottomY + 8);

      // Subtitle
      c.font = 'italic 16px "Times New Roman", Georgia, serif';
      c.fillStyle = PAL.terracotta;
      c.fillText(sceneSubtitle, W / 2, bottomY + 38);

      // Telemetry Dots & Scene Progress
      c.font = '11px "Courier New", monospace';
      c.fillStyle = PAL.goldDim;
      c.fillText("LEMBAR KE-" + (sceneIndex + 1) + " DARI " + totalScenes + "  ·  LAT 0°47' S  ·  LONG 113°55' E", W / 2, bottomY + 65);

      c.restore();
    }

    // =========================================================================
    // 11 CUTE & HYPER-DETAILED PROCEDURAL SCENES ("LUCUU" & "LEBIH DETAIL")
    // =========================================================================
    const SCENES = [
      // -----------------------------------------------------------------------
      // 1. ARCHIPELAGO MAP & FRIENDLY LEAPING DOLPHINS
      // -----------------------------------------------------------------------
      {
        name: 'Nusantara & Lumba-Lumba',
        title: 'Zamrud Khatulistiwa',
        subtitle: '17.508 Gugusan Pulau & Sahabat Samudra',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 40;

          // Cute Leaping Dolphin 1
          let d1t = (tau * 1.6) % 3.0;
          let d1x = cx - 180 + d1t * 120;
          let d1y = cy - 260 - Math.sin(d1t / 3.0 * Math.PI) * 110;
          let d1rot = Math.cos(d1t / 3.0 * Math.PI) * -0.6;

          c.save();
          c.translate(d1x, d1y);
          c.rotate(d1rot);
          // Dolphin body
          c.fillStyle = PAL.seaBlue;
          c.beginPath();
          c.moveTo(-45, 0);
          c.bezierCurveTo(-20, -35, 30, -30, 50, 0);
          c.bezierCurveTo(35, 20, 0, 20, -45, 0);
          c.fill();
          c.strokeStyle = PAL.ink;
          c.lineWidth = 2;
          c.stroke();
          // Belly white
          c.fillStyle = PAL.white;
          c.beginPath();
          c.moveTo(-35, 0);
          c.bezierCurveTo(-10, 14, 25, 12, 45, 0);
          c.bezierCurveTo(25, 6, -10, 8, -35, 0);
          c.fill();
          // Snout & smiling mouth
          c.strokeStyle = PAL.ink;
          c.beginPath();
          c.moveTo(42, 2); c.lineTo(54, 4);
          c.stroke();
          // Cute big eye with white shine
          c.fillStyle = PAL.white;
          c.beginPath(); c.arc(36, -6, 5, 0, Math.PI * 2); c.fill();
          c.fillStyle = PAL.ink;
          c.beginPath(); c.arc(37, -6, 3, 0, Math.PI * 2); c.fill();
          c.fillStyle = PAL.white;
          c.beginPath(); c.arc(38, -7, 1.2, 0, Math.PI * 2); c.fill();
          // Dorsal fin
          c.fillStyle = PAL.seaBlue;
          c.beginPath();
          c.moveTo(5, -28); c.bezierCurveTo(15, -45, 22, -35, 20, -22); c.fill(); c.stroke();
          // Flukes (tail)
          c.beginPath();
          c.moveTo(-45, 0); c.lineTo(-62, -15); c.lineTo(-55, 0); c.lineTo(-64, 15); c.closePath();
          c.fill(); c.stroke();
          c.restore();

          // Water splash under dolphin
          if (d1t < 0.6 || d1t > 2.4) {
            c.strokeStyle = PAL.seaCyan;
            c.lineWidth = 1.5;
            for (let k = -2; k <= 2; k++) {
              c.beginPath();
              c.arc(d1x + k * 8, cy - 250, 8 + Math.abs(k) * 4, Math.PI, Math.PI * 2);
              c.stroke();
            }
          }

          // Islands (Detailed procedural coastlines)
          let zoom = 1.0 + Math.sin(tau * 0.4) * 0.05;
          c.save();
          c.translate(cx, cy);
          c.scale(zoom, zoom);

          // Sumatra
          let sumatra = [[-340, -180], [-280, -120], [-210, -40], [-170, 40], [-200, 70], [-250, 0], [-310, -80], [-360, -150]];
          // Java
          let java = [[-180, 110], [-100, 115], [-20, 120], [60, 125], [110, 120], [60, 140], [-30, 145], [-120, 140], [-180, 125]];
          // Kalimantan
          let kali = [[-120, -130], [-40, -160], [20, -140], [50, -80], [30, 10], [-40, 25], [-110, -10], [-130, -70]];
          // Sulawesi
          let sula = [[80, -110], [130, -120], [140, -70], [105, -50], [150, 0], [125, 45], [95, -10], [70, 40], [65, -60]];
          // Papua
          let papua = [[220, -110], [310, -80], [360, -40], [350, 30], [290, 50], [240, 10], [200, -50]];

          function drawIsland(pts, nameLabel) {
            let sm = smoothPts(pts);
            c.fillStyle = PAL.paperDark;
            c.beginPath();
            c.moveTo(sm[0][0], sm[0][1]);
            for (let p of sm) c.lineTo(p[0], p[1]);
            c.closePath();
            c.fill();
            crossHatchShape(c, ctx => {
              ctx.moveTo(sm[0][0], sm[0][1]);
              for (let p of sm) ctx.lineTo(p[0], p[1]);
              ctx.closePath();
            }, 7, 'rgba(45,106,79,0.25)', 0.9);
            c.strokeStyle = PAL.ink;
            c.lineWidth = 1.8;
            drawWobblyPath(c, sm, true, 1.0);

            // Label
            c.font = 'italic 12px "Times New Roman", Georgia, serif';
            c.fillStyle = PAL.ink;
            c.textAlign = 'center';
            let avgX = pts.reduce((a, b) => a + b[0], 0) / pts.length;
            let avgY = pts.reduce((a, b) => a + b[1], 0) / pts.length;
            c.fillText(nameLabel, avgX, avgY - 6);
          }

          drawIsland(sumatra, 'Sumatra');
          drawIsland(java, 'Java');
          drawIsland(kali, 'Kalimantan');
          drawIsland(sula, 'Sulawesi');
          drawIsland(papua, 'Papua');

          // Cute smiling sea monster (Makara) in South Indian Ocean
          let mx = 40, my = 260 + Math.sin(tau * 2) * 8;
          c.fillStyle = PAL.terracottaLight;
          c.beginPath();
          c.ellipse(mx, my, 80, 40, 0, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = PAL.ink;
          c.lineWidth = 1.8;
          c.stroke();
          // Monster water spout
          c.strokeStyle = PAL.seaCyan;
          c.lineWidth = 1.6;
          for (let a = -0.5; a <= 0.5; a += 0.3) {
            c.beginPath();
            c.arc(mx - 30, my - 50, 20, Math.PI * 0.8, Math.PI * 1.8);
            c.stroke();
          }
          // Monster happy curved eye
          c.beginPath();
          c.arc(mx - 50, my - 10, 10, Math.PI * 1.1, Math.PI * 1.9);
          c.stroke();
          // Monster cute smile
          c.beginPath();
          c.arc(mx - 60, my + 10, 12, 0.2, Math.PI * 0.8);
          c.stroke();
          c.font = 'italic 11px "Times New Roman", serif';
          c.fillStyle = PAL.goldDim;
          c.fillText('Makara Samudra', mx + 10, my + 12);

          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 2. GUNUNG BROMO & SI GUMPALAN AWAN IMUT (PUFFY STEAM RINGS)
      // -----------------------------------------------------------------------
      {
        name: 'Gunung Bromo & Awan',
        title: 'Kaldera Bromo & Batok',
        subtitle: 'Kepulan Awan Bahagia di Lautan Pasir',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 20;

          // Starry sky & Semeru in background
          c.fillStyle = 'rgba(28,25,23,0.06)';
          c.beginPath();
          c.moveTo(cx - 300, cy - 80);
          c.lineTo(cx, cy - 320);
          c.lineTo(cx + 300, cy - 80);
          c.closePath();
          c.fill();
          c.strokeStyle = 'rgba(28,25,23,0.3)';
          c.stroke();

          // Semeru Label
          c.font = 'italic 13px "Times New Roman", serif';
          c.fillStyle = PAL.inkLight;
          c.textAlign = 'center';
          c.fillText('G. Semeru (3.676 m)', cx, cy - 335);

          // Batok Volcanic Ribs (Fluted cone)
          let batokX = cx + 140, batokY = cy + 40;
          c.fillStyle = '#ebdcc7';
          c.beginPath();
          c.moveTo(batokX - 180, batokY + 120);
          c.lineTo(batokX, batokY - 140);
          c.lineTo(batokX + 180, batokY + 120);
          c.closePath();
          c.fill();
          c.strokeStyle = PAL.ink;
          c.lineWidth = 2;
          c.stroke();

          // 24 Ribs of Batok
          for (let i = -10; i <= 10; i++) {
            c.beginPath();
            c.moveTo(batokX + i * 2, batokY - 140);
            c.quadraticCurveTo(batokX + i * 10, batokY, batokX + i * 17, batokY + 120);
            c.strokeStyle = 'rgba(28,25,23,0.35)';
            c.lineWidth = 1.2;
            c.stroke();
          }

          // Bromo Active Crater
          let bromoX = cx - 120, bromoY = cy + 30;
          c.fillStyle = '#d8c7ad';
          c.beginPath();
          c.moveTo(bromoX - 220, bromoY + 130);
          c.lineTo(bromoX - 90, bromoY - 60);
          c.lineTo(bromoX + 90, bromoY - 50);
          c.lineTo(bromoX + 180, bromoY + 130);
          c.closePath();
          c.fill();
          c.strokeStyle = PAL.ink;
          c.lineWidth = 2;
          c.stroke();

          // Crater opening
          c.fillStyle = '#44403c';
          c.beginPath();
          c.ellipse(bromoX, bromoY - 55, 90, 26, 0, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = PAL.gold;
          c.lineWidth = 2;
          c.stroke();

          // CUTE DETAIL: Puffy Smiling Steam Rings Rising
          for (let k = 0; k < 4; k++) {
            let age = (tau * 0.8 + k * 0.7) % 2.8;
            let sy = bromoY - 70 - age * 110;
            let sx = bromoX + Math.sin(age * 3) * 20;
            let scale = 0.6 + age * 0.6;
            let alpha = Math.max(0, 1 - age / 2.8);

            c.save();
            c.translate(sx, sy);
            c.scale(scale, scale);
            c.fillStyle = 'rgba(255, 255, 255, ' + (alpha * 0.85) + ')';
            c.strokeStyle = 'rgba(28, 25, 23, ' + (alpha * 0.8) + ')';
            c.lineWidth = 1.5;

            // Puffy cloud shape
            c.beginPath();
            c.arc(-15, 0, 18, 0, Math.PI * 2);
            c.arc(0, -10, 22, 0, Math.PI * 2);
            c.arc(18, 0, 18, 0, Math.PI * 2);
            c.arc(0, 8, 16, 0, Math.PI * 2);
            c.fill();
            c.stroke();

            // Cute smiling face on cloud
            c.fillStyle = 'rgba(28, 25, 23, ' + alpha + ')';
            c.beginPath(); c.arc(-8, -4, 2.5, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.arc(8, -4, 2.5, 0, Math.PI * 2); c.fill();
            // Smiling mouth
            c.beginPath();
            c.arc(0, 2, 6, 0.2, Math.PI - 0.2);
            c.stroke();
            // Pink cheeks
            c.fillStyle = 'rgba(244, 114, 182, ' + (alpha * 0.7) + ')';
            c.beginPath(); c.arc(-14, 2, 3.5, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.arc(14, 2, 3.5, 0, Math.PI * 2); c.fill();
            c.restore();
          }

          // Sea of Sand & Cute Highland Pony Trotting
          let ponyT = (tau * 1.2) % 3.0;
          let px = cx - 180 + ponyT * 120;
          let py = cy + 190 + Math.sin(ponyT * 8) * 4;

          c.save();
          c.translate(px, py);
          // Pony Body
          c.fillStyle = PAL.terracotta;
          c.beginPath();
          c.ellipse(0, 0, 32, 20, 0, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = PAL.ink;
          c.lineWidth = 1.8;
          c.stroke();
          // Head & Ears
          c.beginPath();
          c.ellipse(26, -14, 14, 11, -0.4, 0, Math.PI * 2);
          c.fill(); c.stroke();
          c.beginPath();
          c.moveTo(28, -24); c.lineTo(34, -36); c.lineTo(38, -22); c.closePath();
          c.fill(); c.stroke();
          // Mane & Tail
          c.fillStyle = '#78350f';
          c.beginPath();
          c.arc(-30, -4, 12, Math.PI * 0.5, Math.PI * 1.8);
          c.stroke();
          // Legs galloping
          let legPhase = Math.sin(ponyT * 16);
          c.strokeStyle = PAL.ink;
          c.lineWidth = 2.2;
          c.beginPath();
          c.moveTo(-16, 12); c.lineTo(-24 + legPhase * 8, 38);
          c.moveTo(-6, 14); c.lineTo(-10 - legPhase * 8, 38);
          c.moveTo(12, 12); c.lineTo(18 - legPhase * 8, 38);
          c.moveTo(20, 10); c.lineTo(26 + legPhase * 8, 38);
          c.stroke();
          // Dust puffs
          c.strokeStyle = 'rgba(180,140,90,0.5)';
          c.beginPath(); c.arc(-26, 40, 5, 0, Math.PI * 2); c.stroke();
          c.restore();

          c.font = 'italic 12px "Times New Roman", serif';
          c.fillStyle = PAL.goldDim;
          c.fillText('Kuda Tengger di Lautan Pasir', px, py + 55);
        }
      },

      // -----------------------------------------------------------------------
      // 3. TERASERING SUBAK & ROMBONGAN BEBEK (SUBAK & DUCKLINGS)
      // -----------------------------------------------------------------------
      {
        name: 'Terasering Subak',
        title: 'Subak Jatiluwih Bali',
        subtitle: 'Harmoni Air & Pawai Bebek Sawah',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 40;

          // Cascading Rice Tiers
          for (let tier = 0; tier < 6; tier++) {
            let ty = cy - 200 + tier * 75;
            let amp = 25 + tier * 8;
            c.beginPath();
            c.moveTo(60, ty);
            for (let x = 60; x <= W - 60; x += 40) {
              let y = ty + Math.sin((x + tier * 80) * 0.01) * amp;
              c.lineTo(x, y);
            }
            c.lineTo(W - 60, ty + 120);
            c.lineTo(60, ty + 120);
            c.closePath();

            // Water mirror reflections
            c.fillStyle = (tier % 2 === 0) ? '#d8f3dc' : '#b7e4c7';
            c.fill();
            c.strokeStyle = PAL.green;
            c.lineWidth = 2.5;
            c.stroke();

            // Rice seedlings (young paddy tufts)
            c.strokeStyle = PAL.greenLight;
            c.lineWidth = 1.5;
            for (let rx = 100; rx < W - 100; rx += 45) {
              let ry = ty + 30 + Math.sin(rx * 0.02) * 10;
              c.beginPath();
              c.moveTo(rx, ry); c.lineTo(rx - 4, ry - 14);
              c.moveTo(rx, ry); c.lineTo(rx + 4, ry - 16);
              c.moveTo(rx, ry); c.lineTo(rx, ry - 18);
              c.stroke();
            }
          }

          // Balinese Pura Pavilion (Bedugul style thatched roof)
          let px = cx + 240, py = cy - 140;
          c.fillStyle = '#292524';
          for (let r = 0; r < 3; r++) {
            c.beginPath();
            c.moveTo(px - 50 + r * 10, py + r * 22);
            c.lineTo(px, py - 20 + r * 22);
            c.lineTo(px + 50 - r * 10, py + r * 22);
            c.closePath();
            c.fill();
            c.stroke();
          }

          // CUTE DETAIL: Mother Duck & 4 Ducklings Marching across Bund
          let bundY = cy + 180;
          let duckSpeed = (tau * 1.1) % 4.0;
          let groupX = 140 + duckSpeed * 180;

          // Mother Duck
          c.save();
          c.translate(groupX, bundY);
          let waddle = Math.sin(tau * 14) * 0.12;
          c.rotate(waddle);
          // Body
          c.fillStyle = '#fffbeb';
          c.beginPath();
          c.ellipse(0, 0, 28, 18, 0, 0, Math.PI * 2);
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 1.8; c.stroke();
          // Head & Beak
          c.beginPath(); c.arc(22, -14, 12, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = '#f59e0b';
          c.beginPath(); c.moveTo(32, -14); c.lineTo(44, -12); c.lineTo(32, -8); c.closePath(); c.fill(); c.stroke();
          // Eye
          c.fillStyle = PAL.ink;
          c.beginPath(); c.arc(26, -16, 2.5, 0, Math.PI * 2); c.fill();
          c.restore();

          // 4 Tiny Baby Ducklings
          for (let d = 1; d <= 4; d++) {
            let bx = groupX - d * 48;
            let babyWaddle = Math.sin(tau * 16 + d) * 0.2;
            c.save();
            c.translate(bx, bundY + 4);
            c.rotate(babyWaddle);
            // Fluffy Yellow Body
            c.fillStyle = '#fde047';
            c.beginPath(); c.ellipse(0, 0, 14, 10, 0, 0, Math.PI * 2); c.fill();
            c.strokeStyle = PAL.ink; c.lineWidth = 1.4; c.stroke();
            // Tiny head & orange beak
            c.beginPath(); c.arc(10, -8, 8, 0, Math.PI * 2); c.fill(); c.stroke();
            c.fillStyle = '#ea580c';
            c.beginPath(); c.moveTo(16, -8); c.lineTo(24, -7); c.lineTo(16, -4); c.closePath(); c.fill(); c.stroke();
            // Big shiny eye
            c.fillStyle = PAL.ink;
            c.beginPath(); c.arc(12, -9, 2, 0, Math.PI * 2); c.fill();
            // Wing flap
            c.strokeStyle = PAL.goldDim;
            c.beginPath(); c.arc(-2, -2, 6, Math.PI, Math.PI * 1.8); c.stroke();
            c.restore();
          }

          c.font = 'bold 13px "Times New Roman", serif';
          c.fillStyle = PAL.green;
          c.fillText('🦆 Pawai Bebek Subak (Pemakan Hama Padi Alami)', cx, bundY + 50);
        }
      },

      // -----------------------------------------------------------------------
      // 4. TARSIUS SI MATA BULAT RAKSASA (CUTE TINY PRIMATE)
      // -----------------------------------------------------------------------
      {
        name: 'Tarsius Spectrum',
        title: 'Tarsius Spectrum',
        subtitle: 'Si Mungil Pemilik Mata Terbesar di Dunia',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;

          // Bamboo stalk
          c.fillStyle = '#ccd5ae';
          c.fillRect(cx - 30, cy - 340, 60, 680);
          c.strokeStyle = PAL.green;
          c.lineWidth = 2.5;
          c.strokeRect(cx - 30, cy - 340, 60, 680);
          // Bamboo rings
          for (let by = cy - 300; by <= cy + 300; by += 130) {
            c.beginPath();
            c.moveTo(cx - 35, by); c.lineTo(cx + 35, by);
            c.lineWidth = 4;
            c.stroke();
          }

          // Tarsius Head Tilt Animation
          let headTilt = Math.sin(tau * 2.2) * 0.14;
          let blink = (Math.sin(tau * 3.5) > 0.92) ? 0.1 : 1.0;

          c.save();
          c.translate(cx + 30, cy);

          // Slender tail wrapping bamboo
          c.strokeStyle = '#a8a29e';
          c.lineWidth = 5;
          c.beginPath();
          c.moveTo(0, 100);
          c.bezierCurveTo(-40, 180, -20, 240, -50, 300);
          c.stroke();
          // Tuft at tail tip
          c.fillStyle = '#78716c';
          c.beginPath(); c.arc(-52, 305, 12, 0, Math.PI * 2); c.fill();

          // Furry Body
          c.fillStyle = '#d6c7b2';
          c.beginPath();
          c.ellipse(0, 60, 60, 80, 0, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = PAL.ink;
          c.lineWidth = 2;
          c.stroke();
          crossHatchShape(c, ctx => ctx.ellipse(0, 60, 60, 80, 0, 0, Math.PI * 2), 6, 'rgba(87,83,78,0.3)', 0.8);

          // Padded fingers clinging to bamboo
          c.fillStyle = '#e7d8c9';
          for (let f = -2; f <= 2; f++) {
            c.beginPath();
            c.ellipse(-45, 40 + f * 14, 12, 5, 0.2, 0, Math.PI * 2);
            c.fill(); c.stroke();
            // Suction pad disc at fingertip
            c.fillStyle = '#f472b6';
            c.beginPath(); c.arc(-55, 40 + f * 14, 5, 0, Math.PI * 2); c.fill();
          }

          // Head with tilt
          c.save();
          c.translate(0, -20);
          c.rotate(headTilt);

          // Giant Translucent Ears
          c.fillStyle = 'rgba(244, 114, 182, 0.35)';
          // Left Ear
          c.beginPath();
          c.ellipse(-75, -45, 35, 55, -0.6, 0, Math.PI * 2);
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 1.8; c.stroke();
          // Right Ear
          c.beginPath();
          c.ellipse(75, -45, 35, 55, 0.6, 0, Math.PI * 2);
          c.fill(); c.stroke();

          // Head Round Base
          c.fillStyle = '#e2d4c0';
          c.beginPath();
          c.ellipse(0, 0, 75, 68, 0, 0, Math.PI * 2);
          c.fill(); c.stroke();

          // CUTE DETAIL: Gigantic Round Amber Glass Eyes
          function drawGiantEye(ex, ey) {
            c.save();
            c.translate(ex, ey);
            c.scale(1, blink);
            // Sclera/Socket
            c.fillStyle = '#1c1917';
            c.beginPath(); c.arc(0, 0, 32, 0, Math.PI * 2); c.fill();
            // Golden Amber Iris
            c.fillStyle = PAL.gold;
            c.beginPath(); c.arc(0, 0, 29, 0, Math.PI * 2); c.fill();
            // Pupil
            c.fillStyle = '#09090b';
            c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill();
            // Shiny highlight spots
            c.fillStyle = PAL.white;
            c.beginPath(); c.arc(-7, -8, 7, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.arc(6, 6, 3, 0, Math.PI * 2); c.fill();
            c.restore();
          }

          drawGiantEye(-34, -4);
          drawGiantEye(34, -4);

          // Tiny cute button nose and smile
          c.fillStyle = '#f472b6';
          c.beginPath();
          c.moveTo(-5, 26); c.lineTo(5, 26); c.lineTo(0, 32); c.closePath();
          c.fill(); c.stroke();
          // Sweet smile
          c.strokeStyle = PAL.ink;
          c.lineWidth = 1.8;
          c.beginPath();
          c.arc(-8, 38, 8, 0.2, Math.PI * 0.7);
          c.arc(8, 38, 8, Math.PI * 0.3, Math.PI * 0.8);
          c.stroke();

          c.restore(); // end head
          c.restore(); // end tarsius

          // Glowing Firefly (Kunang-Kunang) hovering
          let ffx = cx - 180 + Math.sin(tau * 3) * 40;
          let ffy = cy - 80 + Math.cos(tau * 2.5) * 50;
          let ffglow = 0.5 + Math.sin(tau * 6) * 0.4;
          c.save();
          let fgrad = c.createRadialGradient(ffx, ffy, 2, ffx, ffy, 30);
          fgrad.addColorStop(0, 'rgba(250, 204, 21, ' + ffglow + ')');
          fgrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
          c.fillStyle = fgrad;
          c.beginPath(); c.arc(ffx, ffy, 30, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#fef08a';
          c.beginPath(); c.arc(ffx, ffy, 5, 0, Math.PI * 2); c.fill();
          c.font = 'italic 11px "Times New Roman", serif';
          c.fillStyle = PAL.goldDim;
          c.fillText('Kunang-Kunang Rimba', ffx, ffy - 16);
          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 5. IBU & BAYI ORANGUTAN (SWEET HEARTWARMING EMBRACE)
      // -----------------------------------------------------------------------
      {
        name: 'Orangutan & Bayi',
        title: 'Pongo Pygmaeus',
        subtitle: 'Pelukan Hangat Mama & Bayi di Kanopi Hujan',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;

          // Ancient Tree Branch
          c.fillStyle = '#78350f';
          c.beginPath();
          c.moveTo(60, cy + 180);
          c.bezierCurveTo(cx - 100, cy + 140, cx + 100, cy + 190, W - 60, cy + 150);
          c.lineTo(W - 60, cy + 240);
          c.bezierCurveTo(cx + 100, cy + 270, cx - 100, cy + 220, 60, cy + 260);
          c.closePath();
          c.fill();
          c.strokeStyle = PAL.ink; c.lineWidth = 2.5; c.stroke();

          // Wild Pink Orchids on tree
          c.fillStyle = PAL.pink;
          for (let ox = 120; ox <= 240; ox += 50) {
            c.beginPath();
            c.arc(ox, cy + 150, 14, 0, Math.PI * 2);
            c.fill(); c.stroke();
            c.fillStyle = '#fbbf24';
            c.beginPath(); c.arc(ox, cy + 150, 5, 0, Math.PI * 2); c.fill();
          }

          // Gentle breathing motion
          let breath = Math.sin(tau * 2.5) * 4;

          // MAMA ORANGUTAN
          c.save();
          c.translate(cx, cy + breath);

          // Heavy Fur Body
          c.fillStyle = '#b45309';
          c.beginPath();
          c.ellipse(0, 40, 150, 130, 0, 0, Math.PI * 2);
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 2.2; c.stroke();
          crossHatchShape(c, ctx => ctx.ellipse(0, 40, 150, 130, 0, 0, Math.PI * 2), 6, 'rgba(67,20,7,0.35)', 1.0);

          // Mama Head
          c.fillStyle = '#92400e';
          c.beginPath(); c.ellipse(0, -90, 85, 75, 0, 0, Math.PI * 2); c.fill(); c.stroke();
          // Cheek Flanges (Pipi lebar)
          c.fillStyle = '#78350f';
          c.beginPath(); c.ellipse(-78, -90, 22, 50, -0.2, 0, Math.PI * 2); c.fill(); c.stroke();
          c.beginPath(); c.ellipse(78, -90, 22, 50, 0.2, 0, Math.PI * 2); c.fill(); c.stroke();

          // Mama Muzzle & Kind Eyes
          c.fillStyle = '#fde68a';
          c.beginPath(); c.ellipse(0, -75, 45, 38, 0, 0, Math.PI * 2); c.fill(); c.stroke();
          // Kind gentle eyes
          c.fillStyle = PAL.ink;
          c.beginPath(); c.arc(-22, -100, 5, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(22, -100, 5, 0, Math.PI * 2); c.fill();
          // Nostrils & loving smile
          c.beginPath(); c.arc(-7, -78, 3, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(7, -78, 3, 0, Math.PI * 2); c.fill();
          c.strokeStyle = PAL.ink; c.lineWidth = 2;
          c.beginPath(); c.arc(0, -64, 18, 0.2, Math.PI - 0.2); c.stroke();

          // Mama Large Arm Hugging Baby
          c.fillStyle = '#92400e';
          c.beginPath();
          c.bezierCurveTo(-140, 0, -100, 110, 0, 110);
          c.bezierCurveTo(60, 110, 90, 60, 40, 30);
          c.bezierCurveTo(0, 40, -80, 20, -140, 0);
          c.fill(); c.stroke();

          // CUTE DETAIL: BABY ORANGUTAN CLINGING TO MAMA'S CHEST
          let babyY = 30 + Math.sin(tau * 4) * 3;
          let babyArmReach = Math.sin(tau * 3) * 10;
          c.save();
          c.translate(20, babyY);

          // Baby fluffy body
          c.fillStyle = '#d97706';
          c.beginPath(); c.ellipse(0, 10, 45, 40, 0, 0, Math.PI * 2); c.fill(); c.stroke();

          // Baby Head with fuzzy tuft of hair standing up!
          c.beginPath(); c.ellipse(0, -40, 36, 32, 0, 0, Math.PI * 2); c.fill(); c.stroke();
          // Hair tuft
          c.strokeStyle = '#d97706'; c.lineWidth = 3;
          for (let h = -12; h <= 12; h += 4) {
            c.beginPath(); c.moveTo(h, -70); c.lineTo(h * 1.5, -88); c.stroke();
          }

          // Baby Face & Giant Curious Eyes
          c.fillStyle = '#fef3c7';
          c.beginPath(); c.ellipse(0, -35, 26, 22, 0, 0, Math.PI * 2); c.fill(); c.stroke();
          // Big innocent eyes
          c.fillStyle = '#0f172a';
          c.beginPath(); c.arc(-10, -42, 6, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(10, -42, 6, 0, Math.PI * 2); c.fill();
          c.fillStyle = PAL.white;
          c.beginPath(); c.arc(-8, -44, 2, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(12, -44, 2, 0, Math.PI * 2); c.fill();

          // Baby reaching out arm holding a tiny wild mangosteen
          c.fillStyle = '#b45309';
          c.beginPath();
          c.moveTo(25, 0); c.lineTo(55 + babyArmReach, -15); c.lineTo(58 + babyArmReach, -5); c.lineTo(25, 12);
          c.closePath(); c.fill(); c.stroke();
          // Purple fruit
          c.fillStyle = '#7e22ce';
          c.beginPath(); c.arc(65 + babyArmReach, -12, 10, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = PAL.greenLight;
          c.beginPath(); c.arc(65 + babyArmReach, -20, 4, 0, Math.PI * 2); c.fill();

          c.restore(); // end baby
          c.restore(); // end mama
        }
      },

      // -----------------------------------------------------------------------
      // 6. NAGA KOMODO SI SANTAI (BASKING DRAGON & BUTTERFLY)
      // -----------------------------------------------------------------------
      {
        name: 'Komodo Si Santai',
        title: 'Varanus Komodoensis',
        subtitle: 'Kadal Purba yang Hobi Berjemur di Pasir Merah Muda',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 20;

          // Pink Beach & Turquoise Waves
          c.fillStyle = '#e0f2fe';
          c.fillRect(60, cy - 200, W - 120, 180);
          c.fillStyle = '#fce7f3'; // Pink sand
          c.fillRect(60, cy - 20, W - 120, 360);

          // Gentle animated sea foam
          c.strokeStyle = PAL.white;
          c.lineWidth = 3;
          for (let wave = 0; wave < 3; wave++) {
            let wx = (tau * 40 + wave * 90) % 270;
            c.beginPath();
            c.moveTo(60, cy - 20 + Math.sin(wx * 0.05) * 8);
            c.lineTo(W - 60, cy - 20 + Math.cos(wx * 0.05) * 8);
            c.stroke();
          }

          // KOMODO SLEEPY BASKING POSE
          c.save();
          c.translate(cx, cy + 90);

          // Muscular Tail Wiggling gently
          let tailWiggle = Math.sin(tau * 3) * 16;
          c.strokeStyle = '#57534e';
          c.lineWidth = 32;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(-80, 20);
          c.bezierCurveTo(-180, 20, -220, 80 + tailWiggle, -290, 120 + tailWiggle);
          c.stroke();

          // Body
          c.fillStyle = '#78716c';
          c.beginPath();
          c.ellipse(0, 0, 140, 55, -0.05, 0, Math.PI * 2);
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 2.2; c.stroke();
          crossHatchShape(c, ctx => ctx.ellipse(0, 0, 140, 55, -0.05, 0, Math.PI * 2), 6, 'rgba(28,25,23,0.3)', 0.9);

          // Clawed Legs resting on warm sand
          c.fillStyle = '#57534e';
          c.beginPath();
          c.ellipse(90, 35, 30, 18, 0.4, 0, Math.PI * 2);
          c.fill(); c.stroke();
          for (let cl = -2; cl <= 2; cl++) {
            c.strokeStyle = PAL.ink; c.lineWidth = 2;
            c.beginPath(); c.moveTo(105 + cl * 6, 45); c.lineTo(112 + cl * 7, 54); c.stroke();
          }

          // Head resting low (happy relaxed posture)
          c.fillStyle = '#8a837b';
          c.beginPath();
          c.moveTo(110, -10);
          c.bezierCurveTo(160, -20, 220, 0, 240, 25);
          c.bezierCurveTo(210, 45, 140, 40, 110, 20);
          c.closePath();
          c.fill(); c.stroke();

          // Sleepy Smiling Eyelid (Half closed / blinking)
          let eyeBlink = Math.sin(tau * 1.5) > 0.6 ? 0.2 : 0.8;
          c.fillStyle = '#1c1917';
          c.beginPath(); c.arc(175, 4, 8 * eyeBlink, 0, Math.PI); c.stroke();
          c.fillStyle = PAL.gold;
          c.beginPath(); c.arc(175, 2, 4 * eyeBlink, 0, Math.PI); c.fill();

          // CUTE DETAIL: PLAYFUL FORKED TONGUE FLICKING OUT
          let tongueFlick = Math.sin(tau * 6);
          if (tongueFlick > 0.2) {
            c.strokeStyle = '#facc15'; // Bright yellow tongue
            c.lineWidth = 4;
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(240, 24);
            c.lineTo(275, 24);
            c.lineTo(290, 16);
            c.moveTo(275, 24);
            c.lineTo(290, 32);
            c.stroke();
          }

          // CUTE DETAIL: Tropical Butterfly Perching on Snout
          let bfx = 244, bfy = 4;
          let wingFlap = Math.abs(Math.sin(tau * 8));
          c.save();
          c.translate(bfx, bfy);
          c.fillStyle = PAL.seaCyan;
          c.beginPath();
          c.ellipse(-10 * wingFlap, -14, 12 * wingFlap, 18, -0.4, 0, Math.PI * 2);
          c.fill(); c.stroke();
          c.beginPath();
          c.ellipse(10 * wingFlap, -14, 12 * wingFlap, 18, 0.4, 0, Math.PI * 2);
          c.fill(); c.stroke();
          c.strokeStyle = PAL.ink; c.lineWidth = 1;
          c.beginPath(); c.moveTo(0, -10); c.lineTo(-4, -22); c.moveTo(0, -10); c.lineTo(4, -22); c.stroke();
          c.restore();

          c.restore(); // end komodo
        }
      },

      // -----------------------------------------------------------------------
      // 7. RAFFLESIA & SANG KANCIL (PEEK-A-BOO IN RAINFOREST)
      // -----------------------------------------------------------------------
      {
        name: 'Rafflesia & Sang Kancil',
        title: 'Rafflesia Arnoldii & Sang Kancil',
        subtitle: 'Si Bunga Raksasa & Cerdik Pemalu di Balik Kelopak',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 20;

          // Jungle mossy background
          c.fillStyle = '#14532d';
          for (let f = 0; f < 8; f++) {
            c.beginPath();
            c.arc(cx - 300 + f * 90, cy + 180, 50, Math.PI, Math.PI * 2);
            c.fill();
          }

          // CUTE DETAIL: SANG KANCIL (MOUSE DEER) PEEKING OUT FIRST
          let peek = Math.sin(tau * 2) * 15;
          c.save();
          c.translate(cx - 10, cy - 130 + peek);

          // Delicate Ears twitching
          let earTwitch = Math.sin(tau * 7) * 0.15;
          c.fillStyle = '#9a3412';
          c.beginPath(); c.ellipse(-42, -50, 12, 28, -0.5 + earTwitch, 0, Math.PI * 2); c.fill(); c.stroke();
          c.beginPath(); c.ellipse(42, -50, 12, 28, 0.5 - earTwitch, 0, Math.PI * 2); c.fill(); c.stroke();

          // Cute Slender Head
          c.fillStyle = '#c2410c';
          c.beginPath();
          c.ellipse(0, 0, 48, 55, 0, 0, Math.PI * 2);
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 2; c.stroke();

          // White Chevron Throat Stripes (Iconic Kancil marking)
          c.fillStyle = PAL.white;
          c.beginPath();
          c.moveTo(-18, 10); c.lineTo(0, 35); c.lineTo(18, 10); c.lineTo(0, 20); c.closePath();
          c.fill();

          // Giant Shiny Doe Eyes
          c.fillStyle = '#0f172a';
          c.beginPath(); c.arc(-26, -10, 12, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(26, -10, 12, 0, Math.PI * 2); c.fill();
          c.fillStyle = PAL.white;
          c.beginPath(); c.arc(-23, -13, 4, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(29, -13, 4, 0, Math.PI * 2); c.fill();

          // Tiny twitching nose
          c.fillStyle = '#1c1917';
          c.beginPath(); c.ellipse(0, 22, 7, 5, 0, 0, Math.PI * 2); c.fill();

          c.restore(); // end kancil

          // GIANT RAFFLESIA ARNOLDII FLOWER (IN FOREGROUND)
          c.save();
          c.translate(cx, cy + 30);

          // 5 Giant Petals
          for (let p = 0; p < 5; p++) {
            let ang = (p * Math.PI * 2) / 5 - Math.PI * 0.5;
            let px = Math.cos(ang) * 140;
            let py = Math.sin(ang) * 130;

            c.save();
            c.translate(px, py);
            c.rotate(ang + Math.PI * 0.5);

            // Petal fleshy curve
            c.fillStyle = '#dc2626';
            c.beginPath();
            c.ellipse(0, 0, 75, 90, 0, 0, Math.PI * 2);
            c.fill();
            c.strokeStyle = PAL.ink; c.lineWidth = 2.4; c.stroke();

            // Iconic White Raised Warty Spots
            c.fillStyle = '#fef08a';
            for (let dot = 0; dot < 10; dot++) {
              let dx = (dot % 3 - 1) * 32;
              let dy = (Math.floor(dot / 3) - 1) * 35;
              c.beginPath(); c.arc(dx, dy, 7 + (dot % 3) * 2, 0, Math.PI * 2); c.fill();
              c.strokeStyle = 'rgba(185,28,28,0.6)'; c.lineWidth = 1.2; c.stroke();
            }
            c.restore();
          }

          // Central Rim & Deep Corona Bowl
          c.fillStyle = '#991b1b';
          c.beginPath(); c.arc(0, 0, 85, 0, Math.PI * 2); c.fill();
          c.strokeStyle = PAL.ink; c.lineWidth = 3; c.stroke();

          // Central Disc Spikes (Prosesi)
          c.fillStyle = '#450a0a';
          c.beginPath(); c.arc(0, 0, 50, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#fde047';
          for (let s = 0; s < 12; s++) {
            let sa = (s * Math.PI * 2) / 12;
            c.beginPath(); c.arc(Math.cos(sa) * 30, Math.sin(sa) * 30, 4, 0, Math.PI * 2); c.fill();
          }

          c.restore(); // end rafflesia
        }
      },

      // -----------------------------------------------------------------------
      // 8. BOROBUDUR & DHYANI BUDDHA SENYUM DAMAI
      // -----------------------------------------------------------------------
      {
        name: 'Borobudur & Dhyani Buddha',
        title: 'Candi Borobudur Agung',
        subtitle: 'Senyum Damai Seribu Stupa & Kamboja Merekah',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;

          // Misty Menoreh Hills Silhouette
          c.fillStyle = 'rgba(87, 83, 78, 0.2)';
          c.beginPath();
          c.moveTo(60, cy - 60);
          c.bezierCurveTo(cx - 150, cy - 180, cx + 100, cy - 220, W - 60, cy - 120);
          c.lineTo(W - 60, cy + 300);
          c.lineTo(60, cy + 300);
          c.closePath();
          c.fill();

          // Borobudur Terrace Base (Relief stone blocks)
          c.fillStyle = '#57534e';
          c.fillRect(cx - 320, cy + 140, 640, 140);
          c.strokeStyle = PAL.ink; c.lineWidth = 2.5;
          c.strokeRect(cx - 320, cy + 140, 640, 140);

          // Side stupas
          function drawSideStupa(sx, sy, scale) {
            c.save();
            c.translate(sx, sy);
            c.scale(scale, scale);
            c.fillStyle = '#78716c';
            c.beginPath();
            c.arc(0, 0, 50, Math.PI, Math.PI * 2);
            c.closePath(); c.fill(); c.stroke();
            // Spire
            c.fillRect(-4, -80, 8, 30);
            c.strokeRect(-4, -80, 8, 30);
            c.restore();
          }
          drawSideStupa(cx - 220, cy + 140, 0.85);
          drawSideStupa(cx + 220, cy + 140, 0.85);

          // Central Grand Open Stupa (Cutaway revealing Dhyani Buddha)
          c.save();
          c.translate(cx, cy + 60);

          // Stupa Bell Shape
          c.fillStyle = 'rgba(120, 113, 108, 0.85)';
          c.beginPath();
          c.arc(0, 0, 130, Math.PI, Math.PI * 2);
          c.lineTo(130, 80); c.lineTo(-130, 80);
          c.closePath();
          c.fill(); c.stroke();

          // Cutaway Open Window
          c.fillStyle = '#292524';
          c.beginPath();
          c.ellipse(0, 10, 85, 95, 0, 0, Math.PI * 2);
          c.fill(); c.stroke();

          // SEATED DHYANI BUDDHA WITH SERENE GENTLE SMILE
          let halo = c.createRadialGradient(0, -30, 10, 0, -30, 70);
          halo.addColorStop(0, 'rgba(253, 224, 71, 0.5)');
          halo.addColorStop(1, 'rgba(253, 224, 71, 0)');
          c.fillStyle = halo;
          c.beginPath(); c.arc(0, -30, 70, 0, Math.PI * 2); c.fill();

          // Head & Ushnisha
          c.fillStyle = '#e7e5e4';
          c.beginPath(); c.arc(0, -35, 26, 0, Math.PI * 2); c.fill(); c.stroke();
          c.beginPath(); c.arc(0, -62, 10, 0, Math.PI * 2); c.fill(); c.stroke();

          // Peaceful Downcast Eyes & Serene Smile
          c.strokeStyle = PAL.ink; c.lineWidth = 1.8;
          c.beginPath(); c.arc(-9, -35, 6, 0.2, Math.PI - 0.2); c.stroke();
          c.beginPath(); c.arc(9, -35, 6, 0.2, Math.PI - 0.2); c.stroke();
          c.beginPath(); c.arc(0, -22, 11, 0.3, Math.PI - 0.3); c.stroke();

          // Meditating Torso & Folded Lotus Legs
          c.beginPath();
          c.ellipse(0, 20, 48, 38, 0, 0, Math.PI * 2);
          c.fill(); c.stroke();

          // Stupa Spire (Yasti)
          c.fillStyle = '#57534e';
          c.fillRect(-8, -190, 16, 60);
          c.strokeRect(-8, -190, 16, 60);

          // CUTE DETAIL: Java Sparrow (Gelatik Jawa) Perched on Spire Top
          c.save();
          c.translate(14, -190);
          c.fillStyle = '#475569';
          c.beginPath(); c.ellipse(0, 0, 14, 9, -0.4, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = '#ef4444';
          c.beginPath(); c.moveTo(10, -3); c.lineTo(19, -1); c.lineTo(10, 3); c.closePath(); c.fill();
          c.fillStyle = PAL.white;
          c.beginPath(); c.arc(4, -2, 4, 0, Math.PI * 2); c.fill();
          c.restore();

          c.restore(); // end stupa

          // Floating Pink Frangipani (Kamboja) Petals Drifting Softly
          for (let f = 0; f < 6; f++) {
            let fAge = (tau * 0.7 + f * 0.9) % 4.0;
            let fx = cx - 200 + f * 70 + Math.sin(fAge * 2) * 30;
            let fy = cy - 180 + fAge * 90;
            c.save();
            c.translate(fx, fy);
            c.rotate(fAge * 1.5);
            c.fillStyle = '#fce7f3';
            for (let p = 0; p < 5; p++) {
              let pa = (p * Math.PI * 2) / 5;
              c.beginPath();
              c.ellipse(Math.cos(pa) * 8, Math.sin(pa) * 8, 4, 8, pa, 0, Math.PI * 2);
              c.fill();
            }
            c.fillStyle = '#facc15';
            c.beginPath(); c.arc(0, 0, 3, 0, Math.PI * 2); c.fill();
            c.restore();
          }
        }
      },

      // -----------------------------------------------------------------------
      // 9. SEKUNAR PHINISI & PAUS PENYEMBUR HATI (RAJA AMPAT)
      // -----------------------------------------------------------------------
      {
        name: 'Phinisi & Paus Ramah',
        title: 'Sekunar Phinisi di Raja Ampat',
        subtitle: 'Menjelajah Labirin Karst Bersama Sahabat Samudra',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;

          // Raja Ampat Mushroom Karst Islands
          c.fillStyle = '#15803d';
          c.beginPath();
          c.ellipse(cx - 240, cy - 120, 80, 50, 0, 0, Math.PI * 2);
          c.ellipse(cx + 240, cy - 90, 95, 60, 0, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = '#78716c';
          c.fillRect(cx - 270, cy - 90, 60, 90);
          c.fillRect(cx + 210, cy - 60, 60, 80);

          // Gentle Rhythmic Ocean Waves
          c.fillStyle = '#bae6fd';
          c.fillRect(60, cy + 40, W - 120, 280);
          c.strokeStyle = '#0284c7';
          c.lineWidth = 2.5;
          for (let w = 0; w < 4; w++) {
            c.beginPath();
            c.moveTo(60, cy + 80 + w * 50);
            for (let x = 60; x <= W - 60; x += 30) {
              c.lineTo(x, cy + 80 + w * 50 + Math.sin((x + tau * 60) * 0.03) * 6);
            }
            c.stroke();
          }

          // TRADITIONAL PHINISI SCHOONER BOBBING ON WAVES
          let bob = Math.sin(tau * 2.8) * 6;
          let pitch = Math.cos(tau * 2.8) * 0.05;

          c.save();
          c.translate(cx - 40, cy + 50 + bob);
          c.rotate(pitch);

          // Hull (Kayu Ulin/Besi)
          c.fillStyle = '#451a03';
          c.beginPath();
          c.moveTo(-130, 0);
          c.bezierCurveTo(-90, 45, 80, 45, 140, -10);
          c.lineTo(160, -30);
          c.lineTo(110, -5);
          c.lineTo(-120, -5);
          c.closePath();
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 2.4; c.stroke();

          // 2 Tall Masts
          c.strokeStyle = '#78350f'; c.lineWidth = 4;
          c.beginPath(); c.moveTo(-40, 0); c.lineTo(-40, -180); c.stroke();
          c.beginPath(); c.moveTo(40, 0); c.lineTo(40, -195); c.stroke();

          // 7 Billowing White Canvas Sails
          c.fillStyle = '#fffbeb';
          function drawSail(x0, y0, x1, y1, x2, y2) {
            c.beginPath();
            c.moveTo(x0, y0);
            c.quadraticCurveTo(x1 + 15, (y0 + y1) / 2, x1, y1);
            c.lineTo(x2, y2);
            c.closePath();
            c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 1.6; c.stroke();
          }
          drawSail(-40, -170, 20, -120, -40, -50);
          drawSail(40, -185, 100, -135, 40, -60);
          drawSail(40, -180, 140, -30, 40, -30);
          drawSail(40, -130, 155, -30, 70, -30);

          c.restore(); // end phinisi

          // CUTE DETAIL: FRIENDLY HUMPBACK WHALE SPOUTING HEART WATER
          let whaleX = cx + 220, whaleY = cy + 180 + Math.sin(tau * 2) * 8;
          c.save();
          c.translate(whaleX, whaleY);

          // Whale Body
          c.fillStyle = '#1e293b';
          c.beginPath();
          c.ellipse(0, 0, 70, 35, 0.1, 0, Math.PI * 2);
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 2; c.stroke();
          c.fillStyle = '#f8fafc';
          c.beginPath();
          c.ellipse(-10, 15, 45, 18, 0.1, 0, Math.PI * 2);
          c.fill();

          // Happy Curved Eye & Smile
          c.strokeStyle = PAL.ink; c.lineWidth = 2;
          c.beginPath(); c.arc(-35, -4, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
          c.beginPath(); c.arc(-42, 10, 10, 0.2, Math.PI * 0.8); c.stroke();

          // Heart-Shaped Spouting Water!
          c.strokeStyle = PAL.seaCyan; c.lineWidth = 2.5;
          c.beginPath();
          c.bezierCurveTo(-15, -35, -40, -70, -20, -85);
          c.bezierCurveTo(-5, -75, -15, -45, -15, -35);
          c.bezierCurveTo(-15, -35, 10, -70, -10, -85);
          c.stroke();
          c.fillStyle = '#f472b6';
          c.beginPath(); c.arc(-15, -92, 6, 0, Math.PI * 2); c.fill();

          c.restore(); // end whale

          // Sea Turtle (Penyu) paddling below
          let tx = cx - 180 + Math.sin(tau * 1.5) * 30;
          let ty = cy + 240;
          c.save();
          c.translate(tx, ty);
          c.fillStyle = '#065f46';
          c.beginPath(); c.ellipse(0, 0, 28, 22, 0.3, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = '#047857';
          c.beginPath(); c.ellipse(-20, -14, 18, 8, -0.6, 0, Math.PI * 2); c.fill(); c.stroke();
          c.beginPath(); c.ellipse(20, 14, 18, 8, 0.6, 0, Math.PI * 2); c.fill(); c.stroke();
          c.restore();
        }
      },

      // -----------------------------------------------------------------------
      // 10. WAYANG GATOTKACA IMUT & BATIK MEGA MENDUNG
      // -----------------------------------------------------------------------
      {
        name: 'Gatotkaca & Batik',
        title: 'Satria Gatotkaca & Mega Mendung',
        subtitle: 'Otot Kawat, Tulang Besi, Hati yang Periang',
        dur: 5.5,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;

          // Mega Mendung Swirling Clouds in Background
          for (let row = -2; row <= 2; row++) {
            let my = cy + row * 110;
            let mShift = (tau * 30 + row * 80) % 360;
            for (let mx = -100; mx <= W + 100; mx += 260) {
              let px = mx + mShift;
              let blues = ['#1e3a8a', '#2563eb', '#60a5fa', '#bfdbfe'];
              for (let b = 0; b < 4; b++) {
                c.fillStyle = blues[b];
                c.beginPath();
                c.moveTo(px - 90 + b * 15, my);
                c.bezierCurveTo(px - 50, my - 50 + b * 10, px + 50, my - 50 + b * 10, px + 90 - b * 15, my);
                c.bezierCurveTo(px + 40, my + 30 - b * 6, px - 40, my + 30 - b * 6, px - 90 + b * 15, my);
                c.fill();
              }
            }
          }

          // CUTE FLYING GATOTKACA (CHIBI-CLASSICAL WAYANG STYLE)
          let flyX = cx + Math.sin(tau * 3) * 35;
          let flyY = cy + Math.cos(tau * 2.5) * 20;

          c.save();
          c.translate(flyX, flyY);
          c.rotate(0.12);

          // Golden Wing Cloak (Badhong)
          c.fillStyle = PAL.gold;
          c.beginPath();
          c.moveTo(-70, 0);
          c.bezierCurveTo(-140, -60, -160, 20, -80, 50);
          c.closePath();
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 2; c.stroke();
          c.strokeStyle = PAL.goldDim;
          for (let w = 0; w < 4; w++) {
            c.beginPath(); c.arc(-110 + w * 10, 0, 15, 0, Math.PI); c.stroke();
          }

          // Body with Antakusuma Vest
          c.fillStyle = '#1e1b4b';
          c.beginPath();
          c.ellipse(0, 15, 36, 45, 0, 0, Math.PI * 2);
          c.fill(); c.stroke();
          c.fillStyle = PAL.gold;
          c.beginPath(); c.arc(0, 8, 12, 0, Math.PI * 2); c.fill();

          // Chibi Head & Golden Crown (Makuta Kasatriyan)
          c.fillStyle = '#fbcfe8';
          c.beginPath(); c.arc(0, -45, 34, 0, Math.PI * 2); c.fill(); c.stroke();

          // Crown
          c.fillStyle = PAL.gold;
          c.beginPath();
          c.moveTo(-32, -60);
          c.lineTo(0, -110);
          c.lineTo(32, -60);
          c.closePath();
          c.fill(); c.stroke();

          // Bold Cute Wayang Eyes, Proud Mustache & Grin
          c.fillStyle = PAL.ink;
          c.beginPath(); c.ellipse(-12, -48, 6, 8, -0.2, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.ellipse(12, -48, 6, 8, 0.2, 0, Math.PI * 2); c.fill();
          // Curled Mustache
          c.strokeStyle = PAL.ink; c.lineWidth = 3;
          c.beginPath();
          c.moveTo(-16, -32); c.bezierCurveTo(-8, -36, 0, -32, 0, -32);
          c.bezierCurveTo(0, -32, 8, -36, 16, -32);
          c.stroke();
          // Cheerful smile
          c.lineWidth = 2;
          c.beginPath(); c.arc(0, -28, 10, 0.2, Math.PI - 0.2); c.stroke();

          // Flying Fist Punch Forward!
          c.fillStyle = '#fbcfe8';
          c.beginPath(); c.arc(55, -20, 14, 0, Math.PI * 2); c.fill(); c.stroke();
          // Red sash ribbon (Sampur) streaming behind
          c.strokeStyle = PAL.red; c.lineWidth = 6;
          c.beginPath();
          c.moveTo(-30, 20);
          c.bezierCurveTo(-80, 50, -120, 0, -180, 40);
          c.stroke();

          c.restore(); // end gatotkaca
        }
      },

      // -----------------------------------------------------------------------
      // 11. GARUDA & SANG SAKA MERAH PUTIH — PESTA NUSANTARA (GRAND FINALE)
      // -----------------------------------------------------------------------
      {
        name: 'Garuda & Merah Putih',
        title: 'Indonesia Pusaka Merdeka',
        subtitle: 'Bhinneka Tunggal Ika: Berbeda Namun Tetap Satu Jua',
        dur: 7.0,
        draw(c, tau) {
          let cx = W / 2, cy = H / 2 - 30;

          // Sang Saka Merah Putih Billowing Grandly Across Sky
          let flagW = 560, flagH = 260;
          let fx0 = cx - flagW / 2, fy0 = cy - 260;

          c.save();
          // Cloth wave physics
          for (let y = 0; y < flagH; y += 10) {
            let isRed = (y < flagH / 2);
            c.fillStyle = isRed ? PAL.red : PAL.white;
            c.beginPath();
            c.moveTo(fx0, fy0 + y);
            for (let x = 0; x <= flagW; x += 20) {
              let wave = Math.sin((x + tau * 140) * 0.015) * 16;
              c.lineTo(fx0 + x, fy0 + y + wave);
            }
            c.lineTo(fx0 + flagW, fy0 + y + 10);
            c.lineTo(fx0, fy0 + y + 10);
            c.closePath();
            c.fill();
          }
          c.strokeStyle = PAL.ink; c.lineWidth = 2.5;
          c.strokeRect(fx0, fy0, flagW, flagH);
          c.restore();

          // MAJESTIC YET ENDEARING GARUDA PANCASILA
          c.save();
          c.translate(cx, cy + 90);

          // Golden Wings Outspread (17 Feathers on each side)
          c.fillStyle = PAL.gold;
          c.strokeStyle = PAL.ink; c.lineWidth = 2;

          function drawWing(flip) {
            c.save();
            c.scale(flip, 1);
            c.beginPath();
            c.moveTo(20, -60);
            c.bezierCurveTo(120, -160, 220, -100, 260, 0);
            c.bezierCurveTo(200, 40, 100, 40, 20, 0);
            c.closePath();
            c.fill(); c.stroke();
            // 17 Feathers
            c.strokeStyle = PAL.goldDim;
            for (let f = 1; f <= 17; f++) {
              let fa = f / 17;
              c.beginPath();
              c.moveTo(30 + fa * 80, -40 + fa * 20);
              c.lineTo(60 + fa * 180, -70 + fa * 70);
              c.stroke();
            }
            c.restore();
          }
          drawWing(1);
          drawWing(-1);

          // 8 Tail Feathers
          c.fillStyle = PAL.gold;
          c.beginPath();
          c.moveTo(-40, 60); c.lineTo(0, 170); c.lineTo(40, 60);
          c.closePath(); c.fill(); c.stroke();

          // Pancasila Shield (Perisai 5 Sila)
          c.fillStyle = '#fffdfa';
          c.beginPath();
          c.moveTo(-50, -40); c.lineTo(50, -40);
          c.lineTo(45, 30); c.lineTo(0, 65); c.lineTo(-45, 30);
          c.closePath();
          c.fill(); c.strokeStyle = PAL.ink; c.lineWidth = 3; c.stroke();
          // Dividing line
          c.strokeStyle = PAL.ink; c.lineWidth = 2;
          c.beginPath(); c.moveTo(0, -40); c.lineTo(0, 65); c.stroke();
          c.beginPath(); c.moveTo(-48, 0); c.lineTo(48, 0); c.stroke();
          // Central Golden Star
          c.fillStyle = PAL.gold;
          c.beginPath(); c.arc(0, 0, 14, 0, Math.PI * 2); c.fill();

          // Garuda Golden Head & Proud Beak
          c.fillStyle = PAL.gold;
          c.beginPath(); c.arc(0, -75, 26, 0, Math.PI * 2); c.fill(); c.stroke();
          // Crown crest (Jambul)
          c.beginPath();
          c.moveTo(-10, -98); c.lineTo(0, -118); c.lineTo(10, -98); c.closePath();
          c.fill(); c.stroke();
          // Proud curved beak
          c.fillStyle = '#f59e0b';
          c.beginPath();
          c.moveTo(12, -75); c.lineTo(34, -70); c.lineTo(12, -62); c.closePath();
          c.fill(); c.stroke();
          // Sharp proud eye with warm spark
          c.fillStyle = PAL.ink;
          c.beginPath(); c.arc(6, -80, 4.5, 0, Math.PI * 2); c.fill();
          c.fillStyle = PAL.white;
          c.beginPath(); c.arc(7, -81, 1.8, 0, Math.PI * 2); c.fill();

          // Scroll (Pita Semboyan: BHINNEKA TUNGGAL IKA)
          c.fillStyle = PAL.white;
          c.fillRect(-150, 95, 300, 32);
          c.strokeStyle = PAL.ink; c.lineWidth = 2.2;
          c.strokeRect(-150, 95, 300, 32);
          c.font = 'bold 15px "Times New Roman", serif';
          c.fillStyle = PAL.ink;
          c.textAlign = 'center';
          c.fillText('BHINNEKA TUNGGAL IKA', 0, 117);

          c.restore(); // end garuda

          // CUTE CELEBRATION: CASCADING JASMINE (MELATI PUTIH) CONFETTI PETALS
          for (let m = 0; m < 20; m++) {
            let mAge = (tau * 0.9 + m * 0.4) % 3.0;
            let mx = 80 + (m * 47) % (W - 160) + Math.sin(mAge * 3 + m) * 20;
            let my = 100 + mAge * 480;
            c.save();
            c.translate(mx, my);
            c.rotate(mAge * 2 + m);
            c.fillStyle = '#ffffff';
            for (let p = 0; p < 5; p++) {
              let pa = (p * Math.PI * 2) / 5;
              c.beginPath();
              c.ellipse(Math.cos(pa) * 6, Math.sin(pa) * 6, 3, 7, pa, 0, Math.PI * 2);
              c.fill();
            }
            c.fillStyle = '#facc15';
            c.beginPath(); c.arc(0, 0, 2.5, 0, Math.PI * 2); c.fill();
            c.restore();
          }

          // TikTok Call to Action Love Badge
          c.fillStyle = PAL.red;
          c.beginPath(); c.arc(cx - 140, H - 240, 14, 0, Math.PI * 2); c.fill();
          c.font = 'bold 14px "Times New Roman", serif';
          c.fillStyle = PAL.white;
          c.fillText('♥', cx - 140, H - 235);
          c.fillStyle = PAL.ink;
          c.font = 'bold 14px "Times New Roman", serif';
          c.textAlign = 'left';
          c.fillText('Bagikan Cinta untuk Indonesia 🇮🇩', cx - 115, H - 235);
        }
      }
    ];

    // Compute scene timeline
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

      ctx.clearRect(0, 0, W, H);
      // 1. Layered Background
      drawLayeredBackground(ctx, t, activeScene.title, activeScene.subtitle, activeIndex, SCENES.length);
      // 2. Active Scene Art
      activeScene.draw(ctx, localT);
    }

    // =========================================================================
    // WEB AUDIO API GAMELAN SYNTHESIS (UPBEAT TIKTOK TEMPO)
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
      gain.gain.setValueAtTime(0.75, time);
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
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    }

    function playChime(ac, dest, time, freq) {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.18, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.2);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + 1.25);
    }

    function scheduleScore(ac, t0, dest) {
      for (let sc of SCENES) {
        playGong(ac, dest, t0 + sc.start, 55);
        playGong(ac, dest, t0 + sc.start + 0.05, 110);
        playChime(ac, dest, t0 + sc.start, 880);
      }
      const slendro = [261.6, 293.7, 329.6, 392.0, 440.0, 523.2];
      for (let sec = 0; sec < TOTAL_DURATION; sec += 0.32) {
        let note = slendro[Math.floor(sec * 4.2) % slendro.length];
        playBonang(ac, dest, t0 + sec, note, 0.45);
        if (Math.floor(sec * 3.1) % 5 === 0) {
          playChime(ac, dest, t0 + sec, note * 2);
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
      g.fillStyle = '#141414';
      g.fillRect(0, 0, sheet.width, sheet.height);
      g.font = '12px ui-monospace, Menlo, monospace';
      g.fillStyle = '#e6e6e6';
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

fs.writeFileSync('indonesia_tiktok.html', html, 'utf8');
console.log('Successfully generated pure procedural 9:16 TikTok film: indonesia_tiktok.html');

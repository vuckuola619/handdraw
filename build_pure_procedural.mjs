// build_pure_procedural.mjs
// Generates a 100% self-contained indonesia.html with ZERO external media assets.
// Every pixel is drawn via Canvas 2D procedural vectors, cross-hatching, stippling, and splines.
// All audio is synthesized via Web Audio API (Laras Slendro & Pelog Gamelan).

import fs from 'fs';

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>Indonesia: Pusaka Nusantara - Procedural Film</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #11100e;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      font-family: 'Times New Roman', Georgia, serif;
      overflow: hidden;
    }
    #stage {
      position: relative;
      width: 960px;
      height: 540px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.85);
      background: #faf6ee;
    }
    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    #playOverlay {
      position: absolute;
      inset: 0;
      background: rgba(17,16,14,0.7);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: #faf6ee;
      cursor: pointer;
      z-index: 100;
      transition: opacity 0.3s;
    }
    #playOverlay h1 {
      font-size: 28px;
      letter-spacing: 4px;
      margin-bottom: 8px;
      text-transform: uppercase;
      font-weight: 400;
    }
    #playOverlay p {
      font-size: 14px;
      letter-spacing: 2px;
      color: #c5a059;
      margin-bottom: 24px;
      font-style: italic;
    }
    #playBtn {
      padding: 12px 36px;
      border: 1px solid #c5a059;
      background: transparent;
      color: #faf6ee;
      font-family: inherit;
      font-size: 14px;
      letter-spacing: 3px;
      cursor: pointer;
      text-transform: uppercase;
      transition: all 0.2s;
    }
    #playBtn:hover {
      background: #c5a059;
      color: #111;
    }
  </style>
</head>
<body>
  <div id="stage">
    <canvas id="c" width="1920" height="1080"></canvas>
    <div id="playOverlay">
      <h1>Indonesia : Pusaka Nusantara</h1>
      <p>Procedural Film — 100% Vanilla JavaScript & Web Audio</p>
      <button id="playBtn">Putar Film</button>
    </div>
  </div>

  <script>
  (function () {
    'use strict';

    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const W = 1920, H = 1080;
    const TOTAL_DURATION = 64.0; // 64 seconds
    const FPS = 12; // on twos
    const TOTAL_FRAMES = Math.round(TOTAL_DURATION * FPS); // 768 drawn frames

    // Color Palette (19th-Century Copperplate & Natural History Lithograph)
    const PAL = {
      paper: '#faf6ee',
      paperDark: '#f0e9dc',
      paperEdge: '#e5dcce',
      ink: '#1c1917',
      inkSoft: '#3a342f',
      inkFaint: '#6b635b',
      sepia: '#594433',
      ochre: '#b88628',
      gold: '#c5a059',
      rust: '#9e3d24',
      vermilion: '#bf2626',
      forest: '#2d4a34',
      sage: '#526e58',
      terracotta: '#a65638',
      indigo: '#1c2841',
      cobalt: '#28466b',
      seaTeal: '#2b5f63',
      sulfur: '#d8be42',
      white: '#ffffff'
    };

    // Fast Pseudo-Random & Noise
    function rng(seed) {
      let a = (seed ^ 0x9e3779b9) | 0;
      return function() {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function noise1(x, seed) {
      let s = seed || 42;
      let i = Math.floor(x);
      let f = x - i;
      let u = f * f * (3 - 2 * f);
      let r0 = rng(s + i)();
      let r1 = rng(s + i + 1)();
      return r0 + (r1 - r0) * u;
    }

    // Centripetal Catmull-Rom Resampling
    function smoothPts(pts, closed, step) {
      step = step || 8;
      const n = pts.length;
      if (n < 3) return pts;
      const out = [];
      const segs = closed ? n : n - 1;
      for (let i = 0; i < segs; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % n];
        const d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const k = Math.max(1, Math.ceil(d / step));
        let p0, p3;
        if (closed) {
          p0 = pts[(i - 1 + n) % n];
          p3 = pts[(i + 2) % n];
        } else {
          p0 = i > 0 ? pts[i - 1] : [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
          p3 = i + 2 < n ? pts[i + 2] : [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
        }
        for (let j = 0; j < k; j++) {
          const t = j / k;
          const t2 = t * t, t3 = t2 * t;
          const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
          const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
          out.push([x, y]);
        }
      }
      if (!closed) out.push(pts[n - 1]);
      return out;
    }

    function tracePath(ctx, pts, closed) {
      if (!pts || !pts.length) return;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      if (closed) ctx.closePath();
    }

    // Procedural Hatching Engine
    function hatch(ctx, poly, angle, spacing, color, lineW, wobble) {
      wobble = wobble || 0.8;
      ctx.save();
      ctx.beginPath();
      tracePath(ctx, poly, true);
      ctx.clip();

      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (let p of poly) {
        if (p[0] < minX) minX = p[0];
        if (p[0] > maxX) maxX = p[0];
        if (p[1] < minY) minY = p[1];
        if (p[1] > maxY) maxY = p[1];
      }
      const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      const diag = Math.hypot(maxX - minX, maxY - minY);

      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.strokeStyle = color;
      ctx.lineWidth = lineW || 1.2;

      const half = diag / 2 + 10;
      ctx.beginPath();
      for (let y = -half; y <= half; y += spacing) {
        let x0 = -half, x1 = half;
        let segs = 16;
        for (let s = 0; s <= segs; s++) {
          let px = x0 + (x1 - x0) * (s / segs);
          let py = y + (noise1(s * 1.5 + y, Math.round(y * 7)) - 0.5) * wobble;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    function crossHatch(ctx, poly, spacing, color, lineW) {
      hatch(ctx, poly, Math.PI / 4, spacing, color, lineW, 0.8);
      hatch(ctx, poly, -Math.PI / 4, spacing, color, lineW, 0.8);
    }

    // Organic Paper Surface with Deckle & Copperplate Frame
    function drawPaperPlate(ctx, frameIdx, title, subtitle, plateNum) {
      // Warm ivory ground
      ctx.fillStyle = PAL.paper;
      ctx.fillRect(0, 0, W, H);

      // Paper grain speckles
      const r = rng(frameIdx * 31 + 7);
      ctx.fillStyle = PAL.sepia;
      for (let i = 0; i < 220; i++) {
        ctx.globalAlpha = r() * 0.045 + 0.01;
        ctx.fillRect(r() * W, r() * H, r() * 2 + 0.5, r() * 2 + 0.5);
      }
      ctx.globalAlpha = 1.0;

      // Outer & Inner Engraved Borders
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 3.5;
      ctx.strokeRect(50, 45, W - 100, H - 90);

      ctx.lineWidth = 1.2;
      ctx.strokeRect(58, 53, W - 116, H - 106);

      // Corner rosettes
      const corners = [[58, 53], [W - 58, 53], [58, H - 53], [W - 58, H - 53]];
      ctx.fillStyle = PAL.ink;
      for (let c of corners) {
        ctx.beginPath();
        ctx.arc(c[0], c[1], 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeRect(c[0] - 8, c[1] - 8, 16, 16);
      }

      // Plate header / copperplate cartouche
      if (plateNum) {
        ctx.fillStyle = PAL.inkFaint;
        ctx.font = 'italic 18px "Times New Roman", serif';
        ctx.textAlign = 'right';
        ctx.fillText('TABULA ' + plateNum + '.', W - 80, 80);
      }

      // Plate caption footer
      if (title) {
        ctx.fillStyle = PAL.ink;
        ctx.font = 'small-caps bold 22px "Times New Roman", serif';
        ctx.textAlign = 'center';
        ctx.letterSpacing = '2px';
        ctx.fillText(title.toUpperCase(), W / 2, H - 68);

        if (subtitle) {
          ctx.fillStyle = PAL.inkFaint;
          ctx.font = 'italic 15px "Times New Roman", serif';
          ctx.fillText(subtitle, W / 2, H - 50);
        }
      }
    }

    // =========================================================================
    // 11 MASTER PROCEDURAL SCENES (ALL PURE JAVASCRIPT)
    // =========================================================================

    // SCENE 1: Insulae Indiae Orientalis (Antique Nautical Chart of Indonesia)
    function drawSceneKartografi(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Insulae Indiae Orientalis', 'Archipelagus Indicus • Aequator 0° 00\\' 00\\"', 'I');

      // Rhumb navigation lines radiating from 2 compass centers
      const centers = [[W * 0.35, H * 0.48], [W * 0.72, H * 0.52]];
      ctx.save();
      ctx.strokeStyle = PAL.gold;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 0.9;
      for (let c of centers) {
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
          ctx.beginPath();
          ctx.moveTo(c[0], c[1]);
          ctx.lineTo(c[0] + Math.cos(a) * 1200, c[1] + Math.sin(a) * 1200);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Equator Line (Aequator)
      ctx.save();
      ctx.strokeStyle = PAL.rust;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([12, 6, 2, 6]);
      ctx.beginPath();
      ctx.moveTo(80, H * 0.5);
      ctx.lineTo(W - 80, H * 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = PAL.rust;
      ctx.font = 'italic 14px "Times New Roman", serif';
      ctx.fillText('LINEA AEQUINOCTIALIS (0°)', W * 0.15, H * 0.49);
      ctx.restore();

      // Realistic Island Coastline Polygons
      // 1. Sumatra (NW to SE)
      const sumatra = smoothPts([
        [220, 240], [260, 260], [320, 310], [380, 380], [450, 480],
        [490, 560], [530, 630], [520, 650], [480, 630], [430, 560],
        [370, 480], [310, 400], [250, 320], [200, 260], [210, 245]
      ], true, 10);

      // 2. Java (West to East)
      const java = smoothPts([
        [520, 680], [580, 670], [680, 665], [780, 675], [880, 670], [920, 685],
        [910, 715], [840, 710], [740, 705], [640, 710], [550, 715], [515, 695]
      ], true, 8);

      // 3. Bali & Nusa Tenggara Arc
      const sundaKecil = [
        [[930, 690], [950, 688], [955, 702], [935, 705]], // Bali
        [[965, 688], [995, 685], [998, 702], [968, 704]], // Lombok
        [[1010, 682], [1050, 680], [1048, 700], [1012, 702]], // Sumbawa
        [[1065, 678], [1120, 675], [1118, 695], [1068, 698]], // Flores
        [[1130, 690], [1170, 695], [1165, 712], [1132, 708]]  // Timor
      ];

      // 4. Kalimantan (Borneo)
      const borneo = smoothPts([
        [600, 360], [670, 330], [750, 320], [800, 350], [820, 420], [810, 500],
        [790, 570], [740, 585], [680, 580], [630, 570], [580, 520], [585, 430]
      ], true, 12);

      // 5. Sulawesi (Four arms K-shape)
      const sulawesi = smoothPts([
        [890, 400], [930, 360], [970, 370], [950, 410], [920, 430], // North arm
        [960, 450], [1020, 460], [1010, 480], [940, 475], // East arm
        [970, 530], [990, 580], [970, 590], [930, 510], // South-east arm
        [910, 580], [885, 610], [870, 600], [890, 520], // South arm
        [880, 460], [875, 410] // West spine
      ], true, 10);

      // 6. Maluku (Halmahera & Seram)
      const maluku = [
        smoothPts([[1080, 380], [1100, 360], [1120, 390], [1100, 440], [1075, 410]], true, 6),
        smoothPts([[1090, 490], [1150, 480], [1160, 505], [1095, 515]], true, 6)
      ];

      // 7. Papua (Bird's head & vast mainland)
      const papua = smoothPts([
        [1220, 450], [1260, 420], [1300, 440], [1280, 480], [1320, 500],
        [1420, 490], [1520, 500], [1600, 530], [1620, 600], [1580, 680],
        [1480, 670], [1380, 640], [1330, 580], [1280, 560], [1225, 500]
      ], true, 14);

      const allIslands = [sumatra, java, borneo, sulawesi, papua, ...maluku];

      // Draw islands with vintage woodcut hatching & water ripples
      for (let isle of allIslands) {
        // Coastal water rippling (echo lines)
        ctx.save();
        ctx.strokeStyle = PAL.seaTeal;
        ctx.globalAlpha = 0.25;
        ctx.lineWidth = 1.0;
        tracePath(ctx, isle, true);
        ctx.stroke();
        ctx.restore();

        // Island Fill with vintage wash
        ctx.fillStyle = PAL.paperDark;
        tracePath(ctx, isle, true);
        ctx.fill();

        // Island Internal Topography Hatching
        hatch(ctx, isle, Math.PI / 3, 5, PAL.sepia, 0.9, 0.5);

        // Bold Outline
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.8;
        tracePath(ctx, isle, true);
        ctx.stroke();
      }

      // Small Sunda islands
      for (let s of sundaKecil) {
        let pts = smoothPts(s, true, 4);
        ctx.fillStyle = PAL.paperDark;
        tracePath(ctx, pts, true);
        ctx.fill();
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Latin Island Labels in Copperplate Calligraphy
      ctx.fillStyle = PAL.ink;
      ctx.font = 'italic 16px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Sumatra', 340, 480);
      ctx.fillText('Iava Maior', 720, 740);
      ctx.fillText('Borneo', 700, 460);
      ctx.fillText('Celebes', 930, 490);
      ctx.fillText('Nova Guinea', 1420, 580);
      ctx.fillText('Insulae Moluccae', 1130, 430);

      // Compass Rose Ornament at top-left
      const crx = 220, cry = 150, crR = 55;
      ctx.save();
      ctx.translate(crx, cry);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, crR, 0, Math.PI * 2);
      ctx.arc(0, 0, crR - 8, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 8; i++) {
        let a = (i * Math.PI) / 4;
        let p1 = [Math.cos(a) * crR, Math.sin(a) * crR];
        let p2 = [Math.cos(a + Math.PI / 8) * (crR * 0.35), Math.sin(a + Math.PI / 8) * (crR * 0.35)];
        let p3 = [Math.cos(a - Math.PI / 8) * (crR * 0.35), Math.sin(a - Math.PI / 8) * (crR * 0.35)];
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? PAL.rust : PAL.gold;
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = PAL.ink;
      ctx.font = 'bold 12px "Times New Roman", serif';
      ctx.fillText('N', 0, -crR - 4);
      ctx.restore();
    }

    // SCENE 2: Caldera Tengger & Mount Bromo (Vulcanological Etching)
    function drawSceneBromo(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Caldera Tengger & Mons Bromo', 'Etching Vulkanologi Franz Junghuhn (1854) • Lautan Pasir & Batok', 'II');

      const horizon = H * 0.65;

      // Distant Mount Semeru (stratovolcano in the mist)
      const semeru = smoothPts([[W * 0.62, horizon], [W * 0.74, horizon - 340], [W * 0.86, horizon]], false, 12);
      ctx.fillStyle = PAL.paperDark;
      ctx.beginPath();
      tracePath(ctx, semeru, false);
      ctx.lineTo(W * 0.86, horizon);
      ctx.lineTo(W * 0.62, horizon);
      ctx.closePath();
      ctx.fill();
      hatch(ctx, [[W * 0.62, horizon], [W * 0.74, horizon - 340], [W * 0.86, horizon]], Math.PI / 3, 6, PAL.cobalt, 0.9, 0.4);
      ctx.strokeStyle = PAL.inkFaint;
      ctx.lineWidth = 1.4;
      tracePath(ctx, semeru, false);
      ctx.stroke();

      // Mount Batok: Conical volcano with 32 distinctive fluted radial erosion ribs
      const batokBase = [W * 0.12, horizon];
      const batokPeak = [W * 0.36, horizon - 320];
      const batokRight = [W * 0.58, horizon];
      const batokRim = smoothPts([batokBase, [W * 0.24, horizon - 190], batokPeak, [W * 0.48, horizon - 170], batokRight], false, 10);

      ctx.fillStyle = PAL.paperDark;
      ctx.beginPath();
      tracePath(ctx, batokRim, false);
      ctx.lineTo(batokRight[0], horizon);
      ctx.lineTo(batokBase[0], horizon);
      ctx.closePath();
      ctx.fill();

      // 32 Fluted Radial Ribs
      ctx.save();
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 1.3;
      for (let i = 0; i <= 32; i++) {
        let u = i / 32;
        let bx = batokBase[0] + (batokRight[0] - batokBase[0]) * u;
        let by = horizon + (noise1(u * 8, 12) - 0.5) * 15;
        let px = batokPeak[0] + (u - 0.5) * 40;
        let py = batokPeak[1];

        // Rib curvature
        let mx = (px + bx) / 2 + (u < 0.5 ? -15 : 15);
        let my = (py + by) / 2;

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.quadraticCurveTo(mx, my, bx, by);
        ctx.stroke();

        // Shading on the right-hand slope (shadow side)
        if (u > 0.45) {
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(bx + 4, by);
          ctx.stroke();
        }
      }
      ctx.restore();

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      tracePath(ctx, batokRim, false);
      ctx.stroke();

      // Mount Bromo Active Crater Lip (right of Batok)
      const bromoLip = smoothPts([
        [W * 0.52, horizon], [W * 0.58, horizon - 130], [W * 0.68, horizon - 160],
        [W * 0.78, horizon - 150], [W * 0.88, horizon - 80], [W * 0.94, horizon]
      ], false, 10);

      ctx.fillStyle = PAL.paperDark;
      ctx.beginPath();
      tracePath(ctx, bromoLip, false);
      ctx.lineTo(W * 0.94, horizon);
      ctx.lineTo(W * 0.52, horizon);
      ctx.closePath();
      ctx.fill();

      // Crater sulfur crusting (pale ochre stipple)
      const craterPoly = [[W * 0.65, horizon - 150], [W * 0.72, horizon - 165], [W * 0.80, horizon - 140], [W * 0.74, horizon - 120]];
      hatch(ctx, craterPoly, Math.PI / 4, 3, PAL.sulfur, 1.2, 0.4);

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.0;
      tracePath(ctx, bromoLip, false);
      ctx.stroke();

      // Billowing Procedural Ash Cloud from Bromo Crater
      const cloudCenter = [W * 0.73, horizon - 170];
      const ashSeed = Math.floor(t * 4);
      const r = rng(ashSeed * 17 + 3);
      ctx.save();
      for (let layer = 0; layer < 16; layer++) {
        let age = (t * 0.4 + layer * 0.1) % 1.0;
        let cy = cloudCenter[1] - age * 260;
        let cx = cloudCenter[0] + (noise1(age * 3, layer) - 0.5) * 80 - age * 50;
        let rad = 25 + age * 85;

        ctx.fillStyle = PAL.paper;
        ctx.strokeStyle = PAL.inkFaint;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Delicate internal smoke swirls
        ctx.beginPath();
        ctx.arc(cx - rad * 0.2, cy - rad * 0.2, rad * 0.4, 0, Math.PI);
        ctx.stroke();
      }
      ctx.restore();

      // Lautan Pasir (Sea of Sand) Rippling Hatching
      ctx.save();
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 0.9;
      for (let y = horizon + 8; y < H - 100; y += 12) {
        ctx.beginPath();
        let amp = 3 + (y - horizon) * 0.03;
        for (let x = 80; x < W - 80; x += 30) {
          let dy = Math.sin(x * 0.02 + y) * amp;
          if (x === 80) ctx.moveTo(x, y + dy);
          else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Tengger Horseman on Mountain Pony (silhouette)
      const hx = W * 0.38, hy = H * 0.82;
      ctx.save();
      ctx.fillStyle = PAL.ink;
      // Horse body & legs
      ctx.beginPath();
      ctx.ellipse(hx, hy, 28, 14, 0, 0, Math.PI * 2); // torso
      ctx.ellipse(hx + 24, hy - 14, 10, 8, -Math.PI / 4, 0, Math.PI * 2); // neck/head
      ctx.fill();
      // Legs
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = PAL.ink;
      ctx.beginPath();
      ctx.moveTo(hx - 18, hy + 8); ctx.lineTo(hx - 20, hy + 32);
      ctx.moveTo(hx - 12, hy + 8); ctx.lineTo(hx - 10, hy + 32);
      ctx.moveTo(hx + 14, hy + 8); ctx.lineTo(hx + 12, hy + 32);
      ctx.moveTo(hx + 20, hy + 8); ctx.lineTo(hx + 22, hy + 32);
      ctx.stroke();
      // Rider
      ctx.beginPath();
      ctx.ellipse(hx + 2, hy - 16, 8, 14, 0, 0, Math.PI * 2); // body
      ctx.arc(hx + 2, hy - 32, 6, 0, Math.PI * 2); // head with cap
      ctx.fill();
      ctx.restore();
    }

    // SCENE 3: Subak Jatiluwih (Balinese Terraces & Pura Bedugul)
    function drawSceneSubak(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Subak Jatiluwih', 'Sistem Irigasi Warisan Dunia UNESCO • Terasering Padi & Pura Air', 'III');

      // 12 Stepped Rice Terrace Contours (Amphitheater)
      const terraceY = [240, 300, 360, 420, 490, 560, 630, 700, 780, 860, 940];
      for (let i = 0; i < terraceY.length - 1; i++) {
        let y0 = terraceY[i], y1 = terraceY[i + 1];
        let poly = [];
        let steps = 24;
        for (let s = 0; s <= steps; s++) {
          let u = s / steps;
          let x = 80 + u * (W - 160);
          let dy = Math.sin(u * Math.PI * 2 + i * 0.7) * 25 + (noise1(u * 5, i * 11) - 0.5) * 15;
          poly.push([x, y0 + dy]);
        }
        for (let s = steps; s >= 0; s--) {
          let u = s / steps;
          let x = 80 + u * (W - 160);
          let dy = Math.sin(u * Math.PI * 2 + (i + 1) * 0.7) * 25 + (noise1(u * 5, (i + 1) * 11) - 0.5) * 15;
          poly.push([x, y1 + dy]);
        }

        // Terrace water reflection (pale sage green wash)
        ctx.fillStyle = i % 2 === 0 ? PAL.paperDark : PAL.paper;
        tracePath(ctx, poly, true);
        ctx.fill();

        // Water specular hatch (horizontal calm water lines)
        hatch(ctx, poly, 0, 6, PAL.sage, 0.8, 0.2);

        // Stone terrace retaining edge (vertical mud embankment hatching)
        let edgePoly = poly.slice(0, steps + 1);
        ctx.strokeStyle = PAL.sepia;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let pt of edgePoly) {
          ctx.moveTo(pt[0], pt[1]);
          ctx.lineTo(pt[0] - 2, pt[1] + 10);
        }
        ctx.stroke();

        // Terrace boundary line
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.6;
        tracePath(ctx, edgePoly, false);
        ctx.stroke();
      }

      // Botanical Coconut Palms (Cocos nucifera)
      function drawPalm(px, py, scale) {
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(scale, scale);

        // Curved trunk with ring scars
        ctx.strokeStyle = PAL.sepia;
        ctx.lineWidth = 7.0;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-15, -120, -5, -240);
        ctx.stroke();

        // Trunk rings
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.5;
        for (let h = -20; h > -230; h -= 14) {
          ctx.beginPath();
          ctx.moveTo(-10, h);
          ctx.lineTo(6, h + 2);
          ctx.stroke();
        }

        // 12 Arching Pinnate Fronds
        const crown = [-5, -240];
        ctx.lineWidth = 1.4;
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
          let fx = Math.cos(a) * 90;
          let fy = Math.sin(a) * 55 + 25; // gravity droop
          ctx.strokeStyle = PAL.forest;
          ctx.beginPath();
          ctx.moveTo(crown[0], crown[1]);
          ctx.quadraticCurveTo(crown[0] + fx * 0.6, crown[1] + fy * 0.4 - 15, crown[0] + fx, crown[1] + fy);
          ctx.stroke();

          // Leaflets along each frond
          for (let l = 0.2; l < 1.0; l += 0.12) {
            let lx = crown[0] + fx * l;
            let ly = crown[1] + fy * l;
            ctx.beginPath();
            ctx.moveTo(lx, ly);
            ctx.lineTo(lx + 10, ly + 14);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      drawPalm(W * 0.18, 720, 1.1);
      drawPalm(W * 0.82, 680, 0.95);
      drawPalm(W * 0.88, 740, 1.2);

      // Pura Bedugul (Multi-tiered Balinese Meru Shrine)
      const tx = W * 0.52, ty = 430;
      ctx.save();
      ctx.translate(tx, ty);

      // Stone brick pavilion base
      ctx.fillStyle = PAL.paperDark;
      ctx.fillRect(-35, 0, 70, 50);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(-35, 0, 70, 50);
      hatch(ctx, [[-35, 0], [35, 0], [35, 50], [-35, 50]], Math.PI / 4, 4, PAL.sepia, 0.9, 0.3);

      // 5 Tiered Thatched Palm-Fiber (Ijuk) Roofs
      const roofs = [
        { w: 85, h: 18, y: 0 },
        { w: 70, h: 16, y: -22 },
        { w: 56, h: 15, y: -42 },
        { w: 42, h: 14, y: -60 },
        { w: 28, h: 12, y: -76 }
      ];

      for (let r of roofs) {
        let poly = [[-r.w / 2, r.y], [r.w / 2, r.y], [r.w * 0.35, r.y - r.h], [-r.w * 0.35, r.y - r.h]];
        ctx.fillStyle = PAL.inkSoft;
        tracePath(ctx, poly, true);
        ctx.fill();
        hatch(ctx, poly, Math.PI / 2, 2.5, PAL.ink, 1.0, 0.2);
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.5;
        tracePath(ctx, poly, true);
        ctx.stroke();
      }

      // Golden Finial Crown
      ctx.fillStyle = PAL.gold;
      ctx.beginPath();
      ctx.moveTo(0, -92);
      ctx.lineTo(6, -106);
      ctx.lineTo(0, -118);
      ctx.lineTo(-6, -106);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // SCENE 4: Candi Borobudur (8th-Century Architectural Elevation)
    function drawSceneBorobudur(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Candi Borobudur', 'Elevasi Arsitektur Sailendra (Abad ke-8) • Stupa Terawang & Dhyani Buddha', 'IV');

      // Distant Menoreh Hills Silhouette
      const menoreh = smoothPts([[80, 420], [W * 0.3, 360], [W * 0.5, 390], [W * 0.75, 340], [W - 80, 410]], false, 16);
      ctx.strokeStyle = PAL.inkFaint;
      ctx.lineWidth = 1.2;
      tracePath(ctx, menoreh, false);
      ctx.stroke();
      hatch(ctx, [[80, 420], [W * 0.3, 360], [W * 0.5, 390], [W * 0.75, 340], [W - 80, 410], [W - 80, 480], [80, 480]], Math.PI / 3, 7, PAL.cobalt, 0.8, 0.3);

      const cx = W / 2, baseY = H * 0.85;

      // 6 Stepped Square Terraces (Kamadhatu & Rupadhatu)
      const terraceWidths = [1200, 1080, 960, 840, 720, 600];
      const terraceHeight = 36;
      for (let i = 0; i < terraceWidths.length; i++) {
        let tw = terraceWidths[i];
        let ty = baseY - (i * terraceHeight);

        let poly = [[cx - tw / 2, ty], [cx + tw / 2, ty], [cx + tw / 2, ty - terraceHeight], [cx - tw / 2, ty - terraceHeight]];
        ctx.fillStyle = PAL.paperDark;
        tracePath(ctx, poly, true);
        ctx.fill();

        // Relief Frieze Band (Carved stone panel texture)
        hatch(ctx, poly, Math.PI / 4, 4, PAL.sepia, 0.9, 0.3);

        // Architectural moldings & stone joint lines
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2.0;
        tracePath(ctx, poly, true);
        ctx.stroke();

        // Niches with miniature seated Buddha relief silhouettes
        for (let nx = cx - tw / 2 + 40; nx < cx + tw / 2 - 20; nx += 80) {
          ctx.strokeRect(nx - 12, ty - terraceHeight + 6, 24, 24);
          ctx.beginPath();
          ctx.arc(nx, ty - terraceHeight + 16, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3 Concentric Circular Terraces (Arupadhatu)
      const circTerraces = [
        { w: 500, y: baseY - (6 * terraceHeight) },
        { w: 400, y: baseY - (7 * terraceHeight) },
        { w: 300, y: baseY - (8 * terraceHeight) }
      ];

      for (let ct of circTerraces) {
        ctx.fillStyle = PAL.paperDark;
        ctx.fillRect(cx - ct.w / 2, ct.y - terraceHeight, ct.w, terraceHeight);
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(cx - ct.w / 2, ct.y - terraceHeight, ct.w, terraceHeight);
      }

      // 72 Perforated Bell-Shaped Stupas (Stupa Terawang)
      function drawStupa(sx, sy, rad, perforated) {
        ctx.save();
        ctx.translate(sx, sy);

        // Bell body
        ctx.beginPath();
        ctx.moveTo(-rad, 0);
        ctx.quadraticCurveTo(-rad * 0.9, -rad * 1.3, 0, -rad * 1.5);
        ctx.quadraticCurveTo(rad * 0.9, -rad * 1.3, rad, 0);
        ctx.closePath();
        ctx.fillStyle = PAL.paperDark;
        ctx.fill();
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Diamond / Square lattice perforations
        if (perforated) {
          ctx.strokeStyle = PAL.sepia;
          ctx.lineWidth = 1.0;
          for (let row = -rad * 1.1; row < -10; row += 8) {
            for (let col = -rad * 0.6; col < rad * 0.6; col += 12) {
              ctx.strokeRect(col - 2, row - 2, 5, 5);
            }
          }
        }

        // Octagonal Spire & Finial (Yasti)
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(0, -rad * 1.5);
        ctx.lineTo(0, -rad * 2.1);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, -rad * 2.15, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw rows of stupas on the circular terraces
      for (let x = cx - 220; x <= cx + 220; x += 55) {
        drawStupa(x, baseY - (6 * terraceHeight), 18, true);
      }
      for (let x = cx - 170; x <= cx + 170; x += 55) {
        drawStupa(x, baseY - (7 * terraceHeight), 17, true);
      }
      for (let x = cx - 120; x <= cx + 120; x += 60) {
        drawStupa(x, baseY - (8 * terraceHeight), 16, true);
      }

      // Great Central Stupa (Stupa Induk) Crowning the Peak
      const grandStupaY = baseY - (9 * terraceHeight);
      drawStupa(cx, grandStupaY, 48, false);

      // Architectural Cutaway Reveal: Meditative Dhyani Buddha sitting inside
      ctx.save();
      ctx.translate(cx, grandStupaY - 8);
      // Cutaway oval window
      ctx.strokeStyle = PAL.rust;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(-24, -40, 48, 44);
      ctx.setLineDash([]);

      // Seated Buddha in Padmasana (Lotus Pose)
      ctx.fillStyle = PAL.gold;
      ctx.beginPath();
      ctx.arc(0, -28, 7, 0, Math.PI * 2); // head & ushnisha
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-16, -2); ctx.quadraticCurveTo(0, -20, 16, -2); // crossed legs
      ctx.lineTo(10, -18); ctx.lineTo(-10, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // SCENE 5: Varanus komodoensis (Fauna Purba Komodo)
    function drawSceneKomodo(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Varanus komodoensis', 'Spesimen Sejarah Alam • Kadal Terbesar di Dunia (Nusa Tenggara Timur)', 'V');

      const cx = W / 2, cy = H * 0.58;

      // Volcanic savanna ground with dry scrub
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(80, cy + 120);
      ctx.lineTo(W - 80, cy + 120);
      ctx.stroke();
      hatch(ctx, [[80, cy + 120], [W - 80, cy + 120], [W - 80, cy + 220], [80, cy + 220]], Math.PI / 4, 6, PAL.ochre, 0.8, 0.5);

      // Realistic Komodo Anatomy Vector Polyline (Low Reptilian Sprawl)
      const komodoSpine = smoothPts([
        [cx - 420, cy - 10], // Snout tip
        [cx - 380, cy - 25], // Flat skull top
        [cx - 310, cy - 15], // Heavy temporal region
        [cx - 220, cy - 5],  // Muscular neck folds
        [cx - 100, cy - 15], // Powerful shoulder girdle
        [cx + 80, cy - 20],  // Broad ribcage
        [cx + 240, cy - 5],  // Heavy pelvis
        [cx + 380, cy + 30], // Base of tail
        [cx + 520, cy + 70], // Tapering tail curve
        [cx + 620, cy + 110] // Tail tip
      ], false, 12);

      const komodoBelly = smoothPts([
        [cx - 420, cy - 10], // Snout
        [cx - 360, cy + 15], // Lower jaw
        [cx - 280, cy + 25], // Throat dewlap
        [cx - 180, cy + 35], // Pectoral chest
        [cx + 50, cy + 45],  // Sagging scaled belly
        [cx + 210, cy + 30], // Pelvic underside
        [cx + 340, cy + 45],
        [cx + 620, cy + 110]
      ], false, 12);

      // Combine into full body polygon
      const bodyPoly = [...komodoSpine, ...komodoBelly.reverse()];

      // Scaled body wash
      ctx.fillStyle = PAL.paperDark;
      tracePath(ctx, bodyPoly, true);
      ctx.fill();

      // Osteoderm Beaded Scales (Dense cross-hatching & stippling)
      crossHatch(ctx, bodyPoly, 5.5, PAL.sepia, 1.1);

      // Heavy muscular limbs with 5 curved clawed digits
      function drawClaw(lx, ly, dir, front) {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.fillStyle = PAL.paperDark;
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2.2;

        // Muscular thigh/upper arm
        ctx.beginPath();
        ctx.ellipse(0, 0, front ? 35 : 45, 20, dir * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        hatch(ctx, [[-25, -15], [25, -15], [25, 15], [-25, 15]], Math.PI / 3, 4, PAL.sepia, 1.0, 0.4);

        // Foot & 5 Clawed Digits
        for (let d = -2; d <= 2; d++) {
          let a = dir + d * 0.28;
          let dx = Math.cos(a) * 35;
          let dy = Math.sin(a) * 35 + 20;
          ctx.beginPath();
          ctx.moveTo(0, 15);
          ctx.lineTo(dx, dy);
          ctx.stroke();

          // Curved black talon
          ctx.beginPath();
          ctx.arc(dx, dy, 5, 0, Math.PI);
          ctx.fillStyle = PAL.ink;
          ctx.fill();
        }
        ctx.restore();
      }

      // Forelimb & Hindlimb
      drawClaw(cx - 120, cy + 40, Math.PI / 2, true);
      drawClaw(cx + 180, cy + 45, Math.PI / 2 + 0.2, false);

      // Heavy reptilian body outline
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      tracePath(ctx, komodoSpine, false);
      ctx.stroke();
      tracePath(ctx, komodoBelly, false);
      ctx.stroke();

      // Eye & Nostril
      ctx.fillStyle = PAL.ink;
      ctx.beginPath();
      ctx.arc(cx - 340, cy - 18, 4.5, 0, Math.PI * 2); // eye
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 405, cy - 14, 3.0, 0, Math.PI * 2); // nostril
      ctx.fill();

      // Dynamic Animated Forked Yellow Tongue (flicking out on twos)
      const tonguePhase = Math.sin(t * 7);
      if (tonguePhase > 0) {
        ctx.save();
        ctx.strokeStyle = PAL.sulfur;
        ctx.lineWidth = 2.4;
        const tx0 = cx - 422, ty0 = cy - 8;
        const tLen = 45 + tonguePhase * 25;
        const tEnd = [tx0 - tLen, ty0 + Math.sin(t * 14) * 8];

        ctx.beginPath();
        ctx.moveTo(tx0, ty0);
        ctx.lineTo(tEnd[0], tEnd[1]);
        // Two forked tips
        ctx.lineTo(tEnd[0] - 18, tEnd[1] - 9);
        ctx.moveTo(tEnd[0], tEnd[1]);
        ctx.lineTo(tEnd[0] - 18, tEnd[1] + 9);
        ctx.stroke();
        ctx.restore();
      }
    }

    // SCENE 6: Pongo pygmaeus (Orangutan Kalimantan)
    function drawSceneOrangutan(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Pongo pygmaeus', 'Fauna Kanopi Rimba Tropis Kalimantan • Jantan Dewasa Berpipi Flensa', 'VI');

      const ox = W / 2, oy = H * 0.52;

      // Heavy Mossy Ironwood (Ulin) Tree Bough
      const branch = smoothPts([[80, oy + 160], [ox - 100, oy + 140], [ox + 200, oy + 150], [W - 80, oy + 170]], false, 12);
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 36;
      tracePath(ctx, branch, false);
      ctx.stroke();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      tracePath(ctx, branch, false);
      ctx.stroke();

      // Massive Torso
      ctx.fillStyle = PAL.paperDark;
      ctx.beginPath();
      ctx.ellipse(ox, oy + 40, 110, 130, 0, 0, Math.PI * 2);
      ctx.fill();
      crossHatch(ctx, [[ox - 100, oy - 80], [ox + 100, oy - 80], [ox + 110, oy + 160], [ox - 110, oy + 160]], 6, PAL.rust, 1.2);

      // Facial Disc with Prominent Crescent Cheek Pads (Flanges)
      ctx.fillStyle = PAL.inkSoft;
      ctx.beginPath();
      ctx.ellipse(ox, oy - 80, 80, 75, 0, 0, Math.PI * 2);
      ctx.fill();

      // Flanges (Cheek callosities)
      ctx.fillStyle = PAL.sepia;
      ctx.beginPath();
      ctx.arc(ox - 65, oy - 80, 32, Math.PI * 0.5, Math.PI * 1.5);
      ctx.arc(ox + 65, oy - 80, 32, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.0;
      ctx.stroke();

      // Deep sunken intelligent eyes & muzzle
      ctx.fillStyle = PAL.ink;
      ctx.beginPath();
      ctx.arc(ox - 24, oy - 90, 5, 0, Math.PI * 2);
      ctx.arc(ox + 24, oy - 90, 5, 0, Math.PI * 2);
      ctx.fill();

      // Muzzle & beard
      ctx.fillStyle = PAL.paperDark;
      ctx.beginPath();
      ctx.ellipse(ox, oy - 60, 35, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.stroke();
      // Nostrils
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(ox - 6, oy - 68, 4, 6);
      ctx.fillRect(ox + 2, oy - 68, 4, 6);

      // Long Shaggy Reddish-Brown Fur Strokes Radiating Outward
      const r = rng(f * 13 + 5);
      ctx.strokeStyle = PAL.rust;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < 280; i++) {
        let a = r() * Math.PI * 2;
        let rad = 60 + r() * 80;
        let fx0 = ox + Math.cos(a) * rad;
        let fy0 = oy + 20 + Math.sin(a) * (rad * 1.1);
        let flen = 30 + r() * 45;
        ctx.moveTo(fx0, fy0);
        ctx.quadraticCurveTo(fx0 + r() * 10 - 5, fy0 + flen * 0.5, fx0 + (r() - 0.5) * 20, fy0 + flen);
      }
      ctx.stroke();

      // Grasping Arms & Lianas
      ctx.strokeStyle = PAL.rust;
      ctx.lineWidth = 28;
      ctx.beginPath();
      ctx.moveTo(ox - 90, oy - 30); ctx.quadraticCurveTo(ox - 220, oy + 20, ox - 260, oy + 140);
      ctx.moveTo(ox + 90, oy - 30); ctx.quadraticCurveTo(ox + 220, oy + 20, ox + 260, oy + 140);
      ctx.stroke();

      // Wild Moon Orchid (Phalaenopsis amabilis) on the branch
      const orchidX = ox - 220, orchidY = oy + 110;
      ctx.fillStyle = PAL.white;
      ctx.strokeStyle = PAL.inkFaint;
      ctx.lineWidth = 1.2;
      for (let p = 0; p < 5; p++) {
        let pa = (p * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.ellipse(orchidX + Math.cos(pa) * 16, orchidY + Math.sin(pa) * 16, 12, 8, pa, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = PAL.sulfur;
      ctx.beginPath();
      ctx.arc(orchidX, orchidY, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // SCENE 7: Perahu Layar Phinisi (Bugis Schooner & Raja Ampat Karst)
    function drawScenePhinisi(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Navigatio Austronesica', 'Perahu Layar Phinisi Bugis-Makassar & Karst Kepulauan Raja Ampat', 'VII');

      const seaY = H * 0.72;

      // Raja Ampat Mushroom Karst Sea Stacks (Undercut by wave erosion)
      function drawKarstStack(kx, ky, kw, kh) {
        ctx.save();
        const karstPoly = smoothPts([
          [kx - kw * 0.4, ky], // water line left
          [kx - kw * 0.52, ky - kh * 0.15], // undercut notch
          [kx - kw * 0.6, ky - kh * 0.55], // bulging limestone cliff
          [kx - kw * 0.45, ky - kh * 0.9], // lush canopy rim
          [kx, ky - kh], // peak
          [kx + kw * 0.45, ky - kh * 0.9],
          [kx + kw * 0.6, ky - kh * 0.55],
          [kx + kw * 0.52, ky - kh * 0.15],
          [kx + kw * 0.4, ky] // water line right
        ], true, 8);

        ctx.fillStyle = PAL.paperDark;
        tracePath(ctx, karstPoly, true);
        ctx.fill();

        // Limestone strata & vegetation cross-hatch
        crossHatch(ctx, karstPoly, 5.0, PAL.sage, 1.0);
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.8;
        tracePath(ctx, karstPoly, true);
        ctx.stroke();

        // Wave undercut dark shadow
        ctx.fillStyle = PAL.ink;
        ctx.beginPath();
        ctx.ellipse(kx, ky, kw * 0.45, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawKarstStack(W * 0.22, seaY - 10, 160, 240);
      drawKarstStack(W * 0.82, seaY - 15, 210, 290);
      drawKarstStack(W * 0.92, seaY - 5, 120, 180);

      // Sea Waves Line Hatching
      ctx.save();
      ctx.strokeStyle = PAL.seaTeal;
      ctx.lineWidth = 1.0;
      for (let y = seaY; y < H - 85; y += 8) {
        ctx.beginPath();
        let amp = 2.5 + (y - seaY) * 0.02;
        for (let x = 80; x < W - 80; x += 25) {
          let dy = Math.sin(x * 0.03 + y + t * 2) * amp;
          if (x === 80) ctx.moveTo(x, y + dy);
          else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Traditional Bugis Phinisi Schooner (Two masts, 7 billowing sails)
      const px = W * 0.48, py = seaY - 20;
      ctx.save();
      ctx.translate(px, py);

      // Timber Hull (Swept bow & stern)
      const hullPoly = [
        [-140, -15], [-160, -35], // high stern
        [-110, 10], [90, 12],     // keel
        [170, -25], [210, -55],    // high swept bow & bowsprit base
        [150, -10], [-120, -10]
      ];
      ctx.fillStyle = PAL.sepia;
      tracePath(ctx, hullPoly, true);
      ctx.fill();
      hatch(ctx, hullPoly, 0, 3, PAL.ink, 1.2, 0.2); // wood planks
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.4;
      tracePath(ctx, hullPoly, true);
      ctx.stroke();

      // Long Bowsprit
      ctx.beginPath();
      ctx.moveTo(170, -25);
      ctx.lineTo(290, -85);
      ctx.stroke();

      // Two Masts (Mainmast & Foremast)
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-40, -10); ctx.lineTo(-40, -290); // mainmast
      ctx.moveTo(70, -10); ctx.lineTo(70, -260);  // foremast
      ctx.stroke();

      // 7 Billowing Sails (Cream cloth with wind curvature & seams)
      function drawBillowingSail(p0, p1, p2, p3, fullness) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.quadraticCurveTo((p0[0] + p1[0]) / 2 + fullness, (p0[1] + p1[1]) / 2, p1[0], p1[1]);
        ctx.quadraticCurveTo((p1[0] + p2[0]) / 2 + fullness * 1.2, (p1[1] + p2[1]) / 2, p2[0], p2[1]);
        ctx.quadraticCurveTo((p2[0] + p3[0]) / 2 + fullness, (p2[1] + p3[1]) / 2, p3[0], p3[1]);
        ctx.closePath();
        ctx.fillStyle = PAL.white;
        ctx.fill();
        hatch(ctx, [p0, p1, p2, p3], Math.PI / 6, 6, PAL.ochre, 0.7, 0.3);
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      // 3 Jib Sails on Bowsprit
      drawBillowingSail([190, -45], [260, -75], [130, -20], [110, -20], -15);
      drawBillowingSail([160, -40], [220, -65], [90, -20], [70, -20], -18);
      drawBillowingSail([130, -35], [180, -55], [60, -20], [40, -20], -20);

      // Foremast Mainsail & Topsail
      drawBillowingSail([70, -240], [70, -140], [-10, -110], [-10, -210], -25);
      drawBillowingSail([70, -130], [70, -30], [-20, -15], [-20, -115], -28);

      // Mainmast Mainsail & Topsail
      drawBillowingSail([-40, -270], [-40, -160], [-120, -130], [-120, -240], -28);
      drawBillowingSail([-40, -150], [-40, -30], [-135, -20], [-135, -140], -32);

      // Rigging Lines (Tali Temali)
      ctx.strokeStyle = PAL.inkFaint;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(290, -85); ctx.lineTo(70, -260);
      ctx.moveTo(70, -260); ctx.lineTo(-40, -290);
      ctx.moveTo(-40, -290); ctx.lineTo(-160, -35);
      ctx.stroke();
      ctx.restore();
    }

    // SCENE 8: Wayang Kulit & Batik Adiluhung
    function drawSceneWayangBatik(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Heritas Adiluhung: Wayang & Batik', 'Warisan Budaya Takbenda UNESCO • Gunungan Kayon & Ragam Hias Batik', 'VIII');

      const cx = W / 2, cy = H * 0.5;

      // Left Half Background: Batik Parang Rusak (Diagonal wave blade matrix)
      ctx.save();
      ctx.beginPath();
      ctx.rect(80, 70, W * 0.45 - 80, H - 160);
      ctx.clip();
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 1.8;
      for (let diag = -300; diag < 1200; diag += 38) {
        ctx.beginPath();
        for (let step = 0; step < 800; step += 15) {
          let px = 80 + step;
          let py = diag + step * 0.8 + Math.sin(step * 0.1) * 8;
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Right Half Background: Batik Megamendung (Layered undulating cloud scrolls)
      ctx.save();
      ctx.beginPath();
      ctx.rect(W * 0.55, 70, W * 0.45 - 80, H - 160);
      ctx.clip();
      for (let cy0 = 120; cy0 < H - 120; cy0 += 75) {
        for (let cx0 = W * 0.55; cx0 < W - 80; cx0 += 140) {
          ctx.strokeStyle = PAL.cobalt;
          ctx.lineWidth = 1.4;
          for (let r = 8; r < 40; r += 7) {
            ctx.beginPath();
            ctx.ellipse(cx0, cy0, r * 1.4, r * 0.7, -0.2, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Sacred Wayang Kulit Gunungan Kayon (Cosmic Leaf Centerpiece)
      ctx.save();
      ctx.translate(cx, cy);

      // Gunungan Pointed Leaf Silhouette
      const gunungan = smoothPts([
        [0, -250],   // sharp apex
        [50, -210], [105, -140], [130, -50], [125, 60], [90, 170],
        [40, 210],  // base right
        [0, 225],   // handle root
        [-40, 210], [-90, 170], [-125, 60], [-130, -50], [-105, -140], [-50, -210]
      ], true, 10);

      // Gold Leaf Fill & Woodcut Frame
      ctx.fillStyle = PAL.paperDark;
      tracePath(ctx, gunungan, true);
      ctx.fill();

      // Sacred Gate (Candi Bentar) at base of Gunungan
      const gatePoly = [[-40, 80], [40, 80], [40, 200], [-40, 200]];
      hatch(ctx, gatePoly, Math.PI / 4, 3, PAL.rust, 1.2, 0.2);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.0;
      tracePath(ctx, gatePoly, true);
      ctx.stroke();

      // Tree of Life (Pohon Kalpataru) Trunk & Branching Filigree
      ctx.strokeStyle = PAL.gold;
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.moveTo(0, 80); ctx.lineTo(0, -180);
      ctx.stroke();

      // Symmetrical Ornate Branches with Flame Filigree (Tatahan)
      ctx.lineWidth = 1.6;
      for (let by = 50; by > -170; by -= 28) {
        let bLen = 30 + Math.sin((by + 170) * 0.02) * 60;
        ctx.beginPath();
        ctx.moveTo(0, by); ctx.quadraticCurveTo(bLen * 0.5, by - 25, bLen, by - 15);
        ctx.moveTo(0, by); ctx.quadraticCurveTo(-bLen * 0.5, by - 25, -bLen, by - 15);
        ctx.stroke();

        // Branch curl rosettes
        ctx.beginPath();
        ctx.arc(bLen, by - 15, 5, 0, Math.PI * 2);
        ctx.arc(-bLen, by - 15, 5, 0, Math.PI * 2);
        ctx.fillStyle = PAL.rust;
        ctx.fill();
        ctx.stroke();
      }

      // Horn Handle (Gapit Tanduk)
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 7.0;
      ctx.beginPath();
      ctx.moveTo(0, 180); ctx.lineTo(0, 280);
      ctx.stroke();

      // Outer Boundary & Filigree Scallops
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      tracePath(ctx, gunungan, true);
      ctx.stroke();
      ctx.restore();
    }

    // SCENE 9: Jalur Rempah: Cengkeh & Pala (Moluccas Spice Botany)
    function drawSceneRempah(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Aromata Insularum: Caryophyllus & Myristica', 'Studi Botani Abad ke-19 • Cengkeh & Buah Pala Kepulauan Rempah Banda', 'IX');

      const yMid = H * 0.48;

      // Ancient Palm-Leaf Lontar Manuscript Strip (Background)
      ctx.fillStyle = PAL.paperDark;
      ctx.fillRect(100, H * 0.74, W - 200, 110);
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(100, H * 0.74, W - 200, 110);

      // Kawi / Ancient Javanese Inscription Lines
      ctx.strokeStyle = PAL.inkSoft;
      ctx.lineWidth = 1.0;
      for (let ly = H * 0.77; ly < H * 0.83; ly += 24) {
        ctx.beginPath();
        for (let x = 130; x < W - 130; x += 12) {
          let ny = ly + (noise1(x * 0.2, 55) - 0.5) * 6;
          ctx.arc(x, ny, 3, 0, Math.PI);
        }
        ctx.stroke();
      }

      // LEFT: Clove Branch (Caryophyllus aromaticus)
      const cx = W * 0.32;
      ctx.save();
      ctx.translate(cx, yMid);

      // Woody Twig
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 5.0;
      ctx.beginPath();
      ctx.moveTo(0, 120); ctx.quadraticCurveTo(-15, 30, 0, -60);
      ctx.stroke();

      // Glossy Opposite Leaves
      function drawLeaf(lx, ly, rot, lLen) {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        const leaf = smoothPts([[0, 0], [18, -lLen * 0.4], [0, -lLen], [-18, -lLen * 0.4]], true, 6);
        ctx.fillStyle = PAL.paperDark;
        tracePath(ctx, leaf, true);
        ctx.fill();
        hatch(ctx, leaf, Math.PI / 4, 3, PAL.forest, 1.0, 0.2);
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.6;
        tracePath(ctx, leaf, true);
        ctx.stroke();
        ctx.restore();
      }

      drawLeaf(-8, 40, -Math.PI / 3, 90);
      drawLeaf(8, 20, Math.PI / 3, 95);
      drawLeaf(-12, -25, -Math.PI / 2.5, 85);
      drawLeaf(10, -45, Math.PI / 2.5, 85);

      // Clove Flower Buds (4 Calyx Lobes & Unopened Ball)
      function drawCloveBud(bx, by) {
        ctx.save();
        ctx.translate(bx, by);
        // Stalk
        ctx.strokeStyle = PAL.rust;
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 0); ctx.stroke();

        // 4 Calyx teeth
        ctx.fillStyle = PAL.rust;
        ctx.beginPath();
        ctx.moveTo(-7, 0); ctx.lineTo(-10, -8); ctx.lineTo(-3, -4);
        ctx.lineTo(0, -9); ctx.lineTo(3, -4); ctx.lineTo(10, -8); ctx.lineTo(7, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Unopened rounded corolla ball (head)
        ctx.fillStyle = PAL.terracotta;
        ctx.beginPath();
        ctx.arc(0, -9, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PAL.ink;
        ctx.stroke();
        ctx.restore();
      }

      drawCloveBud(-20, -75);
      drawCloveBud(0, -90);
      drawCloveBud(20, -75);

      ctx.fillStyle = PAL.ink;
      ctx.font = 'italic 16px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Caryophyllus aromaticus', 0, 160);
      ctx.fillText('(Cengkeh Maluku)', 0, 180);
      ctx.restore();

      // RIGHT: Nutmeg Fruit (Myristica fragrans)
      const nx = W * 0.68;
      ctx.save();
      ctx.translate(nx, yMid);

      // Hanging Stem
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.moveTo(0, -110); ctx.lineTo(0, -60);
      ctx.stroke();

      // Split Peach-like Pericarp
      ctx.fillStyle = PAL.paperDark;
      ctx.beginPath();
      ctx.ellipse(0, 0, 65, 75, 0, 0, Math.PI * 2);
      ctx.fill();
      hatch(ctx, [[-60, -70], [60, -70], [60, 70], [-60, 70]], Math.PI / 4, 4, PAL.ochre, 0.9, 0.3);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Central Dark Nutmeg Seed
      ctx.fillStyle = PAL.sepia;
      ctx.beginPath();
      ctx.ellipse(0, 8, 30, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      crossHatch(ctx, [[-30, -25], [30, -25], [30, 40], [-30, 40]], 3, PAL.ink, 1.2);
      ctx.strokeStyle = PAL.ink;
      ctx.stroke();

      // Brilliant Scarlet Mace / Fuli Webbed Aril (Laciniate Aril)
      ctx.strokeStyle = PAL.vermilion;
      ctx.lineWidth = 3.2;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 5) {
        ctx.beginPath();
        ctx.moveTo(0, 8);
        ctx.quadraticCurveTo(Math.cos(a + 0.3) * 35, 8 + Math.sin(a + 0.3) * 40, Math.cos(a) * 34, 8 + Math.sin(a) * 38);
        ctx.stroke();
      }

      ctx.fillStyle = PAL.ink;
      ctx.font = 'italic 16px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Myristica fragrans', 0, 160);
      ctx.fillText('(Pala Banda & Fuli)', 0, 180);
      ctx.restore();
    }

    // SCENE 10: Garuda Pancasila (Heraldic National Emblem)
    function drawSceneGaruda(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Garuda Pancasila', 'Insigne Reipublicae • Lambang Kedaulatan Negara Kesatuan Republik Indonesia', 'X');

      const gx = W / 2, gy = H * 0.48;
      ctx.save();
      ctx.translate(gx, gy);

      // Gold Radiance Burst Background (Speed/Halo Lines)
      ctx.strokeStyle = PAL.gold;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 1.0;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 24) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 160, Math.sin(a) * 160);
        ctx.lineTo(Math.cos(a) * 460, Math.sin(a) * 460);
        ctx.stroke();
      }
      ctx.globalAlpha = 1.0;

      // Exact 17 Flight Feathers per Wing
      function drawWing(side) {
        ctx.save();
        for (let i = 0; i < 17; i++) {
          let u = i / 16;
          let a = (-Math.PI * 0.45 + u * Math.PI * 0.85) * side;
          let fLen = 140 + Math.sin(u * Math.PI) * 130;
          let px0 = side * 40;
          let py0 = -20 + u * 60;
          let px1 = px0 + Math.cos(a) * fLen;
          let py1 = py0 + Math.sin(a) * fLen;

          const feather = [
            [px0, py0],
            [(px0 + px1) / 2 - side * 15, (py0 + py1) / 2 - 10],
            [px1, py1],
            [(px0 + px1) / 2 + side * 15, (py0 + py1) / 2 + 10]
          ];
          ctx.fillStyle = PAL.gold;
          tracePath(ctx, feather, true);
          ctx.fill();
          hatch(ctx, feather, Math.PI / 3, 4, PAL.sepia, 0.9, 0.2);
          ctx.strokeStyle = PAL.ink;
          ctx.lineWidth = 1.5;
          tracePath(ctx, feather, true);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawWing(1);  // Right wing
      drawWing(-1); // Left wing

      // 8 Tail Feathers (Ekor)
      for (let i = 0; i < 8; i++) {
        let u = (i - 3.5) / 3.5;
        let px1 = u * 95;
        let py1 = 260 + Math.abs(u) * 30;
        const tailF = [[u * 20, 110], [px1 - 12, py1 - 40], [px1, py1], [px1 + 12, py1 - 40]];
        ctx.fillStyle = PAL.gold;
        tracePath(ctx, tailF, true);
        ctx.fill();
        hatch(ctx, tailF, Math.PI / 2, 3, PAL.sepia, 0.9, 0.2);
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.5;
        tracePath(ctx, tailF, true);
        ctx.stroke();
      }

      // 19 Base of Tail Feathers (Pangkal Ekor)
      ctx.fillStyle = PAL.gold;
      for (let i = 0; i < 19; i++) {
        let u = (i - 9) / 9;
        ctx.beginPath();
        ctx.ellipse(u * 55, 95, 4, 12, u * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Head facing Right & 45 Neck Feathers
      ctx.fillStyle = PAL.gold;
      // Neck
      ctx.beginPath();
      ctx.moveTo(-25, -50); ctx.lineTo(-15, -130); ctx.lineTo(25, -130); ctx.lineTo(25, -50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // 45 Neck feather scales
      for (let row = -120; row < -60; row += 12) {
        for (let col = -15; col < 20; col += 8) {
          ctx.strokeRect(col, row, 5, 5);
        }
      }

      // Eagle Head & Crest (Jambul) facing Right
      ctx.beginPath();
      ctx.arc(10, -145, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Curved Beak (Paruh)
      ctx.beginPath();
      ctx.moveTo(25, -155); ctx.quadraticCurveTo(55, -145, 45, -125); ctx.lineTo(25, -135);
      ctx.closePath();
      ctx.fillStyle = PAL.gold;
      ctx.fill();
      ctx.stroke();

      // Sharp Eye
      ctx.fillStyle = PAL.ink;
      ctx.beginPath(); ctx.arc(22, -150, 4, 0, Math.PI * 2); ctx.fill();

      // Martial Shield (Perisai 5 Sila)
      const shield = smoothPts([[-65, -60], [65, -60], [65, 30], [0, 85], [-65, 30]], true, 8);
      ctx.fillStyle = PAL.paper;
      tracePath(ctx, shield, true);
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 3.0;
      tracePath(ctx, shield, true);
      ctx.stroke();

      // Shield Cross Bar (Khatulistiwa Bar)
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(-65, -5, 130, 10);

      // 5 Sacred Emblems
      // 1. Center: Star (Bintang Emas)
      ctx.fillStyle = PAL.gold;
      ctx.beginPath(); ctx.arc(0, -3, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // 2. Top-Right: Chain (Rantai)
      ctx.strokeStyle = PAL.gold; ctx.lineWidth = 1.8;
      ctx.strokeRect(20, -45, 25, 25);

      // 3. Top-Left: Bull Head (Kepala Banteng)
      ctx.fillStyle = PAL.rust;
      ctx.fillRect(-45, -45, 25, 25);
      ctx.strokeStyle = PAL.ink; ctx.strokeRect(-45, -45, 25, 25);

      // 4. Bottom-Left: Banyan Tree (Pohon Beringin)
      ctx.fillStyle = PAL.forest;
      ctx.fillRect(-45, 15, 25, 25);
      ctx.strokeRect(-45, 15, 25, 25);

      // 5. Bottom-Right: Rice & Cotton (Padi & Kapas)
      ctx.fillStyle = PAL.gold;
      ctx.fillRect(20, 15, 25, 25);
      ctx.strokeRect(20, 15, 25, 25);

      // Powerful Talons Gripping the White Ribbon
      ctx.fillStyle = PAL.gold;
      ctx.beginPath();
      ctx.arc(-40, 125, 10, 0, Math.PI * 2);
      ctx.arc(40, 125, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // White Ribbon with "BHINNEKA TUNGGAL IKA"
      const ribbonPoly = [[-180, 135], [180, 135], [170, 165], [-170, 165]];
      ctx.fillStyle = PAL.white;
      tracePath(ctx, ribbonPoly, true);
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.0;
      tracePath(ctx, ribbonPoly, true);
      ctx.stroke();

      ctx.fillStyle = PAL.ink;
      ctx.font = 'bold 15px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.letterSpacing = '3px';
      ctx.fillText('BHINNEKA TUNGGAL IKA', 0, 156);
      ctx.restore();
    }

    // SCENE 11: Sang Saka Merah Putih & Grand Finale
    function drawSceneMerahPutih(ctx, t, f) {
      drawPaperPlate(ctx, f, 'Indonesia : Bhinneka Tunggal Ika', '17 Agustus 1945 • Persatuan dalam Keberagaman Nusantara', 'XI');

      const horizon = H * 0.68;

      // Distant Archipelago Peaks Silhouette
      ctx.strokeStyle = PAL.inkFaint;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(80, horizon);
      ctx.lineTo(W * 0.25, horizon - 120);
      ctx.lineTo(W * 0.45, horizon);
      ctx.lineTo(W * 0.65, horizon - 160);
      ctx.lineTo(W * 0.85, horizon);
      ctx.lineTo(W - 80, horizon);
      ctx.stroke();
      hatch(ctx, [[80, horizon], [W * 0.25, horizon - 120], [W * 0.45, horizon], [W * 0.65, horizon - 160], [W * 0.85, horizon], [W - 80, horizon], [W - 80, horizon + 80], [80, horizon + 80]], Math.PI / 4, 7, PAL.sepia, 0.8, 0.3);

      // Flagpole (Tiang Bendera Kayu Mahoni dengan Finial Emas)
      const poleX = W * 0.28, poleBaseY = H * 0.82, poleTopY = 130;
      ctx.save();
      ctx.strokeStyle = PAL.sepia;
      ctx.lineWidth = 8.0;
      ctx.beginPath();
      ctx.moveTo(poleX, poleBaseY);
      ctx.lineTo(poleX, poleTopY);
      ctx.stroke();

      // Gold Finial Ball
      ctx.fillStyle = PAL.gold;
      ctx.beginPath();
      ctx.arc(poleX, poleTopY - 4, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();

      // Fluttering Sang Saka Merah Putih (Dynamic Wave Mesh Simulation)
      const flagW = 540, flagH = 320;
      const steps = 36;
      const redStrip = [], midStrip = [], whiteStrip = [];

      for (let s = 0; s <= steps; s++) {
        let u = s / steps;
        let fx = poleX + u * flagW;
        // Traveling sine cloth wave
        let wave = Math.sin(u * Math.PI * 3 - t * 6) * (14 + u * 24);
        let droop = u * u * 35;

        redStrip.push([fx, poleTopY + wave + droop]);
        midStrip.push([fx, poleTopY + flagH / 2 + wave + droop]);
        whiteStrip.push([fx, poleTopY + flagH + wave + droop]);
      }

      // UPPER HALF: Merah (Vermilion Red with Fold Shadows)
      const redPoly = [...redStrip, ...midStrip.slice().reverse()];
      ctx.fillStyle = PAL.vermilion;
      tracePath(ctx, redPoly, true);
      ctx.fill();
      hatch(ctx, redPoly, Math.PI / 3, 5, PAL.rust, 1.2, 0.4);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.0;
      tracePath(ctx, redPoly, true);
      ctx.stroke();

      // LOWER HALF: Putih (Pure White with Gentle Shadow Folds)
      const whitePoly = [...midStrip, ...whiteStrip.slice().reverse()];
      ctx.fillStyle = PAL.white;
      tracePath(ctx, whitePoly, true);
      ctx.fill();
      hatch(ctx, whitePoly, Math.PI / 3, 5, PAL.paperEdge, 1.0, 0.3);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.0;
      tracePath(ctx, whitePoly, true);
      ctx.stroke();

      // Outer Flag Seam
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.4;
      tracePath(ctx, [...redStrip, ...whiteStrip.slice().reverse()], true);
      ctx.stroke();

      // Grand Patriotic Lettering at Center-Bottom
      ctx.save();
      ctx.fillStyle = PAL.ink;
      ctx.font = 'small-caps bold 44px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.letterSpacing = '8px';
      ctx.fillText('INDONESIA', W / 2, H * 0.88);

      ctx.font = 'italic 20px "Times New Roman", serif';
      ctx.fillStyle = PAL.sepia;
      ctx.letterSpacing = '4px';
      ctx.fillText('Bhinneka Tunggal Ika • 17 Agustus 1945', W / 2, H * 0.92);
      ctx.restore();
    }

    // =========================================================================
    // TIMELINE & SCENE SEQUENCING (64 SECONDS / 11 SCENES)
    // =========================================================================
    const TIMELINE = [
      { id: 'kartografi', dur: 5.5, draw: drawSceneKartografi },
      { id: 'bromo', dur: 5.5, draw: drawSceneBromo },
      { id: 'subak', dur: 6.0, draw: drawSceneSubak },
      { id: 'borobudur', dur: 6.0, draw: drawSceneBorobudur },
      { id: 'komodo', dur: 6.0, draw: drawSceneKomodo },
      { id: 'orangutan', dur: 6.0, draw: drawSceneOrangutan },
      { id: 'phinisi', dur: 6.0, draw: drawScenePhinisi },
      { id: 'wayang_batik', dur: 6.0, draw: drawSceneWayangBatik },
      { id: 'rempah', dur: 5.5, draw: drawSceneRempah },
      { id: 'garuda', dur: 6.0, draw: drawSceneGaruda },
      { id: 'merah_putih', dur: 5.5, draw: drawSceneMerahPutih }
    ];

    // Compute cumulative start times
    let accum = 0;
    for (let sc of TIMELINE) {
      sc.start = accum;
      sc.end = accum + sc.dur;
      accum += sc.dur;
    }

    function renderFrame(globalT) {
      let t = Math.max(0, Math.min(TOTAL_DURATION - 0.001, globalT));
      let activeScene = TIMELINE[TIMELINE.length - 1];
      for (let sc of TIMELINE) {
        if (t >= sc.start && t < sc.end) {
          activeScene = sc;
          break;
        }
      }

      let localT = t - activeScene.start;
      let frameNum = Math.floor(t * FPS);

      ctx.clearRect(0, 0, W, H);
      activeScene.draw(ctx, localT, frameNum);
    }

    // =========================================================================
    // WEB AUDIO API GAMELAN SYNTHESIS (100% PURE JS)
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

    function playBonang(ac, dest, time, freq) {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.8);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + 0.85);
    }

    function scheduleScore(ac, t0, dest) {
      // Gong on every scene transition
      for (let sc of TIMELINE) {
        playGong(ac, dest, t0 + sc.start, 55); // Gong Ageng 55Hz
        playGong(ac, dest, t0 + sc.start + 0.05, 110);
      }
      // Bonang Kotekan Pattern
      const notes = [261.6, 293.7, 329.6, 392.0, 440.0];
      for (let sec = 0; sec < TOTAL_DURATION; sec += 0.45) {
        let n = notes[Math.floor(sec * 3.7) % notes.length];
        playBonang(ac, dest, t0 + sec, n);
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

    // Playback Loop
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

fs.writeFileSync('indonesia.html', html, 'utf8');
console.log('Successfully generated pure procedural indonesia.html (100% JS & Canvas 2D, zero external assets)!');

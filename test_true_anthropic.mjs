// test_true_anthropic.mjs
// Test script for True Anthropic Brand Art System (HalfAI1102/anthropic-art & Zeyan Liu)
import fs from 'fs';

const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Test True Anthropic Art</title>
  <style>
    body { margin: 0; background: #111; display: flex; justify-content: center; align-items: center; min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    canvas { width: 540px; height: 960px; box-shadow: 0 20px 60px rgba(0,0,0,0.8); border-radius: 16px; overflow: hidden; }
  </style>
</head>
<body>
  <canvas id="c" width="1080" height="1920"></canvas>
  <script>
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1920;

    // Verified Anthropic Brand Palette
    const ANTHROPIC = {
      line: '#141413',
      ivory: '#FAF9F5',
      cactus: '#BCD1CA',
      heather: '#CBCADB',
      oat: '#E3DACC',
      clay: '#D97757',
      olive: '#788C5D',
      sky: '#6A9BCC',
      fig: '#C46686',
      coral: '#EBCECE',
      white: '#FFFFFF'
    };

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

    function drawOrganicCarrier(c, cx, cy, rx, ry, seed = 1) {
      c.save();
      c.fillStyle = ANTHROPIC.ivory;
      c.beginPath();
      let N = 20;
      let pts = [];
      for (let i = 0; i < N; i++) {
        let a = (i * Math.PI * 2) / N;
        let wobble = Math.sin(a * 3 + seed) * 25 + Math.cos(a * 4 + seed * 2) * 18;
        pts.push([cx + Math.cos(a) * (rx + wobble), cy + Math.sin(a) * (ry + wobble * 1.1)]);
      }
      let sm = smoothPoints(pts);
      c.moveTo(sm[0][0], sm[0][1]);
      for (let p of sm) c.lineTo(p[0], p[1]);
      c.closePath();
      c.fill();
      c.restore();
    }

    function drawWobblyStroke(c, pts, closed = false, width = 6) {
      if (pts.length < 2) return;
      c.save();
      c.strokeStyle = ANTHROPIC.line;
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

    function drawDot(c, x, y, r = 8, color = ANTHROPIC.line) {
      c.save();
      c.fillStyle = color;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // -------------------------------------------------------------------------
    // TEST SCENE: CUTE KOMODO DRAGON IN ANTHROPIC STYLE
    // -------------------------------------------------------------------------
    function drawKomodoScene(t = 0) {
      // 1. Full-bleed background: Anthropic cactus (#BCD1CA) or coral (#EBCECE)
      ctx.fillStyle = ANTHROPIC.cactus;
      ctx.fillRect(0, 0, W, H);

      // 2. Large organic ivory carrier shape (~65% of canvas)
      let cx = W / 2, cy = H / 2 - 40;
      drawOrganicCarrier(ctx, cx, cy, 380, 520, 2.5);

      // 3. Bold gestural hand-drawn linework & solid marks
      ctx.save();
      ctx.translate(cx, cy);

      // Komodo Body (curved gestural contour)
      let breath = Math.sin(t * 3) * 6;
      let tailWiggle = Math.sin(t * 2.5) * 20;

      // Swishing Tail
      ctx.strokeStyle = ANTHROPIC.line;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-120, 140);
      ctx.bezierCurveTo(-220, 180, -280, 260 + tailWiggle, -320, 340 + tailWiggle);
      ctx.stroke();

      // Body outline
      let bodyPts = [
        [-140, 120], [-180, 20], [-130, -80], [-20, -110], 
        [100, -70], [180, 10], [160, 110], [40, 150 + breath], [-140, 120]
      ];
      drawWobblyStroke(ctx, smoothPoints(bodyPts), true, 7);

      // Cute Claws/Paws (gestural rounded loops)
      function drawPaw(px, py, flip = 1) {
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(flip, 1);
        ctx.strokeStyle = ANTHROPIC.line;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        // Leg
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(20, 60); ctx.stroke();
        // 3 Cute round toes
        for (let toe = -1; toe <= 1; toe++) {
          ctx.beginPath();
          ctx.moveTo(20 + toe * 14, 60); ctx.lineTo(22 + toe * 18, 85); ctx.stroke();
          drawDot(ctx, 22 + toe * 18, 87, 4);
        }
        ctx.restore();
      }
      drawPaw(-130, 90, -1);
      drawPaw(110, 80, 1);

      // Snout & Head (Bold, friendly, rounded)
      let headPts = [
        [100, -60], [160, -90], [250, -60], [280, -20], 
        [250, 20], [180, 20], [100, -10]
      ];
      drawWobblyStroke(ctx, smoothPoints(headPts), false, 7);

      // Contented sleepy smiling eyes (Anthropic iconic arch + dot)
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(210, -50, 12, 0.2, Math.PI - 0.2);
      ctx.stroke();
      drawDot(ctx, 210, -42, 4);

      // Nostril dot
      drawDot(ctx, 265, -35, 5);

      // Playful forked tongue (Coral accent color + black outline)
      let tongueOut = Math.max(0, Math.sin(t * 5));
      if (tongueOut > 0.1) {
        ctx.save();
        ctx.strokeStyle = ANTHROPIC.clay;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(275, -10);
        ctx.lineTo(315 + tongueOut * 30, -10);
        ctx.lineTo(335 + tongueOut * 30, -24);
        ctx.moveTo(315 + tongueOut * 30, -10);
        ctx.lineTo(335 + tongueOut * 30, 4);
        ctx.stroke();
        ctx.restore();
      }

      // Decorative Anthropic Marks (scattered solid dots & organic hatch strokes)
      drawDot(ctx, -60, -20, 7);
      drawDot(ctx, 0, 10, 8);
      drawDot(ctx, 50, -10, 6);
      drawDot(ctx, -20, 60, 5);
      drawDot(ctx, -90, 40, 7);

      // Cute Tropical Butterfly on Tail or Nose (Anthropic two-petal symbol)
      ctx.save();
      ctx.translate(-260, 220 + tailWiggle * 0.7);
      ctx.fillStyle = ANTHROPIC.clay;
      ctx.beginPath(); ctx.ellipse(-12, -10, 10, 16, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(12, -10, 10, 16, 0.4, 0, Math.PI * 2); ctx.fill();
      drawWobblyStroke(ctx, [[-12, -10], [-10, 0]], false, 4);
      drawDot(ctx, 0, 0, 5);
      ctx.restore();

      ctx.restore(); // end komodo

      // Editorial Typography (Anthropic Lora / Serif style)
      ctx.save();
      ctx.fillStyle = ANTHROPIC.line;
      ctx.textAlign = 'center';
      ctx.font = '500 36px "Times New Roman", Georgia, serif';
      ctx.letterSpacing = '2px';
      ctx.fillText('VARANUS KOMODOENSIS', cx, H - 240);

      ctx.font = 'italic 20px "Times New Roman", Georgia, serif';
      ctx.fillStyle = ANTHROPIC.line;
      ctx.fillText('Naga Purba Penjaga Karang & Pasir Merah Muda', cx, H - 195);

      // Category Pill Badge at Top
      ctx.fillStyle = ANTHROPIC.line;
      ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.letterSpacing = '3px';
      ctx.fillText('PUSAKA FAUNA INDONESIA', cx, 140);

      ctx.restore();
    }

    drawKomodoScene(0);

    // Export test
    window.__frame = () => canvas.toDataURL('image/png');
    window.__ready = true;
  </script>
</body>
</html>`;

fs.writeFileSync('test_true_anthropic.html', html, 'utf8');
console.log('Saved test_true_anthropic.html');

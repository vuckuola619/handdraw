// Render a hand-drawn canvas film to PNG frames, an mp4, score.wav, and a contact sheet.
import puppeteer from 'puppeteer-core';
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const argv = process.argv.slice(2);
const file = argv.find(a => a.endsWith('.html'));
if (!file) { console.error('usage: node render.mjs film.html [--only 0,12,24] [--out dir] [--grid 24] [--ar 16:9] [--width 1920]'); process.exit(2); }
const flag = name => { const k = argv.indexOf(name); return k >= 0 ? argv[k + 1] : undefined; };
const only = flag('--only')?.split(',').map(Number).filter(Number.isFinite);
const grid = flag('--grid') ? +flag('--grid') || 24 : 0;
const ar = flag('--ar') || '16:9', width = flag('--width') ? +flag('--width') : 1920;
const name = path.basename(file, '.html');
const outDir = path.resolve(flag('--out') || path.join(path.dirname(file), 'out'));
const frames = path.join(outDir, `${name}-frames`);
mkdirSync(frames, {recursive: true});

function findChrome() {
  if (process.env.CHROME && existsSync(process.env.CHROME)) return process.env.CHROME;
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser'
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  for (const bin of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try { return execFileSync('which', [bin]).toString().trim(); } catch {}
  }
  throw new Error('No Chrome found. Set CHROME=/path/to/chrome');
}

const chromePath = findChrome();
console.log(`Using browser: ${chromePath}`);

const url = pathToFileURL(path.resolve(file)).href + `?bare=1&frame=0&ar=${encodeURIComponent(ar)}` + (width ? `&w=${width}` : '');
const browser = await puppeteer.launch({executablePath: chromePath, headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files']});
const save = (file, dataUrl) => writeFileSync(file, Buffer.from(dataUrl.split(',')[1], 'base64'));
const errors = [];
let total = 0;
let wavBuffer = null;

try {
  const page = await browser.newPage();
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url, {waitUntil: 'load'});
  await page.waitForFunction('window.__ready === true', {timeout: 120000});
  const N = await page.evaluate(() => window.__NDRAW), size = await page.evaluate(() => window.__size);
  if (!Number.isInteger(N) || N <= 0) throw new Error('window.__NDRAW missing: the page did not load or is not built on film-template.html');
  total = N; console.log(`${name}: ${N} drawn frames, logical ${size.W}x${size.H}, output ${size.w}x${size.h}`);

  if (grid) {
    const sheet = path.join(outDir, `${name}-grid.jpg`);
    save(sheet, await page.evaluate(n => window.__grid(n, 240), grid));
    console.log(`grid: ${sheet}`);
  }

  // If full render, export audio as well
  if (!grid && !only) {
    console.log('Rendering Web Audio score to score.wav...');
    const b64 = await page.evaluate(async () => {
      if (!window.__FILM || !window.__FILM.score) return null;
      const { score, DUR } = window.__FILM;
      const sr = 48000;
      const oac = new OfflineAudioContext(2, Math.ceil(sr * DUR), sr);
      score(oac, 0, oac.destination);
      const buf = await oac.startRendering();
      const n = buf.length, out = new DataView(new ArrayBuffer(44 + n * 4));
      const ws = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
      ws(0, 'RIFF'); out.setUint32(4, 36 + n * 4, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true);
      out.setUint32(24, sr, true); out.setUint32(28, sr * 4, true); out.setUint16(32, 4, true);
      out.setUint16(34, 16, true); ws(36, 'data'); out.setUint32(40, n * 4, true);
      const L = buf.getChannelData(0), R = buf.getChannelData(1);
      let o = 44;
      for (let i = 0; i < n; i++) {
        out.setInt16(o, Math.max(-1, Math.min(1, L[i])) * 32767, true);
        out.setInt16(o + 2, Math.max(-1, Math.min(1, R[i])) * 32767, true);
        o += 4;
      }
      let binary = '';
      const bytes = new Uint8Array(out.buffer);
      const len = bytes.byteLength;
      const chunkSize = 0x8000;
      for (let i = 0; i < len; i += chunkSize) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + chunkSize, len)));
      }
      return btoa(binary);
    });
    if (b64) {
      wavBuffer = Buffer.from(b64, 'base64');
      const wavPath = path.join(outDir, `${name}-score.wav`);
      writeFileSync(wavPath, wavBuffer);
      console.log(`Saved score: ${wavPath}`);
    }
  }

  const list = grid ? [] : only ? only.filter(i => i >= 0 && i < N) : [...Array(N).keys()];
  const t0 = Date.now();
  let done = 0;
  for (const [k, i] of list.entries()) {
    try {
      save(path.join(frames, `${String(i).padStart(4, '0')}.png`), await page.evaluate(i => window.__frame(i), i));
    } catch (e) {
      errors.push(`drawn frame ${i} (t=${(i / 12).toFixed(2)} s): ${String(e.message || e).split('\n')[0]}`);
      continue;
    }
    done++;
    if ((k + 1) % 24 === 0 || k + 1 === list.length) {
      process.stdout.write(`\rframe ${k + 1}/${list.length} (${((done / (Date.now() - t0)) * 1000).toFixed(1)} fps)`);
    }
  }
  if (list.length) console.log(`\nrendered ${done} of ${list.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)} s -> ${frames}`);
} finally {
  await browser.close();
}

if (errors.length) {
  console.error('page errors (no mp4 built):\n  ' + [...new Set(errors)].join('\n  '));
  process.exit(1);
}
if (only || grid) process.exit();

const ff = args => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], {stdio: 'inherit', shell: true});
const rawMp4 = path.join(outDir, `${name}-silent.mp4`);
const finalMp4 = path.join(outDir, `${name}-final.mp4`);
const sheet = path.join(outDir, `${name}-contact.jpg`);
const scoreWav = path.join(outDir, `${name}-score.wav`);

// drawn at 12 fps, duplicated to 24 fps: on twos cadence
ff(['-framerate', '12', '-i', path.join(frames, '%04d.png'), '-r', '24', '-pix_fmt', 'yuv420p', '-crf', '18', rawMp4]);

if (existsSync(scoreWav)) {
  ff(['-i', rawMp4, '-i', scoreWav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', finalMp4]);
  console.log(`Muxed final video with score: ${finalMp4}`);
} else {
  writeFileSync(finalMp4, readFileSync(rawMp4));
}

// 2 tiles per second (every 6th drawn frame), 6 across
const rows = Math.ceil(total / 6 / 6);
ff(['-i', finalMp4, '-vf', `select=not(mod(n\\,12)),scale=240:-1,tile=6x${rows}`, '-frames:v', '1', sheet]);
console.log(`mp4: ${finalMp4}\ncontact sheet: ${sheet}`);

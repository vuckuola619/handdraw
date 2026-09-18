// test_img_render.mjs
import fs from 'fs';

const testHtml = `<!doctype html>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="core.js"></script>
<script>
'use strict';
const ASSETS = {
  komodo: 'assets/komodo.jpg',
  caldera: 'assets/caldera.jpg'
};
const IMGS = {};

function loadAllImages() {
  return Promise.all(Object.entries(ASSETS).map(([k, src]) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { IMGS[k] = img; resolve(); };
      img.onerror = (e) => reject(new Error('Failed to load ' + src));
      img.src = src;
    });
  }));
}

loadAllImages().then(() => {
  defineFilm({
    palette: 'paperInk',
    timeline: [
      {
        name: 'testKomodo',
        dur: 1.0,
        fn: (c, tau) => {
          paper(c);
          c.drawImage(IMGS.komodo, 0, 0, W, H);
          c.fillStyle = '#cc785c';
          c.font = 'bold 36px Georgia';
          c.fillText('TESTING MASTERPIECE ASSET RENDER', 100, 100);
        }
      }
    ],
    format: { ar: '16:9', width: 1920 }
  });
}).catch(err => {
  console.error(err);
});
</script>
`;

fs.writeFileSync('test_img_render.html', testHtml);
console.log('Written test_img_render.html');

// Kareleri Playwright ile yakalar, 4 parçada paralel kodlar, sonra birleştirir.
// Kullanım: node render.js çıktı.mp4   |   node render.js --snap 3.5 12 ... (test kareleri)
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const path = require('path'), fs = require('fs');
const FPS = 30, url = 'file://' + path.join(__dirname, 'index.html');
async function open(b) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(url); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(200);
  return p;
}
(async () => {
  const b = await chromium.launch();
  if (process.argv[2] === '--snap') {
    const p = await open(b);
    for (const s of process.argv.slice(3)) {
      await p.evaluate((t) => window.seek(t), parseFloat(s));
      await p.locator('#stage').screenshot({ path: path.join(__dirname, `snap_${s}.png`) });
    }
    await b.close(); return;
  }
  const out = process.argv[2] || path.join(__dirname, 'goruntu.mp4');
  const p0 = await open(b); const total = await p0.evaluate(() => window.TOTAL); await p0.close();
  const N = Math.round(total * FPS), K = 4, per = Math.ceil(N / K), parts = [];
  await Promise.all([...Array(K)].map(async (_, k) => {
    const a = k * per, z = Math.min(N, a + per); if (a >= z) return;
    const part = path.join(__dirname, `part_${k}.mp4`); parts[k] = part;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', part]);
    const p = await open(b);
    for (let n = a; n < z; n++) {
      await p.evaluate((t) => window.seek(t), n / FPS);
      const buf = await p.screenshot({ type: 'jpeg', quality: 94, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (k === 0 && (n - a) % 100 === 0) console.log(`parça 0: ${n - a}/${z - a}`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await p.close();
  }));
  await b.close();
  const list = path.join(__dirname, 'parts.txt');
  fs.writeFileSync(list, parts.filter(Boolean).map((f) => `file '${f}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out]);
  parts.filter(Boolean).forEach((f) => fs.unlinkSync(f)); fs.unlinkSync(list);
  console.log('tamam', out);
})();

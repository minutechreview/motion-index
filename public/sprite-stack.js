// Sprite-stacking preview: a 56-slice strip of a Sri Lankan tuk-tuk (original art) drawn as a live turntable.
// Follows the sprite-stacking loop: rotate each slice about its symmetric centre, squash y by 0.75, lift 1 px per slice,
// nearest filtering, one outline around the finished stack, integer display scale. Only on-screen canvases are drawn.
const SRC = '/sprite-stack-tuk.png', COUNT = 56, W = 43, H = 86, SQUASH = 0.75, SPACING = 1, SPIN_MS = 8000;
const BW = 100, BH = 134, OUT = '#0b0a12';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const sheet = new Image();
let ready = false;
const live = new Set();

const layer = () => { const c = document.createElement('canvas'); c.width = BW; c.height = BH; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
const [body, bg] = layer(), [mask, mg] = layer(), [stage, sg] = layer();

function drawStack(turn) {
  bg.clearRect(0, 0, BW, BH);
  const cx = BW / 2, cy = BH - 38;
  for (let z = 0; z < COUNT; z++) {
    bg.setTransform(1, 0, 0, SQUASH, cx, cy - z * SPACING);
    bg.rotate(turn);
    bg.drawImage(sheet, z * W, 0, W, H, -W / 2, -H / 2, W, H);
  }
  bg.setTransform(1, 0, 0, 1, 0, 0);
  mg.globalCompositeOperation = 'source-over';
  mg.clearRect(0, 0, BW, BH);
  mg.drawImage(body, 0, 0);
  mg.globalCompositeOperation = 'source-in';
  mg.fillStyle = OUT;
  mg.fillRect(0, 0, BW, BH);
  sg.clearRect(0, 0, BW, BH);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) sg.drawImage(mask, dx, dy);
  sg.drawImage(body, 0, 0);
}

function paint(cv, turn) {
  const w = cv.clientWidth, h = cv.clientHeight, dpr = devicePixelRatio || 1;
  if (!w || !h) return;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const scale = Math.max(1, Math.floor(Math.min(cv.width / BW, cv.height / BH)));
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, cv.width, cv.height);
  const dx = Math.round((cv.width - BW * scale) / 2), dy = Math.round((cv.height - BH * scale) / 2);
  ctx.fillStyle = 'rgb(0 0 0 / .32)';
  ctx.beginPath();
  ctx.ellipse(cv.width / 2, dy + (BH - 38) * scale + 2 * scale, 23 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.drawImage(stage, 0, 0, BW, BH, dx, dy, BW * scale, BH * scale);
}

let raf = 0;
function frame(now) {
  raf = 0;
  const turn = reduced.matches ? Math.PI / 4 : (now % SPIN_MS) / SPIN_MS * Math.PI * 2;
  let any = false;
  for (const cv of live) {
    if (!cv.isConnected) { live.delete(cv); continue; }
    if (cv.closest('.tile.offscreen')) continue;
    if (!any) { drawStack(turn); any = true; }
    paint(cv, turn);
  }
  if (live.size && !document.hidden && !reduced.matches) raf = requestAnimationFrame(frame);
}
const kick = () => { if (ready && !raf) raf = requestAnimationFrame(frame); };

function adopt(root) {
  root.querySelectorAll?.('canvas.ss-cv').forEach(cv => { live.add(cv); });
  kick();
}
sheet.onload = () => { ready = true; adopt(document); };
sheet.src = SRC;
new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && adopt(n)))).observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener('visibilitychange', kick);
reduced.addEventListener('change', kick);

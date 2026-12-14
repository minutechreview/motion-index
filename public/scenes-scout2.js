// Previews for the 14 Dec 2026 scout picks: banana3-3d-poster (MIT), Vecto (GPL-3.0) and QRArt (MIT).
// Each is an original CSS/SVG evocation of the style, not the source's code or art. Motion lives in scenes-scout2.css;
// base styles are the finished frame, so reduced-motion users still see a complete scene.

// Spatial typography poster (banana3-3d-poster): depth plates (stage, back headline, product, front copy) on a 3D rig.
// The headline halves converge, the copy rises, the camera sweeps for parallax, then the plates fan apart as glass.
const headphones = `<svg class="sp-svg" viewBox="0 0 100 120" aria-hidden="true"><defs>
<linearGradient id="sp-fab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b74b8"/><stop offset=".55" stop-color="#253a78"/><stop offset="1" stop-color="#121c40"/></linearGradient>
<linearGradient id="sp-cush" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efe6d6"/><stop offset="1" stop-color="#b9ab94"/></linearGradient>
<linearGradient id="sp-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9edf3"/><stop offset=".5" stop-color="#8b95a6"/><stop offset="1" stop-color="#dfe4ec"/></linearGradient></defs>
<path d="M21 66 C19 14 81 14 79 66" fill="none" stroke="url(#sp-fab)" stroke-width="9" stroke-linecap="round"/>
<path d="M26 60 C26 25 74 25 74 60" fill="none" stroke="#0c1330" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
<rect x="18.5" y="58" width="5" height="16" rx="2" fill="url(#sp-steel)"/><rect x="76.5" y="58" width="5" height="16" rx="2" fill="url(#sp-steel)"/>
<rect x="7" y="70" width="25" height="38" rx="11" fill="url(#sp-fab)"/><rect x="26" y="73" width="8" height="32" rx="4" fill="url(#sp-cush)"/>
<rect x="68" y="70" width="25" height="38" rx="11" fill="url(#sp-fab)"/><rect x="66" y="73" width="8" height="32" rx="4" fill="url(#sp-cush)"/>
<path d="M11 76 C13 72 20 71 24 73" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/>
<path d="M72 76 C74 72 81 71 85 73" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/></svg>`;
const spatialPoster = `<div class="sp-stage"><div class="sp-rig">
<div class="sp-plate sp-bg" style="--n:-1"><i class="sp-floor"></i></div>
<div class="sp-plate sp-back" style="--n:-.35"><b class="sp-hl"><span class="sp-l">HU</span><span class="sp-r">SH</span></b><small class="sp-kicker">NOISE, CANCELLED</small><em class="sp-pill">PRE-ORDER</em></div>
<div class="sp-plate sp-hero" style="--n:.35"><i class="sp-shadow"></i>${headphones}</div>
<div class="sp-plate sp-front" style="--n:1"><small class="sp-tag">HALO · H2</small>
<div class="sp-copy sp-c1"><b>40 H</b><span>battery life</span></div><div class="sp-copy sp-c2"><b>ANC</b><span>quiet mode</span></div>
<b class="sp-slogan">Hear less.<br>Feel more.</b></div>
</div></div>`;

// Field-driven clone grid (Vecto): a Cloner fills the artboard and a radial Field drives each clone's scale, turn,
// corner rounding and colour. Only the field moves; every clone reads its distance to it in CSS.
const COLS = 14, ROWS = 8;
const clones = Array.from({ length: COLS * ROWS }, (_, k) => `<i style="--x:${k % COLS};--y:${Math.floor(k / COLS)}"></i>`).join('');
const fieldCloner = `<div class="vc-art"><div class="vc-grid">${clones}<i class="vc-field"></i></div></div>
<small class="vc-chip">CLONER 14 × 8</small><small class="vc-chip vc-chip2">RADIAL FIELD → SCALE · ROTATION · COLOR</small>`;

// Halftone QR art (QRArt): a real Level-H QR (version 4, it reads https://motion.minutechbuilds.com) drawn as small dots
// over artwork, with crisp finder eyes, timing tracks and format cells, and lighter dots inside the subject ellipse.
const QR = ['111111101110101000110001101111111', '100000101001010110010010101000001', '101110101010100001101101101011101',
  '101110100010011000010011101011101', '101110100111101011100101001011101', '100000101111111011000000001000001',
  '111111101010101010101010101111111', '000000001110001010110101000000000', '001110101001101110111011111100111',
  '010110011100100011010011011001001', '011111100111111101001110101100010', '100001010001100110001110110001110',
  '111111101110011011011101110111011', '011000000100001110001001101101001', '101000110100011100100010110010110',
  '100010000110101111110111010101110', '110100100010011110110001010110000', '111111000100001010110001101000001',
  '001010110010101101101110011100110', '111100000000100001011111101001110', '000011100001100101110010110111001',
  '111001011001100011011101001001001', '101001110110001010101110000101010', '101010001010000100101111100001110',
  '100100111111110000101010111111001', '000000001101111011100000100011101', '111111100101010010110011101011110',
  '100000100110011100111001100011111', '101110101101010000010110111111011', '101110101110000110100101010011101',
  '101110101110101000111110111000100', '100000100111111011111000011101100', '111111100100001101001001111001010'];
const QN = QR.length, QZ = 2, ALIGN = 26;
const inFinder = (r, c) => (r < 8 && c < 8) || (r < 8 && c >= QN - 8) || (r >= QN - 8 && c < 8);
const inAlign = (r, c) => Math.abs(r - ALIGN) <= 2 && Math.abs(c - ALIGN) <= 2;
const isFixed = (r, c) => r === 6 || c === 6 || (r === 8 && (c <= 8 || c >= QN - 8)) || (c === 8 && (r <= 8 || r >= QN - 8));
const inSubject = (r, c) => Math.hypot(((c + .5) / QN - .5) / .29, ((r + .5) / QN - .56) / .38) < 1;
const qrPaths = (() => {
  const out = { fixedDark: '', fixedLight: '', dotDarkOut: '', dotLightOut: '', dotDarkIn: '', dotLightIn: '' };
  const dot = (x, y) => `M${(x + .27).toFixed(2)} ${(y + .5).toFixed(2)}a.23 .23 0 1 0 .46 0a.23 .23 0 1 0-.46 0`;
  for (let r = 0; r < QN; r++) for (let c = 0; c < QN; c++) {
    if (inFinder(r, c) || inAlign(r, c)) continue;
    const dark = QR[r][c] === '1', x = c + QZ, y = r + QZ;
    if (isFixed(r, c)) { out[dark ? 'fixedDark' : 'fixedLight'] += `M${x} ${y}h1v1h-1z`; continue; }
    out[`dot${dark ? 'Dark' : 'Light'}${inSubject(r, c) ? 'In' : 'Out'}`] += dot(x, y);
  }
  return out;
})();
const eye = (x, y, size, cls) => `<g class="hq-eye ${cls}" style="transform-origin:${x + size / 2}px ${y + size / 2}px">
<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${size * .2}" class="hq-ink"/><rect x="${x + 1}" y="${y + 1}" width="${size - 2}" height="${size - 2}" rx="${size * .14}" class="hq-paper"/>
<rect x="${x + 2}" y="${y + 2}" width="${size - 4}" height="${size - 4}" rx="${size * .1}" class="hq-ink"/></g>`;
const QV = QN + QZ * 2;
const halftoneQr = `<div class="hq-card"><svg class="hq-svg" viewBox="0 0 ${QV} ${QV}" aria-hidden="true"><defs>
<linearGradient id="hq-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7a8f4"/><stop offset=".55" stop-color="#f3b5c4"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>
<radialGradient id="hq-skin" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ff9a7a"/><stop offset="1" stop-color="#c2415d"/></radialGradient>
<linearGradient id="hq-coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b3fd1"/><stop offset="1" stop-color="#22195e"/></linearGradient></defs>
<clipPath id="hq-clip"><rect x="${QZ}" y="${QZ}" width="${QN}" height="${QN}"/></clipPath>
<g class="hq-art" clip-path="url(#hq-clip)"><rect width="${QV}" height="${QV}" fill="url(#hq-sky)"/><circle cx="25" cy="12" r="7" fill="#ffe27a"/>
<path d="M2 26 L12 17 L19 24 L27 15 L35 25 V35 H2Z" fill="#7a6cf0" opacity=".55"/>
<path d="M7 37 C7 28 12 25.5 18.5 25.5 S30 28 30 37Z" fill="url(#hq-coat)"/><rect x="16" y="20" width="5" height="7" rx="2" fill="#b83a55"/>
<ellipse cx="18.5" cy="15.5" rx="6.2" ry="7.4" fill="url(#hq-skin)"/><path d="M12.2 14.5 C12 7.5 25 6.6 25 13.4 C22 10.6 16 10.4 12.2 14.5Z" fill="#2a1d4f"/></g>
<g class="hq-dots"><path class="hq-ink" d="${qrPaths.fixedDark}"/><path class="hq-paper" d="${qrPaths.fixedLight}"/>
<g class="hq-out"><path class="hq-ink" d="${qrPaths.dotDarkOut}"/><path class="hq-paper" d="${qrPaths.dotLightOut}"/></g>
<g class="hq-in"><path class="hq-ink" d="${qrPaths.dotDarkIn}"/><path class="hq-paper" d="${qrPaths.dotLightIn}"/></g></g>
<ellipse class="hq-mask" cx="${QV / 2}" cy="${QZ + QN * .56}" rx="${QN * .29}" ry="${QN * .38}"/>
${eye(QZ, QZ, 7, 'e1')}${eye(QZ + QN - 7, QZ, 7, 'e2')}${eye(QZ, QZ + QN - 7, 7, 'e3')}${eye(QZ + ALIGN - 2, QZ + ALIGN - 2, 5, 'e4')}
</svg><i class="hq-scan"></i></div>
<small class="hq-meta">LEVEL H · 33 × 33</small><b class="hq-ok">✓ SCANS</b>`;

export const scout2Shapes = {
  'spatial-poster': spatialPoster,
  'field-cloner': fieldCloner,
  'halftone-qr': halftoneQr,
};

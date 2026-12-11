// Previews for the styles from Vincentwei1021's 15 Motion Design Styles (mg-styles-15, MIT). Each is an original CSS
// evocation of the style, not the film's code or frames. Motion lives in scenes-mg.css.

// Line-boil cel animation: three hand-wobbled drawings of the same flame and title, cycled on twos so the lines boil.
const flame = (k) => {
  const w = [[0, 0, 0], [1.2, -0.8, 0.6], [-0.9, 0.7, -1]][k];
  return `<g class="cb-v cb-v${k}"><path d="M${50 + w[0]} ${12 + w[1]} C${70 + w[2]} 34 ${76 - w[0]} 52 ${66 + w[1]} 68 C${58 - w[2]} 80 ${42 + w[0]} 80 ${34 + w[2]} 68 C${24 - w[1]} 52 ${30 + w[0]} 34 ${50 + w[1]} ${12 - w[2]}Z" class="cb-red"/>
<path d="M${50 - w[2]} ${40 + w[0]} C${60 + w[1]} 52 ${60} 64 ${50 + w[0]} 70 C${40 - w[1]} 64 ${40 + w[2]} 52 ${50 - w[0]} ${40 + w[1]}Z" class="cb-yel"/>
<circle cx="${44 + w[1] * .5}" cy="58" r="2.6" class="cb-ink"/><circle cx="${56 + w[0] * .5}" cy="58" r="2.6" class="cb-ink"/></g>`;
};
const celBoil = `<div class="cb-paper"></div><div class="cb-fig"><svg viewBox="0 0 100 90">${[0, 1, 2].map(flame).join('')}</svg></div>
<div class="cb-fx"><i class="cb-puff p1"></i><i class="cb-puff p2"></i><i class="cb-puff p3"></i><i class="cb-star"></i></div>
<div class="cb-title">${[0, 1, 2].map(k => `<b class="cb-v cb-v${k}">HAND MADE</b>`).join('')}</div>
<i class="cb-match"></i>`;

// Flat vector one-take: a dot drops and becomes the sun, the city pops up, a bubble wipes to icons and a lockup.
const fvTowers = [[8, 30, '#ff5a4e'], [20, 46, '#fff6e9'], [33, 36, '#2ee6a8'], [62, 52, '#fff6e9'], [75, 34, '#ffc62b'], [87, 42, '#ff5a4e']]
  .map(([x, h, c], i) => `<i style="left:${x}%;height:${h}%;background:${c};--d:${(0.9 + i * 0.09).toFixed(2)}s"></i>`).join('');
const flatExplainer = `<div class="fv-world"><i class="fv-sun"></i><div class="fv-city">${fvTowers}</div><div class="fv-win"><i class="fv-head"></i><i class="fv-desk"></i></div></div>
<i class="fv-wipe"></i><div class="fv-icons"><i class="fv-bar"></i><i class="fv-tick">✓</i><i class="fv-heart">♥</i></div>
<div class="fv-logo"><i></i>boldly</div>`;

// One-line drawing: a single gold path (seed, sapling, house, skyline, loop) with a glowing tip riding the same path.
const olPath = 'M10 72 C14 70 18 70 20 66 C21 60 20 54 22 50 C24 46 28 44 30 40 C26 40 22 38 22 34 C26 34 29 37 30 40 C31 36 34 33 38 34 C37 38 33 40 30 40 C33 44 36 48 38 52 L38 72 L38 46 L52 34 L66 46 L66 72 L72 72 L72 56 L80 56 L80 64 L86 64 L86 50 L92 50 L92 72 H104 A10 10 0 1 0 103.9 72';
const oneLine = `<svg class="ol-svg" viewBox="0 0 120 90"><circle class="ol-fill" cx="104" cy="62" r="0"/><path class="ol-line" pathLength="1" d="${olPath}"/><path class="ol-tip" pathLength="1" d="${olPath}"/></svg><div class="ol-word">ONE LINE</div>`;

// Icon morph chain: one shape, clip-path polygons with the same point count, so it morphs through a circle each time.
const morphChain = `<i class="mc-bg"></i><i class="mc-shape"></i><small class="mc-word">ONE SHAPE · FOUR ICONS</small>`;

// Sticker explainer canvas: one big canvas the camera travels across.
const seTiles = Array.from({ length: 12 }, (_, i) => `<i style="--d:${(2.1 + (i * 7 % 12) * 0.07).toFixed(2)}s">${['Li', 'Co', 'Au', 'Si', 'Al', 'Cu', 'Ni', 'Fe', 'Sn', 'In', 'Ga', 'Nd'][i]}</i>`).join('');
const stickerExplainer = `<div class="se-cam"><div class="se-canvas">
<div class="se-phone"><i></i></div><svg class="se-lead" viewBox="0 0 40 30"><path d="M2 26 L18 8 H38"/></svg><span class="se-label">12 PARTS</span>
<div class="se-grid">${seTiles}</div>
<div class="se-chart"><i style="--h:38%"></i><i style="--h:62%"></i><i style="--h:94%"></i><b class="se-count"></b></div>
<div class="se-title"><b>70+</b><small>ELEMENTS IN ONE PHONE</small></div>
</div></div>`;

// Sci-fi HUD lock-on: rings, radar, data columns and brackets; the whole display turns orange on lock.
const hudCol = Array.from({ length: 6 }, (_, i) => `<i style="--d:${(i * 0.13).toFixed(2)}s">${(4821 + i * 377) % 9973}</i>`).join('');
const hudLock = `<div class="hd-ui"><i class="hd-hex"></i><i class="hd-ring hd-r1"></i><i class="hd-ring hd-r2"></i><i class="hd-ring hd-r3"></i><i class="hd-radar"></i>
<i class="hd-blip"></i><div class="hd-col c1">${hudCol}</div><div class="hd-col c2">${hudCol}</div>
<p class="hd-type">SCANNING SECTOR 7<span>_</span></p><div class="hd-lock"><i></i><i></i><i></i><i></i></div>
<b class="hd-locked">TARGET LOCKED</b><small class="hd-coord">N31°14′ E121°29′</small></div><i class="hd-scan"></i>`;

// Cut-out collage: a halftone head whose lid flips open (on 12 fps steps) and spills cut-outs over constructivist type.
const cutoutCollage = `<i class="cc-strip"></i><b class="cc-type t1">IDEAS</b><b class="cc-type t2">POUR OUT</b>
<div class="cc-head"><i class="cc-face"></i><i class="cc-jaw"></i><i class="cc-lid"></i></div>
<div class="cc-spill"><i class="cc-planet"></i><i class="cc-star"></i><i class="cc-bird"></i><i class="cc-rocket"></i></div><i class="cc-tape"></i>`;

// Synthwave title: grid floor, striped sun, mountains, chrome title slam and a neon script word, under VHS lines.
const synRays = Array.from({ length: 17 }, (_, k) => `<line x1="50" y1="0" x2="${50 + (k - 8) * 16}" y2="40"/>`).join('');
const synRows = Array.from({ length: 6 }, (_, k) => `<b style="animation-delay:${(-k * 0.2).toFixed(1)}s"></b>`).join('');
const synthwave = `<i class="syn-stars"></i><i class="syn-sun"></i><i class="syn-mtn"></i><div class="syn-floor"><svg viewBox="0 0 100 40" preserveAspectRatio="none">${synRays}</svg>${synRows}</div>
<b class="syn-chrome">NIGHT RUN</b><i class="syn-neon">midnight</i><i class="syn-osd">PLAY ▶</i><i class="syn-vhs"></i>`;

// Variety-show captions: a cat "clip" with punch-ins, popping layered captions, a burst frame and sweat drop.
const vcLetters = [...'SO CUTE'].map((c, i) => `<i style="--k:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
const varietyCaptions = `<div class="vc-clip"><i class="vc-cat"><i class="vc-ear l"></i><i class="vc-ear r"></i><i class="vc-eye l"></i><i class="vc-eye r"></i><i class="vc-nose"></i></i></div>
<b class="vc-cap">${vcLetters}</b><b class="vc-q">???</b><div class="vc-burst"><b>WHAT!!</b></div><i class="vc-sweat"></i><small class="vc-aside">(whisper) he knows</small>`;

export const mgShapes = {
  'cel-boil': celBoil,
  'flat-explainer': flatExplainer,
  'one-line': oneLine,
  'morph-chain': morphChain,
  'sticker-explainer': stickerExplainer,
  'hud-lock': hudLock,
  'cutout-collage': cutoutCollage,
  synthwave: synthwave,
  'variety-captions': varietyCaptions,
};

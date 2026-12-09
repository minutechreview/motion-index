import './sprite-stack.js';
// Preview scenes for styles found by the daily motion scout and approved by Rayan (9 Nov 2026).
// Each export is static markup; the motion lives in /scenes-scout.css. Base styles show the finished frame,
// so reduced-motion users still see a complete scene. All artwork is original; the creators are credited in the catalog.

// RPG dialogue box (from andyhuo520's vibe-knowledge "RPG 对话框" style): a pixel portrait and a typed message.
const rpgLine = 'A wild DEADLINE appeared!';
const rpgDialog = `<div class="rg-sky"></div><div class="rg-hills"></div><div class="rg-ground"></div>
<div class="rg-hero"><i></i></div>
<div class="rg-box"><div class="rg-face"><i></i></div><div class="rg-text"><small>NARRATOR</small><p>${[...rpgLine]
  .map((ch, k) => `<span style="--k:${k}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('')}</p></div><b class="rg-next">▼</b></div>`;

// Golden hour to night (from Moh4696's open-3d-skills three.js pavilion scene): one place, relit from sunset to night.
const columns = [0, 1, 2, 3, 4].map(k => `<i style="--k:${k}"></i>`).join('');
const lamps = [0, 1, 2, 3].map(k => `<div class="dn-lamp" style="--k:${k}"><i></i></div>`).join('');
const stars = Array.from({ length: 14 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--y:${(k * 23) % 42}%;--k:${k}"></i>`).join('');
const dayNight = `<div class="dn-sky"></div><div class="dn-stars">${stars}</div><div class="dn-sun"></div><div class="dn-lawn"></div>
<div class="dn-path"></div>${lamps}<div class="dn-shadow"></div>
<div class="dn-pavilion"><div class="dn-dome"></div><div class="dn-cols">${columns}</div><div class="dn-glow"></div><div class="dn-base"></div></div>
<div class="dn-tag"><b class="dn-time"></b><small>SAME SCENE · RELIT</small></div>`;

// Flat drawing to 3D (from Samnang Aing's flat-to-3d): a floor plan tilts up and its walls stand into a house.
const walls = [['n', 0, 0, 100, 0], ['s', 0, 100, 100, 100], ['w', 0, 0, 0, 100], ['e', 100, 0, 100, 100], ['i', 0, 55, 60, 55], ['j', 60, 55, 60, 100]]
  .map(([k, x1, y1, x2, y2]) => `<i class="ft-wall ft-${x1 === x2 ? 'v' : 'h'}" style="--x:${x1}%;--y:${y1}%;--l:${Math.abs(x2 - x1 + y2 - y1)}%"></i>`).join('');
const flatTo3d = `<div class="ft-grid"></div><div class="ft-stage"><div class="ft-plan"><div class="ft-floor"></div>${walls}
<i class="ft-door"></i><i class="ft-room" style="--x:8%;--y:10%">LIVING</i><i class="ft-room" style="--x:8%;--y:66%">BED</i><i class="ft-room" style="--x:66%;--y:66%">BATH</i></div></div>
<div class="ft-tag"><b>PLAN</b><b>→ 3D</b><small>SCROLL TO BUILD</small></div>`;

// Threads of light type (from kubai's pro-threads): a word woven from fine glowing threads with light running along them.
const threadType = `<div class="tt-haze"></div><div class="tt-word" data-w="GLOW">GLOW</div><div class="tt-word tt-sweep" data-w="GLOW">GLOW</div>
<small class="tt-cap">WOVEN FROM LIGHT</small>`;

// Living ASCII field (from yusen-dev's living-ascii): a still landscape rebuilt as stroke glyphs that sway in the wind.
const asciiCells = Array.from({ length: 14 * 22 }, (_, k) => {
  const x = k % 22, y = Math.floor(k / 22);
  const sky = y < 5;
  return `<i style="--x:${x};--y:${y};--h:${sky ? 205 - y * 4 : 70 + (y * 7 + x * 3) % 40}">${sky ? (x + y) % 5 ? '·' : '-' : '|'}</i>`;
}).join('');
const livingAscii = `<div class="la-grid">${asciiCells}</div><small class="la-cap">STILL IMAGE → LIVING LOOP</small>`;

// Animated app splash (from seyedmostafahasani's react-native-splash-motion): launch colour, the logo mark draws
// itself and pulses while the app loads, then it bursts outward to reveal the app.
const splashRows = [0, 1, 2].map(k => `<div class="sp-row" style="--k:${k}"><i></i><b></b></div>`).join('');
const splashMotion = `<div class="sp-phone"><div class="sp-app"><div class="sp-bar"><i></i><b></b></div>${splashRows}</div>
<div class="sp-splash"><svg class="sp-mark" viewBox="0 0 100 100"><circle class="sp-ring" cx="50" cy="50" r="34"/>
<path class="sp-wave" d="M30 54 Q40 36 50 50 T70 46"/><circle class="sp-dot" cx="70" cy="46" r="5"/></svg><i class="sp-load"></i></div></div>
<small class="sp-cap">LAUNCH → LOGO → APP</small>`;

// Moving-film explainer (from Peter Yang's video-explainer "Motion" mode): one hero visual that keeps changing on the
// spoken word. A route draws node by node, callouts pop as it arrives, the camera dives in, a number lands, captions track.
const veNodes = [[22, 62, 'TOPIC'], [80, 30, 'SCRIPT'], [138, 58, 'VIDEO']]
  .map(([x, y, t], k) => `<g class="ve-node ve-n${k}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="7"/><text x="${x}" y="${y + 17}">${t}</text></g>`).join('');
const movingExplainer = `<div class="ve-cam"><svg class="ve-hero" viewBox="0 0 160 90"><path class="ve-route" d="M22 62 C45 62 55 30 80 30 S115 58 138 58"/>${veNodes}</svg>
</div><div class="ve-num"><b>60</b><small>SECONDS</small></div><p class="ve-cap">turn any topic into a video</p>`;

// 3D ASCII bloom (from Edward Jones's ascii-art): a flower built from text characters in 3D. It opens petal by petal
// while it turns, holds, then the wind lifts every glyph away and it grows back. Glyphs face the camera as it turns.
const bloomGlyph = t => '@%#*+=-:'[Math.min(7, Math.floor(t * 8))];
const bloomPetals = [[0, 5, 30, 4], [36, 5, 20, 12]].flatMap(([turn, count, size, lift], layer) =>
  Array.from({ length: count }, (_, petal) => [2, 4, 6, 8, 10, 12].flatMap(step => {
    const r = size * step / 12, half = 15 * Math.sin(Math.PI * step / 13);
    return [-1, 0, 1].map(side => {
      const a = turn + petal * 72 + side * half * 0.6, z = lift + r * r / size * 0.8;
      return `<i style="--a:${a}deg;--d:${(layer * 6 + step) * 0.04}s;transform:rotateZ(${a}deg) translateX(${r}cqmin) translateZ(${z}cqmin) var(--face)">${bloomGlyph(step / 13 + layer * 0.1)}</i>`;
    });
  })).flat()).join('');
const bloomStem = Array.from({ length: 6 }, (_, k) => `<i class="ab-st" style="--a:0deg;transform:translateZ(${-k * 6}cqmin) var(--face)">|</i>`).join('');
const asciiBloom = `<div class="ab-stage"><div class="ab-flower">${bloomStem}<i class="ab-core" style="--a:0deg;transform:translateZ(6cqmin) var(--face)">@</i>${bloomPetals}</div></div>
<small class="ab-cap">BLOOM → TURN → BLOW AWAY</small>`;

// Paper pop-up story (from xikhar/papercraft): cut-paper layers with fibre grain fold up out of a book while the camera
// drifts through them; paper figures pop up last. Each layer is a flat card hinged at its base and tilted back in z.
const paperLayers = ['sky', 'hills', 'rock', 'mid', 'front'].map((name, k) => `<i class="pp-l pp-${name}" style="--k:${k}"></i>`).join('');
const paperPopup = `<div class="pp-cam"><div class="pp-book"><b class="pp-page"></b><b class="pp-page pp-r"></b>${paperLayers}
<i class="pp-sun"></i><i class="pp-fig" style="--x:30%;--k:5"></i><i class="pp-fig" style="--x:39%;--k:6"></i></div></div>
<small class="pp-cap">FOLD OPEN → TELL THE STORY</small>`;

// Lit pixel scene (from xikhar/pixelcore): a chunky night street built from square blocks. Lamp and window light pools
// breathe, one window flickers, rain pixels fall in steps and a train crosses far behind. Rain columns are pseudo-random.
const pixelRain = Array.from({ length: 22 }, (_, k) => `<i style="--x:${(k * 37 + 11) % 97}%;--d:${(k * 0.37) % 1.6}s;--s:${1.1 + (k % 3) * 0.25}s"></i>`).join('');
const pixelScene = `<div class="px-sky"></div><div class="px-train"><b></b><b></b><b></b></div>
<div class="px-city"><u class="px-b1"></u><u class="px-b2"></u><u class="px-b3"></u></div>
<i class="px-win" style="--x:18%;--y:46%"></i><i class="px-win px-fl" style="--x:30%;--y:60%"></i><i class="px-win" style="--x:70%;--y:50%"></i><i class="px-win" style="--x:82%;--y:64%"></i>
<div class="px-lamp"><span></span><b></b></div><div class="px-pool"></div><div class="px-ground"></div><div class="px-puddle"></div>
<div class="px-rain">${pixelRain}</div><small class="px-cap">LIT PIXELS</small>`;

// Sprite stacking (from danielwh2/sprite-stacking): a canvas turntable of a 56-slice pixel tuk-tuk, drawn by /sprite-stack.js.
const spriteStack = `<canvas class="ss-cv"></canvas><small class="ss-cap">56 SLICES → 360°</small>`;

// Liquid glass controls (from bilalgursen/liquid-glass): an original CSS evocation, not the WebGL lens. The tab lens carries
// a magnified copy of the labels, the switch knob swells into clear glass, badge letters grow as they pass the rim.
const lgTabs = ['Home', 'Mixes', 'Radio'].map(t => `<span>${t}</span>`).join('');
const lgFlow = [...'LIQUID · GLASS · '].map((ch, k) => `<i style="--k:${k}">${ch === ' ' ? '&nbsp;' : ch}</i>`).join('');
const liquidGlass = `<div class="lg-page"><div class="lg-bg lg-a"></div><div class="lg-bg lg-b"></div><div class="lg-word">glass</div></div>
<div class="lg-sweep"></div>
<div class="lg-tabs"><div class="lg-row">${lgTabs}</div><div class="lg-lens"><div class="lg-row">${lgTabs}</div></div></div>
<div class="lg-switch"><b></b></div><div class="lg-badge">${lgFlow}</div>
<small class="lg-cap">REFRACTING LENS · SPRINGS</small>`;

export const scoutShapes = {
  'rpg-dialog': rpgDialog,
  'day-night': dayNight,
  'flat-to-3d': flatTo3d,
  'thread-type': threadType,
  'living-ascii': livingAscii,
  'splash-motion': splashMotion,
  'moving-explainer': movingExplainer,
  'ascii-bloom': asciiBloom,
  papercraft: paperPopup,
  pixelcore: pixelScene,
  'sprite-stacking': spriteStack,
  'liquid-glass': liquidGlass,
};

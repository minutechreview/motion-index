// Previews for open-licence sources: anidoodle (Apache-2.0), Sakuga VFX, line-art-animation, WebGL Fluid Simulation and
// cinetic (MIT). Each is an original CSS/SVG evocation of the style, not the source's code. Motion lives in scenes-oss.css.

// Chalkboard lesson (anidoodle): eraser sweep leaves ghosts, then the title, underline, diagram and labels are written on.
const chalkboard = `<svg width="0" height="0" class="ch-defs" aria-hidden="true"><filter id="ch-chalk" filterUnits="userSpaceOnUse" x="-4" y="-4" width="144" height="78"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/><feTurbulence type="fractalNoise" baseFrequency="2.4" seed="2" result="t"/>
<feColorMatrix in="t" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -2.2 1.7" result="tooth"/><feComposite in="d" in2="tooth" operator="in"/></filter></svg>
<i class="ch-ghost">HOMEWORK p.42</i><i class="ch-eraser"></i>
<b class="ch-title">THE WATER CYCLE</b><i class="ch-under u1"></i><i class="ch-under u2"></i>
<svg class="ch-art" viewBox="0 0 136 70"><g filter="url(#ch-chalk)"><rect class="ch-box" width="136" height="70"/>
<circle class="ch-sun" cx="22" cy="24" r="9"/><path class="ch-ray" pathLength="1" d="M22 9v-4M22 39v4M7 24h-4M37 24h4M11 13l-3-3M33 35l3 3M33 13l3-3M11 35l-3 3"/>
<path class="ch-cloud" pathLength="1" d="M78 30c-6 0-8-8-2-10c0-7 9-9 12-4c3-5 12-4 12 3c6 0 7 9 0 11z"/>
<path class="ch-rain" pathLength="1" d="M82 36l-3 7M90 36l-3 7M98 36l-3 7"/>
<path class="ch-arrow" pathLength="1" d="M46 58c10 2 20-6 24-20M66 41l4-4 2 5"/>
<path class="ch-sea" pathLength="1" d="M8 60c6-3 10 3 16 0s10 3 16 0 10 3 16 0 10 3 16 0 10 3 16 0"/></g></svg>
<i class="ch-label l1">rises</i><i class="ch-label l2">cloud</i><i class="ch-note">repeat!</i>`;

// Single-line engraving (anidoodle): one Archimedean spiral filled as a ribbon whose width follows a lit-sphere tone field.
const engravingPath = (() => {
  const pitch = 5, rMax = 99, light = [-0.62, -0.5, 0.6], len = Math.hypot(...light), L = light.map(v => v / len);
  const tone = (x, y) => {
    const dx = (x - 6) / 62, dy = (y + 4) / 62, d2 = dx * dx + dy * dy;
    if (d2 > 1) return d2 < 1.05 ? 0.12 : 0.86 + 0.06 * Math.sin(x * 0.11 + y * 0.07);
    const nz = Math.sqrt(1 - d2), lit = Math.max(0, dx * L[0] + dy * L[1] + nz * L[2]);
    const crater = Math.exp(-((dx - 0.25) ** 2 + (dy - 0.2) ** 2) / 0.02) * 0.35 + Math.exp(-((dx + 0.3) ** 2 + (dy - 0.35) ** 2) / 0.012) * 0.3;
    return Math.max(0, Math.min(1, 0.6 - lit * 0.62 + crater));
  };
  const left = [], right = [];
  for (let th = 0.4; pitch * th / (2 * Math.PI) < rMax;) {
    const r = pitch * th / (2 * Math.PI), x = r * Math.cos(th), y = r * Math.sin(th);
    const w = pitch * (0.08 + 0.42 * tone(x, y)), nx = Math.cos(th), ny = Math.sin(th);
    left.push(`${(100 + x + nx * w).toFixed(1)} ${(100 + y + ny * w).toFixed(1)}`);
    right.push(`${(100 + x - nx * w).toFixed(1)} ${(100 + y - ny * w).toFixed(1)}`);
    th += Math.min(0.5, 2.6 / Math.max(r, 1));
  }
  return `M${left.join('L')}L${right.reverse().join('L')}Z`;
})();
const lineEngraving = `<div class="le-plate"><svg class="le-svg" viewBox="0 0 200 200"><path d="${engravingPath}"/></svg></div><small class="le-cap">ONE LINE · NEVER LIFTED</small>`;

// Form-watching mascot (anidoodle): a pencil-and-wash character tracks typing, hides its eyes for the password, peeks, cheers.
const formMascot = `<div class="fm-buddy"><svg class="fm-svg" viewBox="0 0 80 90"><path class="fm-wash" d="M14 52c-2-20 10-36 27-36s28 15 26 35c-1 18-12 28-27 28S15 70 14 52z"/>
<path class="fm-body" d="M15 51c-1-19 10-34 26-34s27 15 25 34c-1 17-12 27-26 27S16 68 15 51z"/>
<g class="fm-eyes"><circle cx="31" cy="44" r="6" class="fm-white"/><circle cx="51" cy="44" r="6" class="fm-white"/><g class="fm-pupils"><circle cx="32" cy="45" r="2.6"/><circle cx="52" cy="45" r="2.6"/></g></g>
<path class="fm-mouth" d="M34 60c4 4 10 4 14 0"/><path class="fm-arm a1" d="M18 58c-6 4-8 10-6 16"/><path class="fm-arm a2" d="M64 58c6 4 8 10 6 16"/></svg></div>
<div class="fm-form"><small>Email</small><div class="fm-field f1"><span class="fm-typed">ana@studio.co</span></div>
<small>Password <em class="fm-show">Show</em></small><div class="fm-field f2"><span class="fm-dots">••••••••</span><span class="fm-plain">sunrise8</span></div>
<b class="fm-btn">Sign up</b></div>`;

// Anime impact controls (Sakuga VFX): the button squashes, flashes inverted for a frame and throws a burst, smoke and a sound word.
const sakugaUi = `<div class="sk-hit"><i class="sk-burst"></i><i class="sk-puff p1"></i><i class="sk-puff p2"></i><i class="sk-puff p3"></i><i class="sk-puff p4"></i>
<b class="sk-btn">Confirm</b><b class="sk-word sk-w1">ドン!</b></div>
<div class="sk-toggle"><i class="sk-flood"></i><i class="sk-knob"></i><i class="sk-drop d1"></i><i class="sk-drop d2"></i><i class="sk-drop d3"></i></div><b class="sk-word sk-w2">カチッ</b>`;

// Ink-line walkers (line-art-animation): a pen-drawn figure walks a street while the light runs from day to night.
const inkWalkers = `<svg class="iw-svg" viewBox="0 0 160 100"><g class="iw-ink">
<path class="iw-ground" d="M0 84 H160"/><path d="M14 84 V48 L32 34 L50 48 V84 M26 84 V68 H38 V84"/><rect class="iw-win" x="20" y="52" width="8" height="8"/><rect class="iw-win" x="36" y="52" width="8" height="8"/>
<path d="M104 84 V40 H140 V84 M104 40 L122 28 L140 40"/><rect class="iw-win" x="110" y="48" width="9" height="10"/><rect class="iw-win" x="125" y="48" width="9" height="10"/><rect class="iw-win" x="117" y="64" width="9" height="12"/>
<path d="M76 84 V44 M72 44 H80"/><circle class="iw-lamp" cx="76" cy="47" r="2.4"/>
<path class="iw-cat" d="M146 84 c0-6 2-9 5-9 l1-3 1 3 c3 0 4 3 4 9 M157 82 c3 0 4-3 3-6"/>
<g class="iw-walker"><g class="iw-bob">
<path class="iw-leg l1" d="M0 -14 L-1 -6 L1 0"/><path class="iw-leg l2" d="M0 -14 L-1 -6 L1 0"/>
<path class="iw-coat" d="M-3 -28 C-4 -22 -4 -17 -3 -14 H3 C4 -17 4 -22 3 -28 Z"/><circle class="iw-head" cx="0" cy="-32" r="3.4"/><path class="iw-hat" d="M-4.6 -34.5 H4.6 M-3 -34.5 V-37.5 H3 V-34.5"/>
<path class="iw-scarf" d="M-2 -27.5 C-6 -27 -9 -25 -11 -26"/>
<g class="iw-arm"><path d="M0 -27 L1 -20 L2 -15"/><path class="iw-case" d="M-1 -15 H5 V-10 H-1 Z"/></g></g></g>
</g></svg>`;

// Ink and smoke fluid (WebGL Fluid Simulation): dye splats pushed through a fixed swirl field, with hue drift, bloom and rays.
const fluidInk = `<svg width="0" height="0" class="fl-defs" aria-hidden="true"><filter id="fl-swirl" x="-20%" y="-20%" width="140%" height="140%">
<feTurbulence type="fractalNoise" baseFrequency="0.009 0.013" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
<div class="fl-hue"><div class="fl-dye"><i class="fl-splat s1"></i><i class="fl-splat s2"></i><i class="fl-splat s3"></i><i class="fl-splat s4"></i><i class="fl-splat s5"></i></div></div><i class="fl-rays"></i>`;

// Trailer-style launch film (cinetic): the input bar becomes the playhead, the camera dives into a tile, type cuts on, the bar becomes the mark.
const launchCut = `<div class="lc-tiles"><i class="lc-tile t1"></i><i class="lc-tile t2"><b>SHIP</b></i><i class="lc-tile t3"></i></div>
<div class="lc-bar"><span class="lc-typed">make a launch film for our app</span><i class="lc-caret"></i></div><i class="lc-head"></i>
<b class="lc-word">IT.</b><div class="lc-mark"><i class="lc-ring"></i><i class="lc-stem"></i><b>nova</b></div>`;

export const ossShapes = {
  chalkboard: chalkboard,
  'line-engraving': lineEngraving,
  'form-mascot': formMascot,
  'sakuga-ui': sakugaUi,
  'ink-walkers': inkWalkers,
  'fluid-ink': fluidInk,
  'launch-cut': launchCut,
};

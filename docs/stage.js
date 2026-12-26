// The scene of the first page. Own work, plain WebGL 2.
(() => {
'use strict';
const root = document.querySelector('[data-stage]'); if (!root) return;
const test = root.dataset.at !== undefined, calm = matchMedia('(prefers-reduced-motion: reduce)'), close = document.querySelector('[data-close]');
const MARK = [[[-.4921,.9954],[-.5265,.9938],[-.5644,.9896],[-.5963,.9838],[-.6314,.9748],[-.6608,.965],[-.6929,.9516],[-.7231,.9359],[-.7516,.9179],[-.775,.9004],[-.7999,.8786],[-.8228,.8546],[-.8437,.8287],[-.8624,.801],[-.8771,.7752],[-.8916,.744],[-.9025,.7154],[-.9127,.6811],[-.9204,.6452],[-.9256,.6079],[-.928,.5739],[-.9284,.0999],[-.9252,.029],[-.918,-.0396],[-.9071,-.1061],[-.8991,-.143],[-.8899,-.1794],[-.8796,-.2149],[-.868,-.2497],[-.8554,-.2838],[-.8379,-.3254],[-.8228,-.358],[-.8023,-.3977],[-.7847,-.4287],[-.7613,-.4664],[-.7414,-.4959],[-.7152,-.5317],[-.6931,-.5596],[-.6643,-.5935],[-.6401,-.6198],[-.6087,-.6518],[-.5487,-.7068],[-.5135,-.7359],[-.4696,-.7695],[-.4318,-.7963],[-.3848,-.8271],[-.3444,-.8517],[-.2946,-.8799],[-.2518,-.9023],[-.1993,-.9279],[-.1544,-.9482],[-.1087,-.9674],[-.0663,-.9841],[-.0463,-.9901],[-.0221,-.9943],[.0037,-.9955],[.0284,-.9935],[.0526,-.9885],[.0808,-.9785],[.1362,-.956],[.1814,-.9362],[.2257,-.9154],[.3113,-.8707],[.3526,-.8469],[.3928,-.8221],[.4318,-.7963],[.4696,-.7695],[.5063,-.7416],[.5347,-.7186],[.5691,-.6888],[.5957,-.6643],[.6214,-.6391],[.6504,-.6087],[.6105,-.6319],[.5726,-.6525],[.4956,-.6901],[.4489,-.7102],[.4096,-.7256],[.3701,-.7397],[.3303,-.7525],[.2902,-.7641],[.25,-.7743],[.2096,-.7832],[.1689,-.7907],[.1282,-.797],[.0873,-.8018],[.0464,-.8053],[.0054,-.8073],[-.0543,-.8077],[-.0821,-.8058],[-.1097,-.8022],[-.1371,-.7971],[-.1642,-.7903],[-.1907,-.782],[-.2168,-.7721],[-.2422,-.7606],[-.267,-.7477],[-.2908,-.7334],[-.3138,-.7177],[-.3359,-.7006],[-.357,-.6823],[-.3769,-.6628],[-.3955,-.6421],[-.413,-.6204],[-.4292,-.5978],[-.453,-.5579],[-.4729,-.5159],[-.4886,-.4722],[-.4998,-.4271],[-.5045,-.3996],[-.5075,-.372],[-.5088,-.3255],[-.5075,-.2977],[-.5045,-.27],[-.4998,-.2425],[-.4912,-.2063],[-.4858,-.1886],[-.4729,-.1537],[-.4615,-.1283],[-.4486,-.1036],[-.4343,-.0797],[-.4186,-.0567],[-.4015,-.0346],[-.3832,-.0136],[-.357,.0127],[-.3359,.031],[-.3138,.048],[-.2908,.0638],[-.267,.078],[-.2398,.0921],[-.2537,.1194],[-.2629,.1409],[-.2707,.1629],[-.2773,.1854],[-.2826,.2082],[-.2864,.2313],[-.2889,.2546],[-.2901,.2779],[-.2899,.3013],[-.2883,.3246],[-.2853,.3479],[-.281,.3709],[-.2753,.3936],[-.2682,.4159],[-.2599,.4378],[-.2504,.4591],[-.2396,.4798],[-.2275,.4999],[-.2049,.5317],[-.1898,.5496],[-.1738,.5667],[-.1449,.5929],[-.1071,.6204],[-.0732,.6397],[-.0377,.6557],[-.0156,.6636],[.0068,.6702],[.045,.6781],[.0837,.6823],[.2306,.6842],[.3387,.6874],[.4454,.6933],[.544,.7017],[.6352,.7123],[.7191,.7248],[.8023,.7404],[.885,.7589],[.8751,.7789],[.8624,.801],[.8486,.822],[.8335,.842],[.8172,.8608],[.7999,.8786],[.7813,.8952],[.7618,.9106],[.7411,.9249],[.7194,.9379],[.6967,.9497],[.673,.9603],[.6484,.9695],[.6228,.9773],[.5737,.9881],[.5313,.9935],[.4871,.9955]],[[.9171,-.0465],[.9259,.0389],[.9284,.0999],[.9286,.5122],[.8454,.494],[.7532,.4771],[.6612,.4636],[.569,.4529],[.4627,.4439],[.3563,.4379],[.2426,.4344],[.0985,.4328],[.0784,.4302],[.0616,.4258],[.0429,.4183],[.0253,.4082],[.0093,.3958],[-.0049,.3814],[-.017,.3652],[-.0254,.35],[-.0329,.3312],[-.0379,.3116],[-.0401,.2915],[-.0395,.2712],[-.0361,.2513],[-.0321,.2374],[-.0228,.2162],[-.0121,.1991],[.001,.1836],[.016,.17],[.0352,.1571],[.0562,.1475],[.0784,.1412],[.0985,.1387],[.3929,.1384],[.3929,.1356],[.7328,.1322],[.7315,-.1116],[-.0401,-.1117],[-.0706,-.1144],[-.1005,-.1213],[-.1212,-.1286],[-.1409,-.1379],[-.1597,-.1492],[-.1773,-.1623],[-.1936,-.177],[-.2082,-.1932],[-.2213,-.2108],[-.2326,-.2296],[-.242,-.2494],[-.2493,-.27],[-.2546,-.2913],[-.2579,-.3129],[-.2589,-.3348],[-.2579,-.3567],[-.2546,-.3784],[-.248,-.4038],[-.2365,-.4322],[-.2237,-.4552],[-.2054,-.4798],[-.184,-.5017],[-.1597,-.5204],[-.1331,-.5356],[-.1088,-.5457],[-.0793,-.5538],[-.0488,-.5577],[-.0162,-.5579],[.036,-.5554],[.0881,-.5501],[.1337,-.5431],[.1794,-.534],[.2248,-.5228],[.2703,-.5094],[.322,-.4914],[.3671,-.4735],[.4119,-.4534],[.4564,-.4312],[.5007,-.4068],[.5447,-.3803],[.5882,-.3516],[.6313,-.3209],[.68,-.2831],[.7221,-.2479],[.7693,-.205],[.81,-.1652],[.867,-.1048]]], FILM = JSON.parse(root.dataset.stage), HURT = FILM.hurt, N = FILM.total, M = HURT.length, END = FILM.frozen;
const side = document.documentElement.dir === 'rtl' ? -1 : 1, steps = [...root.querySelectorAll('.step')], sky = root.querySelector('.sky');
function place() {
const h = innerHeight, y = h * .5; let p = 0; steps.forEach((e, i) => { const b = e.getBoundingClientRect(); if (i && b.top <= y) p = i + Math.min((y - b.top) / b.height, 1); });
if (p < 1 && steps[0]) { const b = steps[0].getBoundingClientRect(); p = Math.min(Math.max(-b.top / Math.max(1, b.height - y), 0), 1); } return p;
}
const clockAt = p => Math.min(Math.max((p - 2.04) / .82, 0), 1) * END, hud = root.querySelector('.hud'), show = n => hud?.querySelector(`[data-${n}]`), comma = 'comma' in root.dataset; let shown = '', ticks = [];
if (hud) { const bar = hud.querySelector('.times'); for (const t of HURT) { const i = document.createElement('i'); i.style.insetInlineStart = t / END * 100 + '%'; bar.append(i); ticks.push(i); } }
function tell(p) {
if (!hud) return; const c = clockAt(p), n = c > 0 ? HURT.filter(x => x <= c).length : 0, home = Math.round(Math.min(Math.max((p - 4.2) / .36, 0), 1) * M), left = Math.max(0, n - home), s = (c / 1000).toFixed(2).replace('.', comma ? ',' : '.'), state = p < 1.9 || p > 4.72 ? '' : p < 2.9 ? 'go' : p < 4.12 ? 'stop' : 'back', key = [left, s, state].join();
if (key === shown) return; shown = key; show('hurt').textContent = left; show('safe').textContent = N - left; show('time').textContent = s; hud.dataset.now = state; ticks.forEach((t, i) => t.classList.toggle('on', i < n)); hud.querySelector('.times b').style.inlineSize = c / END * 100 + '%';
}
function stills() {
const first = sky.querySelector('img'), all = [first]; if (!first) return; let on = 0;
const go = () => { const p = place(), i = Math.min(Math.floor(p + .25), 4); tell(p); if (i === on) return; if (!all[i]) { const box = first.closest('picture').cloneNode(true); for (const e of box.querySelectorAll('source, img')) for (const a of ['src', 'srcset']) if (e.hasAttribute(a)) e.setAttribute(a, e.getAttribute(a).replace(/-0(?=\.webp)/, '-' + i)); all[i] = box.querySelector('img'); all[i].classList.add('off'); sky.insertBefore(box, hud); all[i].getBoundingClientRect(); } all.forEach((x, k) => x?.classList.toggle('off', k !== i)); on = i; };
addEventListener('scroll', go, { passive: true }); go();
}
if (!test && (calm.matches || navigator.connection?.saveData)) return stills();
const { sin, cos, PI, min, max, abs, exp, floor, sqrt } = Math, clamp = (x, a = 0, b = 1) => min(max(x, a), b), mix = (a, b, t) => a + (b - a) * t;
const ease = x => (x = clamp(x), x * x * x * (x * (x * 6 - 15) + 10)), out = x => 1 - (1 - clamp(x)) ** 3;
const key = (p, k) => { let i = 0; while (i < k.length - 4 && p >= k[i + 2]) i += 2; return mix(k[i + 1], k[i + 3], ease((p - k[i]) / (k[i + 2] - k[i]))); };
const rnd = n => { const x = sin(n * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], lerp = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); };
const turn = (x, y, z, w) => { const l = Math.hypot(x, y, z) || 1, s = sin(w / 2) / l; return [x * s, y * s, z * s, cos(w / 2)]; };
const then = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const between = (a, b, t) => { const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1, q = a.map((x, i) => mix(x, b[i] * s, t)), l = Math.hypot(...q); return q.map(x => x / l); };
const spin = (q, v) => { const t = cross(q, v).map((x, i) => x + q[3] * v[i]), u = cross(q, t); return v.map((x, i) => x + 2 * u[i]); };
const times = (a, b) => { const r = new Float32Array(16); for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) r[c * 4 + l] = a[l] * b[c * 4] + a[4 + l] * b[c * 4 + 1] + a[8 + l] * b[c * 4 + 2] + a[12 + l] * b[c * 4 + 3]; return r; };
const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !test });
if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return stills();
const later = gl.getExtension('KHR_parallel_shader_compile');
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform vec3 uEye, uLook; uniform vec4 uMood, uFocus, uBlock, uWave; uniform vec3 uShield; uniform vec4 uTurn; uniform float uScale, uTime; uniform sampler2D uSdf; uniform vec4 uSpot; uniform vec2 uScan;
const vec3 KEY = vec3(-.42, .72, .553);
vec3 spin(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 unspin(vec4 q, vec3 v) { return spin(vec4(-q.xyz, q.w), v); }
float lamp(vec3 d, vec3 n, vec3 u, vec2 h, float s) { n = normalize(n); float k = dot(d, n); if (k <= 0.) return 0.; u = normalize(u - n * dot(u, n)); vec2 p = abs(vec2(dot(d, u), dot(d, cross(n, u))) / k) - h, e = smoothstep(vec2(s), vec2(-s), p); return e.x * e.y; }
vec3 room(vec3 d, float r) {
float s = .03 + r * .9; vec3 c = mix(vec3(.004, .008, .022), vec3(.03, .055, .125), smoothstep(-.7, .9, d.y));
c += vec3(1., 1.02, 1.07) * 3.4 / (1. + r) * lamp(d, vec3(-.42, .8, .44), vec3(1, 0, -.4), vec2(.72, .34), s);
c += vec3(.45, .68, 1.) * 2.2 / (1. + r) * lamp(d, vec3(.93, .1, .3), vec3(0, 1, 0), vec2(.95, .13), s);
c += vec3(.25, .42, .95) * 1.5 / (1. + r) * lamp(d, vec3(-.9, -.1, -.35), vec3(0, 1, 0), vec2(.9, .2), s);
c += vec3(.6, .74, 1.) * .3 * lamp(d, vec3(.1, .1, 1), vec3(1, 0, 0), vec2(1.2, .55), s + .35);
return c + vec3(1., .12, .06) * uMood.x * .5 * smoothstep(.2, 1., -d.y) ; }
float sweep(vec3 d) { return lamp(d, vec3(.16, .3, 1.), vec3(1., .75, 0.), vec2(1.6, .10), .02) + .55 * lamp(d, vec3(.34, .05, 1.), vec3(1., .75, 0.), vec2(1.6, .028), .015); }
vec2 mark(vec2 p) { return textureLod(uSdf, p / 2.3 + .5, 0.).xy; }
float shade(vec3 p) {
vec3 q = unspin(uTurn, p - uShield) / uScale, d = unspin(uTurn, KEY); if (abs(d.z) < .02) return 1.; float t = -q.z / d.z; if (t <= 0.) return 1.; vec2 h = q.xy + d.xy * t; if (max(abs(h.x), abs(h.y)) > 1.12) return 1.;
vec2 m = mark(h); float w = .015 + .05 * t; return mix(1., smoothstep(-w, w, min(m.x, m.y)), .85); }
float blur(vec3 p) { float z = dot(p - uEye, uLook); return clamp(abs(z - uFocus.x) / uFocus.x * uFocus.y - uFocus.z, 0., 1.); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
`;
const SOLID_V = HEAD + `
layout(location = 0) in vec3 aPos; layout(location = 1) in vec3 aNor; layout(location = 2) in vec4 iPos; layout(location = 3) in vec4 iRot; layout(location = 4) in vec4 iDat;
uniform mat4 uSee; uniform vec3 uSize; out vec3 vPos, vNor, vAt; flat out vec4 vDat; flat out vec3 vMid;
void main() { vAt = aPos; vDat = iDat; vMid = iPos.xyz; vPos = iPos.xyz + spin(iRot, aPos * iPos.w); vNor = spin(iRot, aNor); gl_Position = uSee * vec4(vPos, 1.); }`;
const SOLID_F = HEAD + `
in vec3 vPos, vNor, vAt; flat in vec4 vDat; flat in vec3 vMid; out vec4 o;
float fw;
float bar(vec2 p, float x0, float x1, float y, float h) { vec2 d = max(vec2(x0 - p.x, y - h - p.y), vec2(p.x - x1, p.y - y - h)); return smoothstep(fw, -fw, max(d.x, d.y)); }
vec2 ink(vec2 p, float kind, float seed) {
vec2 c = vec2(0.); float s = seed * 97.;
if (kind < .5) { c.y = bar(p, .14, .34 + .3 * hash(vec2(s, 1.)), 1.08, .035); for (int i = 0; i < 7; i++) c.x = max(c.x, bar(p, .14, i == 6 ? .5 : .74 + .12 * hash(vec2(s, float(i) + 3.)), .92 - float(i) * .115, .016)); }
else if (kind < 1.5) { c.y = bar(p, .12, .88, 1.05, .05); for (int i = 0; i < 6; i++) c.x = max(c.x, bar(p, .12, .88, .92 - float(i) * .145, .005)); for (int i = 0; i < 4; i++) c.x = max(c.x, bar(p, .12 + float(i) * .2533 - .005, .125 + float(i) * .2533, .62, .43)); for (int i = 0; i < 5; i++) for (int j = 0; j < 3; j++) { float w = hash(vec2(s + float(i), float(j) + .5)); c.x = max(c.x, .8 * bar(p, .155 + float(j) * .2533, .19 + float(j) * .2533 + w * .13, .848 - float(i) * .145, .014)); } }
else if (kind < 2.5) { float f = bar(p, .12, .88, .74, .4); vec2 q = (p - vec2(.5, .74)); float a = q.y + .13 + abs(q.x + .13) * .95, b = q.y + .22 + abs(q.x - .2) * .8; c.x = .32 * f; c.x = max(c.x, f * .9 * smoothstep(fw, -fw, a)); c.y = f * smoothstep(fw, -fw, b); c.y = max(c.y, smoothstep(fw, -fw, length(q - vec2(.2, .22)) - .07)); c.x *= 1. - c.y; c.x = max(c.x, bar(p, .12, .55, .2, .016)); }
else if (kind < 3.5) { c.y = 0.; for (int i = 0; i < 5; i++) { float h = .1 + .24 * hash(vec2(s, float(i) + 9.)), b = bar(p, .15 + float(i) * .15, .25 + float(i) * .15, .2 + h, h); if (i == 3) c.y = max(c.y, b); else c.x = max(c.x, b * .75); } c.x = max(c.x, bar(p, .12, .88, .185, .006)); c.x = max(c.x, max(bar(p, .14, .62, 1.08, .025), bar(p, .14, .45, .98, .014))); }
else { c.y = max(bar(p, .14, .3, 1.02, .08), bar(p, .56, .86, .2, .045)); c.x = max(bar(p, .52, .86, 1.07, .016), bar(p, .6, .86, .98, .016)); for (int i = 0; i < 4; i++) { c.x = max(c.x, bar(p, .14, .46 + .1 * hash(vec2(s, float(i))), .8 - float(i) * .125, .015)); c.x = max(c.x, bar(p, .72, .86, .8 - float(i) * .125, .015)); } }
return c; }
void main() {
vec3 n = normalize(vNor), v = normalize(uEye - vPos), r = reflect(-v, n); float nv = max(dot(n, v), 0.), f = .04 + .96 * pow(1. - nv, 5.), key = max(dot(n, KEY), 0.) * shade(vPos), sky = .5 + .5 * n.y;
vec3 base, glow = vec3(0.); float rough = .32, gloss = 1.; float hurt = vDat.x, seed = vDat.y, kind = vDat.z, lit = vDat.w;
if (kind < 9.) {
vec2 p = vec2(vAt.x * sign(vAt.z + 1e-6) + .5, vAt.y + .64); fw = max(fwidth(p.x) + fwidth(p.y), 1e-4) * .6; float face = smoothstep(.02, .03, abs(vAt.z));
vec2 c = ink(p, kind, seed) * face; base = vec3(.87, .865, .85); base = mix(base, vec3(.33, .42, .56), c.x * .8); base = mix(base, vec3(.035, .16, .72), c.y);
vec2 k = p - vec2(1., 1.28); float fold = smoothstep(fw, -fw, -(k.x + k.y) - .2) * face; base = mix(base, vec3(.50, .60, .78), fold);
if (hurt > 0.) {
vec2 g = vec2(9., 12.), id = floor(p * g / vec2(1., 1.28)); float h = hash(id + seed * 51.), gone = step(1. - id.y / 12. + h * .35, hurt * 1.5), edge = gone * step(hurt * 1.5 - .3, 1. - id.y / 12. + h * .35);
float bit = hash(id * 1.7 + seed * 13. + floor(hurt * 9.) * 3.1); vec3 bad = mix(vec3(.62, .035, .02), vec3(.055, .004, .006), step(.52, bit)); bad = mix(bad, vec3(.95, .5, .42), step(.9, bit));
base = mix(base, bad, gone * face + (1. - face) * hurt * .9); glow += vec3(1.9, .2, .07) * edge * face * (1. - step(1., hurt)); glow += vec3(.5, .02, .01) * hurt * .22; } }
else if (kind < 10.5) { base = vec3(.010, .010, .014); rough = .1; f = .09 + .91 * pow(1. - nv, 5.); vec3 c = normalize(uBlock.xyz - vPos); glow = vec3(3.4, .16, .05) * uBlock.w * pow(max(dot(n, c), 0.), 1.4) * (1. - .85 * uMood.y); gloss = 1.4; }
else if (kind > 11.5) { base = vec3(0.); glow = vec3(.32, .5, .9) * lit * 1.4; gloss = 0.; }
else { base = seed < .45 ? vec3(.8, .83, .9) : seed < .85 ? vec3(.6, .04, .025) : vec3(.03, .01, .014); glow = seed >= .45 && seed < .85 ? vec3(.5, .03, .012) * (1. - .7 * uMood.y) : vec3(0.); }
vec2 q = (vPos.xy - uSpot.xy) / uSpot.z; float cone = mix(uSpot.w, 1., exp(-dot(q, q)));
vec3 c = base * (vec3(1., .975, .94) * 2.3 * key * cone + mix(vec3(.035, .055, .13), vec3(.17, .25, .44), sky) * mix(.6, 1., cone)) * lit;
vec3 b = uBlock.xyz - vPos; float bd = dot(b, b); c += base * vec3(7., .42, .16) * uBlock.w * max(dot(n, normalize(b)) * .8 + .2, 0.) / (1. + bd * .9) * (kind > 9. ? .25 : 1.);
vec3 s = uShield - vPos; c += base * vec3(.05, .22, .95) * uMood.z * max(dot(n, normalize(s)) * .7 + .3, 0.) * uScale * uScale / (3. + dot(s, s)) * 1.6;
if (uWave.z > 0.) { float w = exp(-pow((length(s) - uWave.x) / uWave.y, 2.)); c += base * vec3(.5, .8, 1.) * w * uWave.z; glow += vec3(.25, .5, .9) * w * uWave.z * pow(1. - nv, 2.); }
if (kind < 9. && uScan.y > 0.) { float w = exp(-pow((vPos.x - uScan.x + vPos.y * .18) / .8, 2.)) * uScan.y; c += vec3(.03, .13, .62) * w * (.35 + 2.2 * pow(1. - nv, 1.5) + 1.6 * step(abs(vAt.z), .03)); }
c += room(r, rough) * f * gloss * mix(lit, 1., .3) + glow;
o = vec4(mix(c, vec3(.004, .010, .030), smoothstep(uFocus.x + 6., uFocus.x + 34., length(vPos - uEye))), blur(vPos)); }`;
const SHIELD_V = HEAD + `
uniform mat4 uSee; out vec3 vPos;
void main() { int i = gl_VertexID; vec3 c = vec3((0x287a >> i) & 1, (0x02af >> i) & 1, (0x31e3 >> i) & 1) * 2. - 1.; vPos = uShield + spin(uTurn, c * vec3(1.02, 1.05, .26) * uScale); gl_Position = uSee * vec4(vPos, 1.); }`;
const SHIELD_F = HEAD + `
uniform mat4 uSee; uniform float uPixel; in vec3 vPos; out vec4 o;
const float R = .052, T1 = .15, T2 = .185;
float solid(float d, float z, float h) { vec2 w = vec2(d + R, abs(z) - h + R); return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - R; }
float map(vec3 p) { vec2 m = mark(p.xy); return min(solid(m.x, p.z, T1), solid(m.y, p.z, T2)); }
void main() {
vec3 a = unspin(uTurn, uEye - uShield) / uScale, d = normalize(unspin(uTurn, vPos - uEye)); vec3 k = 1. / d, l = (-sign(d) * vec3(1.02, 1.05, .26) - a) * k, h = (sign(d) * vec3(1.02, 1.05, .26) - a) * k; float t = max(max(l.x, l.y), max(l.z, 0.)), e = min(h.x, min(h.y, h.z)), near = 1e3, px = uPixel / uScale * uScale; bool hit = false;
for (int i = 0; i < 64; i++) { float m = map(a + d * t); near = min(near, m / (t * px)); if (m < .0007) { hit = true; break; } t += m * .94; if (t > e) break; }
float cover = hit ? 1. : clamp(1. - near, 0., 1.); if (cover < .02) discard; if (!hit) t = min(t, e);
vec3 p = a + d * t; vec4 m = textureLod(uSdf, p.xy / 2.3 + .5, 0.); bool two = solid(m.y, p.z, T2) < solid(m.x, p.z, T1); float D = two ? m.y : m.x, H = two ? T2 : T1, other = two ? m.x : m.y; vec2 g = normalize(m.zw + 1e-5), w = max(vec2(D + R, abs(p.z) - H + R), 0.); w = length(w) > 0. ? normalize(w) : vec2(0., 1.);
float soft = .36 * exp(D / .07) + .13 * exp(D / .26); vec3 n = normalize(vec3(g * w.x + m.zw * soft * w.y, sign(p.z) * w.y)), v = -d; vec3 N = spin(uTurn, n), V = spin(uTurn, v), q = reflect(-V, N), P = uShield + spin(uTurn, p) * uScale;
float nv = max(dot(N, V), 0.), f = .045 + .955 * pow(1. - nv, 5.), x = two ? clamp((p.x + .26) / 1.19 * .5 + (p.y + .55) / 1.07 * .5, 0., 1.) : clamp((p.x + .93) / 1.82 * .5 + (p.y + 1.) / 2. * .5, 0., 1.);
vec3 base = two ? mix(vec3(.044, .292, .965), vec3(.24, .56, 1.), x) : mix(vec3(.0033, .05, .39), vec3(.011, .133, .77), x);
float gap = clamp(other / .1, 0., 1.), deep = mix(1., gap, w.x * .75) * mix(.62, 1., smoothstep(-H, H, p.z)), key = max(dot(N, KEY), 0.);
vec3 thin = room(refract(-V, N, .7), .5); float rim = exp(D / .055);
vec3 c = base * (vec3(1., .985, .96) * 1.35 * (key * .8 + .2) + mix(vec3(.07, .11, .24), vec3(.36, .46, .7), .5 + .5 * N.y)) * mix(.72, 1.25, rim) * deep;
c += base * thin * 1.9 * (w.x * .8 + .16 * rim + .06) * deep; c += room(q, .42) * mix(base, vec3(.3), .12) * .95 * deep; c += (room(q, .035) + sweep(q) * 2.6) * (f + .035) * 1.2 * mix(.3, 1., deep); c += base * pow(1. - nv, 3.) * .9 * deep;
c += vec3(1., .16, .07) * uBlock.w * .35 * max(dot(N, normalize(uBlock.xyz - P)), 0.) * 6. / (2. + dot(uBlock.xyz - P, uBlock.xyz - P));
vec4 z = uSee * vec4(P, 1.); gl_FragDepth = z.z / z.w * .5 + .5; o = vec4(c * uMood.w, cover); }`;
const FULL_V = `#version 300 es
out vec2 vUv; void main() { vUv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(vUv * 2. - 1., .99999, 1.); }`;
const SDF_F = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; in vec2 vUv; uniform sampler2D uDots; uniform ivec2 uCount; out vec4 o;
vec3 part(vec2 p, int a, int n) { float best = 1e9, s = 1.; vec2 to = vec2(0.); vec2 A = texelFetch(uDots, ivec2(a + n - 1, 0), 0).xy;
for (int i = 0; i < n; i++) { vec2 B = texelFetch(uDots, ivec2(a + i, 0), 0).xy, e = B - A, w = p - A, q = w - e * clamp(dot(w, e) / dot(e, e), 0., 1.); float d = dot(q, q); if (d < best) { best = d; to = q; } bvec3 c = bvec3(p.y >= A.y, p.y < B.y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s; A = B; }
return vec3(s * sqrt(best), s * to / max(sqrt(best), 1e-6)); }
void main() { vec2 p = (vUv - .5) * 2.3; vec3 a = part(p, 0, uCount.x), b = part(p, uCount.x, uCount.y); o = vec4(a.x, b.x, a.x < b.x ? a.yz : b.yz); }`;
const EVEN_F = `#version 300 es
precision highp float; in vec2 vUv; uniform sampler2D uFrom; uniform vec2 uStep; out vec4 o;
void main() { vec4 c = textureLod(uFrom, vUv, 0.); vec2 g = vec2(0.); float all = 0.; for (int i = -10; i < 11; i++) { float w = exp(-float(i * i) / 42.); g += w * textureLod(uFrom, vUv + uStep * float(i), 0.).zw; all += w; } o = vec4(c.xy, g / all); }`;
const SKY_F = HEAD + `
in vec2 vUv; uniform vec4 uGlow; uniform vec2 uShape; out vec4 o;
void main() { vec2 p = (vUv * 2. - 1. - uGlow.xy) * vec2(uShape.x, 1.); float r = length(p * vec2(.8, 1.)); vec3 c = vec3(.0022, .0052, .0165);
c += vec3(.004, .021, .092) * exp(-r * r * 1.3) * uGlow.z; c += vec3(.012, .066, .27) * exp(-r * r * 5.) * uGlow.z * .55; c += vec3(.085, .005, .003) * exp(-r * r * 1.3) * uMood.x; c += vec3(.008, .04, .085) * exp(-r * r * 1.1) * uMood.y;
o = vec4(c, 0.); }`;
const ICE_F = HEAD + `
in vec3 vPos, vNor, vAt; flat in vec4 vDat; uniform sampler2D uScene; uniform vec2 uPixels; uniform vec3 uRight, uUp; out vec4 o;
float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); float a = 0.; for (int k = 0; k < 8; k++) { vec3 c = vec3(k & 1, k >> 1 & 1, k >> 2); vec3 w = mix(1. - f, f, c); a += w.x * w.y * w.z * hash((i + c).xy + (i + c).z * 17.3); } return a; }
void main() {
float grown = vDat.x; vec3 q = vAt * 3.1 + 4.; float a = noise(q), b = noise(q * 2.7 + 9.), c = noise(q * 7.3); float born = a * .75 + b * .25; if (born > grown * 1.15) discard;
vec3 n = normalize(vNor + (vec3(noise(q * 1.9 + 3.), noise(q * 1.9 + 31.), noise(q * 1.9 + 57.)) - .5) * .55), v = normalize(uEye - vPos), r = reflect(-v, n); float nv = max(dot(n, v), 0.), f = .05 + .95 * pow(1. - nv, 4.);
vec2 at = gl_FragCoord.xy / uPixels, off = vec2(dot(n, uRight), dot(n, uUp)) * -.022; vec3 seen = vec3(textureLod(uScene, at + off * .92, 0.).r, textureLod(uScene, at + off, 0.).g, textureLod(uScene, at + off * 1.1, 0.).b);
float crack = smoothstep(.045, .0, abs(a - .5)) * .5 + smoothstep(.03, .0, abs(b - .47)) * .35, frost = smoothstep(.45, .95, b * .6 + c * .5) , edge = smoothstep(1.15, .85, born / max(grown, .001)) ;
vec3 col = seen * vec3(.80, .92, 1.) + vec3(.010, .030, .055); col += vec3(.55, .78, 1.) * (crack * .22 + frost * .12) * (.4 + .6 * max(dot(n, KEY), 0.)); col += room(r, .06) * f * 1.3 + vec3(.2, .45, .8) * pow(1. - nv, 3.) * .5; col += vec3(.6, 1.2, 2.) * (1. - edge) * (1. - grown) * 1.5;
o = vec4(col, blur(vPos)); }`;
const HALF_F = `#version 300 es
precision highp float; in vec2 vUv; uniform sampler2D uFrom; uniform vec2 uStep; uniform float uFirst; out vec4 o;
vec4 at(vec2 d) { vec4 c = textureLod(uFrom, vUv + d * uStep, 0.); if (uFirst > 0.) c.rgb = min(c.rgb, vec3(24.)); return c; }
void main() { o = (at(vec2(-1, -1)) + at(vec2(1, -1)) + at(vec2(-1, 1)) + at(vec2(1, 1))) * .125 + (at(vec2(-2, -2)) + at(vec2(2, -2)) + at(vec2(-2, 2)) + at(vec2(2, 2))) * .03125 + (at(vec2(0, -2)) + at(vec2(-2, 0)) + at(vec2(2, 0)) + at(vec2(0, 2))) * .0625 + at(vec2(0)) * .125; }`;
const GROW_F = `#version 300 es
precision highp float; in vec2 vUv; uniform sampler2D uFrom, uOver; uniform vec2 uStep; uniform float uMix; out vec4 o;
void main() { vec4 c = textureLod(uFrom, vUv, 0.) * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1) * 2. - 1.; c += textureLod(uFrom, vUv + d * uStep, 0.); c += textureLod(uFrom, vUv + vec2(d.x * float(i < 2), d.y * float(i > 1)) * uStep, 0.) * 2.; } o = mix(textureLod(uOver, vUv, 0.), c / 16., uMix); }`;
const LAST_F = `#version 300 es
precision highp float; in vec2 vUv; uniform sampler2D uScene, uSoft, uWide; uniform vec4 uLast; uniform vec2 uPixels; out vec4 o;
vec3 film(vec3 c) { float x = min(c.r, min(c.g, c.b)), k = x < .08 ? x - 6.25 * x * x : .04; c -= k; float p = max(c.r, max(c.g, c.b)); if (p < .76) return c; float d = .24, q = 1. - d * d / (p + d - .76); c *= q / p; return mix(vec3(q), c, 1. / (.15 * (p - q) + 1.)); }
void main() { vec4 s = textureLod(uScene, vUv, 0.), b = textureLod(uSoft, vUv, 0.), w = textureLod(uWide, vUv, 0.); vec3 c = mix(s.rgb, b.rgb, smoothstep(.0, .55, max(s.a, b.a * .85))); c = mix(c, w.rgb, .075 + uLast.x);
vec2 p = vUv * 2. - 1.; c *= 1. - .22 * dot(p, p) * uLast.y; c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(.62, .92, 1.28), uLast.w); c = film(max(c * 1.12, 0.)); c = mix(12.92 * c, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uLast.z, vec2(.06711056, .00583715)))); o = vec4(c + (g - .5) / 160., 1.); }`;
const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); } gl.linkProgram(p); return { p, u: {} }; };
const G = { solid: make(SOLID_V, SOLID_F), shield: make(SHIELD_V, SHIELD_F), sdf: make(FULL_V, SDF_F), even: make(FULL_V, EVEN_F), sky: make(FULL_V, SKY_F), ice: make(SOLID_V, ICE_F), half: make(FULL_V, HALF_F), grow: make(FULL_V, GROW_F), last: make(FULL_V, LAST_F) };
let now = null;
const use = g => { gl.useProgram(g.p); now = g; }, U = n => now.u[n] ??= gl.getUniformLocation(now.p, n);
const f1 = (n, x) => gl.uniform1f(U(n), x), f2 = (n, x, y) => gl.uniform2f(U(n), x, y), f3 = (n, v) => gl.uniform3f(U(n), v[0], v[1], v[2]), f4 = (n, v) => gl.uniform4f(U(n), v[0], v[1], v[2], v[3]);
const tex = (n, t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(U(n), i); };
const full = () => gl.drawArrays(gl.TRIANGLES, 0, 3);
const picture = (w, h, inner, format, type, data = null, filter = gl.LINEAR) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, inner, w, h, 0, format, type, data); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; };
const target = (w, h) => { const t = picture(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT), b = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, b, w, h }; };
function prism(edge, deep, r, rows = 4) {
const v = [], ix = [], n = edge.length, ring = [];
for (const s of [1, -1]) for (let k = 0; k <= rows; k++) { const a = k / rows * PI / 2; ring.push([s, r * (1 - sin(a)), s * (deep - r + r * cos(a)), sin(a), s * cos(a)]); }
for (const [, inset, z, nx, nz] of ring) for (const [x, y, ax, ay] of edge) v.push(x - ax * inset, y - ay * inset, z, ax * nx, ay * nx, nz);
const quad = (a, b, flip) => { for (let i = 0; i < n; i++) { const j = (i + 1) % n, q = [a * n + i, b * n + i, b * n + j, a * n + j]; flip ? ix.push(q[0], q[2], q[1], q[0], q[3], q[2]) : ix.push(q[0], q[1], q[2], q[0], q[2], q[3]); } };
for (let k = 0; k < rows; k++) { quad(k, k + 1, false); quad(rows + 1 + k, rows + 2 + k, true); } quad(rows, 2 * rows + 1, false);
for (const [k, s] of [[0, 1], [rows + 1, -1]]) { const c = v.length / 6; v.push(0, 0, s * deep, 0, 0, s); for (let i = 0; i < n; i++) { const j = (i + 1) % n; s > 0 ? ix.push(c, k * n + i, k * n + j) : ix.push(c, k * n + j, k * n + i); } }
return { v: new Float32Array(v), ix: new Uint16Array(ix) };
}
function outline(w, h, r, cut = 0, round = 5) {
const e = [], arc = (x, y, from, to) => { for (let i = 0; i <= round; i++) { const a = mix(from, to, i / round); e.push([x + r * cos(a), y + r * sin(a), cos(a), sin(a)]); } };
arc(w - r, r - h, -PI / 2, 0);
if (cut) { const s = r * (sqrt(2) - 1); arc(w - r, h - cut - s, 0, PI / 4); arc(w - cut - s, h - r, PI / 4, PI / 2); } else arc(w - r, h - r, 0, PI / 2);
arc(r - w, h - r, PI / 2, PI); arc(r - w, r - h, PI, 1.5 * PI); return e;
}
const FLOATS = 12;
function mesh(shape, most) {
const a = gl.createVertexArray(), many = gl.createBuffer(), data = new Float32Array(most * FLOATS); gl.bindVertexArray(a);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, shape.v, gl.STATIC_DRAW); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); }
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, shape.ix, gl.STATIC_DRAW);
gl.bindBuffer(gl.ARRAY_BUFFER, many); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW); for (const i of [0, 1, 2]) { gl.enableVertexAttribArray(2 + i); gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, FLOATS * 4, i * 16); gl.vertexAttribDivisor(2 + i, 1); }
gl.bindVertexArray(null); let n = 0;
return { clear() { n = 0; }, put(p, s, q, a, b, c, d) { if (s <= .0005 || n >= most) return; data.set([p[0], p[1], p[2], s, q[0], q[1], q[2], q[3], a, b, c, d], n++ * FLOATS); }, draw() { if (!n) return; gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, many); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, n * FLOATS)); gl.drawElementsInstanced(gl.TRIANGLES, shape.ix.length, gl.UNSIGNED_SHORT, 0, n); } };
}
const COLS = 11, ROWS = 8, CELL = [1.24, 1.52], BEND = 17;
const cells = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (!(y === ROWS - 1 && x === (side > 0 ? COLS - 1 : 0))) cells.push([x, y]);
{ const way = []; let x = 5, y = 3, dx = 1, dy = 0, run = 1; way.push([x, y]); while (way.length < 400) { for (let k = 0; k < 2; k++) { for (let i = 0; i < run; i++) { x += dx; y += dy; way.push([x, y]); } [dx, dy] = [-dy, dx]; } run++; } const rank = ([a, b]) => way.findIndex(w => w[0] === a && w[1] === b); cells.sort((a, b) => rank(a) - rank(b)); }
const wall = ([x, y]) => { const a = (x - (COLS - 1) / 2) * CELL[0] / BEND; return [[sin(a) * BEND, ((ROWS - 1) / 2 - y) * CELL[1], BEND * (1 - cos(a))], turn(0, 1, 0, -a)]; };
const RINGS = [[5.15, 25], [6.0, 29], [6.9, 33]], slots = []; RINGS.forEach(([r, n], k) => { for (let i = 0; i < n; i++) slots.push([r, i / n * 2 * PI + k * .4, k]); });
const pages = cells.map((c, i) => { const [at, face] = wall(c), s = slots[(i * 37) % slots.length]; return { at, face: then(face, turn(rnd(i) - .5, rnd(i + 7) - .5, rnd(i + 3) - .5, .05)), ring: s, kind: floor(rnd(i * 3 + 1) * 5), seed: rnd(i + 40), wait: rnd(i + 90), axis: unit([rnd(i + 11) - .5, rnd(i + 12) - .5, rnd(i + 13) - .5]), push: [(rnd(i + 21) - .5) * 2.6, (rnd(i + 22) - .5) * 2.4, 1.3 + rnd(i + 23) * 3.1], bend: .7 + rnd(i + 24) * 1.5 }; });
const crumbs = []; for (let i = 0; i < M; i++) for (let k = 0; k < 30; k++) { const s = i * 41 + k * 7.3; crumbs.push({ i, late: rnd(s) * 150, from: [(rnd(s + 1) - .5) * .95, (rnd(s + 2) - .5) * 1.2, .05], go: [(rnd(s + 3) - .5) * 4.4, (rnd(s + 4) - .42) * 4.2, .8 + rnd(s + 5) * 5.4], size: .025 + rnd(s + 6) ** 3 * .085, axis: unit([rnd(s + 7) - .5, rnd(s + 8) - .5, rnd(s + 9) - .5]), speed: 2 + rnd(s + 10) * 5, seed: rnd(s + 11) }); }
const stones = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) { const s = stones.length * 5.1 + 2; stones.push({ at: [x, y, z], swing: [rnd(s) * 6.3, rnd(s + 1) * 6.3, rnd(s + 2) * 6.3], axis: unit([rnd(s + 3) - .5, rnd(s + 4) - .5, rnd(s + 5) - .5]) }); }
const dust = []; for (let i = 0; i < 70; i++) dust.push([(rnd(i + 200) - .5) * 30, (rnd(i + 300) - .5) * 15, -9 + rnd(i + 400) * 24, rnd(i + 500), rnd(i + 600)]);
const ringPose = ([r, a, k], t) => { const w = a + t * [.1, .078, .06][k] * side, tilt = turn(1, 0, 0, .47 + k * .02), lean = turn(0, 0, 1, -.2 * side), all = then(lean, tilt), p = spin(all, [cos(w) * r, sin(a * 3 + k) * .16, sin(w) * r]); return [p, then(turn(0, 0, 1, -.1 * side), then(turn(0, 1, 0, PI / 2 - w), turn(1, 0, 0, -.16 + .1 * sin(a * 5))))]; };
const life = { p: 0, t: 0, swing: 0, mouse: [0, 0], pull: [0, 0] };
function scene(p, t, wide) {
const end = p > 5.5; if (end) p = 0; const narrow = clamp((1.25 - wide) / .7), s = {}; s.clock = clockAt(p); s.ring = key(p, [.12, 1, 1.12, 0, 4.6, 0, 5, 1]);
s.ice = clamp((p - 2.87) / .2); s.cold = key(p, [2.86, 0, 2.98, 1, 4.02, 1, 4.3, 0]); s.wave = clamp((p - 2.86) / .4); s.gone = key(p, [4.03, 0, 4.25, 1]); s.back = clamp((p - 4.1) / .62); s.red = key(p, [1.7, 0, 2.05, 1, 2.86, 1, 3.05, .14, 4.02, .14, 4.2, 0]); s.come = key(p, [1.55, 0, 2.02, 1]);
s.yaw = key(p, [0, 0, 1.05, .52, 1.6, .44, 2.86, -.2, 3.75, -1.0, 4.02, -.95, 4.65, .1, 5, 0]) * side; s.pitch = key(p, [0, .05, 1.1, .1, 2.86, .08, 3.7, .2, 4.7, .05]); s.dist = key(p, [0, 24, 1.1, 24.5, 2, 21, 2.86, 16.5, 3.7, 15, 4.05, 15.5, 4.7, 25, 5, 24]);
s.aim = [key(p, [2.86, 0, 3.6, .5 * side, 4.1, .5 * side, 4.6, 0]), key(p, [0, 0, 2, 0, 2.86, .3, 4.1, .4, 4.6, 0]), key(p, [0, 0, 2.86, 0, 3.6, 1.5, 4.1, 1.5, 4.6, 0])];
s.shield = lerp([0, .35, 0], [0, 0, -5.5], key(p, [.25, 0, 1.1, 1, 4.55, 1, 4.95, 0]));
s.big = key(p, [0, 2.75, 1.1, 3.5, 4.55, 3.5, 4.95, 2.75]); s.lamp = key(p, [.4, 1, 1.1, .2, 2.84, .16, 2.95, 1.35, 3.6, .8, 4.1, 1.25, 5, 1]); s.light = key(p, [0, .9, 1.1, 1, 2.1, .8, 2.86, .62, 3.05, .3, 4.0, .3, 4.45, .95, 5, .95]); s.focus = key(p, [0, 24, 1.1, 24.5, 2, 20, 2.86, 14.6, 3.7, 14, 4.1, 14, 4.7, 23, 5, 21]); s.soft = key(p, [0, 2.3, 1, .9, 2.8, 1.2, 3.6, 1.7, 4.2, 1.2, 5, 1.6]); s.sharp = key(p, [0, .16, 1, .12, 3, .16, 5, .12]);
s.mood = key(p, [1.8, 0, 2.2, .35, 2.8, 1, 2.98, .12, 4.2, 0]); s.blue = key(p, [0, 1, 1.1, .7, 2.2, .25, 2.84, .2, 2.95, 6, 3.6, 4.5, 4.1, 4.5, 4.7, 1, 5, 1]);
s.x = mix(key(p, [0, .47, 1, .42, 2.86, .4, 3.6, .34, 4.3, .42, 5, .47]) * side, 0, narrow); s.y = mix(key(p, [0, .0, 1, 0]), .36, narrow); s.fit = mix(1, 1.95, narrow) * mix(1, max(1, 1.5 / max(wide, .1)) ** .35, 1 - narrow); if (end) { s.x = 0; s.y = mix(.4, .42, narrow); s.fit *= mix(1.5, 1.12, narrow); s.pitch = .1; } return s;
}
const kit = {}; let W = 0, H = 0, level = 1, chain = [], big = null, sheet = null, bad = 0;
function size() {
const b = canvas.getBoundingClientRect(), most = matchMedia('(hover: hover)').matches ? 3.7e6 : 2.2e6, d = min(devicePixelRatio || 1, 2); let k = d * level; if (b.width * b.height * k * k > most) k = sqrt(most / (b.width * b.height)); const w = max(2, floor(b.width * k)), h = max(2, floor(b.height * k)); if (w === W && h === H) return; W = canvas.width = w; H = canvas.height = h;
for (const x of chain) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.b); } if (big) { gl.deleteFramebuffer(big.b); gl.deleteRenderbuffer(big.c); gl.deleteRenderbuffer(big.d); }
chain = [target(W, H)]; for (let i = 1; i < 7; i++) chain.push(target(max(2, W >> i), max(2, H >> i))); for (let i = 1; i < 6; i++) chain.push(target(chain[i].w, chain[i].h));
const n = min(gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)?.[0] ?? 0, 4); big = { b: gl.createFramebuffer(), c: gl.createRenderbuffer(), d: gl.createRenderbuffer() }; gl.bindFramebuffer(gl.FRAMEBUFFER, big.b);
gl.bindRenderbuffer(gl.RENDERBUFFER, big.c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA16F, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, big.c);
gl.bindRenderbuffer(gl.RENDERBUFFER, big.d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, big.d);
}
function begin() {
for (const n in G) if (!gl.getProgramParameter(G[n].p, gl.LINK_STATUS)) { if (test) for (const s of gl.getAttachedShaders(G[n].p)) console.log(n, gl.getShaderInfoLog(s)); return false; }
const dots = MARK.flat(), n = dots.length, f = new Float32Array(n * 2); dots.forEach(([x, y], i) => { f[i * 2] = x; f[i * 2 + 1] = y; });
const from = picture(n, 1, gl.RG32F, gl.RG, gl.FLOAT, f, gl.NEAREST), q = min(innerWidth, innerHeight) < 600 ? 384 : 640, to = target(q, q); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.viewport(0, 0, q, q); use(G.sdf); tex('uDots', from, 0); gl.uniform2i(U('uCount'), MARK[0].length, MARK[1].length); full(); const two = target(q, q); use(G.even); for (let i = 0; i < 4; i++) { const [a, b] = i % 2 ? [two, to] : [to, two]; gl.bindFramebuffer(gl.FRAMEBUFFER, b.b); tex('uFrom', a.t, 0); f2('uStep', i % 2 ? 0 : 1.2 / q, i % 2 ? 1.2 / q : 0); full(); } kit.sdf = to.t; gl.deleteTexture(from); gl.deleteTexture(two.t);
kit.page = mesh(prism(outline(.5, .64, .055, .2), .036, .016, 3), N + M + 4); kit.stone = mesh(prism(outline(.5, .5, .09, 0, 3), .5, .09, 3), stones.length + crumbs.length + dust.length + 4); kit.ice = mesh(prism(outline(.5, .5, .1, 0, 6), .5, .1, 5), 2); return true;
}
function draw(p, t) {
const wide = W / H, s = scene(p, t, wide); if (test && window.dir3cam) window.dir3cam(s, side); const fov = .52, eyeAt = [s.yaw + life.pull[0] * .05, s.pitch + life.pull[1] * .035], dist = s.dist * s.fit, focus = s.focus * s.fit;
const look = [-sin(eyeAt[0]) * cos(eyeAt[1]), -sin(eyeAt[1]), -cos(eyeAt[0]) * cos(eyeAt[1])], eye = add(s.aim, look, -dist), right = unit(cross(look, [0, 1, 0])), up = cross(right, look), f = 1 / Math.tan(fov / 2), near = .5, far = 160, dot = a => -(a[0] * eye[0] + a[1] * eye[1] + a[2] * eye[2]);
const view = [right[0], up[0], -look[0], 0, right[1], up[1], -look[1], 0, right[2], up[2], -look[2], 0, dot(right), dot(up), look[0] * eye[0] + look[1] * eye[1] + look[2] * eye[2], 1], lens = [f / wide, 0, 0, 0, 0, f, 0, 0, -s.x, -s.y, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0], see = times(lens, view);
let k = 0; while (k < M - 1 && HURT[k + 1] <= s.clock) k++; const step = k < M - 1 ? clamp((s.clock - HURT[k]) / (HURT[k + 1] - HURT[k])) : 0, spot = lerp(pages[k].at, pages[min(k + 1, M - 1)].at, ease(step)), from = [9 * side, 4.5, 12];
const block = lerp(from, add(spot, [0, 0, 2.1]), s.come), gone = s.gone, size1 = .5 * (1 - gone);
kit.page.clear(); kit.stone.clear(); kit.ice.clear();
const heap = i => [[(-6.6) * side + (rnd(i + 5) - .5) * .3, -7.6 + i * .085, 5.5 + (rnd(i + 6) - .5) * .3], then(turn(0, 1, 0, .5 * side + (rnd(i) - .5) * .35), turn(1, 0, 0, -PI / 2))];
pages.forEach((g, i) => {
const w = ease(clamp((1 - s.ring) * 1.55 - g.wait * .55)), lit = s.light, big = mix(.68, 1, w); let at = g.at, q = g.face;
if (w < 1) { const [a, b] = ringPose(g.ring, t); at = add(lerp(a, g.at, w), [0, 0, sin(w * PI) * (2 + g.wait * 2.5)]); q = between(b, g.face, w); }
if (i >= M || s.clock <= HURT[i] || p < 1.5) return kit.page.put(at, big, q, 0, g.seed, g.kind, lit);
const age = s.clock - HURT[i], fled = 1 - exp(-age / 210), down = ease(clamp(s.back * 2.1 - i / M * .75)), home = clamp(s.back * 1.9 - .22 - i / M * .68), e = ease(home), [ha, hq] = heap(i);
if (down < 1) kit.page.put(add(lerp(add(g.at, g.push, fled), ha, down), [0, 0, sin(down * PI) * 2.5]), 1, between(then(turn(...g.axis, g.bend * fled), g.face), hq, down), clamp(age / 62), g.seed, g.kind, lit * mix(1, .3, down));
if (home > 0) kit.page.put(add(lerp(add(s.shield, [0, 0, .8]), at, e), [0, sin(e * PI) * 1.2, sin(e * PI) * 4.2]), mix(.25, big, out(home * 2.2)), then(turn(0, 1, 0, (1 - e) * 5 * side), q), 0, g.seed, g.kind, lit + (1 - e) * .9);
});
for (const c of crumbs) { const age = s.clock - HURT[c.i] - c.late; if (age <= 0) continue; const g = pages[c.i], m = 1 - exp(-age / 230), away = 1 - ease(clamp(s.back * 2.6)); kit.stone.put(add(add(g.at, c.from), c.go, m), c.size * out(age / 25) * away, turn(...c.axis, c.speed * m + c.seed * 6), 0, c.seed, 11, .95); }
for (const d of dust) kit.stone.put([d[0] + sin(t * .1 + d[3] * 40) * .6, d[1] + sin(t * .07 + d[3] * 90) * .8, d[2]], .02 + d[3] * .035, [0, 0, 0, 1], 0, 0, 12, .35 + .65 * d[4]);
if (s.come > 0 && gone < 1) for (const c of stones) { const a = c.at.map((x, i) => x * .56 * (1 + .1 * sin(life.swing * 1.3 + c.swing[i])) + .075 * sin(life.swing * (2 + i * .7) + c.swing[(i + 1) % 3])); kit.stone.put(add(block, a, 1 - gone), size1 * .96, turn(...c.axis, .16 * sin(life.swing * 1.7 + c.swing[0])), 0, 0, 10, 1); }
if (s.ice > 0 && gone < 1) kit.ice.put(block, 2.5 * (1 - gone), turn(.3, 1, .1, .22), ease(s.ice), 0, 12, 1);
const seen = v => { gl.uniformMatrix4fv(U('uSee'), false, see); f3('uEye', eye); f3('uLook', look); f4('uMood', [s.mood, s.cold, s.blue, s.lamp]); f4('uSpot', [key(p, [0, -2, 1, -1.5, 2.2, 0]) * side, key(p, [0, 4, 1, 2.5, 2.2, .5]), key(p, [0, 9, 1.1, 8.5, 2.4, 5.5, 4, 5.5, 4.6, 9]), .16]); f4('uFocus', [focus, s.soft, s.sharp, 0]); f4('uBlock', [...block, s.red * (s.come > 0 ? 1 : 0) * (1 - gone)]); f4('uWave', [4 + s.wave * 20, 1.4 + s.wave * 2, s.wave > 0 && s.wave < 1 ? (1 - s.wave) * 2.6 : 0, 0]); f3('uShield', s.shield); f4('uTurn', s.pose); f1('uScale', s.big); f2('uScan', side * (11 - (t * 4.2) % 34), key(p, [.95, 0, 1.2, 1, 1.9, 1, 2.1, 0])); f1('uTime', t); tex('uSdf', kit.sdf, 0); };
s.pose = then(turn(0, 1, 0, sin(t * .42) * .2 + key(p, [0, -.2, 1, .5, 4, .55, 4.9, -.1]) * side + life.pull[0] * .16), turn(1, 0, 0, sin(t * .31) * .05 + .02 - life.pull[1] * .1));
gl.bindFramebuffer(gl.FRAMEBUFFER, big.b); gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
use(G.sky); seen(); f4('uGlow', [s.x, s.y, key(p, [0, 1, 1, .8, 2.8, .5, 4, .6, 5, 1]), 0]); f2('uShape', wide, 1); gl.depthMask(false); full(); gl.depthMask(true);
gl.enable(gl.CULL_FACE); use(G.solid); seen(); kit.page.draw(); kit.stone.draw(); gl.disable(gl.CULL_FACE);
gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); use(G.shield); seen(); f1('uPixel', 2 * Math.tan(fov / 2) / H * 1.1); gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 14); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
const flat = () => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, big.b); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, chain[0].b); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST); };
flat(); if (s.ice > 0 && gone < 1) { gl.bindFramebuffer(gl.FRAMEBUFFER, big.b); gl.enable(gl.CULL_FACE); use(G.ice); seen(); tex('uScene', chain[0].t, 1); f2('uPixels', W, H); f3('uRight', right); f3('uUp', up); kit.ice.draw(); gl.disable(gl.CULL_FACE); flat(); }
gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(null); const go = c => { gl.bindFramebuffer(gl.FRAMEBUFFER, c.b); gl.viewport(0, 0, c.w, c.h); };
use(G.half); for (let i = 1; i < 7; i++) { go(chain[i]); tex('uFrom', chain[i - 1].t, 0); f2('uStep', 1 / chain[i - 1].w, 1 / chain[i - 1].h); f1('uFirst', i === 1 ? 1 : 0); full(); }
use(G.grow); let last = chain[6]; for (let i = 5; i > 0; i--) { const c = chain[6 + i]; go(c); tex('uFrom', last.t, 0); tex('uOver', chain[i].t, 1); f2('uStep', 1 / last.w, 1 / last.h); f1('uMix', .62); full(); last = c; }
gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); use(G.last); tex('uScene', chain[0].t, 0); tex('uSoft', chain[8].t, 1); tex('uWide', last.t, 2); f4('uLast', [s.wave > 0 && s.wave < 1 ? (1 - s.wave) * .1 : 0, 1, test ? 0 : t % 7 * 61, s.cold * .34]); f2('uPixels', W, H); full();
return s;
}
let host = null, running = false, before = 0, slow = 0, count = 0, ready = false, dead = false, last = 0, odd = false; const seen = new Set();
function move() { const to = seen.has(close) && !seen.has(root) ? close.querySelector('.sky') : sky; if (to !== host) { host = to; host.append(canvas); } }
function frame(ms) {
if (!running) return; requestAnimationFrame(frame); if (ms - last > 12000 && (odd = !odd)) return;
const dt = min((ms - before) / 1000, .1); before = ms; move(); size();
if (++count > 12 && ms - last < 12000) { slow = mix(slow || dt, dt, .05); if (count > 70 && slow > .024) { if (level > .5) { level *= .8; count = 0; slow = 0; } else if (slow > .06) return quit(); } }
const end = host !== sky, goal = end ? 6 : place(); if (abs(goal - life.p) > 1.6) life.p = goal; else { const next = mix(life.p, goal, 1 - exp(-dt * 7)); if (abs(next - life.p) > 1e-4) last = ms; life.p = next; }
life.t += dt; life.swing += dt * 3.2 * (life.p < 2.86 ? 1 : max(0, 1 - (life.p - 2.86) / .06)); life.pull = life.pull.map((x, i) => mix(x, life.mouse[i], 1 - exp(-dt * 3))); draw(life.p, life.t); if (!end) tell(life.p);
}
function watch() { const go = ready && !dead && seen.size > 0 && !document.hidden; if (go && !running) { running = true; before = last = performance.now(); count = 0; requestAnimationFrame(frame); } running = go; }
function quit() { if (dead) return; dead = true; running = false; document.documentElement.classList.remove('live'); canvas.remove(); stills(); }
function start() {
if (!begin()) return test || quit(); host = sky; sky.insertBefore(canvas, hud); size(); ready = true;
if (test) { const go = () => { size(); life.swing = 3; draw(+root.dataset.at, +(root.dataset.t || 6)); tell(+root.dataset.at); }; window.dir3at = p => { root.dataset.at = p; go(); }; addEventListener('resize', go); go(); document.documentElement.classList.add('live'); return; }
life.p = place(); draw(life.p, 0); tell(life.p); requestAnimationFrame(() => document.documentElement.classList.add('live'));
const io = new IntersectionObserver(e => { for (const x of e) x.isIntersecting ? seen.add(x.target) : seen.delete(x.target); watch(); }, { rootMargin: '80px' }); io.observe(root); if (close) io.observe(close); document.addEventListener('visibilitychange', watch);
if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { life.mouse = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; last = performance.now(); }, { passive: true });
calm.addEventListener('change', () => calm.matches && quit()); canvas.addEventListener('webglcontextlost', quit);
}
const wait = () => { if (later && !Object.values(G).every(g => gl.getProgramParameter(g.p, later.COMPLETION_STATUS_KHR))) return void setTimeout(wait, 30); start(); };
if (test) wait(); else if (document.readyState === 'complete') setTimeout(wait, 60); else addEventListener('load', () => setTimeout(wait, 60));
})();

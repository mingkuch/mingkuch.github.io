// Koʻrinish: toon material, qahramon, soyalar, manzaralar
const T3 = THREE, V = (x = 0, y = 0, z = 0) => new T3.Vector3(x, y, z), R = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), TAU = Math.PI * 2;
const ren = new T3.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, powerPreference: 'high-performance' });
ren.shadowMap.enabled = true; ren.shadowMap.type = T3.PCFShadowMap;
const scene = new T3.Scene(), cam = new T3.PerspectiveCamera(58, 1, .1, 220);
scene.fog = new T3.Fog(0xffffff, 34, 105);
const hemi = new T3.HemisphereLight(0xffffff, 0x8878b8, 1.5), sun = new T3.DirectionalLight(0xfff4dc, 2.3); scene.add(hemi, sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 60 }); sun.shadow.bias = -.002; sun.shadow.normalBias = .05;
const ramp = new T3.DataTexture(new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255, 255, 255, 255, 255]), 4, 1); ramp.needsUpdate = true;
const mats = {}, toon = (c, o) => { const k = c + JSON.stringify(o || ''); return mats[k] ||= new T3.MeshToonMaterial({ color: c, gradientMap: ramp, ...o }); };
const glow = (c, o = 1, side = 2) => new T3.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: T3.AdditiveBlending, depthWrite: false, side, fog: false });
const flat = (c, o = 1) => new T3.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, fog: false, depthWrite: o >= 1, side: 2 });
const lineMat = w => { const m = new T3.MeshBasicMaterial({ color: 0x1a1236, side: T3.BackSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${w.toFixed(3)};`); }; return m; };
const INK = lineMat(.035), INK2 = lineMat(.07);
INK2.customProgramCacheKey = () => 'ink2'; INK.customProgramCacheKey = () => 'ink1';
const G = { s: new T3.SphereGeometry(1, 22, 16), cone: new T3.ConeGeometry(1, 1, 10), cap: new T3.CapsuleGeometry(1, 1, 5, 12), cyl: new T3.CylinderGeometry(1, 1, 1, 16), box: new T3.BoxGeometry(1, 1, 1), plane: new T3.PlaneGeometry(1, 1) };
function part(p, g, c, [x, y, z], s, r, ink = INK) {
  const m = new T3.Mesh(g, typeof c === 'number' ? toon(c) : c); m.position.set(x, y, z); Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s); if (r) m.rotation.set(...r); m.castShadow = true; p.add(m);
  if (ink) { const o = new T3.Mesh(outGeo(g, m.scale), ink); m.add(o); } return m;
}
// Kontur: qalinligi hamma qismda bir xil boʻlishi uchun masshtabga teskari kengaytirilgan nusxa
const outs = new Map(); function outGeo(g, s) {
  const k = g.uuid + [s.x, s.y, s.z].map(v => v.toFixed(2)); if (outs.has(k)) return outs.get(k);
  const o = g.clone(), n = o.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) / s.x, n.getY(i) / s.y, n.getZ(i) / s.z);
  const p = o.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * .035, p.getY(i) + n.getY(i) * .035, p.getZ(i) + n.getZ(i) * .035);
  outs.set(k, o); return o;
}
const INKF = new T3.MeshBasicMaterial({ color: 0x1a1236, side: T3.BackSide });
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 4; return t; };
const faceGeo = new T3.SphereGeometry(1.012, 20, 14, Math.PI / 2 - .95, 1.9, .85, 1.4);
const faceTex = canvas(512, 380, (x, w, h) => {
  for (const s of [-1, 1]) {
    x.save(); x.translate(w / 2 + s * 104, 196); x.scale(s, 1);
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-56, -34); x.quadraticCurveTo(0, -66, 58, -36); x.quadraticCurveTo(58, 44, 14, 58); x.quadraticCurveTo(-44, 54, -56, -34); x.fill(); x.save(); x.clip();
    const g = x.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, '#3a1408'); g.addColorStop(.5, '#d9541c'); g.addColorStop(1, '#ffc04a'); x.fillStyle = g; x.beginPath(); x.ellipse(-4, 2, 35, 56, 0, 0, TAU); x.fill();
    x.fillStyle = '#1a0a10'; x.beginPath(); x.ellipse(-4, 2, 14, 26, 0, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(-4 - s * 12, -24, 11, 15, 0, 0, TAU); x.fill(); x.beginPath(); x.arc(-4 + s * 12, 26, 6, 0, TAU); x.fill(); x.restore();
    x.strokeStyle = '#1a1236'; x.lineCap = 'round'; x.lineWidth = 13; x.beginPath(); x.moveTo(-60, -32); x.quadraticCurveTo(0, -70, 66, -36); x.stroke(); x.lineWidth = 5; x.beginPath(); x.moveTo(-18, 60); x.quadraticCurveTo(14, 62, 34, 46); x.stroke();
    x.lineWidth = 13; x.beginPath(); x.moveTo(-54, -80); x.quadraticCurveTo(6, -108, 62, -92); x.stroke(); x.restore();
  }
  x.strokeStyle = '#5a2432'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(228, 312); x.quadraticCurveTo(262, 334, 296, 304); x.stroke(); x.strokeStyle = '#d98a6a'; x.lineWidth = 5; x.beginPath(); x.moveTo(258, 262); x.lineTo(252, 270); x.stroke();
  x.fillStyle = '#ff7a6a55'; for (const s of [90, 422]) { x.beginPath(); x.ellipse(s, 278, 34, 14, 0, 0, TAU); x.fill(); }
});
// Jasur. shade berilsa, soya nusxasi (egizak, qoʻshin)
function makeHero(shade) {
  const g = new T3.Group(), b = new T3.Group(); g.add(b); const C = c => shade ?? c, ink = shade === undefined ? INKF : null, P = (...a) => { a[5] = ink; return part(...a); }, pt = (p, geo, c, pos, s, r) => part(p, geo, c, pos, s, r, ink);
  const hips = pt(b, G.s, C(0x2a2f5c), [0, .92, 0], [.27, .2, .22]); const torso = new T3.Group(); torso.position.y = .95; b.add(torso);
  pt(torso, G.cap, C(0x1fb5a8), [0, .3, 0], [.27, .27, .21]); pt(torso, G.box, C(0xfff4dc), [0, .3, .2], [.13, .5, .06]); pt(torso, G.cyl, C(0xffb52e), [0, .0, 0], [.3, .1, .25]);
  const scarf = pt(torso, new T3.TorusGeometry(1, .36, 10, 22), C(0xff4d3d), [0, .62, 0], [.23, .23, .3], [Math.PI / 2, 0, 0]); const tails = [];
  for (const s of [-1, 1]) { const t = new T3.Group(); t.position.set(s * .1, .62, -.2); torso.add(t); pt(t, G.box, C(0xff4d3d), [0, -.02, -.42], [.15, .045, .8]); tails.push(t); }
  const head = new T3.Group(); head.position.y = 1.06; torso.add(head); pt(head, G.s, C(0xffd3b0), [0, .02, 0], [.4, .41, .38]);
  if (shade === undefined) { const f = new T3.Mesh(faceGeo, new T3.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false })); f.scale.set(.4, .41, .38); f.position.y = .02; f.renderOrder = 2; head.add(f); }
  else for (const s of [-1, 1]) { const e = new T3.Mesh(G.s, flat(0xffffff)); e.position.set(s * .15, .02, .36); e.scale.set(.07, .035, .03); e.rotation.z = s * .3; head.add(e); }
  const hair = new T3.MeshToonMaterial({ color: C(0x27336e), gradientMap: ramp }); pt(head, G.s, hair, [0, .12, -.06], [.44, .4, .4]);
  for (const [x, y, z, l, w, rx, rz] of [[0, .5, -.02, .6, .2, -.25, 0], [.2, .46, -.02, .55, .18, -.2, -.6], [-.2, .46, -.02, .55, .18, -.2, .6], [.38, .28, -.08, .5, .17, -.3, -1.15], [-.38, .28, -.08, .5, .17, -.3, 1.15], [0, .38, -.34, .6, .2, -1.1, 0], [.24, .2, -.34, .5, .18, -1.5, -.6], [-.24, .2, -.34, .5, .18, -1.5, .6], [0, .02, -.38, .4, .18, -2, 0], [.12, .36, .27, .32, .11, 2.5, .35], [-.05, .37, .29, .34, .12, 2.6, -.1], [-.23, .33, .23, .34, .11, 2.6, -.4], [.28, .3, .2, .3, .1, 2.6, .5]]) pt(head, G.cone, hair, [x, y, z], [w, l, w], [rx, 0, rz]);
  const limb = (x, y, up, low, w, c1, c2, c3) => { const a = new T3.Group(); a.position.set(x, y, 0); const e = new T3.Group(); e.position.y = -up; a.add(e); pt(a, G.cap, C(c1), [0, -up / 2, 0], [w, up / 2.4, w]); pt(e, G.cap, C(c2), [0, -low / 2, 0], [w * .88, low / 2.5, w * .88]); return { a, e, end: pt(e, G.s, C(c3), [0, -low - .03, c3 === 0xffd3b0 ? 0 : .06], c3 === 0xffd3b0 ? w * 1.35 : [w * 1.15, w * .95, w * 1.9]) }; };
  const aL = limb(-.35, .55, .3, .28, .095, 0x1fb5a8, 0xffd3b0, 0xffd3b0), aR = limb(.35, .55, .3, .28, .095, 0x1fb5a8, 0xffd3b0, 0xffd3b0); torso.add(aL.a, aR.a);
  const lL = limb(-.14, .88, .4, .38, .12, 0x2a2f5c, 0x2a2f5c, 0xff4d3d), lR = limb(.14, .88, .4, .38, .12, 0x2a2f5c, 0x2a2f5c, 0xff4d3d); b.add(lL.a, lR.a);
  return { g, b, torso, head, tails, hair, aL, aR, lL, lR, ph: R(6) };
}
function poseHero(h, dt, run, st, k = 0) { // st: idle | atk | cast | dash
  h.ph += dt * (run ? 13 : 2.4); const s = Math.sin(h.ph), q = 1 - Math.exp(-dt * 16), to = (o, x = 0, y = 0, z = 0) => { o.rotation.x += (x - o.rotation.x) * q; o.rotation.y += (y - o.rotation.y) * q; o.rotation.z += (z - o.rotation.z) * q; };
  const w = run ? 1 : 0; to(h.lL.a, w * s * .95); to(h.lR.a, -w * s * .95); to(h.lL.e, w * Math.max(0, -s) * 1.3 + .08); to(h.lR.e, w * Math.max(0, s) * 1.3 + .08); to(h.torso, st === 'dash' ? .7 : w * .22, 0, 0); to(h.head, -w * .12, 0, 0);
  h.b.position.y = run ? Math.abs(s) * .08 : s * .015;
  if (st === 'cast') { to(h.aL.a, -1.45, 0, .22); to(h.aR.a, -1.45, 0, -.22); to(h.aL.e, -.1); to(h.aR.e, -.1); to(h.lL.a, -.5); to(h.lR.a, .5); }
  else if (st === 'atk') { const L = k % 2, f = k === 2; to(h.torso, .2, f ? 0 : L ? -.7 : .7); const A = L ? h.aL : h.aR, B = L ? h.aR : h.aL; to(A.a, -1.6); to(A.e, 0); to(B.a, .5); to(B.e, -1.9); if (f) { to(h.lR.a, -1.6); to(h.lR.e, .1); to(h.torso, -.4); } }
  else if (st === 'title') { to(h.aR.a, -1.15, 0, .3); to(h.aR.e, -1.2); to(h.aL.a, .1, 0, -.45); to(h.aL.e, -.9); to(h.lL.a, -.12, 0, -.16); to(h.lR.a, .1, 0, .16); }
  else if (st === 'dash') { to(h.aL.a, 1.3, 0, -.3); to(h.aR.a, 1.3, 0, .3); }
  else { to(h.aL.a, -w * s * .9, 0, -.12); to(h.aR.a, w * s * .9, 0, .12); to(h.aL.e, -.35 - w * .8); to(h.aR.e, -.35 - w * .8); }
  h.tails.forEach((t, i) => { t.rotation.x = (run ? .12 : -.75) + Math.sin(h.ph * 1.1 + i) * .18; t.rotation.y = Math.sin(h.ph * .8 + i * 2) * .2 + (i ? .18 : -.18); });
}
const maskTex = boss => canvas(384, 384, (x, w, h) => {
  x.fillStyle = boss ? '#ffe9c4' : '#fff'; x.strokeStyle = '#1a1236'; x.lineWidth = 12; x.beginPath(); x.moveTo(60, 70); x.quadraticCurveTo(192, 20, 324, 70); x.quadraticCurveTo(350, 230, 192, 350); x.quadraticCurveTo(34, 230, 60, 70); x.fill(); x.stroke();
  for (const s of [-1, 1]) { x.save(); x.translate(192 + s * 68, 168); x.scale(s, 1); x.fillStyle = '#1a1236'; x.beginPath(); x.moveTo(-40, 24); x.quadraticCurveTo(4, -6, 50, -40); x.quadraticCurveTo(56, 26, 8, 38); x.closePath(); x.fill(); x.fillStyle = boss ? '#ffd23e' : '#ff3b2f'; x.beginPath(); x.arc(14, 10, 12, 0, TAU); x.fill(); x.fillStyle = '#e8362a'; x.beginPath(); x.moveTo(-20, -40); x.lineTo(50, -86); x.lineTo(20, -36); x.fill(); x.fillRect(12, 48, 13, 52); x.restore(); }
  x.strokeStyle = '#1a1236'; x.lineWidth = 9; x.beginPath(); x.moveTo(120, 262); for (let i = 0; i <= 8; i++) x.lineTo(120 + i * 18, 262 + (i % 2 ? 24 : 0)); x.stroke();
});
let mT = null, mB = null; const headFace = new T3.SphereGeometry(1.03, 18, 14, Math.PI / 2 - .85, 1.7, .7, 1.6);
// kind: 0 oddiy, 1 uchar (olisdan otadi), 2 bahaybat, 3 boshliq
function makeFoe(kind, tint) {
  const g = new T3.Group(), b = new T3.Group(); g.add(b); const c = kind === 3 ? tint : [0x4b3a86, 0x2f7d8f, 0x8a2f55][kind], m = new T3.MeshToonMaterial({ color: c, gradientMap: ramp, emissive: 0x000000 }), pt = (p, geo, col, pos, s, r) => part(p, geo, col, pos, s, r, INKF);
  mT ||= maskTex(0); mB ||= maskTex(1); const arms = [];
  if (kind === 1) { pt(b, G.s, m, [0, 1.5, 0], [.5, .5, .5]); pt(b, G.cone, m, [0, .85, -.08], [.36, 1, .36], [Math.PI, 0, 0]); }
  else { pt(b, G.s, m, [0, .72, 0], [.56, .62, .5]); pt(b, G.s, m, [0, 1.38, .06], [.44, .42, .42]); for (const s of [-1, 1]) { const a = new T3.Group(); a.position.set(s * .55, .98, .05); b.add(a); pt(a, G.cap, m, [0, -.25, 0], [.14, .22, .14]); pt(a, G.s, m, [0, -.6, .04], kind ? .28 : .21); arms.push(a); pt(b, G.s, m, [s * .25, .13, .06], [.22, .15, .28]); } }
  const y = kind === 1 ? 1.5 : 1.38, r = kind === 1 ? .5 : .43, f = new T3.Mesh(headFace, new T3.MeshBasicMaterial({ map: kind === 3 ? mB : mT, transparent: true, depthWrite: false })); f.position.set(0, y, kind === 1 ? 0 : .06); f.scale.setScalar(r); f.renderOrder = 2; b.add(f);
  for (const s of [-1, 1]) { pt(b, G.cone, 0xfff0d0, [s * .28, y + r * .95, 0], [.09, kind > 1 ? .6 : .34, .09], [0, 0, -s * .45]); if (kind === 3) { pt(b, G.cone, 0xfff0d0, [s * .5, y + r * .5, -.1], [.09, .55, .09], [0, 0, -s * 1.1]); pt(b, G.cone, m, [s * .62, 1.12, -.1], [.2, .55, .2], [-.3, 0, -s * .8]); } }
  if (kind === 3) for (let i = 0; i < 5; i++) pt(b, G.cone, m, [0, 1.5 - i * .26, -.42 - (i % 2) * .06], [.12, .45, .12], [-1.3, 0, 0]);
  return { g, b, m, arms, ph: R(6) };
}
/* ---------- manzara ---------- */
function mergeGeo(list) { const P = [], N = [], C = []; for (const [g0, c, p, s, r] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(), m = new T3.Matrix4().compose(V(...p), new T3.Quaternion().setFromEuler(new T3.Euler(...(r || [0, 0, 0]))), V(...(Array.isArray(s) ? s : [s, s, s]))); g.applyMatrix4(m); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); const k = new T3.Color(c); for (let i = 0; i < g.attributes.position.count; i++) C.push(k.r, k.g, k.b); } const o = new T3.BufferGeometry(); o.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T3.Float32BufferAttribute(C, 3)); return o; }
const LS = new T3.IcosahedronGeometry(1, 2), LC = new T3.ConeGeometry(1, 1, 7), LY = new T3.CylinderGeometry(.8, 1, 1, 9), LD = new T3.IcosahedronGeometry(1, 0);
const mix = (a, b, t) => new T3.Color(a).lerp(new T3.Color(b), t).getHex();
const PROPS = {
  tree: a => [[LY, 0x7a4a3a, [0, 1.6, 0], [.34, 3.4, .34], [0, 0, .08]], [LY, 0x7a4a3a, [.7, 3, 0], [.16, 1.6, .16], [0, 0, -.8]], [LS, a, [0, 4.4, 0], [1.9, 1.5, 1.9]], [LS, mix(a, 0xffffff, .28), [1.4, 4.1, .4], [1.3, 1, 1.3]], [LS, mix(a, 0xc0305a, .18), [-1.4, 3.9, -.2], [1.4, 1.1, 1.4]], [LS, mix(a, 0xffffff, .4), [-.3, 5.4, .3], [1.2, .9, 1.2]]],
  bamboo: a => [0, 1, 2, 3].flatMap(i => { const x = [0, .8, -.7, .2][i], z = [0, .5, .4, -.8][i], h = 7 + i * 1.3; return [[LY, mix(a, 0xd8e86a, i * .12), [x, h / 2, z], [.17, h, .17], [0, 0, .03 * (i - 1)]], [LS, mix(a, 0x1f7a4a, .3), [x, h, z], [1, .55, 1]], [LS, a, [x + .4, h - 1.4, z], [.8, .35, .8]]]; }),
  rock: a => [[LD, a, [0, 1, 0], [1.7, 1.8, 1.4], [.3, .4, 0]], [LD, mix(a, 0xffffff, .2), [1.4, .6, .6], [.9, .9, .9], [1, 0, .4]], [LD, mix(a, 0x101030, .2), [-1.1, 2.3, -.3], [.8, 1.3, .8], [0, 1, .3]], [LS, 0x7fc46a, [.1, 2.5, .1], [.9, .3, .7]]],
  palm: a => [[LY, 0xa8764a, [.2, 2.4, 0], [.24, 4.8, .24], [0, 0, -.12]], ...[0, 1, 2, 3, 4, 5].map(i => [LS, mix(a, 0xffffff, i % 2 * .15), [.5 + Math.cos(i * 1.05) * 1.25, 4.7, Math.sin(i * 1.05) * 1.25], [1.4, .12, .4], [0, -i * 1.05, -.35]]), [LD, 0x9c8a7a, [-1.4, .4, .8], [.8, .7, .8]]],
  crystal: a => [[LC, a, [0, 2.2, 0], [.9, 4.6, .9]], [LC, mix(a, 0xffffff, .4), [1, 1.2, .3], [.55, 2.8, .55], [0, 0, -.35]], [LC, mix(a, 0x2030a0, .25), [-.9, 1.4, .2], [.6, 3.2, .6], [0, 0, .32]], [LD, mix(a, 0xffffff, .6), [.3, .4, 1], [.6, .5, .6]]],
  spike: a => [[LC, a, [0, 3.2, 0], [1.9, 6.6, 1.7]], [LC, mix(a, 0xff7a3a, .22), [1.7, 1.6, .4], [1.1, 3.4, 1.1], [0, 0, -.16]], [LD, mix(a, 0xffffff, .12), [-1.5, .7, .7], [1, .9, 1]]],
  pillar: a => [[LY, a, [0, 3, 0], [.62, 6, .62]], [G.box, mix(a, 0xffffff, .3), [0, .3, 0], [1.8, .6, 1.8]], [G.box, mix(a, 0xffffff, .3), [0, 6.2, 0], [1.8, .5, 1.8]], [LD, 0xffc84a, [0, 7, 0], [.45, .6, .45]]],
  tower: a => [[G.box, a, [0, 4.5, 0], [3, 9, 3]], [G.box, mix(a, 0xffffff, .3), [0, 9.2, 0], [3.4, .4, 3.4]], ...[1, 2, 3, 4, 5, 6].flatMap(i => [[G.box, i % 2 ? 0xffe39a : 0x2f4866, [-.7, i * 1.3, 1.52], [.7, .7, .06]], [G.box, i % 3 ? 0x2f4866 : 0xffe39a, [.7, i * 1.3, 1.52], [.7, .7, .06]]])]
};
const world = new T3.Group(); scene.add(world); const sky = new T3.Mesh(new T3.SphereGeometry(150, 32, 20), new T3.MeshBasicMaterial({ side: T3.BackSide, fog: false, depthWrite: false })); scene.add(sky);
let motes = null;
function buildWorld(k) {
  world.traverse(o => { if (o !== world) { o.geometry?.dispose(); if (o.material?.map) o.material.map.dispose(); } }); world.clear(); sky.material.map?.dispose();
  const C = CHAPTERS[k], [s0, s1] = C.s, dark = new T3.Color(s0).getHSL({}).l < .25, rnd = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(k * 977 + 71), rr = (a, b) => a + rnd() * (b - a);
  sky.material.map = canvas(2048, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 120, 0, 545); g.addColorStop(0, s0); g.addColorStop(1, s1); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (dark) { x.fillStyle = '#fff'; for (let i = 0; i < 320; i++) { x.globalAlpha = rr(.3, 1); x.beginPath(); x.arc(rr(0, w), rr(100, 480), rr(.6, 2.2), 0, TAU); x.fill(); } x.globalAlpha = 1; }
    const sx = 1536; x.fillStyle = dark ? '#fff3d0' : '#fffbe8'; x.globalAlpha = .25; for (const r of [105, 78]) { x.beginPath(); x.arc(sx + 90, 350, r, 0, TAU); x.fill(); } x.globalAlpha = 1; x.beginPath(); x.arc(sx + 90, 350, 54, 0, TAU); x.fill();
    for (let i = 0; i < 15; i++) { const cx = i * 140 + rr(-40, 40), cy = rr(395, 485), n = 9, sc = rr(.7, 1.5); for (const [dy, col] of [[10, mix(s1, s0, .35)], [0, dark ? mix(s1, 0xffffff, .25) : 0xffffff]]) { x.fillStyle = '#' + new T3.Color(col).getHexString(); for (let j = 0; j < n; j++) { const a = j / (n - 1); x.beginPath(); x.arc(cx + (a - .5) * 190 * sc, cy + dy - Math.sin(a * Math.PI) * 36 * sc, (16 + Math.sin(a * Math.PI) * 26) * sc, 0, TAU); x.fill(); } } }
  }); sky.material.needsUpdate = true;
  scene.fog.color.set(s1); hemi.color.set(mix(s1, 0xffffff, .6)); hemi.intensity = dark ? 1.9 : 1.5;
  const [g0, g1] = C.g, gt = canvas(1024, 1024, (x, w) => {
    x.fillStyle = g0; x.fillRect(0, 0, w, w); for (let i = 0; i < 190; i++) { x.fillStyle = i % 3 ? g1 : '#ffffff'; x.globalAlpha = i % 3 ? .4 : .1; x.beginPath(); x.ellipse(rr(0, w), rr(0, w), rr(14, 70), rr(8, 34), rr(0, 3), 0, TAU); x.fill(); }
    x.globalAlpha = .55; x.strokeStyle = g1; x.lineWidth = 3; for (let i = 0; i < 700; i++) { const a = rr(0, w), b = rr(0, w); x.beginPath(); x.moveTo(a, b); x.lineTo(a + rr(-4, 4), b - rr(6, 15)); x.stroke(); }
    x.globalAlpha = .5; x.strokeStyle = '#fff'; x.lineWidth = 6; for (const r of [496, 476, 150, 138]) { x.beginPath(); x.arc(512, 512, r, 0, TAU); x.stroke(); } x.lineWidth = 4; for (const o of [0, Math.PI]) { x.beginPath(); for (let i = 0; i <= 3; i++) { const a = o / 3 + i * TAU / 3 - Math.PI / 2; x[i ? 'lineTo' : 'moveTo'](512 + Math.cos(a) * 138, 512 + Math.sin(a) * 138); } x.stroke(); }
  });
  const gr = new T3.Mesh(new T3.CircleGeometry(21, 64), new T3.MeshToonMaterial({ map: gt, gradientMap: ramp })), far = new T3.Mesh(new T3.CircleGeometry(150, 48), new T3.MeshToonMaterial({ color: mix(g0, g1, .5), gradientMap: ramp })); gr.rotation.x = far.rotation.x = -Math.PI / 2; far.position.y = -.04; gr.receiveShadow = true; world.add(gr, far);
  const geo = mergeGeo(PROPS[C.p](C.a)), N = 54, im = new T3.InstancedMesh(geo, new T3.MeshToonMaterial({ vertexColors: true, gradientMap: ramp }), N), il = new T3.InstancedMesh(geo, INK2, N), o = new T3.Object3D();
  for (let i = 0; i < N; i++) { const near = i < 26, a = near ? i / 26 * TAU + rr(-.08, .08) : rr(0, TAU), front = Math.sin(a) > .35, r = near ? rr(24, 28) + (front ? 12 : 0) : rr(34, 62) + (front ? 14 : 0); o.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); o.rotation.y = rr(0, TAU); o.scale.setScalar(rr(.75, 1.35) * (near ? .85 : 1.4)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); il.setMatrixAt(i, o.matrix); } im.frustumCulled = il.frustumCulled = false; world.add(im, il);
  for (const [r, h, c] of [[118, 26, .55], [98, 15, .3]]) for (let i = 0; i < 15; i++) { const a = Math.PI + (i + rr(-.3, .3)) / 14 * Math.PI, m = new T3.Mesh(new T3.ConeGeometry(rr(13, 24), h * rr(.6, 1.3), 6), new T3.MeshBasicMaterial({ color: mix(mix(C.a, s0, .5), s1, c), fog: false })); m.position.set(Math.cos(a) * r, h * .3, Math.sin(a) * r); world.add(m); }
  for (const [x, z] of [[0, -23.5]]) { const t = new T3.Group(); for (const s of [-1, 1]) part(t, G.cyl, 0xe8402f, [s * 2.6, 2.6, 0], [.28, 5.2, .28], [0, 0, s * .05], INKF); part(t, G.box, 0xe8402f, [0, 4.4, 0], [6, .3, .35], null, INKF); part(t, G.box, 0x2a1f4a, [0, 5.5, 0], [7.6, .4, .6], null, INKF); part(t, G.box, 0xe8402f, [0, 5.15, 0], [6.9, .3, .5], null, INKF); t.position.set(x, 0, z); world.add(t); }
  const mp = new Float32Array(270).map((_, i) => i % 3 === 1 ? R(12) : R(-20, 20)); motes = new T3.Points(new T3.BufferGeometry().setAttribute('position', new T3.BufferAttribute(mp, 3)), new T3.PointsMaterial({ color: C.d, size: .2, map: petal, transparent: true, depthWrite: false })); motes.frustumCulled = false; motes.up_ = C.p === 'spike' || C.p === 'pillar'; world.add(motes);
}
const petal = canvas(64, 64, x => { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(32, 32, 26, 16, .6, 0, TAU); x.fill(); }), dot = canvas(64, 64, x => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ffffffcc'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
function moveMotes(dt, c) { if (!motes) return; const p = motes.geometry.attributes.position, a = p.array; for (let i = 0; i < a.length; i += 3) { a[i] += Math.sin(a[i + 1] + i) * dt * .8 + dt * .5; a[i + 1] += (motes.up_ ? .9 : -.9) * dt; if (a[i + 1] < 0) a[i + 1] = 12; if (a[i + 1] > 12) a[i + 1] = 0; if (a[i] > c.x + 20) a[i] -= 40; if (a[i] < c.x - 20) a[i] += 40; if (a[i + 2] > c.z + 14) a[i + 2] -= 40; if (a[i + 2] < c.z - 26) a[i + 2] += 40; } p.needsUpdate = true; }

// Five tones per material, dark to light. Shadows lean cool, lights lean warm.
const RAMPS = {
  ink: '14101a 2a2433 3a3345 4c4458 625a70', steel: '262a3a 464e62 6f7a8e a7b2c0 e4ecf0', chain: '1e2130 363c4e 545c70 7c8699 aab4c2',
  gold: '3a2312 754518 b67c2a e6b44a fff0a0', leather: '22141a 432820 6a4230 956142 c08c5e', wood: '281a18 4a2e22 72482e 9e6a40 c8955e',
  bone: '38302e 685a52 a29480 d0c4a6 f2ead0', navy: '131a34 22305c 33508c 4c72b0 80a8d8', rust: '2a1210 4e1f18 7c3420 a8522c d2804a',
  moss: '10201a 1c3a2a 2c5a3a 467e46 7aa65c', violet: '1c1030 361c56 583086 7f50b4 ac84d8', ivory: '3a3230 6a5f58 a29a88 d2cbb4 f2ecd8',
  crimson: '2a0e14 5a1622 8e2430 c23c3c ea7058', teal: '0e2228 17404a 24646a 3a8e88 6cc0ac', fur: '121016 221d26 37303c 4f4754 6e6672',
  ghoul: '1c2420 34423a 54665a 7c8e7c a8b8a2', demon: '2a0c12 561620 8a2430 ba3c38 e46c50', bat: '1a1424 2e2440 4a3a62 6c5888 9c84b2',
  thorn: '0e1c12 1c3a22 2c5a2e 4a7e3c 7ca652', bear: '1e120e 3a2218 5c3824 84543a aa7a54', stone: '1c1a22 322e3a 4c4656 6c6676 948ea0',
  wolf: '1e1e2a 363846 565a6a 80869a b0b6c4', abyss: '1a0c1e 341636 552452 7c3a6c a8608c', iron: '16141c 2a2630 423c48 625a66 8e8490',
  fire: '5a1408 b0300c ee6a1a ffae3a fff2a8', arcane: '12304a 1e6080 34a0c0 74e0f0 dcfcff', life: '12301e 1e6a34 3aa64a 86e070 e0ffb4',
  eye: '5a3a10 a06a18 e0a830 ffd860 fffbe0', hell: '3a0a2a 7a1440 c02a4a ff5a5a ffd0b0',
  skin0: '4a2a2a 8a4e40 c77e62 e8a986 f8d0b0', skin1: '3d2220 6e3c2e a06248 c88a64 e6b38a', skin2: '2a1614 4e2a20 7a4630 9e6442 c28a60',
  skin3: '3a2a1e 6a4a34 9c7454 c49c74 e2c29a', skin4: '4a3a44 7e6470 b896a0 dcc0c4 f4e4e2',
  hair0: '0e0a10 1e1820 342a36 4e4256 6a5c72', hair1: '24140e 45261a 6b3e26 8f5a36 b07a4a', hair2: '3e2a12 765222 b08434 d8b050 f4dc84',
  hair3: '2e0e0c 5e1c14 922e1c c04a28 e07440', hair4: '3a3a44 6a6a78 9c9ca8 cacad2 eeeef2',
  mint: '142a42 1c3d5a 226b7d 2f9d8f 7fd6a8', honey: '4a2630 7a3f38 c47a35 f0b13c ffe08a', peach: '5a3044 87495a cf8570 f7bd92 ffe3bd', lilac: '241f45 382f63 5b4c98 8470c8 b9a8f0', brick: '361530 521f3d 832b45 b83f3c e8704f',
  cocoa: '241524 38202f 573238 7d4b3a b37a4c', tan: '2a1a28 402733 66403c 94603f c99560', oak: '2b1b28 422935 68433d 96643f cf9a5b', slate: '1e1c34 2e2b49 474a6b 69728f a9b3cc', cream: '4a3a52 6f5a70 b39a94 e3cfae fff3d6', lamplight: 'b85a2a f08a35 ffc247 ffe985 fffbd6',
};
const MATERIALS = { k: 'ink', m: 'steel', a: 'chain', g: 'gold', l: 'leather', w: 'wood', b: 'bone', c: 'navy', d: 'crimson', r: 'crimson', v: 'violet',
  t: 'teal', p: 'fur', q: 'ghoul', u: 'demon', y: 'bat', z: 'stone', o: 'bear', j: 'thorn', x: 'ivory', s: 'skin0', h: 'hair0', f: 'fire', i: 'arcane', n: 'life', e: 'eye' };
const LETTERS = Object.keys(MATERIALS), GLOWING = 'fine', INK = [11, 9, 16];
const code = ch => LETTERS.indexOf(ch === '1' ? 'f' : ch.toLowerCase()); // 1 is deep flame
const colours = pal => LETTERS.flatMap(k => RAMPS[pal?.[k] || MATERIALS[k]].split(' ').map(h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16))));

// Blocks ----------------------------------------------------------------------
// x is forward, y is up, z is toward the viewer. A letter is a material, a capital is its highlight.
const at3 = (x, y, z) => (x + 128) | (y + 128) << 8 | (z + 128) << 16;
const un3 = k => [(k & 255) - 128, (k >> 8 & 255) - 128, (k >> 16) - 128];
class Blocks {
  constructor() { this.m = new Map(); }
  set(x, y, z, ch) { if (ch === '_') this.m.delete(at3(x, y, z)); else this.m.set(at3(x, y, z), ch); }
  fill(lo, hi, test) {
    for (let x = Math.floor(lo[0]); x <= hi[0]; x++) for (let y = Math.floor(lo[1]); y <= hi[1]; y++) for (let z = Math.floor(lo[2]); z <= hi[2]; z++) { const ch = test(x + .5, y + .5, z + .5); if (ch) this.set(x, y, z, ch); }
    return this;
  }
  // p above 2 makes a ball boxier. from and to cut it off below and above.
  ball(cx, cy, cz, rx, ry, rz, ch, { p = 2, from = -99, to = 99 } = {}) {
    return this.fill([cx - rx, Math.max(cy - ry, from), cz - rz], [cx + rx, Math.min(cy + ry, to), cz + rz], (x, y, z) => y > from && y < to && Math.abs((x - cx) / rx) ** p + Math.abs((y - cy) / ry) ** p + Math.abs((z - cz) / rz) ** p <= 1 && ch);
  }
  limb(a, b, r0, r1, ch) {
    const d = b.map((v, i) => v - a[i]), len = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1, r = Math.max(r0, r1);
    return this.fill(a.map((v, i) => Math.min(v, b[i]) - r), a.map((v, i) => Math.max(v, b[i]) + r), (x, y, z) => {
      const t = Math.max(0, Math.min(1, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / len));
      return Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) <= r0 + (r1 - r0) * t && ch;
    });
  }
  path(points, r0, r1, ch) { points.slice(1).forEach((b, i) => { const n = points.length - 1; this.limb(points[i], b, r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n, ch); }); return this; }
  // A solid of ellipses from bottom to top, for robes, cones and barrels.
  robe(y0, y1, [x0, z0], [x1, z1], ch, { cx = 0, cz = 0, lean = 0, bow = 1, thick = 0, keep } = {}) {
    return this.fill([cx - Math.max(x0, x1) - Math.abs(lean), y0, cz - Math.max(z0, z1)], [cx + Math.max(x0, x1) + Math.abs(lean), y1 - 1, cz + Math.max(z0, z1)], (x, y, z) => {
      const t = ((y - y0) / (y1 - y0)) ** bow, a = x0 + (x1 - x0) * t, c = z0 + (z1 - z0) * t;
      const X = x - cx - lean * t, Z = z - cz;
      if ((X / a) ** 2 + (Z / c) ** 2 > 1 || keep && !keep(X, y, Z)) return false;
      return !(thick && (X / (a - thick)) ** 2 + (Z / (c - thick)) ** 2 < 1) && ch;
    });
  }
  // Weapons are built around their balance point and then moved to where that point is held.
  move(dx, dy, dz) { const m = new Map(); this.m.forEach((ch, k) => { const [x, y, z] = un3(k); m.set(at3(x + dx, y + dy, z + dz), ch); }); this.m = m; return this; }
  box(x, y, z, w, h, d, ch) { return this.fill([x, y, z], [x + w - 1, y + h - 1, z + d - 1], () => ch); }
  // Rows of letters pulled out d blocks deep, thinner toward the edges by round.
  typed(x, y, z, d, rows, { round = 0, back = '', paint = {} } = {}) {
    rows = rows.trim().split('\n'); const h = rows.length, w = Math.max(...rows.map(r => r.length));
    rows.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch === '.') return;
      const nx = w > 1 ? 2 * i / (w - 1) - 1 : 0, ny = h > 1 ? 2 * j / (h - 1) - 1 : 0, half = d / 2 * Math.sqrt(1 - round * Math.max(nx * nx, ny * ny));
      const z0 = Math.round(z + d / 2 - half), z1 = Math.max(z0 + 1, Math.round(z + d / 2 + half));
      for (let q = z0; q < z1; q++) this.set(x + i, y + h - 1 - j, q, q < z1 - 1 ? back || paint[ch] || ch : ch);
    }));
    return this;
  }
  // The far half becomes a mirror of the near one: eyes, straps and spots on both sides, for anything typed from the side.
  mirror() { for (const k of [...this.m.keys()]) if (un3(k)[2] < 0) this.m.delete(k); for (const [k, ch] of [...this.m]) { const [x, y, z] = un3(k); this.set(x, y, -1 - z, ch); } return this; }
  // Letters painted on the forward side. Columns run from the near side to the far side.
  front(z, y, rows, deep = 1) {
    rows = rows.trim().split('\n');
    rows.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch === '.') return;
      const Y = y + rows.length - 1 - j; let left = deep;
      for (let x = 63; x > -64 && left; x--) if (this.m.has(at3(x, Y, z - i))) { this.set(x, Y, z - i, ch); left--; }
    }));
    return this;
  }
  // Letters painted on the surface that faces +z. deep paints that many layers.
  dab(x, y, rows, deep = 1) {
    rows = rows.trim().split('\n');
    rows.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch === '.') return;
      const Y = y + rows.length - 1 - j; let left = deep;
      for (let z = 63; z > -64 && left; z--) if (this.m.has(at3(x + i, Y, z))) { this.set(x + i, Y, z, ch); left--; }
    }));
    return this;
  }
}
const B = () => new Blocks();
// A whole figure typed once, as a picture from the front, one letter a pixel. mid: the column of its middle, top: the height of the first row.
// Then it is cut: columns and rows [x0, y0, x1, y1], the back layer z and the depth. A letter goes to the first cut that covers it.
// round: thinner at both edges. taper: narrow rows are less deep. inset: letters that lie one block deeper. behind: what lies behind a letter. up: lifts the cut.
const cutter = (text, mid, top) => {
  const rows = text.trim().split('\n'), taken = new Set();
  return ([x0, y0, x1, y1], z, depth, { round = false, taper = false, inset = '', behind = {}, up = 0 } = {}) => {
    const b = B();
    for (let y = y0; y <= y1; y++) {
      const mine = [...(rows[y] || '')].map((ch, x) => [x, ch]).filter(([x, ch]) => x >= x0 && x <= x1 && ch !== '.' && !taken.has(x + ',' + y)), first = mine[0]?.[0], last = mine.at(-1)?.[0];
      for (const [x, ch] of mine) {
        taken.add(x + ',' + y); const thin = (taper ? Math.max(0, depth - (last - first + 1)) >> 1 : 0) + (round && (x === first || x === last) && depth > 3 ? 1 : 0), end = z + depth - 1 - thin - (inset.includes(ch) ? 1 : 0);
        for (let q = z + thin; q <= end; q++) b.set(x - mid, top - y + up, q, q === end ? ch : behind[ch] || ch);
      }
    }
    return b;
  };
};

// Bones -------------------------------------------------------------------------
const mul = (a, b) => { const o = []; for (let r = 0; r < 3; r++) { for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c]; o[9 + r] = a[r * 3] * b[9] + a[r * 3 + 1] * b[10] + a[r * 3 + 2] * b[11] + a[9 + r]; } return o; };
const turned = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
const moved = (m, v) => turned(m, v).map((q, i) => q + m[9 + i]);
// r: turn in the picture plane. t: twist about the upright. w: roll toward the viewer. k: stretch up, thinner sideways. g: grow all over. x, y, z: shift.
function bend(pv, { r = 0, t = 0, w = 0, k = 0, g = 0, x = 0, y = 0, z = 0, s: spin = 0 } = {}) {
  const c = Math.cos(r), s = Math.sin(r), C = Math.cos(t), S = Math.sin(t), d = Math.cos(w), e = Math.sin(w), up = (1 + k) * (1 + g), side = (1 - k * .5) * (1 + g);
  let m = mul([C, 0, S, 0, 1, 0, -S, 0, C, 0, 0, 0], mul([c, -s, 0, s, c, 0, 0, 0, 1, 0, 0, 0], [side, 0, 0, 0, d * up, -e * side, 0, e * up, d * side, 0, 0, 0]));
  if (spin) { const p = Math.cos(spin), q = Math.sin(spin); m = mul(m, [p, 0, q, 0, 1, 0, -q, 0, p, 0, 0, 0]); }
  const back = turned(m, pv);
  m[9] = pv[0] + x - back[0]; m[10] = pv[1] + y - back[1]; m[11] = pv[2] + z - back[2];
  return m;
}
const STILL = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
function skeleton(c, pose) {
  const out = { air: STILL }, sum = {};
  for (const [name, [parent, pv]] of Object.entries(c.joints)) {
    const j = pose[name] || {}, up = parent ? sum[parent] : 0, r = c.level?.includes(name) ? (j.r || 0) - up : j.r || 0;
    sum[name] = up + r;
    // Free: the place follows the parent (or nothing, once dropped), the angle is the world's.
    if (c.free?.includes(name) || j.loose) {
      const m = bend(pv, { r: j.r, t: j.t, w: j.w, k: j.k, s: j.s }), to = moved(j.loose ? STILL : out[parent], pv.map((v, i) => v + (j['xyz'[i]] || 0)));
      out[name] = m; for (let i = 0; i < 3; i++) m[9 + i] += to[i] - pv[i];
      continue;
    }
    const m = bend(pv, { ...j, r });
    out[name] = parent ? mul(out[parent], m) : m;
  }
  for (const k in pose.feet) plant(c, out, LEGS[k].filter(j => c.joints[j]), pose.feet[k]);
  // Bare hands put on a place of their own, such as the ground: [forward, up, toward the viewer].
  for (const side in pose.palms) {
    const goal = [...pose.palms[side]]; reach(c, out, side, goal);
    const low = deepest(c, out, ['fore' + side, 'hand' + side]); if (low < 0) { goal[1] -= low; reach(c, out, side, goal); }
  }
  // The weapon leads and the arms follow: each hand that holds is put on its grip.
  for (const side in c.grip) if (c.grip[side].when ? pose.on?.includes(c.grip[side].when) : !pose.on?.includes('free' + side)) {
    const g = c.grip[side], at = [...g.at]; at[1] += pose['slide' + side] || 0;
    reach(c, out, side, moved(out[g.on], at));
  }
  return out;
}
// How far the lowest block of these joints is above the ground.
const deepest = (c, out, joints) => { let low = 99; for (const p of c.parts) if (joints.includes(p.j) && !p.grip) { const m = mul(out[p.j], p.set); for (const v of p.hull) low = Math.min(low, moved(m, v)[1] - .5); } return low; };
const minus = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// Two bones from the shoulder to a point. The elbow gives way down, back and outward. Arms that are a little short stretch.
function reach(c, out, side, goal) {
  const arm = 'arm' + side, fore = 'fore' + side, S = c.joints[arm][1], hint = turned(out.chest, c.elbow?.[side] || [-.5, -.75, side === 'R' ? .5 : -.5]);
  [out[arm], out[fore]] = twoBones(S, c.joints[fore][1], c.joints['hand' + side][1], moved(out[arm], S), goal, hint, turned(out.chest, [1, 0, 0]));
  out['hand' + side] = out[fore];
}
// A limb turned to run from one point to another, whatever way it points at rest, and stretched by q.
const axes = (down, ahead) => { const up = unit(down.map(v => -v)); if (Math.abs(dot(ahead, up)) > .95) ahead = [ahead[2], 0, -ahead[0]].some(v => Math.abs(v) > .1) ? [-ahead[2], 0, ahead[0]] : [0, 0, 1]; const x = unit(minus(ahead, up.map(v => v * dot(ahead, up)))); return [x, up, cross(x, up)]; };
function bone(pivot, end, from, to, q, ahead) {
  const a = axes(minus(end, pivot), [1, 0, 0]), b = axes(minus(to, from), ahead), m = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) m[r * 3 + c] = b[0][r] * a[0][c] + q * b[1][r] * a[1][c] + b[2][r] * a[2][c];
  const back = turned(m, pivot);
  return m.concat(from.map((v, i) => v - back[i]));
}
// Two bones between two points; the joint between them gives way toward hint.
function twoBones(S, E, H, from, goal, hint, ahead) {
  const a = Math.hypot(...minus(E, S)), b = Math.hypot(...minus(H, E)), way = minus(goal, from), far = Math.hypot(...way) || .01, d = way.map(v => v / far);
  const near = Math.abs(a - b) * 1.02, reach = Math.max(near, far), q = Math.max(1, reach / (a + b) * 1.002), A = a * q, L = b * q, along = (A * A - L * L + reach * reach) / (2 * reach), high = Math.sqrt(Math.max(0, A * A - along * along));
  const aside = unit(minus(hint, d.map(v => v * dot(hint, d)))), mid = from.map((v, i) => v + d[i] * along + aside[i] * high);
  return [bone(S, E, from, mid, q, ahead), bone(E, H, mid, goal, q, ahead)];
}
// The soles are placed and the legs follow. A step is [forward, up, pitch, toward the viewer]; pitch above 0 lifts the toes.
function plant(c, out, leg, step) {
  const [hip, knee, ankle] = leg, P = c.joints[hip][1], K = c.joints[knee][1], F = ankle && c.joints[ankle][1], [x, y, p = 0, z = 0] = step, A = c.soles?.[hip] || [(F || P)[0], 0, P[2]];
  const m = bend(A, { r: p, x, y, z }), low = p ? deepest(c, { [ankle || knee]: m }, [ankle || knee]) : 0; if (low < 0) m[10] -= low;
  const from = moved(out[c.joints[hip][0]], P), ahead = turned(out.root || STILL, [1, 0, 0]);
  if (ankle) { out[ankle] = m; [out[hip], out[knee]] = twoBones(P, K, F, from, moved(m, F), turned(out.root, c.knees?.[hip] || [1, 0, 0]), ahead); return; }
  out[knee] = m; const to = moved(m, K); out[hip] = bone(P, K, from, to, Math.hypot(...minus(to, from)) / Math.hypot(...minus(K, P)), ahead);
}
const LEGS = { R: ['legR', 'shinR', 'footR'], L: ['legL', 'shinL', 'footL'], fr: ['fr', 'frs'], fl: ['fl', 'fls'], br: ['br', 'brs'], bl: ['bl', 'bls'] };
const plus = (...list) => { const o = {}; for (const p of list) for (const j in p) { if (typeof p[j] !== 'object' || Array.isArray(p[j])) { o[j] = p[j]; continue; } o[j] = { ...o[j] }; for (const k in p[j]) o[j][k] = Array.isArray(p[j][k]) ? p[j][k] : (o[j][k] || 0) + p[j][k]; } return o; };
const between = (a, b, t) => { const o = {}; for (const j of new Set([...Object.keys(a), ...Object.keys(b)])) { const one = a[j] ?? b[j]; if (j === 'palms') { o.palms = {}; for (const s in b.palms) if (a.palms?.[s]) o.palms[s] = b.palms[s].map((v, i) => a.palms[s][i] + (v - a.palms[s][i]) * t + (b.arc?.[i] || 0) * 4 * t * (1 - t)); continue; }
  if (typeof one !== 'object' || Array.isArray(one) || j === 'feet') continue; o[j] = {}; for (const k of new Set([...Object.keys(a[j] || {}), ...Object.keys(b[j] || {})])) { const p = a[j]?.[k] || 0, q = b[j]?.[k] || 0; o[j][k] = p + (q - p) * t; } } return o; };

const FACES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
// Exposed faces only. Each knows how the form bends there, so round parts shade as round.
function skin(c) {
  return c.parts.flatMap(({ m }, part) => {
    const has = (x, y, z) => m.has(at3(x, y, z)), faces = [];
    m.forEach((ch, key) => {
      const [x, y, z] = un3(key), open = FACES.filter(n => !has(x + n[0], y + n[1], z + n[2]));
      if (!open.length) return;
      const b = [0, 0, 0];
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) if ((i || j || k) && !has(x + i, y + j, z + k)) { const q = 1 / (i * i + j * j + k * k); b[0] += i * q; b[1] += j * q; b[2] += k * q; }
      const len = Math.hypot(...b) || 1, low = ch.toLowerCase(), glow = ch === '1' || GLOWING.includes(low);
      for (const n of open) faces.push({ part, key: code(ch), shine: ch !== low, deep: ch === '1', glow, n, at: [x, y, z], bend: n.map((v, i) => v * .5 + b[i] / len * .75) });
    });
    return faces;
  });
}

// Frames ------------------------------------------------------------------------
const CLIPS = { idle: Array(6).fill(170), run: Array(8).fill(80), attack: [80, 80, 190, 45, 80, 140, 110], hurt: [60, 110, 90], fall: [70, 70, 70, 60, 80, 420] };
// Heavy ones take their time: c.ms replaces the length of a clip.
const clipsOf = c => Object.fromEntries(Object.entries({ ...CLIPS, ...c.ms }).filter(([k]) => c.poses[k]));
// How fast the ground passes. A number counts for run, { walk: 60, drive: 90 } gives each movement a speed of its own.
const paces = c => typeof c.pace === 'number' ? { run: c.pace } : c.pace || {};
// What goes round without end: idle, run, whatever covers ground, and what a thing lists in loops. Everything else plays once.
const endless = (c, k) => k === 'idle' || k === 'run' || k in paces(c) || !!c.loops?.includes(k);
const cube = (v, key, tone) => FACES.map(n => ({ part: -1, key, tone, n, at: v }));
// Feet on the ground, and where asked the head of the weapon too.
function settle(c, pose) {
  let bones = skeleton(c, pose), lift = 0;
  const lowest = (list, b) => { let low = 99; for (const p of list) { const m = mul(b[p.j], p.set); for (const v of p.hull) low = Math.min(low, moved(m, v)[1]); } return low; };
  const here = b => c.parts.filter(p => shown(p, { on: pose.on || [] }) && b[p.j]);
  // rest: a part that lies on its own, this high above the ground.
  const lying = Object.keys(pose).filter(j => pose[j]?.rest !== undefined);
  if (lying.length) {
    pose = { ...pose };
    for (const j of lying) { const low = lowest(here(bones).filter(p => p.j === j), bones); if (low < 99) pose[j] = { ...pose[j], y: (pose[j].y || 0) + pose[j].rest - low }; }
    bones = skeleton(c, pose);
  }
  if (pose.ground !== undefined) lift = pose.ground - lowest(here(bones).filter(p => p.j !== 'held' && p.j !== 'off'), bones);
  // touch: turn the weapon between two angles until its lowest block meets the ground.
  if (pose.touch) {
    let [a, b, at = 0, j = 'held'] = pose.touch; const list = here(bones).filter(p => p.j === j && !p.grip), low = r => lowest(list, skeleton(c, { ...pose, [j]: { ...pose[j], r } })) + (pose[j]?.loose ? 0 : lift) - .5;
    const sign = low(a) > low(b) ? 1 : -1;
    for (let n = 0; n < 14; n++) { const mid = (a + b) / 2; if ((low(mid) - at) * sign > 0) a = mid; else b = mid; }
    pose = { ...pose, [j]: { ...pose[j], r: (a + b) / 2 } }; bones = skeleton(c, pose);
  }
  if (lift) for (const j in bones) if (j !== 'air' && !pose[j]?.loose) { bones[j] = [...bones[j]]; bones[j][10] += lift; }
  return [pose, bones];
}
function frame(c, clip, f) {
  const drawn = c.poses[clip](f); if (!drawn) throw Error(`${c.name}: ${clip} has no drawing ${f}; ms.${clip} must be as long as the movement`);
  const [pose, bones] = settle(c, drawn);
  bones.on = pose.on || []; bones.flare = pose.flare || 0;
  const air = new Map(), put = (v, key, tone) => { if (v[1] < 0) return; const q = v.map(Math.floor), k = at3(...q); if (!air.has(k) || air.get(k)[1] < tone) air.set(k, [key, tone]); };
  // The smear of a blade or claw: its path since the frame before.
  // cut: how many drawings back the smear begins. by: only this joint leaves one.
  if (pose.cut) {
    const trail = +pose.cut, n = Math.max(48, Math.round(c.cell * .94));
    for (let k = trail; k > 0; k--) {
      const was = c.poses[clip](f - k), to = k > 1 ? c.poses[clip](f - k + 1) : pose;
      for (const e of c.edges) if (!pose.by || e.j === pose.by) for (let i = 0; i < n; i++) {
        const t = .02 + .96 * i / (n - 1), way = (trail - k + t) / trail, m = settle(c, { ...between(was, to, t), on: to.on, ground: to.ground })[1][e.j];
        const a = e.from, b = e.to, len = Math.hypot(...b.map((v, q) => v - a[q])), thin = (1 - way) * (e.thin ?? .6);
        for (let d = thin * len; d <= len; d += .5) put(moved(m, a.map((v, q) => v + (b[q] - v) * d / len)), code(e.ch || 'm'), way > .72 ? 4 : way > .4 ? 3 : 2);
      }
    }
  }
  // Sparks that fly out from a point. size is how far, hollow leaves only the tips.
  for (const b of pose.burst || []) {
    const o = moved(bones[b.j], b.at); if (b.low) o[1] = 0;
    for (let q = 0; q < 14; q++) {
      const a = q * 2.4, h = b.low ? Math.abs(1 - 2 * (q + .5) / 14) * .6 : 1 - 2 * (q + .5) / 14, w = Math.sqrt(1 - h * h), v = [Math.cos(a) * w, h, Math.sin(a) * w];
      for (let d = b.hollow ? b.size - 1 : 0; d <= b.size * (q % 2 ? 1 : .7); d++) if (o[1] + v[1] * d >= 0) put(o.map((p, i) => p + v[i] * d), code(b.ch), b.hollow ? 3 : d < b.size * .5 ? 4 : 3);
    }
  }
  // Dust where something heavy meets the ground: thick at first, then rolling out to both sides and thinning.
  for (const d of pose.dust || []) {
    const o = moved(bones[d.j], d.at), age = d.age || 0;
    for (const way of [-1, 1]) for (let i = 0; i < 3; i++) {
      const big = d.size * [.36, .27, .17][i] * (1 - .35 * age), cx = o[0] + way * d.size * ([.42, .88, 1.2][i] + .35 * age), cy = big * .72 + age * [2.4, 1.2, .3][i] * d.size / 10;
      for (let x = -big; x <= big; x += .5) for (let y = -big; y <= big; y += .5) if (x * x + y * y <= big * big && cy + y >= 0) put([cx + x, cy + y, o[2] + 3 - i], code(d.ch || 'x'), y - x * way * .3 > big * .15 ? 3 : 2);
    }
  }
  const solid = new Map();
  for (const l of c.lines?.(pose) || []) {
    const [a, b] = [l.a, l.b].map(([j, v]) => moved(bones[j], v)), n = Math.ceil(Math.hypot(...b.map((v, i) => v - a[i])) * 2);
    for (let i = 0; i <= n; i++) { const t = (l.from || 0) + ((l.to ?? 1) - (l.from || 0)) * i / n; solid.set(at3(...a.map((v, q) => Math.floor(v + (b[q] - v) * t))), [code(l.ch), l.tone ?? 3]); }
  }
  const lineFaces = [...solid].flatMap(([k, [key, tone]]) => cube(un3(k), key, tone).map(f => ({ ...f, part: c.parts.length })));
  bones.faces = lineFaces.concat([...air].flatMap(([k, [key, tone]]) => cube(un3(k), key, tone)));
  return bones;
}
const shown = (p, bones) => !p.when || (p.when[0] === '!' ? !bones.on.includes(p.when.slice(1)) : bones.on.includes(p.when));

// Two ways to look at a thing. Both give the same thing back with a camera.
// solid: from well above, turned to any side: 0 looks at the viewer, 90 to the right, 180 away. An arm can point anywhere, so the picture is a third larger.
const solid = (c, turn = c.flip ? 315 : 45) => ({ ...c, parts: c.parts.map(p => p.ahead ? { ...p, set: p.ahead } : p), solid: true, tilt: .5, soft: 0, cell: Math.ceil(c.cell / 6) * 8, foot: Math.ceil(c.cell / 6) * 6, dx: 0, way: 1, angle: (c.yaw < 0 ? -Math.PI / 2 : 0) + turn * Math.PI / 180 });
// flat: the side view, nearly level, all soles on one line. flip faces left.
const flat = c => ({ ...c, solid: false, tilt: .22, soft: Math.round(c.cell * .083 + 1), foot: c.foot ?? Math.round(c.cell * .9375 - 2), way: c.flip ? -1 : 1, angle: c.yaw }); // foot: the row the soles stand on, 43 of 48, 88 of 96
const LIGHT = [-.5, .72, .48];
function raster(c, W, H, scale, foot, bones, apart = 0) {
  const N = W * H, col = new Int16Array(N).fill(-1), dep = new Float32Array(N).fill(-1e9), pid = new Int16Array(N), edge = new Uint8Array(N);
  const { tilt: TILT, soft, way } = c, C = Math.cos(c.angle), S = Math.sin(c.angle), view = [C * way, 0, S * way, 0, 1, 0, -S, 0, C, 0, 0, 0];
  const ms = c.parts.map(p => { if (!shown(p, bones)) return null; const m = mul(view, mul(bones[p.j], p.set)); if (apart && p.away) turned(view, p.away).forEach((v, i) => { m[9 + i] += v * apart; }); return m; });
  ms[-1] = ms[c.parts.length] = view;
  const lamps = (c.lamps || []).map(l => ({ p: moved(mul(view, bones[l.j]), l.at), r: l.flash ? l.r * bones.flare : l.r * (1 + bones.flare) }));
  for (const f of [...c.faces, ...bones.faces]) {
    const m = ms[f.part]; if (!m) continue;
    const n = turned(m, f.n); if (n[2] + TILT * n[1] <= 1e-6) continue;
    // In the side view the look from above fades out near the ground, so that all soles stand on one line.
    const put = v => { const q = moved(m, v), low = soft ? Math.max(0, Math.min(1, q[1] / soft)) : 1; return [W / 2 + (q[0] + (c.dx || 0)) * scale, foot - (q[1] - TILT * q[2] * low) * scale, TILT * q[1] + q[2]]; };
    const [i, j] = [0, 1, 2].filter(k => !f.n[k]), o = f.at.map((v, k) => v + (f.n[k] > 0 ? 1 : 0));
    const O = put(o), U = put(o.map((v, k) => v + (k === i))), V = put(o.map((v, k) => v + (k === j)));
    const ux = U[0] - O[0], uy = U[1] - O[1], vx = V[0] - O[0], vy = V[1] - O[1], det = ux * vy - uy * vx;
    if (Math.abs(det) < 1e-6) continue;
    let tone = f.tone;
    if (tone === undefined) {
      if (f.glow) tone = f.deep ? 2 : f.shine ? 4 : 3;
      else if (f.key === 0) tone = f.shine ? 1 : 0;
      else {
        const b = turned(m, f.bend), lit = b[0] * LIGHT[0] + b[1] * LIGHT[1] + b[2] * LIGHT[2];
        if (c.solid) { // the top of a block is bright, its front plain, its right side dark; round forms blend a little
          const v = b.map((q, i) => q * .75 + n[i] * .25), far = Math.hypot(...v) || 1;
          tone = v[1] / far > .72 ? 4 : v[1] / far < -.7 ? 1 : (v[2] * .85 - v[0] * .5) / far > .45 ? 3 : 2;
        } else tone = lit > .72 ? 3 : lit > .26 ? 2 : lit > -.25 ? 1 : 0;
        if (f.shine) tone = Math.min(4, tone + (c.solid ? 1 : 2));
        for (const l of lamps) { const at = moved(m, f.at.map(v => v + .5)), d = l.p.map((v, k) => v - at[k]), far = Math.hypot(...d); if (far < l.r && tone < 4 && (d[0] * b[0] + d[1] * b[1] + d[2] * b[2]) / far > .2) { tone++; break; } }
      }
    }
    const xs = [O[0], U[0], V[0], U[0] + vx], ys = [O[1], U[1], V[1], U[1] + vy];
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < Math.min(H, Math.max(...ys)); y++)
      for (let x = Math.max(0, Math.floor(Math.min(...xs))); x < Math.min(W, Math.max(...xs)); x++) {
        const dx = x + .5 - O[0], dy = y + .5 - O[1], u = (dx * vy - dy * vx) / det, v = (ux * dy - uy * dx) / det;
        if (u < 0 || v < 0 || u > 1 || v > 1) continue;
        const d = O[2] + u * (U[2] - O[2]) + v * (V[2] - O[2]), k = y * W + x;
        if (d > dep[k]) { dep[k] = d; col[k] = f.key * 5 + tone; pid[k] = f.part; edge[k] = f.part >= 0 && (u < .1 || v < .1); }
      }
  }
  return { col, dep, pid, edge };
}

// Blocks to pixels. Each pixel takes the colour most of its 16 samples share, then the outline goes on.
// flat: dark, softer on the lit side. solid: one dark line with a cream rim, which lifts the figure off any ground; rim: false leaves the rim out.
const SS = 4, DUSK = [43, 26, 48], RIM = [255, 243, 214];
function sprite(c, bones, pal) {
  const L = c.cell, W = L * SS, big = raster(c, W, W, SS, c.foot * SS, bones), N = L * L, RGB = colours(pal || c.look);
  const col = new Int16Array(N).fill(-1), dep = new Float32Array(N), pid = new Int16Array(N).fill(-2), out = new Uint8ClampedArray(N * 4);
  const isGlow = LETTERS.map(k => GLOWING.includes(k)), votes = new Uint16Array(LETTERS.length * 5);
  // A glow counts more than its neighbours, and from above so does k, or eyes get lost at an angle.
  const weight = LETTERS.map((k, i) => isGlow[i] ? 30 : c.solid && k === 'k' ? 26 : 20);
  for (let k = 0; k < N; k++) {
    votes.fill(0); let hits = 0, best = 0;
    for (let i = 0; i < SS * SS; i++) {
      const q = ((k / L | 0) * SS + (i / SS | 0)) * W + (k % L) * SS + i % SS, v = big.col[q];
      if (v < 0) continue;
      hits++; votes[v] += weight[v / 5 | 0];
      if (votes[v] > best) { best = votes[v]; col[k] = v; dep[k] = big.dep[q]; pid[k] = big.pid[q]; }
    }
    if (hits < 7) { col[k] = -1; pid[k] = -2; }
  }
  const near = k => [k % L < L - 1 ? k + 1 : -1, k + L, k % L ? k - 1 : -1, k - L].map(q => q >= 0 && q < N && pid[q] >= 0 ? q : -1);
  const line = new Uint8Array(N), step = c.solid ? 2.4 : 1.5, dark = c.solid ? 1 : 0;
  for (let k = 0; k < N; k++) {
    const by = near(k), any = by.find(q => q >= 0);
    let rgb;
    if (col[k] >= 0) rgb = RGB[pid[k] >= 0 && !isGlow[col[k] / 5 | 0] && by.some(q => q >= 0 && pid[q] !== pid[k] && dep[q] - dep[k] > step) ? Math.floor(col[k] / 5) * 5 + (col[k] > 4 ? dark : 0) : col[k]];
    else if (any === undefined) continue;
    else if (c.solid) { rgb = DUSK; line[k] = 1; }
    else rgb = by[2] < 0 && by[3] < 0 && !isGlow[col[any] / 5 | 0] ? RGB[Math.floor(col[any] / 5) * 5] : INK;
    out.set([...rgb, 255], k * 4);
  }
  if (c.solid && c.rim !== false) for (let k = 0; k < N; k++) if (!out[k * 4 + 3] && (k % L && line[k - 1] || k % L < L - 1 && line[k + 1] || line[k - L] || line[k + L])) out.set([...RIM, 255], k * 4);
  return out;
}

// Things ----------------------------------------------------------------------
const CAST = [];
// A part: joint, blocks and how it is set on the joint (turned about a pin before the joint moves it).
// ahead: how it is set when seen from all sides, where a part typed from the front has to look straight ahead.
const part = (j, blocks, o = {}) => ({ j, m: blocks.m, name: o.name || j, when: o.when, away: o.away, grip: o.grip, set: o.set ? bend(o.pin || [0, 0, 0], o.set) : STILL, ahead: o.ahead && bend([0, 0, 0], { ...o.set, t: Math.PI / 2 }) });
// Directions to look for the outermost blocks of a part: densely in the picture plane, where nearly all turning happens.
const ROUND = [...Array.from({ length: 24 }, (_, i) => [Math.cos(i * Math.PI / 12), Math.sin(i * Math.PI / 12), 0]), [0, 1, 1], [0, 1, -1], [0, -1, 1], [0, -1, -1], [0, 0, 1], [0, 0, -1], [1, -1, 1], [1, -1, -1], [-1, -1, 1], [-1, -1, -1]];
const cast = (name, c) => { const t = make(name, c); CAST.push(t); return t; };
// typed: the letters of the whole figure; parts is then a function of them, so that the page can build it anew while somebody types.
function make(name, given) {
  const c = { name, cell: 48, yaw: -.5, flip: false, ...given, given };
  if (typeof c.parts === 'function') c.parts = c.parts(c.typed);
  const wrong = text => { throw Error(`${name}: ${text}`); }, known = [];
  for (const [j, [parent]] of Object.entries(c.joints)) { if (parent && !known.includes(parent)) wrong(`joint "${j}" hangs on "${parent}", which must stand before it in joints`); known.push(j); }
  for (const [k, ramp] of Object.entries(c.pal || {})) if (!MATERIALS[k] || !RAMPS[ramp]) wrong(`pal says ${k}: "${ramp}", but there is no such letter or ramp`);
  for (const p of c.parts) { if (!c.joints[p.j]) wrong(`part "${p.name}" sits on "${p.j}", which is no joint`); for (const ch of new Set(p.m.values())) if (code(ch) < 0) wrong(`part "${p.name}" uses the letter "${ch}", which is no material`); }
  for (const p of c.parts) {
    if (/^(leg|shin|foot)/.test(p.j)) for (const k of [...p.m.keys()]) if (un3(k)[1] < 0) p.m.delete(k);
    const pts = [...p.m.keys()].map(un3); p.hull = [];
    // A weapon may meet the ground with any corner, so all of it counts.
    if (p.j === 'held' || p.j === 'off') { p.hull = pts.map(q => q.map(n => n + .5)); continue; }
    for (const a of ROUND) {
      let best = -1e9, v; for (const q of pts) { const d = q[0] * a[0] + q[1] * a[1] + q[2] * a[2]; if (d > best) { best = d; v = q; } }
      if (v) p.hull.push(v.map(n => n + .5));
    }
  }
  // A thing with a front turns about its joint and has an angle of its own. The side view shows a little more of the front than there is to see.
  for (const p of c.parts) if (p.way) { const turn = part => bend(c.joints[p.j][1], { t: (p.way.t || 0) * Math.PI / 2 * part, w: (p.way.w || 0) * Math.PI / 2 }); p.set = turn(Math.abs(p.way.t) === 1 ? .83 : 1); p.ahead = turn(1); if (c.joints[p.j][0] && !c.free?.includes(p.j)) c.free = [...(c.free || []), p.j]; }
  // looks: the same body in other colours, each a change of pal.
  c.looks = c.looks?.map(l => ({ ...c.pal, ...l })); c.look = c.looks?.[0] || c.pal;
  c.faces = skin(c); return c;
}

// Movement sets ---------------------------------------------------------------------
// A body on two legs. The near side (R) is toward the viewer. hat, cape, tail and skirt trail behind.
const biped = ({ hip = 7, knee = 3.5, neck = 14.5, arm = 13, elbow = 10.5, hand = 8, gap = 2.5, wide = 5.5, x = .5, more = {} } = {}) => ({
  root: [null, [x, hip, 0]], chest: ['root', [x, hip, 0]], head: ['chest', [x, neck, 0]], hat: ['head', [x, neck + 7, 0]],
  legR: ['root', [x, hip, gap]], shinR: ['legR', [x, knee, gap]], legL: ['root', [x, hip, -gap]], shinL: ['legL', [x, knee, -gap]],
  armR: ['chest', [x, arm, wide]], foreR: ['armR', [x, elbow, wide]], handR: ['foreR', [x, hand, wide]], held: ['foreR', [x, hand, wide]],
  armL: ['chest', [x, arm, -wide]], foreL: ['armL', [x, elbow, -wide]], handL: ['foreL', [x, hand, -wide]], off: ['foreL', [x, hand, -wide]],
  skirt: ['root', [x, hip, 0]], cape: ['chest', [x - 3, arm, 0]], tail: ['root', [x - 3, hip, 0]], ...more,
});
// One foot over one cycle: [forward, up, pitch]. u = 0 is the touch-down in front.
// long: the stride, high: how far it lifts, down: the share of the cycle on the ground, toe: how much the foot rolls, kick: how far the heel comes up.
const mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
function foot(u, { long = 10, high = 3, down = .45, toe = .4, kick = .7 } = {}) {
  u -= Math.floor(u);
  if (u < down) { const v = u / down; return [long * (.5 - v), 0, v < .2 ? toe * .6 * (1 - v / .2) : v > .7 ? -toe * (v - .7) / .3 : 0]; }
  const v = (u - down) / (1 - down), e = v * v * (3 - 2 * v);
  return [long * (e - .5), high * Math.sin(Math.PI * v) ** .8, v < .35 ? mix(-toe, -toe - kick, v / .35) : mix(-toe - kick, toe * .6, (v - .35) / .65)];
}
// The body over the same cycle, from -1 to 1, twice a cycle: runners are highest in the air, walkers when a leg passes under them.
const heave = (u, down) => Math.cos(4 * Math.PI * (u - (down < .5 ? (down + .5) / 2 : down / 2)));
// How fast the ground passes under such a stride, in blocks a second.
const pace = (step, ms, n = 8) => step.long / (step.down * ms * n / 1000);
// Two legs at a stride of their own. sink: how far the hips stay below standing, rise: how much the body bobs, at: how far before the body the feet land.
// more gets q (1 when the near leg is far back, so the near arm is in front), c (a quarter ahead), b (the bob) and u.
const strider = (step, { at = 0, sink = 1, rise = .5, lean = -.15, twist = .2, wide = 0, more = () => ({}) } = {}) => f => {
  const u = f / 8, a = 2 * Math.PI * (u - step.down / 2), q = Math.sin(a), c = Math.cos(a), b = heave(u, step.down), R = foot(u, step), L = foot(u + .5, step);
  return { root: { y: -sink + rise * b }, feet: { R: [at + R[0], R[1], R[2], wide], L: [at + L[0], L[1], L[2], -wide] }, chest: { r: lean, t: twist * q }, head: { r: -lean * .6, t: -twist * .7 * q },
    armR: { r: .8 * q }, foreR: { r: .7 }, armL: { r: -.8 * q }, foreL: { r: .7 }, hat: { r: .06 * b }, cape: { r: -.5 + .1 * b }, tail: { r: -.4 + .15 * b }, skirt: { r: -.14 + .05 * b }, ...more(q, c, b, u) };
};
// Feet flat where they stand: near foot, far foot.
const soles = (R, L, o = {}) => ({ feet: { R: [R, 0, 0], L: [L, 0, 0] }, ...o });
// Both knees on the ground, or only the near one.
const knees = (x = 0, far = true) => ({ feet: { R: [x - 5.4, 1.3, -1.45], L: far ? [x - 6.4, 1.3, -1.45] : [x + 3, 0, 0] } });
// One breath and nothing else. rest: the stance, more: what sways along with it.
const breath = (rest, more = () => ({}), n = 6) => f => { const a = 2 * Math.PI * f / n, b = .5 - .5 * Math.cos(a), s = Math.sin(a); return plus(rest, { chest: { y: -.8 * b }, head: { y: .25 * b }, hat: { r: .03 * s }, cape: { r: .03 * s }, tail: { r: .08 * s } }, more(b, s)); };
// Knocked back a step, and back in the stance.
const flinch = (rest, more = []) => f => plus(rest, [
  { root: { x: -1.8, y: -.5 }, chest: { r: .2 }, head: { r: .18 }, hat: { r: .16 }, cape: { r: -.25 }, tail: { r: -.3 }, skirt: { r: .1 }, armR: { r: .25 }, armL: { r: .2 } },
  { root: { x: -2, y: -.7 }, chest: { r: .1 }, head: { r: .05 }, hat: { r: -.06 }, cape: { r: .05 }, tail: { r: .1 }, armR: { r: .14 }, armL: { r: .12 } },
  { root: { x: -.7, y: -.2 }, chest: { r: .03 }, armR: { r: .05 }, armL: { r: .04 } },
][f], more[f] || {});
// Bones that lost their hold: each drops on its own. bones: joint: [way forward, turn, height it falls from, how late, toward the viewer].
const crumble = (bones, clock) => f => Object.fromEntries(Object.entries(bones).map(([j, [x, r, high, late = 0, z = 0]]) => { const t = Math.max(0, Math.min(1, (clock[f] - late) / (1 - late))); return [j, { loose: 1, x: x * t, r: r * t, z: z * t, rest: high * (1 - t * t) }]; }));
// A closed hand. It belongs to the weapon, so it always lies across the grip: fingers over the shaft, knuckles lit.
const fist = (side, j, [x, y, z], ch, r = 1.5, o = {}) => {
  const b = B().ball(x, y, z, r + .3, r, r + .5, ch, { p: 3 }), top = Math.ceil(y + r) - 1, C = ch.toUpperCase();
  b.dab(Math.floor(x - r), top, C.repeat(Math.round(r * 2 + 1)));
  return part(j, b, { name: 'hand' + side, when: '!free' + side, grip: true, away: [2, -2, side === 'R' ? 8 : -6], ...o });
};
// Both arms: upper arm, forearm, cuff, bare wrist. A side in holds shows its open hand only while it is free.
const arms = ({ up, low = up, skin = 's', cuff, wide = 5.5, arm = 13, elbow = 10.5, hand = 7, thick = [2, 2], wrist = 1.2, palm = 1.5, x = .5, holds = '', pad }) => [['R', 1], ['L', -1]].flatMap(([s, d]) => {
  const z = wide * d, end = hand + (elbow - hand) * .42, fore = B().limb([x, elbow, z], [x, end, z], thick[1], thick[1] * 1.08, low);
  if (cuff) fore.robe(Math.round(end) - 1, Math.round(end), [thick[1] + .6, thick[1] + .6], [thick[1] + .6, thick[1] + .6], cuff, { cx: x, cz: z });
  fore.limb([x, end, z], [x, hand + .4, z], wrist, wrist, skin);
  const upper = B(); pad?.(upper, z); upper.limb([x, arm, z], [x, elbow, z], thick[0], thick[0] * .92, up);
  return [part('arm' + s, upper, { name: 'arm' + s, away: [2 * d, 1, 5 * d] }), part('fore' + s, fore, { name: 'fore' + s, away: [4 * d, -1, 6 * d] }),
    part('hand' + s, B().ball(x, hand, z, palm, palm, palm, skin), { name: 'palm' + s, away: [4 * d, -3, 6 * d], when: holds.includes(s) ? 'free' + s : undefined })];
});

// Shared by people --------------------------------------------------------------------
// Heads are typed from the front and then turned on the neck: ahead, or a little toward the viewer in the side view.
const FACE = 1.05, faced = (j, blocks, o = {}) => part(j, blocks, { set: { t: FACE }, pin: [.5, 0, 0], ahead: true, ...o });
// Any other part typed from the front, turned to look ahead.
const turnedAhead = (j, blocks, o = {}) => part(j, blocks, { set: { t: Math.PI / 2 }, ...o });
// Something held or worn that has a front: a shield, a book, a tray, a sign, a mirror. Build it around the point of its joint with the front to the viewer, then say
// where the front has to look: 'ahead', 'back' at the bearer, 'reader' (back and up, like an open book), 'up', 'down', 'near', 'far'. It keeps looking there, whatever the arm does.
const WAYS = { ahead: { t: 1 }, back: { t: -1 }, reader: { t: -1, w: -.5 }, up: { t: -1, w: -1 }, down: { t: 1, w: 1 }, near: {}, far: { t: 2 } };
const facing = (j, way, blocks, o = {}) => { if (!WAYS[way]) throw Error(`facing: "${way}" is no way to look; there are ${Object.keys(WAYS).join(', ')}`); return { ...part(j, blocks, o), way: WAYS[way] }; };
const both = (f) => [f('R', 1), f('L', -1)];
// Fallen forward, flat on the ground.
const prone = (q, o = {}) => ({ root: { x: -5, r: -q }, legR: { r: -.06 }, legL: { r: .14 }, armR: { r: 2.4 }, armL: { r: 2.1 }, ground: 0, ...o });
// The bow is free: it stays upright while the chest turns side on.
const BOW = `
.w...
.ww..
..ww.
...w.
...ww
...ww
...ll
...ll
...ww
...ww
...w.
..ww.
.ww..
.w...`;
const DRAW = { R: { on: 'off', at: [-9.5, 8.2, -2.6], when: 'pull' } }, LONG = { elbow: 9.8, hand: 5.8 }; // an archer's reach
// Side on, draw, hold, loose. Seven drawings.
const SHOT = [
  { chest: { t: -.4 }, head: { t: .35 }, armL: { r: 1.2, w: .4 }, foreL: {}, armR: { r: 1.2, w: .5 }, foreR: { r: .8 }, on: ['nock'], legR: { r: -.25 }, legL: { r: .25 } },
  { chest: { t: -.85, r: .03 }, head: { t: .8 }, armL: { r: .3, w: 1.45 }, foreL: {}, armR: { r: .5, w: -1.2 }, foreR: { r: 1.6, w: 1.2 }, on: ['nock', 'pull'], legR: { r: -.35 }, legL: { r: .35 } },
  { root: { x: -1 }, chest: { t: -1, r: .06 }, head: { t: .95, r: -.04 }, armL: { r: .3, w: 1.5 }, foreL: {}, armR: { r: .2, w: -1.5 }, foreR: { r: 2.2, w: .9 }, on: ['nock', 'pull'], legR: { r: -.4 }, legL: { r: .4 } },
  { root: { x: -1 }, chest: { t: -1.05, r: .12 }, head: { t: 1 }, hat: { r: -.2 }, cape: { r: -.3 }, armL: { r: .3, w: 1.55 }, foreL: {}, off: { r: .1 }, armR: { r: -.2, w: -1.7 }, foreR: { r: .4 }, legR: { r: -.4 }, legL: { r: .4 } },
  { root: { x: -2 }, chest: { t: -1, r: .1 }, head: { t: .95 }, cape: { r: -.2 }, armL: { r: .3, w: 1.45 }, foreL: {}, off: { r: -.2 }, armR: { r: -.4, w: -1.5 }, foreR: { r: .5 }, legR: { r: -.4 }, legL: { r: .4 } },
  { root: { x: -1 }, chest: { t: -.8, r: .05 }, head: { t: .75 }, armL: { r: .5, w: 1.1 }, foreL: {}, off: { r: -.3 }, armR: { r: -.2, w: -1 }, foreR: { r: .6 }, legR: { r: -.3 }, legL: { r: .3 } },
  { chest: { t: -.3 }, head: { t: .25 }, armL: { r: 1, w: .3 }, foreL: { r: .2 }, armR: { r: .3, w: -.2 }, foreR: { r: .8 }, legR: { r: -.2 }, legL: { r: .25 } },
];
// String and arrow run between the hands, wherever they are.
const bowLines = (z = -4.5) => pose => {
  const on = pose.on || [], hand = [.5, 5.8, 5.5], tips = [[-1.5, 12.5, z], [-1.5, -.5, z]], grip = [1.5, 8.2, z + 1.4], pull = on.includes('pull');
  return [...(pull ? tips.map(t => ({ a: ['off', t], b: ['handR', hand], ch: 'x', tone: 3 })) : [{ a: ['off', tips[0]], b: ['off', tips[1]], ch: 'x', tone: 2 }]),
    ...(on.includes('nock') ? [pull ? { a: ['handR', hand], b: ['off', grip], ch: 'w', to: 1.35 } : { a: ['off', [-4, 8.2, z + 1.4]], b: ['off', [6, 8.2, z + 1.4]], ch: 'w' }, pull ? { a: ['handR', hand], b: ['off', grip], ch: 'm', from: 1.35, to: 1.55, tone: 4 } : { a: ['off', [6, 8.2, z + 1.4]], b: ['off', [8, 8.2, z + 1.4]], ch: 'm', tone: 4 }] : [])];
};

// Beasts on four legs. s scales the whole body, so big animals use the same bones.
const fourLegs = (s = 1, o = {}) => {
  const p = (x, y, z = 0) => [x * s, y * s, z * s];
  return { root: [null, p(0, 7)], body: ['root', p(0, 7)], neck: ['body', p(5.5, 10)], jaw: ['neck', p(o.jawX || 10.6, o.jawY || 11)], tail: ['body', p(-7.5, 10)],
    fr: ['body', p(4.6, 7.5, 2.2)], frs: ['fr', p(4.6, 3.8, 2.2)], fl: ['body', p(4.6, 7.5, -2.2)], fls: ['fl', p(4.6, 3.8, -2.2)],
    br: ['body', p(-5.8, 7.5, 2.2)], brs: ['br', p(-6.4, 3.8, 2.2)], bl: ['body', p(-5.8, 7.5, -2.2)], bls: ['bl', p(-6.4, 3.8, -2.2)] };
};
// All four feet on their own path. at: when each of them lands (hind, hind, fore, fore), pitch: how the back rocks, roll: how the shoulders roll.
const lope = ({ s = 1, step, at = [0, .12, .5, .62], pitch = .14, rise = 1.2, sink = 1.2, neck = -.2, jaw = -.2, roll = 0, tail = -.25, dust, more = () => ({}) }) => f => {
  const u = f / 8, turnOf = k => Math.cos(2 * Math.PI * (u - k)), feet = {}, puffs = [];
  ['bl', 'br', 'fl', 'fr'].forEach((k, i) => {
    const [x, y] = foot(u - at[i], step), up = y / step.high, hind = i < 2;
    feet[k] = [x + (hind ? 1.5 : .5) * s, y, x / step.long * (hind ? .7 : 1) - up * (hind ? 1 : 1.1) - (hind ? .12 : 0)];
    const since = u - at[i] - Math.floor(u - at[i]);
    if (dust && !hind && since < .25) puffs.push({ j: k, at: [10.4 * s / 2.25, 0, 0], size: dust, age: since < .125 ? 0 : 1 });
  });
  const r = pitch * turnOf(at[1]);
  return { root: { y: -sink + rise * Math.cos(4 * Math.PI * (u - .37)) }, body: { r, w: roll * turnOf(at[2]) }, neck: { r: neck - r * .85 }, jaw: { r: jaw }, tail: { r: tail - r * 1.5 }, feet, ...(puffs.length ? { dust: puffs } : {}), ...more(f, u) };
};
// The legs give way and he drops flat: shared by all of them.
const gallop = ({ s = 1 } = {}) => ({
  fall: f => ({ ...[
    { root: { x: -1 * s }, body: { r: .22 }, neck: { r: .5 }, jaw: { r: -.7 }, fr: { r: .6 }, fl: { r: .8 }, br: { r: .2 }, bl: { r: .1 }, tail: { r: .6 } },
    { root: { x: -1 * s }, body: { r: .12, w: -.15 }, neck: { r: .3 }, jaw: { r: -.6 }, fr: { r: 1 }, frs: { r: -.9 }, fl: { r: 1.2 }, fls: { r: -1 }, br: { r: .8 }, brs: { r: -1.4 }, bl: { r: .7 }, bls: { r: -1.3 }, tail: { r: .3 } },
    { body: { r: -.1, w: -.3 }, neck: { r: -.1 }, jaw: { r: -.4 }, fr: { r: 1.3 }, frs: { r: -.4 }, fl: { r: 1.4 }, fls: { r: -.5 }, br: { r: 1.1 }, brs: { r: -1.8 }, bl: { r: 1 }, bls: { r: -1.6 }, tail: { r: .2 } },
    { root: { x: 1 * s }, body: { r: 0, w: -.55 }, neck: { r: -.55 }, jaw: { r: -.3 }, fr: { r: 1.5 }, frs: { r: 0 }, fl: { r: 1.6 }, fls: { r: -.1 }, br: { r: -1.4 }, brs: { r: 0 }, bl: { r: -1.5 }, bls: { r: 0 }, tail: { r: .5 } },
    { root: { x: 1 * s }, body: { r: 0, w: -.5 }, neck: { r: -.35 }, jaw: { r: -.4 }, fr: { r: 1.6 }, fl: { r: 1.7 }, br: { r: -1.5 }, bl: { r: -1.6 }, tail: { r: .2 } },
    { root: { x: 1 * s }, body: { r: 0, w: -.6 }, neck: { r: -.6 }, jaw: { r: -.25 }, fr: { r: 1.5 }, fl: { r: 1.6 }, br: { r: -1.4 }, bl: { r: -1.5 }, tail: { r: .6 } },
  ][f], ground: [0, 0, 0, 0, 1, 0][f] }),
});
const all4 = (x = 0) => ({ fr: [x, 0, 0], fl: [x + 1, 0, 0], br: [0, 0, 0], bl: [1.5, 0, 0] });

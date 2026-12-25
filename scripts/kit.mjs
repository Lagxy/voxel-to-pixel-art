// The tool. Needs Node 18 or newer and nothing else.
//   node kit.mjs zoom   out.png 10 Goblin idle:0 attack:4   single drawings, large
//   node kit.mjs around out.png 4 Goblin idle:0 attack:4    each drawing from eight sides
//   node kit.mjs sheet  out.png 4 Goblin Chest              every drawing, one movement in a row
//   node kit.mjs board  out.png 3                           everything side by side: the stance and three drawings of what it does
//   node kit.mjs check                                      cut-off edges, feet, loops, typing mistakes
//   node kit.mjs bake   out                                 finished sheets, clips.js and a page to turn and play them
// Everything can be turned to every side. --side-view: seen flat from the side instead.
// --turn 90: the side to show, 0 looks at the viewer, 90 to the right, 180 away. --sides 8: how many sides bake draws. --no-rim: without the cream line around.
// --from folder: where the things are defined (default: things). --clips idle,run: only these movements. --share 0/4: a quarter of the work, so that four can run side by side.
import fs from 'node:fs';
import vm from 'node:vm';
import zlib from 'node:zlib';
const args = process.argv.slice(2), flag = name => { const i = args.indexOf('--' + name); return i >= 0 && !!args.splice(i, 1); }, opt = name => { const i = args.indexOf('--' + name); return i < 0 ? '' : args.splice(i, 2)[1]; };
const level = flag('side-view'), rim = !flag('no-rim'), turn = opt('turn'), sides = level ? 1 : Math.max(1, +(opt('sides') || 8));
const from = opt('from') || 'things', only = opt('clips').split(',').filter(Boolean), [part, parts] = (opt('share') || '0/1').split('/').map(Number), [command, ...rest] = args;
if (!command) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(0, 10).join('\n')); process.exit(); }
if (!fs.existsSync(from)) { console.log(`There is no folder "${from}" here. Write your first thing into things/<name>.js, or name a folder with --from.`); process.exit(1); }
// The engine and the things share one scope, like script tags on a page, and an error names its file and line.
const defined = fs.readdirSync(from).filter(f => f.endsWith('.js')).sort().map(f => `${from}/${f}`);
for (const f of [new URL('engine.js', import.meta.url), ...defined]) vm.runInThisContext(fs.readFileSync(f, 'utf8'), { filename: f.pathname || f });
const K = vm.runInThisContext('({ CAST, clipsOf, paces, endless, sprite, frame, solid, flat, settle, mul, moved })');
const mine = K.CAST.filter((_, i) => i % parts === part), look = (c, t = turn === '' ? undefined : +turn) => level ? K.flat(c) : { ...K.solid(c, t), rim }, size = c => look(c).cell, draw = (c, k, f, t) => { const v = look(c, t); return K.sprite(v, K.frame(v, k, f)); }, slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const find = n => K.CAST.find(c => c.name === n) || (() => { throw Error(`no "${n}" in ${from}; there are: ${K.CAST.map(c => c.name).join(', ')}`); })();

function png(file, W, H, px) {
  const chunk = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), o = Buffer.alloc(8); o.writeUInt32BE(d.length); o.writeUInt32BE(zlib.crc32 ? zlib.crc32(b) : crc(b), 4); return Buffer.concat([o.subarray(0, 4), b, o.subarray(4)]); };
  const crc = b => { let c = -1; for (const v of b) { c ^= v; for (let i = 0; i < 8; i++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0); } return ~c >>> 0; };
  const raw = Buffer.alloc((W * 4 + 1) * H), head = Buffer.alloc(13); head.writeUInt32BE(W, 0); head.writeUInt32BE(H, 4); head[8] = 8; head[9] = 6;
  for (let y = 0; y < H; y++) Buffer.from(px.buffer, y * W * 4, W * 4).copy(raw, y * (W * 4 + 1) + 1);
  const data = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
  fs.writeFileSync(file, data); return data;
}
// rows of drawings, enlarged, on a plain ground
function board(file, rows, z) {
  const tall = rows.map(r => Math.max(...r.map(q => q.L))), W = Math.max(...rows.map(r => r.reduce((n, q) => n + q.L, 0))) * z, H = tall.reduce((a, b) => a + b, 0) * z, px = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < W * H; i++) px.set(level ? [42, 42, 60, 255] : [217, 149, 47, 255], i * 4);
  let Y = 0; rows.forEach((r, j) => { let X = 0; for (const { L, s } of r) { for (let y = 0; y < L * z; y++) for (let x = 0; x < L * z; x++) { const k = ((y / z | 0) * L + (x / z | 0)) * 4; if (s[k + 3]) px.set(s.subarray(k, k + 4), ((Y + y + (tall[j] - L) * z) * W + X + x) * 4); } X += L * z; } Y += tall[j] * z; });
  png(file, W, H, px); console.log(`${file}: ${W} x ${H}`);
}
const box = (px, L) => { let x0 = L, x1 = -1, y0 = L, y1 = -1; for (let k = 0; k < L * L; k++) if (px[k * 4 + 3]) { const x = k % L, y = k / L | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, x1, y0, y1]; };

const POSE = 'feet palms arc ground touch on slideR slideL cut by burst dust flare'.split(' '), TURNS = 'r t w s k g x y z loose rest'.split(' '), HELPED = 'root chest head hat cape tail skirt armR armL foreR foreL legR legL shinR shinL held off'.split(' ');
function check(c) {
  const notes = [], view = look(c), L = view.cell, foot = view.foot, clips = K.clipsOf(c), px = {}; let n = 0;
  const edge = s => { const [x0, x1, y0, y1] = box(s, L); return x1 < 0 ? 'empty' : x0 <= 0 || y0 <= 0 || x1 >= L - 1 || y1 >= L - 1 ? 'cut off at the edge of the picture' : level && y1 > foot + 2 ? `${y1 - foot} rows below the ground` : ''; };
  for (const [k, ms] of Object.entries(clips)) px[k] = ms.map((_, f) => {
    n++; const bones = K.frame(view, k, f), wrong = {}; let first;
    for (const a of level ? [0] : [...Array(8).keys()].map(i => i * 45)) { const s = K.sprite(level ? view : look(c, a), bones), w = edge(s); if (w) (wrong[w] ||= []).push(a); if (a === (level ? 0 : 45)) first = s; }
    for (const w in wrong) notes.push(`${k}:${f} is ${w}` + (level || wrong[w].length === 8 ? '' : ` at --turn ${wrong[w].join(', ')}`));
    if (!level) { let low = 9; for (const p of view.parts) if (!p.when || (p.when[0] === '!' ? !bones.on.includes(p.when.slice(1)) : bones.on.includes(p.when))) { const m = K.mul(bones[p.j], p.set); for (const v of p.hull) low = Math.min(low, K.moved(m, v)[1]); } if (low < -2) notes.push(`${k}:${f} sinks ${Math.round(-low)} blocks into the ground`); }
    return first;
  });
  // Names nobody reads are typing mistakes. Helpers such as breath() also move hat, cape and the like where there are none.
  const names = new Set([...Object.keys(c.joints), ...POSE, ...HELPED]), odd = new Set();
  for (const [k, ms] of Object.entries(clips)) ms.forEach((_, f) => { for (const [j, v] of Object.entries(c.poses[k](f))) { if (!names.has(j)) odd.add(`${k}: "${j}" is neither a joint nor a pose key`); else if ((c.joints[j] || HELPED.includes(j)) && v) for (const q in v) if (!TURNS.includes(q)) odd.add(`${k}: ${j}.${q} is no way to move a joint`); } });
  notes.push(...odd);
  // An endless movement must close: the step from the last drawing to the first is no bigger than the others.
  for (const k in clips) if (K.endless(c, k) && px[k].length > 2) { const step = px[k].map((a, f) => { const b = px[k][(f + 1) % px[k].length]; let d = 0; for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 3] !== b[i + 3]) d++; return d; }); if (step.at(-1) > Math.max(...step.slice(0, -1)) * 1.25) notes.push(`${k} jolts when it starts again`); }
  const ground = K.paces(c);
  for (const k of ['run', 'walk']) if (clips[k] && !ground[k]) notes.push(`${k} has no pace, so nobody knows how fast the ground passes`);
  for (const k of [...Object.keys(ground), ...(c.loops || [])]) if (!clips[k]) notes.push(`pace or loops names "${k}", but there is no such movement`);
  // A foot on the ground must push backward, as fast as the ground passes. hands: other joints that walk. hops, floats: no steps.
  if (!c.hops && !c.floats) for (const go in ground) if (clips[go]) {
    const front = c.yaw > 0, ms = clips[go], feet = [...new Set(c.parts.map(p => p.j).filter(j => /^(shin|foot|frs|fls|brs|bls)/.test(j) || c.hands?.includes(j)))].filter(j => !(j.startsWith('shin') && c.joints['foot' + j.slice(4)]));
    for (const j of feet) {
      const all = c.parts.filter(p => p.j === j && !p.when).flatMap(p => p.hull.map(v => K.moved(p.set, v))), low = Math.min(...all.map(v => v[1])), sole = all.filter(v => v[1] < low + 1.5), mid = c.hands?.includes(j) ? c.joints[j][1] : [0, 1, 2].map(i => sole.reduce((s, v) => s + v[i], 0) / sole.length);
      const at = ms.map((_, f) => K.moved(K.settle(c, c.poses[go](f))[1][j], mid)).map(q => [front ? q[2] : q[0], q[1]]), lift = Math.max(...at.map(q => q[1])) - Math.min(...at.map(q => q[1])), reach = Math.max(...at.map(q => q[0])) - Math.min(...at.map(q => q[0]));
      let area = 0; const speed = []; at.forEach((a, f) => { const b = at[(f + 1) % at.length]; area += (a[0] * b[1] - b[0] * a[1]) / 2; if (Math.max(a[1], b[1]) < Math.min(...at.map(q => q[1])) + .3 && b[0] < a[0]) speed.push((a[0] - b[0]) / ms[f] * 1000); });
      if (area > -.12 * reach * lift) notes.push(`${go}: ${j} walks backward or only shuffles`); else if (speed.length && Math.abs(Math.max(...speed) / ground[go] - 1) > .15) notes.push(`${go}: ${j} slides, it moves ${Math.max(...speed).toFixed(0)}, the ground ${ground[go].toFixed(0)} blocks a second`);
    }
  }
  console.log(`${c.name}: ${n} drawings` + (notes.length ? '\n  ' + notes.join('\n  ') : ', fine')); return notes.length;
}

if (command === 'sheet') { const [file, z, ...names] = rest; board(file, (names.length ? names.map(find) : mine).flatMap(c => Object.entries(K.clipsOf(c)).filter(([k]) => !only.length || only.includes(k)).map(([k, ms]) => ms.map((_, f) => ({ L: size(c), s: draw(c, k, f) })))), +z || 4); }
else if (command === 'zoom') { const [file, z, name, ...picks] = rest, c = find(name); board(file, [picks.map(p => { const [k, f] = p.split(':'); return { L: size(c), s: draw(c, k, +f) }; })], +z || 8); }
else if (command === 'around') { const [file, z, name, ...picks] = rest, c = find(name); board(file, picks.map(p => { const [k, f] = p.split(':'); return [...Array(8).keys()].map(i => ({ L: size(c), s: draw(c, k, +f, i * 45) })); }), +z || 4); }
else if (command === 'board') { const [file, z] = rest, four = mine.map(c => { const clips = K.clipsOf(c), names = Object.keys(clips), k = clips.attack ? 'attack' : names.find(k => !K.endless(c, k)) || names.at(-1), n = clips[k].length, hit = k === 'attack' ? c.hit ?? 4 : n >> 1; return [[names[0], 0], [k, Math.max(0, hit - 2)], [k, hit], [k, Math.min(n - 1, hit + 1)]].map(([k, f]) => ({ L: size(c), s: draw(c, k, f) })); }), rows = []; for (const cell of [...new Set(four.map(r => r[0].L))]) { const same = four.filter(r => r[0].L === cell), wide = cell > 64 ? 2 : 3; for (let i = 0; i < same.length; i += wide) rows.push(same.slice(i, i + wide).flat()); } board(file, rows, +z || 3); }
else if (command === 'check') { const bad = mine.reduce((n, c) => n + (check(c) ? 1 : 0), 0); console.log(bad ? `${bad} with notes` : 'all fine'); process.exitCode = bad ? 1 : 0; }
else if (command === 'bake') {
  const out = rest[0] || 'out', list = {}, art = {}; fs.mkdirSync(out, { recursive: true });
  for (const c of K.CAST) {
    const view = look(c, 90), L = view.cell, clips = K.clipsOf(c), names = (c.looks || [c.look]).map((_, i) => slug(c.name) + (c.looks ? `-${i + 1}` : '') + '.png'), front = px => { const [x0, x1] = box(px, L); return level && c.flip ? L / 2 - x0 : x1 + 1 - L / 2; };
    // The page of the side view shows the sheets themselves, so whoever writes that page draws them all.
    if (mine.includes(c) || level && part === 0) {
      const all = Object.entries(clips).flatMap(([k, ms]) => ms.map((_, f) => K.frame(view, k, f))), W = L * all.length;
      (c.looks || [c.look]).forEach((pal, i) => { const px = new Uint8ClampedArray(W * L * sides * 4); for (let a = 0; a < sides; a++) { const v = look(c, a * 360 / sides); all.forEach((bones, n) => { const s = K.sprite(v, bones, pal); for (let y = 0; y < L; y++) px.set(s.subarray(y * L * 4, (y + 1) * L * 4), ((a * L + y) * W + n * L) * 4); }); } const data = png(`${out}/${names[i]}`, W, L * sides, px); if (level) art[names[i]] = 'data:image/png;base64,' + data.toString('base64'); });
    }
    const slant = level && c.yaw < 0 ? Math.cos(c.yaw) : 1, ground = Object.fromEntries(Object.entries(K.paces(c)).map(([k, v]) => [k, +(v * slant).toFixed(1)]));
    list[c.name] = { ...(c.does ? { does: c.does } : {}), files: names, cell: L, foot: view.foot, ...(level ? { flip: !!c.flip } : { sides }), ms: clips, loops: Object.keys(clips).filter(k => K.endless(c, k)), ...(clips.attack ? { hit: c.hit ?? 4, reach: front(draw(c, 'attack', c.hit ?? 4, 90)) } : {}), body: front(draw(c, Object.keys(clips)[0], 0, 90)), ...(c.pace ? { pace: typeof c.pace === 'number' ? ground.run : ground } : {}) };
  }
  if (part === 0) {
    const clips = `// does: the attack in words. files: the sheets, one per look. Drawings run from left to right, in the order of ms.
// ${level ? 'One row. flip: faces left.' : 'sides: the rows. The first looks at the viewer, each next one is turned a step further to the right (viewer, right, away, left).'}
// cell: size of one drawing. foot: the row ${level ? 'the soles stand on' : 'its middle stands on; it turns around that point'}. ms: how long each drawing shows. loops: the movements that go round without end, the others play once. hit: the drawing of attack on which the blow lands.
// pace: ground speed of run, or of each movement by name, blocks (pixels at size 1) a second. reach, body: how far the blow and the body stick out in front.
const CLIPS = ` + JSON.stringify(list, null, 1).replace(/\n\s+(?=[\d\]])/g, ' ').replace(/\[\s+/g, '[') + ';\n';
    fs.writeFileSync(`${out}/clips.js`, clips);
    // The page carries everything inside, because people open it, send it or see it in a preview without the files beside it.
    const read = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'), js = { engine: read('engine.js'), things: defined.map(f => fs.readFileSync(f, 'utf8')).join('\n') + (rim ? '' : '\nfor (const c of CAST) c.rim = false;\n'), clips: `${clips}const ART = ${JSON.stringify(art)};\n` };
    fs.writeFileSync(`${out}/index.html`, read(level ? 'preview-side.html' : 'preview.html').replace(/<script src="(\w+)\.js">/g, (_, name) => '<script>\n' + js[name].replace(/<\/script/gi, '<\\/script')));
  }
  console.log(`${out}: ${Object.keys(list).length} things. Open ${out}/index.html`);
}
else console.log(`no command "${command}"`);

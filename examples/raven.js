// Raven: black wings, a yellow beak. Rises, dives and pecks. Typed from the front with the wings spread, so forward is z.
RAMPS.raven = '0b0d18 1a2136 2e3a5a 4e6090 90a2d0';
cast('Raven', {
  does: 'dives and pecks', flip: true, yaw: .55, floats: true, pace: 60, pal: { y: 'raven' },
  joints: { root: [null, [0, 14, 0]], head: ['root', [0, 17.6, 1]], tail: ['root', [0, 11.4, -2]], wR: ['root', [2.6, 16, 0]], tR: ['wR', [9.6, 16, 0]], wL: ['root', [-2.6, 16, 0]], tL: ['wL', [-9.6, 16, 0]] },
  ms: { idle: Array(8).fill(85), run: Array(8).fill(65), attack: [80, 90, 170, 45, 80, 100, 100], hurt: [70, 110, 90], fall: [80, 80, 80, 70, 90, 420] },
  poses: (() => {
    // One beat: the tip of the wing follows a quarter behind its root, and the body goes against the wings.
    const beat = (a, o = {}) => { const s = Math.sin(a), c = Math.cos(a); return plus({ root: { y: 1 - 1.6 * s }, wR: { r: .12 + .7 * s }, tR: { r: -.25 + .55 * c }, wL: { r: -.12 - .7 * s }, tL: { r: .25 - .55 * c } }, o); };
    const wings = (a, b) => ({ wR: { r: a }, tR: { r: b }, wL: { r: -a }, tL: { r: -b } });
    return {
      idle: f => beat(f * Math.PI / 4),
      run: f => beat(f * Math.PI / 4, { root: { w: .35 }, head: { w: -.25 }, tail: { w: -.1 } }),
      attack: f => [
        beat(1, { root: { z: -1, y: 1 } }), { root: { y: 4.4, z: -2, w: -.25 }, head: { w: .2 }, ...wings(.85, .2) }, { root: { y: 6, z: -3, w: -.35 }, head: { w: .3 }, ...wings(1.05, .35) },
        { root: { y: 1, z: 4, w: .7 }, head: { w: -.3 }, tail: { w: -.2 }, ...wings(.5, -.5) }, { root: { y: -4, z: 10, w: .75 }, head: { w: .15 }, tail: { w: -.3 }, ...wings(.75, -.35), burst: [{ j: 'head', at: [0, 18, 12], ch: 'x', size: 3 }] },
        { root: { y: -1, z: 6, w: .2 }, ...wings(-.5, -.3) }, beat(2.4, { root: { z: 2 } }),
      ][f],
      hurt: f => [{ root: { y: 1, z: -2, w: -.4 }, head: { w: -.25 }, ...wings(.6, -.8) }, { root: { y: -.6, z: -2.4, w: -.3 }, head: { w: -.1 }, ...wings(.1, -.9) }, beat(3, { root: { z: -1 } })][f],
      // Folds up, drops, bounces once.
      fall: f => [
        { root: { y: 1, z: -2, w: -.5 }, head: { w: -.2 }, ...wings(.7, -.8) }, { root: { y: -2, z: -1, w: -.3, r: .3 }, ...wings(1, -.4) }, { root: { y: -4, z: 0, w: -.2, r: .5 }, ...wings(1.1, -.2) },
        { root: { w: -1.4 }, head: { w: .1 }, ...wings(-.1, -.2), ground: 0, dust: [{ j: 'air', at: [0, 0, 4], size: 5 }] }, { root: { w: -1.3 }, head: { w: .2 }, ...wings(.2, .1), ground: 1, dust: [{ j: 'air', at: [0, 0, 4], size: 6, age: 1 }] }, { root: { w: -1.45 }, head: { w: .1 }, ...wings(-.08, -.15), ground: 0 },
      ][f],
    };
  })(),
  parts: [
    part('root', B().ball(0, 14, 0, 3.4, 4.6, 3.6, 'y').dab(-2, 12, '.Y..\nY..Y\n.Y..').limb([1.6, 10.6, .6], [1.6, 8, 1], .8, .7, 'g').limb([-1.6, 10.6, .6], [-1.6, 8, 1], .8, .7, 'g').box(0, 7, 1, 3, 1, 2, 'g').box(-3, 7, 1, 3, 1, 2, 'g'), { name: 'body' }),
    part('head', B().ball(0, 19.4, 1, 3.7, 3.5, 3.7, 'y', { p: 2.3 }).limb([0, 19, 4], [0, 17.8, 9.4], 1.7, .6, 'g').box(-1, 17, 5, 2, 1, 2, 'k').dab(-3, 19, 'ek..ke').limb([0, 22.4, 0], [0, 23.6, -2.4], 1.2, .5, 'y'), { name: 'head' }),
    part('tail', B().typed(-3, 5, -4, 1, `
..yy..
.yyyy.
.yyyy.
yyYyyy
yyYyyy
y.yy.y
y.yy.y`), { name: 'tail' }),
    ...both((s, z) => part('w' + s, B().typed(z > 0 ? 2 : -10, 11, -1, 1, z > 0 ? `
.yyyy...
yyyyyyyy
yYYyyyyy
yyyyyyyy
yyyyyyyy
.yy.yyyy
..y..yy.` : `
...yyyy.
yyyyyyyy
yyyyyYYy
yyyyyyyy
yyyyyyyy
yyyy.yy.
.yy..y..`), { name: 'wing' + s })),
    ...both((s, z) => part('t' + s, B().typed(z > 0 ? 10 : -18, 9, -1, 1, z > 0 ? `
yyy.....
yyyyyy..
yyyyyyyy
yyyyyyyy
yyyyyy..
yyyy.yyy
yyy.yy..
.y..y...` : `
.....yyy
..yyyyyy
yyyyyyyy
yyyyyyyy
..yyyyyy
yyy.yyyy
..yy.yyy
...y..y.`), { name: 'wing tip' + s })),
  ],
});

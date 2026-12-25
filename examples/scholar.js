// Scholar: a hair bun and an open book. Nobody to fight: the movements are reading, walking and turning a page.
const STROLLING = { long: 10, high: 1.7, down: .52, toe: .3, kick: .3 };
cast('Scholar', {
  pal: { v: 'lilac', h: 'hair4', s: 'skin0', d: 'brick', x: 'cream', l: 'cocoa' }, pace: pace(STROLLING, 100),
  // The book hangs on the chest, and both hands are put on its lower corners. The page turns about the spine.
  joints: { ...biped({ hand: 7 }), book: ['chest', [6.4, 9, 0]], page: ['book', [6.4, 9.4, 0]] }, grip: { R: { on: 'book', at: [6, 7.6, 3.6] }, L: { on: 'book', at: [6, 7.6, -3.6] } },
  ms: { idle: Array(6).fill(220), run: Array(8).fill(100), turn: [200, 120, 110, 110, 120, 300] },
  poses: (() => {
    const rest = { root: { y: -.3 }, ...soles(-1.2, 1.8), head: { r: -.06 } };
    return {
      idle: breath(rest),
      run: strider(STROLLING, { sink: .4, rise: .4, lean: -.05, twist: .04, more: (q, c, b) => ({ head: { r: -.05 }, skirt: { r: -.12 + .06 * c }, book: { y: .2 * b } }) }),
      // The page rises around the spine and comes down on the other side. The near hand leads its edge.
      turn: f => plus(rest, f > 0 && f < 5 ? { page: { r: -Math.PI / 4, s: -[0, .5, 1.25, 1.9, 2.6][f] }, on: ['page', 'freeR'], palms: { R: [0, [5.4, 9.6, 3.6], [4.8, 11, 1.4], [4.8, 11, -1], [5.4, 9.8, -3]][f] } } : {}),
    };
  })(),
  parts: [
    faced('head', B().ball(.5, 18, 0, 4.6, 4.6, 4.4, 's', { p: 2.7 }).ball(.5, 20.4, -1.4, 5, 3, 4.6, 'h', { p: 2.4 }).ball(.5, 17.6, -2.8, 5, 3.4, 2.4, 'h').ball(.5, 23.6, -3, 2.2, 1.9, 2.2, 'h').robe(22, 23, [1.7, 1.7], [1.7, 1.7], 'd', { cx: .5, cz: -3 })
      .dab(-4, 16, '..kk.kk..\n..kk.kk..').dab(-3, 18, 'hh...hh').dab(0, 14, 'dd'), { name: 'head' }),
    part('chest', B().robe(7, 14.6, [3.4, 4], [3.6, 4.6], 'v', { cx: .5 }).robe(10, 14, [4.2, 6.6], [3.4, 4.8], 'v', { cx: .5 }).robe(10, 11, [4.4, 6.8], [4.4, 6.8], 'g', { cx: .5, keep: (x, y, z) => Math.abs(z - .5) > 2 || x < 0 }).ball(.5, 14.2, 0, 3.6, 1.4, 4, 'x', { p: 2.4 }), { name: 'robe with a shoulder cape' }),
    part('skirt', B().robe(1, 8, [5.4, 5.6], [3.5, 4.1], 'v', { cx: .5, bow: .7 }).robe(1, 2, [5.8, 6], [5.8, 6], 'g', { cx: .5 }).robe(1, 2, [4.6, 4.8], [4.6, 4.8], 'k', { cx: .5 }).robe(7, 8, [4, 4.6], [4, 4.6], 'l', { cx: .5 }), { name: 'skirt of the robe' }),
    ...both((s, z) => part('shin' + s, B().box(-1, 0, z > 0 ? 1 : -4, 4, 2, 3, 'l'), { name: 'shoe' + s })),
    ...arms({ up: 'v', cuff: 'x', hand: 7, thick: [1.5, 1.9], holds: 'RL' }), fist('R', 'book', [6, 7.6, 3.6], 's', 1.2), fist('L', 'book', [6, 7.6, -3.6], 's', 1.2),
    // Like a picture again, front to the viewer: cover behind, two pages of writing, a spine. 'reader' lays it open before the eyes of whoever holds it.
    facing('book', 'reader', B().typed(2, 7, -1, 1, `
ddddddddd
ddddddddd
ddddddddd
ddddddddd
ddddddddd
ddddddddd`).typed(2, 7, 0, 1, `
xxxx.xxxx
xzzx.xzzx
xxxx.xxxx
xzzx.xzxx
xzxx.xzzx
xxxx.xxxx`), { name: 'book' }),
    facing('page', 'back', B().typed(7, 7, 0, 1, 'XXXX\nXzzX\nXXXX\nXzzX\nXXXX\nXXXX'), { name: 'page', when: 'page' }),
  ],
});

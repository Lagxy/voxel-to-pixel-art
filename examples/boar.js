// Boar: high bristly shoulders, tusks. Charges with the head low and tosses it up.
const TRAMPLE = { long: 11, high: 3, down: .32 };
cast('Boar', {
  does: 'charges and tosses its tusks', flip: true, yaw: -.4, dx: 1, pal: { p: 'bear', s: 'skin1' }, joints: fourLegs(1, { jawX: 11, jawY: 8 }), pace: pace(TRAMPLE, 60), edges: [{ j: 'neck', from: [15, 9, 3], to: [18, 13, 3], ch: 'b', thin: .3 }],
  ms: { idle: Array(6).fill(210), run: Array(8).fill(60), attack: [90, 100, 180, 50, 80, 130, 100], hurt: [70, 110, 100] },
  poses: {
    ...gallop(),
    idle: f => { const b = .5 - .5 * Math.cos(f * Math.PI / 3); return { root: { y: -.4 - .4 * b }, body: { r: 0 }, neck: { r: -.05 - .02 * b }, tail: { r: .06 * Math.sin(f * Math.PI / 3) }, feet: all4() }; },
    run: lope({ step: TRAMPLE, pitch: .12, rise: 1.1, sink: 1.2, neck: -.12, jaw: 0, tail: -.2 }),
    // Digs in, head down, shoots forward, and the tusks come up.
    attack: f => [
      { root: { x: -2, y: -.8 }, body: { r: -.03 }, neck: { r: -.14 }, tail: { r: .1 }, feet: all4() },
      { root: { x: -4, y: -1.4 }, body: { r: -.06 }, neck: { r: -.3 }, tail: { r: .2 }, feet: all4() },
      { root: { x: -4.8, y: -1.7 }, body: { r: -.08 }, neck: { r: -.4 }, tail: { r: .3 }, feet: all4() },
      { root: { x: 1.4, y: -.8 }, body: { r: -.02 }, neck: { r: -.34, x: .6 }, tail: { r: -.4 }, feet: { br: [-2.6, 0, -.8], bl: [-1, 0, -.8], fr: [4.4, 2.6, -.1], fl: [6, 3, 0] } },
      { root: { x: 4.6, y: -1 }, body: { r: .04 }, neck: { r: .3, x: 1.4 }, tail: { r: -.2 }, feet: { br: [-1, 1, -.7], bl: [1, 0, -.5], fr: [7, 0, 0], fl: [8.4, 0, 0] }, cut: 1 },
      { root: { x: 4.4, y: -1 }, body: { r: .04 }, neck: { r: .34, x: 1.2 }, tail: { r: 0 }, feet: { br: [.4, 0, -.2], bl: [2, 0, -.2], fr: [7, 0, 0], fl: [8.4, 0, 0] } },
      { root: { x: 1.4, y: -.8 }, body: { r: 0 }, neck: { r: .06 }, tail: { r: .05 }, feet: { br: [0, .8, -.3], bl: [2, 0, 0], fr: [2.4, 0, 0], fl: [3.8, 1, -.3] } },
    ][f],
    hurt: f => [
      { root: { x: -2, y: -1 }, body: { r: .06 }, neck: { r: .16, t: .3 }, jaw: { r: -.3 }, tail: { r: .6 }, feet: { ...all4(), fr: [-1, 1.6, -.4] } },
      { root: { x: -2.6, y: -1.6 }, body: { r: 0 }, neck: { r: -.1, t: .15 }, jaw: { r: -.1 }, tail: { r: .4 }, feet: all4(-1) },
      { root: { x: -1, y: -1 }, neck: { r: -.08 }, tail: { r: .2 }, feet: all4() },
    ][f],
  },
  parts: [
    part('body', B().ball(-2, 9.4, 0, 8, 4.6, 4.2, 'p', { p: 2.2 }).ball(3.4, 10.6, 0, 5.4, 5.6, 4.6, 'p').limb([-7, 13, 0], [1, 15.4, 0], 1.2, 1.6, 'k').limb([1, 15.4, 0], [6, 15.6, 0], 1.6, 1.4, 'k').dab(-6, 7, 'P..P...P\n..P..P..').mirror(), { name: 'body' }),
    part('neck', B().limb([5, 11, 0], [9.6, 10.6, 0], 4.6, 3.8, 'p').limb([10, 10.2, 0], [15, 8.4, 0], 3.2, 2.1, 'p').box(15, 7, -2, 2, 3, 4, 's').box(17, 8, 0, 1, 1, 1, 'k').limb([7.4, 14, 2.4], [5.6, 17.4, 3], 1.5, .6, 'p').limb([7.4, 14, -2.4], [5.6, 17.4, -3], 1.5, .6, 'p')
      .path([[12.4, 7.4, 2.6], [15.4, 7.8, 3.6], [17.6, 12, 3.6]], 1.1, .7, 'b').path([[12.4, 7.4, -2.6], [15.4, 7.8, -3.4], [17.6, 12, -3.4]], 1.1, .7, 'b').dab(9, 11, '.kk\nkek').mirror(), { name: 'head' }),
    part('jaw', B().limb([10, 7.4, 0], [14, 7, 0], 1.6, 1.2, 'p'), { name: 'jaw' }),
    part('tail', B().path([[-9.4, 11, 0], [-11.6, 12, 0], [-12.6, 9.6, 0]], .8, .6, 'p').ball(-12.8, 9, 0, 1, 1.4, 1, 'k'), { name: 'tail' }),
    ...[['fr', 4.6, 1], ['fl', 4.6, -1], ['br', -5.8, 1], ['bl', -5.8, -1]].flatMap(([j, x, z]) => [
      part(j, B().limb([x, 8, 2.2 * z], [x - (x < 0 ? .6 : 0), 3.8, 2.2 * z], 2.3, 1.4, 'p'), { name: j }),
      part(j + 's', B().limb([x - (x < 0 ? .6 : 0), 3.8, 2.2 * z], [x, 1, 2.2 * z], 1.2, 1, 'p').box(x - .6, 0, z > 0 ? 1 : -3, 3, 1, 2, 'k'), { name: j + ' hoof' })]),
  ],
});

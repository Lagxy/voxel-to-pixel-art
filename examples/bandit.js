// Bandit: red head scarf, black stubble, a belt of knives. Flicks a knife from the hip.
const PROWL = { long: 13, high: 2.8, down: .4, toe: .35, kick: .65 };
cast('Bandit', {
  does: 'flicks a knife from the hip', flip: true, pal: { h: 'hair0', x: 'ivory', p: 'fur' }, pace: pace(PROWL, 64),
  joints: { ...biped(), held: ['chest', [0, 8, 6]], hat: ['head', [-4, 20, 0]] },
  grip: { R: { on: 'held', at: [0, 8, 6] } }, edges: [{ j: 'held', from: [0, 10, 6], to: [0, 15, 6], thin: .75 }],
  ms: { idle: Array(6).fill(190), run: Array(8).fill(64), attack: [80, 90, 170, 45, 85, 130, 100], hurt: [70, 110, 100], fall: [80, 90, 80, 80, 100, 420] },
  poses: (() => {
    // The knife leads: where the hand is and how the blade points (-1.57 is level and ahead).
    const knife = (x, y, z, r) => ({ held: { loose: 1, x, y: y - 8, z: z - 6, r } }), gone = { on: ['freeR', 'thrown'] };
    const rest = { root: { y: -.4 }, ...soles(-2, 2.4), chest: { t: -.12 }, head: { t: .08 }, armL: { r: .1 }, foreL: { r: .5 }, ...knife(5, 9.4, 6, -.95) };
    return {
      idle: breath(rest),
      run: strider(PROWL, { sink: .8, rise: .7, lean: -.18, twist: .15, more: (q, c, b) => ({ armL: { r: -.7 * q }, foreL: { r: .8 }, ...knife(4.4 - q, 9 + .5 * b, 6, -1.2), hat: { r: -.5 + .12 * b } }) }),
      attack: f => [
        { root: { x: -.6, y: -.6 }, ...soles(-2.6, 2.4), chest: { t: -.35 }, head: { t: .3 }, armL: { r: .6 }, foreL: { r: .5 }, ...knife(0, 8.4, 7.4, -.4) },
        { root: { x: -1.4, y: -.9 }, ...soles(-3.4, 2.4), chest: { t: -.6, r: .02 }, head: { t: .5 }, armL: { r: 1 }, foreL: { r: .4 }, ...knife(-4, 8, 8, .5) },
        { root: { x: -1.8, y: -1 }, ...soles(-3.8, 2.4), chest: { t: -.75, r: .03 }, head: { t: .6 }, armL: { r: 1.15 }, foreL: { r: .35 }, ...knife(-5.6, 8.4, 7.6, .9) },
        { root: { x: 1.6, y: -.9 }, feet: { R: [-3.8, 0, -.4], L: [5, 1.2, .2] }, chest: { r: -.08, t: .15 }, head: { t: -.1 }, hat: { r: -.3 }, armL: { r: .2 }, foreL: { r: .7 }, ...knife(5, 9, 7, -1.3), cut: 1 },
        { root: { x: 2.6, y: -1.3 }, feet: { R: [-3.8, 0, -.7], L: [6.4, 0, 0] }, chest: { r: -.12, t: .55 }, head: { t: -.4 }, hat: { r: -.4 }, armL: { r: -.5 }, foreL: { r: .8 }, armR: { r: 1.35 }, foreR: { r: .1 }, held: { loose: 1, x: 15, y: 4.4, z: -3, r: -1.57 }, ...gone },
        { root: { x: 2.6, y: -1.4 }, feet: { R: [-3.8, 0, -.6], L: [6.4, 0, 0] }, chest: { r: -.12, t: .55 }, head: { t: -.4 }, hat: { r: -.1 }, armL: { r: -.4 }, foreL: { r: .8 }, armR: { r: 1.25 }, foreR: { r: .1 }, on: ['freeR', 'empty'] },
        { root: { x: 1, y: -.8 }, ...soles(-2.4, 3.4), chest: { t: .1 }, head: { t: -.05 }, armL: { r: 0 }, foreL: { r: .6 }, ...knife(1, 7.6, 6.6, -.5) },
      ][f],
      hurt: flinch(rest, [{ held: { x: -1.8, r: .2 } }, { held: { x: -2, r: .1 } }, { held: { x: -.7 } }]),
      // Folds at the knees and drops forward; the knife jumps out of the hand.
      fall: f => [
        { root: { x: -1, y: -1 }, ...soles(-3, 2), chest: { r: .14 }, head: { r: .2 }, armL: { r: .6 }, foreL: { r: .5 }, ...knife(4, 9, 6, -.6) },
        { root: { y: -3.4 }, ...knees(0), chest: { r: -.08 }, head: { r: .05 }, armL: { r: .4 }, foreL: { r: .3 }, armR: { r: .3 }, foreR: { r: .4 }, held: { loose: 1, x: 8, z: 0, r: -1.2, rest: 5 }, on: ['freeR'] },
        { root: { x: -1, y: -3.6 }, ...knees(-1), chest: { r: -.5 }, head: { r: -.2 }, armL: { r: .9 }, foreL: { r: .3 }, armR: { r: .9 }, foreR: { r: .3 }, held: { loose: 1, x: 10, z: 0, r: -1.7, rest: 1 }, on: ['freeR'] },
        { ...prone(1.4), head: { r: .1 }, hat: { r: 1 }, held: { loose: 1, x: 11, z: 0, r: -1.57, rest: 0 }, on: ['freeR'], dust: [{ j: 'chest', at: [4, 11, 0], size: 5 }] },
        { ...prone(1.34), head: { r: .16 }, hat: { r: 1.3 }, ground: 1, held: { loose: 1, x: 11, z: 0, r: -1.57, rest: 0 }, on: ['freeR'], dust: [{ j: 'chest', at: [4, 11, 0], size: 6, age: 1 }] },
        { ...prone(1.48), head: { r: .06 }, hat: { r: 1.4 }, held: { loose: 1, x: 11, z: 0, r: -1.57, rest: 0 }, on: ['freeR'] },
      ][f],
    };
  })(),
  parts: [
    faced('head', B().ball(.5, 18, 0, 4.8, 4.6, 4.6, 's', { p: 2.6 }).ball(.5, 15, 1.2, 3.8, 1.9, 3.6, 's').ball(.5, 21, -.6, 5.2, 2.6, 5, 'd', { p: 2.6, from: 19.6 }).robe(19, 21, [5.4, 5.2], [5.4, 5.2], 'd', { cx: .5 })
      .dab(-4, 16, '..kk.kk..\n..kk.kk..').dab(-4, 18, '.hh...hh.').dab(-2, 13, 'hhhhh\nhkkkh').dab(-2, 20, 'D.D').ball(.5, 16.6, -2.6, 4.9, 3, 2.6, 'h'), { name: 'head' }),
    part('hat', B().path([[-4, 20, 0], [-8, 19, 0], [-11, 16.4, 0]], 1.3, .8, 'd').path([[-4, 19.6, 0], [-7.4, 17, 0], [-9, 14, 0]], 1.1, .7, 'd'), { name: 'scarf ends' }),
    part('chest', B().robe(7, 14.4, [3.3, 3.9], [3.4, 4.6], 'x', { cx: .5 }).robe(7, 14, [3.6, 4.2], [3.7, 4.9], 'l', { cx: .5, keep: (x, y, z) => x < 1.4 || z < -2 }).dab(-2, 8, 'w....\n.w...\n..w..\n...w.\n....w'), { name: 'body' }),
    part('root', B().robe(5.4, 8, [3.6, 4.2], [3.4, 4], 'p', { cx: .5 }).robe(7, 8, [4, 4.6], [4, 4.6], 'w', { cx: .5 }).front(1, 7, 'gg').dab(-2, 5, 'm.m\nm.m\nl.l'), { name: 'belt' }),
    ...both((s, z) => part('leg' + s, B().limb([.5, 7, 2.5 * z], [.5, 3.5, 2.5 * z], 2, 1.7, 'p'), { name: 'leg' + s })),
    ...both((s, z) => part('shin' + s, B().limb([.5, 4, 2.5 * z], [.5, 1.4, 2.5 * z], 1.7, 1.6, 'l').box(-1, 0, z > 0 ? 1 : -4, 4, 2, 3, 'l').robe(3, 4, [2.1, 2.1], [2.2, 2.2], 'w', { cx: .5, cz: 2.5 * z }), { name: 'boot' + s })),
    ...arms({ up: 'x', low: 'x', cuff: 'l', hand: 8, thick: [1.8, 1.7], holds: 'R' }),
    fist('R', 'held', [0, 8, 6], 's', 1.4),
    part('held', B().box(0, 6, 6, 1, 3, 1, 'l').box(-1, 9, 6, 3, 1, 1, 'g').typed(-1, 10, 6, 1, '.M.\nMMm\nMMm\nMMm\nMMm\nMMm'), { name: 'knife', when: '!empty' }),
  ],
});

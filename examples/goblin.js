// Goblin: the shortest complete fighter. x is forward, y up, z toward the viewer; the soles stand on y = 0.
const TROT = { long: 9, high: 2.6, down: .42, toe: .3, kick: .6 };
cast('Goblin', {
  does: 'lunges and thrusts the spear', flip: true, pal: { s: 'moss' },
  joints: { ...biped({ hip: 6, knee: 3, neck: 12, arm: 11, elbow: 8.8, hand: 6.6, wide: 4.4, gap: 2.2 }), held: ['chest', [0, 6, 5]] },
  grip: { R: { on: 'held', at: [0, 6, 5] } }, edges: [{ j: 'held', from: [0, 17, 5], to: [0, 23, 5], thin: .2 }],
  pace: pace(TROT, 72), ms: { idle: Array(6).fill(190), run: Array(8).fill(72), attack: [80, 90, 160, 45, 90, 120, 100], hurt: [70, 110, 100], fall: [80, 90, 80, 70, 100, 420] },
  poses: (() => {
    // The weapon leads and the arm follows: where the hand is, and how the shaft points (0 upright, -1.57 level and ahead).
    const spear = (x, y, z, r) => ({ held: { loose: 1, x, y: y - 6, z: z - 5, r } });
    const rest = { root: { y: -.4 }, ...soles(-2.2, 2.2), chest: { t: -.15, r: -.05 }, head: { t: .1 }, armL: { r: .1 }, foreL: { r: .6 }, ...spear(1.4, 6, 5.6, -1.2) };
    return {
      idle: breath(rest),
      run: strider(TROT, { sink: .7, rise: .7, lean: -.2, twist: .14, more: (q, c, b) => ({ armL: { r: -.6 * q }, foreL: { r: .8 }, ...spear(1.6 - .4 * q, 6 + .5 * b, 5.4, -1.3 + .04 * c) }) }),
      attack: f => [
        { root: { x: -.5, y: -.6 }, ...soles(-2.6, 2.2), chest: { t: -.35 }, head: { t: .25 }, armL: { r: .7 }, foreL: { r: .5 }, ...spear(-1, 7.4, 5.8, -1.35) },
        { root: { x: -1.4, y: -.9 }, ...soles(-3.4, 2.2), chest: { t: -.65 }, head: { t: .45 }, armL: { r: 1.1 }, foreL: { r: .4 }, ...spear(-3.8, 8, 5.4, -1.5) },
        { root: { x: -1.8, y: -1.1 }, ...soles(-3.8, 2.2), chest: { t: -.8 }, head: { t: .55 }, armL: { r: 1.2 }, foreL: { r: .4 }, ...spear(-5, 8, 5.2, -1.52) },
        { root: { x: 1.8, y: -1 }, feet: { R: [-3.4, 0, -.5], L: [5, 1, .1] }, chest: { r: -.14, t: .3 }, head: { t: -.2 }, armL: { r: 0 }, foreL: { r: .8 }, ...spear(3.4, 8.4, 4.6, -1.54), cut: 1 },
        { root: { x: 3, y: -1.6 }, feet: { R: [-3.4, 0, -.8], L: [6.4, 0, 0] }, chest: { r: -.2, t: .65 }, head: { t: -.45 }, armL: { r: -.7 }, foreL: { r: .8 }, ...spear(7, 8.6, 3, -1.56), cut: 2 },
        { root: { x: 3, y: -1.7 }, feet: { R: [-3.4, 0, -.7], L: [6.4, 0, 0] }, chest: { r: -.2, t: .62 }, head: { t: -.43 }, armL: { r: -.6 }, foreL: { r: .8 }, ...spear(6.6, 8.5, 3, -1.56) },
        { root: { x: 1, y: -.8 }, ...soles(-2.4, 3), chest: { r: -.08, t: .1 }, armL: { r: .1 }, foreL: { r: .6 }, ...spear(2.4, 6.8, 5, -1.35) },
      ][f],
      hurt: flinch(rest, [{ held: { x: -1.8, r: .15 } }, { held: { x: -2, r: .08 } }, { held: { x: -.7 } }]),
      // The spear slips out of the hand and the body goes over backward. rest: how high the spear lies.
      fall: f => {
        const [x, r, head, legR, legL, armR, armL, sx, sr, high] = [[0, .12, .2, 0, .2, .6, .8, 2, -1.2, 4], [1, .5, .1, .3, .6, 1, 1.3, 3, -1.35, 2], [2.6, 1, -.1, .5, .8, 1.4, 1.8, 4, -1.5, 0], [4, 1.5, .15, .6, .8, 1.5, 1.9, 4, -1.56, 0], [4, 1.4, .2, .3, .5, 1.8, 2.2, 4, -1.52, .5], [4, 1.54, .05, .06, .18, 1.3, 1.7, 4, -1.56, 0]][f];
        return { root: { x, r }, head: { r: head }, legR: { r: legR }, legL: { r: legL }, shinL: { r: -.3 }, armR: { r: armR }, armL: { r: armL }, held: { loose: 1, x: sx, z: 4, r: sr, rest: high }, on: ['freeR'], ground: f === 4 ? 1 : 0,
          ...(f === 3 || f === 4 ? { dust: [{ j: 'chest', at: [-3, 9, 0], size: 3 + f - 3, age: f - 3 }] } : {}) };
      },
    };
  })(),
  parts: [
    // A head is typed facing the viewer; faced() then turns it on the neck.
    faced('head', B().ball(.5, 15.4, 0, 5, 4.2, 4.6, 's', { p: 2.5 }).ball(.5, 12.8, 1.8, 3.6, 1.8, 3, 's').limb([.5, 14.6, 4.4], [.5, 13.8, 6.6], 1.2, .8, 's')
      .limb([5, 15.6, -.6], [10.4, 17.6, -1.8], 1.7, .4, 's').limb([-4, 15.6, -.6], [-9.4, 17.6, -1.8], 1.7, .4, 's')
      .dab(-3, 15, 'kk...kk\nek...ke').dab(-1, 12, 'BkkkB').dab(-1, 19, 'S.S'), { name: 'head' }),
    part('chest', B().robe(6, 12.4, [2.8, 3.4], [2.6, 3.7], 'l', { cx: .5 }).dab(-2, 9, 'L..\n.L.\n..L'), { name: 'body' }),
    part('root', B().robe(3.8, 7, [3.6, 3.9], [2.9, 3.5], 'l', { cx: .5, keep: (x, y, z) => y > 5 || Math.floor(z + 20) % 3 }).robe(6, 7, [3.3, 3.9], [3.3, 3.9], 'w', { cx: .5 }).front(1, 6, 'gg'), { name: 'belt' }),
    ...both((s, z) => part('leg' + s, B().limb([.5, 5.6, 2.2 * z], [.5, 3, 2.2 * z], 1.5, 1.3, 's'), { name: 'leg' + s })),
    ...both((s, z) => part('shin' + s, B().limb([.5, 3, 2.2 * z], [.5, 1, 2.2 * z], 1.2, 1.1, 's').box(-1, 0, z > 0 ? 1 : -4, 4, 1, 3, 's'), { name: 'foot' + s })),
    ...arms({ up: 's', low: 's', wide: 4.4, arm: 11, elbow: 8.8, hand: 6.6, thick: [1.5, 1.4], palm: 1.4, holds: 'R', cuff: 'l' }),
    fist('R', 'held', [0, 6, 5], 's', 1.3),
    part('held', B().box(0, -3, 5, 1, 20, 1, 'w').typed(-1, 16, 5, 1, `
.M.
.M.
MMm
MMm
Mmm
.m.
lll`), { name: 'spear' }),
  ],
});

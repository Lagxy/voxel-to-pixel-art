// Dwarf: a red beard down to the belt and a war hammer. Swings it up from the ground with both hands.
const STOMP = { long: 11, high: 2.8, down: .42, toe: .3, kick: .5 };
cast('Dwarf', {
  does: 'swings the hammer up from the ground', pal: { h: 'hair3', c: 'moss', s: 'skin1' }, pace: pace(STOMP, 84),
  joints: { ...biped({ hip: 6, knee: 3, neck: 12.8, arm: 11.6, elbow: 8.2, hand: 5, wide: 5.6, gap: 2.8 }), beard: ['head', [4, 13.6, 2]], held: ['chest', [0, 8, 0]] },
  // The hammer is built around the point between the hands, so it turns about its weight and not about its end.
  grip: { R: { on: 'held', at: [.5, 6.2, .5] }, L: { on: 'held', at: [.5, 10, .5] } }, elbow: { R: [-.5, -.8, .4], L: [-.2, -1, -.2] },
  edges: [{ j: 'held', from: [.5, 14, .5], to: [.5, 18, .5], thin: .2 }],
  ms: { idle: Array(6).fill(220), run: Array(8).fill(84), attack: [110, 140, 290, 55, 85, 60, 260, 160], hurt: [80, 120, 100], fall: [90, 110, 90, 80, 120, 420] },
  poses: (() => {
    // Where the middle of the shaft is and how it points: 3.85 head on the ground in front, 2.2 low behind, 4.7 level ahead, 5.9 up in front.
    const hammer = (x, y, z, r, o = {}) => ({ held: { loose: 1, x, y: y - 8, z, r, ...o } });
    const rest = { root: { y: -.3 }, ...soles(-2.2, 2.4), chest: { t: -.1 }, head: { t: .06 }, ...hammer(6.4, 8, .8, 3.85, { rest: 0 }) };
    return {
      idle: breath(rest, b => ({ beard: { r: .03 * b } })),
      run: strider(STOMP, { sink: .7, rise: .7, lean: -.14, twist: .1, more: (q, c, b) => ({ beard: { r: -.3 + .1 * b }, ...hammer(2.4, 10 + .5 * b, 4.6, 1.15 + .03 * c) }) }),
      attack: f => [
        { root: { x: -.6, y: -.7 }, ...soles(-2.8, 2.4), chest: { t: -.3 }, head: { t: .22 }, ...hammer(3, 8, 3, 3, { rest: 0 }) },
        { root: { x: -1.6, y: -1 }, ...soles(-3.6, 2.4), chest: { t: -.6, r: -.03 }, head: { t: .45 }, ...hammer(-1.4, 7.6, 5, 2.4, { rest: .6 }) },
        { root: { x: -2.2, y: -1.2 }, ...soles(-4, 2.4), chest: { t: -.72, r: -.04 }, head: { t: .52 }, ...hammer(-2.4, 7.8, 5.2, 2.2, { rest: 1.4 }) },
        { root: { x: 1, y: -1 }, feet: { R: [-4, 0, -.2], L: [5, 1, .1] }, chest: { t: -.1, r: -.08 }, ...hammer(2.6, 8.8, 5, 3.5, { rest: 0 }), cut: 1, dust: [{ j: 'air', at: [5, 0, 5], size: 5 }] },
        { root: { x: 2.6, y: -.8 }, feet: { R: [-4, 0, -.6], L: [6, 0, 0] }, chest: { t: .3, r: 0 }, head: { t: -.2 }, beard: { r: -.2 }, ...hammer(6, 10.6, 3, 4.9), cut: 2, dust: [{ j: 'air', at: [6, 0, 5], size: 6, age: 1 }] },
        { root: { x: 2.8, y: -.4 }, feet: { R: [-4, 0, -.6], L: [6, 0, 0] }, chest: { t: .3, r: .08 }, head: { t: -.2 }, beard: { r: -.1 }, ...hammer(7.8, 12.2, 2, 5.35), cut: 1 },
        { root: { x: 2.8, y: -.5 }, feet: { R: [-4, 0, -.5], L: [6, 0, 0] }, chest: { t: .28, r: .08 }, head: { t: -.2 }, ...hammer(7.6, 12.1, 2, 5.4) },
        { root: { x: 1, y: -.6 }, ...soles(-2.6, 3.4), chest: { t: .05 }, ...hammer(6.4, 10, 1, 4.5) },
      ][f],
      hurt: flinch(rest, [{ beard: { r: .3 } }, { beard: { r: -.1 } }]),
      // Over backward like a felled tree. The hammer stays where it was and tips.
      fall: f => {
        const [x, r, head, legR, legL, arm, sr, high] = [[-.4, .16, .16, 0, .2, .6, 3.3, 0], [.8, .5, .1, .3, .6, 1, 3.8, 0], [2.4, 1, -.1, .5, .8, 1.4, 4.4, 0], [3.8, 1.5, .15, .6, .8, 1.6, 4.71, 0], [3.8, 1.42, .2, .3, .5, 1.9, 4.66, .6], [3.8, 1.55, .05, .06, .18, 1.5, 4.71, 0]][f];
        return { root: { x, r }, head: { r: head }, beard: { r: [.2, .1, -.1, -.3, .1, -.2][f] }, legR: { r: legR }, legL: { r: legL }, armR: { r: arm }, armL: { r: arm + .3 }, held: { loose: 1, x: 6, z: 3, r: sr, rest: high }, on: ['freeR', 'freeL'], ground: f === 4 ? 1 : 0,
          ...(f === 3 || f === 4 ? { dust: [{ j: 'chest', at: [-3, 8, 0], size: 5 + f - 3, age: f - 3 }] } : {}) };
      },
    };
  })(),
  parts: [
    faced('head', B().ball(.5, 16.8, 0, 5, 4.2, 4.8, 's', { p: 2.8 }).ball(.5, 19, -.4, 5.4, 3.8, 5, 'm', { p: 2.3, from: 19 }).robe(19, 20, [5.8, 5.6], [5.8, 5.6], 'g', { cx: .5 }).path([[.5, 22, 2], [.5, 23.4, -.4], [.5, 21.6, -4]], .9, .7, 'g')
      .dab(-4, 16, '..kk.kk..\n..kk.kk..').dab(-4, 18, '.hhh.hhh.').limb([.5, 15.4, 4.4], [.5, 14.8, 5.4], 1.1, .9, 's').ball(.5, 15.4, -3, 5.2, 3.4, 2.6, 'h'), { name: 'head' }),
    faced('beard', B().ball(.5, 12.8, 3, 4.6, 2, 2.6, 'h', { p: 2.4 }).limb([-1.4, 11.6, 4], [-.6, 7.4, 4.4], 1.7, .9, 'h').limb([2.4, 11.6, 4], [1.6, 7.4, 4.4], 1.7, .9, 'h').dab(-2, 13, 'hkkkh').dab(-3, 11, 'H..H..H').dab(-1, 9, 'H.H').dab(-1, 7, 'ggg'), { name: 'beard' }),
    part('chest', B().robe(5.6, 13, [4, 4.7], [3.8, 4.9], 'a', { cx: .5 }).dab(-3, 8, 'k.k.k.k\n.k.k.k.\nk.k.k.k'), { name: 'mail' }),
    part('root', B().robe(3.6, 7, [4.3, 4.8], [4, 4.7], 'c', { cx: .5 }).robe(6, 7, [4.5, 5.1], [4.5, 5.1], 'l', { cx: .5 }).front(1, 6, 'gg'), { name: 'belt' }),
    ...both((s, z) => part('leg' + s, B().limb([.5, 5.6, 2.8 * z], [.5, 2.8, 2.8 * z], 2, 1.9, 'c'), { name: 'leg' + s })),
    ...both((s, z) => part('shin' + s, B().limb([.5, 3.2, 2.8 * z], [.5, 1.2, 2.8 * z], 1.9, 1.8, 'l').box(-1, 0, z > 0 ? 1 : -5, 5, 2, 4, 'l').box(3, 0, z > 0 ? 1 : -5, 1, 2, 4, 'm'), { name: 'boot' + s })),
    ...arms({ up: 'a', low: 's', cuff: 'l', wide: 5.6, arm: 11.6, elbow: 8.2, hand: 5, thick: [1.9, 1.7], holds: 'RL', pad: (b, z) => b.ball(.5, 11.8, z, 2.6, 2.1, 2.3, 'm') }),
    fist('R', 'held', [.5, 6.2, .5], 's', 1.5), fist('L', 'held', [.5, 10, .5], 's', 1.5),
    part('held', B().limb([.5, 4, .5], [.5, 14, .5], .8, .8, 'w').box(0, 3, 0, 1, 1, 1, 'g').box(-3, 13, -2, 7, 5, 5, 'm').box(-1, 13, -2, 1, 5, 5, 'g').box(1, 13, -2, 1, 5, 5, 'g').dab(-3, 13, 'M.\nM.\nM.\nMM\nMM'), { name: 'war hammer' }),
  ],
});

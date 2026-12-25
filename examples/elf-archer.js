// Elf Archer: long ears, a silver ponytail. Turns side on, draws, shoots.
const BOUND = { long: 13, high: 3, down: .38, toe: .35, kick: .75 };
cast('Elf Archer', {
  does: 'draws the bow and shoots', pal: { c: 'violet', h: 'hair4', p: 'leather', v: 'fur', s: 'skin3' }, pace: pace(BOUND, 58),
  // LONG are the arms an archer needs, DRAW puts the near hand on the string, bowLines stretches string and arrow, SHOT holds the seven drawings.
  joints: { ...biped(LONG), off: ['foreL', [1, 5.8, -4.5]], tail: ['head', [-3.6, 21, -1.6]] }, free: ['off'], lines: bowLines(), grip: DRAW,
  ms: { idle: Array(6).fill(200), run: Array(8).fill(58), attack: [90, 100, 200, 45, 90, 130, 110], hurt: [70, 110, 100], fall: [80, 90, 80, 80, 100, 420] },
  poses: (() => {
    const rest = { root: { y: -.3 }, ...soles(-1.6, 2.2), armL: { r: 1.2 }, foreL: { r: .15 }, off: { r: -.1 }, armR: { r: .15 }, foreR: { r: .7 } };
    return {
      idle: breath(rest),
      run: strider(BOUND, { sink: .8, rise: .8, lean: -.17, twist: .16, more: (q, c, b) => ({ tail: { r: -.7 + .2 * b }, armL: { r: 1.1 - .1 * q }, foreL: { r: .2 }, off: { r: -.35 + .05 * b }, armR: { r: .1 + .6 * q }, foreR: { r: .9 } }) }),
      attack: f => ({ ...SHOT[f], legR: {}, legL: {}, root: { x: [0, -.4, -.8, -.8, -1, -.6, 0][f], y: -.6 }, ...soles(-3, 2.8), tail: { r: [0, .1, .1, -.3, -.1, 0, 0][f] } }),
      hurt: flinch(rest),
      fall: f => { const drop = (x, y, r, h) => ({ off: { loose: 1, x, y, z: 9, r, rest: h }, on: ['freeL'] }); return [
        { root: { x: -1, y: -1.6 }, ...soles(-3.4, 2.4), chest: { r: .12 }, head: { r: .2 }, armL: { r: .8 }, foreL: { r: .3 }, off: { r: -.5 }, armR: { r: .8 }, foreR: { r: .7 } },
        { root: { y: -3.5 }, ...knees(0), chest: { r: -.1 }, armL: { r: .7 }, foreL: { r: .2 }, ...drop(7, -2, -1.1), armR: { r: .6 }, foreR: { r: .5 } },
        prone(.95, { root: { x: -2.4, r: -.95 }, chest: { r: -.1 }, head: { r: -.1 }, tail: { r: .4 }, ...drop(7, 0, -1.4, .6) }),
        prone(1.32, { tail: { r: 1 }, ...drop(7, 0, -1.52, 0), dust: [{ j: 'chest', at: [4, 11, 0], size: 5 }] }),
        prone(1.36, { tail: { r: 1.2 }, ...drop(7, 0, -1.48, .6), ground: 1, dust: [{ j: 'chest', at: [4, 11, 0], size: 6, age: 1 }] }),
        prone(1.46, { tail: { r: 1.3 }, ...drop(7, 0, -1.52, 0) }),
      ][f]; },
    };
  })(),
  parts: [
    faced('head', B().ball(.5, 18, 0, 4.6, 4.6, 4.4, 's', { p: 2.7 }).ball(.5, 19.8, -1, 5.2, 3.8, 4.8, 'h', { p: 2.4 }).limb([-3.6, 20.4, 3], [-4.2, 16.4, 2.6], 1.3, .9, 'h').robe(20, 21, [5.4, 5], [5.4, 5], 'g', { cx: .5 })
      .limb([-4, 18, -.4], [-9.4, 20.4, -1.8], 1.4, .4, 's').limb([5, 18, -.4], [10.4, 20.4, -1.8], 1.4, .4, 's').dab(-4, 16, '..kk.kk..\n..kk.kk..').dab(-3, 18, 'hh...hh').dab(-1, 22, 'H..H'), { name: 'head' }),
    part('tail', B().ball(-4, 21, -1.4, 1.8, 1.8, 1.8, 'g').path([[-4.4, 21, -1.4], [-7, 18.4, -1.4], [-7.4, 12, -1.4]], 2.1, .8, 'h').dab(-8, 14, 'H.\n.H\nH.'), { name: 'ponytail' }),
    part('chest', B().robe(7, 14.6, [3.2, 3.8], [3.5, 4.4], 'c', { cx: .5 }).dab(-2, 8, 'l....\n.l...\n..l..\n...l.\n....l').robe(7, 8, [3.7, 4.3], [3.7, 4.3], 'l', { cx: .5 }).front(1, 7, 'gg'), { name: 'tunic' }),
    part('chest', B().limb([-4.4, 8, 1.6], [-4.4, 14.6, -.6], 1.7, 1.7, 'l').limb([-4.4, 14.6, -.6], [-4.4, 17, -1.4], 1.3, 1.3, 'v').dab(-5, 15, 'xXx'), { name: 'quiver' }),
    part('skirt', B().robe(4.6, 8, [4, 4.4], [3.5, 4.1], 'c', { cx: .5, keep: (x, y, z) => y > 6 || Math.abs(z) > 1 }), { name: 'tunic hem' }),
    ...both((s, z) => part('leg' + s, B().limb([.5, 6.4, 2.5 * z], [.5, 3, 2.5 * z], 1.7, 1.5, 'v'), { name: 'leg' + s })),
    ...both((s, z) => part('shin' + s, B().limb([.5, 4.4, 2.5 * z], [.5, 1.2, 2.5 * z], 1.6, 1.4, 'p').box(-1, 0, z > 0 ? 1 : -4, 4, 2, 3, 'p').robe(4, 5, [1.9, 1.9], [2, 2], 'c', { cx: .5, cz: 2.5 * z }), { name: 'boot' + s })),
    ...arms({ up: 'c', low: 's', cuff: 'l', thick: [1.8, 1.4], holds: 'L', ...LONG }), fist('L', 'off', [1, 5.8, -4.5], 's', 1.4),
    part('off', B().typed(-3, -1, -5, 1, BOW), { name: 'bow' }),
  ],
});

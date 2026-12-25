// Watchman: a tall shield and a torch. Two things that behave differently: the shield looks ahead whatever the arm does, the torch leads its hand.
const ROUNDS = { long: 12.5, high: 2.7, down: .42, toe: .35, kick: .6 };
cast('Watchman', {
  does: 'drives the shield forward', pal: { t: 'teal', c: 'navy', s: 'skin3', h: 'hair1' }, pace: pace(ROUNDS, 70),
  joints: { ...biped(), held: ['chest', [.5, 8, 6.5]], off: ['foreL', [.5, 8, -5]], fire: ['held', [.5, 14, 6.5]] }, grip: { R: { on: 'held', at: [.5, 8, 6.5] } },
  lamps: [{ j: 'fire', at: [.5, 17, 6.5], r: 8 }],
  ms: { idle: Array(6).fill(190), run: Array(8).fill(70), attack: [90, 100, 170, 50, 90, 140, 110], hurt: [70, 110, 100], fall: [80, 90, 80, 80, 100, 420] },
  poses: (() => {
    const flame = f => ({ fire: { r: .12 * Math.sin(f * 2.2), k: .14 * Math.sin(f * 2.9) } });
    // Where the near hand is; the torch leans a little ahead.
    const torch = (x, y, z, r = -.2) => ({ held: { loose: 1, x: x - .5, y: y - 8, z: z - 6.5, r } });
    const guard = { armL: { r: .8 }, foreL: { r: .7 } }, rest = { root: { y: -.4 }, ...soles(-1.8, 2.2), chest: { t: -.1 }, head: { t: .06 }, ...guard, ...torch(-2.2, 8.8, 7.4, .2) };
    return {
      idle: f => plus(breath(rest)(f), flame(f)),
      run: f => plus(strider(ROUNDS, { sink: .8, rise: .7, lean: -.14, twist: .1, more: (q, c, b) => ({ ...guard, armL: { r: .8 - .1 * q }, ...torch(-2 - .4 * q, 9.2 + .5 * b, 7.4, .25) }) })(f), flame(f), { fire: { r: .4 } }),
      attack: f => plus([
        { root: { x: -.6, y: -.7 }, ...soles(-2.6, 2.4), chest: { t: .1 }, head: { t: -.04 }, armL: { r: .5 }, foreL: { r: 1.1 }, ...torch(-2.8, 8.4, 7.4, .3) },
        { root: { x: -1.4, y: -1.1 }, ...soles(-3.4, 2.4), chest: { t: .3, r: -.03 }, head: { t: -.16 }, armL: { r: .1 }, foreL: { r: 1.5 }, ...torch(-3.4, 8, 7.4, .35) },
        { root: { x: -1.8, y: -1.4 }, ...soles(-3.8, 2.4), chest: { t: .36, r: -.05 }, head: { t: -.2 }, armL: { r: -.1 }, foreL: { r: 1.65 }, ...torch(-3.8, 7.8, 7.4, .4) },
        { root: { x: 2, y: -1.1 }, feet: { R: [-3.8, 0, -.4], L: [5.6, 1.2, .1] }, chest: { t: -.1, r: -.1 }, armL: { r: 1 }, foreL: { r: .5 }, ...torch(-3, 8, 7.4, .4) },
        { root: { x: 3.6, y: -1.7 }, feet: { R: [-3.8, 0, -.8], L: [7.4, 0, 0] }, chest: { t: -.45, r: -.18 }, head: { t: .3, r: .06 }, armL: { r: 1.45 }, foreL: { r: .1 }, ...torch(-2.6, 8.4, 7.4, .5), burst: [{ j: 'air', at: [13, 9, -3], ch: 'x', size: 4 }] },
        { root: { x: 3.6, y: -1.7 }, feet: { R: [-3.8, 0, -.7], L: [7.4, 0, 0] }, chest: { t: -.42, r: -.17 }, head: { t: .28, r: .06 }, armL: { r: 1.38 }, foreL: { r: .14 }, ...torch(-2.5, 8.4, 7.4, .45), burst: [{ j: 'air', at: [13, 9, -3], ch: 'x', size: 6, hollow: true }] },
        { root: { x: 1.2, y: -.8 }, ...soles(-2.4, 3.4), chest: { t: -.15, r: -.05 }, head: { t: .1 }, ...guard, ...torch(-2, 8.8, 7.4, .25) },
      ][f], flame(f)),
      hurt: flinch(rest, [{ held: { x: -1.8 } }, { held: { x: -2 } }, { held: { x: -.7 } }]),
      // Down on the back; shield and torch slip out of the hands.
      fall: f => {
        const [x, r, head, legR, legL, arm] = [[-.4, .16, .18, 0, .2, .6], [.8, .5, .1, .3, .6, 1], [2.4, 1, -.1, .5, .8, 1.5], [3.8, 1.5, .15, .6, .8, 1.7], [3.8, 1.42, .2, .3, .5, 2], [3.8, 1.55, .05, .06, .18, 1.6]][f], lying = Math.min(1, f / 3);
        return { root: { x, r }, head: { r: head }, legR: { r: legR }, legL: { r: legL }, armR: { r: arm }, armL: { r: arm + .3 }, held: { loose: 1, x: 7 * lying, z: 2, r: .2 - 1.77 * lying, rest: f < 3 ? 4 - f : 0 }, off: { loose: 1, x: 9 * lying, z: -1, r: -1.45 * lying, rest: f === 4 ? .5 : 0 }, fire: { k: [0, -.1, -.3, -.5, -.6, -.7][f] }, on: ['freeR'], ground: f === 4 ? 1 : 0,
          ...(f === 3 || f === 4 ? { dust: [{ j: 'chest', at: [-3, 10, 0], size: 4 + f - 3, age: f - 3 }] } : {}) };
      },
    };
  })(),
  parts: [
    faced('head', B().ball(.5, 18, 0, 4.6, 4.6, 4.4, 's', { p: 2.7 }).ball(.5, 16.4, -2.4, 4.8, 3.2, 2.6, 'h').dab(-4, 16, '..k...k..\n..k...k..').dab(-3, 18, 'hh...hh').dab(-1, 14, 'hhh').ball(.5, 20.4, -.6, 4.8, 3, 4.4, 'm', { p: 2.3, from: 20 }).robe(20, 21, [5.6, 5.2], [5.6, 5.2], 'a', { cx: .5, cz: -.5 }).dab(-2, 21, 'M..M').limb([.5, 22.6, -.6], [.5, 24, -.6], .9, .6, 'g'), { name: 'kettle hat' }),
    part('chest', B().robe(7, 14.6, [3.4, 4], [3.6, 4.6], 't', { cx: .5 }).ball(.5, 14, 0, 4.2, 1.4, 5.2, 'a').front(2, 9, '.ggg.\ng...g\ng.g.g\ng...g\n.ggg.'), { name: 'tabard' }),
    part('skirt', B().robe(4, 8, [4.6, 4.8], [3.7, 4.3], 't', { cx: .5, keep: (x, y, z) => y > 6 || Math.abs(z) > .8 }).robe(4, 5, [4.7, 4.9], [4.6, 4.8], 'g', { cx: .5, thick: 1.2, keep: (x, y, z) => Math.abs(z) > .8 }).robe(7, 8, [4.1, 4.7], [4.1, 4.7], 'l', { cx: .5 }), { name: 'skirt of the tabard' }),
    ...both((s, z) => part('leg' + s, B().limb([.5, 6.4, 2.5 * z], [.5, 3, 2.5 * z], 1.9, 1.7, 'c'), { name: 'leg' + s })),
    ...both((s, z) => part('shin' + s, B().limb([.5, 4, 2.5 * z], [.5, 1.2, 2.5 * z], 1.7, 1.5, 'l').box(-1, 0, z > 0 ? 1 : -4, 4, 2, 3, 'l'), { name: 'boot' + s })),
    ...arms({ up: 'a', low: 'a', cuff: 'l', hand: 8, thick: [1.8, 1.6], holds: 'R' }), fist('R', 'held', [.5, 8, 6.5], 's', 1.4),
    part('held', B().box(0, 4, 6, 1, 9, 1, 'w').box(-1, 12, 5, 3, 2, 3, 'm'), { name: 'torch' }),
    part('fire', B().ball(.5, 15.4, 6.5, 2.2, 2, 2.2, '1').limb([.5, 15, 6.5], [.9, 19.6, 6.5], 1.9, .4, '1').ball(.5, 15.2, 7.6, 1.4, 1.6, 1.4, 'f').limb([.5, 15, 7.6], [.7, 17.8, 7.6], 1.2, .4, 'f').box(0, 14, 9, 1, 2, 1, 'F'), { name: 'flame' }),
    // The shield is built like a picture, front to the viewer, around the hand that holds it. facing() turns it. The raised middle keeps it readable from the side.
    facing('off', 'ahead', B().typed(-4, 2, -4, 2, `
.mmmmmmm.
mtttttttm
mtttttttm
mttgggttm
mtgtttgtm
mtgtgtgtm
mtgtttgtm
mttgggttm
mtttttttm
mtttttttm
.mtttttm.
..mmmmm..`, { back: 'w' }).typed(-2, 5, -2, 1, `
.ggg.
gtttg
gtGtg
gtttg
.ggg.`), { name: 'shield' }),
  ],
});

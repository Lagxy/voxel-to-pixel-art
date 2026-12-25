// Stone golem, a giant: boulder shoulders, a cold light in the chest. Drives its fist straight ahead.
const TRUDGE = { long: 19, high: 5, down: .56, toe: .2, kick: .25 };
cast('Stone Golem', {
  does: 'drives a fist straight ahead', cell: 96, flip: true, dx: 3, pal: { z: 'stone', a: 'iron', j: 'moss' }, pace: pace(TRUDGE, 125),
  joints: { ...biped({ hip: 18, knee: 9.5, neck: 38, arm: 35, elbow: 26, hand: 16, wide: 14, gap: 6 }) }, lamps: [{ j: 'chest', at: [13, 28, 0], r: 11 }],
  ms: { idle: Array(6).fill(240), run: Array(8).fill(125), attack: [120, 150, 310, 55, 100, 280, 160], hurt: [80, 130, 110], fall: [110, 130, 110, 80, 130, 420] },
  poses: (() => {
    const rest = { root: { y: -1 }, ...soles(-4, 4.6), chest: { t: -.16, r: -.02 }, head: { t: .12 }, armR: { r: .06 }, foreR: { r: .35 }, armL: { r: .1 }, foreL: { r: .45 }, flare: .1 };
    const step = (R, L) => ({ feet: { R, L } });
    return {
      idle: f => { const b = .5 - .5 * Math.cos(f * Math.PI / 3); return plus(rest, { chest: { y: -1.4 * b }, head: { y: .3 * b }, armR: { r: .02 * b }, armL: { r: .02 * b } }, { flare: .1 + .4 * b }); },
      run: strider(TRUDGE, { sink: 1.6, rise: 1.4, lean: -.1, twist: .14, wide: .6, more: (q, c, b) => ({ armR: { r: .34 * q }, foreR: { r: .4 }, armL: { r: -.34 * q }, foreL: { r: .4 }, flare: .3 }) }),
      attack: f => [
        { root: { x: -1.4, y: -1.6 }, ...step([-5.4, 0, 0], [4.6, 0, 0]), chest: { t: -.4 }, head: { t: .3 }, armR: { r: -.4 }, foreR: { r: 1.1 }, armL: { r: .4 }, foreL: { r: .7 }, flare: .3 },
        { root: { x: -3, y: -2.4 }, ...step([-8, 0, 0], [4.6, 0, 0]), chest: { t: -.7, r: .02 }, head: { t: .55 }, armR: { r: -.9 }, foreR: { r: 1.7 }, armL: { r: .7 }, foreL: { r: .7 }, flare: .6 },
        { root: { x: -4, y: -2.8 }, ...step([-9, 0, 0], [4.6, 0, 0]), chest: { t: -.85, r: .03 }, head: { t: .65 }, armR: { r: -1.05 }, foreR: { r: 1.95 }, armL: { r: .8 }, foreL: { r: .7 }, flare: 1.1 },
        { root: { x: 3, y: -2 }, ...step([-9, 0, -.4], [11, 2, .2]), chest: { t: .1, r: -.08 }, head: { t: -.05 }, armR: { r: .5 }, foreR: { r: 1.1 }, armL: { r: .1 }, foreL: { r: .8 }, flare: 1 },
        { root: { x: 6.4, y: -3.4 }, ...step([-9, 0, -.7], [14, 0, 0]), chest: { t: .75, r: -.12 }, head: { t: -.55 }, armR: { r: 1.6, w: -.25 }, foreR: { r: .06 }, armL: { r: -.6 }, foreL: { r: .9 }, flare: .8, burst: [{ j: 'handR', at: [.5, 9, 14.6], ch: 'i', size: 7 }] },
        { root: { x: 6.4, y: -3.5 }, ...step([-9, 0, -.6], [14, 0, 0]), chest: { t: .72, r: -.12 }, head: { t: -.52 }, armR: { r: 1.55, w: -.25 }, foreR: { r: .08 }, armL: { r: -.55 }, foreL: { r: .9 }, flare: .3, burst: [{ j: 'handR', at: [.5, 9, 14.6], ch: 'i', size: 10, hollow: true }] },
        { root: { x: 2.4, y: -1.8 }, ...step([-5, 0, 0], [7, 0, 0]), chest: { t: .15, r: -.05 }, head: { t: -.1 }, armR: { r: .5 }, foreR: { r: .6 }, armL: { r: -.1 }, foreL: { r: .6 }, flare: .2 },
      ][f],
      hurt: f => plus(rest, [{ root: { x: -3, y: -1 }, chest: { r: .14 }, head: { r: .12 }, armR: { r: .2 }, armL: { r: .2 } }, { root: { x: -3.4, y: -1.4 }, chest: { r: .07 }, armR: { r: .1 }, armL: { r: .1 } }, { root: { x: -1.2, y: -.4 }, chest: { r: .02 } }][f]),
      // The light goes out, the knees give way, and it comes down on its face.
      fall: f => [
        { root: { x: -2, y: -2 }, ...soles(-6, 4), chest: { r: .1 }, head: { r: .14 }, armR: { r: .3 }, foreR: { r: .4 }, armL: { r: .3 }, foreL: { r: .4 }, flare: .6 },
        { root: { x: -1, y: -7 }, feet: { R: [-12, 6, -1.3], L: [-11, 6, -1.3] }, chest: { r: -.12 }, head: { r: 0 }, armR: { r: .3 }, foreR: { r: .3 }, armL: { r: .3 }, foreL: { r: .3 }, ground: 0, flare: .2 },
        { root: { x: -6, r: -.8 }, chest: { r: -.1 }, head: { r: -.1 }, legR: { r: -.3 }, legL: { r: .1 }, shinR: { r: -.5 }, shinL: { r: -.6 }, armR: { r: 1.4 }, foreR: { r: .3 }, armL: { r: 1.5 }, foreL: { r: .3 }, ground: 0, flare: 0 },
        { root: { x: -14, r: -1.46 }, head: { r: .1 }, legR: { r: -.1 }, legL: { r: .16 }, armR: { r: 2.1 }, foreR: { r: .3 }, armL: { r: 2.3 }, foreL: { r: .3 }, ground: 0, dust: [{ j: 'chest', at: [10, 30, 0], size: 17 }] },
        { root: { x: -14, r: -1.4 }, head: { r: .16 }, legR: { r: -.06 }, legL: { r: .12 }, armR: { r: 2.1 }, foreR: { r: .4 }, armL: { r: 2.3 }, foreL: { r: .4 }, ground: 1.4, dust: [{ j: 'chest', at: [10, 30, 0], size: 20, age: 1 }] },
        { root: { x: -14, r: -1.5 }, head: { r: .06 }, legR: { r: -.04 }, legL: { r: .1 }, armR: { r: 2.1 }, foreR: { r: .3 }, armL: { r: 2.3 }, foreL: { r: .3 }, ground: 0 },
      ][f],
    };
  })(),
  parts: [
    // The skull is dark iron so that it stands out from the shoulders; eyes three blocks wide, or they are lost at this size.
    faced('head', B().ball(.5, 43, 0, 6.8, 6.4, 6.4, 'a', { p: 3 }).box(-6, 46, 3, 13, 3, 5, 'z').ball(.5, 50, 0, 6, 2, 5.4, 'j', { p: 3 }).dab(-5, 42, 'kkkkk.kkkkk\nkiIik.kiIik\nkkkkk.kkkkk').dab(-3, 38, 'kkkkkkk\nk.k.k.k'), { name: 'head' }),
    part('chest', B().ball(0, 29, 0, 11, 10.6, 12.4, 'z', { p: 3 }).ball(-1, 35, 0, 9.6, 5.6, 14, 'z', { p: 3 }).front(5, 22, '...kkkkk...\n..kkiiikk..\n.kkiIIIikk.\n.kiIIIIIik.\n.kiIIIIIik.\n.kkiIIIikk.\n..kkiiikk..\n...kkkkk...').dab(-8, 24, 'k......\n.k.....\n.kk....\n...k...\n...kk..').dab(-9, 38, 'jjjjjj.jjj\n.jj..jj.jj'), { name: 'body' }),
    part('root', B().ball(0, 18, 0, 8.6, 5, 9.6, 'a', { p: 3 }), { name: 'hips' }),
    ...both((s, z) => part('leg' + s, B().ball(.5, 13.6, 6 * z, 4.8, 5.4, 4.6, 'a', { p: 3 }), { name: 'thigh' + s })),
    ...both((s, z) => part('shin' + s, B().ball(.5, 6, 6 * z, 5.2, 6, 5, 'z', { p: 3.4, from: 0 }).box(-4, 0, z > 0 ? 2 : -10, 11, 3, 9, 'z').dab(-3, 7, 'Z.Z'), { name: 'foot' + s })),
    ...both((s, z) => part('arm' + s, B().limb([.5, 33, 14.6 * z], [.5, 26, 14.6 * z], 3.6, 3.4, 'a').ball(.5, 36.6, 15 * z, 7, 6, 6, 'z', { p: 3 }).dab(-4, 40, 'jjjj.jj\n.jj.jj.'), { name: 'arm' + s })),
    ...both((s, z) => part('fore' + s, B().ball(.5, 21, 14.6 * z, 5, 6.4, 5, 'z', { p: 3 }).dab(-1, 22, 'k..\n.k.\n.kk'), { name: 'fore' + s })),
    ...both((s, z) => part('hand' + s, B().ball(.5, 12.6, 14.6 * z, 5.8, 4.8, 5.6, 'z', { p: 3.4 }).robe(16, 18, [4.4, 4.4], [4.4, 4.4], 'a', { cx: .5, cz: 14.6 * z }).dab(-4, 13, 'Z.ZZ.ZZ').dab(-4, 10, '.k.kk.k\n.k.kk.k'), { name: 'fist' + s })),
  ],
});

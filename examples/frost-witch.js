// Frost Witch: a crown of ice, long white hair. Knocks the staff on the ground and ice shoots up in front of it.
RAMPS.frost = '1a2440 34507c 5a86b4 9cc4e0 e8f8ff';
const RUSTLE = { long: 12, high: 1.8, down: .34, toe: .25, kick: .35 };
cast('Frost Witch', {
  does: 'knocks the staff on the ground, ice shoots up in front', pal: { c: 'frost', s: 'skin4', h: 'hair4', a: 'iron' }, pace: pace(RUSTLE, 78), dx: -3,
  // The staff is in the far hand, so it never crosses the face. ice has no parent: it stands in the world.
  joints: { ...biped({ hand: 7 }), off: ['chest', [0, 8, 0]], ice: [null, [15, 0, 0]] }, grip: { L: { on: 'off', at: [.5, 11, .5] } },
  lamps: [{ j: 'off', at: [.5, 21, .5], r: 8 }],
  ms: { idle: Array(6).fill(210), run: Array(8).fill(78), attack: [100, 110, 190, 50, 90, 160, 110], hurt: [70, 110, 100], fall: [90, 100, 110, 90, 110, 420] },
  poses: (() => {
    // Where the staff stands and how high its foot is above the ground.
    const staff = (x, up = 0, r = 0, z = -4) => ({ off: { loose: 1, x, y: up, z, r } });
    const rest = { root: { y: -.3 }, ...soles(-1.2, 1.8), chest: { t: -.08 }, head: { t: .06 }, ...staff(7.6), armR: { r: .12 }, foreR: { r: .5 } };
    const spikes = (k, dust) => ({ ice: { k }, on: ['ice'], dust: [{ j: 'air', at: [15, 0, 3], ch: 'x', ...dust }] });
    return {
      idle: breath(rest, b => ({ flare: .4 * b })),
      run: strider(RUSTLE, { sink: .5, rise: .4, lean: -.13, twist: .08, more: (q, c, b) => ({ cape: { r: -.4 + .06 * c }, skirt: { r: -.2 + .04 * c }, ...staff(7.8, 1.6 + .4 * b, -.12), armR: { r: .1 + .45 * q }, foreR: { r: .6 } }) }),
      attack: f => [
        { root: { x: -.4, y: -.4 }, ...soles(-1.8, 2), chest: { r: .02, t: -.12 }, ...staff(7.2, 1.4, .04), armR: { r: .5 }, foreR: { r: .8 }, flare: .3 },
        { root: { x: -.8, y: -.3 }, ...soles(-2.2, 2), chest: { r: .04, t: -.16 }, ...staff(7, 3.4, .06), armR: { r: .8 }, foreR: { r: .8 }, flare: .7 },
        { root: { x: -1, y: -.2 }, ...soles(-2.4, 2), chest: { r: .05, t: -.18 }, ...staff(7, 4.4, .08), armR: { r: .95 }, foreR: { r: .8 }, flare: 1.1 },
        { root: { x: .2, y: -.7 }, ...soles(-2.4, 2.6), chest: { r: -.05 }, ...staff(7.6, 1.6, 0), armR: { r: .5 }, foreR: { r: .7 }, flare: 1.1 },
        { root: { x: .8, y: -1.2 }, ...soles(-2.4, 3.2), chest: { r: -.1 }, cape: { r: .1 }, ...staff(7.2), armR: { r: -.1 }, foreR: { r: .5 }, flare: 1.2, ...spikes(-.4, { size: 6 }) },
        { root: { x: .8, y: -1.1 }, ...soles(-2.4, 3.2), chest: { r: -.09 }, ...staff(7.2), armR: { r: -.1 }, foreR: { r: .5 }, flare: .8, ...spikes(0, { size: 8, age: 1 }) },
        { root: { x: .3, y: -.6 }, ...soles(-1.8, 2.4), chest: { r: -.03 }, ...staff(7.6), armR: { r: .05 }, foreR: { r: .5 }, flare: .2, ice: { k: -.7 }, on: ['ice'] },
      ][f],
      hurt: flinch(rest),
      fall: f => { const drop = (r, h) => ({ off: { loose: 1, x: 7, z: 5, r, rest: h }, on: ['freeL'] }); return [
        { root: { x: -.8, y: -1.6 }, ...soles(-2.4, 1.8), chest: { r: .08 }, head: { r: .16 }, skirt: { k: -.12 }, ...staff(6.4), armR: { r: .4 }, foreR: { r: .5 } },
        { root: { y: -3.4 }, ...knees(0), chest: { r: -.12 }, head: { r: -.05 }, skirt: { k: -.44 }, ...drop(-.3, 0), armR: { r: .5 }, foreR: { r: .4 }, armL: { r: .8 }, foreL: { r: .4 } },
        { root: { y: -3.6 }, ...knees(0), chest: { r: -.45 }, head: { r: -.2 }, skirt: { k: -.48 }, ...drop(-.9, 0), armR: { r: .9 }, foreR: { r: .3 }, armL: { r: 1 }, foreL: { r: .3 } },
        prone(1.2, { head: { r: .1 }, cape: { r: .2 }, ...drop(-1.4, 0), dust: [{ j: 'chest', at: [4, 11, 0], size: 5 }] }),
        prone(1.36, { head: { r: .14 }, cape: { r: .1 }, ...drop(-1.52, .5), ground: .8, dust: [{ j: 'chest', at: [4, 11, 0], size: 6, age: 1 }] }),
        prone(1.46, { head: { r: .06 }, cape: { r: .1 }, ...drop(-1.57, 0) }),
      ][f]; },
    };
  })(),
  parts: [
    faced('head', B().ball(.5, 17.8, 0, 4.6, 4.6, 4.4, 's', { p: 2.7 }).ball(.5, 19, -1.4, 5.6, 4.4, 4.6, 'h', { p: 2.4 }).limb([-4, 19, 1.4], [-4.4, 12.6, 1.6], 1.5, 1.1, 'h').limb([5, 19, 1.4], [5.4, 12.6, 1.6], 1.5, 1.1, 'h')
      .dab(-4, 16, '..kk.kk..\n..kk.kk..').dab(-3, 18, 'hh...hh').dab(0, 14, 'dd'), { name: 'head' }),
    // The crown: five spikes of ice around the brow.
    faced('head', B().robe(21, 22, [5.4, 5], [5.4, 5], 'x', { cx: .5, thick: 1.4 }).box(0, 22, 4, 1, 4, 1, 'i').box(-3, 22, 3, 1, 2, 1, 'i').box(3, 22, 3, 1, 2, 1, 'i').box(-5, 22, 0, 1, 3, 1, 'i').box(5, 22, 0, 1, 3, 1, 'i').box(-3, 22, -4, 1, 2, 1, 'i').box(3, 22, -4, 1, 2, 1, 'i'), { name: 'crown' }),
    part('cape', B().robe(5, 17, [3, 4.6], [3, 4.4], 'h', { cx: -3.4, bow: .8 }).robe(4, 6, [2.4, 3.6], [2.8, 4.2], 'h', { cx: -3.6 }), { name: 'hair' }),
    part('chest', B().robe(7, 14.6, [3.4, 4], [3.6, 4.6], 'c', { cx: .5 }).robe(7, 8, [3.9, 4.5], [3.9, 4.5], 'a', { cx: .5 }).ball(.5, 14, 0, 4.8, 1.7, 5.8, 'x', { p: 2.4 }).front(1, 8, 'II\nII\nII\nII\nII'), { name: 'body' }),
    part('skirt', B().robe(1, 8, [5.8, 6], [3.5, 4.1], 'c', { cx: .5, bow: .7 }).robe(1, 2, [6.2, 6.4], [6.2, 6.4], 'x', { cx: .5 }).robe(1, 2, [5, 5.2], [5, 5.2], 'k', { cx: .5 }).dab(-2, 3, 'C...C\n.C.C.\n..C..'), { name: 'robe' }),
    ...both((s, z) => part('shin' + s, B().box(-1, 0, z > 0 ? 1 : -4, 4, 2, 3, 'a'), { name: 'shoe' + s })),
    ...arms({ up: 'c', cuff: 'x', hand: 7, thick: [1.8, 2.1], holds: 'L' }), fist('L', 'off', [.5, 11, .5], 's', 1.4),
    part('off', B().box(0, 0, 0, 1, 19, 1, 'w').typed(-2, 18, 0, 1, `
..I..
.Iii.
.Iii.
g.i.g
gg.gg
.ggg.`), { name: 'staff' }),
    part('ice', B().limb([15.5, 0, 0], [16, 12.6, 0], 2.2, .5, 'c').limb([12, 0, 2], [10.8, 7, 2.4], 1.7, .5, 'c').limb([19, 0, 2], [20.8, 8, 2.4], 1.7, .5, 'c').dab(15, 3, 'C\nC\nC\nC\nC\nC').dab(11, 2, 'C\nC\nC').dab(19, 2, 'C\nC\nC'), { name: 'ice', when: 'ice' }),
  ],
});

// Samurai: a gold crescent on the helmet, lacquered plates. Mostly typed: every block of rows below is a picture of the part.
const PATROL = { long: 13, high: 2.7, down: .4, toe: .35, kick: .6 };
cast('Samurai', {
  does: 'slashes from side to side', pal: { c: 'navy', r: 'crimson', a: 'iron' }, pace: pace(PATROL, 66),
  joints: { ...biped({ elbow: 9.8, hand: 6.6 }), held: ['chest', [0, 8, 6]] },
  grip: { R: { on: 'held', at: [.5, 8, 6.5] }, L: { on: 'held', at: [.5, 5, 6.5] } }, elbow: { L: [-.2, -1, -.2] },
  edges: [{ j: 'held', from: [.5, 12, 6.5], to: [.5, 22, 6.5], thin: .3 }],
  ms: { idle: Array(6).fill(200), run: Array(8).fill(66), attack: [80, 90, 170, 45, 45, 60, 140, 100], hurt: [70, 110, 100], fall: [80, 90, 80, 80, 100, 420] },
  poses: (() => {
    // Where the near hand is and how the blade points. r 1.5 lies flat, t turns it from behind the body past the viewer to the front.
    const blade = (x, y, z, r, t = 0) => ({ held: { loose: 1, x, y: y - 8, z: z - 6, r, t } }), one = { on: ['freeL'], armL: { r: .2 }, foreL: { r: .9 } };
    const rest = { root: { y: -.4 }, ...soles(-2, 2.6), chest: { t: -.2 }, head: { t: .12 }, ...blade(5, 8.6, 1.6, -.72) };
    return {
      idle: breath(rest, b => ({ held: { y: -.4 * b } })),
      run: strider(PATROL, { sink: .8, rise: .7, lean: -.16, twist: .12, more: (q, c, b) => ({ armL: { r: -.6 * q }, foreL: { r: .8 }, on: ['freeL'], ...blade(-1.6 + .5 * q, 7.6 + .4 * b, 7.4, 1.78 + .04 * c) }) }),
      attack: f => [
        { root: { x: -.6, y: -.7 }, ...soles(-2.6, 2.6), chest: { t: -.35 }, head: { t: .25 }, ...one, ...blade(-2, 10, 8.4, 1, .2) },
        { root: { x: -1.4, y: -.9 }, ...soles(-3.4, 2.6), chest: { t: -.65, r: .03 }, head: { t: .45 }, ...one, ...blade(-3.4, 11, 8, 1.35, .4) },
        { root: { x: -1.8, y: -1.1 }, ...soles(-4, 2.6), chest: { t: -.8, r: .04 }, head: { t: .55 }, ...one, ...blade(-4, 11, 7, 1.4, .4) },
        { root: { x: 1.6, y: -1 }, feet: { R: [-4, 0, -.4], L: [6, 1.4, .2] }, chest: { t: 0, r: -.06 }, ...one, ...blade(2.5, 10.4, 10, 1.7, 1.6), cut: 1 },
        { root: { x: 3, y: -1.6 }, feet: { R: [-4, 0, -.8], L: [7.4, 0, 0] }, chest: { t: .6, r: -.1 }, head: { t: -.4 }, ...one, ...blade(7.6, 10.8, 4.8, 1.62, 3.1), cut: 2 },
        { root: { x: 3, y: -1.7 }, feet: { R: [-4, 0, -.8], L: [7.4, 0, 0] }, chest: { t: .85, r: -.1 }, head: { t: -.6 }, ...one, ...blade(6.4, 11.2, -4.2, 1.5, 4.3), cut: 2 },
        { root: { x: 3, y: -1.7 }, feet: { R: [-4, 0, -.8], L: [7.4, 0, 0] }, chest: { t: .85, r: -.08 }, head: { t: -.6 }, ...one, ...blade(6.2, 11.2, -4.6, 1.45, 4.5) },
        { root: { x: 1.2, y: -.8 }, ...soles(-2.6, 4), chest: { t: .1 }, head: { t: -.05 }, ...blade(5.6, 9.4, 1.4, -1.1) },
      ][f],
      hurt: flinch(rest, [{ held: { x: -1.8, r: .2 } }, { held: { x: -2, r: .1 } }, { held: { x: -.7 } }]),
      fall: f => { const drop = (x, r, h) => ({ held: { loose: 1, x, z: 2, r, rest: h }, on: ['freeR', 'freeL'] }); return [
        { root: { x: -1, y: -1.2 }, ...soles(-3, 2.2), chest: { r: .14 }, head: { r: .2 }, ...blade(3.6, 8, 2, -.5) },
        { root: { y: -3.4 }, ...knees(0), chest: { r: -.1 }, armR: { r: .6 }, foreR: { r: .4 }, armL: { r: .5 }, foreL: { r: .4 }, ...drop(7, -1.1, 3) },
        { root: { x: -1, y: -3.6 }, ...knees(-1), chest: { r: -.5 }, head: { r: -.2 }, armR: { r: 1 }, foreR: { r: .3 }, armL: { r: .9 }, foreL: { r: .3 }, ...drop(9, -1.5, 0) },
        { ...prone(1.4), head: { r: .1 }, ...drop(9, -1.57, 0), dust: [{ j: 'chest', at: [4, 11, 0], size: 5 }] },
        { ...prone(1.34), head: { r: .16 }, ground: 1, ...drop(9, -1.57, 0), dust: [{ j: 'chest', at: [4, 11, 0], size: 6, age: 1 }] },
        { ...prone(1.48), head: { r: .06 }, ...drop(9, -1.57, 0) },
      ][f]; },
    };
  })(),
  parts: [
    // Typed facing the viewer; back: the letter behind the front layer, so the skin does not run through to the nape.
    faced('head', B().typed(-5, 13, -5, 9, `
...aaaaa...
..aaAAaaa..
.aaAAaaaaa.
.aaaaaaaaa.
aaaaaaaaaaa
assssssssSa
asskkskkssa
asskkskkssa
.rrrrrrrrr.
..rxrxrxr..`, { round: .55, back: 'a' }).robe(13, 18, [6.8, 6.4], [5.8, 5.6], 'a', { cx: .5, thick: 1.6, keep: (x, y, z) => z < .5 }).robe(14, 15, [6.9, 6.5], [6.9, 6.5], 'r', { cx: .5, thick: 1.6, keep: (x, y, z) => z < .5 }).typed(-4, 19, 4, 1, `
G.......G
GG.....GG
gGG...GGg
.gGGGGGg.
...ggg...`), { name: 'helmet' }),
    part('chest', B().typed(-4, 7, -4, 8, `
.rrrrrrr.
rrRrRrRrr
aaaaaaaaa
rrRrRrRrr
aaaaaaaaa
rrrrrrrrr
ggggggggg
ccccccccc`, { round: .6 }), { name: 'plates' }),
    part('skirt', B().robe(4, 8, [5, 5.2], [3.9, 4.3], 'r', { cx: .5, keep: (x, y, z) => y > 6.4 || Math.floor((z + 30) / 1.3) % 3 }).robe(4, 5, [5.1, 5.3], [5, 5.2], 'a', { cx: .5, thick: 1.4, keep: (x, y, z) => Math.floor((z + 30) / 1.3) % 3 }), { name: 'skirt plates' }),
    ...both((s, z) => part('leg' + s, B().limb([.5, 6.6, 2.5 * z], [.5, 3.2, 2.5 * z], 2.1, 1.9, 'c'), { name: 'leg' + s })),
    ...both((s, z) => part('shin' + s, B().limb([.5, 3.8, 2.5 * z], [.5, 1.2, 2.5 * z], 1.6, 1.5, 'a').box(-1, 0, z > 0 ? 1 : -4, 4, 1, 3, 'l'), { name: 'foot' + s })),
    ...both((s, z) => part('arm' + s, B().typed(-2, 10, z > 0 ? 7 : -9, 2, `
rRRRr
aaaaa
rrrrr
aaaaa
rrrrr`), { name: 'shoulder plate' + s })),
    ...arms({ up: 'c', low: 'c', cuff: 'a', elbow: 9.8, hand: 6.6, thick: [1.7, 1.6], holds: 'RL' }),
    fist('R', 'held', [.5, 8, 6.5], 's', 1.4), fist('L', 'held', [.5, 5, 6.5], 's', 1.3),
    part('held', B().typed(-1, 3, 6, 1, `
..M
.MM
.Mm
.Mm
.Mm
.Mm
.Mm
.Mm
.Mm
.Mm
.mm
.mm
ggg
.kk
.xk
.kk
.xk
.kk
.xk
.kk`), { name: 'katana' }),
  ],
});

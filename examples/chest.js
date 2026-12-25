// The chest: rows of letters pulled out ten blocks deep. One joint moves, in a movement with a name of its own.
cast('Chest', {
  yaw: .4, ms: { idle: [1000], open: [90, 90, 60, 60, 90, 90, 700] }, joints: { root: [null, [0, 0, 0]], lid: ['root', [0, 8, -5]] }, lamps: [{ j: 'root', at: [0, 9, 1], r: 9, flash: true }],
  poses: { idle: () => ({}), open: f => ({ root: { k: [-.1, .08, .03, 0, 0, 0, 0][f] }, lid: { w: -[0, .3, 1, 1.75, 1.5, 1.62, 1.6][f] }, flare: [0, .3, .8, 1, 1, .9, .8][f], on: f > 1 ? ['full'] : [] }) },
  parts: [
    part('root', B().typed(-9, 0, -5, 10, `
mMmmmmmMMMmmmmmMm
mmwWwwwgkgwwwWwmm
mmwwwwwgkgwwwwwmm
mmwwWwwgggwwwwwmm
mmllllllllllllllm
mmwwwwWwwwwWwwwmm
mmwwwwwwwwwwwwwmm
mmmmmmmmmmmmmmmmm`, { back: 'w' }).box(-7, 5, -4, 13, 3, 8, '_'), { name: 'box' }),
    part('root', B().ball(-.5, 7, 0, 6.6, 3.6, 3.8, 'g', { from: 5 }).dab(-5, 8, '..G...G.G\nG...G.G..G'), { name: 'gold', when: 'full' }),
    part('lid', B().fill([-9, 8, -5], [7, 13, 4], (x, y, z) => (z / 5.2) ** 2 + ((y - 8) / 5) ** 2 <= 1 && ((z / 4) ** 2 + ((y - 8) / 3.8) ** 2 > 1 || Math.abs(x + .5) > 6.5) && (Math.abs(x + .5) > 6.5 || y < 9 ? 'm' : 'w')).box(-2, 7, 4, 3, 3, 2, 'g'), { name: 'lid' }),
  ],
});

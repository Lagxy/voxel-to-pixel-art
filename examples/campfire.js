// Campfire: stones, logs and three tongues of flame that lick one after the other.
cast('Campfire', {
  yaw: .45, ms: { idle: Array(6).fill(110) }, joints: { root: [null, [0, 0, 0]], a: ['root', [0, 4, 0]], b: ['root', [-4, 4, 1]], c: ['root', [4, 4, 1]] }, lamps: [{ j: 'root', at: [0, 6, 2], r: 8 }],
  poses: { idle: f => { const lick = (late, k) => { const a = Math.PI / 3 * (f - late); return { r: .1 * Math.sin(a), k: k * Math.cos(a) }; }; return { a: lick(0, .16), b: lick(2, .26), c: lick(4, .26), flare: .15 + .15 * Math.cos(Math.PI / 3 * f) }; } },
  parts: [
    part('root', B().limb([-8, 1.6, 2], [7, 4, -2], 1.7, 1.5, 'w').limb([8, 1.6, 2], [-7, 4, -2], 1.7, 1.5, 'w').limb([0, 1.4, 6], [0, 4.4, -3], 1.6, 1.4, 'w').dab(-1, 1, '1F').dab(-6, 1, '1'), { name: 'logs' }),
    part('root', [[-9, 3], [-5.6, 6.4], [0, 7.8], [5.6, 6.4], [9, 3], [9.4, -2], [-9.4, -2], [-6, -6], [0, -7.4], [6, -6]].reduce((b, [x, z], i) => b.ball(x, 1.2, z, 2.3, 1.9 + i % 2 * .5, 2, 'z'), B()), { name: 'stones' }),
    part('a', B().limb([0, 4, 0], [0, 9, 0], 3.6, 2.6, 'f').limb([0, 9, 0], [.6, 16, 0], 2.6, .5, 'f').limb([0, 4, 2.4], [0, 9, 2], 1.8, .7, 'F'), { name: 'flame' }),
    part('b', B().limb([-4, 4, 1], [-4.6, 7, 1], 2.2, 1.5, '1').limb([-4.6, 7, 1], [-5, 11, 1], 1.5, .5, '1'), { name: 'left flame' }),
    part('c', B().limb([4, 4, 1], [4.4, 7, 1], 2.2, 1.5, '1').limb([4.4, 7, 1], [5.4, 12, 1], 1.5, .5, '1'), { name: 'right flame' }),
  ],
});

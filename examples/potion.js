// Healing potion, an icon.
cast('Potion', {
  cell: 32, yaw: .35, foot: 27, ms: { idle: [1000] }, joints: { root: [null, [0, 0, 0]] }, poses: { idle: () => ({}) },
  parts: [part('root', B().ball(0, 7, 0, 7.4, 7, 6.6, 'a', { from: 0, p: 2.2 }).ball(0, 7, 0, 7.4, 7, 6.6, 'd', { from: 0, to: 10, p: 2.2 }).robe(12, 18, [2.8, 2.8], [2.6, 2.6], 'a').robe(17, 18, [3.4, 3.4], [3.4, 3.4], 'a').robe(18, 21, [2.2, 2.2], [2.4, 2.4], 'w').robe(13, 14, [3.4, 3.4], [3.4, 3.4], 'l').dab(-5, 5, 'DD\nDD\nD.').dab(-5, 10, '.A\nA.'), { name: 'flask' })],
});

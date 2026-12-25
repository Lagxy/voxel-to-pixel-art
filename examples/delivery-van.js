// Delivery van, built from the side. The wheels hang on the root and not on the body, so the body can bob while they stay on the road.
RAMPS.glass = '1a2c44 2c5070 5088a8 8cc0d4 d8f2f4';
const TYRE = 5.5, ROLL = 40;
cast('Delivery Van', {
  cell: 96, pal: { x: 'cream', d: 'brick', i: 'glass', o: 'honey' }, ms: { idle: [1000], drive: Array(8).fill(ROLL) },
  // An eighth of a turn for each drawing, so the ground passes by one turn of the wheel in eight drawings.
  pace: { drive: 2 * Math.PI * TYRE / (8 * ROLL / 1000) },
  joints: { root: [null, [0, 0, 0]], body: ['root', [0, 6, 0]], axleF: ['root', [15, TYRE, 0]], axleB: ['root', [-14, TYRE, 0]] },
  poses: { idle: () => ({}), drive: f => ({ body: { y: f % 4 < 2 ? 0 : 1 }, axleF: { r: -f * Math.PI / 4 }, axleB: { r: -f * Math.PI / 4 } }) },
  parts: [
    part('body', B().fill([-26, 4, -12], [25, 33, 11], (x, y, z) => {
      const side = Math.abs(z), roof = x > 19 ? 18 : x > 18 ? 24 : x > 17 ? 30 : 33.5;
      if (y > roof || side > 11 && (y > 32 || x > 24 || x < -25)) return false;
      if ([15, -14].some(w => Math.hypot(x - w, y - TYRE) < TYRE + 1.6) && y < 13) return side > 7 ? false : 'k';
      if (y < 7) return 'a';
      if (x < -25) return side < 1 || y < 9 ? 'a' : side > 9 && y > 11 && y < 17 ? 'D' : y > 20 && y < 28 && side < 8 ? 'i' : 'x'; // the doors at the back
      return y < 13 ? 'd' : 'x';
    }).dab(5, 19, `
iiiiiiiiii.
iiiIiiiiii.
iiIiiiiiii.
iIiiiiiiiii
iiiiiiiiiii
iiiiiiiiiii
iiiiiiiiiii
iiiiiiiiiii`).dab(3, 14, 'a\na\na\na\na\na\na\na\na\na\na\na\na\na\na').dab(5, 16, 'kk').dab(-20, 16, `
ooooloooo
oOooloooo
oOooloooo
ooooloooo
lllllllll
ooooloooo
ooooloooo
ooooloooo`).mirror().front(9, 19, `
iiiiiiiiiiiiiiiiiiii
iiiiiiiiiiiiiiiiiiii
iiiiIiiiiiiiiiiiiiii
iiiIiiiiiiiiiiiiiiii
iiIiiiiiiiiiiiiiiiii
iiiiiiiiiiiiiiiiiiii
iiiiiiiiiiiiiiiiiiii
iiiiiiiiiiiiiiiiiiii
iiiiiiiiiiiiiiiiiiii
iiiiiiiiiiiiiiiiiiii`).front(10, 9, `
.FF................FF.
.FF.kkkkkkkkkkkkkk.FF.
....kkkkkkkkkkkkkk....
......................
.......xxxxxxxx.......`), { name: 'body', away: [0, 8, 0] }),
    ...[['axleF', 15], ['axleB', -14]].map(([j, at]) => part(j, B().fill([at - 7, 0, -12], [at + 7, 12, 11], (x, y, z) => {
      const far = Math.hypot(x - at, y - TYRE), side = Math.abs(z);
      return far < TYRE && side > 8 && (far > 3.6 ? 'k' : side > 11 && Math.abs(y - TYRE) < 1 && x > at ? 'M' : 'a');
    }), { name: j === 'axleF' ? 'front wheels' : 'back wheels', away: [0, -5, 0] })),
  ],
});

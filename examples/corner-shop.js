// Corner shop, a building: built from the front, one drawing. The door is as high as a person with room above, and everything else is measured from the door.
RAMPS.pane = '1a2c44 2c5070 5088a8 8cc0d4 d8f2f4';
// A window: a frame, the glass, bars, and a sill that sticks out. It lies on the wall at z and looks at the viewer.
const sash = (b, x, y, w, h, z) => b.box(x - 1, y - 1, z, w + 2, h + 2, 1, 'x').box(x, y, z, w, h, 1, 'i').box(x + (w >> 1), y, z, 1, h, 1, 'x').box(x, y + (h >> 1), z, w, 1, 1, 'x').box(x - 2, y - 2, z, w + 4, 1, 2, 'z').dab(x + 1, y + h - 4, '..I\n.I.\nI..');
cast('Corner Shop', {
  cell: 96, yaw: .4, ms: { idle: [1000] }, pal: { d: 'brick', x: 'cream', i: 'pane', t: 'teal', z: 'stone', c: 'slate' }, joints: { root: [null, [0, 0, 0]] }, poses: { idle: () => ({}) },
  parts: [
    // Walls, a plinth, a parapet with a flat roof behind it, a chimney.
    part('root', B().box(-26, 0, -16, 52, 56, 32, 'd').box(-27, 0, -17, 54, 3, 34, 'z').box(-27, 55, -17, 54, 4, 34, 'x').box(-24, 57, -14, 48, 2, 28, '_').box(-24, 56, -14, 48, 1, 28, 'c').box(10, 57, -11, 7, 9, 6, 'd').box(9, 66, -12, 9, 2, 8, 'z'), { name: 'walls', away: [0, 0, -4] }),
    part('root', sash(sash(sash(B(), -19, 38, 9, 12, 16), -4, 38, 9, 12, 16), 11, 38, 9, 12, 16), { name: 'windows', away: [0, 0, 8] }),
    // The other sides are seen too. Each is built like the front and then turned to where it belongs.
    ...[[1, 26], [-1, 26]].map(([way, z]) => part('root', sash(sash(B(), -5, 38, 9, 12, z), -5, 12, 9, 12, z), { name: 'side windows', set: { t: way * Math.PI / 2 }, away: [0, 0, 8] })),
    part('root', sash(sash(B(), -16, 38, 9, 12, 16), 7, 38, 9, 12, 16).box(-6, 0, 16, 12, 24, 1, 'x').box(-5, 1, 16, 10, 22, 1, 't').dab(-4, 11, 'G'), { name: 'back', set: { t: Math.PI }, away: [0, 0, 8] }),
    // The shop window with bread in it, and the door.
    part('root', B().box(-22, 5, 16, 27, 20, 1, 't').box(-20, 7, 16, 23, 16, 1, 'i').box(-9, 7, 16, 1, 16, 1, 't').dab(-18, 7, '..oo....\n.oOoo...\nooooooo.').dab(-6, 7, '.oo..oo.\noOoooOoo').dab(-18, 17, '...I\n..I.\n.I..\nI...'), { name: 'shop window', away: [0, 0, 8] }),
    part('root', B().box(8, 0, 16, 14, 26, 1, 'x').box(9, 1, 16, 12, 24, 1, 't').box(11, 11, 16, 8, 12, 1, 'i').dab(11, 8, 'G').box(8, 0, 17, 14, 1, 3, 'z'), { name: 'door', away: [0, 0, 8] }),
    // The awning: stripes four blocks wide, sloping out over the pavement, with a hem.
    part('root', B().fill([-24, 26, 16], [24, 34, 24], (x, y, z) => { const top = 34 - (z - 16) * .7; return (y < top && y > top - 1.8 || z > 23.9 - 1 && y < top && y > top - 4) && (Math.floor((x + 24) / 4) % 2 ? 'x' : 'r'); }), { name: 'awning', away: [0, 2, 12] }),
  ],
});

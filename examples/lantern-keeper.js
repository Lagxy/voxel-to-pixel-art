// Lantern Keeper: the whole figure typed once, one letter a pixel, seen from the front. Then it is cut into parts, and each part becomes blocks.
// The four rows at the bottom are the blanket roll on the back.
const KEEPER = `
..........hhh.....
.wwww...hhhhhh....
.m..w..hhhhhhhh...
mmm.w.hhhhhhhhhh..
fff.w.hhgggggghh..
fff.w.hgssssssgh..
mmm.w.hgskssksgh..
....w.hgskssksgh..
....w.hhsssssshh..
....w..vvvvvvvv...
....wddddvvdddddd.
....wddddvddddddd.
....ooddddddddddd.
....w..lllggllloo.
....w..dddddddd...
....w.dddddddddd..
....w..lll..lll...
....w..lll..lll...
....w..lll..lll...
....w..lll..lll...
..................
.......xxlxxlxx...
.......xxlxxlxx...
........llggll....
........llllll....`;
const STROLL = { long: 8, high: 1.8, down: .48, toe: .3, kick: .4 };
cast('Lantern Keeper', {
  does: 'brings the lantern down in front', typed: KEEPER, pace: pace(STROLL, 100),
  pal: { h: 'mint', g: 'honey', s: 'peach', v: 'lilac', d: 'brick', l: 'cocoa', o: 'tan', w: 'oak', m: 'slate', f: 'lamplight', x: 'cream' },
  // The staff belongs to the arm. The lantern hangs from its hook: its place follows, its angle does not.
  joints: { ...biped({ hip: 4, knee: 2, neck: 10, arm: 9.5, elbow: 8.5, hand: 7.5, wide: 5, gap: 2.5, x: 0 }), held: ['armR', [.5, 7.5, 6.5]], lamp: ['held', [.5, 18, 9.5]] }, free: ['lamp'],
  lamps: [{ j: 'lamp', at: [.5, 15, 9.5], r: 9 }], edges: [{ j: 'held', from: [.5, 14, 9.5], to: [.5, 18, 9.5], ch: 'f', thin: .1 }],
  ms: { idle: Array(6).fill(170), run: Array(8).fill(100), attack: [90, 90, 180, 50, 90, 140, 110], hurt: [70, 110, 100], fall: [80, 100, 90, 80, 100, 420] },
  poses: (() => {
    const light = (size, hollow) => ({ burst: [{ j: 'lamp', at: [.5, 14.5, 9.5], ch: 'f', size, hollow }] }), step = (R, L) => ({ feet: { R, L } });
    const rest = soles(0, 0);
    return {
      idle: f => plus(breath(rest)(f), { lamp: { r: .22 * Math.sin(f * Math.PI / 3) } }),
      run: strider(STROLL, { sink: .3, rise: .4, lean: -.04, twist: .06, more: (q, c, b) => ({ armR: { r: .1 * q }, armL: { r: -.6 * q }, lamp: { r: .3 * c } }) }),
      attack: f => [
        { root: { x: -1, y: -.2 }, ...soles(-1.6, 1), chest: { r: .05, t: -.15 }, armR: { r: .3 }, armL: { r: -.3 }, lamp: { r: -.2 } },
        { root: { x: -1.8, y: -.5 }, ...soles(-2.4, 1), chest: { r: .12, t: -.3 }, armR: { r: .65, y: 1.6 }, armL: { r: -.8 }, lamp: { r: -.5 }, flare: .1 },
        { root: { x: -2, y: -.6 }, ...soles(-2.6, 1), chest: { r: .15, t: -.35 }, armR: { r: .8, y: 2 }, armL: { r: -1 }, lamp: { r: -.3 }, flare: .2 },
        { root: { x: 1.8, y: -.4 }, ...step([-2.6, 0, -.3], [3.4, 1, .1]), chest: { r: -.1, t: .05 }, armR: { r: -.7, y: 1.4 }, armL: { r: .3 }, lamp: { r: -1 }, flare: .3, cut: 1 },
        { root: { x: 3.4, y: -1 }, ...step([-2.6, 0, -.6], [5, 0, 0]), chest: { r: -.2, t: .25 }, armR: { r: -1.4 }, armL: { r: .9 }, lamp: { r: .5 }, flare: .7, cut: 1, ...light(4) },
        { root: { x: 3.4, y: -1 }, ...step([-2.6, 0, -.5], [5, 0, 0]), chest: { r: -.18, t: .22 }, armR: { r: -1.32 }, armL: { r: .8 }, lamp: { r: -.3 }, flare: .3, ...light(6, true) },
        { root: { x: 1.4, y: -.4 }, ...soles(-1, 2), chest: { r: -.05, t: .05 }, armR: { r: -.5 }, armL: { r: .2 }, lamp: { r: .3 } },
      ][f],
      hurt: flinch(rest, [{ lamp: { r: .6 } }, { lamp: { r: -.4 } }, { lamp: { r: .2 } }]),
      // Over backward. The staff tips to the side and the lantern rolls beside it.
      fall: f => {
        const [x, r, head, arm, sr, high] = [[-.4, .16, .14, .3, .1, 0], [.6, .5, .1, .8, -.3, 0], [1.8, 1, -.1, 1.3, -.9, 0], [2.8, 1.5, .12, 1.7, -1.5, 0], [2.8, 1.42, .16, 2, -1.45, .6], [2.8, 1.55, .04, 1.6, -1.55, 0]][f];
        return { root: { x, r }, head: { r: head }, armR: { r: arm }, armL: { r: arm + .3 }, legR: { r: [0, .3, .5, .5, .3, .06][f] }, legL: { r: [.2, .6, .8, .7, .4, .16][f] }, held: { loose: 1, x: [0, .6, 1.4, 2, 2, 2][f], z: 2, r: sr, rest: high }, lamp: { r: [0, .3, .2, -1.2, -1.4, -1.3][f] },
          ground: f === 4 ? .8 : 0, flare: [.2, .1, 0, -.2, -.3, -.3][f], ...(f === 3 || f === 4 ? { dust: [{ j: 'chest', at: [-3, 8, 0], size: 4 + f - 3, age: f - 3 }] } : {}) };
      },
    };
  })(),
  parts: text => {
    const cut = cutter(text, 11, 19), glove = cut([4, 12, 5, 12], -1, 3);
    return [
      turnedAhead('lamp', cut([0, 2, 2, 6], -1, 3), { name: 'lantern', away: [0, 3, 8] }),
      turnedAhead('held', cut([1, 0, 4, 19], 0, 1), { name: 'staff', away: [0, 0, 7] }),
      faced('head', cut([6, 0, 15, 8], -5, 10, { round: true, taper: true, inset: 'sk', behind: { s: 'h', k: 'h', g: 'h' } }), { name: 'hood', away: [0, 7, 0] }),
      faced('head', cut([7, 9, 14, 9], -5, 10, { round: true }), { name: 'scarf', away: [0, 4, 0] }),
      turnedAhead('armR', cut([5, 10, 6, 11], -1, 3), { name: 'sleeve', away: [0, 1, 4] }), turnedAhead('armR', glove, { name: 'glove', away: [0, 1, 4] }),
      turnedAhead('armL', cut([15, 10, 16, 13], -1, 3), { name: 'far arm', away: [0, 1, -5] }),
      turnedAhead('chest', cut([6, 10, 15, 15], -3, 6, { round: true, behind: { v: 'd', g: 'l' } }), { name: 'coat', away: [0, 0, 0] }),
      turnedAhead('legR', cut([6, 16, 10, 17], -2, 4), { name: 'leg', away: [0, -4, 2] }), turnedAhead('legL', cut([11, 16, 15, 17], -2, 4), { name: 'far leg', away: [0, -4, -2] }),
      turnedAhead('shinR', cut([6, 18, 10, 19], -2, 4), { name: 'boot', away: [0, -4, 2] }), turnedAhead('shinL', cut([11, 18, 15, 19], -2, 4), { name: 'far boot', away: [0, -4, -2] }),
      turnedAhead('chest', cut([6, 21, 15, 24], -6, 3, { up: 11 }), { name: 'blanket roll', away: [-6, 0, 0] }),
    ];
  },
});

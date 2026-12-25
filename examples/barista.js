// Barista: somebody of today, typed once like the lantern keeper. Short hair, a green apron, a paper cup that stays upright in the hand.
const BARISTA = `
.....hhhhhh.....
....hhhhhhhh....
...hhhhhhhhhh...
...hhhhhhhshh...
...hhsssssshh...
...ssskssksss...
...ssskssksss...
....ssssssss....
.....ssssss.....
....cccssccc....
..cccjccccjccc..
..cccjjjjjjccc..
..cccjjjjjjccc..
..ssjjjjjjjjss..
....jjjjjjjj....
....jjjjjjjj....
....wwwjjwww....
....www..www....
....www..www....
....xxx..xxx....`;
const AMBLE = { long: 8, high: 1.8, down: .52, toe: .3, kick: .4 };
cast('Barista', {
  typed: BARISTA, pace: { walk: pace(AMBLE, 100) }, pal: { h: 'hair1', s: 'peach', x: 'cream', j: 'moss', c: 'slate', w: 'tan', d: 'brick' },
  // The far hand holds the cup, so that it stands free beside the face. It is free: its place follows the arm, its angle does not.
  joints: { ...biped({ hip: 4, knee: 2, neck: 10, arm: 9.5, elbow: 8.5, hand: 6.5, wide: 5, gap: 2.5, x: 0 }), cup: ['armL', [0, 6.5, -5]] }, free: ['cup'],
  ms: { idle: Array(6).fill(200), walk: Array(8).fill(100), serve: [120, 130, 150, 600, 150] },
  poses: (() => {
    const rest = { ...soles(0, 0), armL: { r: 1.1 } };
    return {
      idle: breath(rest),
      walk: strider(AMBLE, { sink: .3, rise: .4, lean: -.03, twist: .05, more: q => ({ armL: { r: 1.1 }, armR: { r: .6 * q } }) }),
      // One job: the cup goes out to whoever ordered it, waits there, and comes back.
      serve: f => plus(rest, [{ root: { x: -.4 }, armL: { r: -.15 } }, { root: { x: .8 }, feet: { R: [0, 0, 0], L: [2, 0, 0] }, armL: { r: .3 } }, { root: { x: 1.6 }, chest: { r: -.08 }, feet: { R: [0, 0, 0], L: [3, 0, 0] }, armL: { r: .55 } }, { root: { x: 1.6 }, chest: { r: -.08 }, feet: { R: [0, 0, 0], L: [3, 0, 0] }, armL: { r: .5 } }, { root: { x: .6 }, feet: { R: [0, 0, 0], L: [1.5, 0, 0] }, armL: { r: .2 } }][f]),
    };
  })(),
  parts: text => {
    const cut = cutter(text, 8, 19);
    return [
      // Short hair: above the ears there is hair behind the face, below them there is skin all around.
      faced('head', cut([3, 0, 12, 4], -5, 10, { round: true, taper: true, inset: 's', behind: { s: 'h' } }), { name: 'hair', away: [0, 8, 0] }),
      faced('head', cut([3, 5, 12, 8], -5, 9, { round: true, taper: true, behind: { k: 's' } }), { name: 'face', away: [0, 5, 0] }),
      turnedAhead('armR', cut([2, 10, 3, 13], -1, 3), { name: 'arm', away: [0, 1, 5] }), turnedAhead('armL', cut([12, 10, 13, 13], -1, 3), { name: 'far arm', away: [0, 1, -5] }),
      turnedAhead('chest', cut([4, 9, 11, 15], -3, 6, { round: true, behind: { j: 'c' } }), { name: 'shirt and apron', away: [0, 0, 0] }),
      part('chest', B().box(-4, 6, -4, 1, 1, 8, 'j').box(-5, 4, -1, 1, 3, 2, 'j'), { name: 'apron strings', away: [-5, 0, 0] }),
      turnedAhead('legR', cut([4, 16, 7, 17], -2, 4), { name: 'leg', away: [0, -4, 2] }), turnedAhead('legL', cut([8, 16, 11, 17], -2, 4), { name: 'far leg', away: [0, -4, -2] }),
      turnedAhead('shinR', cut([4, 18, 7, 19], -2, 4), { name: 'shoe', away: [0, -4, 2] }), turnedAhead('shinL', cut([8, 18, 11, 19], -2, 4), { name: 'far shoe', away: [0, -4, -2] }),
      part('cup', B().robe(5, 9, [1.5, 1.5], [2, 2], 'x', { cz: -5 }).robe(6, 8, [2, 2], [2, 2], 'd', { cz: -5 }).robe(9, 10, [2.3, 2.3], [2.3, 2.3], 'x', { cz: -5 }), { name: 'cup', away: [4, 2, -6] }),
    ];
  },
});

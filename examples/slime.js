// Slime: a drop of jelly with a face. Squashes, leaps and lands on its target. Typed from the front, so forward is z.
RAMPS.jelly = '0c2c3e 17566a 2a8c94 5cc4b0 d4fff0';
cast('Slime', {
  does: 'squashes, leaps and lands on its target', flip: true, yaw: .6, hops: true, pace: 17, pal: { q: 'jelly' }, joints: { root: [null, [0, 0, 0]] },
  ms: { idle: Array(6).fill(190), run: [80, 60, 80, 90, 60, 70, 80, 90], attack: [80, 90, 190, 50, 80, 130, 100], hurt: [70, 110, 100], fall: [80, 90, 80, 90, 110, 420] },
  poses: (() => {
    const jelly = (y, k, z = 0, w = 0, o = {}) => ({ root: { y, k, z, w }, on: ['calm'], ground: w && !y ? 0 : undefined, ...o });
    return {
      idle: f => jelly(0, [0, -.04, -.08, -.08, -.05, -.01][f]),
      run: f => jelly([0, 1.4, 4, 4.6, 3, 0, 0, 0][f], [-.22, .16, .12, .02, .08, -.32, -.22, -.1][f], [-2, -3.2, -1, 1.4, 3.4, 4.2, 2.6, .4][f], [0, .12, .06, -.04, -.1, 0, 0, 0][f]),
      attack: f => [
        jelly(0, -.12, -1), jelly(0, -.26, -2), jelly(0, -.38, -3), jelly(7, .3, 4, .2), jelly(0, -.24, 11, 0, { on: ['bite'], dust: [{ j: 'air', at: [0, 0, 11], size: 6 }] }), jelly(0, -.12, 10, 0, { on: ['bite'], dust: [{ j: 'air', at: [0, 0, 11], size: 7, age: 1 }] }), jelly(1, .08, 4, -.1),
      ][f],
      hurt: f => [jelly(0, -.2, -2, -.22, { on: ['ouch'] }), jelly(0, .1, -2.4, -.1, { on: ['ouch'] }), jelly(0, -.05, -1)][f],
      // Loses its shape and runs out into a puddle.
      fall: f => jelly(0, [-.1, -.3, -.5, -.68, -.76, -.8][f], [-1, -1, -.6, 0, 0, 0][f], 0, { on: f < 3 ? ['ouch'] : ['gone'] }),
    };
  })(),
  parts: (() => {
    const body = () => B().ball(0, 0, 0, 9.4, 10, 8.4, 'q', { from: 0, p: 2.4 }).ball(0, 8, 0, 5, 5, 4.8, 'q').dab(-6, 8, '.QQ\nQQ.\nQ..');
    return [
      part('root', body().dab(-5, 5, 'kk....kk\nkk....kk').dab(-2, 3, 'kkkk'), { name: 'jelly', when: 'calm' }),
    ].concat(part('root', body().dab(-5, 5, 'kk....kk\nkk....kk').dab(-3, 2, '.kkkk.\nkkkkkk\n.kkkk.'), { name: 'mouth open', when: 'bite' }), part('root', body().dab(-5, 5, 'k......k\n.kk..kk.').dab(-2, 3, 'kkk'), { name: 'eyes shut', when: 'ouch' }), part('root', body(), { name: 'puddle', when: 'gone' }));
  })(),
});

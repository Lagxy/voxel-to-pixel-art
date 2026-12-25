# Reference

Everything the engine understands. Contents: [Space and letters](#space-and-letters), [Blocks](#blocks), [A figure typed once](#a-figure-typed-once), [A thing](#a-thing), [A pose](#a-pose), [Helpers](#helpers). `check` reports names it does not know.

## Space and letters

x is **forward**, y is **up**, z is **toward the viewer**. The soles stand on y = 0. Forward and sideways reach from -64 to 63, height from 0 to 127. Angles are in radians: 1.57 is a quarter turn.

A letter is a material. Its capital is the same material, lit.

| | | | | | |
|---|---|---|---|---|---|
| `k` near black | `m` steel | `a` chain | `g` gold | `l` leather | `w` wood |
| `b` bone | `x` ivory cloth | `z` stone | `c` navy | `d`, `r` crimson | `v` violet |
| `t` teal | `p` dark fur | `o` bear fur | `q` ghoul skin | `u` demon red | `y` bat purple |
| `j` thorn green | `s` skin | `h` hair | `f` fire, `1` deep fire | `i` ice blue | `n` life green |

`f`, `i`, `n` and `e` (yellow eye) glow: they ignore light and shadow, so large areas of them look flat. `_` deletes blocks.

`pal: { s: 'moss' }` gives a letter another ramp for this thing. Ramps: ink steel chain gold leather wood bone navy rust moss violet ivory crimson teal fur ghoul demon bat thorn bear stone wolf abyss iron fire arcane life eye hell skin0 to skin4 hair0 to hair4, and the lantern keeper's clear ones: mint honey peach lilac brick cocoa tan oak slate cream lamplight (this one glows on the letter `f`). For a colour of your own write five tones from dark to light at the top of your file, the dark ones cooler, the light ones warmer: `RAMPS.jelly = '0c2c3e 17566a 2a8c94 5cc4b0 d4fff0';`, then `pal: { q: 'jelly' }`.

## Blocks

`B()` starts an empty set. Every call returns the set, so calls chain, and later ones overwrite earlier ones. Build each part where it sits when the thing stands still. An odd width is centred on a half: a ball at x .5.

| Call | Builds |
|---|---|
| `.box(x, y, z, w, h, d, ch)` | a box from its low corner |
| `.ball(cx, cy, cz, rx, ry, rz, ch, { p, from, to })` | a ball. `p` 2.5 to 3 is boxier. `from`, `to` cut it off below and above |
| `.limb([x, y, z], [x, y, z], r0, r1, ch)` | a round rod between two points, from one radius to the other |
| `.path([[x, y, z], ...], r0, r1, ch)` | several rods in a row: tails, horns, branches |
| `.robe(y0, y1, [rx, rz], [rx, rz], ch, { cx, cz, lean, bow, thick, keep })` | ellipses from bottom to top: trunks, robes, cones, barrels. `thick` makes it hollow, `lean` moves the top forward, `keep(x, y, z)` leaves out what returns false |
| `.typed(x, y, z, depth, rows, { round, back, paint })` | rows of letters, the first on top, `.` empty. Lowest row at `y`, `depth` blocks thick from layer `z` toward the viewer. `round` .3 to .75 thins it toward the edges. `back` is the letter behind the front layer, `paint: { g: 'c' }` the same for single letters |
| `.dab(x, y, rows, layers)` | paints letters on the blocks nearest to the viewer, before the part is turned. Changes blocks, adds none |
| `.front(z, y, rows, layers)` | the same on the forward side. Columns run from `z` away from the viewer |
| `.fill([lo], [hi], (x, y, z) => letter or false)` | whatever a formula can say |
| `.move(dx, dy, dz)` | moves the whole set |
| `.mirror()` | throws the far half away and puts a mirror of the near half there. Eyes, straps and spots on both sides, for things typed from the side |

## A figure typed once

`cutter(text, mid, top)` takes a whole figure typed as a picture from the front, one letter a pixel, `.` for empty. `mid` is the column of its middle, `top` the height of the first row. It returns `cut([x0, y0, x1, y1], z, depth, options)`, which cuts out columns x0 to x1 and rows y0 to y1 and makes them `depth` blocks deep, from the back layer `z` toward the viewer. A letter goes to the first cut that covers it, so cut small things (lantern, staff, arms) before big ones (head, body).

| Option | Meaning |
|---|---|
| `round: true` | one block thinner at the left and right edge |
| `taper: true` | narrow rows are less deep: domes, hoods, hats |
| `inset: 'sk'` | these letters lie one block deeper, like a face in a hood |
| `behind: { s: 'h' }` | what lies behind a letter, so that skin does not run through to the back of the head |
| `up: 11` | lifts the cut. For things of the back that are typed below the figure |

Give the thing `typed: TEXT` and make `parts` a function of the letters, `parts: text => { const cut = cutter(text, 11, 19); return [ ... ]; }`. Then the page shows the letters, and people can type over them.

Set the cuts on their joints with `turnedAhead(joint, cut(...))`, heads with `faced(joint, cut(...))`. After that forward is x, as for everything typed from the side, and what was typed at column c lies at z = -(c - mid): the left of the picture is the near side, R.

## A thing

`cast('Name', { ... })` registers it.

| Field | Meaning |
|---|---|
| `cell` | size, 48 unless you say so. 96 for giants, 24 or 32 for icons. The picture is a third larger, because an arm or a tool can point anywhere: 48 gives 64, 96 gives 128, 24 gives 32. In the side view it is exactly this size |
| `yaw` | below 0 (-.5): **built from the side**, forward is x. Above 0 (.4 to .75): **built from the front**, forward is z: objects, faces on legs, flyers with spread wings. The size of the number only counts in the side view, where it turns the thing a little toward the viewer |
| `flip: true` | looks left. Never mirror a finished picture instead, the light would change sides |
| `dx`, `foot` | side view only: moves everything to the right, to make room for a long reach; the row the soles stand on (43 of 48, 88 of 96) |
| `typed` | the letters of a figure typed once, see above |
| `rim: false` | no cream line around this one |
| `joints` | `{ name: [parent, [x, y, z]] }`, parents first. The point is where it turns. `null` as parent: it stands in the world, like ice that rises from the ground |
| `parts` | what hangs on the joints, see below |
| `poses`, `ms` | `poses.idle(f)` returns the pose of drawing f, `ms.idle` lists how long each one shows. As many times as drawings. Movements may have any name |
| `hit`, `does` | the drawing of the blow (4), and the attack in words, for the page |
| `pace` | how fast the ground passes, `pace(STEP, ms)` or a number, blocks a second. One number counts for `run`; `{ walk: pace(AMBLE, 100), drive: 108 }` names the movement. What has a pace goes round without end, and its feet are checked |
| `loops` | `['swim', 'spin']`: what else goes round without end, on the spot. `idle` and `run` always do. Everything else plays once |
| `grip` | `{ R: { on: 'held', at: [x, y, z] }, L: ... }` keeps hands on what they hold. `when: 'tag'` only while that tag is on |
| `free: ['held']` | its place follows the parent, its angle does not: for what hangs or stands upright. `level` does that for `r` alone |
| `edges` | `[{ j: 'held', from, to, ch, thin }]`, the line that leaves a smear. `thin` 0 to 1: how fast the tail narrows |
| `lamps` | `[{ j, at, r, flash }]` lights blocks within r. With `flash` only while the pose has `flare` |
| `lines` | `pose => [{ a: ['joint', point], b: ['joint', point], ch }]`: strings, ropes, chains |
| `looks` | `[{ s: 'skin1', h: 'hair2' }, ...]`, the same thing in other colours, one sheet each |
| `hops`, `floats` | `true` for bodies without steps, so the check does not look for feet |
| `elbow`, `knees`, `soles`, `hands` | which way elbows and knees give, where soles stand at rest, joints that walk besides the feet |

`part('joint', B()..., { name, when, set, pin, away })`. `when: 'tag'` shows it only while the pose has that tag, `'!tag'` only while it has not: open and closed mouths, something that has been thrown. `when` knows one tag: with three faces give each its own tag, the calm one too, and set one of them in every pose. `set` turns the blocks once about `pin` before the joint moves them. `away: [x, y, z]` is where the part goes when somebody pulls the blocks apart on the page; without it the part flies away from the middle.

## A pose

An object. Joints that are not named stay as built.

| Key | Meaning |
|---|---|
| `joint: { r }` | turn in the picture. Above 0, what stands up tips backward and what hangs down swings forward |
| `joint: { t }` | twist about the upright. Above 0 brings the near shoulder forward and shows the back, below 0 opens the chest to the viewer |
| `joint: { w }` | roll. Above 0 the top comes toward the viewer |
| `joint: { s }` | spin about its own shaft, to turn an axe blade |
| `joint: { x, y, z }`, `{ k }`, `{ g }` | shift, stretch upward, grow |
| `joint: { loose: 1 }` | placed in the world, not on its parent. For what leads the hand, or has been dropped |
| `joint: { loose: 1, rest: h }` | lies h above the ground, whatever its angle |
| `feet: { R, L }` | near and far foot `[forward, up, pitch, z]` from where it stands at rest. Pitch above 0 lifts the toes. Animals: `fr`, `fl`, `br`, `bl` |
| `palms: { R, L }` | puts bare hands on a point `[x, y, z]` |
| `slideR`, `slideL` | moves a hand along the shaft |
| `on: ['tag']` | tags for `when`. `freeR`, `freeL` open the hand and let go |
| `ground: h` | lifts or lowers the body until its lowest block is h above the ground. For lying bodies |
| `touch: [r1, r2]` | turns what is held between two angles until it meets the ground |
| `cut: 2`, `by: 'joint'` | smear from two drawings back, only from that joint. Needs `edges` |
| `burst: [{ j, at, ch, size, hollow, low }]` | sparks from a point. `hollow` leaves the tips only, for the drawing after. `low` runs along the ground. `j: 'air'` takes world coordinates |
| `dust: [{ j, at, size, age }]` | dust on the ground. `age: 0`, then 1 in the next drawing |
| `flare` | 0 to 1.2, brightness of the lamps |

## Helpers

| Call | Gives |
|---|---|
| `biped({ hip, knee, neck, arm, elbow, hand, gap, wide })` | joints for two legs: root chest head hat, legR shinR, armR foreR handR held, the same with L and `off` for the far hand, skirt cape tail. Near side is R |
| `arms({ up, low, skin, cuff, wide, arm, elbow, hand, thick, palm, holds })` | both arms as parts. `holds: 'R'`: that hand comes from `fist` |
| `fist('R', 'held', [x, y, z], 's', 1.4)` | a closed hand that belongs to the thing it holds, at the same point as its `grip` |
| `faced('head', B()..., o)` | a head built facing the viewer, then turned to look ahead. In the side view it stays a little toward the viewer, so that both eyes show |
| `turnedAhead('chest', B()..., o)` | any other part built facing the viewer, turned to look ahead |
| `facing('off', 'ahead', B()..., o)` | something with a front: shield, book, tray, sign. Built facing the viewer around the point of its joint, turned the way it is used, and kept that way whatever the arm does. Ways: `ahead`, `back` to whoever holds it, `reader` back and half up, `up`, `down`, `near` to the viewer, `far` away. `r`, `t`, `w` in a pose still turn it from there |
| `both((s, z) => part('leg' + s, ...))` | near (`'R'`, 1) and far (`'L'`, -1) |
| `soles(near, far)`, `knees(x)` | both feet flat at these places; both knees down, `knees(x, false)` only the near one |
| `breath(rest, more)` | idle: one breath around the stance `rest` |
| `strider(STEP, { sink, rise, lean, twist, more })` | run. `more: (q, c, b, u) => ({ ... })` adds to it: q swings with the near arm, c a quarter later, b bobs, u is the time from 0 to 1 |
| `pace(STEP, ms)` | the ground speed of that step |
| `flinch(rest, more)` | hurt, three drawings |
| `plus(a, b, ...)` | adds poses |
| `fourLegs(size)`, `all4(x)`, `lope({ s, step, ... })`, `gallop().fall` | animals: joints, stance, run, fall |
| `crumble(...)`, `prone(q)` | falling apart; lying face down |
| `BOW`, `LONG`, `DRAW`, `SHOT`, `bowLines()` | rows of a bow, arm heights, grip on the string, the seven drawings, string and arrow. See `examples/elf-archer.js` |

## A complete thing

A lantern: one part that stands, one that swings, one endless movement.

```js
cast('Lantern', {
  yaw: .4, ms: { idle: Array(8).fill(110) }, lamps: [{ j: 'lamp', at: [6, 11, 0], r: 7 }],
  joints: { root: [null, [0, 0, 0]], lamp: ['root', [6, 18, 0]] },
  poses: { idle: f => ({ lamp: { r: .12 * Math.sin(f * Math.PI / 4) }, flare: .1 * (f % 2) }) },
  parts: [
    part('root', B().box(-2, 0, -2, 4, 2, 4, 'z').limb([0, 1, 0], [0, 20, 0], 1.1, .9, 'w').limb([0, 19, 0], [7, 20, 0], .8, .7, 'w'), { name: 'post' }),
    part('lamp', B().box(6, 15, 0, 1, 4, 1, 'a').box(4, 8, -2, 5, 1, 5, 'm').box(4, 14, -2, 5, 1, 5, 'm').box(5, 9, -1, 3, 5, 3, 'f').dab(6, 10, 'F\nF\nF'), { name: 'lamp' }),
  ],
});
```

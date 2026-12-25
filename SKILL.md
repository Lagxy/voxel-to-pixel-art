---
name: voxel-to-pixel-art
description: Makes pixel art for games by typing or building things out of small blocks (voxels) in code and rendering them to pixels - heroes, monsters, bosses, animals, objects, icons. By default in a 3D look that can be turned to any side, with eight-direction sprite sheets; as a flat 2D side view when asked. With idle, run, attack, hurt and fall animations and a page to turn and play them. Everything shares one look, so a whole cast matches. Use this whenever the user wants pixel art, a sprite, a sprite sheet, a voxel, isometric, top-down or side-view character, an animated enemy, a run cycle or attack animation, game icons or props, or more art in the style of earlier pieces, and also when their sprites look stiff, weak, inconsistent or all attack the same way, even if they never mention voxels. Not for turning photos into pixels, 3D model files, vector art or whole background scenes.
compatibility: Needs Node.js 18 or newer (no packages) and a way to look at rendered PNG files.
---

# Voxel to pixel art

Build each thing out of small blocks in code. The engine in this folder looks at the blocks from any side and turns them into pixels: it does the light, the shading, the outline and the smears. That is why everything made with it matches, and why the engine is used as it is. Pixels drawn by hand, by an image generator or by a renderer of your own will not fit beside the rest.

The other half of the work is looking. Numbers that seem right often give a figure that bows, hides its face or slides over the ground, and only the rendered picture shows it. So render early, look at every drawing, and change what is wrong. If you cannot run Node or cannot see pictures, say so before you start.

`<skill>` below stands for the folder this file lies in.

| File | What it is | When |
|---|---|---|
| `assets/look.png` | the look and the quality to reach, in 3D | before you start |
| `assets/look-2d.png` | the same for the 2D side view | when they want 2D |
| `references/reference.md` | every block call, field, pose key and helper the engine knows | before you write your first thing |
| `examples/` | 14 finished things, one file each | read the one nearest to your thing, see "Where to start" |
| `scripts/kit.mjs` | the tool: pictures, checks, finished sheets | all the time |
| `scripts/engine.js` | blocks, bones, drawing, movement helpers | only when the reference leaves a question open |

## Set up

Make a work folder outside the game's own folder and keep code, drafts and previews there. A game project imports and ships whatever lies in it, so it gets the finished pictures only.

Stand in the work folder and call the tool by its path. It reads your things from the folder `things/` there, one file per thing:

```
node "<skill>/scripts/kit.mjs" zoom   a.png 10 Goblin idle:0 attack:4    single drawings, large
node "<skill>/scripts/kit.mjs" around a.png 4 Goblin idle:0 attack:4     each drawing from eight sides
node "<skill>/scripts/kit.mjs" sheet  a.png 4 Goblin --clips attack      every drawing, one movement in a row
node "<skill>/scripts/kit.mjs" board  a.png 3                            stance, wind-up, blow, after it, for everybody
node "<skill>/scripts/kit.mjs" check                                     cut-off edges, feet, loops, typing mistakes
node "<skill>/scripts/kit.mjs" bake   out                                finished sheets and a page to turn and play them
```

`--turn 90` picks the side to show: 0 looks at the viewer, 90 to the right, 180 away. `--from "<skill>/examples"` shows the examples instead of `things/`. All files of a folder share one scope, like scripts on a page, so give constants names of their own (`TROT`, `PROWL`), not `STEP` in every file.

## 3D or 2D

**3D is the standard.** The camera looks down from well above, and every thing can be turned to any side. `bake` draws eight sides.

**2D when they ask for it**: they say 2D, flat, side view, side-scroller or platformer, or the game they name shows its figures from the side. Put `--2d` behind every command, and read "The 2D side view" below. Everything else on this page counts for both.

A thing is built once and works in both views, so nobody has to decide for ever.

## The look

- One block becomes one pixel, and all things of a game share this scale. A giant is built bigger, never enlarged, or its pixels would be bigger than everybody else's.
- The top of a block is bright, its front plain, its right side dark. A dark line runs around the figure, and a cream rim around that line, so it stands out from any ground. `--no-rim` leaves the rim out.
- Small, sturdy figures with big heads. People are 20 to 31 blocks high, and the head takes more than a third of that, so the face can be read. They stand in a picture of 64. Bosses are 42 to 63 high in a picture of 128.
- Everything has one big feature you know it by: a lantern on a staff, antlers, a crescent on the helmet, a beard, long ears, a round lid.
- Three to five materials each, clear colours, calm areas, few highlights.

For another mood change the colours and the features. Outline, light and the five tones stay.

## Step by step

**1. Understand the order.** If there is a game, look at it first: whether it is seen from above or from the side, how big its pictures are, who faces which way, who fights whom, how long a blow takes. Fill every gap yourself with the values in this file and say which you took. Ask only when two answers would lead to different art and neither the order nor the game tells you.

**2. Make a list before you draw**, one line per thing. Then read the attacks from top to bottom: no two of the same kind. It is far cheaper to notice that here than after drawing.

| Thing | Known by | Materials | Stands and holds | Moves | Attack | Weight |
|---|---|---|---|---|---|---|
| Goblin | long ears | moss skin, leather, steel | feet wide, spear level in the near hand | quick short steps | thrusts with a lunge | light |
| Stone Golem | boulder shoulders, light in the chest | stone, iron, moss, ice light | square, fists hanging | trudges | drives a fist straight ahead | heavy |

Show the list and go on.

**3. Build the shape** with nothing but the stance (`ms: { idle: [1000] }`). Render it small and large, look, change, look again. Go on when:
- you know what it is at its real size, and would know it as a black shape
- the eyes can be seen and nothing crosses the face
- head, body, arms, legs and weapon can be told apart, because neighbours differ in material or tone
- the hands close around what they hold
- it looks healthy and stands the way its kind stands
- there is no hole at a joint and nothing thinner than a block
- it holds from all eight sides (`around`): the back is as finished as the front, and both eyes are there

**4. Make it move**, in this order: idle, run, attack, hurt, fall. After each one render the row. Look at every drawing as a picture of its own, then at the row as one movement. Many viewers shrink pictures wider than about 1500 pixels, so render few rows at a time and `zoom` into single drawings.

**5. Check.** `check` has to say "all fine". Then ask of every movement: Would a healthy body do that? Does it do one job and return to the stance? Can I tell in the hold (drawing 2) what is coming? Does the weapon stay in the hands? Is the face free? Look at the blow and the lying body with `around`, because a side you never looked at is where the faults are. With several things also render `board` and compare them side by side.

**6. Show it and wait.** `bake out` writes the sheets and `out/index.html`. On that page they can turn each thing, pull its blocks apart, retype its letters if it was typed, and see everything play side by side. Give it to the user with two or three sentences: what you made, what you are unsure of. Then stop. Art is a matter of taste, so nothing goes into the game before they say yes. When they name a fault, look for the same fault in everything else and fix it there too.

**7. Into the game**, after the yes. See the last section.

Make what was asked and nothing more. Extra movements, effects and variants are ideas to mention, not to build.

## Type a whole figure

The quickest way to a person, and the one with the most charm: type the figure once, as a picture from the front, one letter a pixel. Then cut that picture into parts, say how deep each part is, and it is a body you can turn and move. `examples/lantern-keeper.js` does it from start to end.

```js
const cut = cutter(text, 11, 19);                                   // column 11 is the middle, the first row is 19 blocks up
faced('head', cut([6, 0, 15, 8], -5, 10, { round: true, taper: true, inset: 'sk', behind: { s: 'h', k: 'h' } }))   // columns 6 to 15, rows 0 to 8, 10 deep
turnedAhead('chest', cut([6, 10, 15, 15], -3, 6, { round: true }))
```

- About 18 letters wide and 20 high. Two dark letters `k`, two rows high, make the eyes.
- Cut arms, legs, head and weapon apart, small things first: a letter goes to the first cut that covers it.
- Heads are as deep as they are wide, bodies six deep, limbs three or four, a staff one.
- `inset` sets the face one block into the hood, `behind` says what lies behind a letter, so that no skin shows at the back of the head.
- What only the back shows, like a bag or a quiver, is typed below the figure and moved up with `up`.

## Rules for shapes

1. **Proportions first, details last.** Block in head, body, legs and the one big feature. Look. Only then buttons and buckles.
2. **Type what is flat or patterned, model what is round.** Rows of letters (`typed`) suit helmets, shields, wings, box fronts and blades. `ball`, `limb` and `robe` suit flesh, cloth and trunks. Mix them freely.
3. **Overlap.** Every part reaches one or two blocks into its neighbour, or gaps open when the joint turns.
4. **Neighbours differ.** An arm in front of a chest of the same material disappears. Give it another material, a cuff or a step in tone. A body of one material needs a darker one between its pieces: the golem's boulders are stone, what joins them is iron.
5. **Faces are painted last**, with `dab`, facing the viewer; `faced` then turns the head on the neck. Eyes decide everything:
   - People: `kk` two wide and two high, one block between the eyes, brows in hair colour one row above. The skin must be clearly lighter than the eyes.
   - Creatures: a glowing block or pair (`e`, `f`) with a dark one (`k`) beside or below it.
   - Cell 96: a dark socket five wide and three high with a glow three wide inside. Smaller ones get lost.
6. **Highlights are rare.** Capital letters go on a ridge, a cutting edge, a cheekbone, a few coins.
7. **Weapons must be readable.** A blade is two or three blocks wide, a shaft one or two, a heavy weapon has a big head. In 2D the flat side faces the viewer. A dark shaft vanishes against a dark background, so give it a lighter wood.
8. **Every side counts.** In 3D people see the back, the far side and, when a body lies, the underside. Give the back something: hair, a belt, a bag. `.mirror()` copies the near half to the far one, eyes and straps included. The hollow under a robe is dark (`k`), not closed with cloth.
9. **Hanging things** (cape, plume, tail, beard) are parts on joints of their own, so they can trail behind. They hang down when the body lies, too.
10. **Glowing letters have no light and shadow.** They suit flames and eyes. Ice, crystal and water need a shaded ramp with a few highlights, or they turn into a flat blob.

Heights that work, in blocks above the ground, for bodies made of single parts:

| | hip | knee | neck | arm | elbow | hand | wide | gap | drawn height |
|---|---|---|---|---|---|---|---|---|---|
| small (goblin) | 6 | 3 | 12 | 11 | 8.8 | 6.6 | 4.4 | 2.2 | 22 |
| person | 7 | 3.5 | 14.5 | 13 | 10.5 | 8 | 5.5 | 2.5 | 26 to 30 |
| person who needs both hands on a weapon | 7 | 3.5 | 14.5 | 13 | 9.8 | 6.6 | 5.5 | 2.5 | 26 to 30 |
| broad (dwarf) | 6 | 3 | 12.8 | 11.6 | 8.2 | 5 | 5.6 | 2.8 | 27 |
| giant, cell 96 (golem) | 18 | 9.5 | 38 | 35 | 26 | 16 | 14 | 6 | 54 to 63 |

For a person: head about 10 wide, 9 high, 9 deep from y 14 up. Chest from y 7 to 14, radius 3.5 forward and 4 to 4.5 sideways. Arms radius 1.5 to 2. Feet 4 long, 3 wide.

## Rules for movement

1. **A healthy body first.** People stand upright: chest `r` between -.06 and .04, head straight, feet about 4 apart, hips .4 lower than stretched. A bent back reads as sick or old, not as sly or wild.
2. **Character is a small accent:** how wide the feet stand, how high the weapon is held, how fast it breathes. If you notice the accent before you notice the fighter, it is too much.
3. **No acting.** No laughing, roaring, trembling, tilting the head, showing off, no second act after the blow. A movement does its one job and returns to the stance. Idle is one breath with the eyes on the opponent: it plays right after every blow, so any antics in it look like mockery.
4. **The body decides how it fights.** An animal on four legs stays on four legs: it snaps, rams or swings a paw. Standing up to strike looks silly. Whoever holds a weapon uses that weapon.
5. **Every attack is a different kind.** Without care everything becomes a swing from top to bottom. Choose from: thrust with a lunge; slash from side to side; whirl once around; swing up from the ground; chop down from overhead (at most one in a set); shoot a bow; thrust the staff, with a burst at its tip; lift the staff, with a burst above; knock the staff on the ground, with something rising in front; throw or flick from the hip; push out with both hands; drive a fist straight ahead; spit or breathe; run in low and snap; ram with the head; swing a paw round from the side; grab with both hands and bite; dive from above; squash, leap and land on the target.
6. **The weapon leads, the arm follows.** For every drawing say where the weapon is and how it points. The engine puts the hands on the grip and bends the arms.
7. **Weight shows.** A heavy weapon needs both hands, rests on the ground or on the shoulder, and takes about twice as long to swing.
8. **Feet are placed, not swung.** A foot on the ground goes backward exactly as fast as the ground passes. `strider` and `pace` do that when both get the same step.
9. **Running:** chest `r` -.12 to -.2, arms against the legs, the weapon carried calmly, hanging things trailing behind.
10. **Hurt** is a push: back by two blocks, and into the stance again. **Fall** is one way down: the legs give way, the body lands (dust), one small bounce, and it lies still. The weapon slips out of the hand and lies on the ground.
11. **Effects and raised weapons** stay in front of the body and never cover a face.

An attack has seven drawings. Sweeps get more smears.

| Drawing | ms, normal | ms, heavy | What it shows | `root.x` |
|---|---|---|---|---|
| 0 start | 80 | 120 | the weight goes back | -.6 |
| 1 draw back | 90 | 140 | the weapon goes away from the target | -1.4 |
| 2 hold | 160 to 200 | 280 to 330 | the clearest pose of all | -1.8 |
| 3 smear | 45 | 55 | halfway, `cut: 1` | 1.8 |
| 4 blow | 80 to 90 | 80 to 100 | longest reach, `cut: 2`, spark or effect | 3 |
| 5 hold | 120 to 140 | 250 to 300 | nothing new, the weight is in front | 3 |
| 6 back | 100 | 160 | halfway to the stance | 1 |

At cell 96 all shifts are twice as big. Shooters and casters move less.

| Other times | ms per drawing |
|---|---|
| idle | 6 of 180 to 230. Flyers 8 of 85 |
| run | 8 of 58 (quick), 66 (normal), 84 (heavy), 125 (giant) |
| hurt | 70, 110, 100 |
| fall | 80, 90, 80, 80, 100, 420. Heavy 110, 130, 110, 80, 130, 420 |

| Steps that work | long | high | down | ms |
|---|---|---|---|---|
| goblin | 9 | 2.6 | .42 | 72 |
| person | 13 | 2.8 | .4 | 66 |
| dwarf with a heavy weapon | 11 | 2.8 | .42 | 84 |
| in a long robe | 12 | 1.8 | .34 | 78 |
| giant, walking | 19 | 5 | .56 | 125 |
| boar, wolf | 11 to 12 | 3 to 3.6 | .3 | 60 |
| bear, cell 96 | 25 | 6.5 | .42 | 105 |

## Where to start

| You make | Start from | Mind |
|---|---|---|
| a person, quickly | `examples/lantern-keeper.js`, typed once and cut | the staff belongs to the arm, the lantern hangs from it |
| a person with one weapon | `examples/goblin.js`, the shortest fighter made of single parts | weapon `loose`, near hand on `grip` |
| a sword, a blow from side to side | `examples/samurai.js`, mostly typed letters | with `r` about 1.5 the blade lies flat and `t` carries it around: .3 behind the body, 1.57 toward the viewer, 3.1 in front, 4.4 on the far side |
| something thrown | `examples/bandit.js` | the hand lets go (`freeR`), a tag hides the weapon |
| a heavy weapon, both hands | `examples/dwarf.js` | build it around the point between the hands; both arms must reach, so keep it near and turn the chest (`t`) |
| a caster with staff and robe | `examples/frost-witch.js` | the staff is in the far hand, so it does not cross the face; ice that appears by a tag |
| an archer | `examples/elf-archer.js` | `LONG`, `DRAW`, `SHOT` and `bowLines` do the hard part |
| an animal on four legs | `examples/boar.js` | `fourLegs`, `lope`, `gallop`. Bigger ones: `fourLegs(2.25)` at cell 96 |
| something with wings | `examples/raven.js` | typed from the front, wing tips a quarter behind, `floats: true` |
| something without legs | `examples/slime.js` | squash and stretch with `k`, `hops: true` |
| a boss | `examples/stone-golem.js` | cell 96, all shifts twice as big, longer hold |
| an object that does something | `examples/chest.js` | one joint for what moves, a movement with its own name |
| fire, water, light | `examples/campfire.js` | an endless idle: pieces that sway one after the other |
| an icon, a plant, a house | `examples/potion.js` | one drawing and a fitting `cell` |

## When something looks wrong

| You see | Do |
|---|---|
| Good from the front, bare from behind | give the back hair, a belt, a seam, a bag |
| The far side has no eye, no strap | `.mirror()` on that part |
| Lying down it shows a pale disc or a hole | make the underside dark, let parts overlap |
| A hat or hood swallows the face | the camera looks down: brim one block wide, or higher up; eyes one row lower |
| Eyes blur when it looks at you | whole blocks: eyes one or two wide, on whole columns |
| Stripes on round forms | normal for blocks. Fewer steps, or a boxier ball (`p` 2.6 to 3) |
| It looks sick, old or sneaking | chest and head `r` back to about 0, wider feet |
| It bows or crouches while running | chest `r` not below -.2, head turned back up by half of that |
| It walks backward, or the feet slide | use `strider`, and give `pace` the same step and time |
| The hand is behind the weapon | make it a `fist` on the weapon joint, not a ball on the arm |
| The arm is stretched or folded oddly | bring the weapon nearer to the shoulder, lean or step with `root` |
| The weapon turns into a line | its edge faces the viewer: turn it with `s`, or change `t` |
| The weapon crosses the face | hold it lower and more forward, or in the other hand |
| The weapon dips into the ground | `rest: 0` lays it on the ground whatever its angle |
| The smear hides everything | `thin` nearer to 1, `cut: 1`, a lower path |
| Claw marks melt into one patch | one edge for each claw, with gaps between them |
| The blow looks weak | longer hold before it, bigger step (`root.x`), more reach in drawing 4 |
| The attack looks like all the others | choose another kind, do not decorate this one |
| Edges flicker in idle | smaller sway: under half a block the pixels stay put |
| A piece is cut off | `dx`, a smaller movement, a shorter weapon, or a bigger `cell` |
| Gaps at shoulders or hips | let the parts overlap by two blocks |
| Speckles | two parts fill the same space: hide one with `when`, or make one a block bigger |
| It is one lump | fewer details, more difference between neighbours, a darker material between the pieces |
| The face cannot be read | bigger eyes, lighter skin, nothing in front |
| It reminds you of a known character | change hair, colours and outfit until it does not |
| An error names a drawing | `ms` and the list of poses differ in length |

## The 2D side view

`--2d` behind every command. The camera goes down to the side, nearly level, all soles stand on one line, shading is softer and the outline has no cream rim.

- People are 24 to 31 pixels high in a picture of 48, bosses 42 to 63 in a picture of 96. Soles on row 43 and 88.
- Heroes look right. `flip: true` makes a thing look left, with the light still from the left.
- `dx` moves everything to the right, to make room for a long blow.
- Only one side is seen, so look twice at that one: nothing in front of the face, weapon and far arm still readable.
- `bake out --2d` writes one row per thing, and a page where all play side by side.

## Into the game

`bake` leaves one PNG per thing (one per look): drawings from left to right, movements in the order of `ms`. In 3D it has eight rows, one for each side: the first looks at the viewer, then each is turned an eighth further, over right and away to left. `clips.js` says the rest: `cell`, `foot`, `ms`, `hit`, `pace`, `reach` and `body` (blocks in front of the middle).

- Show the pictures at whole-number sizes without smoothing (nearest neighbour).
- 3D: put the middle of row `foot` on the spot where the thing stands. Take the row nearest to the way it looks. Ground is seen at half height, so a step away from the viewer covers half as many pixels as a step sideways. Draw what stands further back first.
- 2D: put row `foot` on the ground line.
- Show each drawing for its own time, not at a fixed rate. The uneven times are what gives a blow its force.
- Damage, sound and shake come at the start of drawing `hit`.
- Whoever strikes from near must stand so that `reach` meets the body of the target, or the blow hits thin air. Shooters stay where they are.
- While it runs, move it or the ground by `pace` times the display size, in pixels a second (half of that up and down in 3D).
- Take out what the game itself did to make still pictures lively: bobbing, tilting, tumbling. The drawings do that now.
- Do not mirror, turn or stretch the pictures: the light would change sides. Another side is another row, or `flip` in 2D.
- Follow the rules of the game's project, and copy only the finished pictures and the times into it.

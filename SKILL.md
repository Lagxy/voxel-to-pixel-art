---
name: voxel-to-pixel-art
description: Makes pixel art of anything by typing it in letters or building it out of small blocks (voxels) in code and rendering the blocks to pixels - people, creatures, animals, plants, objects, vehicles, buildings, icons, from today, history or a made-up world. Every figure can be turned to any side and comes as a sprite sheet with eight directions, still or moving (idle, walk, attack, drive, open or whatever movement is asked for), with a page to turn and play it. Everything shares one look, so a whole set matches. Use this whenever someone wants pixel art, a sprite or a sprite sheet, a voxel or isometric-looking character, a pixel animation, an icon, or more pieces in the style of earlier ones, and also when their pixel art looks stiff, flat, inconsistent or holds things the wrong way round, even if they never mention voxels. For a flat view from the side only there is side-view. Not for turning photos into pixels, 3D model files or vector art.
compatibility: Needs Node.js 18 or newer (no packages) and a way to look at rendered PNG files.
---

# Voxel to pixel art

Build each thing out of small blocks in code. The engine in this folder looks at the blocks from any side and turns them into pixels: it does the light, the shading, the outline and the smears. That is why everything made with it matches, and why the engine is used as it is. Pixels drawn by hand, by an image generator or by a renderer of your own will not fit beside the rest.

The other half of the work is looking. Numbers that seem right often give a figure that bows, hides its face or slides over the ground, and only the rendered picture shows it. So render early, look at every drawing, and change what is wrong. If you cannot run Node or cannot see pictures, say so before you start.

`<skill>` below stands for the folder this file lies in: ${CLAUDE_SKILL_DIR}

| File | What it is | When |
|---|---|---|
| `assets/look.png` | the look and the quality to reach | before you start |
| `references/reference.md` | every block call, field, pose key and helper the engine knows | before you write your first thing |
| `examples/` | 19 finished things, one file each. They show how to build, not what | read the one built like your thing, see "Where to start" |
| `scripts/kit.mjs` | the tool: pictures, checks, finished sheets | all the time |
| `scripts/engine.js` | blocks, bones, drawing, movement helpers | only when the reference leaves a question open |
| `side-view/SKILL.md` | the same from the side, with a command of its own | when everything should be seen flat from the side |

## Set up

Make a work folder and keep code, drafts and previews there. If the pictures are for a project, that folder lies outside it: the project gets the finished pictures only.

Stand in the work folder and call the tool by its path. It reads your things from the folder `things/` there, one file per thing:

```
node "<skill>/scripts/kit.mjs" zoom   a.png 10 Goblin idle:0 attack:4    single drawings, large
node "<skill>/scripts/kit.mjs" around a.png 4 Goblin idle:0 attack:4     each drawing from eight sides
node "<skill>/scripts/kit.mjs" sheet  a.png 4 Goblin --clips attack      every drawing, one movement in a row
node "<skill>/scripts/kit.mjs" board  a.png 3                            everything side by side: the stance and three drawings of what it does
node "<skill>/scripts/kit.mjs" check                                     cut-off edges, feet, loops, typing mistakes
node "<skill>/scripts/kit.mjs" bake   out                                finished sheets and a page to turn and play them
```

`--turn 90` picks the side to show: 0 looks at the viewer, 90 to the right, 180 away. `--from "<skill>/examples"` shows the examples instead of `things/`. All files of a folder share one scope, like scripts on a page, so give constants names of their own (`TROT`, `PROWL`), not `STEP` in every file.

## The look

- The camera looks down from well above, and every thing can be turned to any side.
- One block becomes one pixel, and all things of a set share this scale. A giant is built bigger, never enlarged, or its pixels would be bigger than everybody else's.
- The top of a block is bright, its front plain, its right side dark. A dark line runs around the figure, and a cream rim around that line, so it stands out from any ground. `--no-rim` leaves the rim out.
- Small, sturdy figures with big heads. People are 20 to 31 blocks high, and the head takes more than a third of that, so the face can be read. They stand in a picture of 64. Giants are 42 to 63 high in a picture of 128.
- Everything has one big feature you know it by: antlers, a hair bun, a lantern on a staff, a striped awning, a round lid. The order names it, or the real thing has it. Never invent a prop to get one.
- Three to five materials each, clear colours, calm areas, few highlights.

These values are for what the order leaves open. **What the order says wins**: tall slim people, another size, other colours, no rim. Only outline, light and the five tones always stay, because they are the engine's.

## Step by step

**1. Understand the order.** Who or what is it, what does it do, what mood, what is it for? Anything can be ordered: today, history, space, a kitchen, a street. Stay in the world of the order and carry nothing into it from the examples. If there are earlier pictures or a project, look at them first: size, colours, which way things face. A photo or a sketch that comes with the order is the model: take shape, colours and marks from it. Fill every gap yourself with the values in this file and say which you took. Ask only when two answers would lead to different art and nothing tells you which.

Real things are built the way they really are. If you are not sure what something looks like, find out before you draw: search, or ask for a picture.

When the order names somebody:

| Named | Make |
|---|---|
| somebody from history or of today, a figure from a myth or an old tale, a character of the user's own | that one, the way history or the tale describes them and not the way a film or game dressed them |
| a character from somebody else's game, film, comic or book | an original with a name, shape and colours of its own, because that design belongs to others. It is not what was ordered, so **never start it unasked**: say so in one sentence, offer two or three figures in a line each, and wait for the choice |

What the order is about stays in every figure you offer: who it is in plain words, the mood, the kind of thing it holds. Whoever orders a sick king with a great sword is not offered a king with a bell. If a real person or an old tale stands behind the character, offer that one too, as themselves.

**2. Make a list before you draw**, one line per thing: what you know it by, its materials, how it stands, what it holds and which way that faces, how it moves. If several of them strike, read the blows from top to bottom: no two of the same kind. It is far cheaper to notice that here than after drawing.

| Thing | Known by | Materials | Stands and holds | Moves |
|---|---|---|---|---|
| Watchman | tall shield, torch | teal cloth, chain, steel, fire | upright; shield before the chest, looks ahead; torch upright in the near hand | steady walk; drives the shield forward |
| Scholar | hair bun, open book | lilac robe, white hair, paper | upright; book open to the eyes, a hand on each lower corner | slow stroll; turns a page |
| Boar | bristles, tusks | brown fur, bone | low, on all fours | short quick steps; charges and tosses the head |
| Delivery van | parcel on its side, high box | cream, brick red, glass, black tyres | on four wheels, looks ahead | drives: the wheels turn, the body bobs |

Show the list and go on.

**3. Build the shape** with nothing but the stance (`ms: { idle: [1000] }`). Render it small and large, look, change, look again. Go on when:
- you know what it is at its real size, and would know it as a black shape
- the eyes can be seen and nothing crosses the face
- head, body, arms, legs and whatever is held can be told apart, because neighbours differ in material or tone
- the hands close around what they hold, and it faces the way it is used
- it looks healthy and stands the way its kind stands
- there is no hole at a joint and nothing thinner than a block
- it holds from all eight sides (`around`): the back is as finished as the front, and both eyes are there

**4. Make it move.** Only what was asked. When nobody says what: whoever fights gets idle, run, attack, hurt and fall; everybody else idle, a walk and one thing they do; things get what they are for: a chest opens, a mill turns, a van drives; and what stands still in life, like a house, is one drawing. Give each movement the name it was ordered by. What covers ground gets its speed, `pace: { walk: pace(STEP, 100) }`. What goes round on the spot is listed, `loops: ['dance']`. All others play once. After each movement render the row. Look at every drawing as a picture of its own, then at the row as one movement. Many viewers shrink pictures wider than about 1500 pixels, so render few rows at a time and `zoom` into single drawings.

**5. Check.** `check` has to say "all fine". Then ask of every movement: Would a healthy body do that? Does it do one job and return to the stance? Can I tell in the hold (drawing 2) what is coming? Does everything stay in the hands and face the right way? Is the face free? And the best question: **what would somebody call this movement who was not told its name?** If a breath of fire looks like a sneeze, it is a sneeze. Look at the widest drawing and at a lying body with `around`, because a side you never looked at is where the faults are. With several things also render `board` and compare them side by side.

**6. Show it and wait.** `bake out` writes the sheets and `out/index.html`. On that page they can turn each thing, pull its blocks apart, retype its letters if it was typed, and see everything play side by side. The page is one file with everything inside, so it works wherever it is opened and can be sent alone. Give it to the user with two or three sentences: what you made, what you are unsure of. Then stop. Art is a matter of taste, so nothing goes into their project before they say yes. When they name a fault, look for the same fault in everything else and fix it there too.

**7. Hand over**, after the yes. See the last section.

Make what was asked and nothing more. Extra props, movements, effects and variants are ideas to mention, not to build.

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
7. **Thin things must be readable.** A blade is two or three blocks wide, a shaft one or two. A dark shaft vanishes against a dark background, so give it a lighter wood.
8. **Every side counts.** People see the back, the far side and, when a body lies, the underside. Give the back something: hair, a belt, a bag. `.mirror()` copies the near half to the far one, eyes and straps included. The hollow under a robe is dark (`k`), not closed with cloth.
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

## Things held and worn

Shields and swords, but just as much books, trays, umbrellas, signs, instruments, tools, bags, hats. Ask four questions about each.

**1. Which way does it face?** Nearly everything has a front, and the front looks where it is needed: a shield at what comes, a book at its reader, a tray up, a sign at whoever should read it. Never turn it to the viewer just to show it, that is the most common mistake: it makes a figure look like it is presenting its belongings to a camera. Build the thing like a picture, front to the viewer, around the point where it is held, and let `facing` turn it:

```js
facing('off', 'ahead', B().typed(...))      // ahead, back, reader, up, down, near, far
```

**2. Does it follow the arm?** What has a front keeps its direction whatever the arm does; `facing` sees to that. What hangs (lantern, bucket, bag, bell) hangs straight down, and what stands (staff, torch, flag, umbrella) stays upright: put its joint into `free`. Only what is aimed or swung turns with the hand.

**3. How big is it, and how many hands does it take?** Take the size from its use, not from its importance. A smith's hammer, a ladle or a wand is for one hand: a shaft of six to nine blocks, a head no bigger than two fists. What needs two hands is as long as the body is high, and then both hands are on it (`grip` R and L).

**4. Can you tell what it is?** From its true side a thing is often narrow. Do not turn it, make it readable: a raised middle, a rim, thick edges, a colour that differs from the clothes behind it. If chest or beard swallow it, the other hand holds it, or it is held a little further out.

| Thing | Faces or points | Held |
|---|---|---|
| shield, banner, sign, door | `'ahead'` | far forearm, before the chest |
| open book, map, letter | `'reader'` | both hands on the lower corners, a forearm away |
| hand mirror, clock, phone | `'back'` | one hand, as high as the eyes |
| tray, bowl, cushion | `'up'` | flat on one hand, or both hands at the rim |
| sword, spear, wand, torch in use | its end at the goal; at rest low and ahead, never across the face | near hand |
| hammer, brush, ladle, small tools | upright or ahead, the working end free of the body | one hand |
| great axe, maul, scythe, oar, broom | over the shoulder or resting on the ground | both hands; when it swings, the near hand slides along the shaft |
| staff, crook, flagpole, open umbrella | up | far hand, foot of the staff on the ground |
| lantern, bucket, bag, bell | straight down | joint of its own in `free` |
| bow, harp, lute | strings toward the body | see `examples/elf-archer.js` |
| hat, mask, glasses | where the face looks | on the head, with `faced` |
| backpack, quiver, cape, shell | behind | on the chest, or a joint of its own |

`examples/watchman.js` (a shield that looks ahead, a torch that leads its hand) and `examples/scholar.js` (a book in both hands, a page that turns) show how it is written.

## Rules for movement

1. **A healthy body first.** People stand upright: chest `r` between -.06 and .04, head straight, feet about 4 apart, hips .4 lower than stretched. A bent back reads as sick or old, not as sly or wild.
2. **Character is a small accent:** how wide the feet stand, how high the hands are, how fast it breathes. If you notice the accent before you notice the figure, it is too much.
3. **No acting.** No laughing, roaring, trembling, tilting the head, showing off, no second act after a movement, unless exactly that was asked for. A movement does its one job and returns to the stance. Idle is one breath with the eyes ahead: it plays between all the others, so any antics in it show up everywhere.
4. **The body decides how it moves.** Ask what this kind really does. Most animals on four legs stay on four legs: they snap, ram or paw. A bear may rise and slam down, because bears do; a wolf on two legs looks silly. Whoever holds something uses it.
5. **Several who strike, strike in different ways.** Without care everything becomes a swing from top to bottom. If nobody asked for a certain one, choose from: thrust with a lunge; slash from side to side; whirl once around; swing up from the ground; chop down from overhead; heave over the shoulder with both hands; drive the shield forward; shoot a bow; thrust the staff, with a burst at its tip; lift the staff, with a burst above; knock the staff on the ground, with something rising in front; throw or flick from the hip; push out with both hands; drive a fist straight ahead; spit or breathe; run in low and snap; ram with the head; swing a paw round from the side; grab with both hands and bite; dive from above; rise and slam the ground; squash, leap and land on the target.
6. **The thing leads, the arm follows.** For every drawing say where the tool or weapon is and how it points. The engine puts the hands on the grip and bends the arms.
7. **Weight shows.** Something heavy needs both hands, rests on the ground or on the shoulder, and takes about twice as long to swing.
8. **Feet are placed, not swung.** A foot on the ground goes backward exactly as fast as the ground passes. `strider` and `pace` do that when both get the same step.
9. **Running:** chest `r` -.12 to -.2, arms against the legs, what is held is carried calmly, hanging things trail behind.
10. **Hurt** is a push: back by two blocks, and into the stance again. **Fall** is one way down: the legs give way, the body lands (dust), one small bounce, and it lies still. What was held slips out of the hand and lies on the ground.
11. **What streams, streams.** Fire, breath, water, light pours for three or four drawings while the head stays level. Head up, a jerk down and a short puff is a sneeze.
12. **Effects and raised arms** never cover a face.

A blow has seven drawings, and so has any other quick movement with a goal: a throw, a jump, a knock on a door. Sweeps get more smears.

| Drawing | ms, normal | ms, heavy | What it shows | `root.x` |
|---|---|---|---|---|
| 0 start | 80 | 120 | the weight goes back | -.6 |
| 1 draw back | 90 | 140 | hand or tool goes away from the goal | -1.4 |
| 2 hold | 160 to 200 | 280 to 330 | the clearest pose of all | -1.8 |
| 3 smear | 45 | 55 | halfway, `cut: 1` | 1.8 |
| 4 blow | 80 to 90 | 80 to 100 | longest reach, `cut: 2`, spark or effect | 3 |
| 5 hold | 120 to 140 | 250 to 300 | nothing new, the weight is in front | 3 |
| 6 back | 100 | 160 | halfway to the stance | 1 |

At cell 96 all shifts are twice as big. Whoever shoots or throws from afar moves less.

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
| short and heavily loaded (dwarf) | 11 | 2.8 | .42 | 84 |
| strolling (scholar) | 10 | 1.7 | .52 | 100 |
| in a long robe | 12 | 1.8 | .34 | 78 |
| giant, walking | 19 | 5 | .56 | 125 |
| boar, wolf | 11 to 12 | 3 to 3.6 | .3 | 60 |
| bear, cell 96 | 25 | 6.5 | .42 | 105 |

## Where to start

| You make | Start from | Mind |
|---|---|---|
| a person, quickly | `examples/lantern-keeper.js`, typed once and cut | the staff belongs to the arm, the lantern hangs from it |
| somebody of today, whatever they do | `examples/barista.js`, typed once | short hair is a cut of its own; `walk` has its own `pace`; one thing they do |
| a person made of single parts | `examples/goblin.js`, the shortest one | what it holds is `loose`, the near hand on `grip` |
| something with a front in the hands | `examples/watchman.js`, `examples/scholar.js` | `facing`; both hands on one thing |
| a sword, a blow from side to side | `examples/samurai.js`, mostly typed letters | with `r` about 1.5 the blade lies flat and `t` carries it around: .3 behind the body, 1.57 toward the viewer, 3.1 in front, 4.4 on the far side |
| something thrown | `examples/bandit.js` | the hand lets go (`freeR`), a tag hides the weapon |
| something heavy, both hands | `examples/dwarf.js` | build it around the point between the hands; both arms must reach, so keep it near and turn the chest (`t`) |
| a robe, a staff, something that appears | `examples/frost-witch.js` | the staff is in the far hand, so it does not cross the face; ice that appears by a tag |
| an archer | `examples/elf-archer.js` | `LONG`, `DRAW`, `SHOT` and `bowLines` do the hard part |
| an animal on four legs | `examples/boar.js` | `fourLegs`, `lope`, `gallop`. Bigger ones: `fourLegs(2.25)` at cell 96 |
| something with wings | `examples/raven.js` | typed from the front, wing tips a quarter behind, `floats: true` |
| something without legs | `examples/slime.js` | squash and stretch with `k`, `hops: true`. What swims or hovers gets `floats: true` and joints of its own that sway one after the other |
| a giant | `examples/stone-golem.js` | cell 96, all shifts twice as big, longer hold |
| something that rolls: a car, a cart, a train | `examples/delivery-van.js` | shape by `fill`, sides by `dab` and `mirror`, the front by `front`; wheels on joints beside the body, an eighth of a turn for each drawing |
| a building, a big tree, furniture | `examples/corner-shop.js` | cell 96 or more, measured from the door. Every side is built like a front and turned to its place with `set` |
| an object that does something | `examples/chest.js` | one joint for what moves, a movement with its own name |
| fire, water, light | `examples/campfire.js` | an endless idle: pieces that sway one after the other |
| an icon, food, a small plant | `examples/potion.js` | one drawing and a fitting `cell` |

## When something looks wrong

| You see | Do |
|---|---|
| Good from the front, bare from behind | give the back hair, a belt, a seam, a bag |
| The far side has no eye, no strap | `.mirror()` on that part |
| Lying down it shows a pale disc or a hole | make the underside dark, let parts overlap |
| A hat or hood swallows the face | the camera looks down: brim one block wide, or higher up; eyes one row lower |
| Eyes blur when it looks at you | whole blocks: eyes one or two wide, on whole columns |
| Both eyes melt into one bar when it turns | one block wide each, three blocks between them |
| The edge of a bent arm is ragged | a sleeve, a shoulder cape or a pauldron over it, or a thinner arm |
| Stripes on round forms | normal for blocks. Fewer steps, or a boxier ball (`p` 2.6 to 3) |
| It looks sick, old or sneaking | chest and head `r` back to about 0, wider feet |
| It bows or crouches while running | chest `r` not below -.2, head turned back up by half of that |
| It walks backward, or the feet slide | use `strider`, and give `pace` the same step and time |
| A shield, book or sign shows itself to the viewer | `facing`: it looks where it is used |
| It tips over when the arm moves | it needs an angle of its own: `facing`, or its joint in `free` |
| What it holds looks like a toy or a monument | size from its use: one hand or two? |
| You cannot see what it holds | the other hand, further out, another colour, a raised middle |
| The movement looks like something else (a sneeze, a bow, a dance) | keep still what does not take part, and show the one thing that happens longer |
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
| A piece is cut off | a smaller movement, a shorter weapon, or a bigger `cell` |
| Gaps at shoulders or hips | let the parts overlap by two blocks |
| Speckles | two parts fill the same space: hide one with `when`, or make one a block bigger |
| It is one lump | fewer details, more difference between neighbours, a darker material between the pieces |
| The face cannot be read | bigger eyes, lighter skin, nothing in front |
| It reminds you of a known character | change hair, colours and outfit until it does not. What it is, its mood and the kind of thing it holds stay as ordered |
| It has something nobody ordered: a bell, a cape, a scar | take it off, unless the real thing has it |
| An error names a drawing | `ms` and the list of poses differ in length |

## Hand over

`bake` leaves one PNG per thing (one per look): drawings from left to right, movements in the order of `ms`, and eight rows, one for each side. The first row looks at the viewer, then each is turned an eighth further, over right and away to left. `clips.js` says the rest: `cell`, `foot`, `ms`, `loops` (what goes round without end), `hit`, `pace` (one number for `run`, or one for each movement by name), `reach` and `body` (blocks in front of the middle).

If one picture is all they wanted, `zoom` makes it. If the pictures go into a program:

- Show the pictures at whole-number sizes without smoothing (nearest neighbour).
- Put the middle of row `foot` on the spot where the thing stands, and take the row nearest to the way it looks. Ground is seen at half height, so a step away from the viewer covers half as many pixels as a step sideways. Draw what stands further back first.
- Show each drawing for its own time, not at a fixed rate. The uneven times are what gives a blow its force.
- Sound and effect of a blow come at the start of drawing `hit`.
- Whoever strikes from near must stand so that `reach` meets the body of the target, or the blow hits thin air. Shooters stay where they are.
- While it runs, walks or drives, move it or the ground by `pace` times the display size, in pixels a second, half of that up and down.
- Take out what the program itself did to make still pictures lively: bobbing, tilting, tumbling. The drawings do that now.
- Do not mirror, turn or stretch the pictures: the light would change sides. Another side is another row.
- Follow the rules of their project, and copy only the finished pictures and the times into it.

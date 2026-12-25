---
name: side-view
description: Makes pixel art of anything seen flat from the side, by typing it in letters or building it out of small blocks (voxels) in code and rendering the blocks to pixels - people, creatures, animals, plants, objects, vehicles, buildings, icons, from today, history or a made-up world. Everything stands on one ground line and faces right or left, still or moving (idle, walk, attack, drive, open or whatever movement is asked for), with one sprite sheet per thing and a page where all play side by side. Everything shares one look, so a whole set matches. Use this whenever someone wants pixel art, a sprite, a sprite sheet or a pixel animation from the side, in profile, flat or 2D, or more pieces in the style of an earlier side view, and also when their side view looks stiff, slides over the ground or holds things the wrong way round. For figures that can be turned to every side there is voxel-to-pixel-art. Not for turning photos into pixels or vector art.
compatibility: Needs Node.js 18 or newer (no packages) and a way to look at rendered PNG files.
---

# Pixel art from the side

The same skill as voxel-to-pixel-art, with the camera down at the side. Everything you need lies in the folder above this one: `<skill>` stands for ${CLAUDE_SKILL_DIR}/..

**Read `<skill>/SKILL.md` first and work the way it says.** Its steps hold here too, and so do its rules for shapes, for things held and worn, and for movement, and its table of faults. The table below says what is different.

## The commands

Put `--side-view` behind every command:

```
node "<skill>/scripts/kit.mjs" zoom  a.png 10 Goblin idle:0 attack:4 --side-view
node "<skill>/scripts/kit.mjs" sheet a.png 4 Goblin --clips attack --side-view
node "<skill>/scripts/kit.mjs" board a.png 3 --side-view
node "<skill>/scripts/kit.mjs" check --side-view
node "<skill>/scripts/kit.mjs" bake  out --side-view
```

`around`, `--turn` and `--sides` have no use here: there is one side.

## What is different

| | From the side |
|---|---|
| The look to reach | `<skill>/assets/look-side.png` |
| Camera | nearly level. All soles stand on one line: row 43 in a picture of 48, row 88 in a picture of 96 |
| Size | people 24 to 31 pixels high in a picture of 48, giants 42 to 63 in a picture of 96. The picture is as big as `cell` says |
| Outline | dark, without the cream line. The shading is softer |
| Facing | right. `flip: true` makes a thing look left, with the light still from the left |
| Room | `dx` moves a thing sideways in its picture, to make room for a long reach |
| `bake` | one row per thing, `foot` is the row the soles stand on |

## What to look at

Only this one side is ever seen, so everything has to be told from it:

- **The face is free.** Heads are turned a little toward the viewer, so both eyes show (`faced` does that). Nothing passes in front of them, in no drawing.
- **Both arms can be told apart**, the far one too, by material or by tone, and so can what they hold.
- **What has a front still looks ahead**, or wherever it is used. It is narrow from here, and that is right: `facing` turns it a hair toward the viewer, and a raised middle, a rim or a thick edge does the rest. Turned flat to the viewer it looks like a poster.
- **Small things go into the far hand** or are held out from the body, where they stand free against the background. In front of the chest they disappear.
- **Big movements stay in the picture plane:** forward, back, up, down. What comes toward the viewer is hardly seen.
- **The black shape says it all.** Squint at the widest drawing of each movement: if the outline alone does not tell what happens, change the pose, not the details.

## Hand over

As in `<skill>/SKILL.md`, with two differences: put row `foot` on the ground line, and for the other direction bake the thing once more with `flip: true`. A mirrored picture has the light on the wrong side.

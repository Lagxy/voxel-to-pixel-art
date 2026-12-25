# Voxel-rendered pixel art

A skill for Claude that makes pixel art for games: heroes, monsters, bosses, animals, objects and icons, with idle, run, attack, hurt and fall animations.

Things are built from small blocks in code and rendered to pixels. Light, outline, shading and scale come from one engine, so everything you make with it matches.

![Ten fighters, each in the stance, the wind-up, the blow and after it, and a chest, a campfire and a potion](assets/look.png)

## Install

You need [Node.js](https://nodejs.org) 18 or newer. There are no other packages.

Claude Code on macOS or Linux:

```bash
git clone https://github.com/Lagxy/voxel-to-pixel-art ~/.claude/skills/voxel-rendered-pixel-art
```

Claude Code on Windows (PowerShell):

```powershell
git clone https://github.com/Lagxy/voxel-to-pixel-art "$HOME\.claude\skills\voxel-rendered-pixel-art"
```

Any other AI that can run code and look at pictures: clone the repository and tell it to follow `SKILL.md`.

## Use

Say what you want:

- "Make a frost witch and a locked chest for my dungeon game."
- "I need five goblins with different weapons, facing left, 48 px."
- "My knight looks stiff when he attacks. Redraw him."

You get a preview page first, where everything plays side by side. After your OK you have one sprite sheet per thing, plus a file with the length of every drawing, the moment the blow lands, and the walking speed.

## What is inside

| | |
|---|---|
| `SKILL.md` | the way of working, the rules for shapes and movement, a table of faults and fixes |
| `references/reference.md` | every block call, field and helper |
| `examples/` | 13 finished things to start from |
| `scripts/` | the engine, the tool and the preview page |

To look at the examples yourself:

```bash
node scripts/kit.mjs bake out --from examples
```

Then open `out/index.html`.

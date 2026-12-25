# Voxel to pixel art

A skill for Claude that makes animated pixel art for games. A figure is typed in letters or built from small blocks, and drawn as pixels from any side.

[![The lantern keeper three times: typed as letters, built in blocks that come apart, and drawn as pixels, turning around](assets/keeper.png)](https://lagxy.github.io/voxel-to-pixel-art/)

### [Try him yourself](https://lagxy.github.io/voxel-to-pixel-art/)

Drag him around, pull his blocks apart, make him walk and strike, or type over his letters and watch him change. The other examples are there too.

## 3D first, 2D when you ask

Everything comes in 3D: seen from above, turned to eight sides, ready for a top-down game. Say "2D" or "side view", and the same figures come flat from the side:

![Eleven figures in the side view: they breathe, run and strike](assets/side-view.png)

Light, outline, shading and scale come from one engine, so everything you make with it matches.

## Install

You need [Node.js](https://nodejs.org) 18 or newer. There are no other packages.

Claude Code on macOS or Linux:

```bash
git clone https://github.com/Lagxy/voxel-to-pixel-art ~/.claude/skills/voxel-to-pixel-art
```

Claude Code on Windows (PowerShell):

```powershell
git clone https://github.com/Lagxy/voxel-to-pixel-art "$HOME\.claude\skills\voxel-to-pixel-art"
```

Any other AI that can run code and look at pictures: clone the repository and tell it to follow `SKILL.md`.

## Use

Say what you want:

- "Make a beekeeper and a locked chest for my farming game."
- "I need five goblins with different weapons for a 2D side-scroller."
- "My knight looks stiff when he attacks. Redraw him."

You get a page first, where you can turn every figure and see all of them move. After your OK you have one sprite sheet per thing, with a row for each side, plus a file with the length of every drawing, the moment the blow lands, and the walking speed.

## What is inside

| | |
|---|---|
| `SKILL.md` | the way of working, the rules for shapes and movement, a table of faults and fixes |
| `references/reference.md` | every block call, field and helper |
| `examples/` | 14 finished things to start from |
| `scripts/` | the engine, the tool and the preview pages |

To look at the examples on your own computer:

```bash
node scripts/kit.mjs bake out --from examples
```

Then open `out/index.html`. Add `--2d` for the side view.

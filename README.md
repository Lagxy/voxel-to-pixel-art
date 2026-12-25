# Voxel to pixel art

A skill for Claude that makes pixel art of anything: people, animals, plants, objects, buildings, icons. A thing is typed in letters or built from small blocks in code, and the blocks are drawn as pixels. Light, outline, shading and scale come from one engine, so everything you make with it matches.

There are two commands.

## `/voxel-to-pixel-art`

Seen from above and turned to every side.

![The lantern keeper three times, typed as letters, built in blocks and drawn as pixels. He turns around while he stands, runs, attacks, is hurt and falls](assets/keeper.png)

## `/voxel-to-pixel-art:side-view`

Seen flat from the side.

![Fifteen figures and things from the side. The figures stand, run, attack, are hurt and fall, a scholar turns a page, a chest opens, a fire burns](assets/side-view.png)

## Install

You need [Node.js](https://nodejs.org) 18 or newer. There are no other packages.

In Claude Code:

```
/plugin marketplace add Lagxy/voxel-to-pixel-art
/plugin install voxel-to-pixel-art@lagxy
```

Or clone it into your skills folder, which gives you the same two commands:

```bash
git clone https://github.com/Lagxy/voxel-to-pixel-art ~/.claude/skills/voxel-to-pixel-art
```

On Windows, in PowerShell:

```powershell
git clone https://github.com/Lagxy/voxel-to-pixel-art "$HOME\.claude\skills\voxel-to-pixel-art"
```

Any other AI that can run code and look at pictures: clone the repository and tell it to follow `SKILL.md`, or `side-view/SKILL.md` for the side view.

## Use

Type a command and say what you want:

```
/voxel-to-pixel-art a beekeeper with a smoker in one hand and a honey jar in the other
/voxel-to-pixel-art:side-view a street musician who plays the harp
```

Or just say it, without a command: "I need a small pixel art bakery and a baker who carries a tray."

You get a page first, where everything moves and, with the first command, can be turned. It is one file, so it opens anywhere and can be sent on its own. After your OK you have one sprite sheet per thing, plus a file with the length of every drawing. Say which movements you want. If you don't, whoever fights gets idle, run, attack, hurt and fall, everybody else gets idle, a walk and something they do, and things do what they are for.

People from history, figures from old tales and your own characters are made as themselves. A character from somebody else's game, film or book becomes an original of the same kind: you are told first, and you choose from two or three ideas before anything is drawn.

## What is inside

| | |
|---|---|
| `SKILL.md` | the way of working, the rules for shapes, for things held and worn, and for movement, and a table of faults and fixes |
| `side-view/SKILL.md` | what is different from the side |
| `references/reference.md` | every block call, field and helper |
| `examples/` | 19 finished things to start from |
| `scripts/` | the engine, the tool and the preview pages |

To look at the examples on your own computer:

```bash
node scripts/kit.mjs bake out --from examples
```

Then open `out/index.html`. Add `--side-view` to see them from the side.

## License

[MIT](LICENSE). Use it, change it and share it, as long as the license text stays with it.

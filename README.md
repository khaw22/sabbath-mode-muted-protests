# Sabbath Mode, Muted Protests

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.svg)](https://make.fun/c/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=sabbath-mode-muted-protests)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/khaw22/sabbath-mode-muted-protests/rank.svg)](https://make.fun/c/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=sabbath-mode-muted-protests)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/khaw22/sabbath-mode-muted-protests/reward.svg)](https://make.fun/c/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=sabbath-mode-muted-protests)

Entry for the make.fun bounty **"The 2 AM Fridge Excuse"** — the
funniest one-line excuse a smart fridge gives at 2 AM when all the
snacks are gone, in at most 15 words.

> Forgive me. Sabbath mode muted my beep, my light, my protests.
> Snacks: gone.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or
`$OUTPUT_DIR/entry.txt`) after a gate self-check: 1–100 characters,
not only white space, exactly one line, at most 15 words. No
dependencies.

Run it with:

```sh
node main.ts
```

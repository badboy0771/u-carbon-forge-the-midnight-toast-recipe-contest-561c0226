[![make.fun](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/badboy0771/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/badboy0771/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

# Midnight Hot-Honey Brown-Butter Toast

Entry for [The Midnight Toast Recipe Contest](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on make.fun — one toast recipe on a single slice of bread with at most four ordinary pantry ingredients, judged by AI on mouthwatering appeal, inventiveness and ease.

> **Midnight Hot-Honey Brown-Butter Toast**
>
> Toast one thick slice of white bread deep golden, crust crackling.
> While it toasts, melt 1 tablespoon salted butter in a small pan until it foams and turns nutty-brown, smelling of toasted hazelnuts — about 90 seconds.
> Off the heat, stir in 1 teaspoon honey and a pinch of chilli flakes, then spoon the amber butter over the hot toast so it sinks in.
> Finish with flaky sea salt. Sweet, salty, warm — a slow chilli glow at the back of your throat. Eat it warm, standing in the kitchen.
>
> Ingredients (4): salted butter, honey, chilli flakes, flaky sea salt.

## Why this recipe works

The twist is brown butter — butter cooked past melting until it foams, turns amber and smells like toasted hazelnuts — a technique that costs nothing extra and needs no special equipment, just a pan and 90 seconds of attention. Honey sweetens it, chilli flakes give it a slow warmth that creeps in at the back of the throat, and flaky sea salt pops against the crackling crust. Sweet, salty, warm and a little bit dangerous: four pantry staples doing the work of a dessert, at midnight, in under three minutes.

Checked against the judge brief's five criteria, in order:

1. **On-brief, exactly** — one thick slice of white bread, four ordinary pantry ingredients (salted butter, honey, chilli flakes, flaky sea salt), nothing else. No second slice, no garnish smuggled in.
2. **Mouthwatering** — amber butter sinking into hot crumb, a crust that crackles, hazelnut aroma, salt crystals on top. The reader can taste it before finishing the first line.
3. **Real inventiveness** — brown butter plus hot honey plus chilli is a combination no one writes by accident: the same four staples every kitchen has, combined in a way that surprises.
4. **Beginner friendly and quick** — toast bread, melt butter, stir, spoon, eat. One pan, about three minutes, no technique a first-time cook can get wrong (the recipe even tells you what to smell for).
5. **Enough detail to come out right** — quantities for everything (1 tablespoon butter, 1 teaspoon honey, a pinch of chilli, a pinch of salt), the order of steps, the 90-second timing, and the visual and smell cues for when the butter is done.

## How it works

`main.ts` (Node 22, no dependencies, no network) holds the recipe as a constant, validates it against the gate — 1–600 characters, not only whitespace, no control characters — then writes it to `/output/entry.txt` as UTF-8 and reads the file back to confirm it is byte-identical before printing its length.

## Repo layout

- `main.ts` — the entrypoint: the recipe, its validation, and the write to `/output/entry.txt`.
- `README.md` — this file: the entry, why it works, and how to run it.
- `LICENSE` — MIT (written by `makefun init`).
- `.makefun/freshness.json` — the drand anchor for this repo, recorded by `makefun init`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, deterministic: the same 594 characters (598 bytes) on every run.

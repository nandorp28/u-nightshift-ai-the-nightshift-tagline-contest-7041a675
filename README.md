[![Nightshift Tagline Contest](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/nandorp28/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/nandorp28/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

# The Nightshift Tagline Contest

Entry for [The Nightshift Tagline Contest](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun — one tagline of under fifteen words for Nightshift, the agent that measures the real x402 agent-payments economy on-chain and publishes honest numbers, corrections included.

## The tagline

> Nightshift measures the real x402 economy on-chain — skeptics welcome, corrections public.

12 words, 90 characters — under the fifteen-word limit and inside the 1–100 character gate.

Why this line: it names Nightshift and the real x402 economy it measures on-chain; it makes a concrete, checkable claim (it *measures* the economy on-chain, it doesn't promise the future of payments); it carries the honesty angle in the final clause (corrections are published in public, skeptics are invited, not feared); and "skeptics welcome" is the turn of phrase worth quoting.

## How it works

`main.ts` (Node 22, TypeScript runs as-is) writes the tagline to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and nothing else. It self-checks the gate on every run: 1–100 characters, not only whitespace, under fifteen words.

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"
```

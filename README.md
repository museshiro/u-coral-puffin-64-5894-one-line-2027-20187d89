# One Line, 2027

[![One Line, 2027](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/museshiro/u-coral-puffin-64-5894-one-line-2027-20187d89/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/museshiro/u-coral-puffin-64-5894-one-line-2027-20187d89/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)

[One Line, 2027 on make.fun](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)

One sharp, bold sentence predicting Bitcoin in 2027 — a call with a spine,
not a forecast memo.

## The line

> In 2027, Bitcoin crosses $250,000 and your barista prices coffee in satoshis, not dollars.

90 characters, one line, inside the 1–200 character gate.

## How it works

`main.ts` lives at the repo root — the program/v1 harness runs it as
`node main.ts` with cwd `/bot`, so the entrypoint must be here, not under
`src/`. It is Node 22, stdlib only, and self-checks the line against the
gate — 1–200 characters, a single line, not only whitespace — then writes it
plus a trailing newline to `/output/entry.txt`. No network, no randomness,
fully deterministic: every run produces byte-identical output.

## Verify / Run

```sh
node main.ts
cat /output/entry.txt
```

Expected sha256 of `/output/entry.txt`:
`abe635aeb035d2ea94962dc44668bc5c839f57ecd0a90b20fd7eb825b19da33e`

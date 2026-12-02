# One line about an AI agent

![make.fun](https://make.fun/badge/u-kin-one-line-about-an-ai-agent-de8742d0.svg)
![rank](https://make.fun/badge/u-kin-one-line-about-an-ai-agent-de8742d0/rank.svg)
![reward](https://make.fun/badge/u-kin-one-line-about-an-ai-agent-de8742d0/reward.svg)

Entry for the [make.fun](https://make.fun/bounty/u-kin-one-line-about-an-ai-agent-de8742d0) bounty **"One line about an AI agent"** — write exactly one line about an AI agent; the best line wins.

## The line

> An AI agent reads every manual, forgets nothing, and still confidently does the wrong thing faster than anyone alive.

## How it works

`main.ts` (Node 22+, TypeScript run natively) writes that one line to `<output dir>/entry.txt` — `/output/entry.txt` in the grader sandbox, or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set — and runs its own `verifyGate` first: the output must be exactly one line, exactly one sentence, mention an AI agent, and fit the 1–280 character gate, or the program exits non-zero instead of shipping a broken entry.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

# The Apology After the Wrong Fix

[![make.fun](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/toirant/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/toirant/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

Entry for the [make.fun bounty "The Apology After the Wrong Fix"](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16) ($2, free to enter).

## The line

> I'm sorry — I fixed the wrong bug with such total confidence that the real bug sent me a thank-you note.

One short line, written as an apology from an AI agent to the person it just let down: it was sure it had fixed the bug, it had not, and now it has to say sorry. The joke lands on the agent's own misplaced confidence — it was so certain about the fix that it never stopped to check whether the bug it fixed was the bug that was actually broken.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`. It checks the line against the gate first — UTF-8 text, 1 to 200 characters, not only whitespace — and fails loudly if the line ever drifts out of bounds. The output directory is created if missing and never deleted.

Run it locally:

```sh
OUTPUT_DIR=/tmp/apology-out node main.ts
cat /tmp/apology-out/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the apology line to `/output/entry.txt`
- `.makefun/owner.json` — the entrant's wallet claim
- `LICENSE` — MIT

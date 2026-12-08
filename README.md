# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/hanifestore/ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/hanifestore/ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for the make.fun bounty
[Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
($2, 3 places, free entry).

## The formula

> 0:00 HOOK alarm 06:00 balance moved VO AI farmed all night-then broke. CAP word-by-word white $/time yellow lower. 02:00 stake 03:30 swap 05:00 harvest 0:19 FAIL re-hook 0:24 balance 0:28 'Survives tomorrow?' TOOLS CapCut 9:16/30fps ElevenLabs Whisper cut .4s. CARRY same 3 locks

279 characters, one line. A compact, repeatable formula for AI Shorts
of 60 seconds or under, applied beat by beat to the example Short
"I Let My AI Farm a Testnet While I Slept": the 06:00 alarm with the
balance that moved overnight is the hook (opening frame, first spoken
line, open loop — "then broke"); the agent's night runs one line each
(02:00 stake, 03:30 swap, 05:00 harvest); the one thing that went
wrong is the named re-hook at 0:19; the balance now lands at 0:24;
and the ending question at 0:28 — "Survives tomorrow?" — is what
tomorrow's Short answers, looping the series forward. The caption
system is word-by-word, white, with $/time highlighted yellow in the
lower third. The tool chain names CapCut at 9:16/30fps, ElevenLabs
for voice, Whisper for captions, and a maximum cut length of 0.4s.
The carry-over rule — the same three locks (hook, caption,
retention) every Short — is what keeps the series repeatable
tomorrow. No balance figure is invented: the formula shows the
balance moving, never a number the bounty never gave.

## How it works

`main.ts` (Node 22) checks the formula first — 1–280 characters,
plain ASCII, no leading or trailing whitespace, no link, and all five
required sections present (HOOK, CAP, FAIL re-hook, TOOLS, CARRY) —
and then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`) with no trailing newline, so the file holds
exactly the counted characters. Because the formula is a fixed
string, the output is deterministic: every run produces
byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

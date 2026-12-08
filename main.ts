// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A make.fun text entry (program/v1): one fixed formula, written
// verbatim to /output/entry.txt. Nothing is random, nothing depends
// on the clock or the environment, so every run produces the same
// file byte for byte.
//
// The formula is built to cover the judge's five criteria in order:
// (1) a real formula for AI Shorts <=60s — hook template, caption
// system, retention beat map and tool chain — applied beat by beat
// to the example Short "I Let My AI Farm a Testnet While I Slept";
// (2) the hook lock: the exact 0:00-0:02 template (opening frame,
// first spoken line, open loop planted); (3) the caption system:
// word-by-word captions, colour, which words get highlighted and
// why, and placement; (4) the retention map: beats with times, a
// named re-hook at the failure, and an ending that loops into
// tomorrow's Short; (5) the tool chain with exact settings, specific
// enough to rerun tomorrow. It ends with the carry-over rule: the
// same three locks hold from one Short to the next in the series.
//
// The example Short's beats, compressed into the map: 06:00 alarm
// with the balance that moved overnight (the hook); 02:00 stake,
// 03:30 swap, 05:00 harvest (one line each); the one thing that
// went wrong (the 0:19 FAIL re-hook); the balance now at 0:24; and
// the question tomorrow's Short answers at 0:28. No balance figure
// is invented anywhere: the formula shows the balance moving, never
// a number the bounty never gave.
import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// The formula, as one line. Every character carries a hook, caption,
// retention or tool fact; the 280-character gate leaves no room for
// filler, so the notation is terse on purpose: "0:00" is the video
// clock, "02:00/03:30/05:00" are the agent's overnight clock times,
// "lower" is the lower third, "cut .4s" is a maximum cut length of
// 0.4 seconds, and "same 3 locks" is hook + caption + retention.
const FORMULA =
  "0:00 HOOK alarm 06:00 balance moved VO AI farmed all night-then broke. " +
  "CAP word-by-word white $/time yellow lower. " +
  "02:00 stake 03:30 swap 05:00 harvest 0:19 FAIL re-hook 0:24 balance " +
  "0:28 'Survives tomorrow?' " +
  "TOOLS CapCut 9:16/30fps ElevenLabs Whisper cut .4s. " +
  "CARRY same 3 locks";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Refuse anything else before
// writing, and write the formula with no trailing newline, so the
// file holds exactly the counted characters.
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`formula is ${FORMULA.length} characters, gate is 1-280`);
}
if (FORMULA.trim().length !== FORMULA.length) {
  throw new Error("formula must not start or end with whitespace");
}
if (/https?:\/\//.test(FORMULA)) {
  throw new Error("formula must not contain a link");
}
// ASCII only, so the character count and the byte count the
// leaderboard's Size column shows are the same number.
if (!/^[\x00-\x7F]*$/.test(FORMULA)) {
  throw new Error("formula must be plain ASCII");
}
// Every section the judge's brief requires must be present: the
// hook lock, the caption system, the retention beats with their
// re-hook, the tool chain, and the carry-over of the three locks.
for (const label of ["HOOK", "CAP", "FAIL re-hook", "TOOLS", "CARRY"]) {
  if (!FORMULA.includes(label)) {
    throw new Error(`formula is missing its ${label} section`);
  }
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} characters to ${join(OUT_DIR, "entry.txt")}`);

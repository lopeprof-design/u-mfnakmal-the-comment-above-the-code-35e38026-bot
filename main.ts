// The Comment Above the Code — writes one line to /output/entry.txt.
//
// The joke is a race condition told as a warning: a sleep(500) that looks
// like leftover debugging is actually the only thing keeping payments from
// arriving before the orders they belong to. The sting is in the history —
// somebody already tried removing it, once, and the weekend it cost is the
// reason the comment exists at all. It reads like a real comment because it
// is written as one: a fact about the code, a consequence, and a scar.
// The line is under 200 characters, economical, with the punchline landing
// on the last few words.
//
// The gate only accepts 1-200 characters, so the program checks its own line
// before writing: if a future edit ever pushed it past the cap, it would fail
// loudly here instead of shipping an entry the gate refuses.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "// The sleep(500) below is load-bearing: without it the payment webhook arrives before the order exists. Someone tried removing it once. It cost a weekend.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Late Again: Funniest One-Line Excuse
// Writes one deterministic one-line excuse for being late to work
// to /output/entry.txt. The line is a fixed string: no randomness,
// no input files, no network, so every run produces identical bytes.
//
// The gate requires UTF-8 text of 1 to 159 characters, not only
// white space. This line is 105 characters, one line, no trailing
// newline, so it passes the gate by construction; the check below
// fails loudly instead of writing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

// Three beats, concrete in every one, final punch five words:
// scene (sleepwalked into the office car park) -> escalation
// (in my pyjamas) -> punch (went home and started the whole
// morning again). Joined into a single line, nothing after it.
const BEATS = [
  "I sleepwalked into the office car park in my pyjamas",
  "so I went home and started the whole morning again.",
];
const ENTRY = BEATS.join(", ");

if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

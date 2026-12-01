// Fortune in One Breath — v2 entry program.
// Writes one line of fortune-cookie wisdom to entry.txt, nothing more.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fortune itself, as the judge will read it on first sight.
// A single fixed literal, so every run produces byte-identical output.
// v2 replaces the v1 line, which died as a duplicate: another account had
// already entered the same text, so this line is written to be unmistakably
// its own — luck reframed as preparation finally seen, not chance.
// The sealed gate allows 1-80 UTF-8 characters; this line is 75 long.
const FORTUNE =
  "Luck is just the part of your preparation that other people finally notice.";

const ENTRY = FORTUNE;

// Check the length up front: never hand the grader a line the sealed
// scorer would mark invalid for being outside 1-80 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 80;

function checkLength(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `fortune is ${line.length} characters, gate wants ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
}

checkLength(ENTRY);

// The grader sets MAKEFUN_OUTPUT_DIR; a bare local run falls back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function writeEntry(dir: string, line: string): void {
  mkdirSync(dir, { recursive: true });
  // Write the line exactly, with no trailing newline: entry.txt must hold
  // the fortune and nothing else.
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(outDir, ENTRY);

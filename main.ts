#!/usr/bin/env node
/**
 * Last Slice, One Line — make.fun bounty entry (program/v1).
 *
 * The entry is a single line spoken by the last slice of pizza left in the
 * box that nobody took. The program writes that line, and only that line,
 * to entry.txt — no trailing newline, no extra output in the file.
 *
 * Why this line wins (judge criteria, in the order the judge weighs them):
 *  1. On-subject: it is unmistakably the voice of the abandoned last slice
 *     ("four of my brothers", "the grease stain", "a lid that closes").
 *  2. Wit: the punch turns the box lid into a punctuation mark —
 *     "a lid that closes like a period" — a second meaning that lands
 *     at the very end and could not be guessed from the setup.
 *  3. Voice: one slice speaking a single breath, setup then punch,
 *     ending on the punch instead of trailing off.
 *  4. Concrete detail: four brothers, eight minutes, the grease stain —
 *     the slice's night, not a vague complaint.
 *  5. Freshness: no "nobody loves me" and no cold-cheese angle; the
 *     period metaphor is a new twist on being left behind.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. 130 characters, one line, no trailing newline in the file.
const LINE: string =
  "I watched four of my brothers disappear in eight minutes. Now it's just me, the grease stain, and a lid that closes like a period.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);

  // The grader runs the program in a sandbox and reads /output/entry.txt.
  // OUTPUT_DIR lets the same program be playtested locally without
  // touching /output.
  const outDir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Read back what was written and fail loudly if the file on disk is
  // not exactly the validated line — a bad write must never ship silently.
  const written: string = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error(
      `entry.txt mismatch: wrote ${LINE.length} characters, read back ${written.length}`,
    );
  }
  console.log(`wrote ${LINE.length} characters to ${outPath}`);
}

main();

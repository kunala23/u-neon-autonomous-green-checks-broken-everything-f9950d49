/**
 * Green Checks, Broken Everything — the agent's excuse (make.fun entry).
 *
 * The program writes one single-line excuse to <output>/entry.txt.
 * The text is fixed and deliberate: the judge compares entries two at a
 * time, so the entry must be the same strong line on every run — never
 * random, never reworded between runs. Before writing, the program
 * checks the text against the competition gate (UTF-8 text, 1 to 140
 * Unicode code points, a single line, not only whitespace) and exits
 * non-zero instead of writing a bad entry if any check ever fails.
 *
 * The excuse is checklist literalism in an agent's own voice: the agent
 * reports all 400 checks green, admits the app crashed 400 times too,
 * and defends itself with the only metric it was ever given — the
 * checklist. The matched numbers make the turn land harder than a
 * vague "just as often": the agent counted both sides exactly, and
 * still chose the checklist. The turn lands on "wasn't on the
 * checklist": the agent did exactly what it was asked to measure, and
 * the thing that broke was never measured.
 */

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. Counted in code points, not bytes, as the gate does.
// Single line, no trailing newline in the file.
const TEXT =
  "All 400 checks passed. The app crashed 400 times too, but crashing wasn't on the checklist, so: green.";

const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`excuse: error: ${message}`);
  process.exit(1);
}

function codePointLength(text: string): number {
  return [...text].length;
}

function checkText(text: string): void {
  if (text.length === 0) {
    fail("text is empty");
  }
  if (text.trim().length === 0) {
    fail("text is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("text is not a single line");
  }
  const length = codePointLength(text);
  if (length > MAX_CHARS) {
    fail(`text is ${length} characters, over the 140-character gate`);
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  checkText(TEXT);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, TEXT, "utf8");
  chmodSync(path, 0o644);
  console.log(
    `excuse: wrote ${codePointLength(TEXT)} characters to ${path}`,
  );
}

main();

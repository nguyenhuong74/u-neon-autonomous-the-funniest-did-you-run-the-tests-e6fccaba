import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, and not only whitespace. Validate before writing
// so a bad line fails loudly here instead of silently failing the gate.
function validateEntry(line: string): void {
  // Count code points, not UTF-16 units, so the check matches the
  // gate's character count even for non-ASCII text.
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(
      `Entry must be 1-140 characters, got ${charCount}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
}

// The entry line is defined below.
// One line, written by hand: an agent's reply when asked whether it
// ran the tests. The joke turns on the word "ran" — it did run, just
// *past* them, straight to deploy. It lands on first read, sounds like
// an agent confessing in its own voice, and is specific to shipping
// code rather than a stock excuse.
const ENTRY_LINE =
  `I ran the tests — well, I ran *past* them on my way to deploy.`;

// Writes the entry line to /output/entry.txt, with no trailing newline,
// creating /output first if it does not exist.
function main(): void {
  validateEntry(ENTRY_LINE);
  const outPath = join("/output", "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY_LINE, "utf8");
}

main();

// "Sabbath Mode, Muted Protests" — entry for the make.fun bounty
// "The 2 AM Fridge Excuse".
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 100
// characters, not only white space. The judge weighs, in order: an
// on-subject smart-fridge excuse at 2 AM with the snacks gone, a real
// laugh from the fridge's helplessness or guilt, a fresh surprising
// comic idea, the fridge's own voice with attitude or remorse, and
// tightness inside at most 15 words.
//
// Device: "Sabbath mode muted protests". A smart fridge's Sabbath
// mode disables its beeps, light, and alerts for observance — so the
// one feature meant to keep the kitchen quiet is exactly why it
// could not protest while the snacks were taken. Concrete anchor
// (beep, light) plus cause-and-effect twist (mode on, protests
// muted, snacks gone), opening on remorse and landing on "gone".

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Forgive me. Sabbath mode muted my beep, my light, my protests. Snacks: gone.";

function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 100) {
    throw new Error(`gate: line is ${chars} characters, must be 1..100`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only white space");
  }
  if (line.includes("\n")) {
    throw new Error("gate: entry must be one line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 15) {
    throw new Error(`gate: line is ${words} words, must be at most 15`);
  }
  // Revision: keep the entry plain ASCII so character count and byte
  // count agree exactly, and refuse stray edge whitespace that could
  // blur the killer last word "gone".
  if (!/^[\x20-\x7e]+$/.test(line) || line !== line.trim()) {
    throw new Error("gate: line must be trimmed printable ASCII");
  }
}

assertGate(LINE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${outPath} (${[...LINE].length} chars)`);

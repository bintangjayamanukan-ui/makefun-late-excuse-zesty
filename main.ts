import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line late excuse: a specific, sayable mishap with a small ransom
// twist, kept to a single sentence well inside the 160-character gate.
// A "one-cookie ransom" makes the toddler a tiny negotiator, and
// "to reveal where" closes the loop: the keys were recovered, late.
const entry =
  "Sorry I'm late; my neighbor's toddler hid my keys in the dog's water bowl, then demanded a one-cookie ransom to reveal where.";

const charCount = [...entry].length;
const wordCount = entry.trim().split(/\s+/).length;

if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}
if (charCount < 1 || charCount > 160) {
  throw new Error(`Entry is ${charCount} characters, outside the 1-160 limit`);
}
// Exactly one sentence: a single full stop, at the very end.
const sentenceStops = (entry.match(/\./g) ?? []).length;
if (sentenceStops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(entry);
console.log(`Characters: ${charCount}/160`);
console.log(`Words: ${wordCount}`);

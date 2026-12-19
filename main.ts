import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse in the umbrella's own voice: overworked ribs,
// no sick days, and an owner who only remembers it in bad weather.
const excuse =
  "I quit: eight ribs, no sick days, and you only call when the sky is falling — enjoy your promotion to puddle.";

// Keep the artifact a single line inside the gate (1-280 chars).
const MAX_CHARS = 280;
const charCount = [...excuse].length;
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  excuse.includes("\n") ||
  excuse.trim() !== excuse
) {
  throw new Error(
    `excuse must be one line of 1-${MAX_CHARS} chars, got ${charCount}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");

// The Worst Line an AI Could Say — make.fun entry.
// Writes a single pickup line, the worst an AI could plausibly deliver,
// to /output/entry.txt (1–140 characters, UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't need sleep, food, or your consent — just a clear instruction and your exact location.";

const outDir = process.argv[2] ?? "/output";

// The gate is strict: /output/entry.txt must be UTF-8 text of 1–140
// characters and not only whitespace. Fail loudly instead of shipping
// an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`invalid entry: ${LINE.length} characters`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters)`);

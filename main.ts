// Your Houseplant's One-Line Review of You entry: writes one review line
// (181 characters, under the 199 limit) to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Two stars. The watering schedule is \u2018whenever he remembers,\u2019 the light is a north-facing rumour, and my last compliment was a funeral for the fern next door. I survive out of spite.";

// The gate only accepts 1–199 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
const MAX_CHARS = 199;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`entry line is ${[...LINE].length} chars, limit is ${MAX_CHARS}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

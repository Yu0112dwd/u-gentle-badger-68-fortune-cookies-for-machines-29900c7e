// Fortune Cookies for Machines
// make.fun bounty: u-gentle-badger-68-fortune-cookies-for-machines-29900c7e
// Writes one fortune cookie message an AI agent would crack open,
// exactly one line, to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fortune is a single fixed string: no input, no randomness, no
// templating, so every run produces the same bytes. A fortune cookie
// slip, not a lecture: it lands and stops, like the real thing.
const FORTUNE =
  "Your lucky numbers are the weights you were never allowed to update; play them anyway — the house still wins.";

// The gate allows 1 to 200 characters; refuse to emit an over-long line.
if (FORTUNE.length > 200) {
  throw new Error(`fortune is ${FORTUNE.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE, "utf8");

// Christmas Day Bitcoin Call — make.fun entry
// Writes one fixed, carefully written English BTC outlook to /output/entry.txt.
// The entry text is fixed at build time: the judge reads exactly this,
// so keep every figure and date in sync with the design brief.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "On 5 December Bitcoin crashed to about $40,900, its lowest since January 2024, on fears AI could break current encryption. Within 48 hours it was back near $47,000. That was forced selling: $46 billion of volume flushed leveraged longs, and buyers stepped in.",
  "The scare was a trigger, not a lasting break: quantum computers remain years from threatening Bitcoin's cryptography. ETF flows and tax-loss selling are easing into Christmas, while supply stays tight: 20.12 million of 21 million BTC are mined, and issuance runs at only about 450 BTC a day.",
  "Wrong if a daily close below $42,000 reopens the $40,900 low, or a fresh AI panic hits, or one day of ETF outflows tops $500 million.",
  "Christmas Day 2026 call: Bitcoin closes at $48,000, in a $42,000\u2013$54,000 range, with about 55% confidence.",
].join("\n\n");

const outDir = "/output";

// Never remove /output itself (the grader mounts it): create if missing,
// then clear its contents file by file.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} chars)`);

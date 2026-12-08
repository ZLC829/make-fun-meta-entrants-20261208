// Entrants meta entry: the house reads BOUNTY.json and counts the
// distinct people who entered the bounties named there.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifest = readFileSync(join(here, "BOUNTY.json"), "utf8");
const parsed = JSON.parse(manifest) as { bounties: string[] };
if (!Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  throw new Error("BOUNTY.json must name at least one bounty");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "BOUNTY.json"), manifest);
for (const url of parsed.bounties) console.log(`entrant source: ${url}`);
console.log(`named ${parsed.bounties.length} bounties for the entrants count`);

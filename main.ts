// One-Star Earth — "fees" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the final bill adds a resort fee, a service fee, and
// a fee for the fee, none of which were mentioned at booking.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The final bill adds a resort fee, a service fee, and a fee for the fee, none of which were mentioned at booking. One star; the bill was the most surprising part of the trip.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);

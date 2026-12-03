// One-Star Earth — an alien's verdict.
// One-star review: the bed is a plank with a sheet on it, and the
// pillows are bricks wrapped for the occasion — a mattress
// complaint, not a queue complaint. The reviewer slept on
// the floor instead, and the floor was an upgrade.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entryText =
  "The mattress is a plank with a sheet on it, and the pillows are bricks that have been wrapped for the occasion. One star; I slept on the floor and the floor was an upgrade.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "";
const scriptDir = dirname(fileURLToPath(import.meta.url));
const resolvedOutDir = outDir ? outDir : join(scriptDir, "out");
const entryFileName = "entry.txt";
const entryPath = join(resolvedOutDir, entryFileName);

mkdirSync(resolvedOutDir, { recursive: true });
writeFileSync(entryPath, entryText);

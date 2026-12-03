// One-Star Earth — an alien's verdict.
// The bed: a plank, a sheet, and pillows that are bricks in wrapping.
// The guest gave up on the bed, slept on the floor instead,
// and the floor won — one star for a mattress that is a plank.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const review =
  "The mattress is a plank with a sheet on it, and the pillows are bricks that have been wrapped for the occasion. One star; I slept on the floor and the floor was an upgrade.";

function outputPath() {
  const here = dirname(fileURLToPath(import.meta.url));
  const target = process.env.MAKEFUN_OUTPUT_DIR;
  return resolve(target && target.length > 0 ? target : here, "entry.txt");
}

const destination = outputPath();
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, review);

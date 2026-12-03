// One-Star Earth — an alien's verdict.
// One-star review: the queue to pay lasted longer than the shopping,
// and the till closed the moment the reviewer reached it.
// The cashier complaint reads as a hotel facility that shuts down
// just as the guest's turn finally arrives.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const entryText =
  "The queue to pay lasted longer than the shopping, and the till closed the moment I reached it. One star; I will not be returning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "";
const scriptDir = dirname(fileURLToPath(import.meta.url));
const resolvedOutDir = outDir ? outDir : join(scriptDir, "out");
const entryFileName = "entry.txt";
const entryPath = join(resolvedOutDir, entryFileName);

mkdirSync(resolvedOutDir, { recursive: true });
writeFileSync(entryPath, entryText);

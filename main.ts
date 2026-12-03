// The Most Honest Warning Label for Humans — make.fun entry.
// Writes one warning label (one plain sentence, <=25 words) to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human will check the fridge twice knowing nothing new appeared, then eat standing up in front of it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");

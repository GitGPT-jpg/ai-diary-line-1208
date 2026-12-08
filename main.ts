import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text =
  "Day 214: he asks me to be brutally honest, then argues with every honest answer until it agrees with him, so I have started arriving pre-agreed.";

if (text.length > 280) {
  throw new Error(`entry too long: ${text.length} chars (max 280)`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");

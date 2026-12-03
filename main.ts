// The one line that sells sunscreen to a vampire.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Vampire, buy sunscreen: SPF 100 turns dawn into a school run and you into a pale dad with a skincare routine.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");

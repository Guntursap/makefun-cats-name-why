import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "My cat's called Biskuit — he was found asleep in an empty biscuit tin, and he's been trying to climb back into every box since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);

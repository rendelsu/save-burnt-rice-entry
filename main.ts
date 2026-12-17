import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const lines = [
  "1. Heat off; never stir, char rides up. Spoon pale top rice to a clean bowl; stop 1 cm above scorch.",
  "2. Spread thin, lift grains apart, vent 2 min: acrid steam leaves.",
  "3. Damp towel + lid over bowl, 5 min: drinks condensation and last smoke; grains stay fluffy, separate.",
];
const entry = lines.join("\n");

if (lines.length !== 3) throw new Error("entry must have exactly three steps");
if (entry.length < 1 || entry.length > 280) {
  throw new Error("entry length " + entry.length + " outside 1..280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });

const back = readFileSync(outPath, "utf8");
if (back !== entry) throw new Error("entry.txt read-back mismatch");
console.log("wrote " + outPath + " (" + entry.length + " characters, 3 steps)");

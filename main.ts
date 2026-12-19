import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "At midnight the fridge doesn't judge your choices, it just lights them.";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

try {
  writeEntry("/output");
} catch {
  writeEntry(join(process.cwd(), "output"));
}
console.log(line);

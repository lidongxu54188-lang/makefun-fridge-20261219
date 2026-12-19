import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line entry: the fridge at midnight.
const entryLine =
  "At midnight the fridge doesn't judge your choices, it just lights them.";

function saveEntry(directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), entryLine + "\n", "utf8");
}

try {
  saveEntry("/output");
} catch {
  saveEntry(join(process.cwd(), "output"));
}

console.log(entryLine);

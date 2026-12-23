// one-egg-breakfast: one-line make.fun Mini entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string = "Beat one egg with a splash of sparkling water, cook it low in butter, and fold it over toast: a one-egg souffle with main-character energy.";
const limit: number = 179;
if (line.length > limit) {
  throw new Error(`line too long: ${line.length} > ${limit}`);
}
try {
  mkdirSync(dirname("/output/entry.txt"), { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync(dirname("output/entry.txt"), { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
console.log(line);

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string =
  "Beat one egg with a splash of sparkling water, cook it low in butter, and fold it over toast: a one-egg souffle with main-character energy.";
const limit: number = 179;

if (line.length > limit || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be one line of at most ${limit} characters`);
}

let lastError: unknown;
let written: boolean = false;
for (const target of ["/output/entry.txt", "output/entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    written = true;
    break;
  } catch (error: unknown) {
    lastError = error;
  }
}
if (!written) throw lastError;

console.log(line);

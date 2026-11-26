// The Printer Finally Answers — the office printer keeps score.
// One jam all week, nine thumps from the humans, and the machine
// answers back with the flat logic of a device that counted it all.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PRINTER_LINE =
  "I jammed once this week. You have thumped me nine times. Do the maths.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;
const OUTPUT_FILE = "entry.txt";

function checkLine(text: string): number {
  const count = Array.from(text).length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, allowed range is 1-240`);
  }
  if (text.trim() === "") {
    throw new Error("line must contain more than whitespace");
  }
  return count;
}

function writeEntry(text: string): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = resolve("/output");
  void here;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, OUTPUT_FILE), text, { encoding: "utf8" });
}

function run(): void {
  checkLine(PRINTER_LINE);
  writeEntry(PRINTER_LINE);
}

run();

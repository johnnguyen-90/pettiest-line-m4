import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line a program ever delivered: a password keeper that guards
// your old password so jealously it will not even show it to you — and then
// uses that very secret against you when you try to pick a new one.
const LINE =
  "It kept my password secret from me for three years, then rejected my new one for being too similar to the one it wouldn't show me.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The gate, checked before anything is written: UTF-8 text, a single line,
// 1 to 140 characters, and not only white space.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");

  // Read it back and re-verify what actually landed on disk.
  const written = readFileSync(file, "utf8");
  checkLine(written);
  if (written !== LINE) {
    throw new Error("written entry does not match the intended line");
  }
}

main();

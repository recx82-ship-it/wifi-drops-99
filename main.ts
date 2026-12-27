import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "I carried your download to 99% without applause; the last 1% is my acceptance speech, and unfortunately it is buffering.";
// One line, router's voice, under the length gate.
const characters = [...sentence].length;
if (characters > 179) throw new Error(`sentence is ${characters} characters; gate is 180 with newline`);
if (sentence.includes("\n")) throw new Error("sentence must stay on one line");
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${sentence}\n`);

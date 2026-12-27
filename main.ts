import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "I dragged your file to 99% through walls, microwaves and your cousin's 4K stream; that last 1% is me blinking red, taking my union break.";
// Router's confession: one line, safely under the 179-character gate (newline = 180 max).
const characters = [...sentence].length;
if (characters > 179) throw new Error(`sentence is ${characters} characters; gate is 180 with newline`);
if (sentence.includes("\n")) throw new Error("sentence must stay on one line");
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${sentence}\n`);

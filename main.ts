import * as fs from "node:fs";
import * as path from "node:path";

// The Moon Finally Answers Back: one line, 1-240 characters, in the voice
// of the Moon replying at last to the wishes, howls and late-night promises
// of everyone staring up at it.
const entry =
  "You howled at me, wished on me, promised me forever at 2 a.m., then ghosted her by Tuesday. I am the Moon, kid, not your therapist.";

// Self-check against the competition gate before writing: the entry must be
// one non-empty line of 1-240 code points. Fail loudly instead of writing
// an invalid entry.
const MAX_CODE_POINTS = 240;

function validateEntry(text: string): number {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `entry must be 1-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
  return codePoints;
}

function main(): void {
  validateEntry(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
}

main();

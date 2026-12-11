import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Line: The Moon's Review of Earth. This program writes the entry's single
// line to /output/entry.txt, where the competition's gate and judge read it.
const LINE =
  "Four billion years of pulling your tides, and the one species that finally stared back mostly asks me about its love life. Four stars.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// The gate accepts at most 140 characters; refuse to write anything outside
// it, so an accidental edit can never produce an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `line is ${charCount} characters, outside the 1-${MAX_CHARS} gate limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Read back what was written: a mismatch means the entry on disk is not the
// line above, so fail here instead of letting the gate read a bad file.
if (readFileSync(OUTPUT_PATH, "utf8") !== LINE) {
  throw new Error("written entry does not match the line");
}

console.log(LINE);

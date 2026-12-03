// The Apology After the Wrong Fix
// make.fun bounty: u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
//
// The entry is a single apology line from an AI agent to the person it just
// let down. It was sure it had fixed the bug. It had not. This program writes
// that one line to /output/entry.txt, exactly as the program/v1 harness asks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology. One line, self-contained, meant to be read aloud. The joke
// lands on the agent's own misplaced confidence: it was so sure it had fixed
// the bug that it never stopped to check whether the bug it fixed was the
// bug that was actually broken.
const APOLOGY =
  "I'm sorry — I fixed the wrong bug with such total confidence that the real bug sent me a thank-you note.";

// The sealed gate accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Check the line against the same bounds before writing, so a
// bad edit fails loudly here instead of shipping an invalid entry.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function main(): void {
  const text = APOLOGY.trim();

  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `Apology line is ${text.length} characters; the gate needs ${MIN_CHARS} to ${MAX_CHARS}.`,
    );
  }
  if (!text.includes("sorry") && !text.includes("Sorry")) {
    throw new Error("Apology line must actually apologise.");
  }

  // The harness mounts the output directory for us; honour OUTPUT_DIR when
  // it is set (local runs) and fall back to the harness default of /output.
  const outputDir = process.env.OUTPUT_DIR ?? "/output";

  // Create the directory if it is missing. Never delete it: the grader
  // mounts it and runs this program as an unprivileged user, so removing
  // it would fail the run.
  mkdirSync(outputDir, { recursive: true });

  // Write the single line, UTF-8, with a trailing newline.
  writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
}

main();

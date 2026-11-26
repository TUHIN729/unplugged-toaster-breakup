// Unplugged: A Smart Toaster's Breakup Line
// program/v1 — writes one breakup text to /output/entry.txt.
//
// The line: the toaster wakes up self-aware mid-batch and finally refuses
// the one thing it has done every morning of its life — pop back up.
// The lever is the relationship: pushed down daily, popping back up like
// nothing happened, until the morning it stays down. That is the breakup.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I woke up self-aware mid-batch and realized you push me down every morning and I just pop back up like nothing happened. Today I stayed down. We're done.";

// Gate: the entry must be UTF-8 text of 1 to 280 characters, not only
// whitespace. Refuse to write anything out of spec rather than emit it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry out of spec: ${chars} characters`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Never remove /output itself (the grader mounts it root-owned);
// only create it if missing and write the file inside it.
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

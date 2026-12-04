// Funniest Late Excuse: One Sentence, Judged — make.fun entry
// (u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
// Writes one sentence: the funniest excuse for arriving late to a meeting.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters, not only
// white space, a single sentence. This entry is 118 characters — inside the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — I was held up by a goose that had legally adopted the crosswalk and refused to sign the release form.";

// Gate guard: the sealed scorer only accepts 1–199 characters of UTF-8 text,
// not only white space, in a single sentence. Refuse to write an entry that
// would fail the gate instead of shipping a silently invalid file.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`Entry is ${chars} characters, outside the 1–199 gate`);
}
if (!ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("Entry must be a single non-blank line");
}
// Exactly one sentence: one terminal period, at the end, and no other
// sentence-ending punctuation inside the line.
const terminals = (ENTRY.match(/[.!?]/g) ?? []).length;
if (terminals !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${chars} characters to entry.txt`);

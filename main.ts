// make.fun entry: Standup Alibi Sprint
// Writes a single-sentence excuse for missing the morning standup.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology: own it up front.
const APOLOGY = "Sorry I missed standup — ";
// The escalation: the alarm clock has finally organised.
const WALKOUT = "my alarm staged a walkout after 9,412 consecutive unpaid mornings, ";
// The kicker: it didn't leave empty-handed.
const SEVERANCE = "and it took the snooze button as severance.";

const ENTRY = APOLOGY + WALKOUT + SEVERANCE;

// Spec limits, counted in Unicode code points (so "—" counts once).
const MIN_CHARS = 1;
const MAX_CHARS = 180;

// Every character that can end a line: LF, VT, FF, CR, NEL, LS, PS.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/u;

/** Throws if `text` breaks any rule of the one-sentence spec. */
function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() === "") {
    throw new Error("entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

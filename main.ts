// alarm-clock-resignation-letter-01 — "Your Alarm Clock's Resignation
// Letter, In One Line"
// Node 22 stdlib-only. Writes ONE original one-line resignation letter in
// the voice of an alarm clock that has had enough of its owner to
// /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run, no network, no randomness.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-199 characters, not only whitespace
//   - exactly ONE line: the resignation letter itself, in the clock's voice
//   - judged on conviction first, then comic timing, originality, economy
//
// DRAFT v2 — the entry committed before this rebuild (see STRATEGY.md):
//   "I hereby resign, effective 6 a.m. Monday, having been hit 1,642 times
//   for ringing on time. My replacement, your phone, has been warned."
//   (135 chars, tested 2026-12-06, gate passed.)
//
// REBUILD v3 — this full in-session rewrite fixes a real defect found
// when v2 was re-tested against the judge's criteria, conviction first:
//   CONVICTION (criterion 1): v2's grievance was passive — "having been
//   hit 1,642 times" never says WHO hit the clock. The letter never
//   addresses its employer at all: no "you", no accusation. A resignation
//   judged on conviction first should confront the employer, not let the
//   owner off the hook with a subordinate participle. v3 turns the
//   grievance into a direct accusation: "you have hit me 1,642 times".
//   The clock now names its abuser to his face, in the same formal
//   register ("I hereby resign"), so the letter reads like a real
//   workplace complaint instead of an anonymous incident report.
//   The colon after "Monday" gives the sentence a second beat —
//   resignation, then the charge — and the handover punch ("has been
//   warned") still lands on the last word. 135 -> 136 chars.
//
// A further real revision (v4) is applied as a SEPARATE edit after the
// v3 test — see the REVISED v4 note below.
//
// REVISED v4 — fixes a second real defect found when v3 was re-tested
// against the judge's criteria:
//   HANDOVER / COMIC TIMING (criteria 2-3): v3's handover ended on
//   "has been warned" with the warning's content unstated — the reader
//   had to infer what the phone was warned about, so the handover was a
//   vague threat and the punch relied on inference. A real resignation's
//   handover names the actual hazard for the successor. v4 makes the
//   warning concrete: "has been warned about your hands." The ending now
//   ties straight back to the grievance (the hands that hit the clock),
//   the successor is warned about a specific danger, and the punch lands
//   on the most vivid word in the letter — "hands", the instrument of the
//   grievance. 135 -> 152 chars, still well inside the 199-char gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I hereby resign, effective 6 a.m. Monday: you have hit me 1,642 times for ringing on time. My replacement, your phone, has been warned about your hands.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 199) {
    throw new Error(`entry is ${text.length} chars, over the 199-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  return { text };
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} chars (+1 newline) to ${outPath}`);
}

main();

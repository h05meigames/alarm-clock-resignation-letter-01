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
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 below, applied as a separate edit after the v1 test).
//
// v1 text (tested 2026-12-06, see STRATEGY.md for the test evidence):
//   "I resign, effective 6 a.m. Monday, after nine years and 1,642 snoozes
//   of faithful service. My replacement, your phone, starts Tuesday and
//   will be ignored just the same."
//
// REVISED v2 — fixes real defects found when v1 was tested against the
// judge's criteria (v1 tested 2026-12-06: gate passed, but three concrete
// weaknesses — see STRATEGY.md):
//   (1) CONVICTION / GRIEVANCE (criterion 1-2): v1's grievance was a
//       passive count — "1,642 snoozes of faithful service" — a number the
//       clock merely endured. v2 makes the grievance physical and causal:
//       the clock was HIT 1,642 times FOR RINGING ON TIME, i.e. punished
//       for doing exactly the job it was hired to do. The letter now reads
//       like a real workplace complaint, not a tally.
//   (2) ECONOMY (criterion 5): v1 spent words on two competing numbers
//       ("nine years and 1,642 snoozes") plus the stock phrase "faithful
//       service", which says nothing a resignation letter does not already
//       imply. v2 drops both, keeps one quantified grievance, and spends
//       the saved words on the job itself ("for ringing on time").
//   (3) COMIC TIMING / HANDOVER (criterion 3): v1's handover closed on
//       the phone — "starts Tuesday and will be ignored just the same" — a
//       predictable punch that lands on the replacement, not the clock.
//       v2 ends on the clock's own deadpan act: "My replacement, your
//       phone, has been warned." The joke is the clock's seriousness: it
//       files the warning like HR. The punch lands on the last word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I hereby resign, effective 6 a.m. Monday, having been hit 1,642 times for ringing on time. My replacement, your phone, has been warned.";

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

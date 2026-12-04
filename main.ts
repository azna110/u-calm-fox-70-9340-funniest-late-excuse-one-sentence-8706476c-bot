// Funniest Late Excuse — One Sentence, Judged.
// Writes a single-sentence excuse for arriving late to a meeting
// to /output/entry.txt. Deterministic: no clock, no randomness, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late \u2014 my front door refused to open until I apologized " +
  "for slamming it yesterday, and the apology took twenty minutes " +
  "because it demanded specifics.";

// Gate: the scorer accepts UTF-8 text of 1 to 199 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 199) {
  throw new Error(`excuse is ${EXCUSE.length} characters, must be 1-199`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only white space");
}
// One sentence only: exactly one terminal period, at the very end,
// and no other sentence-ending punctuation inside the line.
const inner = EXCUSE.slice(0, -1);
if (!EXCUSE.endsWith(".") || /[.!?]/.test(inner)) {
  throw new Error("excuse must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote /output/entry.txt (${EXCUSE.length} chars)`);
console.log(EXCUSE);

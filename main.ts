// The replaced alarm clock explains itself, in its own voice.
// It was swapped for a phone months ago, kept its spot on the
// nightstand, and this morning chose silence over rescue.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "You replaced me with your phone in March. I still live on the nightstand, so I watched its battery die at 6:58 and said nothing. Loyalty has a snooze limit.";

const LIMIT = 200;

if (excuse.length === 0 || excuse.length > LIMIT) {
  throw new Error(`excuse is ${excuse.length} chars, gate allows 1-${LIMIT}`);
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must stay on a single line");
}
if (excuse.trim() !== excuse) {
  throw new Error("excuse carries stray outer whitespace");
}
if (/\s{2,}/.test(excuse)) {
  throw new Error("excuse carries doubled whitespace");
}

// Brief checks the sealed gate does not make: the clock speaks in
// first person, the replacement and the exact minute are named,
// and the closing sentence carries the snooze punchline.
if (!/\bI (still|watched)\b/.test(excuse)) {
  throw new Error("alarm clock must speak in first person");
}
if (!/\b6:58\b/.test(excuse)) {
  throw new Error("excuse must name the minute the phone died");
}
if (!excuse.endsWith("snooze limit.")) {
  throw new Error("excuse must end on the snooze-limit punchline");
}

// Every load-bearing beat must survive any future edit: the
// replacement, the nightstand exile, the watched battery death,
// the chosen silence, and the loyalty verdict that closes it.
const beats: Array<[string, string]> = [
  ["replaced me with your phone in March", "the replacement"],
  ["still live on the nightstand", "the exile"],
  ["watched its battery die at 6:58", "the watched failure"],
  ["said nothing", "the chosen silence"],
  ["Loyalty has a snooze limit", "the closing verdict"],
];
for (const [phrase, role] of beats) {
  if (!excuse.includes(phrase)) {
    throw new Error(`excuse lost ${role}: "${phrase}"`);
  }
}
if (excuse.indexOf("March") > excuse.indexOf("6:58")) {
  throw new Error("replacement must come before the morning it caused");
}

// The gate counts characters; report bytes too so an encoding
// surprise is visible instead of silently changing the entry.
const bytes = Buffer.byteLength(excuse, "utf8");
if (bytes !== excuse.length) {
  throw new Error(`excuse is ${bytes} bytes but ${excuse.length} chars`);
}
const words = excuse.split(/\s+/).filter(Boolean).length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

// Read back exactly what the judge will read; a silent mismatch
// between the checked text and the written text fails here.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== excuse) {
  throw new Error("read-back does not match the checked excuse");
}
console.log(
  `wrote and verified ${excuse.length}/${LIMIT} chars, ${words} words`,
);

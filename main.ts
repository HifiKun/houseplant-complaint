import { mkdirSync, writeFileSync } from "node:fs";

// One line a houseplant texts its owner after a week without water.
// The plant does not beg and does not explain the joke: the soil has
// cracked, the leaves have gone crispy, and the cactus — the one plant
// that never needs anything — is already writing the obituary. The
// complaint lands as a deadpan accusation with its strongest word last.
const LINE =
  "Day seven: my soil cracked, my leaves went crispy, and the cactus is already writing my obituary.";

if ([...LINE].length > 140) {
  throw new Error(`line is ${[...LINE].length} characters, over the 140 limit`);
}
if (LINE.split(/\s+/).length > 20) {
  throw new Error(`line is ${LINE.split(/\s+/).length} words, over the 20 limit`);
}
if (LINE.includes("\n") || LINE.includes("\t") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-empty line with no tabs");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

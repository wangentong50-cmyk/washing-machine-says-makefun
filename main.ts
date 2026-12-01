// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
// Writes one original single-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `You call this a load? I spin for an hour and you still leave a sock behind. I am not a magician — I am an appliance, and I am tired.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.

// One Line, 2027 — entrypoint at the repo root (program/v1, node22).
// Writes one sharp, bold prediction about Bitcoin in 2027 to /output/entry.txt.
// Stdlib only, no network, no randomness, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, Bitcoin crosses $250,000 and your barista prices coffee in satoshis, not dollars.";

// Self-check the gate before writing anything:
// 1-200 characters, a single line, not only whitespace.
// Note: /output is only ever created (mkdir recursive), never removed —
// the grader sandbox mounts /output and keeps / read-only, so deleting
// it would fail the entry before anything is written.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside the 1-200 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
} catch (err) {
  console.error("failed to write /output/entry.txt:", err);
  process.exit(1);
}

console.log(`wrote /output/entry.txt (${LINE.length} characters)`);

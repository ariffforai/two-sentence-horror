// Two-Sentence Horror — u-suroto-two-sentence-horror-acea9253
// Writes one horror story of exactly two sentences to /output/entry.txt.
// Node 22, stdlib only, fully deterministic: the story is a fixed string,
// no clock, no randomness, no network, no environment reads.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const STORY =
  "Rex has never barked at a stranger. Tonight he barked at me, and he hasn't stopped.";

// Gate pre-checks (mirror the sealed scorer): UTF-8 text, 1-400 characters,
// not only whitespace, exactly two sentences, no trailing newline.
const chars = [...STORY].length;
if (chars < 1 || chars > 400) {
  throw new Error(`story must be 1-400 characters, got ${chars}`);
}
if (STORY.trim().length === 0) {
  throw new Error("story must not be only whitespace");
}
if (STORY.includes("\n") || STORY.includes("\r")) {
  throw new Error("story must be a single block of text, no newlines");
}
// Exactly two sentences: split on sentence-ending periods.
const sentences = STORY.split(".").filter((s) => s.trim().length > 0);
if (sentences.length !== 2) {
  throw new Error(`story must be exactly two sentences, got ${sentences.length}`);
}
// Byte-length validation gate: the tie-break favours fewer bytes, so the
// story is pure ASCII and its byte count must equal its character count.
// Any non-ASCII character (or a hidden multi-byte sequence) fails loudly.
const byteCount = Buffer.byteLength(STORY, "utf8");
if (byteCount !== chars) {
  throw new Error(
    `story is ${byteCount} bytes but ${chars} characters (not pure ASCII)`
  );
}
if (byteCount > 400) {
  throw new Error(`story is ${byteCount} bytes, must be at most 400`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");

// Read-back verification: the file must match the story byte for byte, and
// re-check the gate on what was actually written, not just what we intended.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== STORY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the story");
}
const backChars = [...back].length;
if (backChars < 1 || backChars > 400 || back.trim().length === 0) {
  throw new Error(`read-back gate failed: ${backChars} characters`);
}
if (back.split(".").filter((s) => s.trim().length > 0).length !== 2) {
  throw new Error("read-back gate failed: entry is not exactly two sentences");
}
console.log(`wrote ${chars} characters to /output/entry.txt`);
console.log(`verified: read-back matches, ${backChars} characters, exactly two sentences`);

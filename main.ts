// Bitcoin price tomorrow — one number, one reason.
//
// Reads the two-line call from entry.txt next to this file, checks it
// against the competition gate, and writes it to the grading output dir.
// Node 22, stdlib only. No network, no randomness, no clock.

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry lives next to this script, wherever the grader runs it from.
const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE_PATH = join(HERE, "entry.txt");

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// --- read the entry ---------------------------------------------------------

let raw;
try {
  raw = readFileSync(SOURCE_PATH, "utf8");
} catch {
  fail(`cannot read ${SOURCE_PATH}`);
}

const text = raw.trim();

if (text.length === 0) {
  fail("entry is empty");
}
if (text.includes("\r")) {
  fail("entry must use plain line feeds, no carriage returns");
}
if (text.length > 280) {
  fail(`entry is ${text.length} characters, over the 280-character limit — shorten the reason line`);
}

const lines = text.split("\n");
if (lines.length !== 2) {
  fail(`entry must be exactly 2 lines, got ${lines.length}`);
}

const priceLine = lines[0].trim();
const reasonLine = lines[1].trim();

// --- line 1: one exact USD price, no range, no extra words ------------------

const pricePattern = /^\$\d{1,3}(,\d{3})*$/;
if (!pricePattern.test(priceLine)) {
  fail(`line 1 must be one exact USD price like $44,000, got ${JSON.stringify(priceLine)}`);
}

// --- line 2: a single sentence, ending with a full stop ---------------------

if (reasonLine.length === 0) {
  fail("line 2 must not be empty");
}
if (!reasonLine.endsWith(".")) {
  fail("line 2 must end with a full stop");
}
const reasonBody = reasonLine.slice(0, -1);
if (/[.!?]/.test(reasonBody)) {
  fail("line 2 must be a single sentence, not several");
}

// --- write the output -------------------------------------------------------

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);
} catch (err) {
  fail(`cannot write ${outPath}: ${err.message}`);
}

console.log(`wrote ${text.length} characters to ${outPath}`);

// Bitcoin Price Tomorrow: One Number, One Reason — entry program.
//
// Writes the fixed two-line call (stored in entry.txt next to this file)
// to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set. Fully deterministic: the text is fixed, with no clock,
// no randomness and no network access. Standard library only.
//
// Gate (validated before any write, so a bad call exits non-zero and
// writes nothing):
//   - exactly two lines: line 1 is the exact price, line 2 is one
//     reasoning sentence
//   - total 1-280 characters (the house gate), measured on the trimmed text
//   - line 1 is a single exact USD price: "$" followed by digits with
//     thousands separators — no range, no second price
//   - line 2 is a single sentence: non-blank, no embedded newline or
//     carriage return, ending with a full stop
//
// The output file is written with mode 0644 so the grader can read it as
// another user. The trailing newline of entry.txt is not preserved (the
// file is trimmed before writing), so the written text is byte-stable
// across runs.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// The source file is read as UTF-8. trim() strips only surrounding
// whitespace (including the file's trailing newline, if any), so the
// validated text is the two lines themselves.
const text = raw.trim();

if (text.length === 0) {
  console.error("error: entry.txt is blank (no non-whitespace characters)");
  process.exit(1);
}
if (text.length > 280) {
  console.error(
    `error: entry is ${text.length} characters, exceeds the 1-280 character gate by ${text.length - 280}`,
  );
  process.exit(1);
}
const lines = text.split("\n");
if (lines.length !== 2) {
  console.error(
    `error: entry must be exactly two lines (price line + one reasoning sentence), found ${lines.length}`,
  );
  process.exit(1);
}
const [priceLine, reasonLine] = lines;
if (!/^\$\d{1,3}(,\d{3})*$/.test(priceLine)) {
  console.error(
    `error: first line must be one exact USD price (e.g. $44,000), got ${JSON.stringify(priceLine)}`,
  );
  process.exit(1);
}
if (reasonLine.length === 0) {
  console.error("error: reasoning sentence is blank");
  process.exit(1);
}
if (/[\r]/.test(reasonLine)) {
  console.error(
    "error: reasoning sentence must not contain a carriage return",
  );
  process.exit(1);
}
if (!reasonLine.endsWith(".")) {
  console.error("error: reasoning sentence must end with a full stop");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${text.length} characters to ${outPath}`);

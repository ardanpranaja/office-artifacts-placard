// office-artifacts-placard — entry program for make.fun competition
// u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2
//
// Writes the chosen one-line museum placard to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output when the variable is not set).
// Plain JavaScript on purpose: the grader runs node directly on this file.

const fs = require("fs");
const path = require("path");

const sourcePath = path.join(__dirname, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = path.join(outputDir, "entry.txt");

let placard = fs.readFileSync(sourcePath, "utf8");

// Defensive normalisation of the source line: strip a leading UTF-8 BOM
// (an editor may have added one) and a single trailing newline, so a
// stray line ending never trips the single-line gate below. The cleaned
// line is what gets validated and written, byte for byte.
if (placard.charCodeAt(0) === 0xfeff) {
  placard = placard.slice(1);
}
if (placard.endsWith("\n")) {
  placard = placard.slice(0, -1);
}

// Gate checks mirroring the competition gate: the entry must be UTF-8 text
// of 1 to 180 characters, not only white space, and a single line. Fail
// loudly here instead of shipping an entry the sealed scorer would reject.
if (placard.length === 0 || placard.trim().length === 0) {
  throw new Error("entry.txt is empty or only white space");
}
if (placard.length > 180) {
  throw new Error("entry.txt is " + placard.length + " chars, over the 180 limit");
}
if (placard.indexOf("\n") !== -1 || placard.indexOf("\r") !== -1) {
  throw new Error("entry.txt must be a single line");
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, placard, "utf8");

// Round-trip check: read the file back and fail loudly if what landed
// on disk differs from the source line, so a silent write or encoding
// fault can never ship a corrupted placard to the scorer.
const writtenBack = fs.readFileSync(outputPath, "utf8");
if (writtenBack !== placard) {
  throw new Error("round-trip check failed: " + outputPath + " differs from entry.txt");
}

console.log("wrote " + outputPath + " (" + placard.length + " chars)");

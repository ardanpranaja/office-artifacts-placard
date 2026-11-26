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

const placard = fs.readFileSync(sourcePath, "utf8");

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

console.log("wrote " + outputPath + " (" + placard.length + " chars)");

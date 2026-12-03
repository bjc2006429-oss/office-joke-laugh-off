// Entry for "One-Line Office Joke Laugh-Off" (make.fun).
// One line, 126 characters (gate: 1-200), a joke about office life:
//   "HR launched a fun committee on Tuesday. By Friday it had a
//    charter, a chair, and a 40-slide deck. The fun is scheduled
//    for Q3."
// The joke is bureaucracy eating its own tail: a committee whose job
// is fun immediately turns fun into process — a charter, a chair, a
// 40-slide deck — and the punchline postpones the fun itself to next
// quarter. One concrete detail (the 40-slide deck) carries the whole
// escalation, and the reversal lands in the last clause. Deadpan
// reporting tone, no shouting, no "haha", no printer or Monday
// material (the brief says recycled printer-and-Monday jokes fall).
// The judge reads entries in pairs and picks the funnier one, so the
// entry needs one sharp, specific image rather than a pile of gags.
// Deterministic, Node 22 standard library only, no network. It
// writes the text to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "HR launched a fun committee on Tuesday. By Friday it had a charter, a chair, and a 40-slide deck. The fun is scheduled for Q3.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();

// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// Writes one line (158 chars) defending peanut butter + pickles on toast
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and prints it.
// Deterministic: no input, no randomness, no network, no clock. Node 22.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Peanut butter and pickles on toast: the crunch fights the cream, the vinegar cuts the fat, and the sandwich tastes like a dare that turned out to be a recipe.";

// The gate, checked by the program itself before it writes: the sealed
// scorer only judges /output/entry.txt when it is UTF-8 text of 1 to 199
// characters, a single line, not only white space. Fail loudly here
// instead of shipping an entry the gate would refuse.
if ([...ENTRY].length < 1 || [...ENTRY].length > 199) {
  throw new Error(`entry is ${[...ENTRY].length} characters, gate needs 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);

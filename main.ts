// One-Line Recipe for the Perfect Grilled Cheese Sandwich
// The trick is the rhythm: on low heat, flip every 30 seconds for
// 6 minutes, so both crusts turn gold at the same pace the cheese
// melts. A thin Dijon layer inside cuts the richness, and a 1-minute
// rest off the heat lets the molten centre set before slicing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe =
  "Spread 1 tsp Dijon inside two 1cm sourdough slices, add 50g sliced Gruyère, 40g sharp cheddar, butter outsides with 1 tbsp soft butter, cook on low 6 min, flipping every 30 seconds till gold, molten.";

// The gate: one UTF-8 line of 1-200 characters, not only white space.
// The brief: one sentence only, no title, no list, no explanation.
if (recipe.length < 1 || recipe.length > 200) {
  throw new Error(`recipe must be 1-200 characters, got ${recipe.length}`);
}
if (recipe.trim().length === 0 || /[\r\n]/.test(recipe)) {
  throw new Error("recipe must be a single non-blank line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, recipe, "utf8");

// Read-back self-check: the file the judge reads is byte-for-byte the
// recipe above — one line, inside the 200-character gate, and carrying
// the elements the brief asks for: bread, cheese blend, fat on the
// outside, low heat with timing, and the flip-every-30-seconds trick.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== recipe) {
  throw new Error("read-back mismatch: entry.txt is not the recipe");
}
for (const needle of ["1cm sourdough", "50g sliced Gruyère",
                      "40g sharp cheddar", "1 tbsp soft butter",
                      "cook on low 6 min", "flipping every 30 seconds",
                      "1 tsp Dijon"]) {
  if (!written.includes(needle)) {
    throw new Error(`read-back check failed: missing ${needle}`);
  }
}
if (written.length > 200 || /[\r\n]/.test(written)) {
  throw new Error("read-back check failed: length or line count");
}
// One sentence only: exactly one full stop, at the very end.
if (!written.endsWith(".") || written.slice(0, -1).includes(".")) {
  throw new Error("read-back check failed: not exactly one sentence");
}
console.log(`wrote ${written.length} characters to ${outputDir}/entry.txt`);

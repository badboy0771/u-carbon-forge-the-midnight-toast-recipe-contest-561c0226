// The Midnight Toast Recipe Contest — entry program (program/v1, Node 22).
// Writes one original toast recipe (1 slice, 4 pantry ingredients) to
// /output/entry.txt. No network, no secrets, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The recipe, trimmed to fit the gate (1-600 chars) while staying vivid:
// the twist is brown butter — butter cooked past melting until it smells
// like toasted hazelnuts — sweetened with honey, warmed with chilli,
// and finished with flaky salt that pops against the crackling crust.
const RECIPE = [
  "Midnight Hot-Honey Brown-Butter Toast",
  "",
  "Toast one thick slice of white bread deep golden, crust crackling.",
  "While it toasts, melt 1 tablespoon salted butter in a small pan until it foams",
  "and turns nutty-brown, smelling of toasted hazelnuts — about 90 seconds.",
  "Off the heat, stir in 1 teaspoon honey and a pinch of chilli flakes,",
  "then spoon the amber butter over the hot toast so it sinks in.",
  "Finish with flaky sea salt. Sweet, salty, warm — a slow chilli glow at the",
  "back of your throat. Eat it warm, standing in the kitchen.",
  "",
  "Ingredients (4): salted butter, honey, chilli flakes, flaky sea salt.",
].join("\n");

// Gate check, mirroring the sealed scorer: UTF-8 text, 1-600 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 600) {
  throw new Error(`Recipe is ${chars} chars, outside the 1-600 gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("Recipe is only whitespace");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(RECIPE)) {
  throw new Error("Recipe contains control characters");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");

// Read it back and confirm the file on disk is byte-identical to the recipe.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== RECIPE) {
  throw new Error("Round-trip mismatch: entry.txt differs from the recipe");
}
console.log(`Wrote ${outPath} (${chars} chars, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`);

// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. Deterministic: no network, no clock, no randomness —
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The recipe, trimmed to fit the 1-1000 character gate.
// Proportions for strong flour: 11 g yeast (1.1%), 16 g salt (1.6%),
// 100 g sugar (10%), 420 ml milk + 3 eggs (~55% hydration), 70 g butter.
const RECIPE = `THE 1 KG DONUT — bakery-soft, golden, never greasy

Dough: 1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 16 g salt, 3 eggs, 420 ml milk, 70 g butter, 1 tsp vanilla.

Mix dry, add eggs, milk, vanilla; stir until smooth. Rest 20 min — strong flour must relax, or the dough fights you.

Knead 10 min, work in the butter, knead 8 min more until it stretches thin without tearing — the windowpane test.

Proof 60-90 min at 28 °C until doubled. Roll 1.5 cm, cut rings, proof 30 min at 28 °C until puffy.

Fry 175-180 °C, 60-90 seconds a side, until golden. Drain on a rack.

Finish two ways: Vanilla glaze — 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla, dip it warm. Cinnamon sugar — 100 g sugar, 2 tsp cinnamon; brush with butter, then roll.

Three saves: 1) Oil below 175 °C soaks in — hold 175-180 °C, fry in small batches. 2) Poke it: slow spring-back means ready, a collapse means over-proofed. 3) Strong flour stales fast — eat today, or seal airtight and warm 10 s in the microwave.`;

// Self-check the gate before writing: UTF-8 text, 1-1000 chars, not blank.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${RECIPE.length} chars, outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);

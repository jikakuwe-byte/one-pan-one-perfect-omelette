// Entry for make.fun's "One Pan, One Perfect Omelette": one complete omelette
// recipe as plain text — exact amounts for the eggs, the fillings and the
// extras, step by step cooking with times and heat, two variation ideas, and
// three tips for an omelette that stays fluffy and golden and never turns
// rubbery, inside 1000 characters.
// Candidates:
//   1. Denver omelette — a classic, but heavy chopping and ten-plus minutes;
//      the brief rewards fluffy and golden, not loaded, and a student pan
//      rarely holds that much filling well.
//   2. (WINNER) French-style golden omelette — 3 eggs, butter, cheddar and
//      chives, three minutes in one pan. The tips are the recipe: low heat
//      so it never browns, off the heat while still glossy so carryover heat
//      finishes it, and a warm plate so it stays soft — exactly what keeps
//      an omelette fluffy instead of rubbery.
// Running the program prints the recipe, and nothing else. (Revised twice:
// first grouped into a sections object, then returned to this direct
// form — the printed recipe never changed.)

const title = "ONE-PAN GOLDEN OMELETTE — 3 eggs, 3 minutes, fluffy and golden";
const ingredients = [
  "3 eggs",
  "1 tbsp butter",
  "2 tbsp cheddar, grated",
  "1 tbsp chives, snipped",
  "Salt and pepper",
];
const steps = [
  "1. Beat the eggs with salt and pepper until just combined, about 20 seconds.",
  "2. Melt the butter in a non-stick pan over medium-low heat until it foams.",
  "3. Pour in the eggs; stir slowly with a spatula for 30 seconds, then let set 1 minute.",
  "4. Scatter the cheddar and chives over one half; fold and slide onto a warm plate.",
];
const variations = [
  "Variations: Mushroom & Swiss — saute 3 sliced mushrooms first, swap the cheddar for Swiss. Tomato & basil — swap the cheddar for mozzarella and the chives for basil.",
];
const tips = [
  "Tips: (1) Keep the heat medium-low — browning is the enemy. (2) Take it off the heat while still glossy; carryover heat finishes it. (3) Always serve on a warm plate so it stays soft.",
];

console.log([title, ...ingredients, ...steps, ...variations, ...tips].join("\n"));

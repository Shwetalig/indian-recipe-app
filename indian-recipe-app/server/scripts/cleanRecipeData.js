const fs = require("fs");
const path = require("path");

// Load original JSON
const raw = fs.readFileSync(path.join(__dirname, "../data/raw_recipes.json"), "utf-8");
const original = JSON.parse(raw);

// Clean and map fields
const cleaned = original.map((r) => ({
  title: r.RecipeName?.trim(),
  ingredients: r["Cleaned-Ingredients"]
    ?.split(",")
    .map((i) => i.trim().toLowerCase())
    .filter(Boolean),
  instructions: r.Instructions?.trim()
}));

// Save cleaned file
fs.writeFileSync(
  path.join(__dirname, "../data/recipes.json"),
  JSON.stringify(cleaned, null, 2),
  "utf-8"
);

console.log(`✅ Cleaned ${cleaned.length} recipes and saved to recipes.json`);

const fs = require("fs");
const path = require("path");

// Load original
const inputPath = path.join(__dirname, "../data/recipes.json");
const outputPath = path.join(__dirname, "../data/recipes_cleaned.json");

const raw = fs.readFileSync(inputPath, "utf-8");
const recipes = JSON.parse(raw);

function splitIntoBullets(instructionText) {
  return instructionText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => `• ${s}`);
}

const cleaned = recipes.map((r) => ({
  ...r,
  instructions: splitIntoBullets(r.instructions).join("\n")
}));

fs.writeFileSync(outputPath, JSON.stringify(cleaned, null, 2));
console.log(`✅ Cleaned instructions and saved to: ${outputPath}`);

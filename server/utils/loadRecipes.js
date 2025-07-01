const fs = require("fs");
const path = require("path");

function loadRecipes() {
  const filePath = path.join(__dirname, "../data/recipes.json");
  const raw = fs.readFileSync(filePath);
  const recipes = JSON.parse(raw);
  return recipes;
}

module.exports = loadRecipes;

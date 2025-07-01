const express = require("express");
const router = express.Router();
const loadRecipes = require("../utils/loadRecipes");

// Utility: Match score (0–100%)
function getMatchScore(pantry, recipeIngredients) {
  const matchCount = recipeIngredients.filter((item) =>
    pantry.includes(item)
  ).length;
  return (matchCount / recipeIngredients.length) * 100;
}

router.post("/", (req, res) => {
  try {
    const pantry = req.body.pantry.map((i) => i.toLowerCase());
    console.log("✅ Match route hit. Pantry:", pantry);
    const allRecipes = loadRecipes();

    const matches = allRecipes
      .map((recipe) => {
        const recipeIngredients = Array.isArray(recipe.ingredients)
          ? recipe.ingredients.map((i) => i.toLowerCase())
          : [];

        const score = getMatchScore(pantry, recipeIngredients);

        // 🐛 Debug output
        if (score > 0) {
          console.log(
            `🔍 Recipe: ${recipe.title}, Score: ${score.toFixed(1)}%`
          );
        }

        return { ...recipe, score };
      })
      .filter((r) => r.score >= 30)
      .sort((a, b) => b.score - a.score);

    return res.json(matches);
  } catch (error) {
    console.error("Match route error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;

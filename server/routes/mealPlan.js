const express = require("express");
const router = express.Router();
const Pantry = require("../models/PantryItem");
const Favorite = require("../models/Favorite");
const recipeData = require("../data/recipes.json"); 
// Assuming this is your static recipe DB
const MealPlan = require('../models/MealPlan');

// Utility to get weekday names
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// Utility to randomly pick up to 7 recipes
function pickSevenRandom(recipes) {
  const shuffled = [...recipes].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 7).map((recipe, idx) => ({
    day: WEEKDAYS[idx],
    recipe
  }));
}

router.post("/", async (req, res) => {
  const { source } = req.body;

  try {
    let recipes = [];

    if (source === "favorites") {
      const favorites = await Favorite.find();
      recipes = favorites.map(f => ({
        title: f.title,
        ingredients: f.ingredients,
        instructions: f.instructions,
        "image-url": f.imageUrl || null,
      }));
    } else if (source === "pantry") {
      const pantryItems = await Pantry.find();
      const pantryNames = pantryItems.map(p => p.name.toLowerCase());

      // Match logic reused (simplified for now)
      recipes = recipeData
        .map(r => {
          const ingredients = r.ingredients.map(i => i.toLowerCase());
          const matches = ingredients.filter(i => pantryNames.includes(i)).length;
          const score = (matches / ingredients.length) * 100;
          return { ...r, score };
        })
        .filter(r => r.score >= 30) // basic threshold
        .sort((a, b) => b.score - a.score);
    } else {
      return res.status(400).json({ error: "Invalid source: pantry or favorites expected." });
    }

    if (recipes.length === 0) {
      return res.status(404).json({ error: "No recipes found for meal plan." });
    }

    const mealPlan = pickSevenRandom(recipes);
    res.json(mealPlan);
  } catch (err) {
    console.error("Failed to generate meal plan:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Save meal plan
router.post("/save", async (req, res) => {
  try {
    const { fromDate, toDate, source, recipes } = req.body;

    if (!fromDate || !toDate || !Array.isArray(recipes)) {
      return res.status(400).json({ error: "Missing required fields." });
    }

    const plan = new MealPlan({ fromDate, toDate, source, recipes });
    await plan.save();

    res.json({ message: "Meal plan saved", plan });
  } catch (err) {
    console.error("Error saving meal plan:", err);
    res.status(500).json({ error: "Internal server error." });
  }
});


// Fetch all saved meal plans
router.get("/saved", async (req, res) => {
  try {
    const plans = await MealPlan.find().sort({ fromDate: -1 });
    res.json(plans);
  } catch (err) {
    console.error("Error fetching saved meal plans:", err);
    res.status(500).json({ error: "Failed to load saved plans." });
  }
});


module.exports = router;

// 📁 server/models/MealPlan.js
const mongoose = require("mongoose");

const MealPlanSchema = new mongoose.Schema({
  fromDate: {
    type: Date,
    required: true,
  },
  toDate: {
    type: Date,
    required: true,
  },
  source: {
    type: String,
    enum: ["pantry", "favorites"],
    required: true,
  },
  recipes: [
    {
      day: String,
      title: String,
      ingredients: [String],
      instructions: String,
      "image-url": String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("MealPlan", MealPlanSchema);

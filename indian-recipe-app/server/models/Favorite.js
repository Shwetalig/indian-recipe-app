const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
  title: String,
  ingredients: [String],
  instructions: String,
  imageUrl: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Favorite", FavoriteSchema);

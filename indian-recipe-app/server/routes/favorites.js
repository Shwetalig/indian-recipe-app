const express = require("express");
const router = express.Router();
const Favorite = require("../models/Favorite");

router.get("/", async (req, res) => {
  const favorites = await Favorite.find().sort({ createdAt: -1 });
  res.json(favorites);
});


router.post("/", async (req, res) => {
  const { title, ingredients, instructions, imageUrl } = req.body;

  const existing = await Favorite.findOne({ title });
  if (existing) {
    return res.status(409).json({ message: "Already saved" });
  }

  const favorite = new Favorite({
    title,
    ingredients,
    instructions,
    imageUrl: imageUrl || req.body["image-url"] || null,
  });

  await favorite.save();
  res.json(favorite);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await Favorite.findByIdAndDelete(id);
  res.json({ success: true });
});


module.exports = router;

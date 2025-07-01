const express = require("express");
const router = express.Router();
const Pantry = require("../models/PantryItem"); // ✅ This line is required

// Get all pantry items
router.get("/", async (req, res) => {
  const items = await Pantry.find();
  res.json(items);
});

// Add a pantry item
router.post("/", async (req, res) => {
  const { name } = req.body;
  const newItem = new Pantry({ name });
  await newItem.save();
  res.status(201).json(newItem);
});

// Update ingredient name
router.put("/:id", async (req, res) => {
   console.log("PUT hit:", req.params.id, req.body);
  const { name } = req.body;
  try {

    const updated = await Pantry.findByIdAndUpdate(req.params.id, { name }, { new: true });
    if (!updated) return res.status(404).json({ error: "Ingredient not found" });
    res.json(updated);
  } catch (err) {
    console.error("Update failed", err);
    res.status(500).json({ error: "Failed to update ingredient" });
  }
});


// Delete a specific pantry item
router.delete("/:id", async (req, res) => {
  await Pantry.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

// ✅ Delete all pantry items
router.delete("/", async (req, res) => {
  try {
    await Pantry.deleteMany({});
    res.status(200).json({ message: "All pantry items deleted" });
  } catch (err) {
    console.error("Failed to clear pantry", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;

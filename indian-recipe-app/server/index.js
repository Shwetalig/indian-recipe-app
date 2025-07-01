const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Dummy route for test
app.get("/", (req, res) => {
  res.send("Recipe Server Running");
});

const pantryRoutes = require("./routes/pantry");
app.use("/api/pantry", pantryRoutes);


const matchRoutes = require("./routes/match");
app.use("/api/match", matchRoutes);

const favoriteRoutes = require("./routes/favorites");
app.use("/api/favorites", favoriteRoutes);

const mealPlanRoutes = require("./routes/mealPlan");
app.use("/api/meal-plan", mealPlanRoutes);

app.post('/api/meal-plan/save', (req, res) => {
  const { fromDate, toDate, source, recipes } = req.body;
  // Save logic here (e.g., save to database)
  // For now, just send back what was received
  res.json({ success: true, data: { fromDate, toDate, source, recipes } });
});






const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/recipe-app";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch((err) => console.error("MongoDB connection error:", err));

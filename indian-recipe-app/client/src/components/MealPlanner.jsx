import React, { useState, useEffect } from "react";
import axios from "axios";

const MealPlanner = () => {
  const [source, setSource] = useState("pantry");
  const [plan, setPlan] = useState([]);
  const [savedPlans, setSavedPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    fetchSavedPlans();
  }, []);

  const fetchSavedPlans = async () => {
    try {
      const res = await axios.get("/api/meal-plan/saved");
      setSavedPlans(res.data);
    } catch (err) {
      console.error("Failed to fetch saved plans", err);
    }
  };

  const fetchMealPlan = async () => {
    setLoading(true);
    setError("");
    setPlan([]);
    setSelectedPlan(null);

    try {
      const res = await axios.post("/api/meal-plan", { source });
      setPlan(res.data);
    } catch (err) {
      console.error("Meal plan fetch failed", err);
      setError("❌ Could not generate meal plan.");
    }

    setLoading(false);
  };

  const saveCurrentPlan = async () => {
    if (!fromDate || !toDate || plan.length === 0) {
      alert("❌ Please generate a plan and select From/To dates.");
      return;
    }

    try {
      const payload = {
        fromDate,
        toDate,
        source,
        recipes: plan,
      };

      await axios.post("/api/meal-plan/save", payload);
      alert("✅ Meal plan saved successfully!");
      fetchSavedPlans();
    } catch (err) {
      console.error("Failed to save meal plan", err);
      alert("❌ Failed to save meal plan.");
    }
  };

  const currentPlan = selectedPlan ? selectedPlan.plan || selectedPlan.recipes : plan;

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📅 Weekly Meal Planner</h2>

      {/* Saved Plans First */}
      {savedPlans.length > 0 && (
        <div className="mb-6">
          <label className="font-medium text-gray-700">🗓 View Saved Plan:</label>
          <select
            onChange={(e) => {
              const plan = savedPlans.find((p) => p._id === e.target.value);
              setSelectedPlan(plan || null);
              setPlan([]); // clear current draft plan
            }}
            className="border p-2 rounded ml-2"
          >
            <option value="">-- Select a saved week --</option>
            {savedPlans.map((plan) => (
              <option key={plan._id} value={plan._id}>
                {new Date(plan.fromDate).toLocaleDateString()} → {new Date(plan.toDate).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Source + Generate */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
        <label className="font-medium text-gray-700">Source:</label>
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="border p-2 rounded w-full md:w-auto"
        >
          <option value="pantry">Pantry</option>
          <option value="favorites">Favorites</option>
        </select>
        <button
          onClick={fetchMealPlan}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          🔄 Generate New Plan
        </button>
      </div>

      {/* Save New Plan */}
      {plan.length > 0 && !selectedPlan && (
        <div className="mb-4 flex flex-col md:flex-row md:items-center gap-4">
          <div>
            <label className="font-medium text-gray-700 mr-2">From:</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border p-2 rounded"
            />
          </div>
          <div>
            <label className="font-medium text-gray-700 mr-2">To:</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border p-2 rounded"
            />
          </div>
          <button
            onClick={saveCurrentPlan}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            💾 Save This Plan
          </button>
        </div>
      )}

      {/* Error + Loading */}
      {loading && <p className="text-gray-500 animate-pulse">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

{/* Plan Table */}
{currentPlan && currentPlan.length > 0 && (
  <div className="overflow-x-auto mt-6">
    <table className="min-w-full text-left border border-gray-200">
      <thead className="bg-gray-100 text-gray-700 font-medium">
        <tr>
          <th className="p-3 border">Day</th>
          <th className="p-3 border">Recipe</th>
          <th className="p-3 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {currentPlan
          .filter((item) => item && item.recipe && item.recipe.title)
          .map(({ day, recipe }, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="p-3 border font-semibold text-green-800">{day}</td>
              <td className="p-3 border">{recipe.title}</td>
              <td className="p-3 border">
                <button
                  onClick={() => setSelectedRecipe(recipe)}
                  className="text-blue-600 hover:underline"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  </div>
)}

      {/* Modal Viewer */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full relative">
            <button
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-2 right-4 text-gray-600 text-xl font-bold"
            >
              ×
            </button>
            {selectedRecipe["image-url"] && (
              <img
                src={selectedRecipe["image-url"]}
                alt={selectedRecipe.title}
                className="rounded w-full h-64 object-cover mb-4"
              />
            )}
            <h2 className="text-2xl font-bold mb-2 text-green-800">{selectedRecipe.title}</h2>
            <p className="mb-2 text-gray-600">
              <strong>Ingredients:</strong> {selectedRecipe.ingredients.join(", ")}
            </p>
            <p className="whitespace-pre-line text-gray-800">
              <strong>Steps:</strong> {selectedRecipe.instructions}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanner;

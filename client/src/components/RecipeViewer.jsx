import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

const ITEMS_PER_PAGE = 6;
const BASE = process.env.REACT_APP_API_BASE_URL || "";

function RecipeViewer({ pantry }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalRecipe, setModalRecipe] = useState(null);

  const fetchMatches = useCallback(async () => {
    if (pantry.length === 0) return;

    setLoading(true);
    try {
      const res = await axios.post(`${BASE}/api/match`, { pantry });
      setRecipes(res.data);
      setCurrentPage(1);
    } catch (err) {
      console.error("Failed to fetch recipes", err);
    }
    setLoading(false);
  }, [pantry]);

  const saveToFavorites = async (recipe) => {
    try {
      await axios.post(`${BASE}/api/favorites`, {
        title: recipe.title,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        imageUrl: recipe["image-url"] || null,
      });
      alert("✅ Saved to favorites!");
    } catch (err) {
      console.error("Error saving favorite", err);
      alert("❌ Failed to save favorite.");
    }
  };

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  const totalPages = Math.ceil(recipes.length / ITEMS_PER_PAGE);
  const paginatedRecipes = recipes.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="mt-10 px-4 sm:px-6 lg:px-12 max-w-screen-xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
        🍽️ Matching Recipes ({recipes.length})
      </h2>

      {loading ? (
        <div className="text-center text-gray-500 mt-6 animate-pulse">
          🔄 Finding recipes based on your pantry...
        </div>
      ) : recipes.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedRecipes.map((r, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-md transition-all duration-200 p-5 flex flex-col"
              >
                {r["image-url"] && (
                  <img
                    src={r["image-url"]}
                    alt={r.title}
                    className="rounded-xl w-full h-40 object-cover mb-3"
                  />
                )}

                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold text-green-700">{r.title}</h3>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    {Math.round(r.score)}% match
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">Ingredients:</span>{" "}
                  <span className="text-gray-700">
                    {r.ingredients.join(", ")}
                  </span>
                </p>

                <p className="text-sm text-gray-700 whitespace-pre-line mb-3">
                  {r.instructions.length > 150
                    ? r.instructions.slice(0, 150) + "..."
                    : r.instructions}
                </p>

                <div className="flex justify-between mt-auto pt-2">
                  <button
                    onClick={() => setModalRecipe(r)}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View Full
                  </button>
                  <button
                    onClick={() => saveToFavorites(r)}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    ❤️ Save
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className={`px-4 py-2 rounded ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              ⬅ Prev
            </button>
            <span className="text-gray-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className={`px-4 py-2 rounded ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              Next ➡
            </button>
          </div>
        </>
      ) : (
        <div className="text-center text-gray-600 mt-6">
          <p>No matching recipes found in database.</p>
        </div>
      )}

      {modalRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-2xl w-full relative">
            <button
              onClick={() => setModalRecipe(null)}
              className="absolute top-2 right-4 text-gray-500 text-xl font-bold"
            >
              ×
            </button>
            {modalRecipe["image-url"] && (
              <img
                src={modalRecipe["image-url"]}
                alt={modalRecipe.title}
                className="rounded w-full h-64 object-cover mb-4"
              />
            )}
            <h2 className="text-2xl font-bold mb-2 text-green-800">
              {modalRecipe.title}
            </h2>
            <p className="mb-2 text-gray-600">
              <strong>Ingredients:</strong> {modalRecipe.ingredients.join(", ")}
            </p>
            <p className="whitespace-pre-line text-gray-800">
              <strong>Steps:</strong>
              {modalRecipe.instructions}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecipeViewer;

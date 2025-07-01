import React, { useEffect, useState } from "react";
import axios from "axios";



function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  useEffect(() => {
    axios.get("/api/favorites")
      .then(res => setFavorites(res.data))
      .catch(err => console.error("Failed to load favorites", err));
  }, []);


  const deleteFavorite = async (id) => {
  if (!window.confirm("Are you sure you want to delete this recipe?")) return;

  try {
    await axios.delete(`/api/favorites/${id}`);
    setFavorites((prev) => prev.filter((r) => r._id !== id));
  } catch (err) {
    console.error("Error deleting favorite", err);
    alert("❌ Failed to delete recipe.");
  }
};

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 py-10">
      <h1 className="text-3xl font-bold text-center mb-6 text-green-700">❤️ My Favorite Recipes</h1>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">No saved recipes yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((r, idx) => (
            <div key={idx} className="bg-white rounded-xl border shadow p-4">
              {r.imageUrl && (
                <img
                  src={r.imageUrl}
                  alt={r.title}
                  className="w-full h-40 object-cover rounded mb-3"
                />
              )}
              <h3 className="text-lg font-bold text-green-800 mb-1">{r.title}</h3>
              <p className="text-sm text-gray-700 mb-2">
                <strong>Ingredients:</strong> {r.ingredients.join(", ")}
              </p>
              <p className="text-sm text-gray-800 whitespace-pre-line">
                {r.instructions.slice(0, 150)}...
              </p>
              <button
  onClick={() => deleteFavorite(r._id)}
  className="mt-3 inline-block text-sm text-red-600 hover:text-red-800"
>
  🗑 Remove
</button>

            </div>
            
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import RecipeViewer from "./RecipeViewer";

function PantryManager() {
  const [ingredients, setIngredients] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const fetchIngredients = async () => {
    try {
      const res = await axios.get("/api/pantry");
      setIngredients(res.data);
    } catch (err) {
      console.error("Failed to fetch pantry", err);
    }
  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  const addIngredient = async () => {
    if (!input.trim()) return;
    await axios.post("/api/pantry", { name: input });
    setInput("");
    fetchIngredients();
  };

  const removeIngredient = async (id) => {
    await axios.delete(`/api/pantry/${id}`);
    fetchIngredients();
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(ingredients[index].name);
  };

  const saveEdit = async () => {
    const ingredientToUpdate = ingredients[editIndex];
    await axios.put(`/api/pantry/${ingredientToUpdate._id}`, {
      name: editValue,
    });
    setEditIndex(null);
    setEditValue("");
    fetchIngredients();
  };

  const clearAll = async () => {
    await axios.delete("/api/pantry");
    fetchIngredients();
  };

  return (
    <>
      <div className="p-6 bg-white shadow rounded max-w-xl mx-auto mt-6">
        <h2 className="text-2xl font-bold text-green-700 mb-4">🧂 Pantry Manager</h2>

        <div className="flex gap-2 mb-6">
          <input
            className="border p-2 flex-grow rounded"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter new ingredient"
          />
          <button
            onClick={addIngredient}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            ➕ Add
          </button>
        </div>

        {ingredients.length > 0 && (
          <div className="mb-4 text-right">
            <button
              onClick={clearAll}
              className="text-sm text-red-600 hover:underline"
            >
              🧹 Clear All
            </button>
          </div>
        )}

        <ul className="space-y-2">
          {ingredients.map((item, index) => (
            <li
              key={item._id}
              className="flex justify-between items-center border rounded p-2"
            >
              {editIndex === index ? (
                <>
                  <input
                    className="flex-grow border p-1 mr-2 rounded"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                  <button
                    onClick={saveEdit}
                    className="text-sm text-green-600 hover:underline"
                  >
                    💾 Save
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-grow">{item.name}</span>
                  <div className="space-x-2">
                    <button
                      onClick={() => startEdit(index)}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => removeIngredient(item._id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      <RecipeViewer pantry={ingredients.map((i) => i.name)} />
    </>
  );
}

export default PantryManager;

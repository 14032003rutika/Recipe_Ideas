import React, { useState } from "react";
import "./index.css";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async () => {
    if (!ingredient.trim()) {
      setError("Please enter an ingredient.");
      return;
    }

    setLoading(true);
    setError("");
    setRecipes([]);

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      if (!data.meals) {
        setError(`No recipes found for "${ingredient}".`);
      } else {
        setRecipes(data.meals.slice(0, 12));
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-teal-600 mb-2">
        🍽️ QuickChef for Taylor
      </h1>
      <p className="text-gray-600 mb-6">
        Find easy recipes based on ingredients you have at home.
      </p>

      <div className="flex gap-2 flex-wrap justify-center mb-6">
        <input
          type="text"
          placeholder="Enter an ingredient (e.g. chicken)"
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-teal-500"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
        />
        <button
          onClick={fetchRecipes}
          className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-4 py-2 rounded-md"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-gray-500">Loading recipes...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-6 w-full max-w-6xl">
        {recipes.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition-transform"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {meal.strMeal}
              </h3>
              <a
                href={`https://www.themealdb.com/meal/${meal.idMeal}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-sm text-teal-600 hover:underline"
              >
                View Recipe →
              </a>
            </div>
          </div>
        ))}
      </div>

      {!loading && !error && recipes.length === 0 && (
        <p className="mt-8 text-gray-400">
          Enter an ingredient to see recipe ideas.
        </p>
      )}
    </div>
  );
}

export default App;




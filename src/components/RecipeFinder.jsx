import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";


const RecipeFinder = () => {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  const searchRecipes = async () => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await response.json();
    setRecipes(data.meals || []);
  };

  return (
    <div className="container">
      <h2 className="text-center mb-4">🍴 Recipe Finder</h2>

      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search for a recipe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary" onClick={searchRecipes}>
          Search
        </button>
      </div>

      <div className="row">
        {recipes.map((recipe) => (
          <div className="col-md-3 mb-4 " key={recipe.idMeal}>
            <div className="card shadow">
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">{recipe.strMeal}</h5>
                <p className="card-text">
                  {recipe.strArea} | {recipe.strCategory}
                </p>
                <a
                  href={recipe.strSource || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success btn-sm"
                >
                  View Recipe
                </a>
                <a
                  href={recipe.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-danger btn-sm ms-2"
                >
                  Watch Video
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeFinder;

import { useEffect, useState } from "react";

type Recipe = {
  id: number;
  name: string;
};

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    fetch("/recipes")
      .then(response => response.json())
      .then(data => setRecipes(data));
  }, []);

  return (
    <div>
      <h1>CookBook</h1>
      <h2>Our Recipes</h2>

      {recipes.map(recipe => (
        <p key={recipe.id}>{recipe.name}</p>
      ))}
    </div>
  );
}

export default App;
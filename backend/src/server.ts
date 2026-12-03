import express from "express";
import { recipes, getRecipeById } from "./data/recipes";

const app = express();

app.get("/recipes", (req, res) => {
  res.json(recipes);
});

app.get("/recipes/:id", (req, res) => {
  const recipe = getRecipeById(Number(req.params.id));

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  res.json(recipe);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
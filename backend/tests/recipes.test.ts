import { describe, test, expect } from "@jest/globals";
import { getRecipeById, searchRecipes } from "../src/data/recipes";

describe("Recipe functions", () => {
  test("finds a recipe by ID", () => {
    const recipe = getRecipeById(1);
    expect(recipe?.name).toBe("Pizza");
  });

  test("returns undefined for an unknown ID", () => {
    const recipe = getRecipeById(100);
    expect(recipe).toBeUndefined();
  });

  test("searches recipes by name", () => {
    const result = searchRecipes("chocolate");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Chocolate Cake");
  });
});
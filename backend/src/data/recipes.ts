export type Recipe = {
  id: number;
  name: string;
};

export const recipes: Recipe[] = [
  { id: 1, name: "Pizza" },
  { id: 2, name: "Pasta" },
  { id: 3, name: "Chocolate Cake" }
];

export function getRecipeById(id: number) {
  return recipes.find(recipe => recipe.id === id);
}

export function searchRecipes(query: string) {
  return recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(query.toLowerCase())
  );
}
import Recipe from '../models/Recipe.js';

const getRecipes = async (filter = {}) => Recipe.find(filter);

const getRecipeById = async (id) => Recipe.findById(id);

const createRecipe = async (recipeData) => {
  if (recipeData.cookingTime && recipeData.cookingTime <= 0) {
    throw new Error('Cooking time must be a positive number');
  }
  const recipe = new Recipe(recipeData);
  return recipe.save();
};

const updateRecipe = async (id, updateData) => {
  if (updateData.cookingTime !== undefined && updateData.cookingTime <= 0) {
    throw new Error('Cooking time must be a positive number');
  }
  return Recipe.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
    context: 'query',
  });
};

const deleteRecipe = async (id) => Recipe.findByIdAndDelete(id);

export default {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
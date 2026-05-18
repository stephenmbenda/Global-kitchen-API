import express from 'express';
import recipeController from '../controllers/recipeController.js';

const router = express.Router();
const { getAllRecipes, getRecipeById, createRecipe, updateRecipe, deleteRecipe } = recipeController;

router.route('/').get(getAllRecipes).post(createRecipe);
router.route('/:id').get(getRecipeById).patch(updateRecipe).delete(deleteRecipe);

export default router;
const express = require('express');
const router = express.Router();
const mealController = require('../controllers/mealController');

// Define API routes for meals
router.post('/', mealController.logMeal);
router.get('/:userId', mealController.getMeals);

module.exports = router;

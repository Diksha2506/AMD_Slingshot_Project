const MealLog = require('../models/MealLog');
const nutritionService = require('../services/nutritionService');

// @desc    Log a new meal
// @route   POST /api/meals
// @access  Private (Mocking for now)
exports.logMeal = async (req, res) => {
  try {
    const { userId, foodName, macros, healthRating, source, imageUrl } = req.body;

    const newMeal = new MealLog({
      userId,
      foodName,
      macros,
      healthRating,
      source,
      imageUrl
    });

    const savedMeal = await newMeal.save();
    res.status(201).json(savedMeal);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Get all meal logs for a user
// @route   GET /api/meals/:userId
// @access  Private
exports.getMeals = async (req, res) => {
  try {
    const meals = await MealLog.find({ userId: req.params.userId }).sort({ timestamp: -1 });
    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

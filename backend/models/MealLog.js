const mongoose = require('mongoose');

const mealLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  foodName: { type: String, required: true },
  description: String,
  imageUrl: String,
  macros: {
    calories: { type: Number, required: true },
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fat: { type: Number, required: true }
  },
  healthRating: { type: Number, min: 1, max: 10 }, // 1 (unhealthy) - 10 (very healthy)
  source: { type: String, enum: ['Photo', 'Voice', 'Barcode', 'Manual'], required: true },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('MealLog', mealLogSchema);

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profile: {
    age: Number,
    weight: Number, // in kg
    height: Number, // in cm
    conditions: [String], // diabetes, BP, etc.
    dietaryPreferences: [String], // veg, Jain, halal, etc.
    goal: { type: String, enum: ['Weight Loss', 'Muscle Gain', 'Healthy Living', 'Maintenance'], default: 'Healthy Living' }
  },
  streaks: {
    current: { type: Number, default: 0 },
    lastActivity: Date
  },
  karmaPoints: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

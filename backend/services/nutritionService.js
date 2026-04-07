// Mock Nutrition Service for Phase 1
// This will later integrate with GPT-4o Vision and Whisper STT

exports.analyzeFoodImage = async (imageBuffer) => {
  if (process.env.OPENAI_API_KEY) {
    // Phase 2 implementation for GPT-4o Vision will go here
    console.log("Analyzing image with GPT-4o Vision...");
  }
  
  // Mock detection result for Phase 1/Phase 2 demo
  return {
    foodName: 'Paneer Makhani with Roti',
    macros: {
      calories: 450,
      protein: 22,
      carbs: 45,
      fat: 18
    },
    healthRating: 7
  };
};

exports.analyzeFoodVoice = async (voiceText) => {
  // Mock transcription analysis
  return {
    foodName: voiceText || 'Masala Dosa',
    macros: {
      calories: 320,
      protein: 8,
      carbs: 55,
      fat: 10
    },
    healthRating: 8
  };
};

exports.searchFoodManual = async (query) => {
  // Mock search results
  const mockDB = [
    { name: 'Samosa', calories: 250, protein: 4, carbs: 32, fat: 12, rating: 3 },
    { name: 'Dal Tadka', calories: 180, protein: 9, carbs: 24, fat: 5, rating: 9 },
    { name: 'Chicken Biryani', calories: 550, protein: 25, carbs: 65, fat: 20, rating: 6 }
  ];
  
  return mockDB.filter(food => food.name.toLowerCase().includes(query.toLowerCase()));
};

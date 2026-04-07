import React, { useState } from 'react';
import { Calendar, Utensils, Zap, ChevronRight, Clock } from 'lucide-react';

const MealPlan = () => {
  const [activeDay, setActiveDay] = useState(0);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const mealPlan = [
    { type: 'Breakfast', name: 'Ragi Porridge with Almonds', kcal: 280, time: '8:00 AM' },
    { type: 'Lunch', name: 'Dal Tadka, Sabzi & 2 Rotis', kcal: 450, time: '1:00 PM' },
    { type: 'Snack', name: 'Roasted Makhana', kcal: 120, time: '4:30 PM' },
    { type: 'Dinner', name: 'Grilled Paneer with Salad', kcal: 320, time: '8:00 PM' }
  ];

  return (
    <div className="pb-24 pt-6 px-4 bg-indigo-50/30 min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-1">Weekly <span className="text-ai">Fuel</span></h1>
        <p className="text-gray-500 text-sm">Personalized AI Meal Plan</p>
      </header>

      {/* Date Selector */}
      <div className="flex justify-between mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {days.map((day, idx) => (
          <div 
            key={idx}
            onClick={() => setActiveDay(idx)}
            className={`flex flex-col items-center min-w-[50px] p-3 rounded-2xl transition-all cursor-pointer ${
              activeDay === idx ? 'bg-ai text-white shadow-xl shadow-indigo-100' : 'bg-white text-gray-400 border border-gray-100'
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest">{day}</span>
            <span className="text-lg font-black">{12 + idx}</span>
          </div>
        ))}
      </div>

      {/* AI Insight Card */}
      <div className="bg-white p-5 rounded-card shadow-soft mb-8 border-l-4 border-ai">
        <div className="flex items-center mb-2">
          <Zap className="text-ai mr-2" size={18} fill="currentColor" />
          <span className="text-xs font-black text-ai uppercase tracking-widest">AI Suggestion</span>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed font-medium">
          Since your goal is <span className="text-ai font-bold">Weight Loss</span>, we've focused on high-fiber grains like **Ragi** and **Jowar** for this week.
        </p>
      </div>

      {/* Meals List */}
      <div className="space-y-4">
        {mealPlan.map((meal, idx) => (
          <div key={idx} className="bg-white p-4 rounded-card shadow-sm flex items-center justify-between border border-gray-50 group active:scale-[0.98] transition-all">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mr-4 text-ai">
                <Utensils size={24} />
              </div>
              <div>
                <div className="flex items-center">
                  <span className="text-[10px] font-black text-ai uppercase tracking-widest mr-2">{meal.type}</span>
                  <div className="flex items-center text-[10px] text-gray-400">
                    <Clock size={10} className="mr-1" />
                    {meal.time}
                  </div>
                </div>
                <h3 className="font-bold text-gray-800">{meal.name}</h3>
                <p className="text-xs text-gray-500">{meal.kcal} calories</p>
              </div>
            </div>
            <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-ai group-hover:text-white transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Grocery Action */}
      <button className="w-full mt-10 bg-white border-2 border-dashed border-ai/30 text-ai p-5 rounded-card font-black text-sm uppercase tracking-widest hover:bg-ai/5 active:scale-95 transition-all">
        View Grocery List
      </button>
    </div>
  );
};

export default MealPlan;

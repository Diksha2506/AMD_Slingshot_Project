import React, { useState } from 'react';
import { Search, ChevronRight, Utensils } from 'lucide-react';

const ManualEntry = ({ onSelect, onCancel }) => {
  const [query, setQuery] = useState('');
  
  const mockResults = [
    { name: 'Samosa', calories: 250, protein: 4 },
    { name: 'Dal Tadka', calories: 180, protein: 9 },
    { name: 'Chicken Biryani', calories: 550, protein: 25 },
    { name: 'Paneer Tikka', calories: 280, protein: 18 }
  ].filter(f => f.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col pt-6 px-4">
      <div className="flex items-center mb-6">
        <button onClick={onCancel} className="text-gray-400 mr-4">Cancel</button>
        <h2 className="text-xl font-bold">Manual Search</h2>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for Indian food..."
          className="w-full bg-gray-100 border-none rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Suggestions</h3>
        {mockResults.map((food, index) => (
          <div 
            key={index}
            onClick={() => onSelect(food)}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3 cursor-pointer active:bg-gray-100 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 flex items-center justify-center mr-4">
                <Utensils className="text-primary" size={20} />
              </div>
              <div>
                <div className="font-bold text-gray-800">{food.name}</div>
                <div className="text-xs text-gray-500">{food.calories} kcal</div>
              </div>
            </div>
            <ChevronRight className="text-gray-300" size={18} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManualEntry;

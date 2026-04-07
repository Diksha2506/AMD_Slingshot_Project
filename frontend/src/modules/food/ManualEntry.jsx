import React, { useState } from 'react';
import { Search, ChevronRight, Utensils, X, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ManualEntry = ({ onSelect, onCancel }) => {
  const [query, setQuery] = useState('');
  
  const mockResults = [
    { name: 'Samosa', calories: 250, protein: 4, type: 'Snack' },
    { name: 'Dal Tadka', calories: 180, protein: 9, type: 'Lunch' },
    { name: 'Chicken Biryani', calories: 550, protein: 25, type: 'Lunch' },
    { name: 'Paneer Tikka', calories: 280, protein: 18, type: 'Snack' },
    { name: 'Masala Dosa', calories: 340, protein: 8, type: 'Breakfast' }
  ].filter(f => f.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <motion.div 
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      className="fixed inset-0 bg-white z-[100] flex flex-col pt-10 font-sans"
    >
      {/* Search Header */}
      <div className="flex items-center px-8 mb-10">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onCancel} 
          className="p-3 bg-gray-50 rounded-2xl text-gray-400 font-bold active:bg-gray-100 transition-colors mr-6"
        >
          <X size={24} />
        </motion.button>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Manual Log</h2>
      </div>

      <div className="px-8 relative mb-12">
        <AnimatePresence>
          {query === '' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute left-14 top-1/2 -translate-y-1/2 pointer-events-none flex items-center text-gray-300 font-black text-lg uppercase tracking-widest"
            >
              Search <Sparkles size={16} className="ml-2 text-primary" />
            </motion.div>
          )}
        </AnimatePresence>
        <div className="relative group">
          <Search className={`absolute left-6 top-1/2 -translate-y-1/2 transition-colors duration-300 ${query ? 'text-primary' : 'text-gray-300'}`} size={24} />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-gray-50 border-2 border-transparent focus:border-primary focus:bg-white p-6 pl-16 rounded-[28px] outline-none transition-all font-black text-lg text-gray-800 shadow-inner group-hover:shadow-soft"
            placeholder=""
          />
          <button className="absolute right-6 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-primary transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="flex-1 overflow-y-auto px-8 pb-10 scrollbar-hide">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Smart Suggestions</h3>
          <span className="text-[10px] font-black text-primary uppercase tracking-widest">{mockResults.length} Found</span>
        </div>
        
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {mockResults.map((food, index) => (
              <motion.div 
                key={food.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelect(food)}
                className="group flex items-center justify-between p-6 bg-gray-50/50 border border-gray-100/50 rounded-[28px] cursor-pointer active:scale-98 hover:bg-white hover:shadow-soft hover:border-primary/10 transition-all font-sans"
              >
                <div className="flex items-center">
                  <div className="w-14 h-14 rounded-[20px] bg-white shadow-sm flex items-center justify-center mr-5 group-hover:rotate-12 transition-transform border border-gray-100">
                    <Utensils className="text-primary" size={28} />
                  </div>
                  <div>
                    <div className="flex items-center mb-1">
                      <span className="text-[9px] font-black text-primary uppercase tracking-widest mr-2">{food.type}</span>
                      <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                    </div>
                    <div className="font-black text-gray-800 text-xl tracking-tight leading-none mb-1">{food.name}</div>
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{food.calories} calories</div>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-300 group-hover:bg-primary group-hover:text-white transition-all">
                  <ChevronRight size={22} strokeWidth={3} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {mockResults.length === 0 && (
          <div className="h-64 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-200">
              <Utensils size={40} />
            </div>
            <p className="font-black text-gray-300 uppercase tracking-widest text-xs">No Results Found</p>
            <button className="text-primary font-black text-xs uppercase tracking-widest mt-4 underline">Add "{query}" Manually</button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ManualEntry;

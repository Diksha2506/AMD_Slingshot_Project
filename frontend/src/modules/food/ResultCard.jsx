import React from 'react';
import { CheckCircle2, Info, ChevronRight } from 'lucide-react';

const ResultCard = ({ foodData, onSave, onCancel }) => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4">
      <div className="bg-white rounded-[24px] shadow-2xl overflow-hidden animate-slide-up">
        <div className="bg-module-food p-4 text-white flex justify-between items-center">
          <div className="flex items-center">
            <CheckCircle2 className="mr-2" size={20} />
            <span className="font-bold">Entry Identified</span>
          </div>
          <button onClick={onCancel} className="text-white/70 hover:text-white">Cancel</button>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{foodData.foodName}</h2>
              <div className="flex items-center mt-1">
                <div className="flex text-amber-500 mr-2">
                  <span className="font-bold">{foodData.rating}/10</span>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">Healthy Choice</span>
              </div>
            </div>
            <div className="text-right text-primary">
              <span className="text-3xl font-black">{foodData.macros.calories}</span>
              <span className="text-sm font-bold ml-1">kcal</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <MacroBubble label="Protein" value={foodData.macros.protein + 'g'} color="bg-blue-500" />
            <MacroBubble label="Carbs" value={foodData.macros.carbs + 'g'} color="bg-amber-500" />
            <MacroBubble label="Fat" value={foodData.macros.fat + 'g'} color="bg-red-500" />
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-8 flex items-center justify-between cursor-pointer group">
            <div className="flex items-center">
              <Info className="text-gray-400 mr-3" size={18} />
              <span className="text-sm text-gray-600">View detailed health insights</span>
            </div>
            <ChevronRight className="text-gray-300 group-hover:text-primary transition-colors" size={18} />
          </div>

          <button 
            onClick={onSave}
            className="w-full bg-cta text-white font-bold py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all"
          >
            Confirm & Log Entry
          </button>
        </div>
      </div>
    </div>
  );
};

const MacroBubble = ({ label, value, color }) => (
  <div className="flex flex-col items-center p-3 bg-gray-50 rounded-2xl">
    <div className={`w-1.5 h-1.5 rounded-full ${color} mb-2`}></div>
    <span className="text-lg font-bold text-gray-800">{value}</span>
    <span className="text-[10px] text-gray-400 uppercase font-black">{label}</span>
  </div>
);

export default ResultCard;

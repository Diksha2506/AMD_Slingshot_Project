import React from 'react';
import { CheckCircle2, Info, ChevronRight, Zap, Target, TrendingUp, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ResultCard = ({ foodData, onSave, onCancel }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-end">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"
        onClick={onCancel}
      />
      
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white rounded-t-[40px] shadow-2xl relative z-10 overflow-hidden"
      >
        <div className="h-1.5 w-12 bg-gray-100 rounded-full mx-auto my-4 shrink-0"></div>
        
        <div className="bg-gradient-forest p-6 pt-2 text-white flex justify-between items-center decoration-dotted">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3 backdrop-blur-md">
              <CheckCircle2 size={16} />
            </div>
            <span className="font-black text-xs uppercase tracking-widest opacity-90">Deep ID Verified</span>
          </div>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={onCancel} 
            className="text-xs font-black uppercase text-white/60 hover:text-white"
          >
            Discard
          </motion.button>
        </div>

        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">{foodData.foodName}</h2>
              <div className="flex items-center mt-2 group">
                <div className="flex items-center text-amber-500 mr-2 bg-amber-50 px-2 py-0.5 rounded-pill border border-amber-100">
                  <Sparkles size={12} className="mr-1" />
                  <span className="font-black text-xs">{foodData.rating}/10 Health</span>
                </div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Premium Choice</span>
              </div>
            </div>
            <div className="text-right flex flex-col items-end">
              <span className="text-4xl font-black tracking-tighter text-primary leading-none">{foodData.macros.calories}</span>
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest mt-1">kcal</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-5 mb-10">
            <MacroBubble label="Protein" value={foodData.macros.protein + 'g'} color="bg-blue-500" delay={0.1} />
            <MacroBubble label="Carbs" value={foodData.macros.carbs + 'g'} color="bg-amber-500" delay={0.2} />
            <MacroBubble label="Fat" value={foodData.macros.fat + 'g'} color="bg-red-500" delay={0.3} />
          </div>

          <div className="bg-emerald-50 rounded-card p-6 mb-10 flex items-center justify-between cursor-pointer group shadow-inner border border-emerald-100/50">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                <Zap className="text-emerald-500" size={20} fill="currentColor" />
              </div>
              <div>
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">AI Insight</span>
                <p className="text-sm text-emerald-900 font-bold leading-none mt-1">Perfect post-workout fuel.</p>
              </div>
            </div>
            <ChevronRight className="text-emerald-300 group-hover:text-emerald-500 transition-colors" size={20} />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onSave}
            className="w-full bg-gradient-sun text-white font-black py-6 rounded-[24px] shadow-xl shadow-amber-100 relative overflow-hidden group mb-6"
          >
            <div className="relative z-10 flex items-center justify-center text-lg tracking-tight">
              Confirm & Log Entry 
              <TrendingUp className="ml-2 group-hover:translate-y--2 group-hover:translate-x-1" size={20} />
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-white/10 translate-y-full hover:translate-y-0 transition-transform"></div>
          </motion.button>

           <div className="text-center pb-2">
             <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Automated Logging v4.0</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

const MacroBubble = ({ label, value, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="flex flex-col items-center p-4 bg-gray-50/50 rounded-[28px] border border-gray-100/50 shadow-sm"
  >
    <div className={`w-2 h-2 rounded-full ${color} mb-3 shadow-[0_0_10px_currentColor]`}></div>
    <span className="text-xl font-black text-gray-800 tracking-tighter leading-none">{value}</span>
    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-2">{label}</span>
  </motion.div>
);

export default ResultCard;

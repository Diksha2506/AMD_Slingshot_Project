import React from 'react';
import { Camera, Search, Flame, LayoutGrid, Zap, TrendingUp, Heart, ChevronRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = ({ logs, onOpenSnap, onOpenManual }) => {
  const totalCalories = logs.reduce((acc, log) => acc + (log.calories || 0), 0);
  const remaining = 2000 - totalCalories;
  const progress = (totalCalories / 2000) * 100;
  
  // Calculate macros from logs
  const macros = logs.reduce((acc, log) => ({
    protein: acc.protein + (log.protein || 0),
    carbs: acc.carbs + (log.carbs || 0),
    fat: acc.fat + (log.fat || 0)
  }), { protein: 0, carbs: 0, fat: 0 });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: "circOut" }}
      className="pb-40 pt-12 px-7 max-w-lg mx-auto font-sans"
    >
      {/* Premium Header */}
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-primary tracking-tighter leading-tight">NutriSense</h1>
          <p className="text-gray-400 font-black text-[10px] uppercase tracking-[0.3em] mt-1 ml-1">AI Health Ecosystem</p>
        </div>
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 10 }}
          className="w-14 h-14 rounded-2xl bg-white shadow-premium p-1 flex items-center justify-center overflow-hidden border-2 border-white ring-4 ring-green-50"
        >
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
        </motion.div>
      </header>

      {/* Glassmorphic Streak Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative p-8 rounded-[36px] bg-gradient-forest text-white shadow-2xl shadow-green-100 overflow-hidden mb-12"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-12 -mb-12 blur-2xl"></div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-16 h-16 rounded-[24px] bg-white/20 backdrop-blur-md flex items-center justify-center mr-5 shadow-xl border border-white/10">
              <Flame className="text-amber-400" size={38} fill="currentColor" />
            </div>
            <div>
              <h3 className="text-3xl font-black tracking-tight leading-none">5 Days</h3>
              <p className="text-xs font-bold text-green-100 tracking-wide mt-1 uppercase">Persistence Streak</p>
            </div>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-white/20 backdrop-blur-md px-5 py-3 rounded-2xl flex items-center shadow-lg border border-white/5"
          >
            <Heart size={20} fill="white" className="mr-3 text-red-100 animate-pulse" />
            <span className="font-black text-lg tracking-tight">120 <span className="text-[10px] uppercase">KP</span></span>
          </motion.div>
        </div>
      </motion.div>

      {/* Polished Quick Actions */}
      <div className="flex justify-between items-center mb-6 ml-2">
        <h2 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em]">Actions</h2>
        <LayoutGrid size={14} className="text-gray-300" />
      </div>
      <div className="grid grid-cols-2 gap-6 mb-14">
        <ActionCard 
          icon={<Camera className="text-white" size={32} strokeWidth={2.5} />} 
          label="Snap" 
          sub="Instant AI Scan" 
          bgColor="bg-gradient-sage shadow-green-100/50" 
          onClick={onOpenSnap}
          delay={0.3}
        />
        <ActionCard 
          icon={<Search className="text-white" size={32} strokeWidth={2.5} />} 
          label="Search" 
          sub="Manual Logging" 
          bgColor="bg-gradient-neutral shadow-gray-200/50" 
          onClick={onOpenManual}
          delay={0.4}
        />
      </div>

      {/* Interactive Progress Chart */}
      <div className="flex justify-between items-end mb-6 px-2">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Today's Goal</h2>
        <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-green-50 px-4 py-1.5 rounded-full border border-green-100 flex items-center">
          <Activity size={12} className="mr-1.5" /> Live Logic
        </span>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="bg-white p-10 rounded-[40px] shadow-premium text-center mb-14 border border-gray-100 relative group overflow-hidden"
      >
        <div className="relative flex justify-center mb-10 group-hover:scale-105 transition-transform duration-700">
           <svg className="w-56 h-56 transform -rotate-90">
             <circle 
               cx="112" cy="112" r="100" 
               stroke="currentColor" strokeWidth="16" fill="transparent"
               className="text-gray-50" 
             />
             <motion.circle 
               cx="112" cy="112" r="100" 
               stroke="currentColor" strokeWidth="16" fill="transparent"
               strokeDasharray="628.31"
               initial={{ strokeDashoffset: 628.31 }}
               animate={{ strokeDashoffset: 628.31 - (628.31 * Math.min(progress, 100) / 100) }}
               transition={{ duration: 2, ease: "circOut" }}
               className="text-primary" 
               strokeLinecap="round"
             />
           </svg>
           <div className="absolute inset-0 flex flex-col items-center justify-center">
             <motion.span 
               initial={{ opacity: 0, scale: 0.5 }}
               animate={{ opacity: 1, scale: 1 }}
               className="text-5xl font-black tracking-tighter text-gray-900"
             >
               {remaining > 0 ? remaining : 0}
             </motion.span>
             <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mt-2">{remaining > 0 ? 'kcal remaining' : 'GOAL MET!'}</span>
           </div>
        </div>
        
        <div className="flex justify-between px-2">
          <MacroStat label="Protein" value={macros.protein + 'g'} color="bg-blue-500" />
          <div className="bg-gray-100 w-px h-10 self-center"></div>
          <MacroStat label="Carbs" value={macros.carbs + 'g'} color="bg-amber-500" />
          <div className="bg-gray-100 w-px h-10 self-center"></div>
          <MacroStat label="Fat" value={macros.fat + 'g'} color="bg-red-500" />
        </div>
      </motion.div>

      {/* AI Nudge with Premium Glass Look */}
      <h2 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em] mb-6 ml-2">Smart Guide</h2>
      <motion.div 
        whileHover={{ scale: 1.03, rotate: -1 }}
        className="bg-gradient-to-br from-indigo-50/80 to-blue-50/50 backdrop-blur-xl border border-indigo-100 p-7 rounded-[32px] flex items-start shadow-xl shadow-indigo-100/30"
      >
        <div className="w-14 h-14 bg-gradient-indigo rounded-[20px] flex items-center justify-center mr-5 shrink-0 shadow-2xl shadow-indigo-200 text-white border-2 border-white/20">
          <Zap size={26} fill="currentColor" />
        </div>
        <div>
          <div className="flex items-center mb-1">
            <h4 className="font-black text-indigo-900 text-[10px] uppercase tracking-widest leading-none">NUTRITION TIP</h4>
            <div className="ml-2 w-1 h-1 bg-indigo-300 rounded-full"></div>
          </div>
          <h4 className="font-black text-indigo-900 text-lg tracking-tight mb-2">Protein Gap Found</h4>
          <p className="text-xs text-indigo-800 leading-relaxed font-bold opacity-80 mb-3">
             To perfectly balance today's intake, try adding **Ragi Malt** or **Paneer** to your dinner.
          </p>
          <button className="flex items-center text-[10px] font-black uppercase text-indigo-600 bg-white/60 px-4 py-2 rounded-full border border-indigo-100 shadow-sm hover:bg-white transition-all group">
            Optimize Dinner <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ActionCard = ({ icon, label, sub, bgColor, onClick, delay }) => (
  <motion.div 
    whileHover={{ scale: 1.08, y: -8, rotate: label === 'Snap' ? -2 : 2 }}
    whileTap={{ scale: 0.95 }}
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, type: "spring" }}
    onClick={onClick}
    className={`${bgColor} p-8 rounded-[36px] shadow-2xl text-white cursor-pointer transition-all hover:bg-opacity-90 relative overflow-hidden group`}
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform"></div>
    <div className="mb-8 p-3 bg-white/20 rounded-2xl w-max backdrop-blur-md shadow-inner border border-white/5">{icon}</div>
    <div className="font-black text-2xl tracking-tighter leading-none mb-2">{label}</div>
    <div className="text-[10px] font-black uppercase tracking-widest text-opacity-70 group-hover:text-amber-200 transition-colors">{sub}</div>
  </motion.div>
);

const MacroStat = ({ label, value, color }) => (
  <div className="flex-1 flex flex-col items-center">
    <div className={`w-3 h-3 rounded-full ${color} mb-3 shadow-[0_0_12px_currentColor]`}></div>
    <span className="text-xl font-black text-gray-900 tracking-tighter leading-none">{value}</span>
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">{label}</span>
  </div>
);

export default Home;

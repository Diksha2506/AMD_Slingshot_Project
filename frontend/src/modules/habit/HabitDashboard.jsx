import React from 'react';
import { Flame, Trophy, Calendar, ChevronRight, Share2 } from 'lucide-react';

const HabitDashboard = () => {
  return (
    <div className="pb-24 pt-6 px-4 min-h-screen bg-bg">
       <header className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-1">Your <span className="text-amber-500">Momentum</span></h1>
        <p className="text-gray-500 text-sm">Building habits, saving lives.</p>
      </header>

      {/* Hero Streak Card */}
      <div className="bg-amber-500 p-8 rounded-[32px] text-white shadow-xl shadow-amber-100 flex flex-col items-center mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-8 -mb-8 blur-2xl"></div>
        
        <div className="bg-white/20 p-4 rounded-full mb-4 animate-bounce duration-[2000ms]">
          <Flame size={48} fill="white" stroke="white" />
        </div>
        <h2 className="text-5xl font-black mb-1">5 <span className="text-2xl font-bold">Days</span></h2>
        <p className="text-amber-100 font-bold uppercase tracking-widest text-xs">Current Streak</p>
      </div>

      {/* Progress Cards */}
      <section className="space-y-4 mb-10">
        <div className="bg-white p-6 rounded-card shadow-soft flex items-center justify-between group active:scale-[0.98] transition-all">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mr-4">
              <Trophy className="text-amber-500" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Weekly Goal</h3>
              <p className="text-xs text-gray-400">4/7 days logged</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-amber-500 font-bold text-lg">75%</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-card shadow-soft flex items-center justify-between group active:scale-[0.98] transition-all">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mr-4">
              <Calendar className="text-ai" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Monthly Milestones</h3>
              <p className="text-xs text-gray-400">Unlock at 10 days</p>
            </div>
          </div>
          <ChevronRight className="text-gray-200 group-hover:text-amber-500 transition-colors" size={20} />
        </div>
      </section>

      {/* Shareable Card Preview */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Progress Story</h2>
          <button className="text-xs font-bold text-amber-600 flex items-center">
            <Share2 size={14} className="mr-1" />
            Share Progress
          </button>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-6 rounded-card aspect-[4/5] text-white flex flex-col justify-between shadow-xl">
           <div className="flex justify-between items-start">
             <div>
               <h3 className="text-2xl font-black">NutriSense</h3>
               <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Weekly Impact Report</p>
             </div>
             <div className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold">#AMDSlingshot</div>
           </div>

           <div className="space-y-6">
             <div className="text-center">
               <div className="text-6xl font-black">2,450</div>
               <div className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-80 mt-1">Fiber Grams Saved</div>
             </div>
             <div className="grid grid-cols-2 gap-4">
               <StoryStat label="Meals Shared" value="12" />
               <StoryStat label="Calories Logged" value="15.2k" />
             </div>
           </div>

           <div className="text-[10px] font-medium text-center opacity-70">
             Building healthy habits, one snap at a time.
           </div>
        </div>
      </section>
    </div>
  );
};

const StoryStat = ({ label, value }) => (
  <div className="bg-white/20 p-3 rounded-2xl text-center">
    <div className="text-lg font-black">{value}</div>
    <div className="text-[8px] uppercase font-bold tracking-widest opacity-80">{label}</div>
  </div>
);

export default HabitDashboard;

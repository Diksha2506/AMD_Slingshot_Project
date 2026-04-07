import React from 'react';
import { Camera, Search, Flame, LayoutGrid } from 'lucide-react';

const Home = () => {
  return (
    <div className="pb-24 pt-6 px-4">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">NutriSense</h1>
          <p className="text-gray-500 text-sm">Welcome back, User!</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm"></div>
      </header>

      {/* Streak Card */}
      <div className="bg-white p-4 rounded-card shadow-soft flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mr-4">
            <Flame className="text-amber-500" size={24} />
          </div>
          <div>
            <h3 className="font-bold text-gray-800">5 Day Streak</h3>
            <p className="text-xs text-gray-500">You're on fire! Keep it up.</p>
          </div>
        </div>
        <div className="text-primary font-bold">120 KP</div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <ActionCard 
          icon={<Camera className="text-white" />} 
          label="Snap Food" 
          sub="Photo log" 
          bgColor="bg-module-food" 
        />
        <ActionCard 
          icon={<Search className="text-white" />} 
          label="Search" 
          sub="Manual entry" 
          bgColor="bg-gray-400" 
        />
      </div>

      {/* Daily Progress */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">Today's Progress</h2>
        <div className="bg-white p-6 rounded-card shadow-soft text-center">
          <div className="relative inline-block mb-4">
            {/* Progress Ring Placeholder */}
            <div className="w-32 h-32 rounded-full border-8 border-gray-100 flex items-center justify-center">
              <div className="flex flex-col">
                <span className="text-2xl font-bold">1,240</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">kcal left</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between mt-2">
            <MacroStat label="Protein" value="45g" color="bg-blue-400" />
            <MacroStat label="Carbs" value="120g" color="bg-amber-400" />
            <MacroStat label="Fat" value="32g" color="bg-red-400" />
          </div>
        </div>
      </section>

      {/* Suggestions */}
      <section>
        <h2 className="text-xl font-bold mb-4">Nudges</h2>
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-card flex items-start">
          <div className="mt-1 mr-3">💡</div>
          <p className="text-sm text-indigo-900">
            You're low on protein today. How about adding some **Paneer** or **Dal** to your dinner?
          </p>
        </div>
      </section>
    </div>
  );
};

const ActionCard = ({ icon, label, sub, bgColor }) => (
  <div className={`${bgColor} p-4 rounded-card shadow-md text-white cursor-pointer active:scale-95 transition-transform`}>
    <div className="mb-3">{icon}</div>
    <div className="font-bold">{label}</div>
    <div className="text-xs opacity-80">{sub}</div>
  </div>
);

const MacroStat = ({ label, value, color }) => (
  <div className="flex flex-col items-center">
    <div className={`w-2 h-2 rounded-full ${color} mb-1`}></div>
    <span className="text-sm font-bold">{value}</span>
    <span className="text-[10px] text-gray-400 uppercase tracking-tighter">{label}</span>
  </div>
);

export default Home;

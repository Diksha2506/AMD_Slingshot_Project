import React from 'react';
import { Share2, Globe, Droplets, Leaf } from 'lucide-react';

const ImpactDashboard = () => {
  return (
    <div className="pb-24 pt-6 px-4 min-h-screen bg-bg">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-1">Your <span className="text-amber-600">Impact</span></h1>
        <p className="text-gray-500 text-sm">Saving the planet, one meal at a time.</p>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 gap-6 mb-10">
        <div className="bg-amber-600 p-8 rounded-[32px] text-white shadow-xl shadow-amber-100 flex flex-col items-center">
            <span className="text-5xl font-black mb-1">24</span>
            <span className="text-xs font-bold uppercase tracking-widest opacity-80">Meals Saved</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <ImpactCard 
            icon={<Leaf className="text-green-500" size={24} />} 
            label="Carbon Saved" 
            value="12.5kg" 
          />
          <ImpactCard 
            icon={<Droplets className="text-blue-500" size={24} />} 
            label="Water Saved" 
            value="450L" 
          />
        </div>
      </div>

      {/* NGO Network Section */}
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">NGO Network</h2>
        <div className="bg-white p-5 rounded-card shadow-soft divide-y divide-gray-100">
           <NGOItem name="Feeding India" distance="1.2 km" active />
           <NGOItem name="Roti Bank" distance="2.5 km" active />
           <NGOItem name="Local Shelter" distance="4.8 km" />
        </div>
      </section>

      {/* Share Impact */}
       <button className="w-full bg-white border-2 border-amber-600 text-amber-600 py-4 rounded-xl font-bold flex items-center justify-center active:scale-95 transition-transform">
         <Share2 className="mr-2" size={18} />
         Share My Karma Report
       </button>
    </div>
  );
};

const ImpactCard = ({ icon, label, value }) => (
  <div className="bg-white p-5 rounded-[24px] shadow-soft flex flex-col items-center">
    <div className="mb-3">{icon}</div>
    <div className="text-xl font-black text-gray-900">{value}</div>
    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 text-center">{label}</div>
  </div>
);

const NGOItem = ({ name, distance, active }) => (
  <div className="flex items-center justify-between py-4">
    <div className="flex items-center">
      <div className={`w-3 h-3 rounded-full mr-4 ${active ? 'bg-green-500 shadow-md shadow-green-100 animate-pulse' : 'bg-gray-200'}`}></div>
      <div>
        <div className="font-bold text-gray-800 text-sm">{name}</div>
        <div className="text-[10px] text-gray-400">{distance} away</div>
      </div>
    </div>
    <button className={`text-[10px] font-bold px-3 py-1 rounded-full border ${active ? 'border-amber-600 text-amber-600' : 'border-gray-200 text-gray-300'}`}>
      Match
    </button>
  </div>
);

export default ImpactDashboard;

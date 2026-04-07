import React, { useState } from 'react';
import { Package, MapPin, Clock, Heart, ChevronRight } from 'lucide-react';

const SurplusForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    expiryTime: '',
    location: 'Current Location'
  });

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col pt-6 px-4 overflow-y-auto pb-10">
      <div className="flex items-center mb-8">
        <button onClick={onCancel} className="text-gray-400 mr-4">Cancel</button>
        <h2 className="text-xl font-bold">Donate Surplus</h2>
      </div>

      <div className="bg-amber-50 p-6 rounded-[24px] mb-8 text-center border border-amber-100">
        <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-amber-200">
          <Heart size={32} fill="white" />
        </div>
        <h3 className="text-amber-900 font-black text-xl mb-1">Make an Impact</h3>
        <p className="text-amber-700 text-sm">Your surplus can feed a family in need.</p>
      </div>

      <div className="space-y-6">
        <InputGroup 
          label="What's the surplus?" 
          icon={<Package size={18} />} 
          placeholder="e.g., 2kg Rice, 10 Rotis" 
          value={formData.foodType}
          onChange={(v) => setFormData({...formData, foodType: v})}
        />
        <InputGroup 
          label="Best consumed within" 
          icon={<Clock size={18} />} 
          placeholder="e.g., 4 hours" 
          value={formData.expiryTime}
          onChange={(v) => setFormData({...formData, expiryTime: v})}
        />
        <InputGroup 
          label="Pickup Location" 
          icon={<MapPin size={18} />} 
          placeholder="Enter address" 
          value={formData.location}
          onChange={(v) => setFormData({...formData, location: v})}
        />
      </div>

      <div className="mt-10 bg-gray-50 p-5 rounded-card border border-gray-100 mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Potential Impact</span>
          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">+50 Karma Points</span>
        </div>
        <div className="text-gray-800 font-bold">Help feed ~4 people</div>
      </div>

      <button 
        onClick={() => onSubmit(formData)}
        className="w-full bg-amber-600 text-white py-5 rounded-xl font-bold shadow-amber-100 shadow-xl flex items-center justify-center active:scale-95 transition-transform"
      >
        List Surplus for NGOs
        <ChevronRight className="ml-2" size={20} />
      </button>
    </div>
  );
};

const InputGroup = ({ label, icon, placeholder, value, onChange }) => (
  <div className="flex flex-col">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">{label}</label>
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
        {icon}
      </div>
      <input 
        type="text" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-50 border-2 border-transparent focus:border-amber-500 focus:bg-white p-4 pl-12 rounded-xl outline-none transition-all font-bold text-gray-800"
        placeholder={placeholder}
      />
    </div>
  </div>
);

export default SurplusForm;

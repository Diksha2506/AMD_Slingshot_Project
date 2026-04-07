import React, { useState } from 'react';
import { User, Activity, Target, ChevronRight } from 'lucide-react';

const HealthProfile = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    weight: '',
    height: '',
    conditions: [],
    goal: 'Healthy Living'
  });

  const conditionsList = ['Diabetes', 'Hypertension', 'PCOS', 'None'];
  const goalsList = ['Weight Loss', 'Muscle Gain', 'Healthy Living', 'Maintenance'];

  const nextStep = () => setStep(step + 1);

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col pt-10 px-6 overflow-y-auto pb-10">
      <div className="flex justify-between items-center mb-10">
        <div className="w-1/2 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-ai transition-all duration-500" 
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
        <span className="text-xs font-bold text-ai">Step {step} of 3</span>
      </div>

      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-right duration-500">
          <h2 className="text-3xl font-black text-gray-900 mb-2">Build Your<br /><span className="text-ai">AI Identity</span></h2>
          <p className="text-gray-500 mb-8">This helps our AI personalize your logs.</p>
          
          <div className="space-y-6">
            <InputGroup label="Full Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} />
            <div className="grid grid-cols-2 gap-4">
              <InputGroup label="Age" value={formData.age} type="number" onChange={(v) => setFormData({...formData, age: v})} />
              <InputGroup label="Weight (kg)" value={formData.weight} type="number" onChange={(v) => setFormData({...formData, weight: v})} />
            </div>
            <InputGroup label="Height (cm)" value={formData.height} type="number" onChange={(v) => setFormData({...formData, height: v})} />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right duration-500">
          <h2 className="text-3xl font-black text-gray-900 mb-2">Any Health<br /><span className="text-ai">Conditions?</span></h2>
          <p className="text-gray-500 mb-8">We use this to alert you on food safety.</p>
          
          <div className="flex flex-wrap gap-3">
            {conditionsList.map(c => (
              <button 
                key={c}
                onClick={() => {
                  const current = formData.conditions.includes(c) 
                    ? formData.conditions.filter(x => x !== c)
                    : [...formData.conditions, c];
                  setFormData({...formData, conditions: current});
                }}
                className={`px-6 py-3 rounded-pill border-2 font-bold transition-all ${
                  formData.conditions.includes(c) ? 'bg-ai border-ai text-white' : 'border-gray-200 text-gray-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-in fade-in slide-in-from-right duration-500">
          <h2 className="text-3xl font-black text-gray-900 mb-2">What's Your<br /><span className="text-ai">Primary Goal?</span></h2>
          <p className="text-gray-500 mb-8">Our AI agent focuses on this daily.</p>
          
          <div className="space-y-4">
            {goalsList.map(g => (
              <div 
                key={g}
                onClick={() => setFormData({...formData, goal: g})}
                className={`p-5 rounded-card border-2 cursor-pointer transition-all flex items-center justify-between ${
                  formData.goal === g ? 'border-ai bg-indigo-50' : 'border-gray-100'
                }`}
              >
                <span className={`font-bold ${formData.goal === g ? 'text-ai' : 'text-gray-700'}`}>{g}</span>
                {formData.goal === g && <div className="w-4 h-4 bg-ai rounded-full"></div>}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-auto pt-10">
        <button 
          onClick={step === 3 ? () => onComplete(formData) : nextStep}
          className="w-full bg-ai text-white py-5 rounded-xl font-bold shadow-indigo-100 shadow-xl flex items-center justify-center active:scale-95 transition-transform"
        >
          {step === 3 ? 'Finish AI Setup' : 'Continue'}
          <ChevronRight className="ml-2" size={20} />
        </button>
      </div>
    </div>
  );
};

const InputGroup = ({ label, value, onChange, type = "text" }) => (
  <div className="flex flex-col">
    <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{label}</label>
    <input 
      type={type} 
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-gray-50 border-2 border-transparent focus:border-ai focus:bg-white p-4 rounded-xl outline-none transition-all font-bold text-gray-800"
      placeholder={`Enter ${label.toLowerCase()}`}
    />
  </div>
);

export default HealthProfile;

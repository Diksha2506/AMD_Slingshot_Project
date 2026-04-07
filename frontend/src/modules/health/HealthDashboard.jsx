import React from 'react';
import { Activity, ShieldAlert, FileText, Plus, Thermometer } from 'lucide-react';

const HealthDashboard = () => {
  return (
    <div className="pb-24 pt-6 px-4 min-h-screen bg-bg">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-1">Health <span className="text-health">Pulse</span></h1>
        <p className="text-gray-500 text-sm">Bio-data & Risk monitoring.</p>
      </header>

      {/* Risk Alert Card */}
      <div className="bg-white p-6 rounded-card shadow-soft border-l-4 border-red-500 mb-8 flex items-start">
        <ShieldAlert className="text-red-500 mr-4 mt-1" size={24} />
        <div>
          <h3 className="font-bold text-gray-900">Moderate HbA1c Risk</h3>
          <p className="text-xs text-gray-500 mt-1">Based on your last 7 days of high-carb meals. Consider reducing Roti intake.</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <MetricCard 
          label="Sleep" 
          value="7h 20m" 
          sub="85% recovery" 
          icon={<Activity size={20} />} 
          color="text-indigo-500" 
        />
        <MetricCard 
          label="Steps" 
          value="8,420" 
          sub="Goal: 10,000" 
          icon={<Thermometer size={20} />} 
          color="text-health" 
        />
      </div>

      {/* Lab Reports Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Lab Reports</h2>
          <button className="w-8 h-8 rounded-full bg-health text-white flex items-center justify-center shadow-lg shadow-blue-100 active:scale-90 transition-transform">
            <Plus size={18} />
          </button>
        </div>
        
        <div className="space-y-4">
          <ReportItem name="Lipid Profile" date="Mar 24, 2026" status="Analyzed" />
          <ReportItem name="HbA1c Test" date="Feb 15, 2026" status="Pending" />
        </div>
      </section>

      {/* Doctor Export */}
      <div className="mt-10 bg-indigo-900 text-white p-6 rounded-card shadow-xl shadow-indigo-100 flex items-center justify-between">
        <div>
          <h3 className="font-bold">Export to Doctor</h3>
          <p className="text-[10px] opacity-70 uppercase tracking-widest mt-1">Full nutrition + trends PDF</p>
        </div>
        <div className="bg-white/20 p-3 rounded-full">
           <FileText size={24} />
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, sub, icon, color }) => (
  <div className="bg-white p-5 rounded-card shadow-soft border border-gray-50">
    <div className={`${color} mb-3`}>{icon}</div>
    <div className="text-2xl font-black text-gray-900">{value}</div>
    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{label}</div>
    <div className="text-[10px] text-green-500 font-bold mt-2 bg-green-50 w-max px-2 py-0.5 rounded-full">{sub}</div>
  </div>
);

const ReportItem = ({ name, date, status }) => (
  <div className="bg-white p-4 rounded-card shadow-sm border border-gray-50 flex items-center justify-between">
    <div className="flex items-center">
      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mr-4 text-gray-400">
        <FileText size={20} />
      </div>
      <div>
        <div className="font-bold text-gray-800 text-sm">{name}</div>
        <div className="text-[10px] text-gray-400">{date}</div>
      </div>
    </div>
    <div className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-pill ${
      status === 'Analyzed' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
    }`}>
      {status}
    </div>
  </div>
);

export default HealthDashboard;

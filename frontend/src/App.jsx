import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LogIn, Calendar, Search, Activity, Heart, Plus } from 'lucide-react'
import Home from './pages/Home'
import HealthProfile from './modules/ai/HealthProfile'
import MealPlan from './modules/ai/MealPlan'
import HabitDashboard from './modules/habit/HabitDashboard'
import HealthDashboard from './modules/health/HealthDashboard'
import ImpactDashboard from './modules/waste/ImpactDashboard'
import CameraScan from './modules/food/CameraScan'
import ResultCard from './modules/food/ResultCard'
import ManualEntry from './modules/food/ManualEntry'
import { LanguageProvider } from './utils/i18n'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppLayout />
      </Router>
    </LanguageProvider>
  )
}

const AppLayout = () => {
  const location = useLocation();
  const [showCamera, setShowCamera] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [scannedFood, setScannedFood] = useState(null);
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('nutrisense_logs');
    return saved ? JSON.parse(saved) : [
      { foodName: 'Dal Chawal', calories: 340, protein: 12, carbs: 55, fat: 8, timestamp: new Date() },
      { foodName: 'Poha', calories: 210, protein: 6, carbs: 35, fat: 5, timestamp: new Date() }
    ];
  });

  useEffect(() => {
    localStorage.setItem('nutrisense_logs', JSON.stringify(logs));
  }, [logs]);

  const handleScanComplete = (food) => {
    setScannedFood(food);
    setShowCamera(false);
  };

  const handleSaveMeal = (food) => {
    const newLog = {
      ...food,
      calories: food.macros.calories,
      protein: food.macros.protein,
      carbs: food.macros.carbs,
      fat: food.macros.fat,
      timestamp: new Date()
    };
    setLogs([newLog, ...logs]);
    setScannedFood(null);
    setShowManual(false);
  };

  return (
    <div className="min-h-screen bg-bg selection:bg-primary selection:text-white font-sans">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home logs={logs} onOpenSnap={() => setShowCamera(true)} onOpenManual={() => setShowManual(true)} />} />
          <Route path="/profile" element={<HealthProfile onComplete={(data) => console.log(data)} />} />
          <Route path="/plan" element={<MealPlan />} />
          <Route path="/habits" element={<HabitDashboard />} />
          <Route path="/health" element={<HealthDashboard />} />
          <Route path="/impact" element={<ImpactDashboard />} />
        </Routes>
      </AnimatePresence>

      {/* Global Modals for Interactivity */}
      <AnimatePresence>
        {showCamera && (
          <CameraScan onClose={() => setShowCamera(false)} onScanComplete={handleScanComplete} />
        )}
        {showManual && (
          <ManualEntry onSelect={(f) => setScannedFood({ foodName: f.name, macros: { calories: f.calories, protein: f.protein, carbs: f.carbs || 30, fat: f.fat || 10 }, rating: f.rating || 5 })} onCancel={() => setShowManual(false)} />
        )}
        {scannedFood && (
          <ResultCard foodData={scannedFood} onSave={() => handleSaveMeal(scannedFood)} onCancel={() => setScannedFood(null)} />
        )}
      </AnimatePresence>
      
      {/* Premium Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 h-24 flex items-center justify-around px-8 z-[60] shadow-2xl safe-p-bottom">
        <NavLink to="/" icon={<LogIn size={26} />} label="Log" active={location.pathname === '/'} />
        <NavLink to="/plan" icon={<Calendar size={26} />} label="Plan" active={location.pathname === '/plan'} />
        
        {/* Main Action Hub */}
        <div 
          onClick={() => setShowCamera(true)}
          className="mb-14 w-20 h-20 bg-gradient-forest rounded-full flex items-center justify-center text-white shadow-2xl shadow-green-200 cursor-pointer active:scale-90 active:rotate-45 transition-all group border-4 border-bg"
        >
          <Plus size={36} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-500" />
        </div>

        <NavLink to="/health" icon={<Activity size={26} />} label="Pulse" active={location.pathname === '/health'} />
        <NavLink to="/impact" icon={<Heart size={26} />} label="Impact" active={location.pathname === '/impact'} />
      </nav>
    </div>
  );
};

const NavLink = ({ to, icon, label, active }) => (
  <Link to={to} className="group flex-1">
    <div className={`flex flex-col items-center transition-all duration-300 ${active ? 'text-primary' : 'text-gray-300 hover:text-primary-light'}`}>
      <div className={`p-2 rounded-xl mb-1 ${active ? 'bg-green-50 shadow-inner translate-y-[-4px]' : ''} transition-all`}>
        {icon}
      </div>
      <span className={`text-[10px] font-black uppercase tracking-widest ${active ? 'opacity-100' : 'opacity-0'} transition-opacity`}>{label}</span>
      {active && <motion.div layoutId="nav-glow" className="h-1.5 w-1.5 bg-primary rounded-full mt-1.5 shadow-[0_0_10px_#1B5E3B]" />}
    </div>
  </Link>
);

export default App

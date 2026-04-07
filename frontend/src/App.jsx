import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import HealthProfile from './modules/ai/HealthProfile'
import MealPlan from './modules/ai/MealPlan'
import HabitDashboard from './modules/habit/HabitDashboard'
import HealthDashboard from './modules/health/HealthDashboard'
import ImpactDashboard from './modules/waste/ImpactDashboard'
import { LanguageProvider } from './utils/i18n'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<HealthProfile onComplete={(data) => console.log(data)} />} />
          <Route path="/plan" element={<MealPlan />} />
          <Route path="/habits" element={<HabitDashboard />} />
          <Route path="/health" element={<HealthDashboard />} />
          <Route path="/impact" element={<ImpactDashboard />} />
        </Routes>
        
        {/* Navigation Placeholder */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-16 flex items-center justify-around px-4 z-40">
          <Link to="/"><NavItem label="Log" active /></Link>
          <Link to="/plan"><NavItem label="Plan" /></Link>
          <div className="mb-8 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer">
            <span className="text-3xl">+</span>
          </div>
          <Link to="/health"><NavItem label="Health" /></Link>
          <Link to="/impact"><NavItem label="Give" /></Link>
        </div>
        </div>
      </Router>
    </LanguageProvider>
  )
}

const NavItem = ({ label, active }) => (
  <div className={`flex flex-col items-center ${active ? 'text-primary' : 'text-gray-400'}`}>
    <span className="text-xs font-medium">{label}</span>
  </div>
)

export default App

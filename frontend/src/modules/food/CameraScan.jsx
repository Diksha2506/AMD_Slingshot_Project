import React, { useState } from 'react';
import { X, Camera, RefreshCw, Zap } from 'lucide-react';

const CameraScan = ({ onClose, onScanComplete }) => {
  const [isScanning, setIsScanning] = useState(false);

  const handleCapture = () => {
    setIsScanning(true);
    // Mimic AI analysis delay
    setTimeout(() => {
      setIsScanning(false);
      onScanComplete({
        foodName: 'Masala Dosa',
        macros: { protein: 8, fat: 12, carbs: 55, calories: 340 },
        rating: 8
      });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="p-4 flex justify-between items-center text-white">
        <button onClick={onClose}><X size={24} /></button>
        <span className="font-bold text-sm uppercase tracking-widest">AI Scanner</span>
        <button><Zap size={24} className="text-yellow-400" /></button>
      </div>

      <div className="flex-1 relative border-4 border-dashed border-white/20 m-4 rounded-xl flex items-center justify-center">
        {isScanning ? (
          <div className="text-center">
            <RefreshCw className="animate-spin text-white mb-4" size={40} />
            <div className="text-white font-bold animate-pulse">Analyzing Dish...</div>
          </div>
        ) : (
          <div className="text-white/30 text-center px-10">
            Align your plate within the frame for best results
          </div>
        )}
      </div>

      <div className="p-10 flex justify-center items-center">
        <button 
          onClick={handleCapture}
          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
        >
          <div className="w-16 h-16 rounded-full bg-white"></div>
        </button>
      </div>
    </div>
  );
};

export default CameraScan;

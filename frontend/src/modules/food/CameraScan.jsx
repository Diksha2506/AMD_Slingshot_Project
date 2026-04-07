import React, { useState } from 'react';
import { X, Camera, RefreshCw, Zap, Scan, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CameraScan = ({ onClose, onScanComplete }) => {
  const [isScanning, setIsScanning] = useState(false);

  const handleCapture = () => {
    setIsScanning(true);
    // Mimic AI analysis delay with feedback
    setTimeout(() => {
      setIsScanning(false);
      onScanComplete({
        foodName: 'Masala Dosa',
        macros: { protein: 8, fat: 12, carbs: 55, calories: 340 },
        rating: 8
      });
    }, 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col font-sans"
    >
      {/* Dynamic Header */}
      <div className="p-6 flex justify-between items-center text-white z-20">
        <motion.button whileTap={{ scale: 0.9 }} onClick={onClose} className="p-2 bg-white/10 backdrop-blur-md rounded-full shadow-lg">
          <X size={24} />
        </motion.button>
        <div className="flex flex-col items-center">
          <span className="font-black text-xs uppercase tracking-widest text-primary-light flex items-center">
            <Sparkles size={12} className="mr-1 text-primary" /> NutriScan AI
          </span>
          <div className="text-[10px] text-gray-400 font-bold">V-4.0 Powered</div>
        </div>
        <motion.button whileTap={{ scale: 0.9 }} className="p-2 bg-white/10 backdrop-blur-md rounded-full shadow-lg">
          <Zap size={24} className="text-yellow-400" fill="currentColor" />
        </motion.button>
      </div>

      {/* Futuristic Scanner Viewport */}
      <div className="flex-1 relative m-6 rounded-[32px] overflow-hidden bg-gray-900 shadow-2xl border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none"></div>
        
        {/* Animated Scanning Laser */}
        <AnimatePresence>
          {isScanning && (
            <motion.div 
              initial={{ top: "0%" }}
              animate={{ top: "100%" }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_20px_#1B5E3B] z-10"
            />
          )}
        </AnimatePresence>

        {/* Viewport Guides */}
        <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="w-full h-full border-2 border-white/20 rounded-[24px] relative">
               <Corner pos="top-left" />
               <Corner pos="top-right" />
               <Corner pos="bottom-left" />
               <Corner pos="bottom-right" />
               
               <div className="absolute inset-0 flex items-center justify-center">
                  {!isScanning && (
                    <motion.div 
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em] text-center"
                    >
                      Align dish within frame
                    </motion.div>
                  )}
               </div>
            </div>
        </div>

        {/* Overlay when scanning */}
        <AnimatePresence>
          {isScanning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-primary/20 backdrop-blur-sm flex flex-col items-center justify-center z-10"
            >
              <RefreshCw className="animate-spin text-white mb-6" size={48} />
              <div className="text-white font-black text-xl tracking-tight animate-pulse">Deep Analyzing...</div>
              <div className="text-white/60 text-xs font-bold mt-2">Identifying Ingredients</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Control Bar */}
      <div className="p-12 pb-16 flex justify-center items-center bg-gradient-to-t from-black to-transparent">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleCapture}
          disabled={isScanning}
          className="w-24 h-24 rounded-full border-4 border-white/30 p-2 flex items-center justify-center relative shadow-2xl"
        >
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-inner">
            <Camera size={32} className="text-gray-900" />
          </div>
          {/* Shutter ring */}
          <div className="absolute inset-0 rounded-full border-4 border-primary scale-[1.12] opacity-0 hover:opacity-100 transition-opacity"></div>
        </motion.button>
      </div>
    </motion.div>
  );
};

const Corner = ({ pos }) => {
  const styles = {
    "top-left": "top-0 left-0 border-t-4 border-l-4 rounded-tl-xl",
    "top-right": "top-0 right-0 border-t-4 border-r-4 rounded-tr-xl",
    "bottom-left": "bottom-0 left-0 border-b-4 border-l-4 rounded-bl-xl",
    "bottom-right": "bottom-0 right-0 border-b-4 border-r-4 rounded-br-xl",
  };
  return <div className={`absolute w-8 h-8 border-primary ${styles[pos]}`}></div>;
};

export default CameraScan;

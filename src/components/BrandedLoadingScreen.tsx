import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandedLoadingScreenProps {
  onComplete: () => void;
}

export default function BrandedLoadingScreen({ onComplete }: BrandedLoadingScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 bg-[#070b13] z-50 flex flex-col items-center justify-center font-sans"
        >
          {/* Ambient blur backdrops */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="space-y-6 text-center z-10">
            {/* Pulsing Branded PP Logo */}
            <motion.div
              animate={{ 
                scale: [0.95, 1.05, 0.95],
                boxShadow: [
                  '0 0 15px rgba(6, 182, 212, 0.25)', 
                  '0 0 35px rgba(6, 182, 212, 0.55)', 
                  '0 0 15px rgba(6, 182, 212, 0.25)'
                ]
              }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-24 h-24 mx-auto rounded-2xl bg-slate-900 border border-slate-800 shadow-xl select-none relative overflow-hidden flex items-center justify-center"
            >
              <img 
                src="/logo.png" 
                alt="PromoPulse Pro Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
              {/* Spinning outer loader border */}
              <div className="absolute inset-0 border border-dashed border-cyan-400/40 rounded-2xl animate-spin [animation-duration:8s] pointer-events-none" />
            </motion.div>

            {/* Branded loading text lines */}
            <div className="space-y-2">
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-lg font-sans font-black text-slate-100 tracking-tight"
              >
                Loading PromoPulse Pro...
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-bold"
              >
                uganda's leading growth hub
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

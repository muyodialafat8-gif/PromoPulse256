import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

interface ToastData {
  id: number;
  message: string;
  type: 'success' | 'info' | 'warning';
}

export default function BrandedToast() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    const handleToastEvent = (e: Event) => {
      const customEvent = e as CustomEvent;
      const { message, type = 'success' } = customEvent.detail || {};
      
      const newToast: ToastData = {
        id: Date.now(),
        message,
        type
      };

      setToasts((prev) => [...prev, newToast]);

      // Auto Dismiss after 4000ms
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 4000);
    };

    window.addEventListener('promopulse-toast', handleToastEvent);
    return () => window.removeEventListener('promopulse-toast', handleToastEvent);
  }, []);

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const getIcon = (type: 'success' | 'info' | 'warning') => {
    switch (type) {
      case 'success':
        return <CheckCircle size={16} className="text-emerald-400" />;
      case 'warning':
        return <AlertCircle size={16} className="text-amber-400" />;
      case 'info':
      default:
        return <Info size={16} className="text-cyan-400" />;
    }
  };

  return (
    <div className="fixed top-22 right-6 z-50 pointer-events-none space-y-3 max-w-sm w-full font-sans">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="pointer-events-auto w-full bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-2xl flex items-start gap-3 relative overflow-hidden"
          >
            {/* Soft glowing line indicator */}
            <div className={`absolute top-0 left-0 w-1.5 h-full ${
              t.type === 'success' ? 'bg-emerald-500' : t.type === 'warning' ? 'bg-amber-500' : 'bg-cyan-500'
            }`} />

            <div className="shrink-0 mt-0.5">
              {getIcon(t.type)}
            </div>

            <div className="flex-1 space-y-0.5">
              <span className="text-xs font-bold text-slate-100 block">
                {t.type === 'success' ? 'Task Alert' : t.type === 'warning' ? 'System Warning' : 'Platform Update'}
              </span>
              <p className="text-[11px] text-slate-400 leading-normal">{t.message}</p>
            </div>

            <button
              onClick={() => removeToast(t.id)}
              className="text-slate-500 hover:text-slate-300 p-1 rounded-lg transition-colors cursor-pointer shrink-0 mt-0.5"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

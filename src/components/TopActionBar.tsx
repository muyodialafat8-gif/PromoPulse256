import React from 'react';
import { motion } from 'motion/react';
import { Megaphone, Flame, Palette, Code, Heart } from 'lucide-react';

interface TopActionBarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

export default function TopActionBar({ currentRoute, onNavigate }: TopActionBarProps) {
  const actions = [
    { 
      id: 'advertise', 
      label: 'Start Promotion', 
      icon: Megaphone, 
      color: 'from-cyan-500/10 to-blue-500/10 text-cyan-400 border-cyan-500/20 hover:border-cyan-500/60 shadow-cyan-500/5' 
    },
    { 
      id: 'boosting', 
      label: 'Boost Now', 
      icon: Flame, 
      color: 'from-amber-500/10 to-orange-500/10 text-amber-400 border-amber-500/20 hover:border-amber-500/60 shadow-amber-500/5' 
    },
    { 
      id: 'creative', 
      label: 'Create Design', 
      icon: Palette, 
      color: 'from-pink-500/10 to-purple-500/10 text-pink-400 border-pink-500/20 hover:border-pink-500/60 shadow-pink-500/5' 
    },
    { 
      id: 'development', 
      label: 'Build Website', 
      icon: Code, 
 color: 'from-emerald-500/10 to-teal-500/10 text-emerald-400 border-emerald-500/20 hover:border-emerald-500/60 shadow-emerald-500/5' 
    },
    { 
      id: 'community-impact', 
      label: 'Community Hub', 
      icon: Heart, 
      color: 'from-rose-500/10 to-red-500/10 text-rose-450 text-rose-400 border-rose-500/20 hover:border-rose-500/60 shadow-rose-500/5' 
    }
  ];

  return (
    <div className="w-full bg-slate-950/40 backdrop-blur-md border-b border-slate-900/60 sticky top-[72px] z-20 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory">
      <div className="flex items-center justify-start sm:justify-center gap-4 px-6 py-3.5 min-w-max sm:min-w-0 mx-auto">
        {actions.map((act) => {
          const IconComponent = act.icon;
          const isActive = currentRoute === act.id;

          return (
            <button
              key={act.id}
              onClick={() => onNavigate(act.id)}
              className={`flex items-center gap-2.5 px-5 py-2.5 text-[11px] font-mono font-bold uppercase rounded-xl border tracking-wider whitespace-nowrap transition-all duration-300 hover:scale-[1.04] active:scale-95 cursor-pointer shadow-lg snap-center ${
                isActive 
                  ? 'bg-gradient-to-r from-slate-900 to-slate-850 border-cyan-500/50 text-white shadow-cyan-500/10' 
                  : `bg-slate-900/60 ${act.color}`
              }`}
            >
              <IconComponent size={14} className={isActive ? 'text-cyan-400 animate-pulse' : ''} />
              <span>{act.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { Check, Flame, Trophy, Award, Zap, AlertCircle } from 'lucide-react';

interface PricingProps {
  onNavigate: (route: string) => void;
}

export default function Pricing({ onNavigate }: PricingProps) {
  const plans = [
    {
      id: 'basic',
      name: 'Basic Starter',
      price: '1,000',
      badge: 'Early Price',
      icon: '🌱',
      features: [
        'Normal Category Placement',
        'Standard Image / Link format support',
        'Basic analytic impressions tracking',
        'Standard SLA manual validation',
        'Targeted local audience delivery'
      ],
      isPopular: false,
      color: 'border-slate-800 bg-slate-900/60'
    },
    {
      id: 'growth',
      name: 'Growth Pack',
      price: '2,000',
      badge: 'Most Popular ⭐',
      icon: '⭐',
      features: [
        'Featured Layout position option',
        'Embed Video or graphics banner',
        'Advanced Views & click counters',
        'Priority SLA verification (4hrs)',
        'Homepage general grid delivery',
        'Auto conversion prefilled WhatsApp flow'
      ],
      isPopular: true,
      color: 'border-cyan-500 bg-gradient-to-b from-cyan-950/20 to-slate-900/90 shadow-cyan-500/5'
    },
    {
      id: 'premium',
      name: 'Premium Boost',
      price: '3,000',
      badge: 'Ultra ROI 🔥',
      icon: '🔥',
      isPopular: false,
      features: [
        'Highest prioritized rotation sorting',
        'Featured home carousel visibility',
        'Full HD embedded video support',
        'Detailed category filter locking',
        'Instant support chat lines',
        'Monthly impressions guarantee (1.2K+)',
        'Custom prefilled text copy generation'
      ],
      color: 'border-slate-800 bg-slate-900/60'
    },
    {
      id: 'vip',
      name: 'VIP Executive',
      price: '5,000',
      badge: 'Elite Exposure 🚀',
      icon: '🚀',
      isPopular: false,
      features: [
        'Top Header Billboards (Permanent rotation)',
        'Guaranteed pinned home placements',
        'VIP highlight amber layout styles',
        'Omni-channel WhatsApp & Telegram blasts',
        'Dedicated account growth specialist',
        'Instant SLA manual approvals (1 hour)',
        'Exclusive premium directory listings',
        'Custom banner asset generation help'
      ],
      color: 'border-amber-400 bg-gradient-to-b from-amber-950/15 to-slate-900/90 shadow-amber-500/5'
    }
  ];

  const handleChoose = () => {
    onNavigate('advertise');
  };

  return (
    <div className="space-y-10">
      
      {/* Page Header */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-4 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.015] to-transparent pointer-events-none" />
        <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">UNMATCHED AFFORDABILITY</span>
        <h3 className="text-3xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">Flat Rate Uganda Promotion Plans</h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          No complex billing models or daily bidding budgets. Select your required promotion level and pay a transparent single-flat rate starting from 1,000 UGX!
        </p>

        {/* Urgency ticker banner */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2 bg-amber-500/10 text-amber-400 border border-amber-500/15 rounded-xl text-xs font-sans font-semibold">
          <Zap size={14} className="animate-bounce" /> 
          <span>These are starter prices during early growth. More premium plans coming soon. Only 3 VIP Top Banner slots remaining!</span>
        </div>
      </div>

      {/* Grid of plans */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4.5">
        {plans.map((item) => (
          <div 
            key={item.id}
            className={`border rounded-2xl p-6 flex flex-col justify-between relative transition-all duration-200 hover:-translate-y-0.5 ${item.color}`}
          >
            {/* Urgency / recommendation badge */}
            <span className="absolute top-4 right-4 bg-slate-950/70 border border-slate-800 text-[9px] font-black font-mono tracking-wider py-0.5 px-2 rounded-md text-cyan-400 uppercase">
              {item.badge}
            </span>

            {/* Title and price info */}
            <div className="space-y-4">
              <div className="space-y-1.5 pt-2">
                <span className="text-3xl block">{item.icon}</span>
                <h4 className="text-sm font-sans font-extrabold text-slate-200 tracking-tight">{item.name}</h4>
              </div>

              <div className="flex items-baseline gap-1 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/40">
                <span className="text-xl font-black font-mono text-white">{item.price}</span>
                <span className="text-xs font-mono font-bold text-slate-400">UGX</span>
                <span className="text-[9px] text-slate-500 font-mono italic ml-auto leading-none">/ campaign</span>
              </div>

              {/* Feature list */}
              <ul className="space-y-2.5 pt-4">
                {item.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] text-slate-300 leading-normal font-sans">
                    <Check size={12} className="text-cyan-400 mt-0.5 min-w-3" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Choose button */}
            <div className="pt-6">
              <button
                onClick={handleChoose}
                className={`w-full py-3 rounded-xl font-sans font-bold text-xs tracking-wider uppercase transition-all shadow cursor-pointer ${
                  item.isPopular 
                    ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/10' 
                    : 'bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white'
                }`}
              >
                Promote Level
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Support advisory footer */}
      <div className="max-w-2xl mx-auto p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center gap-3 justify-center text-center">
        <div className="flex items-center gap-2 text-amber-400">
          <AlertCircle size={16} />
          <span className="font-bold text-slate-200 font-sans tracking-tight">“These are starter prices during early growth. More premium plans coming soon.”</span>
        </div>
        <p className="text-xs text-slate-400 font-sans leading-relaxed">
          Contact support to negotiate massive multi-week bulk discounts or structured enterprise integrations on the WhatsApp network. We respond directly within minutes.
        </p>
      </div>

    </div>
  );
}

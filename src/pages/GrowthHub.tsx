import React, { useState, useEffect } from 'react';
import { 
  Briefcase, ShieldCheck, Flame, ShoppingBag, Eye, HelpCircle, ArrowRight, Settings, ExternalLink, RefreshCw, Compass, AlertCircle, Zap, DollarSign, UserCheck, Star
} from 'lucide-react';
import { dbService } from '../services/db';
import { GrowthPack, Order } from '../types';

interface GrowthHubProps {
  onNavigate: (route: string) => void;
}

export default function GrowthHub({ onNavigate }: GrowthHubProps) {
  const [packs, setPacks] = useState<GrowthPack[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'setup' | 'growth' | 'ideas' | 'packs' | 'earnings'>('all');
  
  // Track selected tier per pack inside local state (defaulting to 'upgrade')
  const [selectedTiers, setSelectedTiers] = useState<Record<string, 'free' | 'upgrade' | 'vip'>>({});

  useEffect(() => {
    loadPacks();
  }, []);

  const loadPacks = () => {
    setLoading(true);
    dbService.getGrowthPacks()
      .then(loaded => {
        setPacks(loaded);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleActionClick = (pack: GrowthPack, actionName: string) => {
    const tier = selectedTiers[pack.id] || 'upgrade';
    const settings = dbService.getSettings();
    const phone = settings.whatsappNumber || '256766051929';
    
    let tierLabel = "Paid Upgrade Support";
    let priceUgx = pack.priceUpgradeUgx;
    if (tier === 'free') {
      tierLabel = "Free Preview / Basic Guidance";
      priceUgx = 0;
    } else if (tier === 'vip') {
      tierLabel = "VIP Priority Support";
      priceUgx = pack.priceVipUgx;
    }

    const message = `Hi PromoPulse Pro! I want to request a service from the GROWTH & BUSINESS SUPPORT HUB.

💼 SUPPORT SEGMENT:
• Service Category: ${pack.title}
• Chosen Plan: ${tierLabel.toUpperCase()}
• Price level: ${priceUgx.toLocaleString()} UGX
• Action triggered: ${actionName.toUpperCase()}

I agree to PromoPulse trust conditions. Let's sync on WhatsApp to start setup!`;

    // Track conversions
    dbService.trackWhatsAppConversion();

    // Draft a pending order in background (Firebase-ready)
    const orderDraft: Order = {
      id: `PP-GRW-${Date.now().toString().slice(-4)}`,
      userId: 'admin-user',
      adId: `growth-${pack.id}`,
      adTitle: `Growth Service: ${pack.title} (${tierLabel})`,
      plan: 'growth' as any,
      adType: 'link',
      duration: '30 Days',
      placement: 'Normal',
      priceUgx: priceUgx,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    dbService.saveOrder(orderDraft);

    const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
  };

  const setTierForPack = (packId: string, tier: 'free' | 'upgrade' | 'vip') => {
    setSelectedTiers(prev => ({
      ...prev,
      [packId]: tier
    }));
  };

  const filteredPacks = packs.filter(p => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <div className="space-y-10">
      
      {/* Header card banner */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-5 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.015] to-transparent pointer-events-none" />
        <div className="inline-flex items-center gap-1.5 bg-emerald-400/10 text-emerald-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-emerald-400/20 shadow-md">
          <Briefcase size={12} className="animate-spin" /> Growth & Marketing Incubator
        </div>
        <h3 className="text-3xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">💼 Growth & Business Support Hub</h3>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Unlock verified strategies to establish premium Ugandan startups, expand client lists, optimize local checkout flows, and monetize dynamic skill sets safely.
        </p>

        {/* Global trust note warning */}
        <div className="p-4 bg-emerald-950/20 rounded-2xl border border-emerald-500/10 text-xs font-sans text-emerald-400/90 leading-relaxed max-w-2xl mx-auto flex items-center gap-3">
          <AlertCircle size={22} className="text-emerald-400 shrink-0" />
          <span className="text-left font-medium">
            <strong>TRUST NOTE:</strong> This section provides tools, strategies, and guidance for building real digital income opportunities. It does not guarantee earnings or investment returns.
          </span>
        </div>
      </div>

      {/* Filter Tabs layout */}
      <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
        {(['all', 'setup', 'growth', 'ideas', 'packs', 'earnings'] as const).map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 text-xs font-mono uppercase font-bold rounded-xl border transition-all cursor-pointer ${
              activeFilter === filter 
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' 
                : 'bg-slate-950 border-slate-850 text-slate-450 hover:text-slate-200 text-slate-400'
            }`}
          >
            {filter === 'all' ? 'All Guides' : filter === 'setup' ? 'Setup Guides' : filter.replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Products list Area */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-2 text-slate-400">
          <RefreshCw size={24} className="animate-spin text-emerald-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500">Retrieving business support list...</span>
        </div>
      ) : filteredPacks.length === 0 ? (
        <div className="text-center py-16 rounded-xl border border-dashed border-slate-850 max-w-lg mx-auto">
          <Compass size={32} className="mx-auto text-slate-700 mb-2 animate-pulse" />
          <p className="text-xs font-mono uppercase text-slate-400 font-bold">Category empty</p>
          <p className="text-xs text-slate-500 mt-1">Check back shortly as we formulate new compliant support structures.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto font-sans">
          {filteredPacks.map((pack) => {
            const currentTier = selectedTiers[pack.id] || 'upgrade';
            
            // Map actions based on package category or category type
            const renderActionButtons = () => {
              if (pack.category === 'setup') {
                return (
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => handleActionClick(pack, 'Get Started')}
                      className="py-2.5 text-xs font-bold font-mono uppercase bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      🚀 Get Started
                    </button>
                    <button 
                      onClick={() => handleActionClick(pack, 'Ask Guidance')}
                      className="py-2.5 text-xs font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      💬 Ask Guidance
                    </button>
                  </div>
                );
              }
              if (pack.category === 'growth') {
                return (
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => handleActionClick(pack, 'Boost My Growth')}
                      className="py-2.5 text-xs font-bold font-mono uppercase bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      ⚡ Boost My Growth
                    </button>
                    <button 
                      onClick={() => handleActionClick(pack, 'Get Strategy Plan')}
                      className="py-2.5 text-xs font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      📋 Get Strategy Plan
                    </button>
                  </div>
                );
              }
              if (pack.category === 'ideas') {
                return (
                  <div className="grid grid-cols-3 gap-1.5">
                    <button 
                      onClick={() => handleActionClick(pack, 'Buy Idea Pack')}
                      className="py-2.5 text-[10px] font-bold font-mono uppercase bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      📦 Buy Idea Pack
                    </button>
                    <button 
                      onClick={() => handleActionClick(pack, 'View Ideas')}
                      className="py-2.5 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      👁️ View Ideas
                    </button>
                    <button 
                      onClick={() => handleActionClick(pack, 'Ask Details')}
                      className="py-2.5 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      💬 Details
                    </button>
                  </div>
                );
              }
              if (pack.category === 'packs') {
                return (
                  <div className="grid grid-cols-3 gap-1.5">
                    <button 
                      onClick={() => handleActionClick(pack, 'Buy Pack')}
                      className="py-2.5 text-[10px] font-bold font-mono uppercase bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      🛍️ Buy Pack
                    </button>
                    <button 
                      onClick={() => handleActionClick(pack, 'Customize Pack')}
                      className="py-2.5 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      🛠️ Customize
                    </button>
                    <button 
                      onClick={() => handleActionClick(pack, 'Get Started')}
                      className="py-2.5 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                    >
                      ⚡ Start
                    </button>
                  </div>
                );
              }
              // earnings
              return (
                <div className="grid grid-cols-3 gap-1.5">
                  <button 
                    onClick={() => handleActionClick(pack, 'Learn More')}
                    className="py-2.5 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    🔍 Learn More
                  </button>
                  <button 
                    onClick={() => handleActionClick(pack, 'Get Guide')}
                    className="py-2.5 text-[10px] font-bold font-mono uppercase bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    📖 Get Guide
                  </button>
                  <button 
                    onClick={() => handleActionClick(pack, 'Start Now')}
                    className="py-2.5 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    🎯 Start Now
                  </button>
                </div>
              );
            };

            return (
              <div 
                key={pack.id}
                className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between gap-5 relative overflow-hidden"
              >
                {pack.isBestSeller && (
                  <div className="absolute top-3 right-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono font-black uppercase px-2.5 py-1 rounded-md flex items-center gap-1 depth-project-sm">
                    <Star size={8} fill="currentColor" /> BEST SELLER
                  </div>
                )}

                <div className="space-y-4">
                  {/* Category badge */}
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-950 text-emerald-400 border border-emerald-500/10 inline-block depth-project-sm">
                    {pack.category} Support
                  </span>

                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h4 className="text-base font-extrabold text-slate-100 tracking-tight leading-tight">{pack.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{pack.description}</p>
                  </div>

                  {/* Bullet features subitems */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">Scope Items Offered:</span>
                    <ul className="text-xs font-sans text-slate-300 space-y-1 bg-slate-950/40 p-3 rounded-xl border border-slate-855/50">
                      {pack.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-slate-300">
                          <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                          <span className="text-slate-350">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* MONETIZATION LEVEL SELECTION MATRIX */}
                  <div className="space-y-2 pt-2 border-t border-slate-850/60 font-sans">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-550 block text-slate-400">Select Monetized Tier:</span>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono select-none">
                      
                      <div 
                        onClick={() => setTierForPack(pack.id, 'free')}
                        className={`p-2 rounded-xl border cursor-pointer transition-all ${
                          currentTier === 'free'
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-350 font-bold'
                            : 'bg-slate-950 border-slate-850 text-slate-450 hover:text-slate-300'
                        }`}
                      >
                        <span className="block uppercase text-[80%] opacity-80">1. Basic / Free</span>
                        <strong className="block mt-0.5 text-emerald-400">FREE Preview</strong>
                      </div>

                      <div 
                        onClick={() => setTierForPack(pack.id, 'upgrade')}
                        className={`p-2 rounded-xl border cursor-pointer transition-all ${
                          currentTier === 'upgrade'
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-350 font-bold'
                            : 'bg-slate-950 border-slate-850 text-slate-450 hover:text-slate-300'
                        }`}
                      >
                        <span className="block uppercase text-[80%] opacity-80">2. Full Support</span>
                        <strong className="block mt-0.5 text-emerald-400">{(pack.priceUpgradeUgx).toLocaleString()} UGX</strong>
                      </div>

                      <div 
                        onClick={() => setTierForPack(pack.id, 'vip')}
                        className={`p-2 rounded-xl border cursor-pointer transition-all ${
                          currentTier === 'vip'
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-350 font-bold'
                            : 'bg-slate-950 border-slate-850 text-slate-450 hover:text-slate-300'
                        }`}
                      >
                        <span className="block uppercase text-[80%] opacity-80">3. VIP Priority</span>
                        <strong className="block mt-0.5 text-amber-400">{(pack.priceVipUgx).toLocaleString()} UGX</strong>
                      </div>

                    </div>
                  </div>
                </div>

                {/* SERVICE ACTUATOR BUTTONS */}
                <div className="pt-3 border-t border-slate-850/60 font-sans">
                  {renderActionButtons()}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Trust reassurance notice footer */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 text-center text-xs text-slate-400 max-w-xl mx-auto flex items-center justify-center gap-2 font-mono">
        📌 <strong>Reliability Check:</strong> Upgrade to VIP for instant responsiveness within minutes. Manual UGX payouts supported on Kampala networks.
      </div>

    </div>
  );
}

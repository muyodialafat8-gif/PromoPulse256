import React, { useState, useEffect } from 'react';
import { 
  Lightbulb, ShieldCheck, Flame, Cpu, Eye, ExternalLink, Sparkles, MessageCircle, RefreshCw, Compass, DollarSign
} from 'lucide-react';
import { dbService } from '../services/db';
import { Idea } from '../types';
import { SmartAdPlacement } from '../components/SmartAdPlacement';

interface IdeasMarketplaceProps {
  onNavigate: (route: string) => void;
}

export default function IdeasMarketplace({ onNavigate }: IdeasMarketplaceProps) {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'startup' | 'app-concept' | 'business-system'>('all');

  useEffect(() => {
    loadIdeas();
  }, []);

  const loadIdeas = () => {
    setLoading(true);
    dbService.getIdeas()
      .then(loaded => {
        setIdeas(loaded);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleAction = (idea: Idea, actionType: string, pricingOption?: string) => {
    const settings = dbService.getSettings();
    const phone = settings.whatsappNumber || '256766051929';
    
    let priceLabel = idea.priceOnly;
    if (pricingOption === 'Idea + UI') priceLabel = idea.priceUi;
    if (pricingOption === 'Full Concept') priceLabel = idea.priceFull;

    const message = `Hi PromoPulse Pro! I'm interested in acquiring an IDEA CONCEPT from your Ideas Marketplace.

💡 IDEA PROFILE:
• Name: ${idea.title}
• Category: ${idea.category.toUpperCase()}
• Selection Tier: ${pricingOption || 'Idea Only'} (${priceLabel} UGX)
• Action Hook: ${actionType.toUpperCase()}

Please sync with me to deliver the concept blueprint, design assets, and discuss Airtel/MTN Uganda Shillings payment steps.`;

    dbService.trackWhatsAppConversion();

    // Log pending order representation
    const tempOrder = {
      id: `PP-IDEA-${Date.now().toString().slice(-4)}`,
      userId: 'admin-user',
      adId: `idea-${idea.id}`,
      adTitle: `Idea Concept: ${idea.title}`,
      plan: 'basic' as any,
      adType: 'link' as any,
      duration: '30 Days',
      placement: 'Normal' as any,
      priceUgx: parseInt(priceLabel.split('–')[0].replace(/\D/g, '')) || 20000,
      status: 'pending' as any,
      createdAt: new Date().toISOString()
    };
    dbService.saveOrder(tempOrder);

    const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
  };

  const filteredIdeas = ideas.filter(i => {
    if (selectedCategory === 'all') return true;
    return i.category === selectedCategory;
  });

  return (
    <div className="space-y-10">
      
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-4 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/[0.015] to-transparent pointer-events-none" />
        <div className="inline-flex items-center gap-1.5 bg-amber-400/10 text-amber-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-amber-400/20 shadow-md">
          <Lightbulb size={12} className="animate-pulse" /> Scalable Tech-Business blue-prints
        </div>
        <h3 className="text-3xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">💡 Ideas Marketplace</h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          Premium validated tech models, detailed application layouts, user validation formulas, and localized market strategies created for Ugandan entrepreneurs.
        </p>

        {/* Support bullet limits */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-mono text-slate-400 pt-3 border-t border-slate-800/80">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck size={14} /> Validated market potential metrics
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 text-amber-400">
            <Flame size={14} /> Pricing models from 20,000 UGX
          </span>
        </div>
      </div>

      {/* Filter Categories list */}
      <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
        {(['all', 'startup', 'app-concept', 'business-system'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs font-mono uppercase font-bold rounded-xl border transition-all cursor-pointer ${
              selectedCategory === cat 
                ? 'bg-amber-500/15 border-amber-500/35 text-amber-300' 
                : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat === 'all' ? 'All categories' : cat.replace('-', ' ')}s
          </button>
        ))}
      </div>

      {/* Main Grid Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-2 text-slate-400">
          <RefreshCw size={24} className="animate-spin text-amber-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500">Retrieving ideas directory list...</span>
        </div>
      ) : filteredIdeas.length === 0 ? (
        <div className="text-center py-16 rounded-xl border border-dashed border-slate-850 max-w-lg mx-auto">
          <Compass size={32} className="mx-auto text-slate-700 mb-2 animate-pulse" />
          <p className="text-xs font-mono uppercase text-slate-450 text-slate-400">No Concepts Available</p>
          <p className="text-xs text-slate-550 mt-1 mt-1 text-slate-500">Check back shortly as we curate and register validated startup specs.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredIdeas.flatMap((idea, index) => {
            const card = (
              <div 
                key={idea.id}
                className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between gap-5 relative overflow-hidden"
              >
                {idea.isFeatured && (
                  <div className="absolute top-3 right-3 bg-amber-555/10 border border-amber-500/20 text-amber-400 text-[9px] font-mono font-black uppercase px-2.5 py-1 rounded-md depth-project-sm">
                    ★ PREMIUM POTENTIAL
                  </div>
                )}

                <div className="space-y-4">
                  {/* Header Labels */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-950 text-amber-400 border border-amber-500/10 inline-block depth-project-sm">
                      {idea.category.replace('-', ' ')}
                    </span>
                    {(() => {
                      const hash = idea.id.charCodeAt(idea.id.length - 1) || 0;
                      let statusLabel = 'Available';
                      let statusColor = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25';
                      if (hash % 4 === 0) {
                        statusLabel = 'Renting';
                        statusColor = 'bg-blue-500/10 text-blue-400 border-blue-500/25';
                      } else if (hash % 4 === 1) {
                        statusLabel = 'Reserved';
                        statusColor = 'bg-amber-500/10 text-amber-400 border-amber-500/25';
                      } else if (hash % 4 === 2) {
                        statusLabel = 'Sold';
                        statusColor = 'bg-rose-500/10 text-rose-400 border-rose-500/25';
                      }
                      return (
                        <span className={`text-[9px] font-mono font-extrabold uppercase tracking-widest px-2.5 py-1 rounded border inline-flex items-center gap-1 ${statusColor}`}>
                          <span className="w-1 h-1 rounded-full bg-current animate-pulse" />
                          {statusLabel}
                        </span>
                      );
                    })()}
                  </div>

                  {/* Text Body info */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-sans font-extrabold text-slate-100 tracking-tight">{idea.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{idea.description}</p>
                  </div>

                  {/* PRICING OPTIONS MATRIX DISPLAY */}
                  <div className="space-y-1.5 p-3.5 bg-slate-950 rounded-xl border border-slate-855/65">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1">Pricing tiers:</span>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                      <div 
                        onClick={() => handleAction(idea, 'Buy Idea Only', 'Idea Only')}
                        className="p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all"
                      >
                        <span className="text-slate-500 block uppercase font-mono text-[80%]">Idea Only</span>
                        <strong className="text-amber-400 block font-mono font-black mt-0.5">{idea.priceOnly}</strong>
                      </div>
                      <div 
                        onClick={() => handleAction(idea, 'Buy Idea + UI Blueprint', 'Idea + UI')}
                        className="p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-amber-500/45 cursor-pointer transition-all"
                      >
                        <span className="text-slate-500 block uppercase font-mono text-[80%]">Idea + UI</span>
                        <strong className="text-cyan-400 block font-mono font-black mt-0.5">{idea.priceUi}</strong>
                      </div>
                      <div 
                        onClick={() => handleAction(idea, 'Buy Full Concept File', 'Full Concept')}
                        className="p-2 rounded bg-slate-900/60 border border-slate-800 hover:border-amber-500/50 cursor-pointer transition-all"
                      >
                        <span className="text-slate-500 block uppercase font-mono text-[80%]">Full Concept</span>
                        <strong className="text-emerald-400 block font-mono font-black mt-0.5">{idea.priceFull}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ACTION BUTTON CHECKS */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-850/60">
                  <button 
                    onClick={() => handleAction(idea, 'Buy Idea', 'Idea Only')}
                    className="py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-[9px] uppercase tracking-wider transition-all hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    💡 Buy Idea
                  </button>
                  <button 
                    onClick={() => handleAction(idea, 'Customize Idea', 'Idea + UI')}
                    className="py-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-750 text-slate-350 hover:text-slate-100 font-mono font-bold text-[9px] uppercase tracking-wider transition-all hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    🛠️ Customize
                  </button>
                  <button 
                    onClick={() => handleAction(idea, 'Ask Details', 'Full Concept')}
                    className="py-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-750 text-slate-350 hover:text-slate-105 font-mono font-bold text-[9px] uppercase tracking-wider transition-all hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    💬 Inquire
                  </button>
                </div>
              </div>
            );

            if ((index + 1) % 3 === 0) {
              return [card, <SmartAdPlacement key={`ad-market-${index}`} placement="Marketplace Featured Ad" />];
            }
            return [card];
          })}
        </div>
      )}

      {/* early warning footer notice */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 text-center text-xs text-slate-400 max-w-xl mx-auto">
        📌 <strong>Marketplace rule limits:</strong> Every transaction generates direct WhatsApp alerts, allowing instant communication of design assets, database setups, or layout schemas.
      </div>

    </div>
  );
}

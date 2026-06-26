import React, { useState, useEffect } from 'react';
import { Award, CheckCircle, ExternalLink, ArrowUpRight, Zap } from 'lucide-react';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  link: string;
  description?: string;
  desc?: string;
}

interface PortfolioProps {
  onNavigate: (route: string) => void;
}

const DEFAULT_PORTFOLIO: PortfolioItem[] = [];

export default function Portfolio({ onNavigate }: PortfolioProps) {
  const [items, setItems] = useState<PortfolioItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("promopulse_portfolio");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.length > 0) {
          setItems(parsed);
        } else {
          setItems(DEFAULT_PORTFOLIO);
        }
      } catch (e) {
        setItems(DEFAULT_PORTFOLIO);
      }
    } else {
      localStorage.setItem("promopulse_portfolio", JSON.stringify(DEFAULT_PORTFOLIO));
      setItems(DEFAULT_PORTFOLIO);
    }
  }, []);

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-left">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">SUCCESS BLUEPRINTS</span>
          <h3 className="text-2xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">Verified Success Stories</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            PromoPulse Pro digital agency enables micro-conversions. Inspect portfolios and local campaigns scaled using our flat-rate placement boards.
          </p>
        </div>
        <button
          onClick={() => onNavigate('services')}
          className="px-6 py-3 rounded-xl bg-cyan-500 font-sans font-bold text-xs text-slate-950 tracking-wider hover:bg-cyan-400 shadow-md shadow-cyan-500/10 flex items-center gap-1 cursor-pointer whitespace-nowrap self-stretch md:self-auto justify-center"
        >
          Explore Case Studies <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Case studies 3D mockups grid layout */}
      <div className="perspective-container grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((caseStudy) => (
          <div 
            key={caseStudy.id}
            className="p-6 card-3d glass-3d rounded-2xl flex flex-col justify-between min-h-[300px] group text-left overflow-hidden relative"
          >
            {/* Screen Glass Glow Accent */}
            <div className="absolute -inset-10 bg-gradient-to-tr from-cyan-500/5 via-indigo-500/0 to-transparent rounded-full blur-2xl group-hover:from-cyan-500/10 transition-all pointer-events-none" />

            <div className="space-y-4">
              {/* Browser Mockup Top Bar Utility Dots */}
              <div className="flex items-center gap-1.5 pb-3 border-b border-slate-800/60 mb-2 depth-project-sm">
                <span className="w-2 h-2 rounded-full bg-red-500/60" />
                <span className="w-2 h-2 rounded-full bg-amber-500/60" />
                <span className="w-2 h-2 rounded-full bg-green-500/60" />
                <span className="text-[7.5px] font-mono text-slate-600 ml-auto uppercase tracking-widest">LIVE MOCKUP</span>
              </div>

              <span className="text-[9px] font-mono tracking-widest font-black uppercase text-cyan-400 bg-cyan-500/5 px-2.5 py-1 rounded-md border border-cyan-500/15 inline-block depth-project-sm">
                {caseStudy.category}
              </span>
              <h4 className="font-sans font-extrabold text-sm text-slate-100 tracking-tight leading-snug uppercase group-hover:text-cyan-400 transition-colors depth-project-md">
                {caseStudy.title}
              </h4>
              <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3 depth-project-sm">
                {caseStudy.description || caseStudy.desc || "Verified digital campaign optimized on the PromoPulse network."}
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-800/80 pt-4 mt-4">
              <div className="text-[10.5px] text-slate-500 font-mono flex items-center gap-1.5 justify-center mb-1">
                <CheckCircle size={12} className="text-emerald-400" /> Platform Verified Audited Campaign
              </div>

              {caseStudy.link && (
                <a 
                  href={caseStudy.link}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="w-full py-2.5 bg-slate-950 border border-slate-800 hover:border-cyan-500/30 text-slate-200 hover:text-white rounded-xl text-xs font-mono font-bold uppercase transition flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <span>Open Demo Link</span> <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

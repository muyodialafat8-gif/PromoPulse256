import React, { useState, useEffect } from 'react';
import { Search, Grid, Eye, ExternalLink, Compass } from 'lucide-react';
import { Ad } from '../types';
import { dbService } from '../services/db';

interface CategoriesProps {
  filterCategory: string;
  onFilterCategory: (category: string) => void;
}

export default function Categories({ filterCategory, onFilterCategory }: CategoriesProps) {
  const [ads, setAds] = useState<Ad[]>([]);
  const [searchText, setSearchText] = useState('');

  // Load ads
  useEffect(() => {
    dbService.getAds().then(loaded => {
      setAds(loaded);
    });
  }, []);

  const categories = ['All Network', 'Businesses', 'Betting', 'Movies', 'Telegram', 'WhatsApp Groups', 'Services', 'Websites', 'Offers'];

  // Handle ad click
  const handleAdClick = (ad: Ad) => {
    dbService.trackAdClick(ad.id);
    window.open(ad.url, '_blank', 'noreferrer');
    
    // Refresh local lists count
    dbService.getAds().then(loaded => setAds(loaded));
  };

  const filteredAds = ads.filter(ad => {
    const matchesCategory = filterCategory === 'All Network' || ad.category === filterCategory;
    const matchesSearch = ad.title.toLowerCase().includes(searchText.toLowerCase()) || 
                          ad.description.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch && ad.status === 'active';
  });

  return (
    <div className="space-y-8">
      
      {/* Category selector pills and active title */}
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold font-sans text-slate-100 flex items-center gap-2">
              <Grid size={20} className="text-cyan-400" /> Promotion Directories
            </h3>
            <p className="text-xs text-slate-400">Discover or filter live advertisements currently broadcasting across our digital channels.</p>
          </div>

          {/* Directory Search box */}
          <div className="relative w-full md:w-72">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
              <Search size={14} />
            </span>
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search active lists..."
              className="w-full text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-800 focus:border-cyan-500/50 rounded-xl py-2 pl-9 pr-4 focus:outline-none"
            />
          </div>
        </div>

        {/* Categories filters scrollbar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
          {categories.map((cat) => {
            const active = filterCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onFilterCategory(cat)}
                className={`px-4 py-2 text-xs font-sans font-bold whitespace-nowrap rounded-xl border transition-all cursor-pointer ${
                  active 
                    ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40 shadow-sm' 
                    : 'bg-slate-900 text-slate-400 border-slate-800/80 hover:border-slate-700/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory listings results */}
      {filteredAds.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAds.map((ad) => (
            <div 
              key={ad.id}
              onClick={() => handleAdClick(ad)}
              className={`p-5 rounded-2xl bg-slate-900 border hover:border-slate-750/80 cursor-pointer shadow-lg hover:shadow-xl transition-all group flex flex-col justify-between gap-4 h-60 relative ${
                ad.isVIP ? 'border-amber-400/30 bg-gradient-to-tr from-amber-500/5 to-slate-900' : 'border-slate-800/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-25">
                  <span className={`text-[9px] font-mono font-bold tracking-widest px-2 py-0.5 rounded uppercase ${
                    ad.isVIP 
                      ? 'bg-amber-400/10 text-amber-400 border border-amber-400/25' 
                      : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/15'
                  }`}>
                    {ad.isVIP ? '⚡ VIP AD' : ad.plan.toUpperCase()}
                  </span>
                  <span className="text-[9.5px] font-mono text-slate-500 uppercase">{ad.category}</span>
                </div>
                
                <h4 className="font-sans font-extrabold text-[14px] text-slate-200 uppercase group-hover:text-cyan-400 transition-colors line-clamp-2 leading-tight tracking-tight">
                  {ad.title}
                </h4>
                <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3">
                  {ad.description}
                </p>
              </div>

              {/* Stats & direct link footer */}
              <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                <div className="flex items-center gap-3 text-[10.5px] font-mono text-slate-500">
                  <span className="flex items-center gap-1"><Eye size={12} /> {ad.views}</span>
                  <span className="flex items-center gap-1"><Compass size={12} /> {ad.clicks}</span>
                </div>
                <span className="text-xs font-sans font-bold text-cyan-400 group-hover:underline flex items-center gap-0.5">
                  Visit Project <ExternalLink size={10} />
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900/40 border border-slate-800/80 p-12 rounded-2xl text-center text-slate-500 font-sans text-sm max-w-lg mx-auto space-y-2">
          <span>⚠️</span>
          <p className="font-semibold text-slate-400">No active promotions found in this selection.</p>
          <span className="text-xs text-slate-500 font-normal block leading-snug">
            Try adjusting your query filter, browse other networks, or launch your own ad promotion to go live today.
          </span>
        </div>
      )}

    </div>
  );
}

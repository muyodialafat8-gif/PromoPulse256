import React, { useState, useEffect } from 'react';
import { Award, Compass, Eye, Flame, Trophy, TrendingUp } from 'lucide-react';
import { Ad } from '../types';
import { dbService } from '../services/db';

export default function Leaderboard() {
  const [ads, setAds] = useState<Ad[]>([]);

  useEffect(() => {
    dbService.getAds().then(loaded => setAds(loaded));
  }, []);

  const sortedByClicks = [...ads].sort((a, b) => b.clicks - a.clicks);
  const sortedByViews = [...ads].sort((a, b) => b.views - a.views);

  return (
    <div className="space-y-10">
      
      {/* Leaderboard banner */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800/80 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">HIGH CONVERSION CHAMPIONS</span>
          <h3 className="text-2xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">The Performance Leaderboard</h3>
          <p className="text-xs text-slate-400 font-sans">Celebrate the highest converting promotions currently broadcasting live across our organic pools.</p>
        </div>
        <div className="w-12 h-12 bg-amber-500/10 text-amber-400 border border-amber-550/20 rounded-full flex items-center justify-center text-xl shadow animate-pulse">
          <Trophy size={20} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Leaderboard left: Most Clicks (Conversions) */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <TrendingUp size={16} className="text-cyan-400" />
            <h4 className="text-sm font-sans font-bold text-slate-200">Top Boosted Campaigns (By Clicks)</h4>
          </div>

          <div className="space-y-3">
            {sortedByClicks.slice(0, 5).map((ad, i) => {
              const medals = ['🥇', '🥈', '🥉', '04', '05'];
              return (
                <div 
                  key={ad.id}
                  className="flex items-center justify-between p-3.5 bg-slate-950/40 border border-slate-850/40 hover:border-slate-800 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-lg font-mono font-black select-none">{medals[i]}</span>
                    <div>
                      <h5 className="text-xs font-sans font-bold text-slate-200 uppercase line-clamp-1">{ad.title}</h5>
                      <p className="text-[10px] font-mono text-slate-500 uppercase mt-0.5">{ad.category} Network</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-cyan-400">{ad.clicks.toLocaleString()}</span>
                    <span className="text-[9px] uppercase font-mono text-slate-500 block">Clicks</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard right: Most Impressions (Views) */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Eye size={16} className="text-cyan-400" />
            <h4 className="text-sm font-sans font-bold text-slate-200">Most Viewed Positions (By Impressions)</h4>
          </div>

          <div className="space-y-3">
            {sortedByViews.slice(0, 5).map((ad, i) => {
              const medals = ['🥇', '🥈', '🥉', '04', '05'];
              return (
                <div 
                  key={ad.id}
                  className="flex items-center justify-between p-3.5 bg-slate-950/40 border border-slate-850/40 hover:border-slate-800 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-lg font-mono font-black select-none">{medals[i]}</span>
                    <div>
                      <h5 className="text-xs font-sans font-bold text-slate-200 uppercase line-clamp-1">{ad.title}</h5>
                      <p className="text-[10px] font-mono text-slate-500 uppercase mt-0.5">{ad.category} Network</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-indigo-400">{ad.views.toLocaleString()}</span>
                    <span className="text-[9px] uppercase font-mono text-slate-500 block">Impressions</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}

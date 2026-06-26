import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Compass, Eye, RefreshCw, BarChart2, Plus, Clock, ExternalLink } from 'lucide-react';
import { Ad, Order } from '../types';
import { dbService } from '../services/db';

interface DashboardProps {
  onNavigate: (route: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [ads, setAds] = useState<Ad[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Collect user-relevant ads (e.g. admin-user ads or all for demo ease)
    dbService.getAds().then(loadedAds => setAds(loadedAds));
    dbService.getOrders().then(loadedOrders => setOrders(loadedOrders));
  }, []);

  const activeAdsCount = ads.filter(a => a.status === 'active').length;
  const pendingAdsCount = ads.filter(a => a.status === 'pending').length;
  const totalViews = ads.reduce((sum, a) => sum + a.views, 0);
  const totalClicks = ads.reduce((sum, a) => sum + a.clicks, 0);

  const handleRenewAd = (ad: Ad) => {
    // Simple mock renew triggers Advertise page with prefilled properties
    onNavigate('advertise');
  };

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="p-8 rounded-2xl card-3d glass-3d-glowing border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
        <div className="space-y-1 depth-project-sm">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">EXECUTIVE COCKPIT</span>
          <h3 className="text-2xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">Your Promoter Dashboard</h3>
          <p className="text-xs text-slate-400 font-sans">Manage your active, pending, and archived promotion listings. Review live click conversions in real-time.</p>
        </div>
        <button
          onClick={() => onNavigate('advertise')}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 text-xs font-bold text-white font-sans flex items-center gap-1.5 cursor-pointer shadow hover:scale-101 transition-all self-stretch md:self-auto justify-center btn-3d shine-sweep glow-border"
        >
          Create Ad Campaign <Plus size={14} />
        </button>
      </div>

      {/* Overview Analytics Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4.5">
        <div className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between h-28">
          <span className="text-[10px] uppercase font-mono text-slate-500 block leading-none depth-project-sm">Active Campaigns</span>
          <span className="text-2xl font-black font-mono text-white tracking-tight mt-1.5 block depth-project-md">{activeAdsCount}</span>
          <span className="text-[10px] text-emerald-400 font-sans flex items-center gap-1 mt-auto depth-project-sm">● Rotation Live</span>
        </div>
        <div className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between h-28">
          <span className="text-[10px] uppercase font-mono text-slate-500 block leading-none depth-project-sm">Verification pending</span>
          <span className="text-2xl font-black font-mono text-slate-350 tracking-tight mt-1.5 block depth-project-md">{pendingAdsCount}</span>
          <span className="text-[10px] text-amber-500 font-sans flex items-center gap-1 mt-auto depth-project-sm">⏳ SLA reviews active</span>
        </div>
        <div className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between h-28">
          <span className="text-[10px] uppercase font-mono text-slate-500 block leading-none depth-project-sm">Overall Impressions</span>
          <span className="text-2xl font-black font-mono text-indigo-400 tracking-tight mt-1.5 block depth-project-md">{totalViews.toLocaleString()}</span>
          <span className="text-[10px] text-slate-400 font-sans flex items-center gap-1 mt-auto depth-project-sm"><Eye size={12} /> Real views tracking</span>
        </div>
        <div className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between h-28">
          <span className="text-[10px] uppercase font-mono text-slate-500 block leading-none depth-project-sm">Click Conversions</span>
          <span className="text-2xl font-black font-mono text-cyan-400 tracking-tight mt-1.5 block depth-project-md">{totalClicks.toLocaleString()}</span>
          <span className="text-[10px] text-cyan-400/80 font-sans flex items-center gap-1 mt-auto depth-project-sm"><Compass size={12} /> Target links opened</span>
        </div>
      </div>

      {/* Ads List Management Panel */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
          <LayoutDashboard size={16} className="text-cyan-400" />
          <h4 className="text-sm font-sans font-bold text-slate-200">Active / Draft Campaign Portfolios</h4>
        </div>

        {ads.length > 0 ? (
          <div className="space-y-4">
            {ads.map((ad) => {
              const live = ad.status === 'active';
              return (
                <div 
                  key={ad.id}
                  className="p-4 bg-slate-950/40 border border-slate-850/60 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-100 uppercase tracking-tight">{ad.title}</span>
                      <span className={`px-2 py-0.5 rounded text-[8.5px] font-bold font-mono tracking-wider uppercase ${
                        live ? 'bg-green-500/10 text-green-400 border border-green-500/15' : 'bg-slate-800 text-slate-550'
                      }`}>
                        {ad.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 text-[10px] font-mono text-slate-500">
                      <span>Plac.: <strong className="text-slate-400">{ad.placement}</strong></span>
                      <span>Cat.: <strong className="text-slate-400">{ad.category}</strong></span>
                      <span>Timeline: <strong className="text-slate-400">{ad.duration}</strong></span>
                    </div>
                  </div>

                  {/* Renew & Analytics shortcut controls */}
                  <div className="flex items-center gap-3.5 self-end sm:self-auto">
                    <div className="text-right hidden md:block">
                      <span className="text-[9px] text-slate-500 uppercase font-mono block">Views / Clicks</span>
                      <span className="text-xs font-mono font-bold text-slate-300 leading-none">{ad.views} / {ad.clicks}</span>
                    </div>

                    <button
                      onClick={() => handleRenewAd(ad)}
                      className="px-3.5 py-2 font-semibold text-[10px] font-sans uppercase bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                    >
                      Renew <RefreshCw size={11} />
                    </button>

                    <button
                      onClick={() => onNavigate('performance')}
                      className="px-3.5 py-2 font-semibold text-[10px] font-sans uppercase bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/15 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
                    >
                      stats <BarChart2 size={11} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center text-slate-500 text-xs font-sans">
            You do not have any campaigns registered inside LocalStorage... Assemble an ad campaign to see reporting!
          </div>
        )}
      </div>

    </div>
  );
}

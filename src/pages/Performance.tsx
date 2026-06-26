import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Eye, Compass, Activity, ArrowRight } from 'lucide-react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { Ad, AnalyticsSummary } from '../types';
import { dbService } from '../services/db';

export default function Performance() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [overallStats, setOverallStats] = useState<AnalyticsSummary | null>(null);

  useEffect(() => {
    dbService.getAds().then(loaded => setAds(loaded));
    setOverallStats(dbService.getAnalytics());
  }, []);

  // Performance timeline mock data
  const timelineData = [
    { date: 'Jun 15', impressions: 4500, clickEvents: 1100, whatsappFlows: 340 },
    { date: 'Jun 16', impressions: 5200, clickEvents: 1300, whatsappFlows: 380 },
    { date: 'Jun 17', impressions: 6800, clickEvents: 1650, whatsappFlows: 410 },
    { date: 'Jun 18', impressions: 7200, clickEvents: 1800, whatsappFlows: 480 },
    { date: 'Jun 19', impressions: 8400, clickEvents: 2100, whatsappFlows: 560 },
    { date: 'Jun 20', impressions: 9600, clickEvents: 2450, whatsappFlows: 690 },
    { date: 'Jun 21', impressions: 11420, clickEvents: 2970, whatsappFlows: 843 },
  ];

  // Bar chart categories conversion mock calculations
  const categoriesComparison = [
    { name: 'Betting', conversions: 45, ctr: '15.8%' },
    { name: 'Telegram', conversions: 65, ctr: '13.0%' },
    { name: 'Movies', conversions: 55, ctr: '11.4%' },
    { name: 'WhatsApp', conversions: 40, ctr: '15.7%' },
    { name: 'Businesses', conversions: 30, ctr: '8.5%' },
    { name: 'Websites', conversions: 18, ctr: '6.0%' },
  ];

  return (
    <div className="space-y-8">
      
      {/* Header section */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">ANALYTICS FORECAST LAB</span>
          <h3 className="text-2xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">System Wide Conversions</h3>
          <p className="text-xs text-slate-400">Explore real-time data visualizers representing viewer impressions and click-through integrations.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center shadow animate-pulse">
          <BarChart3 size={18} />
        </div>
      </div>

      {/* Top micro summary metrics cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4.5">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl">
          <span className="text-[9.5px] uppercase font-mono text-slate-500 block leading-none">Global Visits</span>
          <span className="text-2xl font-black font-mono text-white mt-1.5 block">
            {overallStats ? overallStats.pageVisits.toLocaleString() : '14,205'}
          </span>
          <div className="text-[10px] text-emerald-400 uppercase mt-2 select-none font-sans font-semibold">▲ 14% this week</div>
        </div>
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl">
          <span className="text-[9.5px] uppercase font-mono text-slate-500 block leading-none">Click counts</span>
          <span className="text-2xl font-black font-mono text-cyan-400 mt-1.5 block">
            {overallStats ? overallStats.clicksCount.toLocaleString() : '2,970'}
          </span>
          <div className="text-[10px] text-cyan-400/80 uppercase mt-2 select-none font-sans font-semibold">● avg. ctr 18.2%</div>
        </div>
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl">
          <span className="text-[9.5px] uppercase font-mono text-slate-500 block leading-none">WhatsApp Conversions</span>
          <span className="text-2xl font-black font-mono text-emerald-400 mt-1.5 block">
            {overallStats ? overallStats.whatsappConversions.toLocaleString() : '843'}
          </span>
          <div className="text-[10px] text-emerald-400 uppercase mt-2 select-none font-sans font-semibold">▲ 22.4% conversion rate</div>
        </div>
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl">
          <span className="text-[9.5px] uppercase font-mono text-slate-500 block leading-none">Platform Revenue</span>
          <span className="text-2xl font-black font-mono text-indigo-400 mt-1.5 block">
            {overallStats ? overallStats.revenueUgx.toLocaleString() : '18,000'} UGX
          </span>
          <div className="text-[10px] text-indigo-400 uppercase mt-2 select-none font-sans font-bold">100% verified payout</div>
        </div>
      </div>

      {/* Recharts Timeline Visualizers */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Line graph section (Col span 2) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-sans font-bold text-slate-200">System Flow Timeline (Conversions vs Impressions)</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Legend labelStyle={{ color: '#f1f5f9' }} />
                <Line type="monotone" dataKey="impressions" name="Impressions" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="clickEvents" name="Direct Clicks" stroke="#06b6d4" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="whatsappFlows" name="WhatsApp Flows" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories efficiency chart table (Col span 1) */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-sans font-bold text-slate-200">Category ROI index tracking</h4>
          
          <div className="space-y-3.5">
            {categoriesComparison.map((cat, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">{cat.name} Network</span>
                  <span className="font-mono text-cyan-400">{cat.ctr} CTR</span>
                </div>
                {/* Visual bar tracking indicator */}
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full" 
                    style={{ width: `${cat.conversions}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

import React from 'react';
import { Shield, Hammer } from 'lucide-react';

export default function Terms() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      
      {/* Page Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">LEGAL FRAMEWORKS</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-101 tracking-tight leading-none">Terms of Service</h3>
          <p className="text-xs text-slate-400">Review Advertiser compliance conditions and platform listings conditions rules.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center">
          <Shield size={18} />
        </div>
      </div>

      {/* Content card */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-5 text-xs sm:text-sm text-slate-350 leading-relaxed font-sans shadow-lg">
        
        <div className="space-y-2">
          <h4 className="font-extrabold text-slate-200 uppercase text-xs tracking-wider">1. Directory Compliance Agreements</h4>
          <p>
            PromoPulse Pro grants you temporary, non-exclusive access to publish campaign promotions inside our active directory spaces. 
            All campaigns are required to abide strictly by local advertising standards. Content showcasing scam networks, fraudulent credit lists, or extreme malware distributions is fully banned.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-800 pt-4">
          <h4 className="font-extrabold text-slate-200 uppercase text-xs tracking-wider">2. Flat-Rate Non-Refundable Billing</h4>
          <p>
            All campaign pricing operates on flat-rate single payments. Due to manual review overheads and organic syndication locks, payments are final and non-refundable once directory slots are successfully dispatched.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-800 pt-4">
          <h4 className="font-extrabold text-slate-200 uppercase text-xs tracking-wider">3. Performance Disclaimer</h4>
          <p>
            While PromoPulse Pro achieves average CTR rates of 11.4% to 18.2%, specific click amounts and message conversions remain dependent on individual copy quality, target audience configurations, and overall brand appeal.
          </p>
        </div>

      </div>

    </div>
  );
}

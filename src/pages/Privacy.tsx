import React from 'react';
import { Eye, ShieldAlert } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      
      {/* Page Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">DATA PRIVACY CODES</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-101 tracking-tight leading-none">Privacy Policy</h3>
          <p className="text-xs text-slate-400">Read details relating to how user and viewer stats data sets are stored and persisted.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center">
          <Eye size={18} />
        </div>
      </div>

      {/* Content card */}
      <div className="p-6 bg-slate-900 border border-slate-805 rounded-3xl space-y-5 text-xs sm:text-sm text-slate-350 leading-relaxed font-sans shadow-lg">
        
        <div className="space-y-2">
          <h4 className="font-extrabold text-slate-200 uppercase text-xs tracking-wider">1. Viewer Data Collections</h4>
          <p>
            PromoPulse Pro logs anonymous visits and click actions purely for aggregating campaign performance metrics. We never track cookies, sensitive identities, browser fingerprints, or exact geographical tracking locations of our viewers.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-800 pt-4">
          <h4 className="font-extrabold text-slate-200 uppercase text-xs tracking-wider">2. Account Information & Firebase Sync</h4>
          <p>
            Any email profile or payment proof screenshot submitted to our verification panels is stored locally in client localStorage. 
            If the Cloud database switch is enabled, accounts are synced securely to a provisioned Firebase Firestore instances with standard TLS transmission encryption.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-800 pt-4">
          <h4 className="font-extrabold text-slate-200 uppercase text-xs tracking-wider">3. Disclosure Policy</h4>
          <p>
            We strictly enforce complete customer discretion. We do not sell, rent, or lease verified member lists to third-party commercial marketing or spamming syndicates.
          </p>
        </div>

      </div>

    </div>
  );
}

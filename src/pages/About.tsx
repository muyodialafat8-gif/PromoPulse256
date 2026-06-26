import React from 'react';
import { Info, ShieldAlert, Award, Grid, Star, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      
      {/* Page Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">OUR ORIGIN MISSION</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-100 tracking-tight leading-none">About PromoPulse Pro</h3>
          <p className="text-xs text-slate-400">Discover our core principles, service guarantees, and platform structure.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center">
          <Info size={18} />
        </div>
      </div>

      {/* Main body content glassmorphism cards layout */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-6 shadow-lg leading-relaxed text-xs sm:text-sm text-slate-300 font-sans">
        
        <div className="space-y-2">
          <h4 className="text-base font-bold text-slate-105 flex items-center gap-1.5 uppercase font-sans tracking-tight">
            <Sparkles size={16} className="text-cyan-400" /> Platform Intent Statement
          </h4>
          <p>
            PromoPulse Pro is a professional-grade startup promotion, digital listings, and audience growth platform centered around ultra-low flat rates. 
            We build simple interactive directory indexes and responsive rotators to allow channel admins, movie directors, and tech companies to boost their visitor click conversions directly in Uganda.
          </p>
        </div>

        <div className="space-y-2 border-t border-slate-800 pt-5">
          <h4 className="text-base font-bold text-slate-105 flex items-center gap-1.5 uppercase font-sans tracking-tight">
            <Award size={16} className="text-amber-500" /> Transparent SLA Guarantees
          </h4>
          <p>
            Unlike bloated programmatic bidding grids that result in heavy click leaks, we operate a 100% transparent manual audit pipeline. 
            Our dedicated supervisors review Mobile Money checkout verification proofs in real-time, matching transaction logs and publishing banners on 2-hour SLA speeds.
          </p>
        </div>

        {/* Disclaimer message block */}
        <div className="p-4 bg-indigo-505/5 border border-indigo-500/10 rounded-xl flex items-start gap-3">
          <ShieldAlert size={18} className="text-indigo-400 mt-0.5 min-w-4.5" />
          <p className="text-xs text-slate-400 leading-normal font-sans">
            <strong>Advisory Notice:</strong> PromoPulse Pro is an early-stage digital promotion platform offering affordable starter prices to help businesses grow. 
            All campaigns undergo systematic manual verification before active displays.
          </p>
        </div>

      </div>

    </div>
  );
}

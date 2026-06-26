import React from 'react';
import { 
  Heart, ShieldCheck, Users, Globe, Flame, ExternalLink, HelpCircle, AlertCircle, Compass, Zap
} from 'lucide-react';
import { dbService } from '../services/db';
import { triggerWhatsAppInquiry } from '../services/whatsappConfig';
import ScrollReveal from '../components/ScrollReveal';

interface CommunityImpactProps {
  onNavigate: (route: string) => void;
}

export default function CommunityImpact({ onNavigate }: CommunityImpactProps) {
  
  const handleAction = (actionType: string) => {
    let messageCta = '';
    
    if (actionType === 'Join Group') {
      dbService.trackWhatsAppConversion();
      window.open('https://chat.whatsapp.com/IZf0DcUyZQp83wVGBgMuSC?s=cl&p=a&ilr=2', '_blank');
      return;
    }

    if (actionType === 'Support Case') {
      messageCta = `Hi PromoPulse Pro! I want to support vulnerable individuals (street kids, people with disabilities, and low-income families) under the Community Impact Hub. Please advise how I can get involved.`;
    } else if (actionType === 'Become Volunteer') {
      messageCta = `Hi PromoPulse Pro! I'm ready to become a community outreach volunteer. Please tell me about active tasks and WhatsApp planning groups.`;
    } else if (actionType === 'Suggest a Case') {
      messageCta = `Hi PromoPulse Pro! I'd like to suggest a real-world local support case for vulnerable people in our community who require urgent help/awareness.`;
    } else if (actionType === 'Partner With Us') {
      messageCta = `Hi PromoPulse Pro! I represent an organization interested in partnering with the Community Impact Hub to amplify and scale local outreach.`;
    }

    triggerWhatsAppInquiry({
      inquiryType: 'community_impact',
      title: `Community Impact - ${actionType}`,
      category: 'COMMUNITY SUPPORT',
      priceUgx: 0,
      customDraftId: `PP-IMPACT-${Date.now().toString().slice(-4)}`,
      callToActionOverride: messageCta,
      details: {
        "initiativeType": "Transparent Community Coordination",
        "actionSelected": actionType,
        "region": "Kampala, Uganda"
      }
    });
  };

  return (
    <div className="space-y-10 font-sans text-slate-200">
      
      {/* HEADER BANNER */}
      <ScrollReveal>
        <div className="relative rounded-3xl bg-[#0b1220] border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-5 shadow-xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/[0.03] to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-80" />
          
          <div className="inline-flex items-center gap-1.5 bg-rose-450/10 text-rose-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-rose-400/20 shadow-md">
            <Heart size={12} className="text-rose-500 fill-rose-500 animate-pulse" /> Community Support & Outreach
          </div>
          
          <h3 className="text-3xl font-extrabold text-slate-100 tracking-tight leading-none">🌍 Community Impact Hub</h3>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A community-driven, transparent support initiative focused on coordination, advocacy, and collective action to help local street kids, individuals with disabilities, and low-income Ugandan communities.
          </p>

          {/* TRUST NOTIFICATION WARNING */}
          <div className="p-4 bg-slate-950/80 rounded-2xl border border-rose-500/15 text-xs font-sans text-slate-400 leading-relaxed max-w-2xl mx-auto flex items-start gap-3">
            <AlertCircle size={20} className="text-rose-400 shrink-0 mt-0.5" />
            <span className="text-left">
              <strong>⚠️ TRUST NOTE:</strong> PromoPulse Community Impact Hub is a community-driven initiative focused on supporting vulnerable people through coordination, awareness, and available resources. Activities depend on partnerships, volunteers, and resources. It is not a donation commercial scheme or investment mechanism.
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* CALL TO ACTION SYSTEM */}
      <ScrollReveal delay={0.1}>
        <div className="max-w-xl mx-auto bg-[#0b1220] border border-slate-800/80 rounded-3xl p-6 text-center space-y-4 shadow-lg hover:border-slate-700 transition-all duration-300">
          <div className="inline-flex p-3.5 bg-indigo-500/10 text-indigo-400 rounded-2xl border border-indigo-500/10">
            <Users size={24} />
          </div>
          <div className="space-y-1.5">
            <h4 className="text-lg font-black text-slate-100 uppercase tracking-tight">🤝 Join Community WhatsApp Group</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Connect immediately with other volunteers, recommend vetted support cases, and stay informed on upcoming local activities.
            </p>
          </div>
          
          <button
            onClick={() => handleAction('Join Group')}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-indigo-600 hover:from-emerald-450 hover:to-indigo-500 text-xs font-mono font-bold uppercase tracking-wider text-white rounded-xl transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-md hover:shadow-indigo-500/10 cursor-pointer flex items-center justify-center gap-2 mx-auto"
          >
            <span>Join Our Community Group</span> <ExternalLink size={14} />
          </button>
        </div>
      </ScrollReveal>

      {/* PHASE MATRIX DESIGNS */}
      <div className="space-y-6 max-w-5xl mx-auto">
        <ScrollReveal delay={0.15}>
          <div className="text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Structured Phased Roadmap</span>
            <h4 className="text-xl font-extrabold text-slate-100 tracking-tight">Support Implementation Blueprint</h4>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* PHASE 1 */}
          <ScrollReveal delay={0.2}>
            <div className="p-5 rounded-2xl bg-[#0b1220] h-full border border-emerald-500/20 shadow flex flex-col justify-between space-y-5 hover:border-emerald-500/40 hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    Active Now
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-bold">Phase 1</span>
                </div>

                <h5 className="font-extrabold text-slate-100 text-base flex items-center gap-1.5">
                  🟢 Local Community Building
                </h5>
                
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Establishing awareness networks, structuring secure peer community groups, registering highly vulnerable cases, and initiating immediate local coordinate help.
                </p>

                <div className="pt-2">
                  <span className="text-[10px] font-mono text-slate-550 uppercase block mb-1">Phase Deliverables:</span>
                  <ul className="text-xs text-slate-400 space-y-1">
                    <li>• Build critical civic awareness</li>
                    <li>• Form support WhatsApp circles</li>
                    <li>• Organize documented target cases</li>
                    <li>• Manage Kampala local care logistics</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-850/60 font-mono text-[10px]">
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleAction('Support Case')} 
                    className="py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-350 hover:text-white hover:border-slate-700 transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer text-center"
                  >
                    ❤️ Support Case
                  </button>
                  <button 
                    onClick={() => handleAction('Become Volunteer')} 
                    className="py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-bold uppercase transition-all duration-300 hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-emerald-500/10 cursor-pointer text-center"
                  >
                    🙋 Volunteer
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* PHASE 2 */}
          <ScrollReveal delay={0.25}>
            <div className="p-5 rounded-2xl bg-[#0b1220] h-full border border-amber-500/25 shadow flex flex-col justify-between space-y-5 hover:border-amber-500/40 hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    In Action
                  </span>
                  <span className="text-xs font-mono text-slate-550 font-bold">Phase 2</span>
                </div>

                <h5 className="font-extrabold text-slate-100 text-base flex items-center gap-1.5">
                  🟡 Uganda Outreach Support
                </h5>
                
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Mobilizing local volunteer circles onto the ground, deploying nutrition and basic materials packages directly to selected real cases when resources permit.
                </p>

                <div className="pt-2">
                  <span className="text-[10px] font-mono text-slate-550 uppercase block mb-1">Target Activities:</span>
                  <ul className="text-xs text-slate-400 space-y-1">
                    <li>• Vetted physical outreach programs</li>
                    <li>• Direct targeted volunteer relief</li>
                    <li>• Material distributions (Aids/Food)</li>
                    <li>• Coordinate transparency reports</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-850/60 font-mono text-[10px]">
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleAction('Suggest a Case')} 
                    className="py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-350 hover:text-white hover:border-slate-700 transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer text-center"
                  >
                    📝 Suggest Case
                  </button>
                  <button 
                    onClick={() => handleAction('Partner With Us')} 
                    className="py-2.5 rounded-lg bg-amber-500 text-slate-950 font-bold uppercase transition-all duration-300 hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-amber-500/10 cursor-pointer text-center"
                  >
                    🤝 Partner
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* PHASE 3 */}
          <ScrollReveal delay={0.3}>
            <div className="p-5 rounded-2xl bg-[#0b1220] h-full border border-indigo-500/20 shadow flex flex-col justify-between space-y-5 hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                    Future Vision
                  </span>
                  <span className="text-xs font-mono text-slate-550 font-bold">Phase 3</span>
                </div>

                <h5 className="font-extrabold text-slate-100 text-base flex items-center gap-1.5">
                  🔵 Future Expansion Vision
                </h5>
                
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Expanding transparent coordinate setups, partnering with verified regional NGOs, and scaling supportive impact frameworks beyond Uganda (future goal only, not guaranteed).
                </p>

                <div className="pt-2">
                  <span className="text-[10px] font-mono text-slate-550 uppercase block mb-1">Aspirative Targets:</span>
                  <ul className="text-xs text-slate-400 space-y-1">
                    <li>• Institutional NGO partnerships</li>
                    <li>• Scale model to East African block</li>
                    <li>• Transparent ledger representation</li>
                    <li>• Broad community self-reliance</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-850/60 font-mono text-[10px]">
                <button 
                  onClick={() => handleAction('Partner With Us')} 
                  className="w-full py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-350 hover:text-white hover:border-slate-700 transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer text-center inline-block"
                >
                  🌐 Inquire NGO Collaboration
                </button>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>

      {/* CORE OUTREACH SPECIFIC TARGET SUMMARY BAR */}
      <ScrollReveal delay={0.35}>
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-900 border-dashed max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-sans hover:border-rose-550 transition-colors duration-300">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-rose-450 font-bold text-xs text-rose-400 block font-mono">🎯 CORE TARGET AUDIENCES</span>
            <p className="text-xs text-slate-400">Our coordinate effort strictly maps support to street children, low-income segments, and vulnerable people with physical disabilities.</p>
          </div>
          <button 
            onClick={() => handleAction('Become Volunteer')} 
            className="px-5 py-2.5 bg-[#0b1220] hover:bg-slate-900 text-xs font-bold shrink-0 border border-slate-800 rounded-xl transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer text-slate-200 hover:text-white"
          >
            Become Outreach Volunteer
          </button>
        </div>
      </ScrollReveal>

    </div>
  );
}

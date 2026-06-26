import React, { useState, useEffect } from 'react';
import { 
  Heart, Users, Smile, Send, Check, Star, HelpCircle, 
  AlertCircle, ArrowUpRight, Flame, Globe, Sparkles 
} from 'lucide-react';
import { dbService } from '../services/db';
import { triggerWhatsAppInquiry } from '../services/whatsappConfig';
import ScrollReveal from '../components/ScrollReveal';

interface Review {
  id: string;
  name: string;
  company: string;
  review: string;
}

interface CommunityProps {
  onNavigate: (route: string) => void;
}

const DEFAULT_REVIEWS: Review[] = [];

const DEFAULT_ANNOUNCEMENTS: any[] = [];

export default function Community({ onNavigate }: CommunityProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [success, setSuccess] = useState(false);
  const [announcements, setAnnouncements] = useState<any[]>([]);

  // Load and subscribe to dynamic models
  useEffect(() => {
    // 1. Load Testimonials (shared with Admin "promopulse_testimonials" key)
    const storedReviews = localStorage.getItem("promopulse_testimonials");
    if (storedReviews) {
      try {
        setReviews(JSON.parse(storedReviews));
      } catch (e) {
        setReviews(DEFAULT_REVIEWS);
      }
    } else {
      localStorage.setItem("promopulse_testimonials", JSON.stringify(DEFAULT_REVIEWS));
      setReviews(DEFAULT_REVIEWS);
    }

    // 2. Load Notifications / Announcements (shared with Admin "promopulse_notifications" & "promopulse_settings")
    const storedNotifs = localStorage.getItem("promopulse_notifications");
    if (storedNotifs) {
      try {
        const parsed = JSON.parse(storedNotifs);
        if (parsed.length > 0) {
          setAnnouncements(parsed.slice(0, 5));
        } else {
          setAnnouncements(DEFAULT_ANNOUNCEMENTS);
        }
      } catch (e) {
        setAnnouncements(DEFAULT_ANNOUNCEMENTS);
      }
    } else {
      setAnnouncements(DEFAULT_ANNOUNCEMENTS);
    }
  }, []);

  const handleWhatsAppAction = (actionType: string) => {
    let messageCta = '';
    
    if (actionType === 'Join Group') {
      dbService.trackWhatsAppConversion();
      window.open('https://chat.whatsapp.com/IZf0DcUyZQp83wVGBgMuSC?s=cl&p=a&ilr=2', '_blank');
      return;
    }

    if (actionType === 'Suggest Case') {
      messageCta = `Hi PromoPulse Pro! I'd like to suggest a real local support case or advocacy task for vulnerable communities in Uganda.`;
    } else if (actionType === 'Become Volunteer') {
      messageCta = `Hi PromoPulse Pro! I'm ready to register as an active outreach volunteer. Please tell me about active tasks and WhatsApp planning groups.`;
    }

    triggerWhatsAppInquiry({
      inquiryType: 'community_impact',
      title: `Community - ${actionType}`,
      category: 'CIVIC OUTREACH',
      priceUgx: 0,
      customDraftId: `PP-COM-${Date.now().toString().slice(-4)}`,
      callToActionOverride: messageCta,
      details: {
        "initiativeType": "Civic Support & Coordination",
        "actionSelected": actionType
      }
    });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !reviewText) return;

    const newReview: Review = {
      id: "test-" + Date.now(),
      name,
      company: company || "Independent Advertiser",
      review: reviewText
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem("promopulse_testimonials", JSON.stringify(updated));

    // Also tell security log
    const secureLogs = (() => {
      const stored = localStorage.getItem("promopulse_security_logs");
      if (stored) {
        try { return JSON.parse(stored); } catch(e) { return []; }
      }
      return [];
    })();
    secureLogs.unshift({
      id: "sec-" + Date.now(),
      event: "Commit review Testimonial",
      status: "success",
      details: `User added a certified testimonial for brand ${newReview.company}`,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem("promopulse_security_logs", JSON.stringify(secureLogs));

    setName('');
    setCompany('');
    setReviewText('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-10 font-sans text-slate-200">
      
      {/* 1. Header Banner */}
      <ScrollReveal>
        <div className="relative rounded-3xl bg-[#090f1d] border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-4 shadow-xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/[0.02] to-transparent pointer-events-none" />
          <div className="inline-flex items-center gap-1.5 bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-cyan-500/20">
            <Users size={12} className="animate-pulse" /> Live Advertiser Community Hub
          </div>
          <h3 className="text-3xl font-extrabold text-slate-100 tracking-tight leading-none">
            PromoPulse Pro Circles
          </h3>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Connect directly with verified shop managers, check system announcements, review success stories, and initiate collaborative outreach program actions in Uganda.
          </p>
        </div>
      </ScrollReveal>

      {/* 2. Urgent Community Actions */}
      <ScrollReveal delay={0.1}>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Action 1: Join WhatsApp group */}
          <div className="p-6 bg-slate-900 border border-slate-850 rounded-2xl flex flex-col justify-between items-center text-center space-y-4 hover:border-cyan-500/30 transition-all shadow duration-300">
            <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
              <Users size={22} />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-extrabold uppercase text-slate-100 tracking-tight">Join General WhatsApp Community</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs">
                Network with 1,200+ Ugandan shop managers, share live campaign coordinates, and lock active traffic slots instantly.
              </p>
            </div>
            <button
              onClick={() => handleWhatsAppAction('Join Group')}
              className="px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-[11px] font-mono font-bold uppercase rounded-lg tracking-wider transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>Join Circle Group</span> <ArrowUpRight size={13} />
            </button>
          </div>

          {/* Action 2: Suggest Outreach Support Case */}
          <div className="p-6 bg-slate-900 border border-slate-850 rounded-2xl flex flex-col justify-between items-center text-center space-y-4 hover:border-rose-500/30 transition-all shadow duration-300">
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
              <Heart size={22} className="fill-rose-500/20" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-extrabold uppercase text-slate-100 tracking-tight">Suggest Local Civic Support Case</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs">
                Nominate vulnerable micro-businesses, single mothers, or youth groups in Kampala for free business training and tools.
              </p>
            </div>
            <div className="flex gap-2 w-full justify-center">
              <button
                onClick={() => handleWhatsAppAction('Suggest Case')}
                className="px-4 py-2 border border-slate-800 hover:border-rose-500/20 hover:bg-rose-500/5 text-rose-400 text-[10px] font-mono font-bold uppercase rounded-lg tracking-wider transition-all cursor-pointer"
              >
                Suggest Case
              </button>
              <button
                onClick={() => handleWhatsAppAction('Become Volunteer')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 text-[10px] font-mono font-bold uppercase rounded-lg tracking-wider transition-all cursor-pointer"
              >
                Volunteer Now
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 3. Announcements Board & Verified Reviews */}
      <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        
        {/* Left Side: Dynamic Announcements */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <Flame size={18} className="text-amber-500" />
            <h4 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">System Bulletins & Banners</h4>
          </div>

          <div className="space-y-4">
            {announcements.map((ann) => (
              <div 
                key={ann.id}
                className="p-5 bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-850 rounded-2xl relative overflow-hidden group space-y-2 text-left"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500" />
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-mono font-black text-cyan-400 tracking-wider">
                    {ann.title || (ann.event ? ann.event.toUpperCase() : "ANNOUNCEMENT")}
                  </span>
                  <span className="text-[9px] font-mono text-slate-600">
                    {ann.date || (ann.createdAt ? new Date(ann.createdAt).toLocaleDateString() : "Board Notice")}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {ann.message || ann.details || "Administrative alert dispatch pending confirmation."}
                </p>
              </div>
            ))}
            
            {announcements.length === 0 && (
              <div className="p-6 border border-slate-850/60 rounded-2xl text-center text-xs text-slate-500 italic font-medium">
                No active announcements on the board.
              </div>
            )}
          </div>

          {/* Testimonials Stream */}
          <div className="pt-4 space-y-4">
            <div className="flex items-center gap-2">
              <Smile size={18} className="text-indigo-400" />
              <h4 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">Advertiser Testimony Stream</h4>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-4 bg-slate-900/50 border border-slate-850 rounded-xl space-y-2 text-left shadow">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-bold font-sans text-slate-200">{rev.name}</h5>
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{rev.company}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed italic">
                    "{rev.review}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Testimony Form */}
        <div className="space-y-4">
          <div className="p-6 bg-slate-900 border border-slate-850 rounded-2xl space-y-4 shadow-xl">
            <div className="space-y-1">
              <h4 className="text-sm font-sans font-extrabold text-slate-200 flex items-center gap-2 uppercase tracking-tight">
                <Smile size={18} className="text-cyan-400 animate-bounce" /> Submit Review
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Provide transparent feedback of your boosted metrics or software tool.
              </p>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-3.5 text-left text-xs">
              
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g. Agaba Moses"
                  className="w-full text-xs font-mono text-slate-100 bg-slate-950 border border-slate-850 rounded-xl p-2.5 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Establishment / Brand title</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="E.g. Pulse Betting UG"
                  className="w-full text-xs font-mono text-slate-100 bg-slate-950 border border-slate-850 rounded-xl p-2.5 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Review Message</label>
                <textarea
                  required
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="How many members did you gain? Let others know."
                  className="w-full text-xs font-mono text-slate-100 bg-slate-950 border border-slate-850 rounded-xl p-2.5 focus:outline-none focus:border-cyan-500 resize-none leading-relaxed"
                />
              </div>

              {success && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-[10px] font-mono text-center flex items-center justify-center gap-1">
                  <Check size={14} className="animate-pulse" /> Verified feedback saved!
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-sans font-bold text-xs uppercase tracking-widest shadow shadow-cyan-500/10 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Commit Review</span> <Send size={12} />
              </button>

            </form>
          </div>
        </div>

      </div>

    </div>
  );
}

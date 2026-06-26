import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, ShieldAlert, Sparkles, Volume2, Calendar, User, Eye, MousePointerClick } from 'lucide-react';
import { Ad } from '../types';
import { dbService } from '../services/db';

interface SmartAdPlacementProps {
  placement: 
    | 'Hero Premium Banner' 
    | 'Service Inline Ad' 
    | 'Marketplace Featured Ad' 
    | 'Quote Native Ad' 
    | 'Footer Sponsor Strip' 
    | 'Notification Ad Bar';
  maxCount?: number;
}

export const SmartAdPlacement: React.FC<SmartAdPlacementProps> = ({ placement, maxCount = 1 }) => {
  const [activeAds, setActiveAds] = useState<Ad[]>([]);
  const [dismissedIds, setDismissedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(`promopulse_dismissed_ads`);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const trackedViews = useRef<Set<string>>(new Set());

  useEffect(() => {
    let isMounted = true;
    dbService.getAds().then((allAds) => {
      if (!isMounted) return;

      const now = new Date();
      // Filter active ads for this specific placement that haven't been dismissed
      const filtered = allAds.filter((ad) => {
        if (ad.placement !== placement) return false;
        if (ad.status !== 'active') return false;
        if (dismissedIds.includes(ad.id)) return false;

        // Date range checks if specified
        if (ad.startDate) {
          const start = new Date(ad.startDate);
          if (!isNaN(start.getTime()) && now < start) return false;
        }
        if (ad.endDate) {
          const end = new Date(ad.endDate);
          if (!isNaN(end.getTime()) && now > end) return false;
        }

        return true;
      });

      // Limit count
      const sliced = filtered.slice(0, maxCount);
      setActiveAds(sliced);

      // Track views on load
      sliced.forEach((ad) => {
        if (!trackedViews.current.has(ad.id)) {
          dbService.trackAdView(ad.id);
          trackedViews.current.add(ad.id);
        }
      });
    });

    // Handle updates in case Admin modifies ads
    const handleStorageUpdate = () => {
      dbService.getAds().then((allAds) => {
        if (!isMounted) return;
        const now = new Date();
        const filtered = allAds.filter(
          (ad) =>
            ad.placement === placement &&
            ad.status === 'active' &&
            !dismissedIds.includes(ad.id) &&
            (!ad.startDate || isNaN(new Date(ad.startDate).getTime()) || now >= new Date(ad.startDate)) &&
            (!ad.endDate || isNaN(new Date(ad.endDate).getTime()) || now <= new Date(ad.endDate))
        );
        setActiveAds(filtered.slice(0, maxCount));
      });
    };

    window.addEventListener('storage', handleStorageUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener('storage', handleStorageUpdate);
    };
  }, [placement, maxCount, dismissedIds]);

  const handleDismiss = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = [...dismissedIds, id];
    setDismissedIds(updated);
    try {
      localStorage.setItem(`promopulse_dismissed_ads`, JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
    setActiveAds((prev) => prev.filter((ad) => ad.id !== id));
  };

  const handleAdClick = (ad: Ad) => {
    dbService.trackAdClick(ad.id);
    if (ad.url) {
      window.open(ad.url, '_blank', 'noopener,noreferrer');
    }
  };

  if (activeAds.length === 0) {
    return null;
  }

  // Helper to render media preview (image/video)
  const renderAdMedia = (ad: Ad, className: string = "w-full h-full object-cover") => {
    if (!ad.mediaUrl) return null;
    
    const isVideo = 
      ad.mediaUrl.endsWith('.mp4') || 
      ad.mediaUrl.endsWith('.webm') || 
      ad.mediaUrl.includes('youtube.com') || 
      ad.mediaUrl.includes('vimeo.com') ||
      ad.type === 'video';

    if (isVideo) {
      return (
        <video 
          src={ad.mediaUrl} 
          autoPlay 
          muted 
          loop 
          playsInline 
          className={`${className} pointer-events-none`}
        />
      );
    }

    return (
      <img 
        src={ad.mediaUrl} 
        alt={ad.title} 
        className={className} 
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
        }}
        referrerPolicy="no-referrer"
      />
    );
  };

  // Render according to the placement type
  switch (placement) {
    case 'Hero Premium Banner': {
      const ad = activeAds[0];
      return (
        <motion.div
          id={`ad-placement-hero-${ad.id}`}
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          className="relative w-full overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-indigo-950/60 to-cyan-500/10 p-4 shadow-xl shadow-amber-500/5 mb-6 group cursor-pointer transition-all hover:border-amber-400/50"
          onClick={() => handleAdClick(ad)}
        >
          {/* Subtle glowing borders */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent animate-pulse" />
          
          <div className="relative flex flex-col md:flex-row items-center gap-4 justify-between z-10">
            <div className="flex items-center gap-3.5 flex-1">
              {ad.mediaUrl && (
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-amber-500/20 bg-slate-950">
                  {renderAdMedia(ad)}
                </div>
              )}
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[8px] font-mono font-black uppercase tracking-wider bg-amber-500 text-slate-950 shadow-sm animate-pulse">
                    🔥 VIP SPONSOR
                  </span>
                  {ad.sponsorName && (
                    <span className="text-[10px] font-mono text-slate-400 font-semibold">
                      by {ad.sponsorName}
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-black text-slate-100 group-hover:text-amber-400 transition-colors tracking-tight">
                  {ad.title}
                </h4>
                <p className="text-xs text-slate-300 leading-normal line-clamp-1">
                  {ad.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400 font-bold group-hover:underline">
                Unlock Premium Deal <ExternalLink size={12} />
              </span>

              {/* Close Button */}
              <button
                onClick={(e) => handleDismiss(ad.id, e)}
                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
                title="Dismiss Advertisement"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      );
    }

    case 'Service Inline Ad': {
      return (
        <>
          {activeAds.map((ad) => (
            <div
              key={ad.id}
              id={`ad-placement-service-${ad.id}`}
              onClick={() => handleAdClick(ad)}
              className="group cursor-pointer rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 p-5 space-y-4 relative overflow-hidden transition-all duration-300 hover:border-cyan-500/30 flex flex-col justify-between min-h-[280px]"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.01] to-transparent pointer-events-none" />
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-500/20 uppercase tracking-widest shrink-0">
                    Sponsored
                  </span>
                  {ad.sponsorName && (
                    <span className="text-[9px] font-mono text-slate-500 max-w-[120px] truncate">
                      by {ad.sponsorName}
                    </span>
                  )}
                </div>

                {ad.mediaUrl && (
                  <div className="w-full h-24 rounded-xl overflow-hidden border border-slate-800/50 bg-slate-950 shadow-inner">
                    {renderAdMedia(ad)}
                  </div>
                )}

                <div className="space-y-1 text-left">
                  <h4 className="text-xs font-black text-slate-100 group-hover:text-cyan-400 transition-all duration-300">
                    {ad.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                    {ad.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500">
                  Visit Promotion &rarr;
                </span>
                <span className="text-[10px] font-mono font-black text-cyan-400 group-hover:underline flex items-center gap-0.5">
                  View Offer <ExternalLink size={10} />
                </span>
              </div>
            </div>
          ))}
        </>
      );
    }

    case 'Marketplace Featured Ad': {
      return (
        <>
          {activeAds.map((ad) => (
            <div
              key={ad.id}
              id={`ad-placement-market-${ad.id}`}
              onClick={() => handleAdClick(ad)}
              className="group cursor-pointer rounded-2xl bg-[#091526]/40 border border-cyan-500/10 p-5 space-y-4 transition-all duration-300 hover:border-cyan-500/30 flex flex-col justify-between text-left relative overflow-hidden shadow-xl"
            >
              {/* Corner ribbon for premium listing look */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
                <div className="absolute transform rotate-45 bg-cyan-500 text-slate-950 font-mono font-black text-[7px] text-center py-1 right-[-24px] top-[10px] w-20 shadow-md uppercase tracking-widest">
                  Promo
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold bg-slate-950 text-cyan-400 border border-cyan-500/20 uppercase tracking-widest shrink-0">
                    Sponsor listing
                  </span>
                  {ad.sponsorName && (
                    <span className="text-[9px] font-mono text-slate-400">
                      • {ad.sponsorName}
                    </span>
                  )}
                </div>

                {ad.mediaUrl && (
                  <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-800/40 bg-slate-950">
                    {renderAdMedia(ad)}
                  </div>
                )}

                <div className="space-y-1">
                  <h4 className="text-sm font-black text-slate-100 group-hover:text-cyan-400 transition-colors tracking-tight">
                    {ad.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {ad.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-900/60 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400">
                  Flat Rate Digital Concept
                </span>
                <span className="text-xs font-sans font-extrabold text-cyan-400 flex items-center gap-1 group-hover:underline">
                  Claim Asset concept <ExternalLink size={10} />
                </span>
              </div>
            </div>
          ))}
        </>
      );
    }

    case 'Quote Native Ad': {
      return (
        <>
          {activeAds.map((ad) => (
            <div
              key={ad.id}
              id={`ad-placement-quote-${ad.id}`}
              onClick={() => handleAdClick(ad)}
              className="group cursor-pointer rounded-2xl bg-gradient-to-br from-slate-900/80 to-[#1e1b4b]/20 border border-indigo-500/15 p-4 space-y-3 transition-all duration-300 hover:border-indigo-500/30 text-left relative overflow-hidden shadow-md flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="px-1.5 py-0.5 rounded text-[7px] font-mono font-extrabold bg-indigo-950 text-indigo-300 border border-indigo-500/20 uppercase tracking-wider">
                  Partner promotion
                </span>
                {ad.sponsorName && (
                  <span className="text-[8px] font-mono text-slate-500">
                    by {ad.sponsorName}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h5 className="text-[11px] font-black text-slate-200 line-clamp-2 leading-snug tracking-tight">
                  "{ad.title}"
                </h5>
                <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">
                  {ad.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-900/80 flex items-center justify-between">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wide">
                  Limited offer slot
                </span>
                <span className="text-[9px] font-mono font-bold text-indigo-400 group-hover:underline flex items-center gap-0.5">
                  Reveal deal <ExternalLink size={8} />
                </span>
              </div>
            </div>
          ))}
        </>
      );
    }

    case 'Footer Sponsor Strip': {
      return (
        <div className="w-full bg-slate-950/80 border-y border-slate-900/60 py-3.5 px-4 mb-2 relative z-10">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
            <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-slate-500 shrink-0">
              🤝 Long-Term Sponsors
            </span>
            <div className="flex flex-wrap justify-center sm:justify-end gap-6 items-center">
              {activeAds.map((ad) => (
                <div
                  key={ad.id}
                  id={`ad-placement-footer-${ad.id}`}
                  onClick={() => handleAdClick(ad)}
                  className="flex items-center gap-2 cursor-pointer group text-slate-400 hover:text-white transition-all"
                  title={ad.description}
                >
                  {ad.mediaUrl && (
                    <div className="w-5 h-5 rounded overflow-hidden shrink-0 bg-slate-950 border border-slate-800">
                      {renderAdMedia(ad, "w-full h-full object-contain")}
                    </div>
                  )}
                  <div className="text-[10px] font-mono font-bold group-hover:text-cyan-400 flex items-center gap-1 leading-none">
                    {ad.sponsorName || ad.title}
                    <ExternalLink size={8} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'Notification Ad Bar': {
      const ad = activeAds[0];
      return (
        <AnimatePresence>
          <motion.div
            id={`ad-placement-bar-${ad.id}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full bg-cyan-950 border-b border-cyan-900/50 text-cyan-200 py-1.5 px-4 relative z-[1050] overflow-hidden"
          >
            <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
              <div 
                className="flex items-center gap-2 cursor-pointer flex-1 justify-center"
                onClick={() => handleAdClick(ad)}
              >
                <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-black uppercase bg-cyan-400 text-slate-950 tracking-wide shrink-0">
                  NEW
                </span>
                <span className="text-[10px] font-mono font-bold tracking-tight text-center line-clamp-1 hover:underline">
                  {ad.sponsorName ? `${ad.sponsorName} presents: ` : ''}
                  {ad.title} — {ad.description}
                </span>
              </div>
              <button
                onClick={(e) => handleDismiss(ad.id, e)}
                className="p-1 hover:bg-cyan-900 rounded-lg text-cyan-400 hover:text-cyan-100 transition-colors cursor-pointer shrink-0"
                title="Dismiss announcement"
              >
                <X size={12} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      );
    }

    default:
      return null;
  }
};

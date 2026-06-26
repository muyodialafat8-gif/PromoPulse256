import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Palette, Play, Eye, FileText, Image, 
  ArrowRight, Check, ShieldCheck, Flame, Calendar, RefreshCw
} from 'lucide-react';
import { dbService } from '../services/db';

interface CreativeProps {
  onNavigate: (route: string) => void;
}

export default function Creative({ onNavigate }: CreativeProps) {
  const [sampleModal, setSampleModal] = useState<string | null>(null);

  // Creative Studio items requested by user
  const creativeItems = [
    {
      id: 'video',
      title: 'Video Editing',
      desc: 'Pro transitions, dynamic sound design, subtitles & pacing for modern social videos, Reels or ads.',
      cost: 'Starting at 5,000 UGX',
      icon: Play,
      sampleFile: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-cyberpunk-conceptual-theme-43615-large.mp4',
      sampleType: 'video',
      sampleText: 'View Sample Stock Video Overlay',
      specs: 'FHD 1080p • Multi-format orientation'
    },
    {
      id: 'poster',
      title: 'Poster Design',
      desc: 'High-visibility event or product print flyers styled with custom premium vector art.',
      cost: 'Starting at 2,000 UGX',
      icon: Image,
      sampleFile: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=500&auto=format&fit=crop&q=60',
      sampleType: 'image',
      sampleText: 'View Spec Graphic Poster',
      specs: 'A4 High Resolution • CMYK print ready'
    },
    {
      id: 'logo',
      title: 'Logo Design',
      desc: 'Clean, modern, minimalist custom vector brand logos identifying your company elegantly.',
      cost: 'Starting at 3,000 UGX',
      icon: Palette,
      sampleFile: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&auto=format&fit=crop&q=60',
      sampleType: 'image',
      sampleText: 'View Tech Brand Concept Vector',
      specs: 'SVG Scalable Vector • PNG Transparent'
    },
    {
      id: 'banner',
      title: 'Banner Design',
      desc: 'Header placements tailored directly for discussion boards, video headers, or website billboard ads.',
      cost: 'Starting at 2,000 UGX',
      icon: Image,
      sampleFile: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60',
      sampleType: 'image',
      sampleText: 'View Responsive Header Sample',
      specs: 'Optimized web dimensions • High color depth'
    },
    {
      id: 'thumbnail',
      title: 'Thumbnail Design',
      desc: 'High click-through rate video cover sheets designed to capture direct attention.',
      cost: 'Starting at 1,000 UGX',
      icon: Sparkles,
      sampleFile: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&auto=format&fit=crop&q=60',
      sampleType: 'image',
      sampleText: 'View CTR Booster Cover Concept',
      specs: '1280x720 UHD Cover ratio'
    },
    {
      id: 'flyers',
      title: 'Flyers Design',
      desc: 'Digital social invites, products announcements or restaurant menus featuring crisp typography.',
      cost: 'Starting at 2,000 UGX',
      icon: FileText,
      sampleFile: 'https://images.unsplash.com/photo-1561070791-26c113006238?w=500&auto=format&fit=crop&q=60',
      sampleType: 'image',
      sampleText: 'View Social Media Flyer Spec',
      specs: 'Square 1:1 format • JPEG + Vector layers'
    },
    {
      id: 'intro',
      title: 'Intro/Outro Videos',
      desc: 'Snappy animated intros or outros featuring your social handles or brand colors.',
      cost: 'Starting at 3,000 UGX',
      icon: Play,
      sampleFile: 'https://assets.mixkit.co/videos/preview/mixkit-text-writing-with-neon-light-letters-40455-large.mp4',
      sampleType: 'video',
      sampleText: 'View Neon Animated Logo Intro',
      specs: 'MP4 Stereo 5s duration'
    },
    {
      id: 'motion',
      title: 'Motion Graphics',
      desc: 'Lively animated explanation banners, title crawls or custom overlay alerts.',
      cost: 'Starting at 5,000 UGX',
      icon: Sparkles,
      sampleFile: 'https://assets.mixkit.co/videos/preview/mixkit-creative-lines-of-glowing-light-background-40019-large.mp4',
      sampleType: 'video',
      sampleText: 'View Cyber Glowing Overlay Path',
      specs: 'Seamless loop available • ProRes quality'
    },
    {
      id: 'branding',
      title: 'Branding Kits',
      desc: 'Global color swatches, recommended font families, cards and letters layout for startups.',
      cost: 'Starting at 5,000 UGX',
      icon: Palette,
      sampleFile: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&auto=format&fit=crop&q=60',
      sampleType: 'image',
      sampleText: 'View Minimal Swatches Grid',
      specs: 'Complete guidelines manual included'
    }
  ];

  // WhatsApp pre-filled click
  const handleOrderCreative = (item: typeof creativeItems[0]) => {
    const settings = dbService.getSettings();
    const phone = settings.whatsappNumber || '256766051929';
    
    const message = `Hi PromoPulse Pro! I want to order a CREATIVE DESIGN service.

🎨 STUDIO SERVICE DETAILS:
• Selected Creative Type: ${item.title}
• Current Base Price: ${item.cost}
• Service ID: crt-${item.id}

Please share manual MTN Mobile Money or Airtel pay points so I can lock the starter discount pricing. Thank you!`;

    dbService.trackWhatsAppConversion();

    // Register active order draft internally
    const newOrder = {
      id: `PP-CRT-${Date.now().toString().slice(-4)}`,
      userId: 'admin-user',
      adId: `crt-${item.id}`,
      adTitle: `Creative: ${item.title}`,
      plan: 'basic' as any,
      adType: 'image' as any,
      duration: '7 Days',
      placement: 'Normal' as any,
      priceUgx: parseInt(item.cost.replace(/[^0-9]/g, '')),
      status: 'pending' as any,
      createdAt: new Date().toISOString()
    };
    dbService.saveOrder(newOrder);

    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="space-y-10">
      
      {/* Header block */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-4 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/[0.015] to-transparent pointer-events-none" />
        <div className="inline-flex items-center gap-1.5 bg-indigo-400/10 text-indigo-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-indigo-400/20">
          <Palette size={12} className="animate-spin-slow" /> Creative Design Studio UI
        </div>
        <h3 className="text-3xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">🎨 Creative Studio Placements</h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          Stunning visual graphic and video editing layouts done by professionals. View free sample ideas below and order instantly via WhatsApp manual transfer!
        </p>

        {/* Urgent Trust Banner */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-mono text-slate-400 pt-1.5 border-t border-slate-800/80">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck size={14} /> All payments are manually verified
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 text-amber-400">
            <Flame size={14} /> Starter pricing during early growth stage
          </span>
        </div>
      </div>

      {/* Action cards layout */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
        {creativeItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <div 
              key={item.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 hover:border-slate-700/60 shadow-lg flex flex-col justify-between gap-5 transition-all group relative overflow-hidden h-64"
            >
              {/* Top Row content */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <IconComponent size={16} />
                  </div>
                  <span className="text-[10px] uppercase font-mono font-bold text-cyan-400 bg-slate-950/60 px-2.5 py-0.5 rounded-full">
                    {item.cost}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-[15px] font-sans font-extrabold text-slate-150 tracking-tight group-hover:text-white transition-colors">{item.title}</h4>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-2">{item.desc}</p>
                </div>
              </div>

              {/* Specs label */}
              <div className="text-[10px] font-mono text-slate-500 border-t border-slate-850/40 pt-1.5">
                Spec: {item.specs}
              </div>

              {/* Interactive buttons */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* FREE sample opt */}
                <button
                  onClick={() => setSampleModal(item.id)}
                  className="py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800/80 text-[11px] font-mono font-extrabold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer text-center"
                >
                  FREE Sample
                </button>
                {/* ORDER button */}
                <button
                  onClick={() => handleOrderCreative(item)}
                  className="py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-sans font-extrabold text-[11px] tracking-wider uppercase flex items-center justify-center gap-1 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Order WhatsApp
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Free sample modal preview overlay */}
      <AnimatePresence>
        {sampleModal && (() => {
          const matchedItem = creativeItems.find(i => i.id === sampleModal);
          if (!matchedItem) return null;
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSampleModal(null)}
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex justify-center items-center p-4 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-slate-900 border border-slate-800 max-w-lg w-full rounded-2xl overflow-hidden p-5 space-y-4 cursor-default shadow-2xl"
              >
                {/* Modal Title bar */}
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-405 border border-emerald-500/20 px-2 py-0.5 rounded-md font-bold">
                      🎁 Free Studio Spec Sample
                    </span>
                    <h4 className="text-sm font-sans font-extrabold text-white mt-1 uppercase">{matchedItem.title} Template Concept</h4>
                  </div>
                  <button 
                    onClick={() => setSampleModal(null)}
                    className="p-1 px-2.5 border border-slate-800 rounded-lg hover:bg-slate-805 text-slate-400"
                  >
                    Close
                  </button>
                </div>

                {/* File Media Player Frame */}
                <div className="relative rounded-xl border border-slate-800 overflow-hidden bg-black flex items-center justify-center h-56">
                  {matchedItem.sampleType === 'video' ? (
                    <video 
                      src={matchedItem.sampleFile} 
                      autoPlay 
                      controls 
                      loop 
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <img 
                      src={matchedItem.sampleFile} 
                      alt={matchedItem.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Spec text description */}
                <div className="space-y-2 text-xs">
                  <span className="font-bold text-slate-200 block font-mono">{matchedItem.sampleText}</span>
                  <p className="text-slate-405 leading-relaxed font-sans text-slate-400">
                    This sample demonstrates our high retention layouts. When placing your order, you can supply your personal asset files, links, or describe any customizable colors you wish the studio designer to configure.
                  </p>
                </div>

                {/* Instant order button inside modal */}
                <button
                  onClick={() => {
                    handleOrderCreative(matchedItem);
                    setSampleModal(null);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Instantly Order Custom {matchedItem.title} <ArrowRight size={14} />
                </button>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

    </div>
  );
}

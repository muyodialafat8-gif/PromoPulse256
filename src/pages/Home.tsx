import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ShieldCheck, Flame, ArrowRight, Compass, Eye, ExternalLink, 
  MessageCircle, TrendingUp, Grid, Play, FileText, Globe, Bell, X, AlertTriangle, CheckCircle,
  Search, ChevronLeft, ChevronRight, Clock
} from 'lucide-react';
import { Ad } from '../types';
import { dbService } from '../services/db';

import AnimatedCounter from '../components/AnimatedCounter';
import ScrollReveal from '../components/ScrollReveal';
import NewsletterSignup from '../components/NewsletterSignup';
import { SmartAdPlacement } from '../components/SmartAdPlacement';

interface HomeProps {
  onNavigate: (route: string) => void;
  onFilterCategory: (category: string) => void;
}

export default function Home({ onNavigate, onFilterCategory }: HomeProps) {
  const [ads, setAds] = useState<Ad[]>([]);
  const [currentRotatorIndex, setCurrentRotatorIndex] = useState(0);
  const [settings, setSettings] = useState<any>(null);
  const [dismissed, setDismissed] = useState(false);

  // States for Typing headline animation
  const phrases = ["Advertise.", "Boost Reach.", "Create Design.", "Build Apps."];
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [logoCoords, setLogoCoords] = useState({ x: 0, y: 0 });

  // States for search & live activity feed
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ label: string; route: string; subTab?: string; desc: string; category: string }[]>([]);
  
  const [activities, setActivities] = useState<{ id: number; text: string; time: string; type: string }[]>([]);
  const [activeServicesCount, setActiveServicesCount] = useState(0);
  const [ordersCompletedCount, setOrdersCompletedCount] = useState(0);
  const [happyClientsCount, setHappyClientsCount] = useState(0);

  // Global search filters
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const query = searchQuery.toLowerCase();
    const results: typeof searchResults = [];

    const siteRoutes = [
      { label: '🚀 Social Media Boosting', route: 'boosting', desc: 'Acquire TikTok followers, YouTube watch-hours, Instagram likes, Facebook shares', category: 'Services' },
      { label: '🎨 Creative Poster Design', route: 'creative', desc: 'Custom vector posters, flyers, business card graphics', category: 'Design' },
      { label: '💻 Web & Mobile App Development', route: 'development', desc: 'Custom high-performance Express & React applications or Android apps', category: 'Tech' },
      { label: '💡 App Ideas Marketplace', route: 'ideas-marketplace', desc: 'Pre-vetted business startups and blueprints for Kampala entrepreneurs', category: 'Market' },
      { label: '🌍 Local Civic Support Community', route: 'community', desc: 'Submit outreach proposals, network with Ugandan shop operators', category: 'Community' },
      { label: '📜 Daily Quotes Hub', route: 'quotes-hub', desc: 'Read inspirational and motivational quotes from Ugandan leaders', category: 'Inspiration' },
      { label: '📞 Direct Agent Contact Support', route: 'contact', desc: 'Escalate tickets or open a live WhatsApp chat', category: 'Support' },
    ];

    siteRoutes.forEach(r => {
      if (r.label.toLowerCase().includes(query) || r.desc.toLowerCase().includes(query) || r.category.toLowerCase().includes(query)) {
        if (r.route === 'ideas-marketplace') {
          results.push({ label: r.label, route: 'services', subTab: 'ideas-marketplace', desc: r.desc, category: r.category });
        } else if (r.route === 'boosting' || r.route === 'creative' || r.route === 'development') {
          results.push({ label: r.label, route: 'services', subTab: r.route, desc: r.desc, category: r.category });
        } else {
          results.push({ label: r.label, route: r.route, desc: r.desc, category: r.category });
        }
      }
    });

    // Search active ads
    ads.forEach(ad => {
      if (ad.title.toLowerCase().includes(query) || ad.description.toLowerCase().includes(query)) {
        results.push({
          label: `📣 sponsored: ${ad.title}`,
          route: 'home',
          desc: ad.description,
          category: `Ad (${ad.category})`
        });
      }
    });

    setSearchResults(results.slice(0, 5));
  }, [searchQuery, ads]);

  // Load real operations activities and dynamic counter stats
  useEffect(() => {
    dbService.getOrders().then(ords => {
      const approvedOrders = ords.filter(o => o.status === 'approved');
      const mapped = approvedOrders.map((o, idx) => ({
        id: idx,
        text: `Order verified: ${o.adTitle || "Promotion placement"} (${o.placement})`,
        time: o.createdAt ? new Date(o.createdAt).toLocaleDateString() : "Recent",
        type: "payment"
      }));
      setActivities(mapped.slice(0, 5));
      setOrdersCompletedCount(approvedOrders.length);
    });

    dbService.getProducts().then(prods => {
      setActiveServicesCount(prods.length);
    });

    const clients = JSON.parse(localStorage.getItem('promopulse_admin_clients') || '[]');
    setHappyClientsCount(clients.length);
  }, []);

  // Load ads and settings
  useEffect(() => {
    const loadSettings = () => {
      setSettings(dbService.getSettings());
    };
    loadSettings();

    // Re-load settings on administrative updates instantaneously
    window.addEventListener('storage', loadSettings);

    dbService.getAds().then(loadedAds => {
      // Sort: VIP ads first
      const sorted = [...loadedAds].sort((a, b) => {
        if (a.isVIP && !b.isVIP) return -1;
        if (!a.isVIP && b.isVIP) return 1;
        return 0;
      });
      setAds(sorted);
    });

    return () => {
      window.removeEventListener('storage', loadSettings);
    };
  }, []);

  // Rotator timeline
  useEffect(() => {
    if (ads.length === 0) return;
    const interval = setInterval(() => {
      setCurrentRotatorIndex((prev) => (prev + 1) % ads.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [ads]);

  // Typing logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const activePhrase = phrases[currentPhraseIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
      }, 70);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activePhrase.slice(0, currentText.length + 1));
      }, 100);
    }

    if (!isDeleting && currentText === activePhrase) {
      timer = setTimeout(() => setIsDeleting(true), 1800); // Wait state
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentPhraseIndex]);

  // Track impressions of the currently active rotated ad
  const activeAd = ads[currentRotatorIndex];
  useEffect(() => {
    if (activeAd) {
      dbService.trackAdView(activeAd.id);
    }
  }, [activeAd, currentRotatorIndex]);

  // Handle ad click
  const handleAdClick = (ad: Ad) => {
    dbService.trackAdClick(ad.id);
    window.open(ad.url, '_blank', 'noreferrer');
  };

  const handleCategoryClick = (cat: string) => {
    onFilterCategory(cat);
    onNavigate('categories');
  };

  const categories = [
    { name: 'Businesses', color: 'from-amber-500 to-orange-600', count: '10+' },
    { name: 'Betting', color: 'from-purple-500 to-indigo-600', count: '15+' },
    { name: 'Movies', color: 'from-red-500 to-rose-600', count: '24+' },
    { name: 'Telegram', color: 'from-sky-500 to-blue-600', count: '50+' },
    { name: 'WhatsApp Groups', color: 'from-emerald-500 to-green-600', count: '30+' },
    { name: 'Services', color: 'from-teal-500 to-cyan-600', count: '8+' },
    { name: 'Websites', color: 'from-pink-500 to-purple-600', count: '12+' },
    { name: 'Offers', color: 'from-yellow-400 to-amber-600', count: '5+' }
  ];

  const renderAdPreview = (ad: Ad) => {
    switch (ad.type) {
      case 'video':
        return (
          <div className="relative w-full h-44 bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
            {ad.mediaUrl ? (
              <video 
                src={ad.mediaUrl} 
                autoPlay 
                muted 
                loop 
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950 to-slate-900 border border-indigo-500/25" />
            )}
            <span className="absolute top-3 left-3 bg-red-500/95 text-[10px] font-extrabold uppercase font-mono tracking-widest px-2.5 py-1 rounded-md text-white flex items-center gap-1">
              <Play size={10} className="fill-white" /> Live Video Promotion
            </span>
            <div className="z-10 text-center px-4">
              <h4 className="text-sm font-sans font-extrabold text-white tracking-tight uppercase line-clamp-1">{ad.title}</h4>
              <p className="text-xs text-slate-305 text-slate-300 line-clamp-2 mt-1">{ad.description}</p>
            </div>
          </div>
        );
      case 'image':
        return (
          <div className="relative w-full h-44 bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
            {ad.mediaUrl ? (
              <img 
                src={ad.mediaUrl} 
                alt={ad.title} 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950 to-slate-900 border border-cyan-500/25" />
            )}
            <span className="absolute top-3 left-3 bg-cyan-400 text-slate-950 text-[10px] font-extrabold uppercase font-mono tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1">
              <Sparkles size={10} /> Graphic Banner
            </span>
            <div className="z-10 text-center px-4 bg-slate-950/40 w-full h-full flex flex-col justify-center items-center">
              <h4 className="text-sm font-sans font-extrabold text-white tracking-tight uppercase line-clamp-1">{ad.title}</h4>
              <p className="text-xs text-slate-205 text-slate-200 line-clamp-2 mt-1">{ad.description}</p>
            </div>
          </div>
        );
      case 'text':
        return (
          <div className="relative w-full h-44 bg-gradient-to-tr from-slate-900 to-slate-800 border border-slate-700/60 rounded-xl p-5 flex flex-col justify-between hover:border-slate-600 transition-colors">
            <span className="inline-flex self-start bg-amber-500/10 text-amber-400 text-[10px] font-extrabold uppercase font-mono tracking-widest px-2.5 py-1 rounded-md border border-amber-500/20">
              <FileText size={10} className="mr-1 mt-0.5" /> Text Pitch
            </span>
            <div className="my-2">
              <h4 className="text-sm font-sans font-bold text-white uppercase tracking-tight line-clamp-1">{ad.title}</h4>
              <p className="text-xs text-slate-300 line-clamp-3 mt-1 leading-relaxed">{ad.description}</p>
            </div>
            <div className="text-[10px] font-mono text-slate-500 text-right">Sponsored Broadcast</div>
          </div>
        );
      case 'link':
      default:
        return (
          <div className="relative w-full h-44 bg-gradient-to-br from-indigo-950/80 to-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
            <span className="inline-flex self-start bg-indigo-500/10 text-indigo-400 text-[10px] font-extrabold uppercase font-mono tracking-widest px-2.5 py-1 rounded-md border border-indigo-500/20">
              <Globe size={10} className="mr-1 mt-0.5" /> Direct Link Boost
            </span>
            <div className="my-2">
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase tracking-tight line-clamp-1">{ad.title}</h4>
              <p className="text-xs text-slate-300 line-clamp-2 mt-1 leading-relaxed">{ad.description}</p>
            </div>
            <div className="text-[10px] font-mono text-cyan-400/80 flex items-center justify-end gap-1 font-bold">
              visit destination link <ExternalLink size={10} />
            </div>
          </div>
        );
    }
  };

  const renderSystemAnnouncement = () => {
    if (!settings || settings.announcementActive === false || dismissed) return null;

    const title = settings.announcementTitle || "UGANDA 2026 DIGITAL PLACEMENT BONUS";
    const message = settings.announcementMessage || "Receive 5,000 UGX instant discount credits on your first VIP top-header banner rotation today!";
    const style = settings.announcementStyle || "primary";
    const btnText = settings.announcementButtonText;
    const btnHash = settings.announcementButtonHash;

    const isExternal = btnHash && (btnHash.startsWith('http://') || btnHash.startsWith('https://') || btnHash.startsWith('wa.me') || btnHash.includes('.com'));

    // Config style themes
    let borderTheme = "border-cyan-500/30 bg-cyan-950/20";
    let badgeTheme = "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20";
    let iconTheme = <Bell size={14} className="text-cyan-400 animate-bounce" />;
    let ctaTheme = "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/10";
    let dotTheme = "bg-cyan-400";

    if (style === 'danger') {
      borderTheme = "border-red-500/30 bg-red-950/20";
      badgeTheme = "bg-red-500/10 text-red-400 border border-red-500/20";
      iconTheme = <Flame size={14} className="text-red-400 animate-pulse" />;
      ctaTheme = "bg-red-500 hover:bg-red-400 text-slate-950 shadow-md shadow-red-500/10";
      dotTheme = "bg-red-505 bg-red-550 bg-red-500";
    } else if (style === 'success') {
      borderTheme = "border-emerald-500/30 bg-emerald-950/20";
      badgeTheme = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      iconTheme = <CheckCircle size={14} className="text-emerald-400" />;
      ctaTheme = "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/10";
      dotTheme = "bg-emerald-500";
    } else if (style === 'warning') {
      borderTheme = "border-amber-500/30 bg-amber-950/20";
      badgeTheme = "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      iconTheme = <AlertTriangle size={14} className="text-amber-400 animate-bounce" />;
      ctaTheme = "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/10";
      dotTheme = "bg-amber-500";
    }

    const triggerAction = () => {
      if (!btnHash) return;
      if (isExternal) {
        window.open(btnHash.startsWith('http') ? btnHash : `https://${btnHash}`, '_blank', 'noreferrer');
      } else {
        // Handle routes in parent
        let cleanRoute = btnHash.replace('#/', '');
        if (cleanRoute === '') cleanRoute = 'home';
        onNavigate(cleanRoute);
      }
    };

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98 }}
          className={`relative w-full rounded-2xl border p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl overflow-hidden group ${borderTheme}`}
        >
          {/* Decorative glare */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] to-transparent pointer-events-none" />
          
          <div className="flex items-start gap-3 z-10 text-left w-full sm:w-auto">
            <div className="mt-1 flex-shrink-0 flex items-center justify-center p-2 rounded-xl bg-slate-950/60 border border-slate-800">
              {iconTheme}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`text-[9px] uppercase font-mono font-black tracking-widest px-2.5 py-0.5 rounded-full ${badgeTheme}`}>
                  {title}
                </span>
                <span className="flex h-1.5 w-1.5 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotTheme === 'bg-cyan-400' ? 'bg-cyan-400' : dotTheme}`} />
                  <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${dotTheme === 'bg-cyan-400' ? 'bg-cyan-400' : dotTheme}`} />
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {message}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end z-10 flex-shrink-0">
            {btnText && btnHash && (
              <button
                onClick={triggerAction}
                className={`px-4 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-1 ${ctaTheme}`}
              >
                <span>{btnText}</span>
                <ArrowRight size={11} />
              </button>
            )}
            <button
              onClick={() => setDismissed(true)}
              title="Dismiss Notice"
              className="p-2 rounded-lg bg-slate-950/30 border border-slate-800/40 hover:border-slate-700 hover:bg-slate-950 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="space-y-12">
      <SmartAdPlacement placement="Hero Premium Banner" />
      {renderSystemAnnouncement()}
      
      {/* 🚀 Hero Section */}
      <section className="relative rounded-3xl bg-slate-900 border border-slate-800/80 overflow-hidden py-14 px-6 md:px-12 text-center shadow-2xl animate-gradient-shift bg-gradient-to-br from-slate-905 via-slate-900 to-[#0c182d]">
        
        {/* Floating tech dot-particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -40, 0], 
                x: [0, i % 2 === 0 ? 15 : -15, 0],
                opacity: [0.2, 0.6, 0.2]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 6 + i * 2, 
                ease: 'easeInOut' 
              }}
              className="absolute w-1.5 h-1.5 bg-cyan-455 bg-cyan-400 rounded-full"
              style={{
                top: `${20 + i * 12}%`,
                left: `${15 + i * 14}%`,
              }}
            />
          ))}
        </div>

        {/* Glow Spheres */}
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto space-y-6 z-10 flex flex-col items-center">
          
          <div className="inline-flex items-center gap-1.5 bg-cyan-400/10 text-cyan-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-cyan-400/20 shadow-md">
            <Sparkles size={12} className="animate-pulse" /> AMPLIFY YOUR DIGITAL REACH
          </div>

          {/* 3D HERO LOGO with perspective, interactive mouse tilt, and a floating neon ring */}
          <div 
            className="perspective-container relative w-32 h-32 flex items-center justify-center mb-4 cursor-pointer select-none"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setLogoCoords({ x: x * 35, y: -y * 35 });
            }}
            onMouseLeave={() => setLogoCoords({ x: 0, y: 0 })}
          >
            {/* Pulsing neon background glow */}
            <div className="absolute inset-0 w-full h-full bg-cyan-500/10 rounded-full blur-2xl animate-pulse" />
            
            {/* 3D Rotating Outer ring */}
            <div className="absolute inset-2 border-2 border-dashed border-cyan-400/30 rounded-full animate-ring-3d pointer-events-none" />
            <div className="absolute inset-4 border border-indigo-500/20 rounded-full animate-ring-3d pointer-events-none [animation-duration:15s] [animation-direction:reverse]" />

            {/* Inner Interactive 3D Card logo */}
            <motion.div
              style={{
                transform: `rotateY(${logoCoords.x}deg) rotateX(${logoCoords.y}deg) translateZ(20px)`,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: 'easeInOut'
              }}
              className="w-24 h-24 rounded-2xl bg-slate-900/90 border border-cyan-500/30 flex items-center justify-center shadow-[0_20px_50px_rgba(6,182,212,0.3)] relative group overflow-hidden transition-all duration-200"
            >
              {/* Internal depth glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <img 
                src="/logo.png" 
                alt="PromoPulse Pro Logo" 
                className="w-20 h-20 object-contain transition-transform duration-500 group-hover:scale-115 depth-project-lg"
                referrerPolicy="no-referrer"
                style={{ transformStyle: 'preserve-3d' }}
              />
              
              {/* Ambient indicator dashed border */}
              <div className="absolute inset-1.5 border border-dashed border-cyan-400/20 rounded-xl pointer-events-none" />
            </motion.div>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-cyan-100 to-slate-100 tracking-tight leading-tight flex flex-col items-center justify-center space-y-2">
            <span>{settings?.heroHeadline || "Amplify Your Reach"}</span>
            <span className="text-cyan-405 text-cyan-400 font-mono text-2xl sm:text-3xl lg:text-4xl tracking-widest block min-h-[50px] uppercase font-black">
              {currentText}
              <motion.span 
                animate={{ opacity: [1, 0, 1] }} 
                transition={{ repeat: Infinity, duration: 0.8 }} 
                className="text-indigo-400 ml-1 font-bold"
              >
                |
              </motion.span>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed font-sans">
            {settings?.heroDesc || "PromoPulse Pro is a growing digital agency offering affordable ads, boosting, design, and development services. Get visible, amplify your reach instantly, and generate real income."}
          </p>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 w-full">
            <button
              onClick={() => onNavigate('advertise')}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-405 hover:to-indigo-505 text-slate-950 font-sans font-bold text-xs tracking-wider uppercase cursor-pointer btn-3d shine-sweep glow-border"
            >
              Start Promotion
            </button>
            <button
              onClick={() => onNavigate('boosting')}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-150 font-sans font-bold text-xs tracking-wider uppercase cursor-pointer btn-3d shine-sweep border border-slate-700"
            >
              Boost Account
            </button>
            <button
              onClick={() => onNavigate('creative')}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-150 font-sans font-bold text-xs tracking-wider uppercase cursor-pointer btn-3d shine-sweep border border-slate-700"
            >
              Order Design
            </button>
            <button
              onClick={() => onNavigate('development')}
              className="px-4 py-3 rounded-xl bg-[#091526] hover:bg-[#0c203b] hover:text-white text-cyan-400 font-sans font-bold text-xs tracking-wider uppercase cursor-pointer btn-3d shine-sweep border border-cyan-500/20"
            >
              Build Website/App
            </button>
          </div>
        </div>
      </section>

      {/* 🔍 Global Search Bar */}
      <div className="relative max-w-2xl mx-auto z-30 -mt-6">
        <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl focus-within:border-cyan-500/50 transition-all p-1">
          <div className="pl-3.5 text-slate-500">
            <Search size={18} className="text-cyan-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search campaigns, products, apps, or services... (e.g., 'TikTok', 'Design')"
            className="w-full bg-transparent border-0 text-slate-100 placeholder-slate-500 text-sm py-3 px-3 outline-none text-left"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-all mr-1.5 cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Live Search Results Overlay Dropdown */}
        <AnimatePresence>
          {searchResults.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden divide-y divide-slate-850 z-40 text-left"
            >
              {searchResults.map((result, i) => (
                <div
                  key={i}
                  onClick={() => {
                    onNavigate(result.route);
                    setSearchQuery('');
                  }}
                  className="p-3.5 hover:bg-slate-950/60 cursor-pointer transition-all flex items-start gap-3 group"
                >
                  <div className="mt-0.5 px-2 py-0.5 rounded text-[8px] font-mono font-bold bg-slate-950 text-cyan-400 border border-cyan-500/20 uppercase shrink-0">
                    {result.category}
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="text-xs font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                      {result.label}
                    </h5>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      {result.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 🚀 QUICK ACTION CARDS */}
      <ScrollReveal delay={0.1}>
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-cyan-400" />
            <h3 className="font-sans font-extrabold text-slate-200 text-lg tracking-tight">Express Checkout Desks</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div 
              onClick={() => onNavigate('advertise')}
              className="group p-5 bg-gradient-to-tr from-slate-900 to-indigo-950/40 border border-slate-800/85 hover:border-cyan-500/35 rounded-2xl cursor-pointer transition-all card-interactive shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1.5 h-full bg-cyan-500 opacity-60" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase text-cyan-400 tracking-wider">ADS PLATFORM</span>
                <span className="text-xs">📣</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">Post Ad</h4>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed">Broadcast links, banners, or video pitches on active directories.</p>
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 mt-3.5 block group-hover:underline">Instant setup &rarr;</span>
            </div>

            <div 
              onClick={() => onNavigate('boosting')}
              className="group p-5 bg-gradient-to-tr from-slate-900 to-indigo-950/40 border border-slate-800/85 hover:border-cyan-500/35 rounded-2xl cursor-pointer transition-all card-interactive shadow relative overflow-hidden md:col-span-2"
            >
              <div className="absolute top-0 right-0 w-1.5 h-full bg-cyan-500 opacity-60" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase text-cyan-400 tracking-wider">BOOSTING</span>
                <span className="text-xs">🚀</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">Social media platforms boosting</h4>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed">Instantly amplify followers, likes, views, comments, shares, and subscriber reach across major search & networking channels.</p>
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 mt-3.5 block group-hover:underline">Instant boosting dashboard &rarr;</span>
            </div>

            <div 
              onClick={() => onNavigate('creative')}
              className="group p-5 bg-gradient-to-tr from-slate-900 to-indigo-950/40 border border-slate-800/85 hover:border-indigo-500/35 rounded-2xl cursor-pointer transition-all card-interactive shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1.5 h-full bg-indigo-500 opacity-60" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase text-indigo-400 tracking-wider">CREATIVE STUDIO</span>
                <span className="text-xs">🎥</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">Video Editing</h4>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed">Dynamic editing, captions, pacing, and color grading services.</p>
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 mt-3.5 block group-hover:underline">Request sample &rarr;</span>
            </div>

            <div 
              onClick={() => onNavigate('creative')}
              className="group p-5 bg-gradient-to-tr from-slate-900 to-indigo-950/40 border border-slate-800/85 hover:border-indigo-500/35 rounded-2xl cursor-pointer transition-all card-interactive shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1.5 h-full bg-indigo-500 opacity-60" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase text-indigo-400 tracking-wider">CREATIVE STUDIO</span>
                <span className="text-xs">🎨</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">Poster Design</h4>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed">Stunning vector flyer templates and promotional event sheets.</p>
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 mt-3.5 block group-hover:underline">Request sample &rarr;</span>
            </div>

            <div 
              onClick={() => onNavigate('creative')}
              className="group p-5 bg-gradient-to-tr from-slate-900 to-indigo-950/40 border border-slate-800/85 hover:border-indigo-500/35 rounded-2xl cursor-pointer transition-all card-interactive shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1.5 h-full bg-indigo-500 opacity-60" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase text-indigo-400 tracking-wider">CREATIVE STUDIO</span>
                <span className="text-xs">💎</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">Logo Design</h4>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed font-sans">Corporate minimalist, scalable graphic vector brand symbols.</p>
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 mt-3.5 block group-hover:underline">Request sample &rarr;</span>
            </div>

            <div 
              onClick={() => onNavigate('development')}
              className="group p-5 bg-gradient-to-tr from-slate-900 to-indigo-950/40 border border-slate-800/85 hover:border-indigo-500/35 rounded-2xl cursor-pointer transition-all card-interactive shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#1e40af] opacity-60" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase text-indigo-400 tracking-wider">TECH STUDIO</span>
                <span className="text-xs">💻</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">Website Creation</h4>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed font-sans">Establish modern company profiles, blogs or custom landing hubs.</p>
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 mt-3.5 block group-hover:underline">Assemble project &rarr;</span>
            </div>

            <div 
              onClick={() => onNavigate('development')}
              className="group p-5 bg-gradient-to-tr from-slate-900 to-indigo-950/40 border border-slate-800/85 hover:border-indigo-500/35 rounded-2xl cursor-pointer transition-all card-interactive shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1.5 h-full bg-[#1e40af] opacity-60" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase text-indigo-400 tracking-wider">TECH STUDIO</span>
                <span className="text-xs">📱</span>
              </div>
              <h4 className="text-sm font-sans font-extrabold text-slate-100 uppercase group-hover:text-cyan-400 transition-colors">App Development</h4>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed font-sans">Functional Android binaries, web apps, and secure panels.</p>
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 mt-3.5 block group-hover:underline">Assemble project &rarr;</span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 📺 Live Ad Rotation System */}
      {settings?.showRotator !== false && (
      <ScrollReveal delay={0.15}>
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <h3 className="font-sans font-extrabold text-slate-205 text-lg tracking-tight">Live Ad Rotation Broadcast</h3>
            </div>
            <span className="text-xs font-mono text-cyan-400 font-semibold bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
              VIP Placements Display First
            </span>
          </div>

          <div className="relative group/rotator">
            {activeAd ? (
              <div className="relative overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAd.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => handleAdClick(activeAd)}
                    className={`group cursor-pointer rounded-2xl overflow-hidden shadow-xl border card-interactive relative transition-all ${
                      activeAd.isVIP 
                        ? 'border-amber-400/40 bg-gradient-to-tr from-amber-500/10 to-indigo-950/60 shadow-amber-500/5' 
                        : 'border-slate-800/80 bg-slate-900/60'
                    }`}
                  >
                    {activeAd.isVIP && (
                      <div className="absolute top-3 right-3 z-20 bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 text-[9px] font-black font-mono tracking-widest px-2.5 py-0.5 rounded shadow">
                         🔥 VIP DISPLAY
                      </div>
                    )}

                    <div className="p-1">
                      {renderAdPreview(activeAd)}
                    </div>

                    <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-between rounded-b-2xl">
                      <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-1.5"><Eye size={13} className="text-slate-500 animate-pulse" /> {activeAd.views} impressions</span>
                        <span className="text-slate-600 sm:inline">|</span>
                        <span className="flex items-center gap-1.5"><Compass size={13} className="text-cyan-555" /> {activeAd.clicks} direct clicks</span>
                      </div>
                      <span className="text-xs font-sans font-bold text-cyan-400 group-hover:underline flex items-center gap-1">
                        Tap to Open Promo <ExternalLink size={11} className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Left/Right manual arrows */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentRotatorIndex((prev) => (prev - 1 + ads.length) % ads.length);
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/80 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-white transition-all opacity-0 group-hover/rotator:opacity-100 cursor-pointer z-25"
                  title="Previous Promotion"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentRotatorIndex((prev) => (prev + 1) % ads.length);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/80 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-white transition-all opacity-0 group-hover/rotator:opacity-100 cursor-pointer z-25"
                  title="Next Promotion"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            ) : (
              <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl text-center text-slate-500 font-sans text-sm">
                Loading active rotator network ads... Create your advertisement to go live!
              </div>
            )}

            {/* Indicator Dots */}
            {ads.length > 1 && (
              <div className="flex justify-center gap-1.5 mt-3">
                {ads.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentRotatorIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentRotatorIndex === idx ? 'w-5 bg-cyan-400' : 'w-1.5 bg-slate-700 hover:bg-slate-500'
                    }`}
                    title={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </ScrollReveal>
      )}

      {/* 🤝 Live Activity & Central Performance Counters */}
      <ScrollReveal delay={0.2}>
        <div className="grid lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
          
          {/* Live Activity Feed - Left (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between text-left space-y-4 relative overflow-hidden backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.01] to-transparent pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <h3 className="font-sans font-extrabold text-slate-100 text-xs uppercase tracking-wider">Live Activity Feed</h3>
              </div>
              <span className="text-[9px] font-mono uppercase text-slate-500 flex items-center gap-1">
                <Clock size={10} /> Real-time Ugandan Operations
              </span>
            </div>

            <div className="space-y-2.5 flex-grow min-h-[220px] flex flex-col justify-center">
              {activities.length === 0 ? (
                <div className="text-center py-8 text-slate-500 font-mono text-xs">
                  No recent operations. Ready for admin campaign broadcasts.
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {activities.map((act) => (
                    <motion.div
                      key={act.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-950/50 border border-slate-850/60 hover:border-slate-800 transition-all duration-300 shadow"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm select-none shrink-0">
                          {act.type === 'payment' ? '💰' : 
                           act.type === 'boosting' ? '🚀' :
                           act.type === 'marketplace' ? '💡' :
                           act.type === 'community' ? '🤝' :
                           act.type === 'creative' ? '🎨' : '📣'}
                        </span>
                        <span className="text-[11px] text-slate-300 font-sans leading-relaxed">{act.text}</span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 whitespace-nowrap">{act.time}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Success Counters & Trust Metrics - Right (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-[#0e172a] border border-slate-800 p-5 rounded-2xl flex flex-col justify-between text-left space-y-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.01] to-transparent pointer-events-none" />
            
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-cyan-400">
                <ShieldCheck size={16} className="animate-pulse" />
                <span className="text-[9px] uppercase font-mono tracking-widest font-black">
                  {settings?.trustTagline || "Guaranteed Integrity Platform"}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-100 tracking-tight font-sans">Ugandan Traction Hub</h3>
            </div>

            <div className="grid grid-cols-2 gap-3.5 my-1 text-center">
              <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl card-interactive hover:border-cyan-500/30">
                <span className="text-xl font-black font-mono text-cyan-400 leading-none block">
                  <AnimatedCounter target={activeServicesCount} suffix="+" />
                </span>
                <span className="text-[9px] text-slate-400 uppercase font-mono tracking-wider mt-1 block">Active Services</span>
              </div>
              <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl card-interactive hover:border-indigo-500/30">
                <span className="text-xl font-black font-mono text-white leading-none block">
                  <AnimatedCounter target={ordersCompletedCount} suffix="+" duration={1500} />
                </span>
                <span className="text-[9px] text-slate-400 uppercase font-mono tracking-wider mt-1 block">Orders Completed</span>
              </div>
              <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl card-interactive hover:border-purple-500/30">
                <span className="text-xl font-black font-mono text-indigo-400 leading-none block">
                  <AnimatedCounter target={happyClientsCount} suffix="+" duration={1400} />
                </span>
                <span className="text-[9px] text-slate-400 uppercase font-mono tracking-wider mt-1 block">Happy Clients</span>
              </div>
              <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl relative overflow-hidden card-interactive hover:border-amber-500/30">
                <span className="text-xl font-black font-mono text-amber-400 leading-none block">
                  <AnimatedCounter target={100} suffix="%" />
                </span>
                <span className="text-[9px] text-slate-400 uppercase font-mono tracking-wider mt-1 block">Success SLA</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-[10px] font-mono text-slate-400 pt-3 border-t border-slate-805/60 border-t border-slate-800/50">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                ✔ Airtel / MTN Mobile Money instant escrow checks
              </div>
              <div className="flex items-center gap-1.5 text-slate-450 text-slate-400">
                🔥 Locked-in starter pricing rates for Q2 2026
              </div>
            </div>
          </div>

        </div>
      </ScrollReveal>

      {/* 🎨 Grid of Categories */}
      <ScrollReveal delay={0.25}>
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Grid size={18} className="text-cyan-400" />
            <h3 className="font-sans font-extrabold text-slate-200 text-lg tracking-tight">Browse Placements & Networks</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => handleCategoryClick(cat.name)}
                className="group p-4 bg-slate-900/90 border border-slate-800/80 hover:border-slate-700 rounded-xl text-left transition-all card-interactive flex flex-col justify-between h-28 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-2 h-full bg-gradient-to-b ${cat.color} opacity-40 group-hover:opacity-80 transition-opacity`} />
                <div>
                  <span className="text-[10px] font-mono font-extrabold text-cyan-400 mb-1 block uppercase tracking-wider">NETWORK</span>
                  <h4 className="text-sm font-sans font-bold text-slate-205 tracking-tight group-hover:text-white transition-colors">{cat.name}</h4>
                </div>
                <span className="text-[10px] text-slate-500 font-mono font-semibold">{cat.count} listings inside</span>
              </button>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 🔥 Featured / Pinned Promotions */}
      <ScrollReveal delay={0.3}>
        <section className="space-y-4">
          <div className="flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
              <Flame size={18} className="text-amber-500" />
              <h3 className="font-sans font-extrabold text-slate-200 text-lg tracking-tight">Admin Pinned Highlights</h3>
            </div>
            <button 
              onClick={() => onNavigate('categories')} 
              className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
            >
              Explore All Listings <ArrowRight size={12} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {ads.filter(a => a.isFeatured).slice(0, 2).map((featuredAd) => (
              <div 
                key={featuredAd.id}
                onClick={() => handleAdClick(featuredAd)}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 hover:border-slate-700/60 shadow-lg cursor-pointer card-interactive group flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2.5">
                    <span className="bg-amber-500/10 text-amber-400 text-[10px] font-mono tracking-widest px-2.5 py-1 rounded-md border border-amber-500/25 uppercase">
                      ⭐ FEATURED PLACEMENT
                    </span>
                    <span className="text-[9px] font-mono text-slate-500 uppercase">{featuredAd.category}</span>
                  </div>
                  <h4 className="font-sans font-extrabold text-[15px] text-slate-100 uppercase group-hover:text-cyan-400 transition-colors leading-snug tracking-tight">
                    {featuredAd.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-2">
                    {featuredAd.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/60 pt-3">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                    <span className="flex items-center gap-1.5"><Eye size={12} className="animate-pulse" /> {featuredAd.views} views</span>
                    <span className="flex items-center gap-1.5"><Compass size={12} /> {featuredAd.clicks} clicks</span>
                  </div>
                  <span className="text-xs font-bold text-cyan-400 group-hover:underline flex items-center gap-1">
                    Connect Now <ExternalLink size={10} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 📈 Trending Ads System */}
      <ScrollReveal delay={0.35}>
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp size={18} className="text-cyan-400" />
            <h3 className="font-sans font-extrabold text-slate-200 text-lg tracking-tight">Trending Ads By Conversions</h3>
          </div>

          <div className="bg-slate-900 border border-slate-800/60 rounded-2xl overflow-hidden p-6 space-y-4">
            {[...ads]
              .sort((a, b) => b.clicks - a.clicks)
              .slice(0, 3)
              .map((trending, i) => (
                <div
                  key={trending.id}
                  onClick={() => handleAdClick(trending)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 hover:bg-slate-800/40 border border-transparent hover:border-slate-800/80 rounded-xl transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-slate-800 to-indigo-950 flex items-center justify-center font-mono font-black text-slate-200 text-sm border border-slate-700/80 group-hover:scale-105 transition-transform duration-300">
                      0{i + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-sans font-bold text-slate-205 group-hover:text-cyan-400 transition-colors uppercase line-clamp-1">{trending.title}</h4>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{trending.category} Network • {trending.clicks} global click conversions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px] font-bold font-mono tracking-wider rounded uppercase">
                      CTR: {((trending.clicks / Math.max(1, trending.views)) * 100).toFixed(1)}%
                    </span>
                    <ExternalLink size={14} className="text-slate-500 group-hover:text-slate-300" />
                  </div>
                </div>
              ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 📧 Newsletter Subscription */}
      <NewsletterSignup />

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Sparkles, Flame, Check, ArrowRight, Info, AlertCircle,
  ChevronRight, Search, MessageSquare, Users, Eye, Heart, Share2, Globe,
  Sliders, ShoppingCart, HelpCircle, ArrowLeft, Settings, Award, Layers
} from 'lucide-react';
import { dbService } from '../services/db';
import { BoostingPlatform, BoostingComboPack, BoostingServiceType, BoostingPackage } from '../types';

interface BoostingProps {
  onNavigate: (route: string) => void;
}

export default function Boosting({ onNavigate }: BoostingProps) {
  // DB loaded states
  const [platforms, setPlatforms] = useState<BoostingPlatform[]>([]);
  const [combos, setCombos] = useState<BoostingComboPack[]>([]);
  const [whatsappNumber, setWhatsappNumber] = useState('256766051929');
  const [loading, setLoading] = useState(true);

  // Active view states
  const [activeTab, setActiveTab] = useState<'single' | 'combo'>('single');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom Flow selection states
  const [selectedPlatform, setSelectedPlatform] = useState<BoostingPlatform | null>(null);
  const [selectedService, setSelectedService] = useState<BoostingServiceType | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<BoostingPackage | null>(null);
  
  // Custom amount mode
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customAmount, setCustomAmount] = useState<number>(0);

  // Order detail inputs
  const [targetLink, setTargetLink] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');

  // Loaded combos filters
  const [selectedComboPlatform, setSelectedComboPlatform] = useState<string>('all');

  // Load platforms and configuration from database
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const fetchedPlatforms = await dbService.getBoostingPlatforms();
        const fetchedCombos = await dbService.getBoostingCombos();
        const settings = dbService.getSettings();
        
        setPlatforms(fetchedPlatforms || []);
        setCombos(fetchedCombos || []);
        if (settings?.whatsappNumber) {
          setWhatsappNumber(settings.whatsappNumber);
        }
      } catch (err) {
        console.error("Error loading boosting data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter platforms based on query
  const filteredPlatforms = platforms.filter(p => 
    p.isEnabled && p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter combos based on selection
  const filteredCombos = combos.filter(c => 
    c.isEnabled && (selectedComboPlatform === 'all' || c.platformId === selectedComboPlatform)
  );

  // Helper to get Lucide icons dynamically if possible or fallbacks
  const getServiceIcon = (serviceName: string) => {
    const name = serviceName.toLowerCase();
    if (name.includes('follower') || name.includes('member') || name.includes('connection')) {
      return <Users className="w-4 h-4 text-cyan-400" />;
    }
    if (name.includes('like') || name.includes('reaction')) {
      return <Heart className="w-4 h-4 text-rose-500" />;
    }
    if (name.includes('view') || name.includes('play') || name.includes('story') || name.includes('visit')) {
      return <Eye className="w-4 h-4 text-emerald-400" />;
    }
    if (name.includes('share') || name.includes('repost') || name.includes('retweet')) {
      return <Share2 className="w-4 h-4 text-purple-400" />;
    }
    if (name.includes('comment') || name.includes('reply') || name.includes('reaction')) {
      return <MessageSquare className="w-4 h-4 text-orange-400" />;
    }
    return <TrendingUp className="w-4 h-4 text-blue-400" />;
  };

  // Select platform & auto-select first enabled service to speed up
  const handlePlatformSelect = (p: BoostingPlatform) => {
    setSelectedPlatform(p);
    const firstEnabledService = p.services.find(s => s.isEnabled);
    if (firstEnabledService) {
      setSelectedService(firstEnabledService);
      // Auto-select first package
      const firstPkg = firstEnabledService.packages[0];
      if (firstPkg) {
        setSelectedPackage(firstPkg);
        setIsCustomMode(false);
      } else if (firstEnabledService.customEnabled) {
        setIsCustomMode(true);
        setCustomAmount(firstEnabledService.customMinAmount);
      }
    } else {
      setSelectedService(null);
      setSelectedPackage(null);
    }
  };

  // Change service and update package selections
  const handleServiceSelect = (s: BoostingServiceType) => {
    setSelectedService(s);
    const firstPkg = s.packages[0];
    if (firstPkg) {
      setSelectedPackage(firstPkg);
      setIsCustomMode(false);
    } else if (s.customEnabled) {
      setIsCustomMode(true);
      setCustomAmount(s.customMinAmount);
    } else {
      setSelectedPackage(null);
    }
  };

  // Get active pricing
  const getActivePrice = () => {
    if (!selectedService) return 0;
    if (isCustomMode) {
      const amount = customAmount || selectedService.customMinAmount;
      return amount * selectedService.customPricePerUnit;
    }
    return selectedPackage ? selectedPackage.priceUgx : 0;
  };

  const getActiveQuantity = () => {
    if (isCustomMode) return customAmount;
    return selectedPackage ? selectedPackage.amount : 0;
  };

  const isYouTubeOrSpotify = () => {
    if (!selectedPlatform) return false;
    const pid = selectedPlatform.id.toLowerCase();
    return pid === 'youtube' || pid === 'spotify' || pid === 'website_traffic';
  };

  // Submit Order Handler
  const handleOrderSubmit = (type: 'order' | 'inquiry', comboItem?: BoostingComboPack) => {
    if (!targetLink) {
      alert('Please fill in your profile link, handle, or username first!');
      return;
    }

    let message = '';
    let price = 0;
    let title = '';

    if (comboItem) {
      title = `${comboItem.title} Package`;
      price = comboItem.priceUgx;
      const itemList = comboItem.items.join(', ');

      if (type === 'order') {
        message = `Hi PromoPulse Pro! I want to request the 🔥 BOOST COMBO PACK.

🚀 COMBO ORDER SPECIFICATION:
• Combo Name: ${comboItem.title}
• Platform: ${platforms.find(p => p.id === comboItem.platformId)?.name || comboItem.platformId}
• Combo Includes: ${itemList}
• Total Cost: ${price.toLocaleString()} UGX
• Target Link / Account Handle: ${targetLink}

Please send manual mobile payment details (MTN / Airtel Mobile Money) so I can authorize delivery!`;
      } else {
        message = `Hi! I'm interested in the ${comboItem.title} and have a quick inquiry.
Target Account: ${targetLink}
Could you provide more info on delivery times?`;
      }
    } else {
      if (!selectedPlatform || !selectedService) return;
      const platformName = selectedPlatform.name;
      const serviceName = selectedService.name;
      const qty = getActiveQuantity();
      price = getActivePrice();
      const packageName = isCustomMode ? 'Custom Package' : (selectedPackage?.name || 'Package');
      title = `${platformName} ${qty.toLocaleString()} ${serviceName} (${packageName})`;

      if (type === 'order') {
        message = `Hi PromoPulse Pro! I want to request a social network boost.

🚀 SERVICE ORDER SPECIFICATION:
• Platform: ${platformName}
• Service Type: ${serviceName}
• Package Tier: ${packageName}
• Deliverable Quantity: ${qty.toLocaleString()} units
• Total Price: ${price.toLocaleString()} UGX ${isYouTubeOrSpotify() ? '(Premium Tier)' : ''}
• Target Link / Account Username: ${targetLink}

Please provide manual payment details to begin boosting!`;
      } else {
        message = `Hi! I have an inquiry about the ${platformName} ${qty.toLocaleString()} ${serviceName} package.
My target link: ${targetLink}
Can I get details regarding start delay and speed?`;
      }
    }

    // Save order in system tracking database for admin
    const newOrder = {
      id: `PP-BOOST-${Date.now().toString().slice(-4)}`,
      userId: 'admin-user',
      adId: `bst-${Date.now()}`,
      adTitle: title,
      plan: (isCustomMode ? 'custom' : (selectedPackage?.name?.toLowerCase() || 'basic')) as any,
      adType: 'link' as any,
      duration: 'Manual Delivery',
      placement: 'Normal' as any,
      priceUgx: price,
      status: 'pending' as any,
      createdAt: new Date().toISOString()
    };
    dbService.saveOrder(newOrder);
    dbService.trackWhatsAppConversion();

    // Redirect to WhatsApp
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    setSubmittedMessage(message);
    setOrderSubmitted(true);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm font-mono text-slate-400">Loading Boosting Marketplace...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Dynamic Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-cyan-950/80 border border-cyan-500/20 px-3 py-1 rounded-full">
          <Sparkles size={12} className="text-cyan-400 animate-pulse" />
          <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-cyan-300">
            Uganda's #1 Social Booster
          </span>
        </div>
        <h3 className="text-2xl font-black text-slate-100 tracking-tight">
          Algorithmic Growth Marketplace
        </h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
          Permanent engagement multipliers backed manually by native operators. Select your direct service, configure parameters, and settle via Mobile Money.
        </p>
      </div>

      {/* Tabs Switcher (Single packages vs Combo packs) */}
      <div className="flex justify-center">
        <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-xl border border-slate-850 w-full max-w-sm">
          <button
            onClick={() => setActiveTab('single')}
            className={`py-2 px-4 rounded-lg text-xs font-sans font-extrabold tracking-wide transition-all cursor-pointer ${
              activeTab === 'single'
                ? 'bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 text-cyan-400'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            ⚡ Configure Boost
          </button>
          <button
            onClick={() => setActiveTab('combo')}
            className={`py-2 px-4 rounded-lg text-xs font-sans font-extrabold tracking-wide transition-all cursor-pointer ${
              activeTab === 'combo'
                ? 'bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 text-cyan-400'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            🔥 Combo Packs ({combos.filter(c => c.isEnabled).length})
          </button>
        </div>
      </div>

      {/* TAB 1: CONFIGURE BOOST */}
      {activeTab === 'single' && (
        <div className="grid lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
          {/* Platforms Grid (Left Column) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-850 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-sans font-black text-slate-300 uppercase tracking-wide">
                  Step 1: Select Platform
                </span>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-900/30">
                  {platforms.filter(p => p.isEnabled).length} Available
                </span>
              </div>

              {/* Search filter to reach platform instantly */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search network (e.g., TikTok, Spotify)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl pl-9 pr-3 py-1.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/40"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[340px] overflow-y-auto custom-scrollbar pr-1 select-none">
                {filteredPlatforms.map((platform) => {
                  const isSelected = selectedPlatform?.id === platform.id;
                  return (
                    <button
                      key={platform.id}
                      onClick={() => handlePlatformSelect(platform)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-b from-cyan-500/15 to-transparent border-cyan-500 text-slate-100 shadow-lg shadow-cyan-500/5 font-extrabold'
                          : 'bg-slate-950/60 border-slate-855 hover:border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span className="text-xl mb-1 filter drop-shadow">{platform.icon}</span>
                      <span className="text-[11px] truncate w-full text-center tracking-tight">
                        {platform.name}
                      </span>
                    </button>
                  );
                })}
                {filteredPlatforms.length === 0 && (
                  <div className="col-span-full py-6 text-center text-xs text-slate-500 font-mono">
                    No active platforms found.
                  </div>
                )}
              </div>
            </div>

            {selectedPlatform && (
              <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-850 space-y-3">
                <span className="text-xs font-sans font-black text-slate-300 uppercase tracking-wide block">
                  Step 2: Select Boost Type
                </span>
                
                <div className="grid grid-cols-2 gap-2 select-none">
                  {selectedPlatform.services
                    .filter(s => s.isEnabled)
                    .map((service) => {
                      const isSelected = selectedService?.id === service.id;
                      return (
                        <button
                          key={service.id}
                          onClick={() => handleServiceSelect(service)}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 font-bold'
                              : 'bg-slate-950/60 border-slate-855 hover:border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {getServiceIcon(service.name)}
                          <span className="text-xs truncate">{service.name}</span>
                        </button>
                      );
                    })}
                </div>
              </div>
            )}
          </div>

          {/* Package Configuration & Checkouts (Right Column) */}
          <div className="lg:col-span-7 space-y-4">
            {selectedPlatform && selectedService ? (
              <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-850 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-850">
                  <div>
                    <h4 className="text-base font-black text-slate-200 flex items-center gap-1.5">
                      <span className="filter drop-shadow">{selectedPlatform.icon}</span>
                      {selectedPlatform.name} {selectedService.name}
                    </h4>
                    <p className="text-[10px] font-mono text-slate-500">
                      Configure your quantity & delivery link targets
                    </p>
                  </div>

                  {isYouTubeOrSpotify() && (
                    <span className="text-[8px] font-mono uppercase bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded text-amber-400 font-black">
                      ⭐ Premium Network
                    </span>
                  )}
                </div>

                {/* Package Tabs Options (Preconfigured vs Custom) */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-sans font-black text-slate-300 uppercase tracking-wide">
                      Step 3: Choose Package
                    </span>

                    {selectedService.customEnabled && (
                      <div className="flex bg-slate-950 p-0.5 rounded-lg border border-slate-850">
                        <button
                          onClick={() => setIsCustomMode(false)}
                          className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase transition-all cursor-pointer ${
                            !isCustomMode
                              ? 'bg-cyan-500/10 text-cyan-400'
                              : 'text-slate-500'
                          }`}
                        >
                          Tiers
                        </button>
                        <button
                          onClick={() => {
                            setIsCustomMode(true);
                            if (customAmount === 0) setCustomAmount(selectedService.customMinAmount);
                          }}
                          className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase transition-all cursor-pointer ${
                            isCustomMode
                              ? 'bg-cyan-500/10 text-cyan-400'
                              : 'text-slate-500'
                          }`}
                        >
                          Custom
                        </button>
                      </div>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    {!isCustomMode ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="grid sm:grid-cols-2 gap-3 select-none"
                      >
                        {selectedService.packages.map((pkg) => {
                          const isSelected = selectedPackage?.id === pkg.id;
                          return (
                            <button
                              key={pkg.id}
                              onClick={() => setSelectedPackage(pkg)}
                              className={`p-3.5 rounded-xl border text-left flex flex-col justify-between space-y-1 cursor-pointer transition-all ${
                                isSelected
                                  ? 'bg-gradient-to-b from-cyan-950/30 to-slate-950 border-cyan-500 text-slate-200'
                                  : 'bg-slate-950/60 border-slate-855 hover:border-slate-800 text-slate-400'
                              }`}
                            >
                              <div className="flex items-center justify-between w-full">
                                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border font-bold ${
                                  pkg.name === 'Starter' ? 'bg-slate-900 border-slate-800 text-slate-400' :
                                  pkg.name === 'Growth' ? 'bg-cyan-950/20 border-cyan-900/30 text-cyan-400' :
                                  pkg.name === 'Premium' ? 'bg-indigo-950/20 border-indigo-900/30 text-indigo-400' :
                                  'bg-amber-950/20 border-amber-900/30 text-amber-400'
                                }`}>
                                  {pkg.name}
                                </span>
                                {isSelected && <Check size={12} className="text-cyan-400" />}
                              </div>
                              <div className="pt-1.5 flex justify-between items-baseline w-full">
                                <span className="text-base font-black text-slate-100">
                                  {pkg.amount.toLocaleString()}
                                </span>
                                <span className="text-xs font-bold text-emerald-400">
                                  {pkg.priceUgx.toLocaleString()} UGX
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3"
                      >
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span className="text-slate-500">Custom Order Quantity:</span>
                          <span className="text-slate-300 font-bold">
                            Min: {selectedService.customMinAmount.toLocaleString()}
                          </span>
                        </div>
                        
                        <div className="flex gap-3">
                          <input
                            type="number"
                            min={selectedService.customMinAmount}
                            value={customAmount}
                            onChange={(e) => setCustomAmount(Math.max(0, parseInt(e.target.value) || 0))}
                            className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/40"
                          />
                          <div className="bg-slate-900 px-3 py-2 rounded-lg border border-slate-800 flex flex-col justify-center font-mono text-right text-[10px] text-slate-500 min-w-[100px]">
                            <span>Unit Cost:</span>
                            <span className="text-emerald-400 font-bold">
                              {selectedService.customPricePerUnit} UGX
                            </span>
                          </div>
                        </div>

                        {customAmount > 0 && customAmount < selectedService.customMinAmount && (
                          <p className="text-[10px] text-amber-400 flex items-center gap-1 font-mono">
                            <AlertCircle size={10} /> Amount must be at least {selectedService.customMinAmount.toLocaleString()}
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Pricing Summary Card */}
                <div className="p-3 bg-slate-950/60 border border-slate-855 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-500">Selected units:</span>
                    <span className="text-slate-200 font-black">{getActiveQuantity().toLocaleString()} {selectedService.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-500">Service cost:</span>
                    <span className="text-emerald-400 font-black text-sm">
                      {getActivePrice().toLocaleString()} UGX
                    </span>
                  </div>
                </div>

                {/* Target link Input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                    Target Profile Link, Video URL, or Username:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., https://www.tiktok.com/@username/profile or username"
                    value={targetLink}
                    onChange={(e) => setTargetLink(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50"
                  />
                  <p className="text-[9px] text-slate-500 font-sans italic">
                    💡 No account passwords are required. Keep profiles public during delivery.
                  </p>
                </div>

                {/* Order and Inquiry buttons */}
                <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                  <button
                    onClick={() => handleOrderSubmit('order')}
                    disabled={isCustomMode && customAmount < selectedService.customMinAmount}
                    className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-450 hover:to-indigo-550 text-slate-950 text-xs font-sans font-black uppercase rounded-xl tracking-wider hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md hover:shadow-cyan-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart size={13} />
                    <span>Order via WhatsApp</span>
                  </button>
                  <button
                    onClick={() => handleOrderSubmit('inquiry')}
                    className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 text-xs font-sans font-black uppercase rounded-xl tracking-wide hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={13} className="text-cyan-400" />
                    <span>Ask details first</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/10 border border-dashed border-slate-850 rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-3 min-h-[360px]">
                <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-500">
                  <Sliders size={20} />
                </div>
                <h5 className="font-bold text-slate-400 text-sm">Select Platform & Service to Begin</h5>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Choose a network platform from the left column, select the engagement growth metrics, and instantly generate your checkout tier.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: COMBO PACKS */}
      {activeTab === 'combo' && (
        <div className="space-y-6 max-w-6xl mx-auto">
          {/* Combo Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/30 p-3.5 rounded-2xl border border-slate-850">
            <span className="text-xs font-sans font-black text-slate-300 uppercase tracking-wide">
              Combo Category Filter:
            </span>

            <div className="flex flex-wrap gap-1.5 select-none">
              <button
                onClick={() => setSelectedComboPlatform('all')}
                className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase cursor-pointer transition-all ${
                  selectedComboPlatform === 'all'
                    ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-black'
                    : 'bg-slate-950/60 border-slate-855 text-slate-400 hover:text-slate-300'
                }`}
              >
                All Combos
              </button>
              {platforms.map(p => {
                const comboCount = combos.filter(c => c.isEnabled && c.platformId === p.id).length;
                if (comboCount === 0) return null;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedComboPlatform(p.id)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase cursor-pointer transition-all ${
                      selectedComboPlatform === p.id
                        ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-black'
                        : 'bg-slate-950/60 border-slate-855 text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    {p.name} ({comboCount})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Combos Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCombos.map((combo) => {
              const platformObj = platforms.find(p => p.id === combo.platformId);
              return (
                <div
                  key={combo.id}
                  className="bg-slate-900/40 rounded-2xl border border-slate-850 p-5 flex flex-col justify-between space-y-4 hover:border-slate-800 transition-all card-3d glass-3d text-left"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono uppercase bg-cyan-950/30 border border-cyan-900/30 px-2 py-0.5 rounded text-cyan-400 font-bold">
                          {platformObj?.name || 'Social Combo'}
                        </span>
                        <h4 className="font-extrabold text-sm text-slate-100 mt-1">
                          {combo.title}
                        </h4>
                      </div>
                      <span className="text-xl filter drop-shadow">
                        {platformObj?.icon || '🔥'}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {combo.description}
                    </p>

                    {/* Deliverables List */}
                    <div className="bg-slate-950/60 border border-slate-855/50 p-3 rounded-xl space-y-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500 block">
                        Included Deliverables:
                      </span>
                      {combo.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                          <Check size={11} className="text-cyan-400" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price display */}
                    <div className="p-2.5 bg-slate-950/30 border border-slate-855/30 rounded-lg flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-500">Combo Value:</span>
                      <span className="text-emerald-400 font-black">
                        {combo.priceUgx.toLocaleString()} UGX
                      </span>
                    </div>

                    {/* Shared Target link inside card for fast checkout */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-slate-500 block">Target Account Handle/Link:</label>
                      <input
                        type="text"
                        placeholder="e.g. username or profile URL"
                        onChange={(e) => setTargetLink(e.target.value)}
                        value={targetLink}
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-2.5 py-1.5 text-[11px] font-mono text-slate-200 focus:outline-none focus:border-cyan-500/40"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-850/60 font-mono text-[9px] font-black uppercase">
                    <button
                      onClick={() => handleOrderSubmit('order', combo)}
                      className="py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-450 hover:to-indigo-550 text-slate-950 rounded-lg text-center tracking-wide hover:-translate-y-0.5 cursor-pointer transition-transform"
                    >
                      Order Combo
                    </button>
                    <button
                      onClick={() => handleOrderSubmit('inquiry', combo)}
                      className="py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 rounded-lg text-center hover:-translate-y-0.5 cursor-pointer transition-transform"
                    >
                      Ask details
                    </button>
                  </div>
                </div>
              );
            })}
            {filteredCombos.length === 0 && (
              <div className="col-span-full py-12 text-center text-xs text-slate-500 font-mono">
                No combo packs configured for this selection.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirmation alert overlay if they ordered */}
      {orderSubmitted && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-md w-full text-center space-y-4 shadow-2xl relative">
            <div className="w-12 h-12 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <ShoppingCart size={22} />
            </div>
            
            <h4 className="text-base font-black text-slate-100">
              Manual Ordering Initiated
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We have compiled your direct order parameters and opened a WhatsApp conversation window with our manual delivery operations team.
            </p>

            <div className="bg-slate-950 p-3 rounded-xl text-left border border-slate-850">
              <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Generated Message:</span>
              <p className="text-[10px] text-slate-300 font-mono leading-relaxed whitespace-pre-wrap max-h-[140px] overflow-y-auto custom-scrollbar">
                {submittedMessage}
              </p>
            </div>

            <p className="text-[10px] text-amber-400 font-mono">
              ⚠️ If the window did not open, please verify your browser's popup blocker is disabled.
            </p>

            <button
              onClick={() => setOrderSubmitted(false)}
              className="w-full py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono rounded-xl cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

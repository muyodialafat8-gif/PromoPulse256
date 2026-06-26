import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Megaphone, ShieldCheck, ArrowRight, Sparkles, AlertCircle, ShoppingCart, 
  HelpCircle, CheckCircle, Info, MessageSquareCode 
} from 'lucide-react';
import { Ad, AdPlan, AdType } from '../types';
import { dbService } from '../services/db';
import { triggerWhatsAppPromo } from '../components/WhatsAppPromoButton';

interface AdvertiseProps {
  onNavigate: (route: string) => void;
}

export default function Advertise({ onNavigate }: AdvertiseProps) {
  // Plan states
  const [selectedPlan, setSelectedPlan] = useState<AdPlan>('growth');
  const [selectedType, setSelectedType] = useState<AdType>('link');
  const [selectedDuration, setSelectedDuration] = useState('7 Days');
  const [selectedPlacement, setSelectedPlacement] = useState<'Normal' | 'Featured' | 'VIP Top Banner'>('Featured');
  
  // Input fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [category, setCategory] = useState('Businesses');

  // Success indicator
  const [orderCreated, setOrderCreated] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  // Base pricing
  const planPrices: Record<AdPlan, number> = {
    basic: 1000,
    growth: 2000,
    premium: 3000,
    vip: 5000
  };

  const durationMultipliers: Record<string, number> = {
    '1 Day': 1.0,
    '3 Days': 2.0,
    '7 Days': 3.5,
    '30 Days': 10.0
  };

  const placementMultipliers: Record<string, number> = {
    'Normal': 1.0,
    'Featured': 1.5,
    'VIP Top Banner': 2.5
  };

  // Live Price Calculation in Uganda Shillings (UGX)
  const basePrice = planPrices[selectedPlan];
  const durMult = durationMultipliers[selectedDuration] || 1.0;
  const placeMult = placementMultipliers[selectedPlacement] || 1.0;
  const calculatedPriceUgx = Math.round(basePrice * durMult * placeMult);

  const handleSubmitAdOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !url || !contactPhone) {
      alert("Please fill in all required fields (Title, Description, Destination URL, and Contact Phone).");
      return;
    }

    const adId = "ad-draft-" + Date.now();
    const orderId = "PP-ORDER-" + Math.floor(1000 + Math.random() * 9000);

    // Save ad as pending in localStorage
    const draftAd: Ad = {
      id: adId,
      title,
      description,
      type: selectedType,
      url,
      mediaUrl: mediaUrl || undefined,
      clicks: 0,
      views: 0,
      isFeatured: selectedPlacement === 'Featured' || selectedPlan === 'vip',
      isVIP: selectedPlacement === 'VIP Top Banner' || selectedPlan === 'vip',
      plan: selectedPlan,
      status: 'pending',
      category,
      duration: selectedDuration,
      placement: selectedPlacement,
      priceUgx: calculatedPriceUgx,
      contactPhone,
      createdAt: new Date().toISOString(),
      userId: "admin-user" // Default logged user ID
    };

    // Save order
    const draftOrder = {
      id: orderId,
      userId: "admin-user",
      adId,
      adTitle: title,
      plan: selectedPlan,
      adType: selectedType,
      duration: selectedDuration,
      placement: selectedPlacement,
      priceUgx: calculatedPriceUgx,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    };

    await dbService.saveAd(draftAd);
    await dbService.saveOrder(draftOrder);

    // Trigger notification
    await dbService.saveNotification({
      id: "notif-order-" + Date.now(),
      title: "🆕 ORDER INITIATED",
      message: `Order ${orderId} for '${title}' is filed. Upload payment receipt to activate campaign.`,
      type: 'approval',
      read: false,
      createdAt: new Date().toISOString()
    });

    setGeneratedOrderId(orderId);
    setOrderCreated(true);
  };

  const handleWhatsAppCheckout = () => {
    // Generate dynamic prefilled message and trigger WhatsApp Flow
    triggerWhatsAppPromo({
      plan: selectedPlan,
      adType: selectedType,
      duration: selectedDuration,
      placement: selectedPlacement
    });
    // Redirect to payments page so they can upload screenshot
    onNavigate('payments');
  };

  const categoriesList = ['Businesses', 'Betting', 'Movies', 'Telegram', 'WhatsApp Groups', 'Services', 'Websites', 'Offers'];

  return (
    <div className="space-y-8">
      
      {/* Page Header banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-xl font-bold font-sans text-slate-100 flex items-center gap-2">
            <Megaphone size={20} className="text-cyan-400" /> Start Your Campaign
          </h3>
          <p className="text-xs text-slate-400">Assemble and design your high-trust digital promotion in under 2 minutes.</p>
        </div>
        <span className="hidden sm:inline-flex bg-emerald-500/10 text-emerald-400 font-mono text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-500/20 uppercase">
          ⚡ 2-Hour SLA Verification
        </span>
      </div>

      {!orderCreated ? (
        <form onSubmit={handleSubmitAdOrder} className="grid lg:grid-cols-3 gap-8">
          
          {/* Main options panels - Left (Column span 2) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 📋 STEP 1: Select Plan */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-cyan-400">Step 1</span>
              <h4 className="text-sm font-sans font-bold text-slate-200">Select Promotional Level</h4>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {[
                  { id: 'basic', name: 'Basic', price: '1,000 UGX', icon: '🌱' },
                  { id: 'growth', name: 'Growth', price: '2,000 UGX', icon: '⭐' },
                  { id: 'premium', name: 'Premium', price: '3,000 UGX', icon: '🔥' },
                  { id: 'vip', name: 'VIP Level', price: '5,000 UGX', icon: '🚀' },
                ].map((plan) => {
                  const active = selectedPlan === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan.id as AdPlan)}
                      className={`cursor-pointer p-4 rounded-xl border text-center transition-all ${
                        active 
                          ? 'bg-gradient-to-b from-cyan-500/10 to-indigo-950/40 border-cyan-500 text-slate-100' 
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700/80'
                      }`}
                    >
                      <span className="text-2xl block mb-1.5">{plan.icon}</span>
                      <h5 className="text-xs font-bold font-sans uppercase text-slate-200">{plan.name}</h5>
                      <p className="text-[10px] font-semibold text-cyan-400 font-mono mt-1">{plan.price}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 🎨 STEP 2: Choose Ad Type & Properties */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-cyan-400">Step 2</span>
              <h4 className="text-sm font-sans font-bold text-slate-200">Advertisement Mechanics</h4>
              
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Ad Type */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 block">Ad Type Format</label>
                  <select 
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value as AdType)}
                    className="w-full text-xs font-medium text-slate-200 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg p-3 outline-none"
                  >
                    <option value="link">Direct Website Link Redirect</option>
                    <option value="image">Graphic Image Ad (Requires banner link)</option>
                    <option value="video">Promotional Video Ad (Requires MP4 video link)</option>
                    <option value="text">Direct Text Broadcast (Headline & description block)</option>
                  </select>
                </div>

                {/* Categories */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 block">Placement Category Network</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs font-medium text-slate-200 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg p-3 outline-none"
                  >
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 block">Campaign Timeline Duration</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['1 Day', '3 Days', '7 Days', '30 Days'].map((dur) => (
                      <button
                        type="button"
                        key={dur}
                        onClick={() => setSelectedDuration(dur)}
                        className={`py-2 text-[11px] font-sans font-bold rounded-lg border transition-all ${
                          selectedDuration === dur 
                            ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500' 
                            : 'bg-slate-950 text-slate-400 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        {dur}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Placement position */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 block">Layout Placement Boost</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Normal', 'Featured', 'VIP Top Banner'].map((place) => (
                      <button
                        type="button"
                        key={place}
                        onClick={() => setSelectedPlacement(place as any)}
                        className={`py-2 text-[10px] font-sans font-bold rounded-lg border transition-all ${
                          selectedPlacement === place 
                            ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500' 
                            : 'bg-slate-950 text-slate-400 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        {place}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 📝 STEP 3: Content Fields */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-cyan-400">Step 3</span>
              <h4 className="text-sm font-sans font-bold text-slate-200">Creative Copy & Destination URLs</h4>

              <div className="space-y-4">
                
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 flex justify-between">
                    <span>Ad Campaign Title (Business/Channel name) <span className="text-red-500">*</span></span>
                    <span className="text-[10px] font-mono text-slate-600">max 65 chars</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={65}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="E.g. 🔥 BETTING TITANS — 95% WIN ACCURACY DAILY SLIP"
                    className="w-full text-xs font-medium text-slate-200 bg-slate-950 border border-slate-800/80 focus:border-cyan-500 rounded-lg p-3 outline-none"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 flex justify-between">
                    <span>Conversion Description Pitch <span className="text-red-500">*</span></span>
                    <span className="text-[10px] font-mono text-slate-600">max 220 chars</span>
                  </label>
                  <textarea
                    required
                    maxLength={220}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what users get. E.g. Join the ultimate betting network and receive risk-vetted accumulator tips, chat boards with 40,000+ experts, and high stakes analyses on UCL/Premier league games."
                    rows={3}
                    className="w-full text-xs font-medium text-slate-200 bg-slate-950 border border-slate-800/80 focus:border-cyan-500 rounded-lg p-3 outline-none resize-none"
                  />
                </div>

                {/* Target URL */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">
                    Destination Address (Telegram link, WhatsApp group link, Website URL) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="E.g. https://t.me/betting_titans_official"
                    className="w-full text-xs font-medium text-slate-200 bg-slate-950 border border-slate-800/80 focus:border-cyan-500 rounded-lg p-3 outline-none"
                  />
                </div>

                {/* Layout details for images/videos */}
                {(selectedType === 'image' || selectedType === 'video') && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 flex items-center justify-between">
                      <span>Media Url link ({selectedType === 'video' ? 'Direct MP4 Address' : 'Image JPG/PNG link'})</span>
                      <span className="text-[10px] font-mono text-cyan-400/80">Optional</span>
                    </label>
                    <input
                      type="url"
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      placeholder={
                        selectedType === 'video' 
                          ? "E.g. https://my-host.com/animations/promopulse.mp4" 
                          : "E.g. https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600"
                      }
                      className="w-full text-xs font-medium text-slate-200 bg-slate-950 border border-slate-800/80 focus:border-cyan-500 rounded-lg p-3 outline-none"
                    />
                    <span className="text-[10.5px] text-slate-500 font-sans block leading-tight">
                      Leave empty to let our server assign a highly optimized default aesthetic gradient background.
                    </span>
                  </div>
                )}

                {/* Contact phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">
                    Advertiser Contact Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="E.g. +256 766 051929"
                    className="w-full text-xs font-medium text-slate-200 bg-slate-950 border border-slate-800/80 focus:border-cyan-500 rounded-lg p-3 outline-none"
                  />
                </div>

              </div>
            </div>

          </div>

          {/* Checkout pricing panel - Right */}
          <div className="space-y-6">
            
            {/* Real-time Order Summary Card */}
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6 sticky top-24 shadow-xl">
              <div className="p-3 bg-slate-900/60 rounded-xl flex items-center gap-3 border border-slate-800/40">
                <span className="text-xl">💳</span>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-200 uppercase leading-none">Checkout Summary</h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">Automated Realtime Quotes</p>
                </div>
              </div>

              <div className="space-y-3 border-b border-slate-800 pb-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Selected Level:</span>
                  <span className="font-bold text-slate-200 uppercase">{selectedPlan}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Base Cost:</span>
                  <span className="font-mono text-slate-300">{planPrices[selectedPlan].toLocaleString()} UGX</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Timeline Multiplier:</span>
                  <span className="font-mono text-cyan-300">x{durationMultipliers[selectedDuration]} ({selectedDuration})</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Layout Multiplier:</span>
                  <span className="font-mono text-indigo-400">x{placementMultipliers[selectedPlacement]} ({selectedPlacement})</span>
                </div>
              </div>

              {/* Total Calculated Pricing */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500 leading-none block">Total Amount</span>
                  <span className="text-xs uppercase font-sans font-bold text-slate-400">Amount Due</span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-black font-mono text-emerald-400">{calculatedPriceUgx.toLocaleString()}</span>
                  <span className="text-[9px] font-bold font-mono text-emerald-400.5 leading-none block">UGX</span>
                </div>
              </div>

              {/* Quick support warning warning */}
              <div className="p-3.5 bg-indigo-500/5 rounded-xl border border-indigo-500/10 flex items-start gap-2.5">
                <AlertCircle size={15} className="text-indigo-400 mt-0.5 min-w-3.5" />
                <p className="text-[10px] text-slate-400 font-normal leading-normal">
                  Filing this ad records it to your account immediately. You can upload payment verification screenshot to instantly activate rotation campaigns.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-sans font-bold text-xs tracking-wider uppercase transition-all shadow-lg hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
              >
                Assemble & Publish Campaign <ShoppingCart size={15} />
              </button>
            </div>

          </div>

        </form>
      ) : (
        /* SUCCESS SCREEN & SMART WHATSAPP TRIGGER */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-xl mx-auto text-center space-y-6 shadow-2xl relative overflow-hidden"
        >
          {/* Sparkles effect */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-3xl">
            <CheckCircle size={32} />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-black">Draft Registered Successfully!</span>
            <h3 className="text-2xl font-bold font-sans text-slate-100 tracking-tight">Campaign draft: {generatedOrderId}</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm mx-auto">
              Your promotion layout details are locked inside localStorage. Follow our conversion-optimized flow to finalize verification with support.
            </p>
          </div>

          {/* Prefilled message display */}
          <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl text-left space-y-2 max-w-sm mx-auto">
            <span className="text-[10px] font-mono text-cyan-400 font-bold block uppercase tracking-wide flex items-center gap-1.5 border-b border-slate-800/60 pb-1.5 mb-2">
              <MessageSquareCode size={12} /> Auto-Generated Message Preview:
            </span>
            <p className="text-[11px] font-mono text-slate-300 leading-relaxed italic whitespace-pre-line select-none">
              Hi, I want a {selectedPlan.toUpperCase()} {selectedType.toUpperCase()} AD on PromoPulse Pro.
              Plan: {selectedPlan.toUpperCase()} ({calculatedPriceUgx} UGX) Duration: {selectedDuration} Placement: {selectedPlacement}.
              Please guide me.
            </p>
          </div>

          <div className="flex flex-col gap-3 max-w-sm mx-auto pt-3">
            <button
              onClick={handleWhatsAppCheckout}
              className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              📞 Open WhatsApp Checkout
            </button>
            <button
              onClick={() => onNavigate('payments')}
              className="w-full py-3.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 font-sans font-semibold text-xs border border-slate-700 transition-all cursor-pointer"
            >
              Verify Manually Via Payment proof
            </button>
          </div>

          <p className="text-[10.5px] text-slate-500 leading-tight">
            We support MTN Mobile Money and Airtel Money manual transactions. You will submit the verification screenshot using our secure portal.
          </p>
        </motion.div>
      )}

    </div>
  );
}

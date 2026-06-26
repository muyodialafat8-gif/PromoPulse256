import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Palette, Code, Store, Lightbulb, Briefcase, Heart,
  Sparkles, Check, Flame, Play, Eye, FileText, Globe, 
  MessageCircle, ExternalLink, ArrowRight, HelpCircle, AlertCircle, Send,
  Users, Smartphone, Layout, Cpu, Zap, Bug, Star, Plus, ThumbsUp, DollarSign,
  HeartHandshake
} from 'lucide-react';
import { dbService } from '../services/db';
import { triggerWhatsAppInquiry } from '../services/whatsappConfig';
import ScrollReveal from '../components/ScrollReveal';
import { SmartAdPlacement } from '../components/SmartAdPlacement';
import { Product, Idea, GrowthPack, PosterProduct } from '../types';
import Boosting from './Boosting';

interface ServicesProps {
  onNavigate: (route: string) => void;
  activeServicesTab?: string;
  setActiveServicesTab?: (tab: string) => void;
}

export default function Services({ onNavigate, activeServicesTab, setActiveServicesTab }: ServicesProps) {
  // If parent state is not set up, fall back to local tab state
  const [localTab, setLocalTab] = useState('boosting');
  const activeTab = activeServicesTab || localTab;
  const setTab = setActiveServicesTab || setLocalTab;

  // Local state for interactive choices in each category
  const [boostingTiers, setBoostingTiers] = useState<Record<string, 'free' | 'paid' | 'vip'>>({});
  const [digitalProducts, setDigitalProducts] = useState<Product[]>([]);
  const [marketIdeas, setMarketIdeas] = useState<Idea[]>([]);
  const [growthPacks, setGrowthPacks] = useState<GrowthPack[]>([]);
  const [growthTiers, setGrowthTiers] = useState<Record<string, 'free' | 'upgrade' | 'vip'>>({});
  const [posterProducts, setPosterProducts] = useState<PosterProduct[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedPoster, setSelectedPoster] = useState<PosterProduct | null>(null);
  const [loadingAssets, setLoadingAssets] = useState(true);

  // Load from DB if anything is available to keep it accurate, else use responsive default lists
  useEffect(() => {
    setLoadingAssets(true);
    Promise.all([
      dbService.getProducts().catch(() => []),
      dbService.getIdeas().catch(() => []),
      dbService.getGrowthPacks().catch(() => []),
      dbService.getPosters().catch(() => [])
    ]).then(([loadedProds, loadedIdeas, loadedPacks, loadedPosters]) => {
      setDigitalProducts(loadedProds);
      setMarketIdeas(loadedIdeas);
      setGrowthPacks(loadedPacks);
      setPosterProducts(loadedPosters);
      
      // Load favorites from localStorage
      try {
        const storedFavorites = localStorage.getItem('promopulse_favorite_posters');
        if (storedFavorites) {
          setFavorites(JSON.parse(storedFavorites));
        }
      } catch (err) {
        console.error("Failed loading favorites:", err);
      }
      
      setLoadingAssets(false);
    }).catch(() => {
      setLoadingAssets(false);
    });
  }, []);

  // 1. BOOSTING SERVICES LIST
  const boostingServices = [
    {
      id: 'tiktok',
      title: 'TikTok Boosting',
      desc: 'Amplify organic views through algorithm-priority placement and localized profile delivery.',
      tiers: {
        free: { label: '+20 Views Draft Sample', price: 0 },
        paid: { label: '+300 Organic Followers', price: 1500 },
        vip: { label: '+1,000 High CTR Audiences', price: 4000 }
      }
    },
    {
      id: 'youtube',
      title: 'YouTube Boosting',
      desc: 'Acquire real watch hours and permanent subscribers safely directly from Kampalan networks.',
      tiers: {
        free: { label: '+10 Watch-Hours Draft', price: 0 },
        paid: { label: '+200 Organic Subscribers', price: 3000 },
        vip: { label: '+1,500 Full Video Views', price: 8000 }
      }
    },
    {
      id: 'instagram',
      title: 'Instagram Boosting',
      desc: 'Instantly upgrade reach and profile engagement values with direct Ugandan audience impressions.',
      tiers: {
        free: { label: '+15 Profile Visits Draft', price: 0 },
        paid: { label: '+450 High-Retention Followers', price: 2000 },
        vip: { label: '+1,800 Active Multiplier Feed Ads', price: 5000 }
      }
    },
    {
      id: 'facebook',
      title: 'Facebook Boosting',
      desc: 'Drive substantial conversions, permanent page likes and direct post feedback highlights.',
      tiers: {
        free: { label: '+20 Page Likes Draft', price: 0 },
        paid: { label: '+500 Targets & Multiplier Group Shares', price: 2500 },
        vip: { label: '+2,000 Verified Regional Followers', price: 6000 }
      }
    },
    {
      id: 'telegram',
      title: 'Telegram Growth',
      desc: 'Expand subscriber directories for professional betting channels, trading groups and local newsboards.',
      tiers: {
        free: { label: '+15 Feed Readers Draft', price: 0 },
        paid: { label: '+400 Geo-Targeted Local Members', price: 2000 },
        vip: { label: '+1,500 Interactive Telegram Leads', price: 5500 }
      }
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp Group Promotion',
      desc: 'Fill your business and catalog groups safely using secure high-converting landing banners.',
      tiers: {
        free: { label: '+10 Group Joins Draft', price: 0 },
        paid: { label: '+350 Active Consumer Leads', price: 3500 },
        vip: { label: '+850 Verified Local Buyers', price: 7000 }
      }
    },
    {
      id: 'twitter',
      title: 'Twitter/X Growth',
      desc: 'Enrich feed visibility and index impressions using optimized post retweet trends.',
      tiers: {
        free: { label: '+30 Post Repost Impress. Draft', price: 0 },
        paid: { label: '+300 Real Profile Retweeters', price: 2500 },
        vip: { label: '+1,200 High Profile Active Audiences', price: 6000 }
      }
    }
  ];

  // 2. CREATIVE STUDIO LIST
  const creativeServices = [
    { id: 'video-editing', name: 'Video Editing', desc: 'Sleek TikTok edits, high engagement Reels, and professional YouTube cuts.', startingPrice: 5000 },
    { id: 'poster-design', name: 'Poster Design', desc: 'Striking promotional graphics, events banners, and corporate designs.', startingPrice: 2000 },
    { id: 'logo-design', name: 'Logo Design', desc: 'Modern minimalist vector branding logotypes reflecting clear identity.', startingPrice: 3000 },
    { id: 'banner-design', name: 'Banner Design', desc: 'Stunning header graphics optimized for Facebook, Twitter, and LinkedIn.', startingPrice: 2000 },
    { id: 'thumbnail-design', name: 'Thumbnail Design', desc: 'High-contrast click-magnet layouts to accelerate YouTube CTR.', startingPrice: 1000 },
    { id: 'flyer-design', name: 'Flyers design', desc: 'Handout mockups, tri-fold business brochures, and catalog designs.', startingPrice: 2000 },
    { id: 'motion-graphics', name: 'Motion Graphics', desc: 'Smooth text animations, product intro sequences, and loop banners.', startingPrice: 5000 },
    { id: 'branding-kit', name: 'Branding Kits', desc: 'Unified typography charts, cohesive palettes, templates, and style rules.', startingPrice: 5000 }
  ];

  // 3. DEVELOPMENT SERVICES LIST
  const devServices = [
    { id: 'web-dev', name: 'Website Development', desc: 'Custom, high response landing web presence or multi-page product portfolios.', features: ['Fully Responsive Layouts', 'SEO Integrated Anchors', 'MoMo Direct Pay Triggers'], startingPrice: 50000 },
    { id: 'web-app', name: 'Web Apps (SaaS systems)', desc: 'Subscription software portals, secure ledgers, and database management panels.', features: ['Cloud Data Storage', 'Firebase Access Guards', 'Analytical Dashboards'], startingPrice: 300000 },
    { id: 'mobile-app', name: 'Mobile App Development', desc: 'Dynamic, high performance APK modules and iOS profiles built natively.', features: ['Offline State Cache', 'Push Alerts Hub', 'Mobile Money Triggers'], startingPrice: 150000 },
    { id: 'dashboards', name: 'Admin Dashboards', desc: 'Beautiful modular tracking control centers for sales, products, and metrics.', features: ['Performance Charts', 'JSON Backups', 'Role-Based Authentication'], startingPrice: 100000 },
    { id: 'uiux-design', name: 'UI/UX Design', desc: 'Clean vector layouts, Figma wireframes, spacing maps, and click mocks.', features: ['Style Guide Kits', 'Interactive Prototypes', 'Asset Delivery Layers'], startingPrice: 40000 },
    { id: 'api-integration', name: 'API Integration', desc: 'Secure backend configurations for Mobile Money, Bulk SMS, and AI models.', features: ['Express Connection Wraps', 'Error Handling Protection', 'Real-time syncing'], startingPrice: 50000 },
    { id: 'bug-fixing', name: 'Bug Fixing', desc: 'Surgical recovery of crashed layout wrappers, broken hooks, and database lags.', features: ['No Stale Rendering Fixes', 'Console Trace Cleanup', 'Tested Code Assemblies'], startingPrice: 15000 },
    { id: 'speed-opt', name: 'Speed Optimization', desc: 'Minified files, lazy loadings, WebP format compressions, and page speed index boost.', features: ['95+ PageSpeed Index', 'Reduced Server Chunks', 'Enhanced Page Retentions'], startingPrice: 20000 }
  ];

  // 4. DIGITAL PRODUCTS BACKUP (in case DB empty)
  const defaultProducts = [
    { id: 'prod-web', title: 'Ready-made Website Template', description: 'Clean business showcase with direct customer inquiry triggers.', type: 'website' as any, priceRange: '80,000 – 120,000' },
    { id: 'prod-app', title: 'App Template Assets', description: 'Interactive React components, modular layouts, and mobile-ready screens.', type: 'app' as any, priceRange: '120,000 – 200,000' },
    { id: 'prod-saas', title: 'SaaS Starter Kit Sandbox', description: 'Full-stack Express/React framework bundled with user authentication hooks.', type: 'saas-kit' as any, priceRange: '250,500 – 400,000' },
    { id: 'prod-ui', title: 'UI Template Libraries', description: 'Stunning premium styles, high-contrast dashboard grids, and custom icon pairs.', type: 'template' as any, priceRange: '40,000 – 75,000' }
  ];
  const activeProducts = digitalProducts.length > 0 ? digitalProducts : defaultProducts;

  // 5. IDEAS MARKETPLACE BACKUP (in case DB empty)
  const defaultIdeas = [
    { id: 'idea-app', title: 'Dynamic E-Services App Hub', category: 'app-concept' as any, description: 'Direct on-demand services connector mapping local Kampala technicians to clients.', priceOnly: '20,000', priceUi: '50,000', priceFull: '150,000' },
    { id: 'idea-bus', title: 'Symmetric Digital Advertising Matrix', category: 'startup' as any, description: 'Micro-influencer monetization model splitting payouts on social metrics.', priceOnly: '10,000', priceUi: '30,000', priceFull: '90,000' },
    { id: 'idea-syst', title: 'Ugandan Ledger Optimization System', category: 'business-system' as any, description: 'Automated invoice and receipt generation system tailored for small retail stores.', priceOnly: '15,000', priceUi: '45,000', priceFull: '120,000' }
  ];
  const activeIdeas = marketIdeas.length > 0 ? marketIdeas : defaultIdeas;

  // 6. GROWTH HUB LIST
  const growthHubItems = [
    { id: 'gh-setup', category: 'Business Setup Guidance', desc: 'Secure, step-by-step guides for register rules, accounts setup, and legal structures.', startingPrice: 'Free / 15,000' },
    { id: 'gh-market', category: 'Marketing Strategies', desc: 'Validated local campaigns to expand client lists, optimize SEO and lower acquisition cost.', startingPrice: '15,000' },
    { id: 'gh-income', category: 'Digital Income Ideas', desc: 'High-margin online service business models viable under Kampala local payment rails.', startingPrice: '10,000' },
    { id: 'gh-packs', category: 'Starter Business Packs', desc: 'Bundled legal layouts, templates, and precompiled client proposals.', startingPrice: '35,000' },
    { id: 'gh-freelance', category: 'Freelancing Support', desc: 'Upwork bidding guidelines, client conversion copy, and portfolio frameworks.', startingPrice: '15,000' }
  ];

  // 7. COMMUNITY IMPACT HUB LIST
  const communityImpactCases = [
    { id: 'ci-street', title: 'Vulnerable Street Kids Support', goal: 'Rehabilitation & Skills Training Support', desc: 'Coordinated programs providing basic nutrition support and technical craft opportunities in Kampala.' },
    { id: 'ci-disability', title: 'Disability Support Campaign', goal: 'Assistive Devices & Literacy Coordination', desc: 'Advocacy and local device mobilization to improve standard accessibility for mobility-impaired youth.' },
    { id: 'ci-lowincome', title: 'Vulnerable Low-Income Families Support', goal: 'Direct Microstartups Microfinance Guidance', desc: 'Connecting single mothers to basic bookkeeping guides and tiny craft startup packs for self-reliance.' },
    { id: 'ci-volunteer', title: 'Community Volunteer Logistics Circle', goal: 'Civic Outreach Operations Direct Care', desc: 'A system coordinating volunteers on the ground to distribute resources, report updates and verify cases.' }
  ];

  // CENTRALIZED WHATSAPP DISPATCHERS

  // Dispatcher for Boosting
  const handleBoostNow = (serviceId: string, title: string) => {
    const selectedTier = boostingTiers[serviceId] || 'paid';
    const service = boostingServices.find(s => s.id === serviceId);
    if (!service) return;

    const tierObj = service.tiers[selectedTier];
    const targetLink = (document.getElementById(`link-${serviceId}`) as HTMLInputElement)?.value || '';

    triggerWhatsAppInquiry({
      inquiryType: 'social_boosting',
      title: title,
      category: `${selectedTier.toUpperCase()} GROWTH PLAN`,
      priceUgx: tierObj.price,
      details: {
        "Sub Plan": tierObj.label,
        "Target Resource Link": targetLink || "Not specified by user yet"
      },
      callToActionOverride: `Hi PromoPulse! I want to request ${title} (${selectedTier.toUpperCase()} Plan).
• Plan Details: ${tierObj.label}
• Est. Cost: ${tierObj.price.toLocaleString()} UGX
• Target Link: ${targetLink || 'Please sync on WhatsApp'}

Please guide me on mobile money payment steps to initiate the system boost. Thanks!`
    });
  };

  // Dispatcher for Creative Studio
  const handleCreativeOrder = (serviceName: string, actionType: string) => {
    const defaultText = `Hi PromoPulse! I'm requesting ${serviceName.toUpperCase()} under ${actionType.toUpperCase()} action.`;
    
    triggerWhatsAppInquiry({
      inquiryType: 'creative_studio',
      title: serviceName,
      category: 'DESIGN & MEDIA',
      priceUgx: 'Custom Quotation',
      details: {
        "Trigger Selection": actionType
      },
      callToActionOverride: `${defaultText}
Please sync with me to review reference templates, pricing levels, and discuss Mobile Money delivery.`
    });
  };

  // Dispatcher for Poster Products
  const handlePosterAction = (poster: PosterProduct, actionType: 'order' | 'customize' | 'similar') => {
    let whatsappMessage = '';
    if (actionType === 'order') {
      whatsappMessage = `I want to order this poster design: "${poster.title}". (Cost: ${poster.priceUgx.toLocaleString()} UGX, Status: ${poster.status})`;
    } else if (actionType === 'customize') {
      whatsappMessage = `I want this poster but customized: "${poster.title}".`;
    } else if (actionType === 'similar') {
      whatsappMessage = `I want a similar poster design to: "${poster.title}".`;
    }

    triggerWhatsAppInquiry({
      inquiryType: 'creative_studio',
      title: poster.title,
      category: 'POSTER DESIGN PRODUCT',
      priceUgx: poster.priceUgx,
      details: {
        "Poster Action Selection": actionType,
        "Poster Current Status": poster.status
      },
      callToActionOverride: `Hi PromoPulse!
${whatsappMessage}

Let's discuss my ideas, specs, and Mobile Money transfer guidelines on WhatsApp!`
    });
  };

  const toggleFavorite = (id: string) => {
    let updated: string[] = [];
    if (favorites.includes(id)) {
      updated = favorites.filter(favId => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem('promopulse_favorite_posters', JSON.stringify(updated));
  };

  // Dispatcher for Dev Services
  const handleDevOrder = (serviceName: string, startingPrice: number, actionType: string) => {
    triggerWhatsAppInquiry({
      inquiryType: 'web_development',
      title: serviceName,
      category: 'SOFTWARE ENGINEERING',
      priceUgx: startingPrice,
      details: {
        "Request Type": actionType,
        "Starting Bid": `${startingPrice.toLocaleString()} UGX`
      },
      callToActionOverride: `Hi PromoPulse! I want to order/inquire about the ${serviceName.toUpperCase()} service.
• Chosen Action: ${actionType}
• Price Base: Starting from ${startingPrice.toLocaleString()} UGX

Let's discuss my custom specifications and layout mocks on WhatsApp!`
    });
  };

  // Dispatcher for Digital Products
  const handleProductAction = (product: any, actionType: string) => {
    triggerWhatsAppInquiry({
      inquiryType: 'product_store',
      title: product.title,
      category: product.type.toUpperCase(),
      priceUgx: product.priceRange,
      customDraftId: `product-${product.id}`,
      details: {
        "Action Plan Trigger": actionType,
        "Product Key ID": product.id
      },
      callToActionOverride: `Hi PromoPulse Pro! I want to trigger [${actionType}] for:
• Product Title: ${product.title}
• Price Range: ${product.priceRange} UGX

Please sync with me to deliver files or discuss direct setup. Thanks!`
    });
  };

  // Dispatcher for Ideas Marketplace
  const handleIdeaAction = (idea: any, actionType: string) => {
    let priceLabel = idea.priceOnly;
    if (actionType.includes('UI')) priceLabel = idea.priceUi;
    if (actionType.includes('Full')) priceLabel = idea.priceFull;

    triggerWhatsAppInquiry({
      inquiryType: 'ideas_marketplace',
      title: idea.title,
      category: idea.category.replace('-', ' '),
      priceUgx: `${priceLabel} UGX`,
      customDraftId: `idea-${idea.id}`,
      details: {
        "Concept Selected": idea.title,
        "Action Request": actionType
      },
      callToActionOverride: `Hi PromoPulse! I want to proceed with [${actionType}] on:
• Idea Concept: ${idea.title}
• Target Price Level: ${priceLabel} UGX

Please send me the delivery checklist or discussing documentation assets!`
    });
  };

  // Dispatcher for Growth Hub
  const handleGrowthAction = (item: any, planType: 'free' | 'upgrade' | 'vip') => {
    let cost = planType === 'free' ? 'FREE' : planType === 'upgrade' ? '15,000 UGX' : '50,000 UGX';
    
    triggerWhatsAppInquiry({
      inquiryType: 'growth_hub',
      title: item.category,
      category: 'GROWTH PROGRAM',
      priceUgx: cost,
      details: {
        "Tier Mode": planType,
        "Selected Guide": item.category
      },
      callToActionOverride: `Hi PromoPulse Pro! I am interested in [${item.category}] Growth Hub Guide.
• Target Support Level: ${planType.toUpperCase()} (${cost})

Let's sync to unlock the checklist guidelines. Thanks!`
    });
  };

  // Dispatcher for Community Impact
  const handleCommunityAction = (actionName: string, title?: string) => {
    if (actionName === 'Join Group') {
      dbService.trackWhatsAppConversion();
      window.open('https://chat.whatsapp.com/IZf0DcUyZQp83wVGBgMuSC?s=cl&p=a&ilr=2', '_blank');
      return;
    }

    triggerWhatsAppInquiry({
      inquiryType: 'community_impact',
      title: title || 'General Community Inquiry',
      category: 'CIVIC ADVOCACY',
      priceUgx: 0,
      details: {
        "Selected Action": actionName
      },
      callToActionOverride: `Hi PromoPulse Pro Community Hub! I am interested in:
• Outreach Initiative Action: ${actionName}
• Target Campaign: ${title || 'Vulnerable People Coordination'}

Please advise me on schedules, coordination, or volunteer planning groups. Thank you!`
    });
  };

  // Navigation and active selectors rendering
  const tabSchema = [
    { id: 'boosting', label: '🚀 Boosting', color: 'text-cyan-400 border-cyan-500/25' },
    { id: 'creative', label: '🎨 Creative Studio', color: 'text-pink-400 border-pink-500/25' },
    { id: 'development', label: '💻 Web & App Dev', color: 'text-emerald-400 border-emerald-500/25' },
    { id: 'products-store', label: '🧩 Digital Products', color: 'text-indigo-400 border-indigo-500/25' },
    { id: 'ideas-marketplace', label: '💡 App Ideas', color: 'text-amber-400 border-amber-500/25' },
    { id: 'growth-hub', label: '💼 Growth Hub', color: 'text-violet-400 border-violet-500/25' },
    { id: 'community-impact', label: '🌍 Impact Hub', color: 'text-rose-400 border-rose-500/25' },
  ];

  return (
    <div className="space-y-8 font-sans">
      
      {/* HEADER BANNER CARD */}
      <ScrollReveal>
        <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 overflow-hidden text-center max-w-4xl mx-auto space-y-4 shadow-xl">
          <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-500/[0.02] rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/[0.02] rounded-full blur-xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-1 bg-cyan-500/10 text-cyan-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-cyan-500/25">
            <Sparkles size={12} className="text-cyan-400 animate-pulse" /> Unified Services marketplace
          </div>
          
          <h3 className="text-3xl font-extrabold text-slate-100 tracking-tight leading-none">
            PromoPulse Pro Marketplace
          </h3>
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            All user premium options, social media growths, custom web engineering suites, prefilled templates store, and local civic volunteer coordinates gathered inside one centralized hub.
          </p>
        </div>
      </ScrollReveal>

      {/* HORIZONTAL SWISS TABS SELECTOR */}
      <div className="w-full overflow-x-auto no-scrollbar border-b border-slate-850 sticky top-[72px] z-10 bg-[#070b13]/90 backdrop-blur pb-1 flex gap-2">
        <div className="flex px-2 py-1 mx-auto gap-1">
          {tabSchema.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setTab(tab.id)}
                className={`px-3 py-2 text-xs font-mono font-bold rounded-xl transition-all duration-300 border flex items-center justify-center whitespace-nowrap cursor-pointer ${
                  isActive 
                    ? 'bg-gradient-to-r from-slate-900 to-slate-850 border-cyan-500 text-white shadow-xl shadow-cyan-500/5' 
                    : `bg-slate-950/70 border-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-900/40`
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CORE DISPLAY SWITCHER WITH CARD CONTROLS */}
      
      {/* 1. BOOSTING SERVICES TAB */}
      {activeTab === 'boosting' && (
        <Boosting onNavigate={onNavigate} />
      )}

      {/* 2. CREATIVE STUDIO TAB */}
      {activeTab === 'creative' && (
        <ScrollReveal>
          <div className="space-y-6">
            <div className="text-center max-w-lg mx-auto space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold text-pink-400">Section 2 of 7</span>
              <h4 className="text-xl font-extrabold text-slate-100">🎨 Creative Studio Media Design</h4>
              <p className="text-xs text-slate-400">Professional branding assets, click-magnet thumbnails, high retention motion layouts, and commercial brochures.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4.5 max-w-6xl mx-auto">
              {creativeServices.flatMap((creative, index) => {
                const card = (
                  <div 
                    key={creative.id}
                    className="p-4.5 rounded-2xl card-3d glass-3d flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center float-icon depth-project-md">
                          <Palette size={15} />
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 font-bold uppercase whitespace-nowrap bg-slate-950 px-2 py-0.5 rounded depth-project-sm">
                          Est: {creative.startingPrice.toLocaleString()} UGX
                        </span>
                      </div>

                      <h5 className="font-extrabold text-slate-200 text-sm tracking-tight">{creative.name}</h5>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed">{creative.desc}</p>
                    </div>

                    {/* THREE ACTION BUTTONS: Order Now, Ask Details, Custom */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-850/60 font-mono text-[9px] font-bold">
                      <button
                        onClick={() => handleCreativeOrder(creative.name, 'Order Now')}
                        className="w-full py-2 bg-pink-500 hover:bg-pink-450 text-slate-950 uppercase rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        🚀 Order Now
                      </button>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          onClick={() => handleCreativeOrder(creative.name, 'Customize')}
                          className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                        >
                          🛠️ Customize
                        </button>
                        <button
                          onClick={() => handleCreativeOrder(creative.name, 'Ask Details')}
                          className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                        >
                          💬 Details
                        </button>
                      </div>
                    </div>
                  </div>
                );

                if ((index + 1) % 4 === 0) {
                  return [card, <SmartAdPlacement key={`ad-creative-${index}`} placement="Service Inline Ad" />];
                }
                return [card];
              })}
            </div>

            {/* ✨ PREMIUM INTERACTIVE POSTER SHOWCASE */}
            <div id="premium-poster-showcase" className="pt-12 border-t border-slate-800/50 space-y-7">
              <div className="text-center max-w-lg mx-auto space-y-2">
                <div id="badge-collection-wrapper" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400">
                  <Star size={11} className="animate-spin text-pink-450" />
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider">Premium Collections Showcase</span>
                </div>
                <h4 id="premium-posters-title" className="text-xl font-extrabold text-slate-100 tracking-tight">
                  ✨ Exclusive Poster Design Catalog
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Realized high-impact digital and vector configurations. Select a template below to view a high-resolution preview, favorite, customize, or order instantly.
                </p>
              </div>

              {loadingAssets ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-3">
                  <div className="w-8 h-8 rounded-full border-2 border-pink-500/25 border-t-pink-500 animate-spin" />
                  <p className="text-[10px] font-mono text-slate-500">Retrieving active studio collection...</p>
                </div>
              ) : (
                <div className="perspective-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
                  {posterProducts.map((poster) => {
                    const isFav = favorites.includes(poster.id);
                    return (
                      <div 
                        key={poster.id}
                        id={`poster-card-${poster.id}`}
                        className="group relative rounded-2xl card-3d glass-3d overflow-hidden transition-all flex flex-col justify-between"
                      >
                        {/* Poster Preview Block with 3D Popout Zoom */}
                        <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950 preserve-3d">
                          <img 
                            src={poster.image} 
                            alt={poster.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-110 group-hover:rotateY(5deg) group-hover:translateZ(25px) transition-all duration-500 cursor-pointer"
                            onClick={() => setSelectedPoster(poster)}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90 pointer-events-none" />
                          
                          {/* 3D Floating Badge Overlay */}
                          {poster.badge && (
                            <span 
                              id={`badge-${poster.id}`}
                              className={`absolute top-3 left-3 text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded shadow depth-project-lg ${
                                poster.badge === 'Trending' ? 'bg-orange-500 text-slate-950 shadow-orange-500/20' :
                                poster.badge === 'Premium' ? 'bg-pink-500 text-slate-950 shadow-pink-500/20' :
                                'bg-cyan-500 text-slate-950 shadow-cyan-500/20'
                              }`}
                            >
                              ★ {poster.badge}
                            </span>
                          )}

                          {/* Top-Right Favorite Tab */}
                          <button
                            id={`fav-${poster.id}`}
                            onClick={() => toggleFavorite(poster.id)}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/80 border border-slate-800 hover:border-pink-500/50 flex items-center justify-center text-slate-350 hover:text-pink-500 transition cursor-pointer z-10"
                          >
                            <Heart size={14} className={isFav ? "fill-pink-500 text-pink-500 scale-110" : "transition-transform group-hover:scale-110"} />
                          </button>

                          {/* Quick Status Tag on Bottom Left */}
                          <span className="absolute bottom-3 left-3 text-[8px] font-mono font-black text-slate-300 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800/40">
                            {poster.status.toUpperCase()}
                          </span>
                        </div>

                        {/* Text Block & Price Tag */}
                        <div className="p-4 space-y-1.5 text-left">
                          <div className="flex items-start justify-between gap-1.5">
                            <h5 className="font-extrabold text-slate-200 text-xs tracking-tight line-clamp-1 group-hover:text-pink-400 transition-colors">
                              {poster.title}
                            </h5>
                            <span className="text-[10px] font-mono text-pink-405 text-pink-400 font-black shrink-0 whitespace-nowrap bg-pink-500/5 px-2 py-0.5 border border-pink-550/10 rounded">
                              {poster.priceUgx.toLocaleString()} UGX
                            </span>
                          </div>
                          
                          <p className="text-[10px] text-slate-400 leading-relaxed font-sans line-clamp-1">
                            {poster.description}
                          </p>
                        </div>

                        {/* Interactive Buttons Bar */}
                        <div className="p-4 pt-0 border-t border-slate-850/50 space-y-1.5 font-mono text-[9px] font-bold">
                          {/* VIEW FULL MODAL TRIGGER & ORDER NOW */}
                          <div className="grid grid-cols-2 gap-1.5 pt-3">
                            <button
                              id={`view-full-${poster.id}`}
                              onClick={() => setSelectedPoster(poster)}
                              className="w-full py-2 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-330 text-slate-300 rounded-lg transition-all hover:-translate-y-0.5 cursor-pointer text-center block"
                            >
                              🔍 View Full
                            </button>
                            <button
                              id={`order-${poster.id}`}
                              onClick={() => handlePosterAction(poster, 'order')}
                              className="w-full py-2 bg-pink-500 hover:bg-pink-450 text-slate-950 hover:text-black uppercase rounded-lg transition-all hover:-translate-y-0.5 cursor-pointer text-center block"
                            >
                              🚀 Order Now
                            </button>
                          </div>

                          {/* CUSTOMIZE & GET SIMILAR */}
                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              id={`customize-${poster.id}`}
                              onClick={() => handlePosterAction(poster, 'customize')}
                              className="w-full py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg transition-all hover:-translate-y-0.5 cursor-pointer text-center block"
                            >
                              🛠️ Customize
                            </button>
                            <button
                              id={`similar-${poster.id}`}
                              onClick={() => handlePosterAction(poster, 'similar')}
                              className="w-full py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg transition-all hover:-translate-y-0.5 cursor-pointer text-center block"
                            >
                              💡 Get Similar
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 3. DEVELOPMENT SERVICES TAB */}
      {activeTab === 'development' && (
        <ScrollReveal>
          <div className="space-y-6">
            <div className="text-center max-w-lg mx-auto space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold text-emerald-400">Section 3 of 7</span>
              <h4 className="text-xl font-extrabold text-slate-100">💻 Web & App Development</h4>
              <p className="text-xs text-slate-400">Custom web development, multi-platform SaaS applications, responsive mobile layout assets, and professional APIs.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4.5 max-w-6xl mx-auto">
              {devServices.flatMap((dev, index) => {
                const card = (
                  <div 
                    key={dev.id}
                    className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between space-y-4 text-left"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center float-icon depth-project-md">
                          <Code size={15} />
                        </div>
                        <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-black depth-project-sm">
                          From:{' '}{(dev.startingPrice).toLocaleString()} UGX
                        </span>
                      </div>

                      <h5 className="font-extrabold text-slate-250 text-sm tracking-tight">{dev.name}</h5>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{dev.desc}</p>

                      <ul className="space-y-1 pt-1.5 border-t border-slate-850/40">
                        {dev.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-1.5 text-[9px] font-mono text-slate-400">
                            <span className="w-1 h-1 bg-emerald-400 rounded-full shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* ACTION CONTROLS */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-850/60 font-mono text-[9px]">
                      <button
                        onClick={() => handleDevOrder(dev.name, dev.startingPrice, 'Order Now')}
                        className="w-full py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-450 hover:to-teal-550 text-slate-950 font-bold uppercase rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        🚀 Assemble Scope
                      </button>
                      <div className="grid grid-cols-2 gap-1.5 font-bold">
                        <button
                          onClick={() => handleDevOrder(dev.name, dev.startingPrice, 'Customize')}
                          className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                        >
                          🛠️ Customize
                        </button>
                        <button
                          onClick={() => handleDevOrder(dev.name, dev.startingPrice, 'Ask Details')}
                          className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                        >
                          💬 Details
                        </button>
                      </div>
                    </div>
                  </div>
                );

                if ((index + 1) % 4 === 0) {
                  return [card, <SmartAdPlacement key={`ad-dev-${index}`} placement="Service Inline Ad" />];
                }
                return [card];
              })}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 4. DIGITAL PRODUCTS STORE TAB */}
      {activeTab === 'products-store' && (
        <ScrollReveal>
          <div className="space-y-6">
            <div className="text-center max-w-lg mx-auto space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold text-indigo-400">Section 4 of 7</span>
              <h4 className="text-xl font-extrabold text-slate-100">🧩 Ready-Made Digital Products Store</h4>
              <p className="text-xs text-slate-400">Instantly deploy pre-built landing templates, specialized app frameworks, and responsive database dashboards in minutes.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {activeProducts.map((prod) => (
                <div 
                  key={prod.id}
                  className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between text-left relative overflow-hidden"
                >
                  <div className="space-y-3.5">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-slate-950 text-indigo-400 border border-indigo-500/10 rounded depth-project-sm">
                        {prod.type}
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-400 depth-project-sm">{prod.priceRange} UGX</span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-base font-extrabold text-slate-150 leading-tight">{prod.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{prod.description}</p>
                    </div>
                  </div>

                  {/* 4 REQUISITE BUTTONS: Get This, Order Now, View Demo, Customize */}
                  <div className="pt-3 border-t border-slate-850/60 space-y-1.5 font-mono text-[9px] font-bold">
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => handleProductAction(prod, 'Get This')}
                        className="py-2.5 bg-indigo-500 hover:bg-indigo-405 text-slate-950 uppercase rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        ⚡ Get This
                      </button>
                      <button
                        onClick={() => handleProductAction(prod, 'Order Now')}
                        className="py-2.5 bg-cyan-500 hover:bg-cyan-405 text-slate-950 uppercase rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        💳 Order Now
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => handleProductAction(prod, 'Customize')}
                        className="py-2 bg-slate-950 border border-slate-800 hover:border-slate-705 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        🛠️ Customize
                      </button>
                      <button
                        onClick={() => handleProductAction(prod, 'Ask Details')}
                        className="py-2 bg-slate-950 border border-slate-800 hover:border-slate-750 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        💬 Ask Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 5. APP IDEAS MARKETPLACE TAB */}
      {activeTab === 'ideas-marketplace' && (
        <ScrollReveal>
          <div className="space-y-6">
            <div className="text-center max-w-lg mx-auto space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold text-amber-400">Section 5 of 7</span>
              <h4 className="text-xl font-extrabold text-slate-100">💡 App & Business Ideas Marketplace</h4>
              <p className="text-xs text-slate-400">Validated startup templates, market sizing specifications, user retention strategies, and custom architectural UI guides.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {activeIdeas.map((idea) => (
                <div 
                  key={idea.id}
                  className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between text-left"
                >
                  <div className="space-y-3.5">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-slate-950 text-amber-400 border border-amber-500/10 rounded inline-block depth-project-sm">
                      {idea.category.replace('-', ' ')}
                    </span>

                    <div className="space-y-1.5">
                      <h4 className="text-sm font-extrabold text-slate-150 leading-tight">{idea.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{idea.description || 'Premium validated project flow description with active leads support.'}</p>
                    </div>

                    <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-855/80 text-[10px] font-mono space-y-1 text-slate-400">
                      <div className="flex justify-between">
                        <span>Idea Blueprint:</span>
                        <span className="text-amber-400 font-extrabold">{idea.priceOnly} UGX</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Idea + Figma Mocks:</span>
                        <span className="text-cyan-400 font-extrabold">{idea.priceUi} UGX</span>
                      </div>
                    </div>
                  </div>

                  {/* 3 ACTIONS: Buy Idea, Ask Details, Customize Idea */}
                  <div className="pt-3 border-t border-slate-850/60 space-y-1.5 font-mono text-[9px] font-bold">
                    <button
                      onClick={() => handleIdeaAction(idea, 'Buy Idea Only')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-450 text-slate-950 uppercase rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                    >
                      💡 Buy Idea Concept
                    </button>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => handleIdeaAction(idea, 'Customize Idea')}
                        className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-355 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        🛠️ Customize Idea
                      </button>
                      <button
                        onClick={() => handleIdeaAction(idea, 'Ask Details')}
                        className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-355 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        💬 Ask Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 6. GROWTH HUB TAB */}
      {activeTab === 'growth-hub' && (
        <ScrollReveal>
          <div className="space-y-6">
            <div className="text-center max-w-lg mx-auto space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold text-violet-400">Section 6 of 7</span>
              <h4 className="text-xl font-extrabold text-slate-100">💼 Growth Hub & Business Support</h4>
              <p className="text-xs text-slate-400">Legal structure blueprints, customized freelancing client proposal bids, and digital monetization guides.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {growthHubItems.map((item) => {
                const currentTier = growthTiers[item.id] || 'upgrade';

                return (
                  <div 
                    key={item.id}
                    className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between text-left"
                  >
                    <div className="space-y-3.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-mono font-bold bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-violet-400 depth-project-sm">
                          GUIDE
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-400 depth-project-sm">Min: {item.startingPrice} UGX</span>
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="text-sm font-extrabold text-slate-150 leading-tight">{item.category}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                      </div>

                      {/* TIER SELECTIONS */}
                      <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-850 select-none">
                        {(['free', 'upgrade', 'vip'] as const).map((tierKey) => (
                          <button
                            key={tierKey}
                            type="button"
                            onClick={() => setGrowthTiers(prev => ({ ...prev, [item.id]: tierKey }))}
                            className={`py-1 rounded-lg text-[8px] font-mono font-bold uppercase transition-all cursor-pointer ${
                              currentTier === tierKey
                                ? 'bg-violet-500/10 border border-violet-500/20 text-violet-400'
                                : 'text-slate-500 hover:text-slate-300'
                            }`}
                          >
                            {tierKey}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-850/60 font-mono text-[9px] font-semibold space-y-1.5">
                      <button
                        onClick={() => handleGrowthAction(item, currentTier)}
                        className="w-full py-2 bg-gradient-to-r from-violet-500 to-indigo-600 hover:from-violet-450 hover:to-indigo-550 text-slate-950 uppercase font-black tracking-wider rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center block"
                      >
                        🚀 Initialize Guide
                      </button>
                      <button
                        onClick={() => handleGrowthAction(item, 'upgrade')}
                        className="w-full py-1.5 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-center cursor-pointer block"
                      >
                        💬 Inquire Strategy Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 7. COMMUNITY IMPACT HUB TAB */}
      {activeTab === 'community-impact' && (
        <ScrollReveal>
          <div className="space-y-6">
            <div className="text-center max-w-lg mx-auto space-y-1.5">
              <span className="text-[10px] uppercase font-mono font-bold text-rose-400">Section 7 of 7</span>
              <h4 className="text-xl font-extrabold text-slate-100 font-sans">🌍 Community Impact Hub</h4>
              <p className="text-xs text-slate-400">Coordinate direct food rations, education templates, awareness, and transparent logistics circles for street boys and the disabled.</p>
            </div>

            {/* PRIMARY JOIN GROUP WHATSAPP TRIGGER */}
            <div className="max-w-xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 p-6 text-center space-y-4 shadow-xl">
              <div className="inline-flex p-3 bg-rose-500/10 text-rose-400 rounded-2xl border border-rose-500/20">
                <Users size={22} />
              </div>
              
              <div className="space-y-1">
                <h4 className="text-base font-black text-slate-100 uppercase tracking-tight">🤝 Join Community WhatsApp Circle</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans leading-relaxed">
                  Join active coordinating discussions on regional outreach schedules, propose vetted local cases, and stay informed transparently.
                </p>
              </div>

              <button
                onClick={() => handleCommunityAction('Join Group')}
                className="px-6 py-3 bg-[#0d1f33] border border-rose-550/30 hover:border-rose-550/70 text-slate-200 hover:text-white font-mono font-bold uppercase text-[10px] tracking-wider rounded-xl transition-all duration-300 hover:scale-[1.03] shadow-md cursor-pointer flex items-center justify-center gap-2 mx-auto"
              >
                <span>Join Our Community Group</span> <ExternalLink size={12} />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {communityImpactCases.map((impact) => (
                <div 
                  key={impact.id}
                  className="p-5 rounded-2xl card-3d glass-3d flex flex-col justify-between text-left"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 bg-rose-400/10 text-rose-450 text-rose-400 border border-rose-400/20 rounded depth-project-sm">
                        Transparent Focus
                      </span>
                      <span className="text-[8px] font-mono bg-slate-950 px-2.5 py-1 rounded text-rose-400 border border-slate-850 depth-project-sm">
                        UGANDA
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-extrabold text-slate-150 leading-tight">{impact.title}</h4>
                      <p className="text-[10px] font-mono text-cyan-400">Goal: {impact.goal}</p>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{impact.desc}</p>
                    </div>
                  </div>

                  {/* FOUR ACTION CONTROLS */}
                  <div className="pt-3 border-t border-slate-850/60 font-mono text-[9px] font-bold space-y-1.5">
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => handleCommunityAction('Support Case', impact.title)}
                        className="py-2.5 bg-rose-500/90 hover:bg-rose-500 text-slate-950 uppercase rounded-lg text-center cursor-pointer block"
                      >
                        ❤️ Support Case
                      </button>
                      <button
                        onClick={() => handleCommunityAction('Become Volunteer', impact.title)}
                        className="py-2.5 bg-emerald-500 hover:bg-emerald-450 text-slate-950 uppercase rounded-lg text-center cursor-pointer block"
                      >
                        🙋 Volunteer
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => handleCommunityAction('Suggest a Case', impact.title)}
                        className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg text-center cursor-pointer block"
                      >
                        📝 Suggest Case
                      </button>
                      <button
                        onClick={() => handleCommunityAction('Partner With Us', impact.title)}
                        className="py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-lg text-center cursor-pointer block"
                      >
                        🤝 Partner with Us
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* REASSURANCE COMPACT TRUST LEGEND FOOTER */}
      <ScrollReveal delay={0.1}>
        <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-900 text-center text-xs text-slate-400 max-w-xl mx-auto space-y-1">
          <p>
            📌 <strong>Manual Payment Terms:</strong> Satisfying manual verification across Kampala networks (MTN Airtime / Airtel money Transfer systems).
          </p>
          <p className="text-[10px] text-slate-500 font-mono">
            Every trigger processes instant order draft tracking securely inside the database backup registry.
          </p>
        </div>
      </ScrollReveal>

      {/* 🖼️ POSTER FULL PREVIEW MODAL */}
      {selectedPoster && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-[1000] flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="p-4.5 border-b border-slate-850 bg-slate-950/20 flex items-center justify-between">
              <div className="text-left space-y-0.5">
                <span className="text-[8px] font-mono font-black text-pink-500 uppercase tracking-widest">{selectedPoster.status} Pro Template</span>
                <h4 className="text-sm font-extrabold text-slate-100 tracking-tight">{selectedPoster.title}</h4>
              </div>
              <button
                onClick={() => setSelectedPoster(null)}
                className="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 hover:border-pink-500/30 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Frame / Image Showcase */}
            <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-slate-950 flex items-center justify-center p-3">
              <img 
                src={selectedPoster.image} 
                alt={selectedPoster.title} 
                referrerPolicy="no-referrer"
                className="max-h-[55vh] max-w-full object-contain rounded-xl hover:scale-102 transition-transform duration-300 pointer-events-auto"
              />
            </div>

            {/* Modal Actions */}
            <div className="p-5 border-t border-slate-850 bg-slate-950/60 space-y-4 font-mono text-[10px] font-semibold text-center">
              <p className="text-xs text-slate-400 font-sans leading-relaxed px-1">{selectedPoster.description}</p>
              
              <div className="grid grid-cols-3 gap-2 pt-1 font-bold">
                <button
                  onClick={() => {
                    handlePosterAction(selectedPoster, 'order');
                    setSelectedPoster(null);
                  }}
                  className="py-2.5 bg-pink-500 hover:bg-pink-450 text-slate-950 rounded-xl cursor-pointer font-bold leading-none text-center"
                >
                  🚀 Order Now
                </button>
                <button
                  onClick={() => {
                    handlePosterAction(selectedPoster, 'customize');
                    setSelectedPoster(null);
                  }}
                  className="py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-705 text-slate-200 rounded-xl cursor-pointer leading-none text-center"
                >
                  🛠️ Customize
                </button>
                <button
                  onClick={() => {
                    handlePosterAction(selectedPoster, 'similar');
                    setSelectedPoster(null);
                  }}
                  className="py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-705 text-slate-200 rounded-xl cursor-pointer leading-none text-center"
                >
                  💡 Similar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

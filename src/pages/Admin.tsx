import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Lock, Unlock, BarChart3, Megaphone, ShoppingBag, 
  Users, TrendingUp, Sparkles, Plus, Trash2, CheckCircle2, 
  XCircle, ToggleLeft, ToggleRight, ArrowUpRight, ArrowDownRight, 
  Settings, Save, Globe, Eye, MessageSquare, RefreshCw, DollarSign, 
  PlusCircle, Check, X, ClipboardList, Flame, Bookmark, Palette, 
  Code, Heart, HelpCircle, Layers, Quote, Bell, Image, Tag, 
  Folder, Database, Edit, Power, EyeOff, Layout, List, Key, Vote, Play
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { dbService } from '../services/db';
import { Ad, Order, AnalyticsSummary, AdPlan, PosterProduct, Product, Idea, Quote as QuoteType, BoostingPlatform, BoostingComboPack, BoostingServiceType, BoostingPackage } from '../types';

// Custom Recharts Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl shadow-xl space-y-1 text-left">
        <p className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">{label}</p>
        {payload.map((item: any, idx: number) => (
          <div key={idx} className="flex items-center gap-1.5 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-slate-300">{item.name}:</span>
            <strong className="text-slate-100">{item.value.toLocaleString()}</strong>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Types for Admin lists
interface ClientProfile {
  id: string;
  name: string;
  email: string;
  assignedWebsite: string;
  status: 'active' | 'suspended' | 'pending';
  startDate: string;
  expiryDate: string;
  payments: number;
}

interface ClientWorkspace {
  clientId: string;
  content: string;
  productsCount: number;
  monthlyVisits: number;
  monthlyOrders: number;
  primaryColor: string;
}

interface Poll {
  id: string;
  question: string;
  options: { text: string; votes: number }[];
  status: 'active' | 'closed';
  totalVotes: number;
}

interface PromoCode {
  code: string;
  discountPercent: number;
  expiry: string;
  active: boolean;
}

export default function Admin() {
  // --- SECURITY SYSTEM STATE (2-GATE ACCORDING TO SPECS) ---
  const [gate, setGate] = useState<1 | 2 | 3>(() => {
    return localStorage.getItem('promopulse_secure_admin_session') === 'true' ? 3 : 1;
  }); // 1 = Gate 1, 2 = Gate 2, 3 = Authenticated
  const [passwordInput, setPasswordInput] = useState('');
  const [securityError, setSecurityError] = useState('');

  useEffect(() => {
    const isSession = localStorage.getItem('promopulse_secure_admin_session') === 'true';
    if (!isSession) {
      window.location.replace('/admin-gate1.html');
    }
  }, []);

  // --- GENERAL STATE ---
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [toast, setToast] = useState<string | null>(null);

  // --- PLATFORM CORE DATA ---
  const [ads, setAds] = useState<Ad[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [posters, setPosters] = useState<PosterProduct[]>([]);
  const [quotes, setQuotes] = useState<QuoteType[]>([]);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  
  // Custom states matching the required managers
  const [clients, setClients] = useState<ClientProfile[]>([]);
  const [workspaces, setWorkspaces] = useState<ClientWorkspace[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [mediaList, setMediaList] = useState<string[]>([]);
  const [systemSettings, setSystemSettings] = useState<any>({});
  const [boostingPlatforms, setBoostingPlatforms] = useState<BoostingPlatform[]>([]);
  const [boostingCombos, setBoostingCombos] = useState<BoostingComboPack[]>([]);
  const [selectedAdminPlatformId, setSelectedAdminPlatformId] = useState<string>('tiktok');
  const [selectedAdminServiceId, setSelectedAdminServiceId] = useState<string>('followers');
  const [showComboForm, setShowComboForm] = useState(false);
  const [comboFormData, setComboFormData] = useState<any>({ items: ['', '', ''] });

  // Form helper modals
  const [showModal, setShowModal] = useState<string | null>(null); // "ad" | "product" | "quote" | "client" | "poll" | "promocode"
  const [formData, setFormData] = useState<any>({});

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // --- SECURITY GATE SUBMISSION HANDLERS ---
  const handleVerifyGate1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'Promo256') {
      setGate(2);
      setPasswordInput('');
      setSecurityError('');
    } else {
      setSecurityError('Incorrect key. Access Denied.');
    }
  };

  const handleVerifyGate2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'iloveyou#1AB') {
      setGate(3);
      setPasswordInput('');
      setSecurityError('');
      triggerToast('🔑 Administrative Access Granted. Controls unlocked.');
    } else {
      setSecurityError('Verification failed. Intrusion alert logged.');
    }
  };

  // --- LOAD AND SEED DATA ---
  useEffect(() => {
    if (gate === 3) {
      loadPlatformData();
    }
  }, [gate]);

  const loadPlatformData = async () => {
    // Basic service loaders
    const fetchedAds = await dbService.getAds();
    setAds(fetchedAds);
    const fetchedOrders = await dbService.getOrders();
    setOrders(fetchedOrders);
    const fetchedProducts = await dbService.getProducts();
    setProducts(fetchedProducts);
    const fetchedPosters = await dbService.getPosters();
    setPosters(fetchedPosters);
    const fetchedQuotes = await dbService.getQuotes();
    setQuotes(fetchedQuotes);
    const fetchedIdeas = await dbService.getIdeas();
    setIdeas(fetchedIdeas);
    const fetchedPlatforms = await dbService.getBoostingPlatforms();
    setBoostingPlatforms(fetchedPlatforms || []);
    const fetchedCombos = await dbService.getBoostingCombos();
    setBoostingCombos(fetchedCombos || []);

    // Settings
    const settings = dbService.getSettings();
    setSystemSettings(settings);

    // Initialise secondary lists inside localstorage
    const storedClients = localStorage.getItem('promopulse_admin_clients');
    if (storedClients) {
      setClients(JSON.parse(storedClients));
    } else {
      const defaultClients: ClientProfile[] = [];
      localStorage.setItem('promopulse_admin_clients', JSON.stringify(defaultClients));
      setClients(defaultClients);
    }

    const storedWorkspaces = localStorage.getItem('promopulse_admin_workspaces');
    if (storedWorkspaces) {
      setWorkspaces(JSON.parse(storedWorkspaces));
    } else {
      const defaultWorkspaces: ClientWorkspace[] = [];
      localStorage.setItem('promopulse_admin_workspaces', JSON.stringify(defaultWorkspaces));
      setWorkspaces(defaultWorkspaces);
    }

    const storedPolls = localStorage.getItem('promopulse_admin_polls');
    if (storedPolls) {
      setPolls(JSON.parse(storedPolls));
    } else {
      const defaultPolls: Poll[] = [];
      localStorage.setItem('promopulse_admin_polls', JSON.stringify(defaultPolls));
      setPolls(defaultPolls);
    }

    const storedPromos = localStorage.getItem('promopulse_admin_promo_codes');
    if (storedPromos) {
      setPromoCodes(JSON.parse(storedPromos));
    } else {
      const defaultPromos: PromoCode[] = [];
      localStorage.setItem('promopulse_admin_promo_codes', JSON.stringify(defaultPromos));
      setPromoCodes(defaultPromos);
    }

    const storedMedia = localStorage.getItem('promopulse_admin_media');
    if (storedMedia) {
      setMediaList(JSON.parse(storedMedia));
    } else {
      const defaultMedia: string[] = [];
      localStorage.setItem('promopulse_admin_media', JSON.stringify(defaultMedia));
      setMediaList(defaultMedia);
    }
  };

  // --- SAVE SYSTEM SETTINGS OVERRIDES ---
  const handleSaveSettings = (updated: any) => {
    const combined = { ...systemSettings, ...updated };
    setSystemSettings(combined);
    dbService.saveSettings(combined);
    triggerToast('💾 Settings synchronized securely.');
  };

  // --- MOCK RECHARTS DATA GENERATOR ---
  const chartData = [
    { date: 'Mon', traffic: 1200, growth: 15, earnings: 450000, services: 8 },
    { date: 'Tue', traffic: 1500, growth: 22, earnings: 600000, services: 12 },
    { date: 'Wed', traffic: 1800, growth: 31, earnings: 850000, services: 15 },
    { date: 'Thu', traffic: 1400, growth: 20, earnings: 400000, services: 9 },
    { date: 'Fri', traffic: 2200, growth: 42, earnings: 1100000, services: 19 },
    { date: 'Sat', traffic: 2900, growth: 58, earnings: 1450000, services: 24 },
    { date: 'Sun', traffic: 3200, growth: 70, earnings: 1800000, services: 28 },
  ];

  // --- GENERIC CRUD SAVER ---
  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    const type = showModal;

    if (type === 'ad') {
      const newAd: Ad = {
        id: formData.id || `AD-${Date.now().toString().slice(-5)}`,
        title: formData.title,
        type: formData.type || 'link',
        description: formData.description || '',
        url: formData.url || '#',
        mediaUrl: formData.mediaUrl || '',
        clicks: Number(formData.clicks) || 0,
        views: Number(formData.views) || 0,
        isFeatured: formData.placement === 'Featured' || formData.placement === 'Hero Premium Banner',
        isVIP: formData.placement === 'VIP Top Banner' || formData.placement === 'Notification Ad Bar',
        plan: formData.plan || 'basic',
        status: formData.status || 'active',
        category: formData.category || 'Betting',
        duration: formData.duration || '30 Days',
        placement: formData.placement || 'Normal',
        priceUgx: Number(formData.priceUgx) || 5000,
        contactPhone: formData.contactPhone || '256766051929',
        createdAt: formData.createdAt || new Date().toISOString(),
        userId: 'admin-user',
        sponsorName: formData.sponsorName || '',
        startDate: formData.startDate || '',
        endDate: formData.endDate || '',
      };
      await dbService.saveAd(newAd);
      const updated = await dbService.getAds();
      setAds(updated);
      triggerToast('Ad campaigns updated.');
    }

    if (type === 'product') {
      const newProd: Product = {
        id: formData.id || `PROD-${Date.now().toString().slice(-4)}`,
        title: formData.title,
        description: formData.description,
        type: formData.type || 'website',
        priceRange: formData.priceRange || '80,000 – 250,000 UGX',
        demoUrl: formData.demoUrl || '',
        isFeatured: formData.isFeatured || false,
        createdAt: new Date().toISOString()
      };
      await dbService.saveProduct(newProd);
      const updated = await dbService.getProducts();
      setProducts(updated);
      triggerToast('Product systems configured.');
    }

    if (type === 'quote') {
      const newQuote: QuoteType = {
        id: formData.id || `QUOTE-${Date.now().toString().slice(-4)}`,
        text: formData.text,
        author: formData.author || 'Anonymous',
        category: formData.category || 'Motivation',
        likes: formData.likes || 12,
        isFeatured: formData.isFeatured || false,
        isTrending: formData.isTrending || false,
        createdAt: new Date().toISOString()
      };
      await dbService.saveQuote(newQuote);
      const updated = await dbService.getQuotes();
      setQuotes(updated);
      triggerToast('Inspirational quote card recorded.');
    }

    if (type === 'client') {
      const newClient: ClientProfile = {
        id: formData.id || `C-${Date.now().toString().slice(-4)}`,
        name: formData.name,
        email: formData.email,
        assignedWebsite: formData.assignedWebsite,
        status: formData.status || 'active',
        startDate: formData.startDate || new Date().toISOString().split('T')[0],
        expiryDate: formData.expiryDate || '',
        payments: Number(formData.payments) || 0
      };
      const updatedClients = formData.id 
        ? clients.map(c => c.id === formData.id ? newClient : c)
        : [newClient, ...clients];
      setClients(updatedClients);
      localStorage.setItem('promopulse_admin_clients', JSON.stringify(updatedClients));
      triggerToast('Client account mapped successfully.');
    }

    if (type === 'poll') {
      const optionsArr = typeof formData.options === 'string' 
        ? formData.options.split(',').map((o: string) => ({ text: o.trim(), votes: 0 }))
        : formData.options || [];
      const newPoll: Poll = {
        id: formData.id || `P-${Date.now().toString().slice(-4)}`,
        question: formData.question,
        options: optionsArr,
        status: formData.status || 'active',
        totalVotes: formData.totalVotes || 0
      };
      const updatedPolls = formData.id 
        ? polls.map(p => p.id === formData.id ? newPoll : p)
        : [newPoll, ...polls];
      setPolls(updatedPolls);
      localStorage.setItem('promopulse_admin_polls', JSON.stringify(updatedPolls));
      triggerToast('Interactive poll deployed to live hub.');
    }

    if (type === 'promocode') {
      const newPromo: PromoCode = {
        code: formData.code.toUpperCase(),
        discountPercent: Number(formData.discountPercent),
        expiry: formData.expiry,
        active: formData.active !== false
      };
      const updatedPromos = promoCodes.some(p => p.code === newPromo.code)
        ? promoCodes.map(p => p.code === newPromo.code ? newPromo : p)
        : [newPromo, ...promoCodes];
      setPromoCodes(updatedPromos);
      localStorage.setItem('promopulse_admin_promo_codes', JSON.stringify(updatedPromos));
      triggerToast('Promo code rule activated.');
    }

    setShowModal(null);
    setFormData({});
  };

  const handleDeleteItem = async (type: 'ad' | 'product' | 'quote' | 'client' | 'poll' | 'promocode', keyId: string) => {
    if (confirm('Are you sure you want to completely delete this item from database?')) {
      if (type === 'ad') {
        await dbService.deleteAd(keyId);
        setAds(await dbService.getAds());
      } else if (type === 'product') {
        await dbService.deleteProduct(keyId);
        setProducts(await dbService.getProducts());
      } else if (type === 'quote') {
        await dbService.deleteQuote(keyId);
        setQuotes(await dbService.getQuotes());
      } else if (type === 'client') {
        const remaining = clients.filter(c => c.id !== keyId);
        setClients(remaining);
        localStorage.setItem('promopulse_admin_clients', JSON.stringify(remaining));
      } else if (type === 'poll') {
        const remaining = polls.filter(p => p.id !== keyId);
        setPolls(remaining);
        localStorage.setItem('promopulse_admin_polls', JSON.stringify(remaining));
      } else if (type === 'promocode') {
        const remaining = promoCodes.filter(p => p.code !== keyId);
        setPromoCodes(remaining);
        localStorage.setItem('promopulse_admin_promo_codes', JSON.stringify(remaining));
      }
      triggerToast('Record purged permanently.');
    }
  };

  // --- RENDERING SECURITY GATE 1 ---
  if (gate === 1) {
    return (
      <div className="min-h-[85vh] bg-slate-950 flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/20 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 relative z-10 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 text-red-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <ShieldAlert size={28} />
            </div>
            <h2 className="text-xl font-bold font-sans tracking-tight text-slate-100">🔐 Security Warning Gate 1</h2>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
              “Authorized access only. This area is protected and monitored. Unauthorized access is restricted.”
            </p>
          </div>

          <form onSubmit={handleVerifyGate1} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Admin Code Gate 1</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter Gate 1 Code..."
                className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none transition-all placeholder:text-slate-600 font-mono"
              />
            </div>

            {securityError && (
              <p className="text-[11px] font-mono text-red-400 text-center bg-red-950/20 border border-red-900/30 py-2 rounded-xl">
                ⚠️ {securityError}
              </p>
            )}

            <button type="submit" className="w-full bg-gradient-to-r from-red-600 to-amber-600 text-slate-950 hover:from-red-500 hover:to-amber-500 text-xs font-bold font-mono tracking-widest uppercase py-3.5 rounded-xl transition-all shadow-lg shadow-red-500/10 cursor-pointer">
              Decrypt Security Seal
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- RENDERING SECURITY GATE 2 ---
  if (gate === 2) {
    return (
      <div className="min-h-[85vh] bg-slate-950 flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 relative z-10 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Lock size={28} />
            </div>
            <h2 className="text-xl font-bold font-sans tracking-tight text-slate-100">🔒 Final Verification Gate 2</h2>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
              “Identity verification required. Final secure access.”
            </p>
          </div>

          <form onSubmit={handleVerifyGate2} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Security Master Code Gate 2</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter Gate 2 Key..."
                className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none transition-all placeholder:text-slate-600 font-mono"
              />
            </div>

            {securityError && (
              <p className="text-[11px] font-mono text-red-400 text-center bg-red-950/20 border border-red-900/30 py-2 rounded-xl">
                ⚠️ {securityError}
              </p>
            )}

            <button type="submit" className="w-full bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 hover:from-cyan-350 hover:to-indigo-400 text-xs font-bold font-mono tracking-widest uppercase py-3.5 rounded-xl transition-all shadow-lg shadow-cyan-500/15 cursor-pointer">
              Validate Administrator Key
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- SIDEBAR TABS ARRAY LIST (ALL 20 SYSTEM CONTROLS INCLUDED) ---
  const sidebarTabs = [
    // CORE SERVICES
    { id: 'dashboard', label: 'Dashboard Control', icon: Layout, category: 'Core Panel' },
    { id: 'home-manager', label: 'Home Page Manager', icon: Globe, category: 'Core Panel' },
    { id: 'services-manager', label: 'Services Manager', icon: ClipboardList, category: 'Core Panel' },
    { id: 'website-marketplace', label: 'Website Marketplace', icon: Layers, category: 'Marketing & Products' },
    { id: 'products-manager', label: 'Products & Posters', icon: ShoppingBag, category: 'Marketing & Products' },
    { id: 'portfolio-manager', label: 'Portfolio Showcase', icon: Bookmark, category: 'Marketing & Products' },
    { id: 'ads-manager', label: 'Ads rotation Manager', icon: Megaphone, category: 'Marketing & Products' },
    // CLIENT OPERATIONS
    { id: 'client-manager', label: 'Client Accounts', icon: Users, category: 'Client Operations' },
    { id: 'client-workspaces', label: 'Client Workspaces', icon: Folder, category: 'Client Operations' },
    { id: 'payments-manager', label: 'Payments & Orders', icon: DollarSign, category: 'Client Operations' },
    { id: 'promo-codes', label: 'Promo Codes', icon: Tag, category: 'Client Operations' },
    // COMMUNITY & CONTENT
    { id: 'quotes-hub', label: 'Quotes Wisdom Hub', icon: Quote, category: 'Content Systems' },
    { id: 'polls-hub', label: 'Polls & Survey Manager', icon: Vote, category: 'Content Systems' },
    { id: 'community-manager', label: 'Community Campaigns', icon: Heart, category: 'Content Systems' },
    { id: 'notifications-center', label: 'Notifications Hub', icon: Bell, category: 'Content Systems' },
    // ANALYTICS & CONFIGS
    { id: 'analytics-center', label: 'Analytics Engine', icon: BarChart3, category: 'Engine & Config' },
    { id: 'user-accounts', label: 'User Accounts', icon: Users, category: 'Engine & Config' },
    { id: 'media-library', label: 'Media Library', icon: Image, category: 'Engine & Config' },
    { id: 'brand-settings', label: 'Brand & Identity', icon: Palette, category: 'Engine & Config' },
    { id: 'firebase-settings', label: 'Firebase Cloud Engine', icon: Database, category: 'Engine & Config' },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans flex flex-col md:flex-row relative">
      
      {/* Toast Alert System */}
      {toast && (
        <div className="fixed top-5 right-5 z-[2000] bg-cyan-950/95 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold px-5 py-3.5 rounded-2xl shadow-2xl shadow-cyan-500/10 flex items-center gap-2.5 animate-bounce">
          <Sparkles size={14} className="text-cyan-400" />
          {toast}
        </div>
      )}

      {/* --- SIDEBAR MENU BAR --- */}
      <div className="w-full md:w-80 bg-slate-950 border-r border-slate-900 flex flex-col h-auto md:h-screen sticky top-0 overflow-y-auto">
        
        {/* Core Header */}
        <div className="p-6 border-b border-slate-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl flex items-center justify-center">
              <Unlock size={16} />
            </div>
            <div>
              <h1 className="text-sm font-black font-sans tracking-tight text-white uppercase">PromoPulse Pro</h1>
              <p className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest font-bold">Admin Core Control</p>
            </div>
          </div>
          <button 
            onClick={() => {
              localStorage.removeItem('promopulse_secure_admin_session');
              window.location.replace('/admin-gate1.html');
            }}
            className="p-1.5 hover:bg-slate-900 text-slate-500 hover:text-red-400 rounded-lg cursor-pointer"
            title="Lock Panel"
          >
            <Power size={14} />
          </button>
        </div>

        {/* Scrollable Navigation Lists */}
        <div className="flex-1 p-4 space-y-6">
          {['Core Panel', 'Marketing & Products', 'Client Operations', 'Content Systems', 'Engine & Config'].map((cat) => {
            const items = sidebarTabs.filter(t => t.category === cat);
            return (
              <div key={cat} className="space-y-1">
                <p className="text-[10px] font-mono font-black uppercase tracking-widest text-slate-500 pl-3.5 mb-1.5">{cat}</p>
                <div className="space-y-0.5">
                  {items.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                          isActive 
                            ? 'bg-slate-900 text-cyan-400 border-l-4 border-cyan-500' 
                            : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200 border-l-4 border-transparent'
                        }`}
                      >
                        <Icon size={14} className={isActive ? "text-cyan-400" : "text-slate-500"} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Connected Mode indicator */}
        <div className="p-4 border-t border-slate-900/60 bg-slate-950/50 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${systemSettings.firebaseCloudMode ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
            <span className="font-bold">{systemSettings.firebaseCloudMode ? 'FIREBASE CLOUD' : 'LOCALSTORAGE MODE'}</span>
          </div>
          <span>v2.1</span>
        </div>
      </div>

      {/* --- MAIN STAGE workspace --- */}
      <div className="flex-1 p-6 md:p-8 max-h-screen overflow-y-auto">
        
        {/* TOP STATUS HEADER BAR */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-900 pb-6 mb-8">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white font-sans capitalize">{activeTab.replace('-', ' ')}</h2>
            <p className="text-xs text-slate-500">Real-time system components configured in Uganda Shillings (UGX)</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={loadPlatformData} 
              className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-bold font-mono tracking-wide text-slate-300 rounded-xl border border-slate-800 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw size={12} /> Sync Engine
            </button>
          </div>
        </div>

        {/* 1. CORE DASHBOARD MODULE */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 text-left">
            {/* Quick Metrics Header Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl relative overflow-hidden">
                <span className="text-[10px] font-mono uppercase font-black text-slate-500">Total Site Visits</span>
                <p className="text-2xl font-black tracking-tight text-white mt-1">14,205</p>
                <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-mono">
                  <ArrowUpRight size={12} /> +12.4% vs last week
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl relative overflow-hidden">
                <span className="text-[10px] font-mono uppercase font-black text-slate-500">Ads clicks Count</span>
                <p className="text-2xl font-black tracking-tight text-white mt-1">2,970</p>
                <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-mono">
                  <ArrowUpRight size={12} /> +8.1% ctr conversion
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl relative overflow-hidden">
                <span className="text-[10px] font-mono uppercase font-black text-slate-500">Rented Websites</span>
                <p className="text-2xl font-black tracking-tight text-white mt-1">12 Sites</p>
                <div className="flex items-center gap-1 text-[11px] text-cyan-400 mt-2 font-mono">
                  <Globe size={12} /> 4 awaiting setups
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl relative overflow-hidden">
                <span className="text-[10px] font-mono uppercase font-black text-slate-500">Total Earnings (UGX)</span>
                <p className="text-2xl font-black tracking-tight text-cyan-400 mt-1">3,450,000</p>
                <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-mono">
                  <DollarSign size={12} /> Direct manual MoMo verified
                </div>
              </div>
            </div>

            {/* Main Visual Recharts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black font-mono tracking-wider uppercase text-slate-400">Traffic & Growth Analytics</h3>
                  <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-mono font-bold">LIVE</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="date" stroke="#6b7280" fontSize={10} />
                      <YAxis stroke="#6b7280" fontSize={10} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="traffic" name="Visits" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorTraffic)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black font-mono tracking-wider uppercase text-slate-400">Services Dispatch Order Frequency</h3>
                  <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono font-bold">30D</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="date" stroke="#6b7280" fontSize={10} />
                      <YAxis stroke="#6b7280" fontSize={10} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="services" name="Daily Orders" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. HOME MANAGER */}
        {activeTab === 'home-manager' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Edit Public Homepage Copy</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Hero Headline Title</label>
                <input
                  type="text"
                  value={systemSettings.heroHeadline || ''}
                  onChange={(e) => handleSaveSettings({ heroHeadline: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Trust Sub-Tagline</label>
                <input
                  type="text"
                  value={systemSettings.trustTagline || ''}
                  onChange={(e) => handleSaveSettings({ trustTagline: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Hero Description Paragraph</label>
                <textarea
                  value={systemSettings.heroDesc || ''}
                  rows={3}
                  onChange={(e) => handleSaveSettings({ heroDesc: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none"
                />
              </div>
            </div>

            <hr className="border-slate-850" />

            <div className="space-y-4">
              <h4 className="text-xs font-black font-mono uppercase tracking-wider text-slate-400">Interactive Announcements Bar</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="announcementActive"
                    checked={systemSettings.announcementActive || false}
                    onChange={(e) => handleSaveSettings({ announcementActive: e.target.checked })}
                    className="rounded text-cyan-500 bg-slate-950 border-slate-850 focus:ring-0"
                  />
                  <label htmlFor="announcementActive" className="text-xs text-slate-300 font-bold">Active and Broadcasted</label>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Promo Text</label>
                  <input
                    type="text"
                    value={systemSettings.announcementMessage || ''}
                    onChange={(e) => handleSaveSettings({ announcementMessage: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. SERVICES MANAGER */}
        {activeTab === 'services-manager' && (
          <div className="space-y-6 text-left">
            {/* PLATFORMS & SERVICES MANAGER CARD */}
            <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-850 pb-4">
                <div>
                  <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-100 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                    Boosting Matrix Controller
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Configure active platforms, custom package sliders, and amount pricing.
                  </p>
                </div>
                <button
                  onClick={async () => {
                    await dbService.saveBoostingPlatforms(boostingPlatforms);
                    triggerToast("💾 Platform pricing matrix saved to database!");
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-450 hover:to-indigo-550 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md transition-all"
                >
                  <Save size={13} />
                  Save Matrix Settings
                </button>
              </div>

              {/* Grid: Left selector, Right parameters */}
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Left side selector */}
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2">
                      1. Active Platform ({boostingPlatforms.filter(p => p.isEnabled).length} active)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[220px] overflow-y-auto custom-scrollbar bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                      {boostingPlatforms.map((p) => {
                        const isSelected = selectedAdminPlatformId === p.id;
                        return (
                          <div
                            key={p.id}
                            className={`flex flex-col p-2 rounded-lg border text-center relative ${
                              isSelected
                                ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
                                : 'bg-slate-900/60 border-slate-855 text-slate-400 hover:text-slate-300'
                            }`}
                          >
                            <button
                              onClick={() => {
                                setSelectedAdminPlatformId(p.id);
                                const firstS = p.services[0]?.id || 'followers';
                                setSelectedAdminServiceId(firstS);
                              }}
                              className="flex-1 py-1 text-center cursor-pointer"
                            >
                              <span className="text-lg block mb-0.5">{p.icon}</span>
                              <span className="text-[10px] font-sans block truncate">{p.name}</span>
                            </button>
                            {/* Toggle active button directly */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const updated = boostingPlatforms.map(bp => bp.id === p.id ? { ...bp, isEnabled: !bp.isEnabled } : bp);
                                setBoostingPlatforms(updated);
                                dbService.saveBoostingPlatforms(updated);
                                triggerToast(`${p.name} status toggled.`);
                              }}
                              className={`absolute top-1 right-1 w-2.5 h-2.5 rounded-full transition-colors ${
                                p.isEnabled ? 'bg-emerald-400' : 'bg-red-500'
                              }`}
                              title={p.isEnabled ? "Platform Active" : "Platform Disabled"}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {boostingPlatforms.find(p => p.id === selectedAdminPlatformId) && (
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2">
                        2. Platform Service Types
                      </span>
                      <div className="space-y-1.5 bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                        {boostingPlatforms.find(p => p.id === selectedAdminPlatformId)?.services.map((s) => {
                          const isSelected = selectedAdminServiceId === s.id;
                          return (
                            <div
                              key={s.id}
                              className={`flex items-center justify-between p-2 rounded-lg border text-left cursor-pointer ${
                                isSelected
                                  ? 'bg-cyan-500/5 border-cyan-500/30 text-cyan-300 font-bold'
                                  : 'bg-slate-900/40 border-slate-855 text-slate-400 hover:text-slate-300'
                              }`}
                              onClick={() => setSelectedAdminServiceId(s.id)}
                            >
                              <span className="text-xs">{s.name}</span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const updated = boostingPlatforms.map(bp => {
                                      if (bp.id === selectedAdminPlatformId) {
                                        const updatedSvcs = bp.services.map(bs => bs.id === s.id ? { ...bs, isEnabled: !bs.isEnabled } : bs);
                                        return { ...bp, services: updatedSvcs };
                                      }
                                      return bp;
                                    });
                                    setBoostingPlatforms(updated);
                                    dbService.saveBoostingPlatforms(updated);
                                  }}
                                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-black tracking-wider ${
                                    s.isEnabled
                                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                                  }`}
                                >
                                  {s.isEnabled ? 'LIVE' : 'OFF'}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right side editing pane */}
                <div className="lg:col-span-7 space-y-4">
                  {(() => {
                    const activeP = boostingPlatforms.find(p => p.id === selectedAdminPlatformId);
                    const activeS = activeP?.services.find(s => s.id === selectedAdminServiceId);
                    if (!activeP || !activeS) {
                      return (
                        <div className="h-full border border-dashed border-slate-800 rounded-2xl flex items-center justify-center p-6 text-center text-slate-500 text-xs">
                          Select a platform and service from the left column to configure details.
                        </div>
                      );
                    }

                    return (
                      <div className="space-y-4 bg-slate-950 p-4.5 rounded-xl border border-slate-850">
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <h4 className="text-xs font-black font-mono text-slate-200">
                            Configure {activeP.name} &rarr; {activeS.name}
                          </h4>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold ${
                            activeS.isEnabled ? 'bg-emerald-950/20 border border-emerald-900/30 text-emerald-400' : 'bg-red-950/20 border border-red-900/30 text-red-400'
                          }`}>
                            {activeS.isEnabled ? 'Active Selection' : 'Disabled Selection'}
                          </span>
                        </div>

                        {/* Custom Package config */}
                        <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-xs font-bold text-slate-200 block">Custom Amount Slider Options</span>
                              <span className="text-[10px] text-slate-500 block">Allow client to type custom amounts</span>
                            </div>
                            <button
                              onClick={() => {
                                const updated = boostingPlatforms.map(bp => {
                                  if (bp.id === selectedAdminPlatformId) {
                                    const updatedSvcs = bp.services.map(bs => bs.id === activeS.id ? { ...bs, customEnabled: !bs.customEnabled } : bs);
                                    return { ...bp, services: updatedSvcs };
                                  }
                                  return bp;
                                });
                                setBoostingPlatforms(updated);
                              }}
                              className={`text-xs ${activeS.customEnabled ? 'text-cyan-400' : 'text-slate-600'}`}
                            >
                              {activeS.customEnabled ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
                            </button>
                          </div>

                          {activeS.customEnabled && (
                            <div className="grid grid-cols-2 gap-3 pt-1">
                              <div className="space-y-1">
                                <label className="text-[9px] font-mono uppercase text-slate-500 block">Minimum custom order:</label>
                                <input
                                  type="number"
                                  value={activeS.customMinAmount}
                                  onChange={(e) => {
                                    const val = Math.max(1, parseInt(e.target.value) || 1);
                                    const updated = boostingPlatforms.map(bp => {
                                      if (bp.id === selectedAdminPlatformId) {
                                        const updatedSvcs = bp.services.map(bs => bs.id === activeS.id ? { ...bs, customMinAmount: val } : bs);
                                        return { ...bp, services: updatedSvcs };
                                      }
                                      return bp;
                                    });
                                    setBoostingPlatforms(updated);
                                  }}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-100"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[9px] font-mono uppercase text-slate-500 block">Price per Unit (UGX):</label>
                                <input
                                  type="number"
                                  step="0.01"
                                  value={activeS.customPricePerUnit}
                                  onChange={(e) => {
                                    const val = Math.max(0, parseFloat(e.target.value) || 0);
                                    const updated = boostingPlatforms.map(bp => {
                                      if (bp.id === selectedAdminPlatformId) {
                                        const updatedSvcs = bp.services.map(bs => bs.id === activeS.id ? { ...bs, customPricePerUnit: val } : bs);
                                        return { ...bp, services: updatedSvcs };
                                      }
                                      return bp;
                                    });
                                    setBoostingPlatforms(updated);
                                  }}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-100"
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Package Tiers Configuration */}
                        <div className="space-y-3">
                          <span className="text-xs font-bold text-slate-200 block">Tiers Packages Config (Starter, Growth, Premium, VIP)</span>
                          
                          <div className="grid grid-cols-2 gap-3.5">
                            {activeS.packages.map((pkg) => {
                              return (
                                <div key={pkg.id} className="p-3 bg-slate-900/60 rounded-xl border border-slate-855 space-y-2 text-left">
                                  <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded font-bold border block w-max ${
                                    pkg.name === 'Starter' ? 'bg-slate-950 border-slate-800 text-slate-400' :
                                    pkg.name === 'Growth' ? 'bg-cyan-950/20 border-cyan-900/30 text-cyan-400' :
                                    pkg.name === 'Premium' ? 'bg-indigo-950/20 border-indigo-900/30 text-indigo-400' :
                                    'bg-amber-950/20 border-amber-900/30 text-amber-400'
                                  }`}>
                                    {pkg.name} Tier
                                  </span>

                                  <div className="space-y-1.5">
                                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
                                      <span>Quantity amount:</span>
                                    </div>
                                    <input
                                      type="number"
                                      value={pkg.amount}
                                      onChange={(e) => {
                                        const val = Math.max(1, parseInt(e.target.value) || 1);
                                        const updated = boostingPlatforms.map(bp => {
                                          if (bp.id === selectedAdminPlatformId) {
                                            const updatedSvcs = bp.services.map(bs => {
                                              if (bs.id === activeS.id) {
                                                const updatedPkgs = bs.packages.map(p => p.id === pkg.id ? { ...p, amount: val } : p);
                                                return { ...bs, packages: updatedPkgs };
                                              }
                                              return bs;
                                            });
                                            return { ...bp, services: updatedSvcs };
                                          }
                                          return bp;
                                        });
                                        setBoostingPlatforms(updated);
                                      }}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono text-slate-100"
                                    />
                                  </div>

                                  <div className="space-y-1.5">
                                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
                                      <span>Price (UGX):</span>
                                    </div>
                                    <input
                                      type="number"
                                      value={pkg.priceUgx}
                                      onChange={(e) => {
                                        const val = Math.max(0, parseInt(e.target.value) || 0);
                                        const updated = boostingPlatforms.map(bp => {
                                          if (bp.id === selectedAdminPlatformId) {
                                            const updatedSvcs = bp.services.map(bs => {
                                              if (bs.id === activeS.id) {
                                                const updatedPkgs = bs.packages.map(p => p.id === pkg.id ? { ...p, priceUgx: val } : p);
                                                return { ...bs, packages: updatedPkgs };
                                              }
                                              return bs;
                                            });
                                            return { ...bp, services: updatedSvcs };
                                          }
                                          return bp;
                                        });
                                        setBoostingPlatforms(updated);
                                      }}
                                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs font-mono text-slate-100"
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* COMBO PACKS MANAGER CARD */}
            <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-850 pb-4">
                <div>
                  <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-100 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                    Promo Combos & Hot Deals Config
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Introduce multi-item promotional packages with high profit rates.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setComboFormData({
                      title: '',
                      platformId: 'tiktok',
                      description: '',
                      items: ['', '', ''],
                      priceUgx: 50000,
                      isPremium: true,
                      isFeatured: false,
                      isHotDeal: false,
                      isEnabled: true
                    });
                    setShowComboForm(true);
                  }}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer transition-all"
                >
                  <Plus size={14} /> Create Combo Pack
                </button>
              </div>

              {/* Combo packs edit panel popup form */}
              {showComboForm && (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const cleanItems = comboFormData.items.map((it: string) => it.trim()).filter((it: string) => it.length > 0);
                  const newCombo: BoostingComboPack = {
                    id: comboFormData.id || `combo-${Date.now()}`,
                    title: comboFormData.title || 'New Combo',
                    platformId: comboFormData.platformId || 'tiktok',
                    description: comboFormData.description || '',
                    items: cleanItems.length > 0 ? cleanItems : ['500 Followers', '1,000 Likes'],
                    priceUgx: Number(comboFormData.priceUgx) || 10000,
                    isPremium: comboFormData.isPremium !== false,
                    isFeatured: comboFormData.isFeatured === true,
                    isHotDeal: comboFormData.isHotDeal === true,
                    isEnabled: comboFormData.isEnabled !== false
                  };

                  const updated = comboFormData.id
                    ? boostingCombos.map(c => c.id === comboFormData.id ? newCombo : c)
                    : [...boostingCombos, newCombo];

                  setBoostingCombos(updated);
                  dbService.saveBoostingCombos(updated);
                  setShowComboForm(false);
                  setComboFormData({ items: ['', '', ''] });
                  triggerToast(comboFormData.id ? "Combo settings updated." : "Combo pack launched.");
                }} className="bg-slate-950 border border-amber-500/20 p-5 rounded-2xl space-y-4 text-left">
                  <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                    <h4 className="text-xs font-black font-mono text-amber-400">
                      {comboFormData.id ? 'Edit Combo Package' : 'Create Custom Combo Package'}
                    </h4>
                    <button type="button" onClick={() => setShowComboForm(false)} className="text-slate-400 hover:text-slate-200">
                      <X size={15} />
                    </button>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-500 block font-bold">Combo Title:</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. TikTok Ultimate Mix"
                        value={comboFormData.title || ''}
                        onChange={(e) => setComboFormData({ ...comboFormData, title: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-500 block font-bold">Target Platform:</label>
                      <select
                        value={comboFormData.platformId || 'tiktok'}
                        onChange={(e) => setComboFormData({ ...comboFormData, platformId: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100"
                      >
                        {boostingPlatforms.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-500 block font-bold">Price UGX:</label>
                      <input
                        type="number"
                        required
                        value={comboFormData.priceUgx || ''}
                        onChange={(e) => setComboFormData({ ...comboFormData, priceUgx: parseInt(e.target.value) || 0 })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-slate-500 block font-bold">Short description:</label>
                    <input
                      type="text"
                      placeholder="e.g. Amplify your account to reach organic views immediately"
                      value={comboFormData.description || ''}
                      onChange={(e) => setComboFormData({ ...comboFormData, description: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-100"
                    />
                  </div>

                  {/* items list inputs */}
                  <div className="space-y-2 bg-slate-900/40 p-3.5 rounded-xl border border-slate-850">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Included Deliverables List:</span>
                    <div className="grid sm:grid-cols-3 gap-2">
                      {[0, 1, 2].map((i) => (
                        <input
                          key={i}
                          type="text"
                          placeholder={`Item ${i+1} (e.g. 500 Followers)`}
                          value={comboFormData.items[i] || ''}
                          onChange={(e) => {
                            const newItems = [...comboFormData.items];
                            newItems[i] = e.target.value;
                            setComboFormData({ ...comboFormData, items: newItems });
                          }}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-100"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="flex flex-wrap gap-4.5 pt-2">
                    <label className="flex items-center gap-1.5 text-xs font-mono text-slate-400 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={comboFormData.isEnabled !== false}
                        onChange={(e) => setComboFormData({ ...comboFormData, isEnabled: e.target.checked })}
                      />
                      Active Status
                    </label>
                    <label className="flex items-center gap-1.5 text-xs font-mono text-slate-400 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={comboFormData.isFeatured === true}
                        onChange={(e) => setComboFormData({ ...comboFormData, isFeatured: e.target.checked })}
                      />
                      Featured
                    </label>
                    <label className="flex items-center gap-1.5 text-xs font-mono text-slate-400 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={comboFormData.isHotDeal === true}
                        onChange={(e) => setComboFormData({ ...comboFormData, isHotDeal: e.target.checked })}
                      />
                      Hot Deal
                    </label>
                    <label className="flex items-center gap-1.5 text-xs font-mono text-slate-400 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={comboFormData.isPremium !== false}
                        onChange={(e) => setComboFormData({ ...comboFormData, isPremium: e.target.checked })}
                      />
                      Premium Combo
                    </label>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-850/60">
                    <button
                      type="button"
                      onClick={() => setShowComboForm(false)}
                      className="px-3 py-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-mono cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-lg text-xs font-mono font-bold cursor-pointer"
                    >
                      Save Combo Pack
                    </button>
                  </div>
                </form>
              )}

              {/* Existing combo lists table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono text-slate-300">
                  <thead>
                    <tr className="border-b border-slate-850 text-[10px] text-slate-500 uppercase font-black">
                      <th className="py-2.5 text-left">Combo Pack Name</th>
                      <th className="py-2.5 text-left">Platform</th>
                      <th className="py-2.5 text-left">Deliverables</th>
                      <th className="py-2.5 text-right">Price (UGX)</th>
                      <th className="py-2.5 text-center">Status</th>
                      <th className="py-2.5 text-center">Featured / Hot</th>
                      <th className="py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-855">
                    {boostingCombos.map((combo) => {
                      const plat = boostingPlatforms.find(p => p.id === combo.platformId);
                      return (
                        <tr key={combo.id} className="hover:bg-slate-950/45 transition-colors">
                          <td className="py-3 font-bold text-slate-100">{combo.title}</td>
                          <td className="py-3 text-cyan-400">
                            {plat?.icon} {plat?.name || combo.platformId}
                          </td>
                          <td className="py-3 max-w-[180px] truncate" title={combo.items.join(', ')}>
                            {combo.items.join(' + ')}
                          </td>
                          <td className="py-3 text-right font-bold text-emerald-400">
                            {combo.priceUgx.toLocaleString()}
                          </td>
                          <td className="py-3 text-center">
                            <button
                              onClick={() => {
                                const updated = boostingCombos.map(c => c.id === combo.id ? { ...c, isEnabled: !c.isEnabled } : c);
                                setBoostingCombos(updated);
                                dbService.saveBoostingCombos(updated);
                                triggerToast("Status updated.");
                              }}
                              className={`px-1.5 py-0.5 rounded text-[9px] uppercase font-black ${
                                combo.isEnabled ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                              }`}
                            >
                              {combo.isEnabled ? 'LIVE' : 'PAUSED'}
                            </button>
                          </td>
                          <td className="py-3 text-center">
                            <div className="flex items-center justify-center gap-1 text-[8px] font-bold">
                              <button
                                onClick={() => {
                                  const updated = boostingCombos.map(c => c.id === combo.id ? { ...c, isFeatured: !c.isFeatured } : c);
                                  setBoostingCombos(updated);
                                  dbService.saveBoostingCombos(updated);
                                }}
                                className={`px-1 rounded ${combo.isFeatured ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-slate-950 text-slate-500'}`}
                              >
                                FEAT
                              </button>
                              <button
                                onClick={() => {
                                  const updated = boostingCombos.map(c => c.id === combo.id ? { ...c, isHotDeal: !c.isHotDeal } : c);
                                  setBoostingCombos(updated);
                                  dbService.saveBoostingCombos(updated);
                                }}
                                className={`px-1 rounded ${combo.isHotDeal ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-950 text-slate-500'}`}
                              >
                                HOT
                              </button>
                            </div>
                          </td>
                          <td className="py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => {
                                  setComboFormData({ ...combo });
                                  setShowComboForm(true);
                                }}
                                className="p-1.5 hover:text-cyan-400 text-slate-500 cursor-pointer"
                                title="Edit Combo Details"
                              >
                                <Edit size={12} />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm("Are you sure you want to delete this Combo Pack?")) {
                                    const updated = boostingCombos.filter(c => c.id !== combo.id);
                                    setBoostingCombos(updated);
                                    dbService.saveBoostingCombos(updated);
                                    triggerToast("Combo deleted.");
                                  }
                                }}
                                className="p-1.5 hover:text-red-400 text-slate-500 cursor-pointer"
                                title="Purge Combo"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {boostingCombos.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-6 text-center text-slate-500 text-xs">
                          No promotional combo packs configured yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 4. WEBSITE MARKETPLACE */}
        {activeTab === 'website-marketplace' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Rent & Buy Website Marketplace</h3>
              <button 
                onClick={() => { setFormData({ type: 'website' }); setShowModal('product'); }}
                className="px-3.5 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400 flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> Add Website Product
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] font-mono text-slate-500 uppercase">
                    <th className="py-3">Website Title</th>
                    <th className="py-3">Type</th>
                    <th className="py-3">Sale/Rent Prices</th>
                    <th className="py-3">Live Demo Link</th>
                    <th className="py-3">Status</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3.5 font-bold text-slate-250">{p.title}</td>
                      <td className="py-3.5 capitalize text-slate-400">{p.type}</td>
                      <td className="py-3.5 font-mono text-cyan-400">{p.priceRange}</td>
                      <td className="py-3.5 text-indigo-400 break-all">{p.demoUrl || 'No Demo Provided'}</td>
                      <td className="py-3.5">
                        <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px]">
                          Available
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <button 
                          onClick={() => handleDeleteItem('product', p.id)}
                          className="p-1 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. CLIENT MANAGER */}
        {activeTab === 'client-manager' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Rented Website Clients Profiles</h3>
              <button 
                onClick={() => { setFormData({}); setShowModal('client'); }}
                className="px-3.5 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400 flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> Link Client Contract
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clients.map((c) => (
                <div key={c.id} className="p-5 bg-slate-950 border border-slate-850 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-150">{c.name}</h4>
                      <p className="text-[11px] text-slate-500">{c.email}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[9px] uppercase font-mono font-bold border border-emerald-500/20">
                      {c.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 font-mono">
                    <div>
                      <p className="text-[9px] uppercase text-slate-650">Assigned Platform</p>
                      <p className="text-slate-300 font-sans mt-0.5">{c.assignedWebsite}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase text-slate-650">Momo Payments</p>
                      <p className="text-cyan-400 mt-0.5">{c.payments.toLocaleString()} UGX</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase text-slate-650">Contract Term</p>
                      <p className="text-slate-300 mt-0.5">{c.startDate} to {c.expiryDate}</p>
                    </div>
                    <div className="flex items-end justify-end">
                      <button 
                        onClick={() => handleDeleteItem('client', c.id)}
                        className="p-1 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. CLIENT WORKSPACES */}
        {activeTab === 'client-workspaces' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Isolated Client Dashboards Admin Controls</h3>
            
            <div className="space-y-4">
              {workspaces.map((w, idx) => (
                <div key={idx} className="p-5 bg-slate-950 border border-slate-850 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-mono font-black tracking-wider text-cyan-400">WORKSPACE ID: {w.clientId}</span>
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-850" style={{ backgroundColor: w.primaryColor }} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-[9px] font-mono text-slate-500 uppercase">Products catalog</label>
                      <input 
                        type="number" 
                        value={w.productsCount} 
                        onChange={(e) => {
                          const updated = workspaces.map(item => item.clientId === w.clientId ? { ...item, productsCount: Number(e.target.value) } : item);
                          setWorkspaces(updated);
                          localStorage.setItem('promopulse_admin_workspaces', JSON.stringify(updated));
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-xs mt-1" 
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-slate-500 uppercase">Monthly Visits</label>
                      <input 
                        type="number" 
                        value={w.monthlyVisits} 
                        onChange={(e) => {
                          const updated = workspaces.map(item => item.clientId === w.clientId ? { ...item, monthlyVisits: Number(e.target.value) } : item);
                          setWorkspaces(updated);
                          localStorage.setItem('promopulse_admin_workspaces', JSON.stringify(updated));
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-xs mt-1" 
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-slate-500 uppercase">Conversions Orders</label>
                      <input 
                        type="number" 
                        value={w.monthlyOrders} 
                        onChange={(e) => {
                          const updated = workspaces.map(item => item.clientId === w.clientId ? { ...item, monthlyOrders: Number(e.target.value) } : item);
                          setWorkspaces(updated);
                          localStorage.setItem('promopulse_admin_workspaces', JSON.stringify(updated));
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-xs mt-1" 
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-slate-500 uppercase">Interactive Banner Content</label>
                      <input 
                        type="text" 
                        value={w.content} 
                        onChange={(e) => {
                          const updated = workspaces.map(item => item.clientId === w.clientId ? { ...item, content: e.target.value } : item);
                          setWorkspaces(updated);
                          localStorage.setItem('promopulse_admin_workspaces', JSON.stringify(updated));
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-xs mt-1" 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. QUOTES HUB */}
        {activeTab === 'quotes-hub' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Quotes Wisdom Hub Manager</h3>
              <button 
                onClick={() => { setFormData({}); setShowModal('quote'); }}
                className="px-3.5 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400 flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> Add Inspirational Quote
              </button>
            </div>

            <div className="space-y-3">
              {quotes.map((q) => (
                <div key={q.id} className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-200 italic">"{q.text}"</p>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">— {q.author} | {q.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-cyan-400 font-mono">{q.likes} Likes</span>
                    <button 
                      onClick={() => handleDeleteItem('quote', q.id)}
                      className="p-1 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. POLLS HUB */}
        {activeTab === 'polls-hub' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Interactive Polls & Survey Manager</h3>
              <button 
                onClick={() => { setFormData({}); setShowModal('poll'); }}
                className="px-3.5 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400 flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> Deploy New Poll
              </button>
            </div>

            <div className="space-y-4">
              {polls.map((p) => (
                <div key={p.id} className="p-5 bg-slate-950 border border-slate-850 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-100">{p.question}</h4>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase">{p.status}</span>
                  </div>
                  <div className="space-y-2">
                    {p.options.map((o, idx) => (
                      <div key={idx} className="flex justify-between items-center text-[11px] text-slate-400">
                        <span>{o.text}</span>
                        <span className="font-mono">{o.votes} Votes</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-900 text-[10px] font-mono text-slate-600">
                    <span>Total Votes: {p.totalVotes}</span>
                    <button 
                      onClick={() => handleDeleteItem('poll', p.id)}
                      className="hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. PRODUCTS MANAGER */}
        {activeTab === 'products-manager' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Digital Poster Templates Manager</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {posters.map((poster) => (
                <div key={poster.id} className="bg-slate-950 border border-slate-850 rounded-2xl p-4 space-y-3">
                  <div className="h-32 bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center">
                    <span className="text-slate-600 text-xs font-mono break-all">{poster.image}</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{poster.title}</h4>
                    <p className="text-[10px] text-cyan-400 font-mono mt-1">{poster.priceUgx.toLocaleString()} UGX</p>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 rounded-full">{poster.status}</span>
                    <button 
                      onClick={() => handleDeleteItem('quote', poster.id)} // Shared generic delete or poster list handler
                      className="text-slate-650 hover:text-red-400"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10. PORTFOLIO MANAGER */}
        {activeTab === 'portfolio-manager' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Client Design Portfolio & Case Studies</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Cinema Mobile App', 'MoMo Remittance UI', 'PosPulse Micro POS'].map((proj, idx) => (
                <div key={idx} className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-2">
                  <div className="w-full h-24 bg-slate-900 rounded-xl flex items-center justify-center text-[10px] text-slate-600">Case study banner</div>
                  <h4 className="text-xs font-bold">{proj}</h4>
                  <p className="text-[10px] text-slate-500 leading-normal">High throughput promotion design showcase active in Kampala.</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 11. ADS MANAGER */}
        {activeTab === 'ads-manager' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Direct Banner Advertising Placements</h3>
              <button 
                onClick={() => { setFormData({}); setShowModal('ad'); }}
                className="px-3.5 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400 flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> Link New Active Campaign
              </button>
            </div>

            <div className="space-y-4">
              {ads.map((ad) => (
                <div key={ad.id} className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-extrabold text-white uppercase flex items-center gap-2">
                        <span>{ad.title}</span>
                        {ad.mediaUrl && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 text-[8px] font-mono font-normal">
                            Has Media
                          </span>
                        )}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">Plan: {ad.plan.toUpperCase()} | Placement: {ad.placement} | Category: {ad.category}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[9px] uppercase font-mono">
                      {ad.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{ad.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px] font-mono text-slate-400 py-2 border-t border-slate-900">
                    <div><span className="text-slate-500">Sponsor:</span> <strong className="text-slate-300">{ad.sponsorName || 'N/A'}</strong></div>
                    <div><span className="text-slate-500">CTR Metrics:</span> <strong className="text-cyan-400">{ad.views} Views | {ad.clicks} Clicks</strong></div>
                    <div><span className="text-slate-500">Dates:</span> <span className="text-amber-500 font-sans">{ad.startDate ? ad.startDate.split('T')[0] : 'N/A'} to {ad.endDate ? ad.endDate.split('T')[0] : 'N/A'}</span></div>
                    <div><span className="text-slate-500">Price:</span> <strong className="text-emerald-400">{(ad.priceUgx || 0).toLocaleString()} UGX</strong></div>
                  </div>

                  <div className="flex justify-end gap-3.5 text-[10px] font-mono pt-2 border-t border-slate-900/40">
                    <button 
                      onClick={() => { setFormData(ad); setShowModal('ad'); }}
                      className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      🛠️ Edit Campaign
                    </button>
                    <button 
                      onClick={() => handleDeleteItem('ad', ad.id)}
                      className="text-red-500 hover:text-red-400 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      🗑️ Delete Campaign
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 12. COMMUNITY MANAGER */}
        {activeTab === 'community-manager' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Donation Campaigns & Support Stories</h3>
            <div className="p-5 bg-slate-950 border border-slate-850 rounded-2xl space-y-3">
              <h4 className="text-xs font-bold text-cyan-400 uppercase">Kampala Digital Literacy Drive 2026</h4>
              <p className="text-xs text-slate-300 leading-normal">
                Supporting rural Ugandan developers with high throughput mobile devices and offline caching networks.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Fund Raised:</span>
                <strong className="text-slate-100">850,000 UGX</strong>
              </div>
            </div>
          </div>
        )}

        {/* 13. NOTIFICATIONS CENTER */}
        {activeTab === 'notifications-center' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Push Site Alerts & Broadcast System</h3>
            <button 
              onClick={() => {
                dbService.saveNotification({
                  id: `notif-${Date.now().toString().slice(-4)}`,
                  title: '📢 ADMIN PLATFORM BROADCAST',
                  message: 'A new high-traffic betting channel VIP top banner spot has been cleared.',
                  type: 'vip',
                  read: false,
                  createdAt: new Date().toISOString()
                });
                triggerToast('Broadcast sent.');
              }}
              className="px-4 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400"
            >
              Push Global Announcement Alert
            </button>
          </div>
        )}

        {/* 14. PAYMENTS MANAGER */}
        {activeTab === 'payments-manager' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Verifications of MoMo Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-[10px] font-mono text-slate-500 uppercase">
                    <th className="py-3">Order ID</th>
                    <th className="py-3">Campaign / Service</th>
                    <th className="py-3">Price</th>
                    <th className="py-3">MoMo Transaction ID</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-mono font-bold text-white">{o.id}</td>
                      <td className="py-3 text-slate-300">{o.adTitle}</td>
                      <td className="py-3 font-mono text-cyan-400">{o.priceUgx.toLocaleString()} UGX</td>
                      <td className="py-3 font-mono text-slate-500">{o.transactionId || 'No TXN code'}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px]">
                          Approved
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 15. PROMO CODES */}
        {activeTab === 'promo-codes' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Active Campaign Discount Rules</h3>
              <button 
                onClick={() => { setFormData({}); setShowModal('promocode'); }}
                className="px-3.5 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-cyan-400 flex items-center gap-1 cursor-pointer"
              >
                <Plus size={14} /> Add Promo Code
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {promoCodes.map((p, idx) => (
                <div key={idx} className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black font-mono tracking-wider text-cyan-400">{p.code}</h4>
                    <p className="text-[10px] text-slate-500">Discount: {p.discountPercent}% | Expiry: {p.expiry}</p>
                  </div>
                  <button 
                    onClick={() => handleDeleteItem('promocode', p.code)}
                    className="p-1 text-slate-600 hover:text-red-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 16. ANALYTICS CENTER */}
        {activeTab === 'analytics-center' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Detailed Traffic Drilldowns & Logs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-[11px] text-slate-400">
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl">
                <p className="text-slate-500">Page Views</p>
                <p className="text-lg font-bold text-white mt-1">14,205</p>
              </div>
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl">
                <p className="text-slate-500">CTA Click Rate</p>
                <p className="text-lg font-bold text-cyan-400 mt-1">21.2%</p>
              </div>
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl">
                <p className="text-slate-500">Estimated ROAS</p>
                <p className="text-lg font-bold text-emerald-400 mt-1">4.5x</p>
              </div>
            </div>
          </div>
        )}

        {/* 17. USER ACCOUNTS */}
        {activeTab === 'user-accounts' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Registered Platform User Roles</h3>
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex justify-between items-center text-xs">
              <div>
                <p className="font-bold">muyodialafat8@gmail.com</p>
                <p className="text-[10px] text-cyan-400 font-mono mt-0.5">Role: Administrator Core</p>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[10px]">Active</span>
            </div>
          </div>
        )}

        {/* 18. MEDIA LIBRARY */}
        {activeTab === 'media-library' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Branded Digital Assets & Logos</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mediaList.map((url, idx) => (
                <div key={idx} className="p-3 bg-slate-950 border border-slate-850 rounded-2xl space-y-2">
                  <img src={url} alt="Branded Asset" className="w-full h-24 object-cover rounded-xl" />
                  <p className="text-[9px] font-mono text-slate-550 break-all">{url}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 19. BRAND IDENTITY SETTINGS */}
        {activeTab === 'brand-settings' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Brand settings & Styles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Kampala Direct Support WhatsApp</label>
                <input
                  type="text"
                  value={systemSettings.whatsappNumber || ''}
                  onChange={(e) => handleSaveSettings({ whatsappNumber: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">Referral Sign-up Reward (UGX)</label>
                <input
                  type="number"
                  value={systemSettings.referralRewardUgx || 1000}
                  onChange={(e) => handleSaveSettings({ referralRewardUgx: Number(e.target.value) })}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* 20. FIREBASE SETTINGS */}
        {activeTab === 'firebase-settings' && (
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-6 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-mono uppercase tracking-wider text-slate-400">Firebase Storage Cloud Controller</h3>
              
              {/* Dynamic Hybrid Toggle Switch */}
              <button 
                onClick={() => {
                  const mode = !systemSettings.firebaseCloudMode;
                  handleSaveSettings({ firebaseCloudMode: mode });
                  triggerToast(mode ? '☁️ Switched to Hybrid Firestore' : '💾 Switched to Offline LocalStorage');
                }}
                className="flex items-center gap-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 px-4 py-2 rounded-xl text-xs font-bold font-mono text-cyan-400 cursor-pointer"
              >
                {systemSettings.firebaseCloudMode ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                <span>{systemSettings.firebaseCloudMode ? 'ACTIVE: FIRESTORE' : 'ACTIVE: LOCALSTORAGE'}</span>
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-normal">
              When Firebase Cloud Mode is enabled, the platform functions hybrid: falling back to high-throughput localStorage caches if credentials fail.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'].map((key) => (
                <div key={key}>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">{key.replace(/([A-Z])/g, ' $1')}</label>
                  <input
                    type="text"
                    value={systemSettings[key] || ''}
                    placeholder={`Enter ${key}...`}
                    onChange={(e) => handleSaveSettings({ [key]: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* --- REUSABLE SAAS DIALOG EDIT MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#020617]/80 backdrop-blur-md" onClick={() => setShowModal(null)} />
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 relative z-10 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <h3 className="text-sm font-black font-mono tracking-wider uppercase text-slate-300">
                Configure {showModal.toUpperCase()} Parameter
              </h3>
              <button onClick={() => setShowModal(null)} className="p-1 hover:bg-slate-850 rounded-lg cursor-pointer">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-4 text-left">
              
              {showModal === 'ad' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Campaign Banner Title</label>
                      <input 
                        type="text" required
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Sponsor / Advertiser Name</label>
                      <input 
                        type="text"
                        placeholder="e.g. Melbet Uganda"
                        value={formData.sponsorName || ''}
                        onChange={(e) => setFormData({ ...formData, sponsorName: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Target Link / URL</label>
                      <input 
                        type="text" required
                        value={formData.url || ''}
                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Contact Phone</label>
                      <input 
                        type="text"
                        value={formData.contactPhone || ''}
                        onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Description copy</label>
                    <textarea 
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Media Type</label>
                      <select 
                        value={formData.type || 'image'}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="image">🖼️ Image Banner</option>
                        <option value="video">🎥 Video Ad</option>
                        <option value="text">✍️ Text Link</option>
                        <option value="link">🔗 Simple URL</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Image / Video URL</label>
                      <input 
                        type="text"
                        placeholder="https://images.unsplash.com/..."
                        value={formData.mediaUrl || ''}
                        onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Campaign Placements</label>
                      <select 
                        value={formData.placement || 'Normal'}
                        onChange={(e) => setFormData({ ...formData, placement: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="Normal">Normal Listing</option>
                        <option value="Featured">Featured Main Listing</option>
                        <option value="VIP Top Banner">VIP Top Banner</option>
                        <option value="Hero Premium Banner">⚡ Hero Premium Banner</option>
                        <option value="Notification Ad Bar">🔔 Notification Ad Bar</option>
                        <option value="Footer Sponsor Strip">🎗️ Footer Sponsor Strip</option>
                        <option value="Service Inline Ad">🎨 Service Inline Ad</option>
                        <option value="Marketplace Featured Ad">💡 Marketplace Featured Ad</option>
                        <option value="Quotes/Polls Native Ad">💬 Quotes/Polls Native Ad</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Duration Preset</label>
                      <select 
                        value={formData.duration || '30 Days'}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="1 Day">1 Day</option>
                        <option value="3 Days">3 Days</option>
                        <option value="7 Days">7 Days</option>
                        <option value="30 Days">30 Days</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Start Date</label>
                      <input 
                        type="date"
                        value={formData.startDate ? formData.startDate.split('T')[0] : ''}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">End Date</label>
                      <input 
                        type="date"
                        value={formData.endDate ? formData.endDate.split('T')[0] : ''}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Price Campaign (UGX)</label>
                      <input 
                        type="number"
                        value={formData.priceUgx || ''}
                        onChange={(e) => setFormData({ ...formData, priceUgx: Number(e.target.value) })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Category</label>
                      <select 
                        value={formData.category || 'Betting'}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="Betting">🎰 Betting & Gaming</option>
                        <option value="Fintech">💸 fintech & Loans</option>
                        <option value="E-commerce">🛍️ E-commerce & Retail</option>
                        <option value="SaaS">💻 SaaS & Software</option>
                        <option value="Crypto">🪙 Web3 & Crypto</option>
                        <option value="Entertainment">🍿 Media & Entertainment</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Campaign Status</label>
                      <select 
                        value={formData.status || 'active'}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="pending">⏳ Pending Review</option>
                        <option value="active">🟢 Active Running</option>
                        <option value="completed">🏁 Completed</option>
                        <option value="expired">🔴 Expired</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Campaign Plan</label>
                      <select 
                        value={formData.plan || 'basic'}
                        onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white"
                      >
                        <option value="basic">Basic (Standard)</option>
                        <option value="growth">Growth (Boosted)</option>
                        <option value="premium">Premium (Featured)</option>
                        <option value="vip">VIP (Placements)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Impressions (Views)</label>
                      <input 
                        type="number"
                        value={formData.views !== undefined ? formData.views : 0}
                        onChange={(e) => setFormData({ ...formData, views: Number(e.target.value) })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Clicks</label>
                      <input 
                        type="number"
                        value={formData.clicks !== undefined ? formData.clicks : 0}
                        onChange={(e) => setFormData({ ...formData, clicks: Number(e.target.value) })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                  </div>
                </>
              )}

              {showModal === 'product' && (
                <>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Product Platform Name</label>
                    <input 
                      type="text" required
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Prices Range (e.g., 80,000 – 150,000 UGX)</label>
                    <input 
                      type="text" required
                      value={formData.priceRange || ''}
                      onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Interactive Demo URL</label>
                    <input 
                      type="text"
                      value={formData.demoUrl || ''}
                      onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Brief features</label>
                    <textarea 
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                </>
              )}

              {showModal === 'client' && (
                <>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Client Full Name</label>
                    <input 
                      type="text" required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Email address</label>
                    <input 
                      type="email" required
                      value={formData.email || ''}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Assigned Marketplace Platform</label>
                    <input 
                      type="text" required
                      value={formData.assignedWebsite || ''}
                      onChange={(e) => setFormData({ ...formData, assignedWebsite: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Contract value (UGX)</label>
                      <input 
                        type="number" required
                        value={formData.payments || ''}
                        onChange={(e) => setFormData({ ...formData, payments: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Expiry Date</label>
                      <input 
                        type="date" required
                        value={formData.expiryDate || ''}
                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                  </div>
                </>
              )}

              {showModal === 'quote' && (
                <>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Quote Wisdom Sentence</label>
                    <textarea required
                      value={formData.text || ''}
                      onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Author Name</label>
                    <input 
                      type="text"
                      value={formData.author || ''}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                </>
              )}

              {showModal === 'poll' && (
                <>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Poll Question</label>
                    <input 
                      type="text" required
                      value={formData.question || ''}
                      onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Options (Comma separated, e.g., Choice A, Choice B, Choice C)</label>
                    <input 
                      type="text" required
                      value={formData.options || ''}
                      onChange={(e) => setFormData({ ...formData, options: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                </>
              )}

              {showModal === 'promocode' && (
                <>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Promo Discount Code</label>
                    <input 
                      type="text" required
                      value={formData.code || ''}
                      placeholder="e.g., KAMPALAFREE"
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Discount percentage %</label>
                      <input 
                        type="number" required min={5} max={100}
                        value={formData.discountPercent || ''}
                        onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase font-bold">Expiry Date</label>
                      <input 
                        type="date" required
                        value={formData.expiry || ''}
                        onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white" 
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-2.5">
                <button 
                  type="button" 
                  onClick={() => setShowModal(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-xs font-bold text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-xs font-bold text-slate-950 rounded-xl"
                >
                  Sync to Registry
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

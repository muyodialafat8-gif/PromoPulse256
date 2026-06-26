import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home as HomeIcon, Briefcase, Store, Quote, Mail } from 'lucide-react';
import { SmartAdPlacement } from './components/SmartAdPlacement';

// Common structures
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WhatsAppPromoButton from './components/WhatsAppPromoButton';
import CommandPalette from './components/CommandPalette';

// Page Views
import Home from './pages/Home';
import Advertise from './pages/Advertise';
import Services from './pages/Services';
import Boosting from './pages/Boosting';
import Creative from './pages/Creative';
import Development from './pages/Development';
import ProductsStore from './pages/ProductsStore';
import IdeasMarketplace from './pages/IdeasMarketplace';
import GrowthHub from './pages/GrowthHub';
import CommunityImpact from './pages/CommunityImpact';
import Pricing from './pages/Pricing';
import Categories from './pages/Categories';
import Portfolio from './pages/Portfolio';
import Community from './pages/Community';
import Leaderboard from './pages/Leaderboard';
import Blog from './pages/Blog';
import Referrals from './pages/Referrals';
import Orders from './pages/Orders';
import Dashboard from './pages/Dashboard';
import Performance from './pages/Performance';
import Payments from './pages/Payments';
import Admin from './pages/Admin';
import Notifications from './pages/Notifications';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import QuotesHub from './pages/QuotesHub';

import { dbService } from './services/db';
import { AppNotification, Order } from './types';

// New system-wide animated UI assets
import TopActionBar from './components/TopActionBar';
import FloatingQuickAction from './components/FloatingQuickAction';
import BrandedLoadingScreen from './components/BrandedLoadingScreen';
import BrandedToast from './components/BrandedToast';

export default function App() {
  const [appLoading, setAppLoading] = useState(true);
  const [activeRoute, setActiveRoute] = useState('home');
  const [activeServicesTab, setActiveServicesTab] = useState('boosting');
  const [filterCategory, setFilterCategory] = useState('All Network');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCloudActive, setIsCloudActive] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Global Cmd+K / Ctrl+K keyboard event listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Auto seed and tracking visits
  useEffect(() => {
    // Increment global system view counts
    dbService.trackPageVisit();
    
    // Smooth scroll page top on route jumps
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Load active notifications/orders
    dbService.getNotifications().then(setNotifications);
    dbService.getOrders().then(setOrders);
    setIsCloudActive(dbService.isCloudMode());
  }, [activeRoute]);

  const handleCategoryJump = (route: string, category?: string) => {
    if (category) {
      setFilterCategory(category);
    }
    setActiveRoute(route);
  };

  // Dynamic router layout switch
  const renderPage = () => {
    switch (activeRoute) {
      case 'home':
        return <Home onNavigate={handleCategoryJump} onFilterCategory={setFilterCategory} />;
      case 'advertise':
        return <Advertise onNavigate={setActiveRoute} />;
      case 'services':
        return (
          <Services 
            onNavigate={setActiveRoute} 
            activeServicesTab={activeServicesTab} 
            setActiveServicesTab={setActiveServicesTab} 
          />
        );
      case 'boosting':
      case 'creative':
      case 'development':
      case 'products-store':
      case 'ideas-marketplace':
      case 'growth-hub':
      case 'community-impact': {
        // Automatically sync & redirect subpage requests into the centralized Services tab layout
        const targetTab = activeRoute;
        setTimeout(() => {
          setActiveServicesTab(targetTab);
          setActiveRoute('services');
        }, 0);
        return (
          <Services 
            onNavigate={setActiveRoute} 
            activeServicesTab={targetTab} 
            setActiveServicesTab={setActiveServicesTab} 
          />
        );
      }
      case 'pricing':
        return <Pricing onNavigate={setActiveRoute} />;
      case 'categories':
        return (
          <Categories 
            filterCategory={filterCategory} 
            onFilterCategory={setFilterCategory} 
          />
        );
      case 'portfolio':
        return <Portfolio onNavigate={setActiveRoute} />;
      case 'community':
        return <Community onNavigate={setActiveRoute} />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'blog':
        return <Blog />;
      case 'referrals':
        return <Referrals />;
      case 'orders':
        return <Orders onNavigate={setActiveRoute} />;
      case 'dashboard':
        return <Dashboard onNavigate={setActiveRoute} />;
      case 'performance':
        return <Performance />;
      case 'payments':
        return <Payments />;
      case 'admin':
        window.location.href = '/admin-gate1.html';
        return null;
      case 'notifications':
        return <Notifications />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'faq':
        return <FAQ />;
      case 'terms':
        return <Terms />;
      case 'privacy':
        return <Privacy />;
      case 'quotes-hub':
        return <QuotesHub />;
      default:
        return <Home onNavigate={handleCategoryJump} onFilterCategory={setFilterCategory} />;
    }
  };

  if (appLoading) {
    return <BrandedLoadingScreen onComplete={() => setAppLoading(false)} />;
  }

  const isIsolatedAdmin = window.location.pathname.includes('admin-dashboard.html');

  if (isIsolatedAdmin) {
    return (
      <div className="min-h-screen bg-[#030712] text-slate-100 flex font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
        <main className="flex-grow w-full">
          <Admin />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
      
      {/* Background aesthetic blobs & light rays */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 -left-24 w-96 h-96 bg-cyan-700/5 blur-3xl rounded-full" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-indigo-700/5 blur-3xl rounded-full" />
      </div>

      {/* Main sidebar Navigation bar */}
      <Sidebar 
        currentRoute={activeRoute} 
        onNavigate={setActiveRoute} 
        notifications={notifications}
        orders={orders}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Core Body Container */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-64">
        
        {/* Smart Ad Placement - Notification Ad Bar */}
        <SmartAdPlacement placement="Notification Ad Bar" />
        
        {/* Dynamic header control bar */}
        <Header 
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          pageTitle={activeRoute}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onNavigate={setActiveRoute}
          isCloudActive={isCloudActive}
          onCommandPaletteToggle={() => setCommandPaletteOpen(true)}
        />

        {/* 🚀 TOP ACTION BUTTONS (IMPORTANT UPGRADE) */}
        <TopActionBar currentRoute={activeRoute} onNavigate={setActiveRoute} />

        {/* Dynamic main frame workspace content */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 relative z-10 max-w-6xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoute}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeInOut' }}
              className="w-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Smart Ad Placement - Footer Sponsor Strip */}
        <SmartAdPlacement placement="Footer Sponsor Strip" maxCount={5} />

        {/* Humility legal footer rights bar */}
        <footer className="w-full py-12 px-6 sm:px-8 border-t border-slate-900 bg-slate-950/20 text-center font-sans text-xs text-slate-450 flex flex-col items-center justify-center gap-5 mt-16 relative z-10">
          <div className="flex items-center gap-2 group cursor-pointer select-none" onClick={() => setActiveRoute('home')}>
            <div className="w-6 h-6 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center group-hover:border-cyan-500/40 transition-all duration-300">
              <img src="/logo.png" alt="PromoPulse Pro" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <span className="font-sans font-bold text-slate-300 group-hover:text-cyan-400 transition-colors tracking-tight text-sm">PromoPulse Pro</span>
          </div>

          <div className="flex justify-center flex-wrap gap-6 text-slate-300 font-medium">
            <button onClick={() => setActiveRoute('terms')} className="hover:text-cyan-400 cursor-pointer transition-colors">Terms of Service</button>
            <span className="text-slate-800 hidden sm:inline">|</span>
            <button onClick={() => setActiveRoute('privacy')} className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy Policy</button>
            <span className="text-slate-800 hidden sm:inline">|</span>
            <button onClick={() => setActiveRoute('faq')} className="hover:text-cyan-400 cursor-pointer transition-colors">FAQ Help</button>
          </div>

          <p className="text-[11px] text-slate-500 tracking-wide mt-1">
            © 2026 PromoPulse Pro Africa Ltd. All promotion rights reserved.
          </p>
        </footer>

      </div>

      {/* Floating dynamic navigation shortcut desk and interactive WhatsApp portal */}
      <FloatingQuickAction onNavigate={setActiveRoute} />
      <WhatsAppPromoButton />

      {/* Sticky Bottom Mobile Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950/95 border-t border-slate-900/90 py-2 px-4 flex items-center justify-around z-[1040] backdrop-blur-lg shadow-2xl safe-bottom">
        {[
          { id: 'home', label: 'Home', icon: HomeIcon },
          { id: 'services', label: 'Services', icon: Briefcase },
          { id: 'ideas-marketplace', label: 'Market', icon: Store },
          { id: 'quotes-hub', label: 'Free Hub', icon: Quote },
          { id: 'contact', label: 'Contact', icon: Mail }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id || (item.id === 'services' && activeRoute === 'services' && activeServicesTab !== 'ideas-marketplace');
          const isMarketActive = item.id === 'ideas-marketplace' && (activeRoute === 'ideas-marketplace' || (activeRoute === 'services' && activeServicesTab === 'ideas-marketplace'));
          const currentActive = item.id === 'ideas-marketplace' ? isMarketActive : isActive;

          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveRoute(item.id);
                window.location.hash = `/${item.id}`;
              }}
              className="flex flex-col items-center gap-1 cursor-pointer select-none py-1 px-3 transition-all active:scale-95"
            >
              <Icon 
                size={18} 
                className={`transition-colors ${currentActive ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'}`} 
              />
              <span className={`text-[9px] font-mono uppercase tracking-wider transition-colors ${currentActive ? 'text-slate-200 font-bold' : 'text-slate-500'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Premium Toast system alerts manager */}
      <BrandedToast />

      {/* Global Command Palette search menu */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
        onNavigate={setActiveRoute} 
      />

    </div>
  );
}

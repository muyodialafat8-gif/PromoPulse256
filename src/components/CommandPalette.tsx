import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Shield, Zap, Palette, Layers, Award, Users, 
  Mail, Quote, BarChart3, Bell, HelpCircle, FileText, 
  ShieldAlert, Home, Grid, DollarSign, List, Layout, Sparkles, BookOpen
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

interface CommandItem {
  id: string;
  title: string;
  description: string;
  category: 'Explore' | 'Growth & Design' | 'Account & Utility' | 'Information';
  icon: any;
  route: string;
}

export default function CommandPalette({ isOpen, onClose, onNavigate }: CommandPaletteProps) {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const commands: CommandItem[] = [
    // EXPLORE
    { 
      id: 'home', 
      title: 'Home Feed', 
      description: 'Main feed with active channels, premium bet slips, and trending movies.', 
      category: 'Explore', 
      icon: Home, 
      route: 'home' 
    },
    { 
      id: 'quotes-hub', 
      title: 'Daily Quotes Hub', 
      description: 'Browse inspirational, daily motivational, and VIP pinned wisdom snippets.', 
      category: 'Explore', 
      icon: Quote, 
      route: 'quotes-hub' 
    },
    { 
      id: 'categories', 
      title: 'Categories & Channels', 
      description: 'Filter active promotion categories including Betting, WhatsApp Groups, and Tech Stores.', 
      category: 'Explore', 
      icon: Grid, 
      route: 'categories' 
    },
    { 
      id: 'blog', 
      title: 'PromoPulse Blog & News', 
      description: 'Growth tips, promotional formulas, and platform updates.', 
      category: 'Explore', 
      icon: BookOpen, 
      route: 'blog' 
    },
    { 
      id: 'community', 
      title: 'Public Community Hub', 
      description: 'Connect with local Ugandan promoters, share campaign stats, and view forum listings.', 
      category: 'Explore', 
      icon: Users, 
      route: 'community' 
    },

    // GROWTH & DESIGN
    { 
      id: 'boosting', 
      title: 'Boost Traffic & Channels', 
      description: 'Boost your Telegram channels, WhatsApp groups, or betting platforms in Uganda.', 
      category: 'Growth & Design', 
      icon: Zap, 
      route: 'boosting' 
    },
    { 
      id: 'creative', 
      title: 'Creative Banner Studio', 
      description: 'Request custom, conversion-optimized display banners designed by pro artists.', 
      category: 'Growth & Design', 
      icon: Palette, 
      route: 'creative' 
    },
    { 
      id: 'ideas-marketplace', 
      title: 'Website Rental & Sales Marketplace', 
      description: 'Rent pre-built high-traffic index sites or buy custom web infrastructure.', 
      category: 'Growth & Design', 
      icon: Layers, 
      route: 'ideas-marketplace' 
    },
    { 
      id: 'pricing', 
      title: 'Advertising Plans & Pricing', 
      description: 'Compare affordable campaign packages from Basic slots to VIP Top Banners.', 
      category: 'Growth & Design', 
      icon: DollarSign, 
      route: 'pricing' 
    },
    { 
      id: 'portfolio', 
      title: 'Design Showcase & Portfolio', 
      description: 'Inspect our high-conversion banner masterpieces and case study archives.', 
      category: 'Growth & Design', 
      icon: Award, 
      route: 'portfolio' 
    },

    // ACCOUNT & UTILITY
    { 
      id: 'dashboard', 
      title: 'User Analytics Portal', 
      description: 'Review your ongoing active campaigns, click metrics, and referral rewards.', 
      category: 'Account & Utility', 
      icon: Layout, 
      route: 'dashboard' 
    },
    { 
      id: 'orders', 
      title: 'Orders & Submission Tickets', 
      description: 'Review the clearance status of your mobile money campaign payments.', 
      category: 'Account & Utility', 
      icon: List, 
      route: 'orders' 
    },
    { 
      id: 'referrals', 
      title: 'Refer & Earn System', 
      description: 'Copy your unique link and earn 1,000 UGX on each verified client signup.', 
      category: 'Account & Utility', 
      icon: Sparkles, 
      route: 'referrals' 
    },
    { 
      id: 'leaderboard', 
      title: 'Referral Leaderboard', 
      description: 'Top earners ranking and community promoter champions.', 
      category: 'Account & Utility', 
      icon: Award, 
      route: 'leaderboard' 
    },
    { 
      id: 'notifications', 
      title: 'System Notifications', 
      description: 'Platform alerts, campaign approvals, and promotion news.', 
      category: 'Account & Utility', 
      icon: Bell, 
      route: 'notifications' 
    },
    { 
      id: 'admin', 
      title: 'Administrative Core Panel', 
      description: 'Requires PIN. Real-time traffic visualizer charts and ad circulation ledger.', 
      category: 'Account & Utility', 
      icon: Shield, 
      route: 'admin' 
    },

    // INFORMATION
    { 
      id: 'faq', 
      title: 'FAQ & Help Guide', 
      description: 'Answers about payment systems, banner specs, and promotion timing.', 
      category: 'Information', 
      icon: HelpCircle, 
      route: 'faq' 
    },
    { 
      id: 'contact', 
      title: 'Direct Help & Support', 
      description: 'Submit an inquiry or contact support admins directly via WhatsApp.', 
      category: 'Information', 
      icon: Mail, 
      route: 'contact' 
    },
    { 
      id: 'terms', 
      title: 'Terms of Service', 
      description: 'PromoPulse Pro Africa promotion contracts and usage guidelines.', 
      category: 'Information', 
      icon: FileText, 
      route: 'terms' 
    },
    { 
      id: 'privacy', 
      title: 'Privacy Policy', 
      description: 'Read how your contact coordinates and payment proof screenshots are secured.', 
      category: 'Information', 
      icon: ShieldAlert, 
      route: 'privacy' 
    },
  ];

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
      setSearch('');
      setSelectedIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle keybindings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const filtered = commands.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.description.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  // Reset index when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  // Handle navigation keyboard events
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex].route);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const handleSelect = (route: string) => {
    onNavigate(route);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] flex items-start justify-center pt-[10vh] px-4 font-sans">
        
        {/* Backdrop overlay blur */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#020617]/80 backdrop-blur-md"
        />

        {/* Command center container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-[0_24px_70px_-15px_rgba(6,182,212,0.25)] flex flex-col max-h-[650px] relative z-10"
        >
          {/* Header Input Search */}
          <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-950/40">
            <Search size={20} className="text-slate-500 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type to search platform pages, services, or directories..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none py-1.5"
            />
            <button 
              onClick={onClose}
              className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[10px] font-mono font-bold text-slate-450 hover:text-slate-350 cursor-pointer"
            >
              ESC
            </button>
          </div>

          {/* Core Results Scrollable Panel */}
          <div className="flex-1 overflow-y-auto p-3 divide-y divide-slate-800/20 max-h-[450px]">
            {filtered.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                <Search className="mx-auto text-slate-600 mb-2.5" size={24} />
                <p className="text-xs">No matching routes, services, or articles found.</p>
                <p className="text-[10px] font-mono mt-1 text-slate-700">Try searching "betting", "creative", or "dashboard"</p>
              </div>
            ) : (
              <div className="space-y-4 py-2 text-left">
                {/* We map the results, grouped or sequentially */}
                {['Explore', 'Growth & Design', 'Account & Utility', 'Information'].map((categoryName) => {
                  const categoryItems = filtered.filter(item => item.category === categoryName);
                  if (categoryItems.length === 0) return null;

                  return (
                    <div key={categoryName} className="space-y-1 pt-1.5">
                      <span className="text-[10px] uppercase font-mono font-black tracking-widest text-cyan-400 pl-3">
                        {categoryName}
                      </span>
                      
                      <div className="mt-1 space-y-0.5">
                        {categoryItems.map((item) => {
                          const globalIndex = filtered.findIndex(f => f.id === item.id);
                          const isSelected = globalIndex === selectedIndex;
                          const Icon = item.icon;

                          return (
                            <button
                              key={item.id}
                              onClick={() => handleSelect(item.route)}
                              onMouseEnter={() => setSelectedIndex(globalIndex)}
                              className={`w-full p-3.5 rounded-2xl flex items-center justify-between text-left transition-all cursor-pointer ${
                                isSelected 
                                  ? 'bg-slate-950 border-l-4 border-cyan-500 shadow-md text-slate-100' 
                                  : 'hover:bg-slate-900/30 border-l-4 border-transparent text-slate-400'
                              }`}
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                                  isSelected 
                                    ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' 
                                    : 'bg-slate-950 border-slate-850 text-slate-500'
                                }`}>
                                  <Icon size={16} />
                                </div>
                                <div className="min-w-0">
                                  <p className={`text-xs font-bold leading-normal ${isSelected ? 'text-slate-100 font-extrabold' : 'text-slate-300'}`}>
                                    {item.title}
                                  </p>
                                  <p className="text-[10px] text-slate-500 font-medium line-clamp-1 mt-0.5">
                                    {item.description}
                                  </p>
                                </div>
                              </div>

                              {isSelected && (
                                <span className="text-[10px] font-mono text-cyan-400/80 font-bold bg-cyan-500/5 px-2 py-0.5 rounded border border-cyan-500/10">
                                  Jump ↵
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Footer */}
          <div className="p-3 border-t border-slate-850 bg-slate-950/70 text-[10px] font-mono text-slate-500 flex items-center justify-between">
            <div className="flex gap-4">
              <span>↑↓ Navigation</span>
              <span>↵ Open Link</span>
              <span>ESC Close</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Summon:</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-bold text-slate-300">⌘K</kbd>
              <span>or</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-bold text-slate-300">Ctrl+K</kbd>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

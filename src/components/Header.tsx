import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Menu, ShieldAlert, CloudLightning, RefreshCw, UserCheck, Clock, X } from 'lucide-react';
import { AppNotification } from '../types';

interface HeaderProps {
  onMenuToggle: () => void;
  pageTitle: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  notifications: AppNotification[];
  onNavigate: (route: string) => void;
  isCloudActive: boolean;
  onCommandPaletteToggle?: () => void;
}

export default function Header({ 
  onMenuToggle, 
  pageTitle, 
  searchQuery, 
  onSearchChange, 
  notifications, 
  onNavigate,
  isCloudActive,
  onCommandPaletteToggle
}: HeaderProps) {
  const unreadCount = notifications.filter(n => !n.read).length;

  const [isScrolled, setIsScrolled] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('promopulse_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchQueryRef = useRef(searchQuery);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    searchQueryRef.current = searchQuery;
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        const currentQuery = searchQueryRef.current;
        if (currentQuery.trim().length >= 2) {
          addSearchQuery(currentQuery);
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const addSearchQuery = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(item => item.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, 5);
      localStorage.setItem('promopulse_recent_searches', JSON.stringify(updated));
      return updated;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addSearchQuery(searchQuery);
      setShowDropdown(false);
    }
  };

  const deleteSearchQuery = (queryToDelete: string) => {
    setRecentSearches(prev => {
      const updated = prev.filter(item => item !== queryToDelete);
      localStorage.setItem('promopulse_recent_searches', JSON.stringify(updated));
      return updated;
    });
  };

  const clearAllSearches = () => {
    setRecentSearches([]);
    localStorage.setItem('promopulse_recent_searches', JSON.stringify([]));
  };

  const handleSelectSearch = (query: string) => {
    onSearchChange(query);
    addSearchQuery(query);
    setShowDropdown(false);
  };

  return (
    <header className={`sticky top-0 z-30 transition-all duration-300 ${
      isScrolled 
        ? 'bg-slate-950/75 backdrop-blur-xl border-b border-cyan-500/20 shadow-[0_8px_32px_rgba(6,182,212,0.08)] py-1' 
        : 'bg-slate-950/40 backdrop-blur-md border-b border-slate-800/60 py-2.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        
        {/* Mobile menu toggle & title */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-950 overflow-hidden flex items-center justify-center border border-slate-800/80 transition-all duration-300 lg:hidden shadow-[0_0_10px_rgba(6,182,212,0.2)]">
              <img 
                src="/logo.png" 
                alt="PromoPulse Pro Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-lg font-sans font-bold text-slate-100 tracking-tight capitalize select-none leading-tight">
                {pageTitle.replace('-', ' ')}
              </h2>
              <div className="hidden sm:flex items-center gap-2 mt-0.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isCloudActive ? 'bg-cyan-400' : 'bg-emerald-400'}`} />
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400">
                  {isCloudActive ? 'DATABASE: CLOUD MODE (FIREBASE)' : 'DATABASE: LOCAL PERSISTENCE'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Search Bar (Unified site explorer via Command Palette) */}
        <div 
          onClick={onCommandPaletteToggle}
          className="flex-1 max-w-sm hidden md:block relative cursor-pointer group"
          id="global-search-trigger"
        >
          <div className="relative pointer-events-none">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors">
              <Search size={15} />
            </span>
            <div className="w-full text-slate-400 bg-slate-900/90 border border-slate-800 group-hover:border-cyan-500/30 rounded-xl py-2 pl-10 pr-16 text-xs font-medium font-sans flex items-center transition-all duration-200">
              Quick explore & search pages...
            </div>
            <div className="absolute inset-y-0 right-3 flex items-center">
              <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-850 text-[9px] font-mono font-bold text-slate-500 group-hover:text-cyan-400 group-hover:border-cyan-500/20 transition-all">
                ⌘K
              </span>
            </div>
          </div>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          
          {/* Quick Stats Widget */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 border border-slate-800/80 px-3.5 py-1.5 rounded-xl">
            <div className="flex flex-col text-right">
              <span className="text-[9px] uppercase font-mono font-bold text-slate-500 leading-none">Wallet Balance</span>
              <span className="text-xs font-mono font-bold text-emerald-400 leading-normal">50,000 UGX</span>
            </div>
            <div className="w-6.5 h-6.5 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold border border-emerald-500/15">
              $
            </div>
          </div>

          {/* Notifications Button */}
          <button 
            onClick={() => onNavigate('notifications')}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors relative"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 animate-pulse border border-slate-900" />
            )}
          </button>

          {/* User Profile Info */}
          <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
            <div 
              onClick={() => onNavigate('dashboard')}
              className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-xs font-bold text-white cursor-pointer shadow hover:opacity-90"
            >
              M
            </div>
            <div className="flex flex-col hidden lg:flex">
              <span className="text-xs font-bold text-slate-200">muyodialafat8@gmail.com</span>
              <span className="text-[9px] uppercase font-mono text-cyan-400">ADMIN ACCOUNT</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

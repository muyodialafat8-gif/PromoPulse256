import React from 'react';
import { motion } from 'motion/react';
import { 
  Home, Megaphone, HelpCircle, Briefcase, DollarSign, List, Award, MessageSquare, 
  Users, ShoppingCart, LayoutDashboard, BarChart3, Mail, Bell, Shield, BookOpen, 
  CreditCard, Settings, Info, Menu, X, TrendingUp, Palette, Code, Store, Lightbulb, Heart, Quote
} from 'lucide-react';
import { AppNotification, Order } from '../types';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  notifications: AppNotification[];
  orders: Order[];
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ currentRoute, onNavigate, notifications, orders, isOpen, onClose }: SidebarProps) {
  const unreadNotifs = notifications.filter(n => !n.read).length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  interface NavItem {
    id: string;
    label: string;
    icon: any;
    hash: string;
    isDivider?: boolean;
    dividerLabel?: string;
    badge?: number;
  }

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: Home, hash: '#/' },
    { id: 'services', label: 'Services', icon: Briefcase, hash: '#/services' },
    { id: 'pricing', label: 'Pricing', icon: DollarSign, hash: '#/pricing' },
    { id: 'portfolio', label: 'Portfolio', icon: Award, hash: '#/portfolio' },
    { id: 'community', label: 'Community', icon: Users, hash: '#/community' },
    { id: 'contact', label: 'Contact', icon: Mail, hash: '#/contact' },
    { id: 'quotes-hub', label: 'Daily Quotes Hub', icon: Quote, hash: '#/quotes-hub', isDivider: true, dividerLabel: 'Free Hub' },
    { id: 'admin', label: 'ADMIN ACCESS', icon: Shield, hash: '#/admin', isDivider: true, dividerLabel: 'Admin Access' },
  ];

  const handleItemClick = (id: string, hash: string) => {
    if (id === 'admin') {
      window.location.href = '/admin-gate1.html';
      return;
    }
    onNavigate(id);
    window.location.hash = hash;
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Layout */}
      <aside 
        className={`fixed top-0 left-0 bottom-0 w-64 bg-slate-900 border-r border-slate-800/80 z-50 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo and Brand */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => handleItemClick('home', '#/')}>
            <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center overflow-hidden border border-slate-800/80 transition-all duration-300 group-hover:border-cyan-500/40 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.45)]">
              <img 
                src="/logo.png" 
                alt="PromoPulse Pro Logo" 
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="font-sans font-bold text-base text-slate-100 tracking-tight leading-none group-hover:text-cyan-400 transition-colors">PromoPulse</h1>
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">PRO PLATFORM</span>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-slate-800 text-slate-400">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Nav Items */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
          {navItems.map((item, index) => {
            const isActive = currentRoute === item.id;
            const Icon = item.icon;

            return (
              <React.Fragment key={item.id}>
                {item.isDivider && (
                  <div className="pt-4 pb-1 px-3.5 text-left">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                      {item.dividerLabel || 'Admin'}
                    </span>
                    <div className="mt-1.5 border-t border-slate-800/80" />
                  </div>
                )}
                <button
                  id={`nav-${item.id}`}
                  onClick={() => handleItemClick(item.id, item.hash)}
                  className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500/15 to-indigo-500/5 text-cyan-400 border border-cyan-500/20' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-300'} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 ? (
                    <span className="px-2 py-0.5 text-[10px] font-bold font-mono rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      {item.badge}
                    </span>
                  ) : null}

                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-md bg-gradient-to-b from-cyan-400 to-indigo-500"
                    />
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-800/80 text-center">
          <p className="text-[11px] font-mono text-slate-500">PromoPulse Pro v1.4.2</p>
          <div className="mt-1 flex items-center justify-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-slate-400 select-none uppercase tracking-wider font-mono">Verified Secure</span>
          </div>
        </div>
      </aside>
    </>
  );
}

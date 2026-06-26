import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Quote as QuoteIcon, Heart, Share2, Copy, Search, 
  Bookmark, Sparkles, TrendingUp, X, Check, Pin, Award, MessageSquare
} from 'lucide-react';
import { dbService } from '../services/db';
import { Quote } from '../types';
import ScrollReveal from '../components/ScrollReveal';
import { SmartAdPlacement } from '../components/SmartAdPlacement';

export default function QuotesHub() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [likedQuotes, setLikedQuotes] = useState<string[]>([]);

  // Toast notifications state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = ['All', 'Motivation', 'Business', 'Success', 'Life', 'Leadership', 'Discipline'];

  useEffect(() => {
    // Fetch quotes
    dbService.getQuotes().then((loadedQuotes) => {
      setQuotes(loadedQuotes);
    });

    // Load favorites
    try {
      const stored = localStorage.getItem('promopulse_favorite_quotes');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }

    // Load user likes
    try {
      const storedLikes = localStorage.getItem('promopulse_liked_quotes');
      if (storedLikes) {
        setLikedQuotes(JSON.parse(storedLikes));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleCopyQuote = (quote: Quote) => {
    const formatted = `"${quote.text}" — ${quote.author}\n\nShared via PromoPulse Pro Daily Quotes Hub`;
    navigator.clipboard.writeText(formatted)
      .then(() => triggerToast('Quote copied to clipboard! 📋'))
      .catch(() => triggerToast('Failed to copy.'));
  };

  const handleShareQuote = (quote: Quote) => {
    const formatted = `"${quote.text}" — ${quote.author}\n\nUnlock your potential with PromoPulse Pro Daily Quotes!`;
    const encoded = encodeURIComponent(formatted);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
    triggerToast('Opening WhatsApp Share... 🚀');
  };

  const handleToggleFavorite = (quoteId: string) => {
    let updated: string[];
    if (favorites.includes(quoteId)) {
      updated = favorites.filter(id => id !== quoteId);
      triggerToast('Removed from saved collection.');
    } else {
      updated = [...favorites, quoteId];
      triggerToast('Saved to your offline library! ⭐');
    }
    setFavorites(updated);
    localStorage.setItem('promopulse_favorite_quotes', JSON.stringify(updated));
  };

  const handleLikeQuote = (quoteId: string) => {
    if (likedQuotes.includes(quoteId)) {
      triggerToast('You already liked this quote! ❤️');
      return;
    }

    dbService.likeQuote(quoteId).then((newLikes) => {
      setQuotes(prev => prev.map(q => q.id === quoteId ? { ...q, likes: newLikes } : q));
      const updatedLikes = [...likedQuotes, quoteId];
      setLikedQuotes(updatedLikes);
      localStorage.setItem('promopulse_liked_quotes', JSON.stringify(updatedLikes));
      triggerToast('Added support! Thank you! 👍');
    });
  };

  // Derived filter logic
  const filteredQuotes = quotes.filter(quote => {
    const matchesSearch = quote.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          quote.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || quote.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Find daily featured quote
  const featuredQuote = quotes.find(q => q.isFeatured) || quotes[0];
  
  // Trending quotes
  const trendingQuotes = quotes.filter(q => q.isTrending || q.likes > 100).slice(0, 3);

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      
      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="fixed top-24 right-6 z-[999] px-4.5 py-3 rounded-xl bg-slate-950 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold shadow-[0_10px_35px_rgba(6,182,212,0.15)] flex items-center gap-2"
          >
            <Sparkles size={14} className="animate-spin text-cyan-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER HERO BANNER CARD */}
      <ScrollReveal>
        <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 overflow-hidden text-center max-w-4xl mx-auto space-y-4 shadow-xl">
          <div className="absolute top-0 right-0 w-60 h-60 bg-gradient-to-tr from-cyan-500/5 to-indigo-500/0 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-cyan-500/20">
            <QuoteIcon size={12} className="text-cyan-400 animate-pulse" /> DAILY MINDSET SHIFT
          </div>
          
          <h3 className="text-3xl font-extrabold text-slate-100 tracking-tight leading-none uppercase">
            Daily Quotes Hub
          </h3>
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            Fuel your ambition daily. Access verified high-discipline strategies, entrepreneur blueprints, and motivation coordinates curated to keep you active.
          </p>
        </div>
      </ScrollReveal>

      {/* TWO COLUMN GRID: FEATURED & TRENDING HIGHLIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
        
        {/* Daily Featured Quote */}
        {featuredQuote && (
          <div className="lg:col-span-7 space-y-3.5">
            <span className="text-[10px] uppercase font-mono font-bold text-cyan-400 flex items-center gap-1.5">
              <Sparkles size={11} className="text-cyan-400" /> DAILY FEATURED FOCUS
            </span>
            <div className="p-7 rounded-2xl card-3d glass-3d-glowing border border-cyan-500/20 flex flex-col justify-between min-h-[220px] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-cyan-500/5 pointer-events-none">
                <QuoteIcon size={110} />
              </div>
              <div className="space-y-4 depth-project-sm z-10 text-left">
                <span className="text-[9px] font-mono font-black uppercase tracking-widest px-2.5 py-1 bg-cyan-950 text-cyan-400 border border-cyan-500/20 rounded-md">
                  {featuredQuote.category}
                </span>
                <p className="text-base sm:text-lg font-serif font-medium text-slate-100 tracking-tight leading-relaxed italic">
                  "{featuredQuote.text}"
                </p>
                <p className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1.5">
                  — {featuredQuote.author}
                </p>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800/60 z-10">
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleLikeQuote(featuredQuote.id)}
                    className="p-2 rounded-lg bg-slate-950 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1.5 text-[10px] font-mono border border-slate-800"
                    title="Like Quote"
                  >
                    <Heart size={12} className={likedQuotes.includes(featuredQuote.id) ? "fill-rose-500 text-rose-500" : ""} />
                    <span>{featuredQuote.likes}</span>
                  </button>
                  <button 
                    onClick={() => handleToggleFavorite(featuredQuote.id)}
                    className="p-2 rounded-lg bg-slate-950 hover:bg-amber-500/10 text-slate-400 hover:text-amber-400 transition-colors border border-slate-800"
                    title="Save Quote"
                  >
                    <Bookmark size={12} className={favorites.includes(featuredQuote.id) ? "fill-amber-500 text-amber-500" : ""} />
                  </button>
                </div>

                <div className="flex gap-1.5">
                  <button 
                    onClick={() => handleCopyQuote(featuredQuote.id as any ? featuredQuote : featuredQuote)}
                    className="px-3 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[10px] font-mono border border-slate-800"
                  >
                    <Copy size={11} /> Copy
                  </button>
                  <button 
                    onClick={() => handleShareQuote(featuredQuote)}
                    className="px-3 py-2 rounded-lg bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 border border-cyan-500/25 hover:border-cyan-500 text-cyan-400 hover:text-white transition-all flex items-center gap-1 text-[10px] font-mono"
                  >
                    <Share2 size={11} /> Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Trending Quotes Column */}
        <div className="lg:col-span-5 space-y-3.5 text-left">
          <span className="text-[10px] uppercase font-mono font-bold text-amber-400 flex items-center gap-1.5">
            <TrendingUp size={11} className="text-amber-400" /> TRENDING MOTIVATIONS
          </span>
          <div className="space-y-3">
            {trendingQuotes.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-6">No quotes trending yet. Like quotes below to boost them!</p>
            ) : (
              trendingQuotes.map(trend => (
                <div 
                  key={trend.id}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-850 hover:border-slate-800 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-mono font-extrabold bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-amber-400">
                        {trend.category}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 flex items-center gap-1">
                        <Heart size={9} className="text-rose-500 fill-rose-500" /> {trend.likes}
                      </span>
                    </div>
                    <p className="text-xs font-serif italic text-slate-250 text-slate-300">
                      "{trend.text}"
                    </p>
                    <p className="text-[10px] font-mono text-slate-400">— {trend.author}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* CORE QUOTE BROWSER & SEARCH BAR */}
      <div className="space-y-6 pt-4 text-center max-w-6xl mx-auto">
        
        {/* Search and Tab selectors */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-850 pb-5">
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all border whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-md shadow-cyan-500/5' 
                    : 'bg-slate-950/60 border-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full md:max-w-xs relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
              <Search size={14} />
            </span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search quotes, thinkers..."
              className="w-full text-slate-200 placeholder-slate-500 bg-slate-950 border border-slate-850 focus:border-cyan-500/40 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* QUOTES MAIN GRID */}
        {filteredQuotes.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <p className="text-sm text-slate-400 italic">No quotes match your filter coordinates.</p>
            <p className="text-xs text-slate-500">Try modifying the category or typing a different keyword.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuotes.flatMap((quote, index) => {
              const isFav = favorites.includes(quote.id);
              const isLiked = likedQuotes.includes(quote.id);
              const card = (
                <div 
                  key={quote.id}
                  className="p-5.5 rounded-2xl card-3d glass-3d flex flex-col justify-between text-left group hover:border-slate-800 transition-all relative"
                >
                  <div className="space-y-3.5 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-slate-950 text-cyan-400 border border-slate-850 rounded inline-block depth-project-sm">
                        {quote.category}
                      </span>
                      {quote.isFeatured && (
                        <span className="text-[8px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded flex items-center gap-0.5">
                          <Pin size={8} /> FEATURED
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-serif font-medium text-slate-100 tracking-tight leading-relaxed italic">
                      "{quote.text}"
                    </p>
                    <p className="text-xs font-mono font-semibold text-slate-400">— {quote.author}</p>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-900/60">
                    <div className="flex gap-1">
                      <button 
                        onClick={() => handleLikeQuote(quote.id)}
                        className="p-1.5 rounded-lg bg-slate-950 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1 text-[9px] font-mono border border-slate-850"
                      >
                        <Heart size={10} className={isLiked ? "fill-rose-500 text-rose-500" : ""} />
                        <span>{quote.likes}</span>
                      </button>
                      <button 
                        onClick={() => handleToggleFavorite(quote.id)}
                        className="p-1.5 rounded-lg bg-slate-950 hover:bg-amber-500/10 text-slate-400 hover:text-amber-400 transition-colors border border-slate-850"
                      >
                        <Bookmark size={10} className={isFav ? "fill-amber-500 text-amber-500" : ""} />
                      </button>
                    </div>

                    <div className="flex gap-1">
                      <button 
                        onClick={() => handleCopyQuote(quote)}
                        className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[9px] font-mono border border-slate-850"
                      >
                        <Copy size={9} /> Copy
                      </button>
                      <button 
                        onClick={() => handleShareQuote(quote)}
                        className="p-1.5 rounded-lg bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/15 hover:border-cyan-500 text-cyan-400 hover:text-white transition-all flex items-center gap-1 text-[9px] font-mono"
                      >
                        <Share2 size={9} /> Share
                      </button>
                    </div>
                  </div>
                </div>
              );

              if ((index + 1) % 5 === 0) {
                return [card, <SmartAdPlacement key={`ad-quote-${index}`} placement="Quotes/Polls Native Ad" />];
              }
              return [card];
            })}
          </div>
        )}
      </div>

    </div>
  );
}

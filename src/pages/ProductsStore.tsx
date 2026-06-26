import React, { useState, useEffect } from 'react';
import { 
  Store, ShieldCheck, Flame, ShoppingBag, Eye, HelpCircle, ArrowRight, Settings, ExternalLink, RefreshCw, Compass
} from 'lucide-react';
import { dbService } from '../services/db';
import { Product } from '../types';
import { triggerWhatsAppInquiry } from '../services/whatsappConfig';

interface ProductsStoreProps {
  onNavigate: (route: string) => void;
}

export default function ProductsStore({ onNavigate }: ProductsStoreProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'website' | 'app' | 'template' | 'saas-kit'>('all');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setLoading(true);
    dbService.getProducts()
      .then(loaded => {
        setProducts(loaded);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleAction = (product: Product, actionType: string) => {
    let actionKeyword = "INTEREST";
    if (actionType === 'Get This') actionKeyword = "ACQUISITION (" + actionType + ")";
    if (actionType === 'Order Now') actionKeyword = "IMMEDIATE ORDER";
    if (actionType === 'Ask Details') actionKeyword = "DETAIL INQUIRY";
    if (actionType === 'Customize') actionKeyword = "CUSTOM REWORK REQUEST";

    triggerWhatsAppInquiry({
      inquiryType: 'product_store',
      title: product.title,
      category: product.type.toUpperCase(),
      priceUgx: product.priceRange,
      customDraftId: `product-${product.id}`,
      details: {
        "Action Plan/Trigger": actionKeyword,
        "System Target Code": `product-${product.id}`,
        "Source Section": "Ready-Made Products Store"
      }
    });
  };

  const filteredProducts = products.filter(p => {
    if (activeFilter === 'all') return true;
    return p.type === activeFilter;
  });

  return (
    <div className="space-y-10">
      
      {/* Header card banner */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-4 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/[0.015] to-transparent pointer-events-none" />
        <div className="inline-flex items-center gap-1.5 bg-indigo-400/10 text-indigo-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-indigo-400/20 shadow-md">
          <Store size={12} className="animate-pulse" /> Pre-built Digital Assets Shop
        </div>
        <h3 className="text-3xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">🧩 Ready-Made Products Store</h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          Skip long wait times. Instantly deploy templates, responsive business websites, optimized mobile apps, and multitenant micro-SaaS framework kits.
        </p>

        {/* Bullet guidelines summary */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-mono text-slate-450 pt-3 border-t border-slate-800/80">
          <span className="flex items-center gap-1 text-emerald-400">
            <ShieldCheck size={14} /> Buy template ranges: 80,000 – 2,000,000 UGX
          </span>
          <span>•</span>
          <span className="flex items-center gap-1 text-orange-400 font-bold">
            <Flame size={14} /> Fully customizable templates
          </span>
        </div>
      </div>

      {/* Filter tabs list */}
      <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
        {(['all', 'website', 'app', 'template', 'saas-kit'] as const).map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 text-xs font-mono uppercase font-bold rounded-xl border transition-all cursor-pointer ${
              activeFilter === filter 
                ? 'bg-indigo-500/15 border-indigo-500/35 text-indigo-300' 
                : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
            }`}
          >
            {filter === 'all' ? 'All Assets' : filter}s
          </button>
        ))}
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-2 text-slate-400">
          <RefreshCw size={24} className="animate-spin text-indigo-400" />
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500">Retrieving digital products catalog...</span>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 rounded-xl border border-dashed border-slate-800 max-w-lg mx-auto">
          <Compass size={32} className="mx-auto text-slate-600 mb-2 animate-pulse" />
          <p className="text-xs font-mono uppercase text-slate-400">Catalog Empty</p>
          <p className="text-xs text-slate-500 mt-1">No products found in this category label yet.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredProducts.map((prod) => (
            <div 
              key={prod.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-855 hover:border-slate-800 transition-all flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              {prod.isFeatured && (
                <div className="absolute top-3 right-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[9px] font-mono font-black uppercase px-2.5 py-1 rounded-md">
                  ★ FEATURED ASSET
                </div>
              )}

              <div className="space-y-4">
                {/* Category tags */}
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono font-bold uppercase px-2.5 py-1 rounded bg-slate-950 text-indigo-400 border border-indigo-500/10">
                    {prod.type}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    Range: <strong className="text-slate-100">{prod.priceRange} UGX</strong>
                  </span>
                </div>

                {/* Title & info text */}
                <div className="space-y-2">
                  <h4 className="text-lg font-sans font-extrabold text-slate-150">{prod.title}</h4>
                   <p className="text-xs text-slate-400 leading-relaxed font-sans">{prod.description}</p>
                </div>

                {/* Pricing range labels display */}
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-550">Price Scope:</span>
                   <span className="text-emerald-400 font-extrabold">{prod.priceRange} UGX</span>
                </div>
              </div>

              {/* ACTION BUTTONS GRID */}
              <div className="space-y-2 pt-2 border-t border-slate-850/60">
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleAction(prod, 'Get This')}
                    className="py-2.5 text-[10px] font-bold font-mono uppercase bg-indigo-500 hover:bg-indigo-400 text-slate-950 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    🚀 Get This
                  </button>
                  <button 
                    onClick={() => handleAction(prod, 'Order Now')}
                    className="py-2.5 text-[10px] font-bold font-mono uppercase bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    💳 Order Now
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleAction(prod, 'Customize')}
                    className="py-2 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    🛠️ Customize
                  </button>
                  <button 
                    onClick={() => handleAction(prod, 'Ask Details')}
                    className="py-2 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer text-center"
                  >
                    💬 Ask Details
                  </button>
                </div>

                {prod.demoUrl ? (
                  <a
                    href={prod.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 bg-slate-950 border-dashed border border-slate-800 text-slate-400 hover:text-indigo-400 text-[10px] font-bold font-mono uppercase rounded-lg block text-center flex items-center justify-center gap-1"
                  >
                    👁️ View Live Demo <ExternalLink size={10} />
                  </a>
                ) : (
                  <div className="py-2 bg-slate-950 border border-slate-850/50 text-slate-500 text-[9px] font-mono uppercase rounded-lg text-center cursor-default">
                    🔒 Sandbox Demo (Included in draft download)
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* early warning footer notice */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 text-center text-xs text-slate-400 max-w-xl mx-auto">
        📌 <strong>Product rule details:</strong> All assets include clean standalone templates, live documentation, prefilled setup steps, and WhatsApp manual support lines.
      </div>

    </div>
  );
}

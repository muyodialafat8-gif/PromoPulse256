import React, { useState } from 'react';
import { 
  Globe, Smartphone, Layout, Cpu, Eye, Code, 
  Settings, Zap, ShieldCheck, Flame, ArrowRight, Bug, List, Send, HelpCircle
} from 'lucide-react';
import { dbService } from '../services/db';

interface DevelopmentProps {
  onNavigate: (route: string) => void;
}

export default function Development({ onNavigate }: DevelopmentProps) {
  const [activeTab, setActiveTab] = useState<'services' | 'pricing'>('services');

  // Development services requested by user
  const devServices = [
    {
      id: 'website',
      title: 'Website Development',
      desc: 'Elegant, modern multipage company websites styled with custom high response layouts, typography, and direct action triggers.',
      icon: Globe,
      features: ['Fully Mobile Responsive', 'Search Engine Optimized', 'MTN/Airtel MoMo Direct QR Hook', 'Lead Generation Systems']
    },
    {
      id: 'webapp',
      title: 'Web Apps (SaaS systems)',
      desc: 'Multitenant subscription hubs, dynamic admin controls, database dashboards, and automated system ledger tools.',
      icon: Code,
      features: ['Durable Cloud Storage', 'Firebase Access Controls', 'Dynamic User Profiles', 'Analytical Performance Logs']
    },
    {
      id: 'mobile',
      title: 'Mobile Apps',
      desc: 'High fidelity native or cross-platform mobile binaries (APKs / iOS profiles) styled with space-rich layouts.',
      icon: Smartphone,
      features: ['Offline Caching States', 'MTN & Airtel MoMo triggers', 'Push Notifications Hub', 'Optimized Battery Profiles']
    },
    {
      id: 'dashboard',
      title: 'Admin Dashboards',
      desc: 'Beautiful, modular control centers for monitoring products, tracking conversion metrics, and managing cloud records.',
      icon: Layout,
      features: ['Analytics Charts', 'JSON Backup & Recovery', 'Role-Based Authentication', 'Action Logging Logs']
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      desc: 'Interactive Figma mocks, spacing system patterns, customized icon lists, and Swiss branding cards styled for high conversions.',
      icon: Eye,
      features: ['Brand Style Cards', 'High-Contrast Colors', 'User Flow Blueprints', 'Vector Asset Files']
    },
    {
      id: 'api',
      title: 'API Integration',
      desc: 'Server-side API bindings connecting payment aggregators, bulk SMS, AI models, and real-time network synchronizers.',
      icon: Cpu,
      features: ['Secured Backend Proxies', 'Error Catching Guards', 'JSON Verification schemas', 'Express v5 Middleware compatibility']
    },
    {
      id: 'bugfixing',
      title: 'Bug Fixing',
      desc: 'Fast resolution of client crashes, layout overlaps, database issues, or broken router hooks.',
      icon: Bug,
      features: ['Detailed Trace Inspections', 'Targeted Precision Edits', 'Clean Compilation Verification', 'No Stale Rendering Fixes']
    },
    {
      id: 'speed',
      title: 'Speed Optimization',
      desc: 'Accelerate sluggish loading. File minification, image WebP compression, lazy loading, and intelligent server cache layers.',
      icon: Zap,
      features: ['95+ PageSpeed Index', 'Optimized Font Packages', 'Reduced Network Chunks', 'CDN Delivery Setup']
    }
  ];

  // Price ranges categories requested by the user
  const priceCategories = [
    {
      groupName: 'Websites Portfolio',
      services: [
        { name: 'Starter Website', range: '50,000 – 120,000 UGX', desc: 'Sleek responsive landing web presence for startups' },
        { name: 'Business Website', range: '120,000 – 300,000 UGX', desc: 'Full custom product showcase or company profile web' },
        { name: 'E-commerce Storefront', range: '250,000 – 600,000 UGX', desc: 'Payment keys and direct WhatsApp customer checkout lines' },
        { name: 'SaaS Platform Portal', range: '500,000 – 2,000,000 UGX', desc: 'Secure custom cloud membership dashboards and databases' },
      ]
    },
    {
      groupName: 'Mobile Application Binaries',
      services: [
        { name: 'Basic App', range: '150,000 – 400,000 UGX', desc: 'Offline utilities, checklists or catalog display systems' },
        { name: 'Business App', range: '400,000 – 900,000 UGX', desc: 'Secure database integration and custom client portals' },
        { name: 'Advanced App', range: '900,000 – 3,000,000 UGX', desc: 'Complex systems, maps, and high-performance interactive tools' },
      ]
    },
    {
      groupName: 'Full-Stack Software SaaS Assemblies',
      services: [
        { name: 'Small SaaS Utility', range: '300,000 – 800,000 UGX', desc: 'Automated digital service or localized subscription tracker' },
        { name: 'Business SaaS System', range: '800,000 – 2,500,000 UGX', desc: 'Multi-user tenant environments with custom settings options' },
        { name: 'Full Platform Framework', range: '2,500,000 – 10,000,000 UGX', desc: 'Comprehensive enterprise-grade cloud systems and APIs' },
      ]
    }
  ];

  // Order click handler
  const handleOrderDev = (serviceName: string, priceRange: string) => {
    const settings = dbService.getSettings();
    const phone = settings.whatsappNumber || '256766051929';
    
    const message = `Hi PromoPulse Pro! I want to request a DEVELOPMENT SERVICE.

💻 SERVICE DETAILS:
• Service Name: ${serviceName}
• Target Price Range: ${priceRange}
• Scope: Customized Web & App Development

Please guide me on how to begin designing and discussing MTN/Airtel manual payment terms. Thanks!`;

    dbService.trackWhatsAppConversion();

    // Store order model as pending draft
    const newOrder = {
      id: `PP-DEV-${Date.now().toString().slice(-4)}`,
      userId: 'admin-user',
      adId: `dev-service-${serviceName.toLowerCase().replace(/\s+/g, '-')}`,
      adTitle: `Dev Service: ${serviceName}`,
      plan: 'vip' as any,
      adType: 'link' as any,
      duration: '30 Days',
      placement: 'Normal' as any,
      priceUgx: parseInt(priceRange.split('–')[0].replace(/\D/g, '')) || 50000,
      status: 'pending' as any,
      createdAt: new Date().toISOString()
    };
    dbService.saveOrder(newOrder);

    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="space-y-10">
      
      {/* Page Header */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center max-w-4xl mx-auto space-y-4 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.015] to-transparent pointer-events-none" />
        <div className="inline-flex items-center gap-1.5 bg-cyan-400/10 text-cyan-400 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-cyan-400/20 shadow-md">
          <Code size={12} className="animate-pulse" /> Custom Web & Mobile Solutions
        </div>
        <h3 className="text-3xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">🧭 Web & App Development</h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          High-performance full-stack web systems, responsive mobile applications, UI vector packs, and custom APIs built to accelerate conversion rates.
        </p>

        {/* Support details */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-mono text-slate-400 pt-3 border-t border-slate-800/80">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck size={14} /> Manually verified payment terms
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 text-cyan-400">
            <Flame size={14} /> Early growth starter rates in UGX
          </span>
        </div>

        {/* Tab switchers */}
        <div className="flex justify-center gap-3 pt-3">
          <button 
            onClick={() => setActiveTab('services')}
            className={`px-4 py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
              activeTab === 'services' 
                ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' 
                : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-300'
            }`}
          >
            💻 OUR SERVICES
          </button>
          <button 
            onClick={() => setActiveTab('pricing')}
            className={`px-4 py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
              activeTab === 'pricing' 
                ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' 
                : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-300'
            }`}
          >
            💰 PRICING PLANS (UGX)
          </button>
        </div>
      </div>

      {activeTab === 'services' && (
        <div className="space-y-8">
          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {devServices.map((service) => {
              const Icon = service.icon;
              return (
                <div 
                  key={service.id}
                  className="p-5 bg-gradient-to-b from-slate-900 to-slate-950/90 border border-slate-800/80 rounded-2xl hover:border-slate-700/60 transition-all flex flex-col justify-between gap-5 group shadow-lg"
                >
                  <div className="space-y-4">
                    {/* Header info */}
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/15 text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon size={18} />
                      </div>
                      <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest bg-slate-950/80 px-2.5 py-1 rounded-md border border-slate-800/60">
                        DEV-SUITE
                      </span>
                    </div>

                    {/* Text description */}
                    <div className="space-y-1.5">
                      <h4 className="text-[15px] font-sans font-extrabold text-slate-200 tracking-tight group-hover:text-white transition-colors">{service.title}</h4>
                      <p className="text-xs text-slate-400 font-sans leading-relaxed">{service.desc}</p>
                    </div>

                    {/* Features Specs bullet list */}
                    <ul className="space-y-1.5 border-t border-slate-850/40 pt-3">
                      {service.features.map((feat, index) => (
                        <li key={index} className="flex items-baseline gap-2 text-[10px] font-mono text-slate-400">
                          <span className="w-1 h-1 bg-cyan-400 rounded-full shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Order Button */}
                  <button
                    onClick={() => handleOrderDev(service.title, "Discuss Scope")}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-sans font-extrabold text-[11px] tracking-widest uppercase flex items-center justify-center gap-1.5 hover:-translate-y-0.5 transition-all shadow hover:shadow-cyan-500/10 cursor-pointer"
                  >
                    Assemble Scope <ArrowRight size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'pricing' && (
        <div className="space-y-10 max-w-5xl mx-auto">
          {priceCategories.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-4">
              <h4 className="text-sm font-mono font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2 border-l-2 border-cyan-500 pl-3">
                {cat.groupName}
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {cat.services.map((svc, sIdx) => (
                  <div 
                    key={sIdx}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-850/90 flex flex-col justify-between gap-4 hover:border-slate-800 transition-all shadow"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-sans font-extrabold text-slate-100">{svc.name}</span>
                        <span className="text-xs font-mono font-bold text-cyan-400 whitespace-nowrap bg-cyan-400/5 border border-cyan-400/10 px-2.5 py-1 rounded-lg shadow-sm">
                          {svc.range}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{svc.desc}</p>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleOrderDev(svc.name, svc.range)}
                        className="flex-1 py-2 text-[10px] font-bold font-mono uppercase bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-400 hover:-translate-y-0.5 transition-all cursor-pointer text-center"
                      >
                        Request Plan
                      </button>
                      <button 
                        onClick={() => handleOrderDev(svc.name + " inquiry", svc.range)}
                        className="px-3 py-2 text-[10px] font-bold font-mono uppercase bg-slate-950 border border-slate-800 text-slate-350 rounded-lg hover:text-white hover:bg-slate-900 transition-all cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 text-center text-xs text-slate-400 max-w-xl mx-auto">
            📌 <span className="font-bold text-slate-300">Note:</span> These are starter prices during early growth. More premium enterprise plans coming soon to PromoPulse!
          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState } from 'react';
import { HelpCircle, ChevronRight, ChevronDown } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      q: "How does PromoPulse Pro guarantee click conversion rates?",
      a: "Our directories are organically shared across dozens of focused WhatsApp interest clusters, high-growth movie download engines, localized Telegram tipster pools, and active digital bulletin boards. Because of this strategic local syndication, our cards map directly to localized high-converting consumers."
    },
    {
      q: "Which specific mobile money networks do you approve?",
      a: "For all manual checkouts, we permanently reconcile incoming transfers received through active MTN Uganda Mobile Money lines or Airtel Money lines. Direct payment details are distributed within our secure checkout forms."
    },
    {
      q: "What is your Standard SLA duration timeline to review payments?",
      a: "Our supervisors conduct manual verification audits continuously. Standard campaigns transition from draft order forms to active rotation lists in under 2 hours. VIP and Premium campaigns prioritize 1-hour fast SLA responses."
    },
    {
      q: "How can I trace click performance statistics?",
      a: "Each ad card automatically logs impressions (view events) and click counters as customers interact with directories. Detailed timeline plots and click-through-ratio (CTR) distributions are viewable inside your Optimizer dashboard."
    }
  ];

  const toggleIndex = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      
      {/* Page Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">FAQS ANSWER COMPENDIUM</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-101 tracking-tight leading-none">Frequently Asked Questions</h3>
          <p className="text-xs text-slate-400">Discover everything you need to know about standard campaign setup and billing rules.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center">
          <HelpCircle size={18} />
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index}
              className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden transition-all shadow"
            >
              {/* Question Trigger Header */}
              <button
                onClick={() => toggleIndex(index)}
                className="w-full p-5 flex items-center justify-between text-left font-sans font-extrabold text-xs sm:text-sm text-slate-205 select-none hover:bg-slate-950/20 transition-all cursor-pointer"
              >
                <span>{faq.q}</span>
                {isOpen ? <ChevronDown size={16} className="text-cyan-400" /> : <ChevronRight size={16} className="text-slate-500" />}
              </button>

              {/* Answer content (collapsible) */}
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs text-slate-400 leading-relaxed font-sans border-t border-slate-950/40 select-text">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}

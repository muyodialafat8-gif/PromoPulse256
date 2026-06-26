import React, { useState } from 'react';
import { Mail, Send, Check, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import { dbService } from '../services/db';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Placement campaign assistance');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [settings] = useState(() => dbService.getSettings());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    // Cache the message to demonstrate mock local persistence
    const contactMessages = JSON.parse(localStorage.getItem("promopulse_contact_messages") || "[]");
    contactMessages.push({
      id: "msg-" + Date.now(),
      email,
      topic,
      message,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem("promopulse_contact_messages", JSON.stringify(contactMessages));

    setEmail('');
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const handleSupportWhatsApp = () => {
    const rawPhone = settings?.whatsappNumber || '256766051929';
    const cleanPhone = rawPhone.replace(/\D/g, '');
    const phoneWithCountry = cleanPhone.startsWith('256') || cleanPhone.startsWith('+256')
      ? cleanPhone
      : '256' + (cleanPhone.startsWith('0') ? cleanPhone.slice(1) : cleanPhone);

    const text = encodeURIComponent("Hello PromoPulse Pro Support, I need some help with my ad campaign placements.");
    window.open(`https://wa.me/${phoneWithCountry}?text=${text}`, '_blank', 'noreferrer');
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      
      {/* Page Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between gap-4">
        <div className="space-y-1 text-left">
          <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-cyan-400">CONNECT WITH AGENTS</span>
          <h3 className="text-xl font-sans font-extrabold text-slate-100 tracking-tight leading-none">Support Desk</h3>
          <p className="text-xs text-slate-400">Connect with support specialists for manual verification, volume queries, or custom deals.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center shrink-0">
          <Mail size={18} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Contact form - Left */}
        <form onSubmit={handleSubmit} className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 shadow-lg">
          <h4 className="text-xs font-sans font-bold text-slate-200 border-b border-slate-800 pb-2 flex items-center justify-between">
            <span>LEAVE SUPPORT DESK TICKET</span>
            <span className="text-[9px] font-mono font-normal text-slate-500 uppercase">Avg Response: 15m</span>
          </h4>

          <div className="space-y-1 text-left">
            <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Your Contact Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E.g. manager@mycompany.com"
              className="w-full text-xs font-semibold text-slate-200 bg-slate-950 border border-slate-850 rounded-lg p-2.5 outline-none focus:border-cyan-500/50"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Ticket Topic</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full text-xs font-semibold text-slate-200 bg-slate-950 border border-slate-850 rounded-lg p-2.5 outline-none focus:border-cyan-500/50 cursor-pointer"
            >
              <option value="Placement campaign assistance">Placement campaign assistance</option>
              <option value="Billing & Mobile Money payout lookup">Billing & Mobile Money payout lookup</option>
              <option value="Enterprise customized banners">Enterprise agency deal queries</option>
              <option value="Technical/Integration bug report">Technical/Integration bug report</option>
            </select>
          </div>

          <div className="space-y-1 text-left">
            <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-sans">Message Detail Description</label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Please elaborate on your campaign or transactional difficulties..."
              className="w-full text-xs text-slate-200 bg-slate-950 border border-slate-850 rounded-lg p-2.5 outline-none resize-none leading-relaxed focus:border-cyan-500/50"
            />
          </div>

          {sent && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-[10.5px] font-semibold text-center flex items-center justify-center gap-1.5 animate-fade-in font-sans">
              <Check size={14} /> Message sent successfully! Support will respond shortly.
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow"
          >
            Send Ticket <Send size={12} />
          </button>
        </form>

        {/* Live chat blocks - Right */}
        <div className="space-y-4">
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3.5 shadow-xl text-xs font-sans leading-relaxed text-left">
            <div className="flex items-center justify-between border-b border-slate-850 pb-2">
              <h4 className="text-xs font-sans font-extrabold text-slate-200 flex items-center gap-1.5">
                <MessageSquare size={14} className="text-cyan-400" /> DIRECT SUPPORT HOTLINE
              </h4>
              <span className="flex items-center gap-1 text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/20">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> ONLINE NOW
              </span>
            </div>
            
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Need instant verification feedback to turn your promotional campaign live right away? Bypass ticketing queues and chat with our Kampala-based support admins directly on WhatsApp!
            </p>

            <div className="space-y-2 pt-1">
              <button
                onClick={handleSupportWhatsApp}
                className="w-full py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow shadow-emerald-500/10 hover:-translate-y-0.5"
              >
                <Phone size={14} /> Start Instant WhatsApp Chat
              </button>
              
              <div className="text-center">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">or dial: +256 766 051 929</span>
              </div>
            </div>

            <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10 flex items-start gap-2">
              <AlertCircle size={14} className="text-indigo-400 mt-0.5 shrink-0" />
              <p className="text-[10px] text-slate-400 font-sans leading-normal">
                Standard Support Hours represent 8:00 AM - 11:00 PM EAT. Responses via live channels are typically instant.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

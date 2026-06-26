import React, { useState } from 'react';
import { Mail, Send, Check, Sparkles, Shield, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ScrollReveal from './ScrollReveal';

// Custom colorful vibrant confetti palette matching PromoPulse slate/cyan theme
const CONFETTI_COLORS = [
  'bg-cyan-400',
  'bg-indigo-400',
  'bg-purple-400',
  'bg-emerald-400',
  'bg-amber-400',
  'bg-pink-400',
  'bg-sky-305',
  'bg-sky-400'
];

interface ConfettiPiece {
  id: number;
  color: string;
  size: number;
  initialX: number;
  targetX: number;
  targetY: number;
  delay: number;
  rotateEnd: number;
}

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');

    setTimeout(() => {
      try {
        // Retrieve existing subscriptions
        const existingString = localStorage.getItem('promopulse_newsletter');
        let subscriptions: string[] = [];
        if (existingString) {
          subscriptions = JSON.parse(existingString);
        }

        if (subscriptions.includes(email)) {
          setStatus('error');
          setErrorMessage('This email is already subscribed to PromoPulse Pro trends.');
          return;
        }

        // Save new subscriber
        subscriptions.unshift(email);
        localStorage.setItem('promopulse_newsletter', JSON.stringify(subscriptions));

        // Add event to security logs so admin can review registrations
        const secureLogs = (() => {
          const stored = localStorage.getItem("promopulse_security_logs");
          if (stored) {
            try { return JSON.parse(stored); } catch(ev) { return []; }
          }
          return [];
        })();
        
        secureLogs.unshift({
          id: "sec-news-" + Date.now(),
          event: "Newsletter Registration",
          status: "success",
          details: `New digital trends subscription finalized for ${email}`,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem("promopulse_security_logs", JSON.stringify(secureLogs));

        // Generate customized confetti pieces
        const pieces: ConfettiPiece[] = Array.from({ length: 45 }).map((_, i) => ({
          id: i,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          size: Math.random() * 8 + 6, // 6px - 14px size range
          initialX: (Math.random() - 0.5) * 40, 
          targetX: (Math.random() - 0.5) * 460, // Blast outward horizontally
          targetY: -Math.random() * 240 - 120, // Blast up dynamically
          delay: Math.random() * 0.15,
          rotateEnd: Math.random() * 1080 - 540,
        }));
        setConfetti(pieces);

        setStatus('success');
        setEmail('');
      } catch (err) {
        setStatus('error');
        setErrorMessage('Failed to save subscription. Please try again.');
      }
    }, 750);
  };

  return (
    <ScrollReveal delay={0.4}>
      <div className="relative rounded-3xl bg-gradient-to-tr from-slate-905 via-slate-900 to-[#0b1424] border border-slate-800 p-8 shadow-2xl overflow-hidden group">
        {/* Ambient absolute graphics */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/[0.02] rounded-full filter blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/[0.02] rounded-full filter blur-3xl pointer-events-none -ml-20 -mb-20" />

        {/* Confetti blast layer */}
        <AnimatePresence>
          {status === 'success' && confetti.length > 0 && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
              {confetti.map((piece) => (
                <motion.div
                  key={piece.id}
                  initial={{ 
                    opacity: 1, 
                    x: piece.initialX, 
                    y: 60, 
                    scale: 0, 
                    rotate: 0 
                  }}
                  animate={{ 
                    opacity: [1, 1, 0.8, 0],
                    scale: [0, 1.25, 1, 0.5],
                    x: [piece.initialX, piece.targetX * 0.5, piece.targetX],
                    y: [60, piece.targetY, piece.targetY + 160], // Parabolic gravity arc
                    rotate: piece.rotateEnd 
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ 
                    duration: 2.5, 
                    ease: [0.12, 0.85, 0.35, 1], 
                    delay: piece.delay 
                  }}
                  style={{
                    position: 'absolute',
                    left: '65%',
                    top: '40%',
                    width: piece.size,
                    height: piece.size,
                    borderRadius: piece.id % 3 === 0 ? '50%' : piece.id % 3 === 1 ? '50% 0 50% 0' : '2px', // circular, diamond leaf, or rectangular
                  }}
                  className={`${piece.color} shadow-[0_2px_10px_rgba(6,182,212,0.15)]`}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
          {/* Text instructions */}
          <div className="space-y-3 text-left max-w-md">
            <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-cyan-400 text-[10px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-md border border-cyan-500/15">
              <Sparkles size={11} className="animate-spin [animation-duration:12s]" /> PromoPulse Insights
            </div>
            <h4 className="text-xl font-extrabold text-slate-100 tracking-tight leading-none uppercase">
              Stay Ahead of Placement Trends
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Subscribe to PromoPulse Pro weekly dispatches to receive active traffic metrics, local Uganda marketing blueprints, conversion optimization tips, and priority notification on new high-yield advertising slots.
            </p>
          </div>

          {/* Input Form Fields */}
          <div className="w-full md:max-w-sm flex-shrink-0 relative z-10">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-2.5 text-center relative overflow-hidden"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20 shadow-md shadow-emerald-500/10">
                    <Check size={18} className="animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-slate-100 uppercase tracking-wide">Subscription Certified</h5>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      You've successfully subscribed. Blueprints and slot-opening bulletins will be dispatched directly to your inbox.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleSubscribe} 
                  className="space-y-3"
                  initial={false}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail size={15} />
                    </div>
                    <input
                      type="email"
                      required
                      disabled={status === 'loading'}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                      }}
                      placeholder="E.g. moses@gmail.com"
                      className="w-full text-xs font-mono text-slate-100 bg-slate-950/90 border border-slate-800 rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-cyan-500 placeholder-slate-600 transition-all shadow-inner focus:ring-1 focus:ring-cyan-500/20"
                    />
                  </div>

                  {status === 'error' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-[10px] font-mono text-left flex items-start gap-2"
                    >
                      <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-sans font-bold text-xs uppercase tracking-widest shadow shadow-cyan-500/10 flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <>
                        <span>Subscribing...</span>
                        <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      </>
                    ) : (
                      <>
                        <span>Get Blueprints</span>
                        <Send size={11.5} />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-slate-500 select-none">
                    <Shield size={10} />
                    <span>No spam. One-click instant unsubscribe anytime.</span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

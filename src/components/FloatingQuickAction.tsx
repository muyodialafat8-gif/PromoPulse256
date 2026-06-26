import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Code, Heart, MessageSquare, X, ChevronUp, Zap, HelpCircle, Layers } from 'lucide-react';
import { triggerWhatsAppInquiry } from '../services/whatsappConfig';

interface FloatingQuickActionProps {
  onNavigate: (route: string) => void;
}

export default function FloatingQuickAction({ onNavigate }: FloatingQuickActionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(20);
  const menuRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  // Check viewport width for responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Track scroll position to auto-minimize when scrolling down and shift near footer
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;

      // Auto-close open menu on scroll to prevent obstruction
      if (isOpen && Math.abs(currentScrollY - lastScrollY.current) > 10) {
        setIsOpen(false);
      }

      // Hide/minimize when scrolling down, expand when scrolling up
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setIsMinimized(true);
      } else {
        setIsMinimized(false);
      }

      // Smart collision spacing: dynamically shift upwards above the footer to prevent overlap
      const distanceToBottom = scrollHeight - currentScrollY - clientHeight;
      const footerThreshold = 180; // approximate footer trigger threshold
      if (distanceToBottom < footerThreshold) {
        setBottomOffset(footerThreshold - distanceToBottom + 20); // rise smoothly above the footer
      } else {
        setBottomOffset(20); // standard spacing
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleQuickInquiry = () => {
    triggerWhatsAppInquiry({
      inquiryType: 'general_contact',
      title: 'Quick Support General Inquiry',
      category: 'FAST HELP',
      priceUgx: 0,
      customDraftId: `PP-FLOAT-${Date.now().toString().slice(-4)}`,
      callToActionOverride: `Hi PromoPulse Pro! I opened the floating quick action menu and would like to proceed with general inquiries, ask about custom designs, or initiate a new campaign.`
    });
    setIsOpen(false);
  };

  const radialItems = [
    { 
      label: 'Boost Service', 
      icon: Zap, 
      color: 'bg-gradient-to-tr from-amber-500/80 to-yellow-500/80 hover:from-amber-400 hover:to-yellow-400',
      action: () => { onNavigate('boosting'); setIsOpen(false); } 
    },
    { 
      label: 'Order Design', 
      icon: Palette, 
      color: 'bg-gradient-to-tr from-pink-500/80 to-rose-500/80 hover:from-pink-400 hover:to-rose-400',
      action: () => { onNavigate('creative'); setIsOpen(false); } 
    },
    { 
      label: 'Rent Website', 
      icon: Code, 
      color: 'bg-gradient-to-tr from-emerald-500/80 to-teal-500/80 hover:from-emerald-400 hover:to-teal-400',
      action: () => { onNavigate('ideas-marketplace'); setIsOpen(false); } 
    },
    { 
      label: 'Buy Website', 
      icon: Layers, 
      color: 'bg-gradient-to-tr from-violet-500/80 to-purple-500/80 hover:from-violet-400 hover:to-purple-400',
      action: () => { onNavigate('ideas-marketplace'); setIsOpen(false); } 
    },
    { 
      label: 'Join Community', 
      icon: Heart, 
      color: 'bg-gradient-to-tr from-red-500/80 to-pink-500/80 hover:from-red-400 hover:to-pink-400',
      action: () => { onNavigate('community-impact'); setIsOpen(false); } 
    },
    { 
      label: 'Contact WhatsApp', 
      icon: MessageSquare, 
      color: 'bg-gradient-to-tr from-cyan-500/80 to-teal-500/80 hover:from-cyan-400 hover:to-teal-400',
      action: handleQuickInquiry 
    },
  ];

  // Distribute over a clean top-left quadrant arc from 180 (left) to 270 (up) degrees
  const getCoordinates = (index: number, total: number) => {
    const minAngle = 180;
    const maxAngle = 270;
    let angle = minAngle;
    if (total > 1) {
      angle = minAngle + (index * (maxAngle - minAngle)) / (total - 1);
    }
    const radians = (angle * Math.PI) / 180;
    // Shortened offset radius on mobile to prevent center-screen blockage
    const radius = isMobile ? 68 : 100;
    return {
      x: Math.cos(radians) * radius,
      y: Math.sin(radians) * radius,
    };
  };

  return (
    <div 
      ref={menuRef} 
      className="fixed z-[1050] font-sans transition-all duration-300"
      style={{ 
        bottom: `${bottomOffset}px`, 
        right: '20px' 
      }}
    >
      {/* Radial Expandable Submenu Options */}
      <AnimatePresence>
        {isOpen && (
          <div className="absolute inset-0 pointer-events-none">
            {radialItems.map((item, idx) => {
              const { x, y } = getCoordinates(idx, radialItems.length);
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: -45 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    x: x, 
                    y: y, 
                    rotate: 0,
                    transition: {
                      type: 'spring',
                      stiffness: 160,
                      damping: 15,
                      delay: idx * 0.03
                    }
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 0, 
                    x: 0, 
                    y: 0, 
                    rotate: -45,
                    transition: {
                      duration: 0.15,
                      delay: (radialItems.length - 1 - idx) * 0.02
                    }
                  }}
                  className="absolute pointer-events-auto"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div className="group relative flex items-center justify-center">
                    <button
                      onClick={item.action}
                      className={`w-[28px] h-[28px] md:w-[42px] md:h-[42px] ${item.color} text-slate-950 rounded-full flex items-center justify-center shadow-lg hover:scale-[1.12] active:scale-95 transition-transform duration-200 cursor-pointer border border-white/25`}
                    >
                      <Icon size={isMobile ? 11 : 16} />
                    </button>
                    
                    {/* Floating Hover Label (Hidden on mobile to optimize view state) */}
                    <div className="absolute right-12 md:right-14 bg-slate-950/95 text-white text-[9px] font-bold font-mono tracking-wider uppercase px-2 py-0.5 md:px-2.5 md:py-1 rounded-md border border-slate-850 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-xl hidden md:block">
                      {item.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Primary Circular Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        animate={isMinimized && !isOpen ? 'minimized' : 'expanded'}
        variants={{
          expanded: { scale: 1, opacity: 1 },
          minimized: { scale: isMobile ? 0.78 : 0.85, opacity: 0.75 }
        }}
        whileHover={{ scale: 1.06, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="w-[36px] h-[36px] md:w-[52px] md:h-[52px] bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-xl relative group border border-cyan-400/30 cursor-pointer"
      >
        {/* Softer premium ambient pulse glow using framer-motion */}
        <motion.span 
          className="absolute inset-0 bg-cyan-400/15 rounded-full blur-md pointer-events-none"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.12 }}
            >
              <X size={isMobile ? 14 : 20} />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.12 }}
              className="flex flex-col items-center justify-center"
            >
              <ChevronUp size={isMobile ? 16 : 22} className="animate-bounce" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

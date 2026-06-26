import React from 'react';
import { MessageSquareText } from 'lucide-react';
import { dbService } from '../services/db';

interface WhatsAppPromoButtonProps {
  customMessage?: string;
}

export function triggerWhatsAppPromo(options: {
  plan: string;
  adType: string;
  duration: string;
  placement: string;
}) {
  const settings = dbService.getSettings();
  const phone = settings.whatsappNumber || '256766051929';
  const text = `Hi, I want to request a promotion on PromoPulse Pro.
  
📋 CAMPAIGN SELECTION:
• Plan: ${options.plan.toUpperCase()}
• Ad Type: ${options.adType.toUpperCase()}
• Duration: ${options.duration}
• Placement: ${options.placement}

Please guide me through the manual checkout and verification process. Thanks!`;

  // Encode for URL safely
  const encodedText = encodeURIComponent(text);
  const waUrl = `https://wa.me/${phone}?text=${encodedText}`;
  
  // Track conversion in internal statistics
  dbService.trackWhatsAppConversion();
  
  // Redirect
  window.open(waUrl, '_blank');
}

export default function WhatsAppPromoButton({ customMessage }: WhatsAppPromoButtonProps) {
  const handleClick = () => {
    const settings = dbService.getSettings();
    const phone = settings.whatsappNumber || '256766051929';
    const text = customMessage || `Hi, I am looking to promote my business/link on PromoPulse Pro. Please guide me through current discounts and placements. Thank you!`;
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    
    dbService.trackWhatsAppConversion();
    window.open(waUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Contact Support via WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-lg shadow-emerald-600/30 hover:scale-105 transition-all flex items-center gap-2 group pointer-events-auto"
    >
      <MessageSquareText size={22} className="group-hover:rotate-6 transition-transform" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-sans font-bold text-xs whitespace-nowrap">
        Chat Support Live
      </span>
      {/* Decorative pulse border */}
      <span className="absolute inset-0 rounded-full border-2 border-emerald-500/40 animate-ping pointer-events-none" />
    </button>
  );
}

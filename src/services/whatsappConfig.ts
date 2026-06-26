import { dbService } from './db';
import { showToast } from '../utils/toastHelper';

/**
 * Standard configuration settings for all pre-filled WhatsApp communication channels.
 * Standardizes branding, pricing details, and data gathering format across PromoPulse Pro.
 */
export const WHATSAPP_BRAND_CONFIG = {
  appName: "PromoPulse Pro",
  appTagline: "Uganda's Leading Algorithmic Growth & Digital Ads Hub",
  supportContactFallback: "256766051929",
  defaultCurrency: "UGX",
  manualPaymentCallout: "Please guide me on how to fulfill manual payment via mobile finance channels (MTN Mobile Money / Airtel Money Uganda) to initiate my service dispatch.",
  signOff: "Thank you, looking forward to working together!"
};

/**
 * Supported Service Inquiry Types
 */
export type WhatsAppInquiryType =
  | 'promotion'
  | 'general_contact'
  | 'social_boosting'
  | 'creative_studio'
  | 'web_development'
  | 'product_store'
  | 'ideas_marketplace'
  | 'growth_hub'
  | 'community_impact';

/**
 * Generic interface describing data entries to build robust formatted WhatsApp blocks
 */
export interface WhatsAppMessagePayload {
  inquiryType: WhatsAppInquiryType;
  title?: string;
  category?: string;
  priceUgx?: number | string;
  details?: Record<string, string | number | undefined>;
  callToActionOverride?: string;
  customDraftType?: string;
  customDraftId?: string;
}

/**
 * Formats a clean, structural and professionally branded WhatsApp message
 * following central SaaS-style brand logic.
 */
export function formatWhatsAppMessage(payload: WhatsAppMessagePayload): string {
  const brand = WHATSAPP_BRAND_CONFIG;
  const sections: string[] = [];

  // 1. BRAND GREETING
  sections.push(`🚀 *Message from ${brand.appName} User*`);
  sections.push(`*${brand.appTagline}*\n`);

  // 2. MAIN CONTEXT INQUIRY
  const formattedInquiryType = payload.inquiryType
    .toUpperCase()
    .replace('_', ' ');
  
  sections.push(`📢 *INQUIRY:* ${formattedInquiryType}`);
  if (payload.title) {
    sections.push(`🎯 *ITEM/SERVICE:* ${payload.title}`);
  }
  if (payload.category) {
    sections.push(`📁 *CATEGORY:* ${payload.category}`);
  }
  if (payload.priceUgx !== undefined) {
    const formattedPrice = typeof payload.priceUgx === 'number' 
      ? `${payload.priceUgx.toLocaleString()} ${brand.defaultCurrency}` 
      : `${payload.priceUgx} ${brand.defaultCurrency}`;
    sections.push(`💵 *ESTIMATED COST:* ${formattedPrice}`);
  }

  sections.push(''); // spacing line

  // 3. SERVICE-SPECIFIC PAYLOAD DETAILS
  if (payload.details && Object.keys(payload.details).length > 0) {
    sections.push(`📝 *SERVICE SPECIFICATIONS:*`);
    Object.entries(payload.details).forEach(([key, value]) => {
      if (value !== undefined) {
        // Humanize keys (e.g. "targetLink" -> "Target Link")
        const humanKey = key
          .replace(/([A-Z])/g, ' $1')
          .replace(/^./, (str) => str.toUpperCase());
        sections.push(`• ${humanKey}: ${value}`);
      }
    });
    sections.push(''); // spacing line
  }

  // 4. CALL TO ACTION & BRANDED SIGN-OFF
  const ctaText = payload.callToActionOverride || brand.manualPaymentCallout;
  sections.push(`💬 *ACTION REQUESTED:*`);
  sections.push(ctaText);
  sections.push(`\n✨ _${brand.signOff}_`);

  return sections.join('\n');
}

/**
 * Main dispatcher to compile, track statistics, register order/ticket draft in DB,
 * and trigger the WhatsApp browser redirect.
 */
export function triggerWhatsAppInquiry(payload: WhatsAppMessagePayload): void {
  // 1. Compile the message
  const compiledMessage = formatWhatsAppMessage(payload);

  // 2. Track WhatsApp Conversion Click in Database Analytics
  dbService.trackWhatsAppConversion();

  // 3. Register Order/Ticket draft inside Local Storage if appropriate
  let draftPrice = 0;
  if (typeof payload.priceUgx === 'number') {
    draftPrice = payload.priceUgx;
  } else if (typeof payload.priceUgx === 'string') {
    draftPrice = parseInt(payload.priceUgx.replace(/[^0-9]/g, '')) || 0;
  }

  const draftId = payload.customDraftId || `PP-${payload.inquiryType.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-4)}`;
  const draftTitle = payload.title || `Inquiry: ${payload.inquiryType.toUpperCase()}`;

  const tempOrder = {
    id: draftId,
    userId: 'admin-user',
    adId: payload.customDraftId || `inq-${Date.now()}`,
    adTitle: `[Inquiry Hub] ${draftTitle}`,
    plan: 'basic' as any,
    adType: 'link' as any,
    duration: 'One-Time/Ongoing',
    placement: 'Normal' as any,
    priceUgx: draftPrice,
    status: 'pending' as any,
    createdAt: new Date().toISOString()
  };
  
  dbService.saveOrder(tempOrder);

  // Show Toast
  showToast("Processing request... Redirecting to WhatsApp...");

  // 4. Safely Open WhatsApp Redirection Link
  const settings = dbService.getSettings();
  const targetPhone = settings.whatsappNumber || WHATSAPP_BRAND_CONFIG.supportContactFallback;
  const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(compiledMessage)}`;
  
  window.open(waUrl, '_blank');
}

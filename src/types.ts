export type AdType = 'image' | 'video' | 'text' | 'link';
export type AdPlan = 'basic' | 'growth' | 'premium' | 'vip';
export type AdStatus = 'pending' | 'active' | 'completed' | 'expired';

export interface Ad {
  id: string;
  title: string;
  type: AdType;
  description: string;
  url: string;
  mediaUrl?: string; // Image or video URL
  clicks: number;
  views: number;
  isFeatured: boolean;
  isVIP: boolean;
  plan: AdPlan;
  status: AdStatus;
  category: string;
  duration: string; // 1 Day, 3 Days, 7 Days, 30 Days
  placement: string;
  priceUgx: number;
  contactPhone: string;
  createdAt: string;
  userId: string;
  sponsorName?: string;
  startDate?: string;
  endDate?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  readTime: string;
  category: string;
  likes: number;
  imageUrl?: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
  plan: AdPlan | 'none';
  totalReferrals: number;
  bonusEarnedUgx: number;
  discountCreditsUgx: number;
  isBanned: boolean;
  joinedAt: string;
}

export interface Order {
  id: string;
  userId: string;
  adId: string;
  adTitle: string;
  plan: AdPlan;
  adType: AdType;
  duration: string;
  placement: string;
  priceUgx: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  transactionId?: string;
  proofScreenshot?: string; // base64 string or mock image url
  createdAt: string;
}

export interface Referral {
  id: string;
  referrerId: string;
  referrerEmail: string;
  invitedEmail: string;
  status: 'pending' | 'joined' | 'rewarded';
  bonusEarnedUgx: number;
  createdAt: string;
}

export interface SystemSettings {
  firebaseCloudMode: boolean;
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  whatsappNumber: string;
  referralRewardUgx: number;
  viewsMultiplier: number; // for demo views amplification
  heroHeadline?: string;
  heroDesc?: string;
  heroCta1?: string;
  heroHash1?: string;
  showRotator?: boolean;
  showTestimonials?: boolean;
  showFaqs?: boolean;
  showPortfolio?: boolean;
  trustTagline?: string;
  aboutText?: string;
  contactText?: string;
  announcementActive?: boolean;
  announcementTitle?: string;
  announcementMessage?: string;
  announcementStyle?: 'primary' | 'danger' | 'success' | 'warning';
  announcementButtonText?: string;
  announcementButtonHash?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'offer' | 'approval' | 'expiry' | 'vip' | 'general';
  read: boolean;
  createdAt: string;
}

export interface AnalyticsSummary {
  pageVisits: number;
  clicksCount: number;
  whatsappConversions: number;
  revenueUgx: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  type: 'website' | 'app' | 'template' | 'saas-kit';
  priceRange: string; // Range e.g. "80,000 – 250,000 UGX"
  demoUrl?: string;
  isFeatured: boolean;
  createdAt: string;
}

export interface PosterProduct {
  id: string;
  image: string;
  title: string;
  description: string;
  priceUgx: number;
  status: 'Available' | 'Trending' | 'Premium' | 'Customizable';
  badge?: 'Trending' | 'Premium' | 'New' | '';
  createdAt: string;
}

export interface Idea {
  id: string;
  title: string;
  category: 'startup' | 'app-concept' | 'business-system';
  description: string;
  priceOnly: string; // price for Idea only e.g., "20,000 – 50,000"
  priceUi: string; // price for Idea + UI e.g., "50,000 – 150,000"
  priceFull: string; // price for Full concept e.g., "150,000 – 500,000"
  isFeatured: boolean;
  createdAt: string;
}

export interface GrowthPack {
  id: string;
  title: string;
  category: 'setup' | 'growth' | 'ideas' | 'packs' | 'earnings';
  description: string;
  features: string[]; // bullet subitems e.g. ["WhatsApp Business help"]
  priceUpgradeUgx: number; 
  priceVipUgx: number;
  isBestSeller: boolean;
  createdAt: string;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  category: 'Motivation' | 'Business' | 'Success' | 'Life' | 'Leadership' | 'Discipline';
  likes: number;
  isFeatured: boolean;
  isTrending: boolean;
  createdAt: string;
}

export interface BoostingPackage {
  id: string;
  name: 'Starter' | 'Growth' | 'Premium' | 'VIP';
  amount: number;
  priceUgx: number;
}

export interface BoostingServiceType {
  id: string;
  name: string; // e.g., "Followers", "Likes", "Views"
  isEnabled: boolean;
  packages: BoostingPackage[];
  customEnabled: boolean;
  customMinAmount: number;
  customPricePerUnit: number;
}

export interface BoostingPlatform {
  id: string; // e.g., "tiktok", "instagram"
  name: string; // e.g., "TikTok"
  icon: string; // e.g., "🎵", "📸"
  isEnabled: boolean;
  services: BoostingServiceType[];
}

export interface BoostingComboPack {
  id: string;
  title: string;
  platformId: string;
  description: string;
  items: string[]; // e.g., ["500 Followers", "2,000 Likes"]
  priceUgx: number;
  isPremium: boolean;
  isFeatured: boolean;
  isHotDeal: boolean;
  isEnabled: boolean;
}





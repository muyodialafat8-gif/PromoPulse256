import { Ad, BlogPost, User, Order, Referral, SystemSettings, AppNotification, AnalyticsSummary, Product, Idea, GrowthPack, PosterProduct, Quote, BoostingPlatform, BoostingComboPack } from '../types';
import { DEFAULT_BOOSTING_PLATFORMS, DEFAULT_BOOSTING_COMBOS } from './defaultBoosting';

const DEFAULT_GROWTH_PACKS: GrowthPack[] = [];

// Web search isn't strictly needed for this robust local wrapper. Let's make it fully dynamic.
// To bypass compilation issues if Firebase fails, we can dynamically load/import or wrap Firebase SDK safely.
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, setDoc, getDoc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';

// Default mock data to seed when empty
const DEFAULT_SETTINGS: SystemSettings = {
  firebaseCloudMode: false,
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  whatsappNumber: "256766051929",
  referralRewardUgx: 500,
  viewsMultiplier: 1.2,
  heroHeadline: "Amplify Your Reach",
  heroDesc: "PromoPulse Pro is a growing digital agency offering affordable ads, boosting, design, and development services. Get visible, amplify your reach instantly, and generate real income.",
  heroCta1: "Get Visible",
  heroHash1: "#/advertise",
  showRotator: true,
  showTestimonials: true,
  showFaqs: true,
  showPortfolio: true,
  trustTagline: "Uganda's Reliable Growth Hub",
  aboutText: "We operate high throughput promotion algorithms focused on localized East African sub-segments inside Kampala.",
  contactText: "Kampala Road Mall, Building 2, Room 4",
  announcementActive: true,
  announcementTitle: "UGANDA 2026 DIGITAL PLACEMENT BONUS",
  announcementMessage: "Receive 5,000 UGX instant discount credits on your first VIP top-header banner rotation today!",
  announcementStyle: "primary",
  announcementButtonText: "Claim Spot",
  announcementButtonHash: "#/services",
};

const DEFAULT_BLOGS: BlogPost[] = [];

const DEFAULT_ADS: Ad[] = [];

const DEFAULT_USERS: User[] = [];

const DEFAULT_ORDERS: Order[] = [];

const DEFAULT_REFERRALS: Referral[] = [];

const DEFAULT_NOTIFICATIONS: AppNotification[] = [];

const DEFAULT_PRODUCTS: Product[] = [];

export const DEFAULT_POSTER_PRODUCTS: PosterProduct[] = [];

const DEFAULT_IDEAS: Idea[] = [];

// Local JSON Storage Helpers
const getLocal = <T>(key: string, fallback: T): T => {
  const data = localStorage.getItem(key);
  if (!data) return fallback;
  try {
    return JSON.parse(data) as T;
  } catch (e) {
    return fallback;
  }
};

const setLocal = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Initialize LocalStorage with seeds if empty
export const initializeDataStore = (): void => {
  if (!localStorage.getItem("promopulse_settings")) {
    setLocal("promopulse_settings", DEFAULT_SETTINGS);
  }
  if (!localStorage.getItem("promopulse_ads")) {
    setLocal("promopulse_ads", DEFAULT_ADS);
  } else {
    try {
      const existing = localStorage.getItem("promopulse_ads");
      if (existing) {
        const parsed = JSON.parse(existing);
        if (Array.isArray(parsed)) {
          const filtered = parsed.filter((ad: any) => ad && !['ad-1', 'ad-2', 'ad-3', 'ad-4'].includes(ad.id));
          if (filtered.length !== parsed.length) {
            setLocal("promopulse_ads", filtered);
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
  }
  if (!localStorage.getItem("promopulse_blogs")) {
    setLocal("promopulse_blogs", DEFAULT_BLOGS);
  }
  if (!localStorage.getItem("promopulse_users")) {
    setLocal("promopulse_users", DEFAULT_USERS);
  }
  if (!localStorage.getItem("promopulse_orders")) {
    setLocal("promopulse_orders", DEFAULT_ORDERS);
  }
  if (!localStorage.getItem("promopulse_referrals")) {
    setLocal("promopulse_referrals", DEFAULT_REFERRALS);
  }
  if (!localStorage.getItem("promopulse_notifications")) {
    setLocal("promopulse_notifications", DEFAULT_NOTIFICATIONS);
  }
  if (!localStorage.getItem("promopulse_analytics")) {
    const defaultStats: AnalyticsSummary = {
      pageVisits: 14205,
      clicksCount: 2970,
      whatsappConversions: 843,
      revenueUgx: 18000
    };
    setLocal("promopulse_analytics", defaultStats);
  }
  if (!localStorage.getItem("promopulse_products")) {
    setLocal("promopulse_products", DEFAULT_PRODUCTS);
  }
  if (!localStorage.getItem("promopulse_ideas")) {
    setLocal("promopulse_ideas", DEFAULT_IDEAS);
  }
  if (!localStorage.getItem("promopulse_growth_packs")) {
    setLocal("promopulse_growth_packs", DEFAULT_GROWTH_PACKS);
  }
  if (!localStorage.getItem("promopulse_boosting_platforms")) {
    setLocal("promopulse_boosting_platforms", DEFAULT_BOOSTING_PLATFORMS);
  }
  if (!localStorage.getItem("promopulse_boosting_combos")) {
    setLocal("promopulse_boosting_combos", DEFAULT_BOOSTING_COMBOS);
  }
};

// Auto boot on import
initializeDataStore();

// Try to initialize Firebase app dynamically for Cloud Mode
const getFirebaseDB = () => {
  const settings = getLocal<SystemSettings>("promopulse_settings", DEFAULT_SETTINGS);
  if (!settings.firebaseCloudMode || !settings.apiKey) return null;
  try {
    const firebaseConfig = {
      apiKey: settings.apiKey,
      authDomain: settings.authDomain,
      projectId: settings.projectId,
      storageBucket: settings.storageBucket,
      messagingSenderId: settings.messagingSenderId,
      appId: settings.appId,
    };
    const apps = getApps();
    const app = apps.length === 0 ? initializeApp(firebaseConfig) : getApp();
    return getFirestore(app);
  } catch (e) {
    console.warn("Firebase Dynamic Initialization delayed/failed:", e);
    return null;
  }
};

// Database Service Interface
export const dbService = {
  // Current mode status
  isCloudMode(): boolean {
    const settings = getLocal<SystemSettings>("promopulse_settings", DEFAULT_SETTINGS);
    return settings.firebaseCloudMode && !!settings.apiKey;
  },

  // System Settings Actions
  getSettings(): SystemSettings {
    const loaded = getLocal<SystemSettings>("promopulse_settings", DEFAULT_SETTINGS);
    const settings = { ...DEFAULT_SETTINGS, ...loaded };
    if (settings.whatsappNumber) {
      // Normalize any whatsappNumber starting with '0' or matching '0766051929'
      let num = settings.whatsappNumber.trim().replace(/\s+/g, '');
      if (num.startsWith('0')) {
        num = '256' + num.substring(1);
      }
      if (num === '766051929') {
        num = '256766051929';
      }
      settings.whatsappNumber = num;
    }
    return settings;
  },

  saveSettings(settings: SystemSettings) {
    setLocal("promopulse_settings", settings);
    // Trigger window storage event to re-evaluate cloud connections
    window.dispatchEvent(new Event('storage'));
  },

  // Ads Api
  async getAds(): Promise<Ad[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const colRef = collection(fStore, 'ads');
        const querySnapshot = await getDocs(colRef);
        const adsList: Ad[] = [];
        querySnapshot.forEach((doc) => {
          adsList.push({ id: doc.id, ...doc.data() } as Ad);
        });
        if (adsList.length > 0) return adsList;
      } catch (err) {
        console.error("Firebase fetch ads error, falling back to LocalStorage:", err);
      }
    }
    return getLocal<Ad[]>("promopulse_ads", DEFAULT_ADS);
  },

  async saveAd(ad: Ad): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'ads', ad.id), ad);
      } catch (err) {
        console.error("Firebase save ad error, falling back to Local:", err);
      }
    }
    const list = getLocal<Ad[]>("promopulse_ads", DEFAULT_ADS);
    const existingIndex = list.findIndex(a => a.id === ad.id);
    if (existingIndex > -1) {
      list[existingIndex] = ad;
    } else {
      list.unshift(ad);
    }
    setLocal("promopulse_ads", list);
  },

  async deleteAd(adId: string): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await deleteDoc(doc(fStore, 'ads', adId));
      } catch (err) {
        console.error("Firebase delete error, falling back:", err);
      }
    }
    const list = getLocal<Ad[]>("promopulse_ads", DEFAULT_ADS);
    setLocal("promopulse_ads", list.filter(a => a.id !== adId));
  },

  trackAdView(adId: string) {
    const list = getLocal<Ad[]>("promopulse_ads", DEFAULT_ADS);
    const updated = list.map(ad => ad.id === adId ? { ...ad, views: ad.views + 1 } : ad);
    setLocal("promopulse_ads", updated);

    // Increment overall analytics
    const stats = getLocal<AnalyticsSummary>("promopulse_analytics", { pageVisits: 14205, clicksCount: 2970, whatsappConversions: 843, revenueUgx: 18000 });
    stats.pageVisits += 1;
    setLocal("promopulse_analytics", stats);
  },

  trackAdClick(adId: string) {
    const list = getLocal<Ad[]>("promopulse_ads", DEFAULT_ADS);
    const updated = list.map(ad => ad.id === adId ? { ...ad, clicks: ad.clicks + 1 } : ad);
    setLocal("promopulse_ads", updated);

    // Increment overall click analytics
    const stats = getLocal<AnalyticsSummary>("promopulse_analytics", { pageVisits: 14205, clicksCount: 2970, whatsappConversions: 843, revenueUgx: 18000 });
    stats.clicksCount += 1;
    setLocal("promopulse_analytics", stats);
  },

  trackWhatsAppConversion() {
    const stats = getLocal<AnalyticsSummary>("promopulse_analytics", { pageVisits: 14205, clicksCount: 2970, whatsappConversions: 843, revenueUgx: 18000 });
    stats.whatsappConversions += 1;
    setLocal("promopulse_analytics", stats);
  },

  trackPageVisit() {
    const stats = getLocal<AnalyticsSummary>("promopulse_analytics", { pageVisits: 14205, clicksCount: 2970, whatsappConversions: 843, revenueUgx: 18000 });
    stats.pageVisits += 1;
    setLocal("promopulse_analytics", stats);
  },

  // Blogs Api
  async getBlogs(): Promise<BlogPost[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'blogs'));
        const list: BlogPost[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as BlogPost);
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.error("Firebase blogs query error, falling back:", e);
      }
    }
    return getLocal<BlogPost[]>("promopulse_blogs", DEFAULT_BLOGS);
  },

  async saveBlog(post: BlogPost): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'blogs', post.id), post);
      } catch (err) {
        console.error("Firebase save blog error:", err);
      }
    }
    const list = getLocal<BlogPost[]>("promopulse_blogs", DEFAULT_BLOGS);
    const existingIndex = list.findIndex(p => p.id === post.id);
    if (existingIndex > -1) {
      list[existingIndex] = post;
    } else {
      list.unshift(post);
    }
    setLocal("promopulse_blogs", list);
  },

  async deleteBlog(id: string): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await deleteDoc(doc(fStore, 'blogs', id));
      } catch (e) {
        console.error(e);
      }
    }
    const list = getLocal<BlogPost[]>("promopulse_blogs", DEFAULT_BLOGS);
    setLocal("promopulse_blogs", list.filter(b => b.id !== id));
  },

  // Users Api
  async getUsers(): Promise<User[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'users'));
        const list: User[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as User);
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.error(e);
      }
    }
    return getLocal<User[]>("promopulse_users", DEFAULT_USERS);
  },

  async saveUser(user: User): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'users', user.id), user);
      } catch (e) {
        console.error(e);
      }
    }
    const list = getLocal<User[]>("promopulse_users", DEFAULT_USERS);
    const index = list.findIndex(u => u.id === user.id);
    if (index > -1) {
      list[index] = user;
    } else {
      list.push(user);
    }
    setLocal("promopulse_users", list);
  },

  // Orders Api
  async getOrders(): Promise<Order[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'orders'));
        const list: Order[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Order);
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.error(e);
      }
    }
    return getLocal<Order[]>("promopulse_orders", DEFAULT_ORDERS);
  },

  async saveOrder(order: Order): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'orders', order.id), order);
      } catch (e) {
        console.error(e);
      }
    }
    const list = getLocal<Order[]>("promopulse_orders", DEFAULT_ORDERS);
    const index = list.findIndex(o => o.id === order.id);
    if (index > -1) {
      list[index] = order;
    } else {
      list.unshift(order);
    }
    setLocal("promopulse_orders", list);

    // If order gets approved, increase revenue tracker statistics!
    if (order.status === 'approved') {
      const stats = getLocal<AnalyticsSummary>("promopulse_analytics", { pageVisits: 14205, clicksCount: 2970, whatsappConversions: 843, revenueUgx: 18000 });
      stats.revenueUgx += order.priceUgx;
      setLocal("promopulse_analytics", stats);
    }
  },

  // Referrals Api
  async getReferrals(): Promise<Referral[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'referrals'));
        const list: Referral[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Referral);
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.error(e);
      }
    }
    return getLocal<Referral[]>("promopulse_referrals", DEFAULT_REFERRALS);
  },

  async saveReferral(referral: Referral): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'referrals', referral.id), referral);
      } catch (e) {
        console.error(e);
      }
    }
    const list = getLocal<Referral[]>("promopulse_referrals", DEFAULT_REFERRALS);
    list.unshift(referral);
    setLocal("promopulse_referrals", list);
  },

  // Notifications Api
  async getNotifications(): Promise<AppNotification[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'notifications'));
        const list: AppNotification[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as AppNotification);
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.error(e);
      }
    }
    return getLocal<AppNotification[]>("promopulse_notifications", DEFAULT_NOTIFICATIONS);
  },

  async saveNotification(notif: AppNotification): Promise<void> {
    const list = getLocal<AppNotification[]>("promopulse_notifications", DEFAULT_NOTIFICATIONS);
    list.unshift(notif);
    setLocal("promopulse_notifications", list);
  },

  markNotificationsAsRead() {
    const list = getLocal<AppNotification[]>("promopulse_notifications", DEFAULT_NOTIFICATIONS);
    const updated = list.map(n => ({ ...n, read: true }));
    setLocal("promopulse_notifications", updated);
  },

  // Overall Performance Statistics
  getAnalytics(): AnalyticsSummary {
    return getLocal<AnalyticsSummary>("promopulse_analytics", {
      pageVisits: 14205,
      clicksCount: 2970,
      whatsappConversions: 843,
      revenueUgx: 18000
    });
  },

  // Products Api
  async getProducts(): Promise<Product[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'products'));
        const list: Product[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Product);
        });
        if (list.length > 0) return list;
      } catch (err) {
        console.error("Firebase getProducts error, falling back to LocalStorage:", err);
      }
    }
    return getLocal<Product[]>("promopulse_products", DEFAULT_PRODUCTS);
  },

  async saveProduct(product: Product): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'products', product.id), product);
      } catch (err) {
        console.error("Firebase saveProduct error, falling back to LocalStorage:", err);
      }
    }
    const list = getLocal<Product[]>("promopulse_products", DEFAULT_PRODUCTS);
    const existingIndex = list.findIndex(p => p.id === product.id);
    if (existingIndex > -1) {
      list[existingIndex] = product;
    } else {
      list.unshift(product);
    }
    setLocal("promopulse_products", list);
  },

  async deleteProduct(id: string): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await deleteDoc(doc(fStore, 'products', id));
      } catch (err) {
        console.error("Firebase deleteProduct error, falling back:", err);
      }
    }
    const list = getLocal<Product[]>("promopulse_products", DEFAULT_PRODUCTS);
    setLocal("promopulse_products", list.filter(p => p.id !== id));
  },

  // Poster Products Api
  async getPosters(): Promise<PosterProduct[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'posters'));
        const list: PosterProduct[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as PosterProduct);
        });
        if (list.length > 0) return list;
      } catch (err) {
        console.error("Firebase getPosters error, falling back to LocalStorage:", err);
      }
    }
    return getLocal<PosterProduct[]>("promopulse_posters", DEFAULT_POSTER_PRODUCTS);
  },

  async savePoster(poster: PosterProduct): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'posters', poster.id), poster);
      } catch (err) {
        console.error("Firebase savePoster error, falling back to LocalStorage:", err);
      }
    }
    const list = getLocal<PosterProduct[]>("promopulse_posters", DEFAULT_POSTER_PRODUCTS);
    const existingIndex = list.findIndex(p => p.id === poster.id);
    if (existingIndex > -1) {
      list[existingIndex] = poster;
    } else {
      list.unshift(poster);
    }
    setLocal("promopulse_posters", list);
  },

  async deletePoster(id: string): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await deleteDoc(doc(fStore, 'posters', id));
      } catch (err) {
        console.error("Firebase deletePoster error, falling back:", err);
      }
    }
    const list = getLocal<PosterProduct[]>("promopulse_posters", DEFAULT_POSTER_PRODUCTS);
    setLocal("promopulse_posters", list.filter(p => p.id !== id));
  },

  // Ideas Api
  async getIdeas(): Promise<Idea[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'ideas'));
        const list: Idea[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Idea);
        });
        if (list.length > 0) return list;
      } catch (err) {
        console.error("Firebase getIdeas error, falling back:", err);
      }
    }
    return getLocal<Idea[]>("promopulse_ideas", DEFAULT_IDEAS);
  },

  async saveIdea(idea: Idea): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'ideas', idea.id), idea);
      } catch (err) {
        console.error("Firebase saveIdea error:", err);
      }
    }
    const list = getLocal<Idea[]>("promopulse_ideas", DEFAULT_IDEAS);
    const existingIndex = list.findIndex(i => i.id === idea.id);
    if (existingIndex > -1) {
      list[existingIndex] = idea;
    } else {
      list.unshift(idea);
    }
    setLocal("promopulse_ideas", list);
  },

  async deleteIdea(id: string): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await deleteDoc(doc(fStore, 'ideas', id));
      } catch (err) {
        console.error("Firebase deleteIdea error:", err);
      }
    }
    const list = getLocal<Idea[]>("promopulse_ideas", DEFAULT_IDEAS);
    setLocal("promopulse_ideas", list.filter(i => i.id !== id));
  },

  // Growth Packs Api
  async getGrowthPacks(): Promise<GrowthPack[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'growth_packs'));
        const list: GrowthPack[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as GrowthPack);
        });
        if (list.length > 0) return list;
      } catch (err) {
        console.error("Firebase getGrowthPacks error, falling back:", err);
      }
    }
    return getLocal<GrowthPack[]>("promopulse_growth_packs", DEFAULT_GROWTH_PACKS);
  },

  async saveGrowthPack(pack: GrowthPack): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'growth_packs', pack.id), pack);
      } catch (err) {
        console.error("Firebase saveGrowthPack error:", err);
      }
    }
    const list = getLocal<GrowthPack[]>("promopulse_growth_packs", DEFAULT_GROWTH_PACKS);
    const existingIndex = list.findIndex(p => p.id === pack.id);
    if (existingIndex > -1) {
      list[existingIndex] = pack;
    } else {
      list.unshift(pack);
    }
    setLocal("promopulse_growth_packs", list);
  },

  async deleteGrowthPack(id: string): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await deleteDoc(doc(fStore, 'growth_packs', id));
      } catch (err) {
        console.error("Firebase deleteGrowthPack error:", err);
      }
    }
    const list = getLocal<GrowthPack[]>("promopulse_growth_packs", DEFAULT_GROWTH_PACKS);
    setLocal("promopulse_growth_packs", list.filter(p => p.id !== id));
  },

  // Quotes Api
  async getQuotes(): Promise<Quote[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'quotes'));
        const list: Quote[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as Quote);
        });
        if (list.length > 0) return list;
      } catch (err) {
        console.error("Firebase getQuotes error, falling back:", err);
      }
    }
    return getLocal<Quote[]>("promopulse_quotes", DEFAULT_QUOTES);
  },

  async saveQuote(quote: Quote): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await setDoc(doc(fStore, 'quotes', quote.id), quote);
      } catch (err) {
        console.error("Firebase saveQuote error:", err);
      }
    }
    const list = getLocal<Quote[]>("promopulse_quotes", DEFAULT_QUOTES);
    const existingIndex = list.findIndex(q => q.id === quote.id);
    if (existingIndex > -1) {
      list[existingIndex] = quote;
    } else {
      list.unshift(quote);
    }
    setLocal("promopulse_quotes", list);
  },

  async deleteQuote(id: string): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        await deleteDoc(doc(fStore, 'quotes', id));
      } catch (err) {
        console.error("Firebase deleteQuote error:", err);
      }
    }
    const list = getLocal<Quote[]>("promopulse_quotes", DEFAULT_QUOTES);
    setLocal("promopulse_quotes", list.filter(q => q.id !== id));
  },

  async likeQuote(id: string): Promise<number> {
    const list = getLocal<Quote[]>("promopulse_quotes", DEFAULT_QUOTES);
    let newLikes = 0;
    const updated = list.map(q => {
      if (q.id === id) {
        newLikes = q.likes + 1;
        const u = { ...q, likes: newLikes };
        // Save to firebase if enabled
        const fStore = getFirebaseDB();
        if (fStore) {
          setDoc(doc(fStore, 'quotes', id), u).catch(err => console.error("Firebase like error:", err));
        }
        return u;
      }
      return q;
    });
    setLocal("promopulse_quotes", updated);
    return newLikes;
  },

  async getBoostingPlatforms(): Promise<BoostingPlatform[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'boosting_platforms'));
        const list: BoostingPlatform[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as BoostingPlatform);
        });
        if (list.length > 0) return list;
      } catch (err) {
        console.error("Firebase getBoostingPlatforms error, falling back:", err);
      }
    }
    return getLocal<BoostingPlatform[]>("promopulse_boosting_platforms", DEFAULT_BOOSTING_PLATFORMS);
  },

  async saveBoostingPlatforms(platforms: BoostingPlatform[]): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        for (const p of platforms) {
          await setDoc(doc(fStore, 'boosting_platforms', p.id), p);
        }
      } catch (err) {
        console.error("Firebase saveBoostingPlatforms error:", err);
      }
    }
    setLocal("promopulse_boosting_platforms", platforms);
  },

  async getBoostingCombos(): Promise<BoostingComboPack[]> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        const querySnapshot = await getDocs(collection(fStore, 'boosting_combos'));
        const list: BoostingComboPack[] = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() } as BoostingComboPack);
        });
        if (list.length > 0) return list;
      } catch (err) {
        console.error("Firebase getBoostingCombos error, falling back:", err);
      }
    }
    return getLocal<BoostingComboPack[]>("promopulse_boosting_combos", DEFAULT_BOOSTING_COMBOS);
  },

  async saveBoostingCombos(combos: BoostingComboPack[]): Promise<void> {
    const fStore = getFirebaseDB();
    if (fStore) {
      try {
        for (const c of combos) {
          await setDoc(doc(fStore, 'boosting_combos', c.id), c);
        }
      } catch (err) {
        console.error("Firebase saveBoostingCombos error:", err);
      }
    }
    setLocal("promopulse_boosting_combos", combos);
  }
};

const DEFAULT_QUOTES: Quote[] = [];


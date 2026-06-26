# PromoPulse Pro 🚀

PromoPulse Pro is a state-of-the-art, fully featured, professional SaaS-style digital advertising and promotion platform tailored for high-conversion campaigns and localized East African sub-segments. Combining an elegant, ultra-modern slate design with advanced local-first persistence (supporting optional Firebase Firestore cloud replication), this platform delivers high-performance social media boosting, ad placement, custom web/app development services, and interactive creative galleries.

---

## 🎨 Design Concept: Galactic Slate & Neon Precision
- **Ambient Canvas**: Implemented on an immersive `#070b13` pitch-dark foundation with sleek neon cyan and indigo accents.
- **Micro-interactions**: Enhanced by fluid animations using `motion` (from `motion/react`) for smooth route transitions, button click scaling, and loading states.
- **Typography Pairing**: Elegant typographic structure using modern display sans-serif headings paired with clean monospace labels for system metrics.

---

## ⭐️ Key Features

### 1. 📣 Advertising Portal (`Advertise.tsx`)
- Active and rotating banner ad placements.
- Live conversion tracking of ad clicks, page visits, and WhatsApp conversions.
- Custom campaign creation form allowing users to select target niches, upload banners, and specify target metrics.

### 2. ⚡️ Services Matrix Hub (`Services.tsx`)
A multi-module dashboard encompassing:
- **Social Media Boosting (`Boosting.tsx`)**: Slider-based precise unit orders and multi-tiered packages (Starter, Growth, Premium, VIP) for over 15+ networks (TikTok, Instagram, Facebook, YouTube, Spotify, SoundCloud, Telegram, WhatsApp Channels, X/Twitter, Threads, Snapchat, LinkedIn, Pinterest, Twitch, and Web Traffic).
- **Web & App Development (`Development.tsx`)**: Custom quote requests for modern single-page apps, full-stack servers, e-commerce networks, and interactive platforms.
- **Ideas Marketplace (`IdeasMarketplace.tsx`)**: Crowd-sourced digital blueprints, marketing campaign templates, and startup concepts available for activation or direct sponsorship.
- **Creative Graphic Design (`Creative.tsx`)**: Interactive catalog for booking poster design, branding packages, vector logo graphics, and video editing options.
- **Products Store (`ProductsStore.tsx`)**: SaaS tools, script templates, pre-built landing pages, and marketing ebooks instantly browsable by category.

### 3. 🔥 Promo Combos & Hot Deals
- Dynamic combo packs (e.g., *TikTok Viral Combo Pack*, *Instagram Influencer Pack*, *YouTube Partner Booster*) combining followers, likes, views, and watch hours into single-purchase high-yield bundles.
- Hot deals styled with beautiful visual badges and premium card animations.

### 4. 📈 Interactive Analytics & Dashboards (`Dashboard.tsx`, `Performance.tsx`)
- High-fidelity visual charts mapped via `recharts` (Bar Charts, Line Charts, Pie Charts, and Cell highlights) showing impressions, conversions, page metrics, and payment summaries.
- Detailed historical order ledger allowing clients to monitor pending, active, completed, or cancelled campaign routes.

### 5. 🛠️ Isolated Admin Cockpit (`Admin.tsx`)
Accessible via a secured admin entrance gateway (`/admin-gate1.html` -> `/admin-dashboard.html`):
- **Live Platform Boosting Matrix Controller**: Modify prices per unit, adjust unit limits, enable or disable specific networks, toggle custom quantity amount sliders, and modify prices for the four main tier packages (Starter, Growth, Premium, VIP) on all 15+ channels in real-time.
- **Promo Combos Manager**: Create, edit, feature, toggle hot-deal badges, or delete custom promotional packages with automatic database sync.
- **Orders & Placements Coordinator**: Approve, cancel, or modify active customer ad routes and boosting orders.
- **System Configuration Ledger**: Overwrite system hero headlines, taglines, WhatsApp support routes, and toggle the announcement banner.

---

## 💻 Tech Stack

- **Framework**: React 19 + TypeScript (strict typing + ESM modules)
- **Bundler & Dev Server**: Vite 6
- **Styling**: Tailwind CSS with fully customized theme configuration
- **Animations**: `motion/react` (Motion library)
- **Icons**: `lucide-react`
- **Charts**: `recharts` for rich visual analytics
- **Database Architecture**: Hybrid `dbService` wrapping local-first schema-controlled JSON storage, with optional one-click Firebase Firestore replication config.

---

## 🚀 Quick Start & Development

### Prerequisite Dependencies
Install the required system and node packages before starting:
```bash
npm install
```

### Spin Up Development Server
Launches the development live reload engine on port `3000` (automatically binding to all interfaces):
```bash
npm run dev
```

### Static Production Compilation
Generates high-performance optimized client-side static assets inside the `dist/` directory:
```bash
npm run build
```

---

## 📂 Project Architecture

- `/src/App.tsx` - Main page router, layout controller, and CMD+K Command Palette gateway.
- `/src/pages/` - Individual page views for Ad management, Services tabs, Portfolio, Referrals, Orders, and the Admin Cockpit.
- `/src/components/` - Highly reusable styled modules (Header, Sidebar, Quick-Action Float, TopActionBar, etc.).
- `/src/services/db.ts` - Database wrapper managing system state, tracking visits, and handling Firestore synchronization.
- `/src/services/defaultBoosting.ts` - Exhaustive pre-configured dataset for 15+ social media networks and promotional combo deals.
- `/src/types.ts` - Shared strict TypeScript types and enums.
- `/admin-gate1.html` & `/admin-dashboard.html` - Isolated admin gatekeeper with security session checks.

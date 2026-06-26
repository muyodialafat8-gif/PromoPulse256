import { BoostingPlatform, BoostingComboPack } from '../types';

export const DEFAULT_BOOSTING_PLATFORMS: BoostingPlatform[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: '🎵',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 35, // UGX per follower
        packages: [
          { id: 'tk-f-starter', name: 'Starter', amount: 100, priceUgx: 15000 },
          { id: 'tk-f-growth', name: 'Growth', amount: 500, priceUgx: 35000 },
          { id: 'tk-f-premium', name: 'Premium', amount: 2000, priceUgx: 80000 },
          { id: 'tk-f-vip', name: 'VIP', amount: 5000, priceUgx: 180000 },
        ]
      },
      {
        id: 'likes',
        name: 'Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 12,
        packages: [
          { id: 'tk-l-starter', name: 'Starter', amount: 200, priceUgx: 8000 },
          { id: 'tk-l-growth', name: 'Growth', amount: 1000, priceUgx: 22005 },
          { id: 'tk-l-premium', name: 'Premium', amount: 5000, priceUgx: 65000 },
          { id: 'tk-l-vip', name: 'VIP', amount: 10000, priceUgx: 110000 },
        ]
      },
      {
        id: 'views',
        name: 'Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 3.5,
        packages: [
          { id: 'tk-v-starter', name: 'Starter', amount: 1000, priceUgx: 10000 },
          { id: 'tk-v-growth', name: 'Growth', amount: 5000, priceUgx: 30000 },
          { id: 'tk-v-premium', name: 'Premium', amount: 15000, priceUgx: 70000 },
          { id: 'tk-v-vip', name: 'VIP', amount: 50000, priceUgx: 160000 },
        ]
      },
      {
        id: 'shares',
        name: 'Shares',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 18,
        packages: [
          { id: 'tk-s-starter', name: 'Starter', amount: 100, priceUgx: 6000 },
          { id: 'tk-s-growth', name: 'Growth', amount: 500, priceUgx: 18000 },
          { id: 'tk-s-premium', name: 'Premium', amount: 2000, priceUgx: 45000 },
          { id: 'tk-s-vip', name: 'VIP', amount: 5000, priceUgx: 95000 },
        ]
      },
      {
        id: 'saves',
        name: 'Saves',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 16,
        packages: [
          { id: 'tk-sv-starter', name: 'Starter', amount: 100, priceUgx: 5000 },
          { id: 'tk-sv-growth', name: 'Growth', amount: 500, priceUgx: 15000 },
          { id: 'tk-sv-premium', name: 'Premium', amount: 2000, priceUgx: 40000 },
          { id: 'tk-sv-vip', name: 'VIP', amount: 5000, priceUgx: 85000 },
        ]
      },
      {
        id: 'comments',
        name: 'Comments',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 5,
        customPricePerUnit: 480,
        packages: [
          { id: 'tk-c-starter', name: 'Starter', amount: 10, priceUgx: 12000 },
          { id: 'tk-c-growth', name: 'Growth', amount: 50, priceUgx: 45000 },
          { id: 'tk-c-premium', name: 'Premium', amount: 200, priceUgx: 120000 },
          { id: 'tk-c-vip', name: 'VIP', amount: 500, priceUgx: 240000 },
        ]
      }
    ]
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: '📸',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 40,
        packages: [
          { id: 'ig-f-starter', name: 'Starter', amount: 100, priceUgx: 18000 },
          { id: 'ig-f-growth', name: 'Growth', amount: 500, priceUgx: 40000 },
          { id: 'ig-f-premium', name: 'Premium', amount: 2000, priceUgx: 95000 },
          { id: 'ig-f-vip', name: 'VIP', amount: 5000, priceUgx: 210000 },
        ]
      },
      {
        id: 'likes',
        name: 'Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 13,
        packages: [
          { id: 'ig-l-starter', name: 'Starter', amount: 200, priceUgx: 9000 },
          { id: 'ig-l-growth', name: 'Growth', amount: 1000, priceUgx: 25000 },
          { id: 'ig-l-premium', name: 'Premium', amount: 5000, priceUgx: 75000 },
          { id: 'ig-l-vip', name: 'VIP', amount: 10000, priceUgx: 130000 },
        ]
      },
      {
        id: 'views',
        name: 'Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 4,
        packages: [
          { id: 'ig-v-starter', name: 'Starter', amount: 1000, priceUgx: 12000 },
          { id: 'ig-v-growth', name: 'Growth', amount: 5000, priceUgx: 35000 },
          { id: 'ig-v-premium', name: 'Premium', amount: 15000, priceUgx: 80000 },
          { id: 'ig-v-vip', name: 'VIP', amount: 50000, priceUgx: 180000 },
        ]
      },
      {
        id: 'reels_views',
        name: 'Reels Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 3.5,
        packages: [
          { id: 'ig-rv-starter', name: 'Starter', amount: 1000, priceUgx: 10000 },
          { id: 'ig-rv-growth', name: 'Growth', amount: 5000, priceUgx: 30000 },
          { id: 'ig-rv-premium', name: 'Premium', amount: 15000, priceUgx: 70000 },
          { id: 'ig-rv-vip', name: 'VIP', amount: 50000, priceUgx: 160000 },
        ]
      },
      {
        id: 'comments',
        name: 'Comments',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 5,
        customPricePerUnit: 600,
        packages: [
          { id: 'ig-c-starter', name: 'Starter', amount: 10, priceUgx: 15000 },
          { id: 'ig-c-growth', name: 'Growth', amount: 50, priceUgx: 55000 },
          { id: 'ig-c-premium', name: 'Premium', amount: 200, priceUgx: 150000 },
          { id: 'ig-c-vip', name: 'VIP', amount: 500, priceUgx: 300000 },
        ]
      },
      {
        id: 'saves',
        name: 'Saves',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 18,
        packages: [
          { id: 'ig-sv-starter', name: 'Starter', amount: 100, priceUgx: 6000 },
          { id: 'ig-sv-growth', name: 'Growth', amount: 500, priceUgx: 20000 },
          { id: 'ig-sv-premium', name: 'Premium', amount: 2000, priceUgx: 50000 },
          { id: 'ig-sv-vip', name: 'VIP', amount: 5000, priceUgx: 98000 },
        ]
      }
    ]
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '👥',
    isEnabled: true,
    services: [
      {
        id: 'page_likes',
        name: 'Page Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 38,
        packages: [
          { id: 'fb-pl-starter', name: 'Starter', amount: 100, priceUgx: 16000 },
          { id: 'fb-pl-growth', name: 'Growth', amount: 500, priceUgx: 38000 },
          { id: 'fb-pl-premium', name: 'Premium', amount: 2000, priceUgx: 85000 },
          { id: 'fb-pl-vip', name: 'VIP', amount: 5000, priceUgx: 195000 },
        ]
      },
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 35,
        packages: [
          { id: 'fb-f-starter', name: 'Starter', amount: 100, priceUgx: 15000 },
          { id: 'fb-f-growth', name: 'Growth', amount: 500, priceUgx: 35000 },
          { id: 'fb-f-premium', name: 'Premium', amount: 2000, priceUgx: 80000 },
          { id: 'fb-f-vip', name: 'VIP', amount: 5000, priceUgx: 180000 },
        ]
      },
      {
        id: 'post_likes',
        name: 'Post Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 11,
        packages: [
          { id: 'fb-l-starter', name: 'Starter', amount: 200, priceUgx: 8000 },
          { id: 'fb-l-growth', name: 'Growth', amount: 1000, priceUgx: 20000 },
          { id: 'fb-l-premium', name: 'Premium', amount: 5000, priceUgx: 60000 },
          { id: 'fb-l-vip', name: 'VIP', amount: 10000, priceUgx: 110000 },
        ]
      },
      {
        id: 'views',
        name: 'Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 3.2,
        packages: [
          { id: 'fb-v-starter', name: 'Starter', amount: 1000, priceUgx: 10000 },
          { id: 'fb-v-growth', name: 'Growth', amount: 5000, priceUgx: 30000 },
          { id: 'fb-v-premium', name: 'Premium', amount: 15000, priceUgx: 70000 },
          { id: 'fb-v-vip', name: 'VIP', amount: 50000, priceUgx: 160000 },
        ]
      },
      {
        id: 'shares',
        name: 'Shares',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 24,
        packages: [
          { id: 'fb-s-starter', name: 'Starter', amount: 100, priceUgx: 8050 },
          { id: 'fb-s-growth', name: 'Growth', amount: 500, priceUgx: 25000 },
          { id: 'fb-s-premium', name: 'Premium', amount: 2000, priceUgx: 60000 },
          { id: 'fb-s-vip', name: 'VIP', amount: 5000, priceUgx: 120000 },
        ]
      }
    ]
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: '📺',
    isEnabled: true,
    services: [
      {
        id: 'subscribers',
        name: 'Subscribers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 240, // Premium pricing
        packages: [
          { id: 'yt-sb-starter', name: 'Starter', amount: 100, priceUgx: 45000 },
          { id: 'yt-sb-growth', name: 'Growth', amount: 500, priceUgx: 150000 },
          { id: 'yt-sb-premium', name: 'Premium', amount: 1000, priceUgx: 280000 },
          { id: 'yt-sb-vip', name: 'VIP', amount: 2500, priceUgx: 550000 },
        ]
      },
      {
        id: 'views',
        name: 'Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 18,
        packages: [
          { id: 'yt-v-starter', name: 'Starter', amount: 1000, priceUgx: 25000 },
          { id: 'yt-v-growth', name: 'Growth', amount: 5000, priceUgx: 95000 },
          { id: 'yt-v-premium', name: 'Premium', amount: 10000, priceUgx: 170000 },
          { id: 'yt-v-vip', name: 'VIP', amount: 25000, priceUgx: 390000 },
        ]
      },
      {
        id: 'likes',
        name: 'Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 48,
        packages: [
          { id: 'yt-l-starter', name: 'Starter', amount: 100, priceUgx: 15000 },
          { id: 'yt-l-growth', name: 'Growth', amount: 500, priceUgx: 45000 },
          { id: 'yt-l-premium', name: 'Premium', amount: 2000, priceUgx: 120000 },
          { id: 'yt-l-vip', name: 'VIP', amount: 5000, priceUgx: 250000 },
        ]
      },
      {
        id: 'watch_hours',
        name: 'Watch Hours',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 420,
        packages: [
          { id: 'yt-wh-starter', name: 'Starter', amount: 100, priceUgx: 60000 },
          { id: 'yt-wh-growth', name: 'Growth', amount: 500, priceUgx: 220000 },
          { id: 'yt-wh-premium', name: 'Premium', amount: 1000, priceUgx: 400000 },
          { id: 'yt-wh-vip', name: 'VIP', amount: 4000, priceUgx: 1450000 },
        ]
      },
      {
        id: 'comments',
        name: 'Comments',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 5,
        customPricePerUnit: 1500,
        packages: [
          { id: 'yt-c-starter', name: 'Starter', amount: 10, priceUgx: 25000 },
          { id: 'yt-c-growth', name: 'Growth', amount: 50, priceUgx: 95000 },
          { id: 'yt-c-premium', name: 'Premium', amount: 100, priceUgx: 170000 },
          { id: 'yt-c-vip', name: 'VIP', amount: 250, priceUgx: 350000 },
        ]
      }
    ]
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: '🟢',
    isEnabled: true,
    services: [
      {
        id: 'plays',
        name: 'Plays',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 18, // Premium pricing
        packages: [
          { id: 'sp-p-starter', name: 'Starter', amount: 1000, priceUgx: 22000 },
          { id: 'sp-p-growth', name: 'Growth', amount: 5000, priceUgx: 85000 },
          { id: 'sp-p-premium', name: 'Premium', amount: 15000, priceUgx: 190000 },
          { id: 'sp-p-vip', name: 'VIP', amount: 50000, priceUgx: 490000 },
        ]
      },
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 140,
        packages: [
          { id: 'sp-f-starter', name: 'Starter', amount: 100, priceUgx: 20000 },
          { id: 'sp-f-growth', name: 'Growth', amount: 500, priceUgx: 70000 },
          { id: 'sp-f-premium', name: 'Premium', amount: 2000, priceUgx: 180000 },
          { id: 'sp-f-vip', name: 'VIP', amount: 5000, priceUgx: 380000 },
        ]
      },
      {
        id: 'playlist_reach',
        name: 'Playlist Reach',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 30,
        packages: [
          { id: 'sp-pr-starter', name: 'Starter', amount: 1000, priceUgx: 35000 },
          { id: 'sp-pr-growth', name: 'Growth', amount: 5000, priceUgx: 130000 },
          { id: 'sp-pr-premium', name: 'Premium', amount: 15000, priceUgx: 320000 },
          { id: 'sp-pr-vip', name: 'VIP', amount: 50000, priceUgx: 850000 },
        ]
      },
      {
        id: 'monthly_listeners',
        name: 'Monthly Listeners',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 25,
        packages: [
          { id: 'sp-ml-starter', name: 'Starter', amount: 1000, priceUgx: 30000 },
          { id: 'sp-ml-growth', name: 'Growth', amount: 5000, priceUgx: 110000 },
          { id: 'sp-ml-premium', name: 'Premium', amount: 15000, priceUgx: 270000 },
          { id: 'sp-ml-vip', name: 'VIP', amount: 50000, priceUgx: 690000 },
        ]
      }
    ]
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    icon: '☁️',
    isEnabled: true,
    services: [
      {
        id: 'plays',
        name: 'Plays',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 8.5,
        packages: [
          { id: 'sc-p-starter', name: 'Starter', amount: 1000, priceUgx: 12000 },
          { id: 'sc-p-growth', name: 'Growth', amount: 5000, priceUgx: 45000 },
          { id: 'sc-p-premium', name: 'Premium', amount: 15000, priceUgx: 110000 },
          { id: 'sc-p-vip', name: 'VIP', amount: 50000, priceUgx: 290000 },
        ]
      },
      {
        id: 'likes',
        name: 'Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 35,
        packages: [
          { id: 'sc-l-starter', name: 'Starter', amount: 100, priceUgx: 8000 },
          { id: 'sc-l-growth', name: 'Growth', amount: 500, priceUgx: 25000 },
          { id: 'sc-l-premium', name: 'Premium', amount: 2000, priceUgx: 75000 },
          { id: 'sc-l-vip', name: 'VIP', amount: 5000, priceUgx: 150000 },
        ]
      },
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 42,
        packages: [
          { id: 'sc-f-starter', name: 'Starter', amount: 100, priceUgx: 10000 },
          { id: 'sc-f-growth', name: 'Growth', amount: 500, priceUgx: 35000 },
          { id: 'sc-f-premium', name: 'Premium', amount: 2000, priceUgx: 98000 },
          { id: 'sc-f-vip', name: 'VIP', amount: 5000, priceUgx: 195000 },
        ]
      },
      {
        id: 'reposts',
        name: 'Reposts',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 48,
        packages: [
          { id: 'sc-r-starter', name: 'Starter', amount: 100, priceUgx: 12000 },
          { id: 'sc-r-growth', name: 'Growth', amount: 500, priceUgx: 40000 },
          { id: 'sc-r-premium', name: 'Premium', amount: 2000, priceUgx: 110000 },
          { id: 'sc-r-vip', name: 'VIP', amount: 5000, priceUgx: 220000 },
        ]
      }
    ]
  },
  {
    id: 'telegram',
    name: 'Telegram',
    icon: '✈️',
    isEnabled: true,
    services: [
      {
        id: 'channel_members',
        name: 'Channel Members',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 32,
        packages: [
          { id: 'tg-cm-starter', name: 'Starter', amount: 100, priceUgx: 14000 },
          { id: 'tg-cm-growth', name: 'Growth', amount: 500, priceUgx: 32000 },
          { id: 'tg-cm-premium', name: 'Premium', amount: 2000, priceUgx: 75000 },
          { id: 'tg-cm-vip', name: 'VIP', amount: 5000, priceUgx: 165000 },
        ]
      },
      {
        id: 'group_members',
        name: 'Group Members',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 35,
        packages: [
          { id: 'tg-gm-starter', name: 'Starter', amount: 100, priceUgx: 15000 },
          { id: 'tg-gm-growth', name: 'Growth', amount: 500, priceUgx: 35000 },
          { id: 'tg-gm-premium', name: 'Premium', amount: 2000, priceUgx: 80000 },
          { id: 'tg-gm-vip', name: 'VIP', amount: 5000, priceUgx: 180000 },
        ]
      },
      {
        id: 'views',
        name: 'Post Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 1.8,
        packages: [
          { id: 'tg-v-starter', name: 'Starter', amount: 1000, priceUgx: 5000 },
          { id: 'tg-v-growth', name: 'Growth', amount: 5000, priceUgx: 15000 },
          { id: 'tg-v-premium', name: 'Premium', amount: 15000, priceUgx: 35000 },
          { id: 'tg-v-vip', name: 'VIP', amount: 50000, priceUgx: 80000 },
        ]
      }
    ]
  },
  {
    id: 'whatsapp_channels',
    name: 'WhatsApp Channels',
    icon: '💬',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 35,
        packages: [
          { id: 'wa-f-starter', name: 'Starter', amount: 100, priceUgx: 15000 },
          { id: 'wa-f-growth', name: 'Growth', amount: 500, priceUgx: 35000 },
          { id: 'wa-f-premium', name: 'Premium', amount: 2000, priceUgx: 80000 },
          { id: 'wa-f-vip', name: 'VIP', amount: 5000, priceUgx: 180000 },
        ]
      },
      {
        id: 'views',
        name: 'Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 9.5,
        packages: [
          { id: 'wa-v-starter', name: 'Starter', amount: 500, priceUgx: 10000 },
          { id: 'wa-v-growth', name: 'Growth', amount: 2000, priceUgx: 28000 },
          { id: 'wa-v-premium', name: 'Premium', amount: 10000, priceUgx: 85000 },
          { id: 'wa-v-vip', name: 'VIP', amount: 25000, priceUgx: 190000 },
        ]
      },
      {
        id: 'reactions',
        name: 'Reactions',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 35,
        packages: [
          { id: 'wa-r-starter', name: 'Starter', amount: 100, priceUgx: 8000 },
          { id: 'wa-r-growth', name: 'Growth', amount: 500, priceUgx: 25000 },
          { id: 'wa-r-premium', name: 'Premium', amount: 2000, priceUgx: 75000 },
          { id: 'wa-r-vip', name: 'VIP', amount: 5000, priceUgx: 150000 },
        ]
      }
    ]
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    icon: '🐦',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 50,
        packages: [
          { id: 'tw-f-starter', name: 'Starter', amount: 100, priceUgx: 20000 },
          { id: 'tw-f-growth', name: 'Growth', amount: 500, priceUgx: 55000 },
          { id: 'tw-f-premium', name: 'Premium', amount: 1500, priceUgx: 110000 },
          { id: 'tw-f-vip', name: 'VIP', amount: 4000, priceUgx: 240000 },
        ]
      },
      {
        id: 'likes',
        name: 'Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 25,
        packages: [
          { id: 'tw-l-starter', name: 'Starter', amount: 100, priceUgx: 10000 },
          { id: 'tw-l-growth', name: 'Growth', amount: 500, priceUgx: 28000 },
          { id: 'tw-l-premium', name: 'Premium', amount: 2000, priceUgx: 70000 },
          { id: 'tw-l-vip', name: 'VIP', amount: 5000, priceUgx: 140000 },
        ]
      },
      {
        id: 'retweets',
        name: 'Retweets',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 35,
        packages: [
          { id: 'tw-rt-starter', name: 'Starter', amount: 100, priceUgx: 12000 },
          { id: 'tw-rt-growth', name: 'Growth', amount: 500, priceUgx: 35000 },
          { id: 'tw-rt-premium', name: 'Premium', amount: 1500, priceUgx: 85000 },
          { id: 'tw-rt-vip', name: 'VIP', amount: 4000, priceUgx: 180000 },
        ]
      },
      {
        id: 'views',
        name: 'Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 1.5,
        packages: [
          { id: 'tw-v-starter', name: 'Starter', amount: 5000, priceUgx: 10000 },
          { id: 'tw-v-growth', name: 'Growth', amount: 20000, priceUgx: 35000 },
          { id: 'tw-v-premium', name: 'Premium', amount: 50000, priceUgx: 75000 },
          { id: 'tw-v-vip', name: 'VIP', amount: 150000, priceUgx: 180000 },
        ]
      }
    ]
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: '🧵',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 45,
        packages: [
          { id: 'th-f-starter', name: 'Starter', amount: 100, priceUgx: 16000 },
          { id: 'th-f-growth', name: 'Growth', amount: 500, priceUgx: 45000 },
          { id: 'th-f-premium', name: 'Premium', amount: 1500, priceUgx: 95000 },
          { id: 'th-f-vip', name: 'VIP', amount: 4000, priceUgx: 210000 },
        ]
      },
      {
        id: 'likes',
        name: 'Likes',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 20,
        packages: [
          { id: 'th-l-starter', name: 'Starter', amount: 100, priceUgx: 8000 },
          { id: 'th-l-growth', name: 'Growth', amount: 500, priceUgx: 22000 },
          { id: 'th-l-premium', name: 'Premium', amount: 2000, priceUgx: 55000 },
          { id: 'th-l-vip', name: 'VIP', amount: 5000, priceUgx: 110000 },
        ]
      }
    ]
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    icon: '👻',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 55,
        packages: [
          { id: 'sn-f-starter', name: 'Starter', amount: 100, priceUgx: 22000 },
          { id: 'sn-f-growth', name: 'Growth', amount: 500, priceUgx: 65000 },
          { id: 'sn-f-premium', name: 'Premium', amount: 1500, priceUgx: 130000 },
          { id: 'sn-f-vip', name: 'VIP', amount: 4000, priceUgx: 270000 },
        ]
      },
      {
        id: 'story_views',
        name: 'Story Views',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 100,
        customPricePerUnit: 15,
        packages: [
          { id: 'sn-sv-starter', name: 'Starter', amount: 500, priceUgx: 15000 },
          { id: 'sn-sv-growth', name: 'Growth', amount: 2000, priceUgx: 40000 },
          { id: 'sn-sv-premium', name: 'Premium', amount: 5000, priceUgx: 85000 },
          { id: 'sn-sv-vip', name: 'VIP', amount: 15000, priceUgx: 210000 },
        ]
      }
    ]
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '💼',
    isEnabled: true,
    services: [
      {
        id: 'connections',
        name: 'Connections',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 20,
        customPricePerUnit: 250,
        packages: [
          { id: 'li-c-starter', name: 'Starter', amount: 50, priceUgx: 25000 },
          { id: 'li-c-growth', name: 'Growth', amount: 200, priceUgx: 75000 },
          { id: 'li-c-premium', name: 'Premium', amount: 500, priceUgx: 160000 },
          { id: 'li-c-vip', name: 'VIP', amount: 1000, priceUgx: 290000 },
        ]
      },
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 120,
        packages: [
          { id: 'li-f-starter', name: 'Starter', amount: 100, priceUgx: 20000 },
          { id: 'li-f-growth', name: 'Growth', amount: 500, priceUgx: 70000 },
          { id: 'li-f-premium', name: 'Premium', amount: 1500, priceUgx: 160000 },
          { id: 'li-f-vip', name: 'VIP', amount: 4000, priceUgx: 350000 },
        ]
      }
    ]
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    icon: '📌',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 35,
        packages: [
          { id: 'pi-f-starter', name: 'Starter', amount: 100, priceUgx: 12000 },
          { id: 'pi-f-growth', name: 'Growth', amount: 500, priceUgx: 35000 },
          { id: 'pi-f-premium', name: 'Premium', amount: 2000, priceUgx: 80000 },
          { id: 'pi-f-vip', name: 'VIP', amount: 5000, priceUgx: 170000 },
        ]
      }
    ]
  },
  {
    id: 'twitch',
    name: 'Twitch',
    icon: '👾',
    isEnabled: true,
    services: [
      {
        id: 'followers',
        name: 'Followers',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 38,
        packages: [
          { id: 'twc-f-starter', name: 'Starter', amount: 100, priceUgx: 14000 },
          { id: 'twc-f-growth', name: 'Growth', amount: 500, priceUgx: 38000 },
          { id: 'twc-f-premium', name: 'Premium', amount: 2000, priceUgx: 85000 },
          { id: 'twc-f-vip', name: 'VIP', amount: 5000, priceUgx: 180000 },
        ]
      }
    ]
  },
  {
    id: 'website_traffic',
    name: 'Website Traffic',
    icon: '🌐',
    isEnabled: true,
    services: [
      {
        id: 'visits',
        name: 'Visits',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 500,
        customPricePerUnit: 25, // Premium pricing
        packages: [
          { id: 'wb-v-starter', name: 'Starter', amount: 1000, priceUgx: 25000 },
          { id: 'wb-v-growth', name: 'Growth', amount: 5000, priceUgx: 95000 },
          { id: 'wb-v-premium', name: 'Premium', amount: 15000, priceUgx: 240000 },
          { id: 'wb-v-vip', name: 'VIP', amount: 50000, priceUgx: 650000 },
        ]
      },
      {
        id: 'clicks',
        name: 'Clicks',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 50,
        customPricePerUnit: 120,
        packages: [
          { id: 'wb-c-starter', name: 'Starter', amount: 100, priceUgx: 15000 },
          { id: 'wb-c-growth', name: 'Growth', amount: 500, priceUgx: 50000 },
          { id: 'wb-c-premium', name: 'Premium', amount: 2000, priceUgx: 160000 },
          { id: 'wb-c-vip', name: 'VIP', amount: 5000, priceUgx: 350000 },
        ]
      },
      {
        id: 'signups',
        name: 'Signups',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 10,
        customPricePerUnit: 1400,
        packages: [
          { id: 'wb-s-starter', name: 'Starter', amount: 20, priceUgx: 45000 },
          { id: 'wb-s-growth', name: 'Growth', amount: 100, priceUgx: 180000 },
          { id: 'wb-s-premium', name: 'Premium', amount: 500, priceUgx: 750000 },
          { id: 'wb-s-vip', name: 'VIP', amount: 1000, priceUgx: 1350000 },
        ]
      },
      {
        id: 'ad_reach',
        name: 'Ad Reach',
        isEnabled: true,
        customEnabled: true,
        customMinAmount: 1000,
        customPricePerUnit: 8,
        packages: [
          { id: 'wb-ar-starter', name: 'Starter', amount: 5000, priceUgx: 40000 },
          { id: 'wb-ar-growth', name: 'Growth', amount: 20000, priceUgx: 140000 },
          { id: 'wb-ar-premium', name: 'Premium', amount: 50000, priceUgx: 300000 },
          { id: 'wb-ar-vip', name: 'VIP', amount: 100000, priceUgx: 550000 },
        ]
      }
    ]
  }
];

export const DEFAULT_BOOSTING_COMBOS: BoostingComboPack[] = [
  {
    id: 'combo-tk-1',
    title: 'TikTok Viral Combo Pack',
    platformId: 'tiktok',
    description: 'Perfect for initial account boost & high algorithm exposure.',
    items: ['500 Followers', '2,000 Likes', '10,000 Views'],
    priceUgx: 120000,
    isPremium: true,
    isFeatured: true,
    isHotDeal: true,
    isEnabled: true
  },
  {
    id: 'combo-ig-1',
    title: 'Instagram Influencer Pack',
    platformId: 'instagram',
    description: 'Grow your core brand audience and get reels traction.',
    items: ['1,000 Followers', '3,000 Likes', '15,000 Reels Views'],
    priceUgx: 150000,
    isPremium: true,
    isFeatured: true,
    isHotDeal: true,
    isEnabled: true
  },
  {
    id: 'combo-yt-1',
    title: 'YouTube Partner Booster',
    platformId: 'youtube',
    description: 'Supercharge your monetization hours and subscriber base.',
    items: ['300 Subscribers', '5,000 High-Retention Views', '1,000 Watch Hours'],
    priceUgx: 350000,
    isPremium: true,
    isFeatured: true,
    isHotDeal: false,
    isEnabled: true
  }
];

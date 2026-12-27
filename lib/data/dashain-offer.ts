export const DASHAIN_OFFER_CONFIG = {
  title: 'Free Delivery & Himalayan Pink Salt Offer',
  subtitle: 'Free Delivery Across Nepal Over Rs. 3,000 + Free 200 GM Himalayan Pink Salt on Orders Over Rs. 5,000+',
  badge: '🚚 FREE DELIVERY > Rs. 3,000 · 🧂 FREE PINK SALT > Rs. 5,000+',
  couponCode: '',
  discountPercent: 0,
  freeDeliveryThreshold: 3000,
  freePinkSaltThreshold: 5000,
  posterImage: '/products/pink-salt.jpg',
  startDate: '2026-01-01T00:00:00+05:45',
  // Ongoing storewide shipping & complimentary pink salt rewards
  endDate: '2027-12-31T23:59:59+05:45',
  endDateLabel: 'Active Storewide Offer',
  freeGiftProduct: {
    id: 'free-pink-salt-gift',
    slug: 'himalayan-pink-salt',
    name: 'FREE GIFT: Himalayan Pink Salt (200 GM)',
    weight: '200 GM',
    image: '/products/pink-salt.jpg',
    originalPrice: 250,
    price: 0,
  },
  perks: [
    {
      id: 'perk-free-delivery',
      badge: 'FREE DELIVERY > 3000',
      title: 'Free Delivery Over Rs. 3,000',
      description: '100% Free express doorstep delivery across Kathmandu Valley & all 77 districts of Nepal on orders above Rs. 3,000.',
      highlight: 'FREE DELIVERY > 3000',
    },
    {
      id: 'perk-free-pink-salt',
      badge: 'FREE SALT OFFER > 5000',
      title: 'Free Delivery + Free Pink Salt Over Rs. 5,000',
      description: 'Get Free Delivery PLUS a complimentary 200g jar of pure Himalayan Pink Salt (worth Rs. 250) on orders of Rs. 5,000+!',
      highlight: 'FREE PINK SALT ON 5000+',
    },
  ],
};

export function isDashainOfferActive(now: Date = new Date()): boolean {
  return false;
}

export function getDashainDiscountedPrice(price: number): number {
  const clean = Number(price) || 0;
  return clean > 0 ? clean : 0;
}

export function getDashainCountdown(now: Date = new Date()): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
} {
  const endMs = new Date(DASHAIN_OFFER_CONFIG.endDate).getTime();
  const diff = Math.max(0, endMs - now.getTime());
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isExpired: false };
}

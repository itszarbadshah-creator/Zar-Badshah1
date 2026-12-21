import { Product } from '../types';

// Absolute image paths pointing to the premium assets generated
export const HERO_IMAGE = '/src/assets/images/luxury_perfume_hero_1783495875458.jpg';

export const products: Product[] = [
  {
    id: 'white-oud',
    name: 'White Oud',
    isHidden: true,
    collection: 'men',
    price: 3850,
    originalPrice: 4800,
    image: '/src/assets/images/perfume_white_oud_1783495892449.jpg',
    shortDescription: 'An ultra-refined, smooth, and powdery interpretation of precious agarwood.',
    description: 'White Oud represents the pinnacle of subtle sophistication. Far from the harshness of traditional heavy ouds, this fragrance introduces a creamy, powdery, and highly sophisticated agarwood experience. Wrapped in white pepper, precious rosewood, and warm amber, it creates a lingering, elite aura that commands respect in any setting. Perfect for executive wear and evening engagements.',
    notes: {
      top: ['White Pepper', 'Brazilian Rosewood', 'Cardamom'],
      heart: ['Precious Oud', 'Sichuan Pepper', 'Sandalwood'],
      base: ['Vanilla', 'Vetiver', 'Tonka Bean', 'Warm Amber']
    },
    sizes: ['50ml', '100ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: true,
    intensity: 'Moderate',
    longevity: '8-12 Hours',
    bestFor: 'Anyone who loves clean, fresh, calming scents; daily wear for him and her',
    notFor: 'Those who want a heavy, spicy or leathery evening fragrance',
    occasion: 'Everyday, office, travel, gifting',
    season: 'Spring & Summer (fresh all year)',
    projection: 'Moderate — fresh and noticeable without being loud',
    videoId: 'dream',
    image100: '/images/products/dream-campaign.jpg'
  },
  {
    id: 'majnu',
    name: 'Majnu',
    collection: 'men',
    price: 2499,
    originalPrice: 4200,
    image: '/images/products/majnu.jpg',
    shortDescription: 'A passionate, deep, smoky amber with rich undertones of raw leather and pink pepper.',
    description: 'Majnu is a scent of devotion, mystery, and raw confidence. Named after the legendary lover, this fragrance blends intense dark leather with vibrant pink pepper and rich patchouli. It is smoky, resinous, and deeply passionate, drying down to an amber-infused musk that clings elegantly to the skin. Made for the bold, charismatic man who leaves an unforgettable impression.',
    notes: {
      top: ['Bergamot', 'Pink Pepper', 'Incense'],
      heart: ['Tuscan Leather', 'Patchouli', 'Saffron'],
      base: ['Warm Amber', 'Cedarwood', 'Rich Musk', 'Vetiver']
    },
    sizes: ['50ml', '100ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: true,
    isBestSeller: true,
    intensity: 'Intense',
    longevity: '12+ Hours',
    bestFor: 'Bold, confident men; evening wear, dates and winter nights',
    notFor: 'Those who prefer light, barely-there scents or hot summer days',
    occasion: 'Evening, dinner, special occasions',
    season: 'Autumn & Winter (evening in summer)',
    projection: 'Strong for the first 2–3 hours, then a warm close trail',
    videoId: 'crown-returns',
    image100: '/images/products/majnu-campaign.jpg'
  },
  {
    id: 'sultan',
    name: 'Sultan',
    isHidden: true,
    collection: 'men',
    price: 3950,
    originalPrice: 4950,
    image: '/src/assets/images/perfume_sultan_1783495969643.jpg',
    shortDescription: 'A majestic, royal blend of precious saffron, spices, and deep golden agarwood.',
    description: 'Sultan is a fragrance of royalty, absolute power, and grandeur. It opens with an opulent burst of saffron, cardamom, and fresh nutmeg, melting into a deep heart of dark rose and precious jasmine. The dry down is a powerful presence of pure agarwood, royal amber, and soft Tuscan leather. A heavy, magnificent fragrance crafted for grand occasions.',
    notes: {
      top: ['Saffron', 'Cardamom', 'Nutmeg'],
      heart: ['Royal Rose', 'Night-Blooming Jasmine', 'Myrrh'],
      base: ['Agarwood (Oud)', 'Royal Amber', 'Patchouli', 'Tuscan Leather']
    },
    sizes: ['50ml', '100ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: false,
    intensity: 'Intense',
    longevity: '12+ Hours'
  },
  {
    id: 'laila',
    name: 'Laila',
    collection: 'women',
    price: 2199,
    originalPrice: 4200,
    image: '/images/products/laila.jpg',
    shortDescription: 'A dreamy, delicate bouquet of romantic roses, fresh peonies, and soft white musk.',
    description: 'Laila is the essence of delicate elegance and romantic dreams. It opens with a sparkling burst of fresh rose petals, soft pink peonies, and bright mandarin orange. The heart reveals juicy apricots and peaches blended with night-blooming jasmine, settling into a powdery cloud of luxurious white musk and creamy sandalwood. Elegant, soft, and beautifully feminine.',
    notes: {
      top: ['Damask Rose', 'Pink Peony', 'Mandarin Orange'],
      heart: ['Sweet Apricot', 'Night Jasmine', 'Velvety Peach'],
      base: ['White Musk', 'Creamy Sandalwood', 'Amberwood']
    },
    sizes: ['50ml', '100ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: true,
    intensity: 'Subtle',
    longevity: '6-8 Hours',
    bestFor: 'Women who love soft floral elegance; office, college and daytime wear',
    notFor: 'Those who want a heavy, room-filling evening scent',
    occasion: 'Daytime, office, college, light gatherings',
    season: 'Spring & Summer (all year for daytime)',
    projection: 'Soft and close — noticed within arm’s length',
    videoId: 'laila',
    image100: '/images/products/laila-campaign.jpg'
  },
  {
    id: 'darshi',
    name: 'Darshi',
    isHidden: true,
    collection: 'women',
    price: 3650,
    originalPrice: 4500,
    image: '/src/assets/images/perfume_darshi_1783496010506.jpg',
    shortDescription: 'A seductive, gourmand embrace of rich vanilla, sweet caramel, and creamy coconut.',
    description: 'Darshi is a captivating gourmand fragrance that envelops you in sweet, warm temptation. With a luxurious opening of velvety vanilla, rich butter caramel, and coconut milk, it melts into a floral heart of ylang-ylang and exotic heliotrope. The base settles into precious benzoin resins and sandalwood, making it an irresistible, head-turning fragrance for elegant evenings.',
    notes: {
      top: ['Madagascar Vanilla', 'Rich Caramel', 'Coconut Milk'],
      heart: ['Exotic Ylang-Ylang', 'Heliotrope', 'White Lily'],
      base: ['Siam Benzoin', 'Golden Musk', 'Sandalwood']
    },
    sizes: ['50ml', '100ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: false,
    intensity: 'Moderate',
    longevity: '8-12 Hours'
  },
  {
    id: 'ishq',
    name: 'Ishq',
    isHidden: true,
    collection: 'women',
    price: 3850,
    originalPrice: 4800,
    image: '/src/assets/images/perfume_ishq_1783495990526.jpg',
    shortDescription: 'An intense, hypnotic blend of dark red roses, warm spices, and seductive amberwood.',
    description: 'Ishq is an exploration of deep, passionate obsession. A powerful, hypnotic fragrance that blends opulent dark rose with warm saffron, jasmine, and exotic patchouli. It dries down to a rich, resinous amberwood, velvety vanilla, and precious resins, leaving a heavy, seductive trail that is completely irresistible. Created for the bold woman who loves deeply.',
    notes: {
      top: ['Dark Roses', 'Saffron', 'Red Berries'],
      heart: ['Royal Jasmine', 'Warm Patchouli', 'Clary Sage'],
      base: ['Amberwood', 'Madagascar Vanilla', 'Precious Benzoin', 'Oud Wood']
    },
    sizes: ['50ml', '100ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: true,
    intensity: 'Intense',
    longevity: '12+ Hours'
  },
  {
    id: 'dream',
    name: 'Dream',
    collection: 'unisex',
    price: 2199,
    originalPrice: 4600,
    image: '/images/products/dream.jpg',
    shortDescription: 'An ethereal, celestial ocean breeze combined with earthy sage, lavender, and cedar.',
    description: 'Dream is a universal, fluid masterpiece that transcends boundaries. Evoking a high-altitude sea breeze drifting over rugged cedar cliffs, it starts with fresh Calabrian bergamot, sea salt, and aromatic sage. The heart introduces calming lavender, ambrette seeds, and clean ocean seaweed, settling into a long-lasting base of driftwood, cedarwood, and clean musk. Truly a dream of clean sophistication.',
    notes: {
      top: ['Calabrian Bergamot', 'Mineral Sea Salt', 'Aromatic Sage'],
      heart: ['Calming Lavender', 'Ambrette Seeds', 'Ocean Seaweed'],
      base: ['Driftwood', 'Virginia Cedarwood', 'Clean Musk']
    },
    sizes: ['50ml', '100ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: true,
    intensity: 'Moderate',
    longevity: '8-12 Hours',
    bestFor: 'Anyone who loves clean, fresh, calming scents; daily wear for him and her',
    notFor: 'Those who want a heavy, spicy or leathery evening fragrance',
    occasion: 'Everyday, office, travel, gifting',
    season: 'Spring & Summer (fresh all year)',
    projection: 'Moderate — fresh and noticeable without being loud',
    videoId: 'dream',
    image100: '/images/products/dream-campaign.jpg'
  },
  {
    id: 'royal-trio-combo',
    name: 'Royal Trio Combo',
    collection: 'unisex',
    price: 5999,
    originalPrice: 6897,
    image: '/images/royal-trio-poster.jpg',
    shortDescription: 'Majnu, Laila and Dream together — all three royal scents in one gift-ready set (50ml each). Save Rs. 898.',
    description: 'The complete Zarbadshah royal collection in one set: Majnu (50ml) for bold devotion, Laila (50ml) for romantic elegance, and Dream (50ml) for clean, celestial freshness. Bought separately the three perfumes cost Rs. 6,897 — the Royal Trio Combo brings them home together for Rs. 5,999. Perfect for gifting, or for keeping a royal scent ready for every mood and occasion.',
    notes: {
      top: ['Majnu — Saffron & Oud', 'Laila — Rose & Peony', 'Dream — Bergamot & Sea Salt'],
      heart: ['Majnu — Dark Rose', 'Laila — White Musk', 'Dream — Lavender'],
      base: ['Majnu — Amber & Leather', 'Laila — Soft Musk', 'Dream — Cedarwood']
    },
    sizes: ['3 × 50ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: true,
    intensity: 'Intense',
    longevity: '12+ Hours',
    bestFor: 'Gifting, families, and anyone who wants a scent for every mood',
    notFor: 'Those who only ever wear one single fragrance',
    occasion: 'Gifting, Eid, weddings, everyday rotation',
    season: 'All year — one scent for every season',
    projection: 'Varies by scent: Majnu strong, Laila soft, Dream moderate',
    videoId: 'three-scents'
  },
  {
    id: 'tester-5ml',
    name: '5ml Tester',
    collection: 'unisex',
    price: 499,
    originalPrice: 499,
    image: '/images/products/dream.jpg',
    shortDescription: 'Try before you commit — a 5ml tester of Majnu, Laila or Dream.',
    description: 'Not sure which royal scent is yours? Start with a 5ml tester. Choose Majnu, Laila or Dream, live with it for a few days, then come back for the full bottle with confidence. The tester price is adjusted when you order the full 50ml bottle within 30 days — mention your tester order on WhatsApp.',
    notes: {
      top: ['Your choice of scent'],
      heart: ['5ml spray tester'],
      base: ['Full-bottle price adjustment within 30 days']
    },
    sizes: ['Majnu 5ml', 'Laila 5ml', 'Dream 5ml'],
    rating: 0,
    reviewsCount: 0,
    reviews: [],
    isFeatured: false,
    intensity: 'Moderate',
    longevity: '8-12 Hours',
    bestFor: 'First-time buyers who want to try a scent on skin first',
    notFor: 'Those who already know their favourite — go straight for 50ml',
    occasion: 'Trying, travel, handbag',
    season: 'All year',
    projection: 'Same as the full bottle'
  }
];

// Coupon codes are validated on the server (see /api/coupon) so no codes are published here.
export const coupons: { code: string; discountPercent: number; minPurchase: number; description: string }[] = [];

// One delivery message used across the whole website (checklist item 8)
export const DELIVERY_TEXT = 'Free delivery across Pakistan · Dispatch within 24 hours · Delivery in 3–5 working days via TCS/Leopards · Track your order on this website';
export const SALE_END_DATE = '31 December 2026';
export const GIFT_WRAP_FEE = 250;

// Whole-rupee pricing (checklist item 2): 100ml = 50ml price + 60%, rounded to the nearest rupee.
export const priceForSize = (product: Product, size: string): number => {
  // 100ml = 50ml + 60%, rounded UP to a whole rupee (Majnu: 2499 x 1.6 = 3998.4 -> Rs. 3,999)
  if (size === '100ml') return Math.ceil(product.price * 1.6);
  return product.price;
};
export const originalPriceForSize = (product: Product, size: string): number => {
  if (size === '100ml') return Math.ceil(product.originalPrice * 1.6);
  return product.originalPrice;
};
// Per-ml saving of 100ml vs two 50ml bottles, in whole rupees
export const perMlSaving = (product: Product): number => {
  const two50 = product.price * 2;
  const one100 = priceForSize(product, '100ml');
  return Math.max(0, two50 - one100);
};

export const formatPKR = (amount: number): string => {
  return 'Rs. ' + Math.round(amount).toLocaleString('en-PK');
};

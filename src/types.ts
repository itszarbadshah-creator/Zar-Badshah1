export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  collection: 'men' | 'women' | 'unisex';
  price: number; // in PKR
  originalPrice: number; // for showing sale/discount
  image: string;
  shortDescription: string;
  description: string;
  notes: FragranceNotes;
  sizes: string[]; // e.g., ['50ml', '100ml']
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isHidden?: boolean; // hidden from the storefront for now (coming soon)
  intensity: 'Subtle' | 'Moderate' | 'Intense';
  longevity: '4-6 Hours' | '6-8 Hours' | '8-12 Hours' | '12+ Hours';
  // Honest per-scent guidance (checklist item 17)
  bestFor?: string;
  notFor?: string;
  occasion?: string;
  season?: string;
  projection?: string;
  videoId?: string; // Royal Films video id for this scent
  image100?: string; // image shown when 100ml is selected
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
}

export type PageId = 'home' | 'shop' | 'men' | 'women' | 'unisex' | 'about' | 'contact' | 'faqs' | 'policies' | 'product-detail' | 'wishlist' | 'cart' | 'checkout' | 'order-tracking' | 'thank-you' | 'admin-orders' | 'not-found' | 'scent-finder' | 'guides' | 'guide-detail';

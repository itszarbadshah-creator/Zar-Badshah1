import React, { useState, useMemo, useEffect } from 'react';
import { Search, ArrowUpDown, X, Sparkles } from 'lucide-react';
import { Product, PageId } from '../types';
import ProductCard from './ProductCard';

interface ShopViewProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (product: Product, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, selectedSize: string, e: React.MouseEvent) => void;
  onBuyNow: (product: Product, selectedSize: string, e: React.MouseEvent) => void;
  onSelectProduct: (productId: string) => void;
  initialCollection?: 'men' | 'women' | 'unisex' | null;
  initialSearchQuery?: string;
  onNavigate: (page: PageId) => void;
}

export default function ShopView({
  products,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  initialCollection = null,
  initialSearchQuery = '',
  onNavigate
}: ShopViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCollection, setSelectedCollection] = useState<'all' | 'men' | 'women' | 'unisex'>(initialCollection || 'all');
  const [maxPrice, setMaxPrice] = useState<number | null>(null); // null = Any price (checklist item 5)
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc'>('popular');

  useEffect(() => {
    setSelectedCollection(initialCollection || 'all');
  }, [initialCollection]);

  useEffect(() => {
    if (initialSearchQuery) setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCollection('all');
    setMaxPrice(null);
    setSortBy('popular');
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      // Name matches win: "dream" shows Dream only
      const nameMatches = result.filter(p => p.name.toLowerCase().includes(query));
      result = nameMatches.length > 0 ? nameMatches : result.filter(p =>
        p.shortDescription.toLowerCase().includes(query) ||
        [...p.notes.top, ...p.notes.heart, ...p.notes.base].some(n => n.toLowerCase().includes(query))
      );
    }
    if (selectedCollection !== 'all') {
      result = result.filter(p => p.collection === selectedCollection);
    }
    if (maxPrice !== null) {
      result = result.filter(p => p.price <= maxPrice);
    }
    if (sortBy === 'popular') {
      result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [products, searchQuery, selectedCollection, maxPrice, sortBy]);

  const collections = [
    { id: 'all', label: 'Sab Perfumes' },
    { id: 'men', label: "Men's" },
    { id: 'women', label: "Women's" },
    { id: 'unisex', label: 'Unisex' }
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14" id="shop-view-container">
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.3em] block">THE CATALOGUE</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-wider">
          {selectedCollection === 'men' && "Men's Collection"}
          {selectedCollection === 'women' && "Women's Collection"}
          {selectedCollection === 'unisex' && 'Unisex Fragrances'}
          {selectedCollection === 'all' && 'All Fragrances'}
        </h1>
        <p className="text-gray-300 text-base">
          Majnu, Laila, Dream aur Royal Trio Combo — free delivery ke saath, Cash on Delivery poore Pakistan mein.
        </p>
        <div className="w-12 h-[1px] bg-gold-400 mx-auto mt-4" />
      </div>

      {/* Simple controls: search + collection chips + price + sort (checklist item 24) */}
      <div className="bg-plum-900 border border-gold-400/20 p-4 sm:p-5 mb-10 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Perfume dhoonden — naam ya khushbu likhen..."
              className="w-full bg-black text-base text-white placeholder-gray-400 pl-11 pr-11 py-3 border border-gold-400/20 focus:border-gold-400/50 outline-none"
              id="shop-search-input"
              aria-label="Search perfumes"
            />
            <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} aria-label="Search saaf karen" className="absolute right-2 top-2 p-2 min-w-[44px] min-h-[44px] text-gray-300 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 bg-black border border-gold-400/20 px-3 py-2 text-gray-300 text-sm">
              Max Price
              <select
                value={maxPrice === null ? 'any' : String(maxPrice)}
                onChange={(e) => setMaxPrice(e.target.value === 'any' ? null : Number(e.target.value))}
                className="bg-transparent text-white font-bold outline-none cursor-pointer py-2"
                id="shop-price-select"
                aria-label="Maximum price"
              >
                <option value="any" className="bg-neutral-950">Any</option>
                <option value="2500" className="bg-neutral-950">Rs. 2,500 tak</option>
                <option value="6000" className="bg-neutral-950">Rs. 6,000 tak</option>
              </select>
            </label>
            <label className="flex items-center gap-2 bg-black border border-gold-400/20 px-3 py-2 text-gray-300 text-sm">
              <ArrowUpDown className="w-4 h-4 text-gold-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-white font-bold outline-none cursor-pointer py-2"
                id="shop-sort-select"
                aria-label="Sort products"
              >
                <option value="popular" className="bg-neutral-950">Popular</option>
                <option value="price-asc" className="bg-neutral-950">Price: Kam se Zyada</option>
                <option value="price-desc" className="bg-neutral-950">Price: Zyada se Kam</option>
              </select>
            </label>
            {(searchQuery || selectedCollection !== 'all' || maxPrice !== null) && (
              <button onClick={handleResetFilters} className="text-sm text-gray-300 hover:text-rose-300 uppercase tracking-wider font-bold px-3 py-3 min-h-[44px] cursor-pointer" id="shop-clear-all-shortcut">
                Reset
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Collections">
          {collections.map(col => (
            <button
              key={col.id}
              onClick={() => setSelectedCollection(col.id)}
              className={`px-4 py-2.5 min-h-[44px] text-sm font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                selectedCollection === col.id
                  ? 'bg-gold-400 border-gold-400 text-black'
                  : 'border-gold-400/25 text-gray-200 hover:text-white hover:bg-neutral-900'
              }`}
            >
              {col.label}
            </button>
          ))}
          <button
            onClick={() => onNavigate('scent-finder')}
            className="px-4 py-2.5 min-h-[44px] text-sm font-bold uppercase tracking-wider border border-gold-400/40 text-gold-300 hover:bg-gold-400/10 cursor-pointer"
          >
            Scent Finder Quiz
          </button>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-plum-900 border border-dashed border-gold-400/20 p-8 space-y-4" id="shop-empty-state">
          <Sparkles className="w-12 h-12 text-gold-400 mx-auto opacity-60" />
          <h3 className="text-white font-display text-xl">Koi perfume nahi mila</h3>
          <p className="text-gray-300 text-base max-w-sm mx-auto">
            “{searchQuery}” ke liye koi perfume nahi mila. Majnu, Laila ya Dream likh kar try karen, ya filters reset kar dein.
          </p>
          <button onClick={handleResetFilters} className="px-6 py-3 min-h-[44px] bg-gold-400 hover:bg-gold-300 text-black text-sm font-bold uppercase tracking-wider cursor-pointer">
            Saare Perfumes Dekhen
          </button>
        </div>
      )}
    </div>
  );
}

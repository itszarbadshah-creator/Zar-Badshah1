import React, { useEffect, useState } from 'react';
import { Heart, ShoppingBag, Zap, Award, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPKR, SALE_END_DATE } from '../data/products';
import { API_BASE } from '../api';
import PerfumeImage from './PerfumeImage';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, selectedSize: string, e: React.MouseEvent) => void;
  onBuyNow: (product: Product, selectedSize: string, e: React.MouseEvent) => void;
  onSelect: (productId: string) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelect
}: ProductCardProps) {
  const [reviewStats, setReviewStats] = useState<{ count: number; average: number } | null>(null);
  const [inStock, setInStock] = useState(true);

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/api/reviews?product=${product.id}`)
      .then(r => r.json())
      .then(d => { if (alive && d.ok) setReviewStats({ count: d.count, average: d.average }); })
      .catch(() => { /* reviews are optional */ });
    fetch(`${API_BASE}/api/stock`)
      .then(r => r.json())
      .then(d => { if (alive && d.ok && d.stock?.[product.id] === false) setInStock(false); })
      .catch(() => { /* default in stock */ });
    return () => { alive = false; };
  }, [product.id]);

  const discountPercent = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      onClick={() => onSelect(product.id)}
      className="group relative bg-plum-900 border border-gold-400/20 rounded-none overflow-hidden hover:border-gold-400/60 transition-all duration-300 shadow-2xl flex flex-col h-full cursor-pointer"
      id={`product-card-${product.id}`}
    >
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isBestSeller && (
          <span className="bg-gold-400 text-black text-xs font-bold tracking-widest uppercase px-2 py-1 rounded-none flex items-center gap-1 shadow-md">
            <Award className="w-3 h-3" /> BESTSELLER
          </span>
        )}
        {discountPercent > 0 && (
          <span className="bg-rose-950/90 text-rose-200 text-xs font-bold tracking-widest uppercase px-2 py-1 rounded-none shadow-md border border-rose-800/30">
            {discountPercent}% OFF
          </span>
        )}
        {!inStock && (
          <span className="bg-black text-gray-200 text-xs font-bold tracking-widest uppercase px-2 py-1 border border-white/30">
            Out of Stock
          </span>
        )}
      </div>

      <button
        onClick={(e) => onToggleWishlist(product, e)}
        className="absolute top-3 right-3 z-10 p-2.5 min-w-[44px] min-h-[44px] rounded-none bg-black/80 hover:bg-black/90 border border-gold-400/20 hover:border-gold-400/60 text-gray-300 hover:text-gold-400 transition-all duration-300 cursor-pointer"
        aria-label={`${product.name} wishlist mein dalain ya hatayen`}
        id={`product-card-wishlist-toggle-${product.id}`}
      >
        <Heart className={`w-5 h-5 mx-auto ${isWishlisted ? 'fill-gold-400 text-gold-400' : ''}`} />
      </button>

      <div className="relative aspect-square overflow-hidden bg-[#241019] flex items-center justify-center border-b border-gold-400/10">
        <PerfumeImage
          src={product.image}
          alt={`${product.name} perfume bottle by Zarbadshah — ${product.shortDescription}`}
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          id={`product-card-image-${product.id}`}
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gold-400 tracking-[0.15em] font-medium uppercase">
            {product.collection === 'men' ? "Men's Collection" : product.collection === 'women' ? "Women's Collection" : 'Unisex Scent'}
          </span>
          <span className="text-xs text-gray-300 tracking-wider">
            Lasting: {product.longevity}
          </span>
        </div>

        <h3 className="text-white font-display text-lg tracking-wide font-semibold group-hover:text-gold-400 transition-colors duration-200">
          {product.name}
        </h3>

        {/* Honest ratings (checklist item 7): no average without real reviews */}
        <div className="mt-1.5 flex items-center gap-1.5 text-sm">
          {reviewStats && reviewStats.count > 0 ? (
            <>
              <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
              <span className="text-gold-300 font-semibold">{reviewStats.average.toFixed(1)}</span>
              <span className="text-gray-300">({reviewStats.count} verified review{reviewStats.count > 1 ? 's' : ''})</span>
            </>
          ) : (
            <span className="text-gray-300">New Arrival · Reviews Coming Soon</span>
          )}
        </div>

        <p className="text-gray-300 text-sm mt-2 line-clamp-2 leading-relaxed flex-1 font-sans">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="text-xs text-gray-200 bg-black border border-gold-400/10 px-2 py-1 rounded-none">
            Intensity: {product.intensity}
          </span>
        </div>

        <div className="mt-5 pt-4 border-t border-gold-400/10 flex flex-col gap-3">
          <div className="flex items-baseline justify-between flex-wrap gap-1">
            <span className="text-gold-400 font-semibold font-display text-lg">
              {formatPKR(product.price)}
              <span className="text-gray-300 text-sm ml-1.5">{product.sizes[0]}</span>
            </span>
            {product.originalPrice > product.price && (
              <span className="text-gray-400 line-through text-sm ml-2">
                {formatPKR(product.originalPrice)}
              </span>
            )}
          </div>
          {discountPercent > 0 && (
            <p className="text-rose-200 text-xs">Sale ends {SALE_END_DATE}</p>
          )}

          <div className="grid grid-cols-2 gap-2 mt-1">
            <button
              onClick={(e) => onAddToCart(product, product.sizes[0], e)}
              disabled={!inStock}
              className="flex items-center justify-center gap-1.5 py-3 px-2 min-h-[44px] bg-black hover:bg-neutral-900 border border-gold-400/20 hover:border-gold-400/60 text-gray-200 hover:text-white rounded-none text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-40"
              id={`quick-add-${product.id}`}
            >
              <ShoppingBag className="w-4 h-4 text-gold-400" />
              <span>Add</span>
            </button>
            <button
              onClick={(e) => onBuyNow(product, product.sizes[0], e)}
              disabled={!inStock}
              className="flex items-center justify-center gap-1.5 py-3 px-2 min-h-[44px] bg-gold-400 hover:bg-gold-300 text-black rounded-none text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-40"
              id={`quick-buy-${product.id}`}
            >
              <Zap className="w-4 h-4" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

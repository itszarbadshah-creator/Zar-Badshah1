import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PageId, Product, WishlistItem } from '../types';
import { formatPKR } from '../data/products';

interface Props {
  wishlistItems: WishlistItem[];
  onRemoveFromWishlist: (p: Product) => void;
  onAddToCart: (p: Product, size: string, qty: number, e: React.MouseEvent) => void;
  onNavigate: (p: PageId) => void;
  onSelectProduct: (id: string) => void;
}

export default function WishlistView({ wishlistItems, onRemoveFromWishlist, onAddToCart, onNavigate, onSelectProduct }: Props) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="wishlist-view">
      <div className="border-b border-gold-400/10 pb-6 mb-10">
        <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.35em] block">Your Collection</span>
        <h1 className="text-3xl font-display font-bold text-white tracking-wider mt-2">Wishlist</h1>
      </div>
      {wishlistItems.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-12 h-12 text-gold-400/60 mx-auto" />
          <p className="text-gray-300 mt-4 text-base">Aap ki wishlist abhi khali hai.</p>
          <button onClick={() => onNavigate('shop')} className="mt-6 px-6 py-3 gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">
            Perfumes Dekhen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map(({ product }) => (
            <div key={product.id} className="bg-[#150510] border border-gold-400/20 p-4">
              <button onClick={() => onSelectProduct(product.id)} className="block w-full cursor-pointer">
                <img src={product.image} alt={`${product.name} perfume bottle by Zarbadshah`} className="w-full h-56 object-cover bg-[#241019]" loading="lazy" />
              </button>
              <h2 className="text-white font-display font-bold text-lg mt-4">{product.name}</h2>
              <p className="text-gold-400 font-bold mt-1">{formatPKR(product.price)} <span className="text-gray-400 text-sm font-normal">({product.sizes[0]})</span></p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={(e) => onAddToCart(product, product.sizes[0], 1, e)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]"
                >
                  <ShoppingBag className="w-4 h-4" /> Cart Mein Dalain
                </button>
                <button
                  onClick={() => onRemoveFromWishlist(product)}
                  aria-label={`${product.name} wishlist se hatayen`}
                  className="px-3 py-3 border border-white/20 text-gray-300 cursor-pointer min-h-[44px]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

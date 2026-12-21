import React, { useState, useMemo } from 'react';
import { Trash2, ArrowRight, Tag, ShieldCheck, Minus, Plus, Truck, Gift } from 'lucide-react';
import { CartItem, WishlistItem, Product, PageId } from '../types';
import { formatPKR, priceForSize, DELIVERY_TEXT, GIFT_WRAP_FEE } from '../data/products';
import { API_BASE } from '../api';
import PerfumeImage from './PerfumeImage';

interface CartViewProps {
  cartItems: CartItem[];
  wishlistItems: WishlistItem[];
  onUpdateCartQuantity: (product: Product, size: string, quantity: number) => void;
  onRemoveFromCart: (product: Product, size: string) => void;
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, quantity: number, e: React.MouseEvent) => void;
  onNavigate: (page: PageId) => void;
  onSelectProduct: (productId: string) => void;
  onCheckoutTrigger: (appliedCoupon: string | null, discountValue: number) => void;
  giftWrap: boolean;
  onGiftWrapChange: (v: boolean) => void;
}

export default function CartView({
  cartItems,
  onUpdateCartQuantity,
  onRemoveFromCart,
  onNavigate,
  onSelectProduct,
  onCheckoutTrigger,
  giftWrap,
  onGiftWrapChange
}: CartViewProps) {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  const subtotal = useMemo(() => cartItems.reduce((acc, item) => acc + priceForSize(item.product, item.selectedSize) * item.quantity, 0), [cartItems]);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    const code = couponInput.toUpperCase().trim();
    if (!code) return;
    setCouponLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/coupon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, subtotal })
      });
      const d = await res.json().catch(() => ({}));
      if (res.ok && d.ok) {
        setAppliedCoupon({ code: d.code, discountPercent: d.discountPercent });
        setCouponSuccess(`Coupon ${d.code} lag gaya — ${d.discountPercent}% OFF`);
        setCouponInput('');
      } else {
        setCouponError(d.error || 'Ye code durust nahi hai.');
        setAppliedCoupon(null);
      }
    } catch {
      setCouponError('Network masla hai. Dobara try karen.');
    } finally {
      setCouponLoading(false);
    }
  };

  const discountAmount = appliedCoupon ? Math.round((subtotal * appliedCoupon.discountPercent) / 100) : 0;
  const giftWrapAmount = giftWrap ? GIFT_WRAP_FEE : 0;
  const totalAmount = subtotal - discountAmount + giftWrapAmount;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="cart-view-container">
      <div className="border-b border-gold-400/10 pb-6 mb-10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-center sm:text-left">
          <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.3em] block">YOUR BAG</span>
          <h1 className="text-3xl font-display font-bold text-white tracking-wider mt-1">Shopping Cart</h1>
        </div>
        <span className="text-sm text-gray-200 bg-neutral-900 border border-gold-400/20 px-3 py-2">
          {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} cart mein
        </span>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => {
              const unit = priceForSize(item.product, item.selectedSize);
              return (
                <div key={`${item.product.id}-${item.selectedSize}`} className="p-4 sm:p-5 bg-plum-900 border border-gold-400/20 flex flex-col sm:flex-row items-center justify-between gap-4" id={`cart-item-row-${item.product.id}-${item.selectedSize}`}>
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-20 h-20 bg-[#241019] overflow-hidden border border-gold-400/20 flex-shrink-0 cursor-pointer" onClick={() => onSelectProduct(item.product.id)}>
                      <PerfumeImage src={item.selectedSize === '100ml' && item.product.image100 ? item.product.image100 : item.product.image} alt={`${item.product.name} perfume bottle`} fallbackTitle={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h2 className="text-white font-display font-bold text-lg cursor-pointer hover:text-gold-300" onClick={() => onSelectProduct(item.product.id)}>{item.product.name}</h2>
                      <p className="text-gray-300 text-sm mt-0.5">Size: {item.selectedSize} · {formatPKR(unit)} each</p>
                      <div className="flex items-center border border-gold-400/25 mt-2 w-fit">
                        <button onClick={() => onUpdateCartQuantity(item.product, item.selectedSize, item.quantity - 1)} aria-label="Quantity kam karen" className="p-2 min-w-[44px] min-h-[44px] text-white cursor-pointer"><Minus className="w-4 h-4 mx-auto" /></button>
                        <span className="w-9 text-center text-white font-bold">{item.quantity}</span>
                        <button onClick={() => onUpdateCartQuantity(item.product, item.selectedSize, item.quantity + 1)} aria-label="Quantity barhayen" className="p-2 min-w-[44px] min-h-[44px] text-white cursor-pointer"><Plus className="w-4 h-4 mx-auto" /></button>
                      </div>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end gap-3">
                    <p className="text-gold-300 font-bold text-lg">{formatPKR(unit * item.quantity)}</p>
                    <button onClick={() => onRemoveFromCart(item.product, item.selectedSize)} aria-label={`${item.product.name} cart se hatayen`} className="p-2 min-w-[44px] min-h-[44px] text-gray-300 hover:text-rose-300 cursor-pointer">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}
            <p className="flex items-start gap-2 text-gray-200 text-base pt-2"><Truck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" /> {DELIVERY_TEXT}</p>
          </div>

          <div className="lg:col-span-4 bg-[#150510] border border-gold-400/25 p-6">
            <h2 className="text-white font-display font-bold text-xl">Order Summary</h2>
            <div className="mt-5 space-y-3 text-base text-gray-200">
              <div className="flex justify-between"><span>Cart Subtotal</span><span className="text-white font-semibold">{formatPKR(subtotal)}</span></div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-300"><span className="inline-flex items-center gap-1"><Tag className="w-4 h-4" /> Coupon: {appliedCoupon.code} ({appliedCoupon.discountPercent}%)</span><span>-{formatPKR(discountAmount)}</span></div>
              )}
              {giftWrap && (
                <div className="flex justify-between"><span>Gift Wrapping</span><span className="text-white font-semibold">{formatPKR(giftWrapAmount)}</span></div>
              )}
              <div className="flex justify-between"><span>Delivery</span><span className="text-emerald-300 font-bold uppercase text-sm">Free Delivery</span></div>
              <div className="flex justify-between border-t border-gold-400/20 pt-3 text-lg"><span className="font-display uppercase tracking-wider text-white">Total</span><span className="text-gold-300 font-bold">{formatPKR(totalAmount)}</span></div>
              <p className="text-gray-300 text-sm">Cash on Delivery par delivery ke waqt <strong className="text-white">{formatPKR(totalAmount)}</strong> cash tayyar rakhen.</p>
            </div>

            <div className="mt-6">
              {appliedCoupon ? (
                <div className="flex items-center justify-between border border-emerald-500/30 bg-emerald-500/10 px-3 py-3">
                  <span className="text-emerald-200 text-sm">Applied: <strong>{appliedCoupon.code}</strong></span>
                  <button onClick={() => { setAppliedCoupon(null); setCouponSuccess(''); }} className="text-gray-200 hover:text-white uppercase font-bold text-xs tracking-wider cursor-pointer min-h-[44px] px-2">Remove</button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Have a code?"
                    className="bg-black text-base text-white placeholder-gray-400 px-3 py-3 border border-gold-400/25 focus:border-gold-400/50 outline-none flex-1 uppercase"
                    aria-label="Coupon code"
                  />
                  <button type="submit" disabled={couponLoading} className="px-4 py-3 min-h-[44px] border border-gold-400/50 text-gold-300 text-sm font-bold uppercase cursor-pointer disabled:opacity-50">
                    {couponLoading ? '...' : 'Apply'}
                  </button>
                </form>
              )}
              {couponError && <p className="text-rose-300 text-sm mt-2">{couponError}</p>}
              {couponSuccess && <p className="text-emerald-300 text-sm mt-2">{couponSuccess}</p>}
            </div>

            <label className="mt-5 flex items-start gap-3 border border-gold-400/20 p-3 cursor-pointer">
              <input type="checkbox" checked={giftWrap} onChange={(e) => onGiftWrapChange(e.target.checked)} className="mt-1 w-5 h-5 accent-[#d4af37]" />
              <span className="text-base text-gray-100">
                <span className="inline-flex items-center gap-1.5 font-semibold"><Gift className="w-4 h-4 text-gold-400" /> Gift Wrapping — {formatPKR(GIFT_WRAP_FEE)}</span>
                <span className="block text-gray-300 text-sm mt-0.5">Shahi gift pack ke saath bhejen, tohfe ke liye tayyar.</span>
              </span>
            </label>

            <button
              onClick={() => onCheckoutTrigger(appliedCoupon ? appliedCoupon.code : null, discountAmount)}
              className="w-full mt-6 flex items-center justify-center gap-2 py-4 min-h-[44px] gold-gradient-bg text-black text-base font-bold uppercase tracking-wider cursor-pointer"
              id="cart-checkout-btn"
            >
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>
            <p className="flex items-center gap-2 text-gray-300 text-sm mt-4"><ShieldCheck className="w-4 h-4 text-gold-400" /> Secure checkout · Cash on Delivery · EasyPaisa</p>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed border-gold-400/25">
          <p className="text-gray-200 text-lg">Aap ka cart khali hai.</p>
          <button onClick={() => onNavigate('shop')} className="mt-5 px-6 py-3 min-h-[44px] gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer">Perfumes Dekhen</button>
        </div>
      )}
    </div>
  );
}

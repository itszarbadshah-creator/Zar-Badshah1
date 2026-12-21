import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag, Zap, Minus, Plus, Star, Award, ShieldCheck, ChevronRight, MessageCircle, Truck, BadgeCheck, Play } from 'lucide-react';
import { Product } from '../types';
import { formatPKR, priceForSize, originalPriceForSize, perMlSaving, DELIVERY_TEXT, SALE_END_DATE } from '../data/products';
import { API_BASE } from '../api';
import { trackViewItem, trackAddToCart } from '../analytics';
import ProductCard from './ProductCard';
import PerfumeImage from './PerfumeImage';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: string[];
  recentlyViewed: Product[];
  onToggleWishlist: (product: Product, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, selectedSize: string, quantity: number, e: React.MouseEvent) => void;
  onBuyNow: (product: Product, selectedSize: string, e: React.MouseEvent) => void;
  onSelectProduct: (productId: string) => void;
  onAddRecentlyViewed: (product: Product) => void;
}

interface ApiReview {
  id: number;
  author: string;
  rating: number;
  comment: string;
  created_at: string;
  verified: number;
}

export default function ProductDetailView({
  product,
  allProducts,
  wishlistIds,
  recentlyViewed,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  onAddRecentlyViewed
}: ProductDetailViewProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'notes' | 'reviews'>('description');
  const [reviews, setReviews] = useState<ApiReview[]>([]);
  const [reviewStats, setReviewStats] = useState<{ count: number; average: number }>({ count: 0, average: 0 });
  const [inStock, setInStock] = useState(true);
  const [showVideo, setShowVideo] = useState(false);

  // Verified review form state
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revOrderRef, setRevOrderRef] = useState('');
  const [revPhone, setRevPhone] = useState('');
  const [revMessage, setRevMessage] = useState('');
  const [revError, setRevError] = useState('');
  const [revSubmitting, setRevSubmitting] = useState(false);

  const loadReviews = () => {
    fetch(`${API_BASE}/api/reviews?product=${product.id}`)
      .then(r => r.json())
      .then(d => {
        if (d.ok) {
          setReviews(d.reviews || []);
          setReviewStats({ count: d.count || 0, average: d.average || 0 });
        }
      })
      .catch(() => { /* reviews optional */ });
  };

  useEffect(() => {
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    setShowVideo(false);
    setRevMessage('');
    setRevError('');
    onAddRecentlyViewed(product);
    loadReviews();
    fetch(`${API_BASE}/api/stock`)
      .then(r => r.json())
      .then(d => { if (d.ok && d.stock?.[product.id] === false) setInStock(false); else setInStock(true); })
      .catch(() => setInStock(true));
    trackViewItem(product.id, product.name, product.price);
    window.scrollTo({ top: 0, behavior: 'auto' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRevError('');
    setRevMessage('');
    setRevSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          author: revName.trim(),
          rating: revRating,
          comment: revComment.trim(),
          orderRef: revOrderRef.trim(),
          phone: revPhone.trim()
        })
      });
      const d = await res.json().catch(() => ({}));
      if (res.ok && d.ok) {
        setRevMessage('Shukriya! Aap ka verified review lag gaya hai.');
        setRevName(''); setRevComment(''); setRevOrderRef(''); setRevPhone(''); setRevRating(5);
        loadReviews();
      } else {
        setRevError(d.error || 'Review nahi lag saka. Order number aur phone check kar ke dobara try karen.');
      }
    } catch {
      setRevError('Network masla hai. Thodi der baad dobara try karen.');
    } finally {
      setRevSubmitting(false);
    }
  };

  const isWishlisted = wishlistIds.includes(product.id);
  const relatedProducts = allProducts.filter(p => p.id !== product.id && p.id !== 'tester-5ml').slice(0, 3);
  const price = priceForSize(product, selectedSize);
  const original = originalPriceForSize(product, selectedSize);
  const discountPercent = original > price ? Math.round(((original - price) / original) * 100) : 0;
  const displayImage = selectedSize === '100ml' && product.image100 ? product.image100 : product.image;
  const trio = allProducts.filter(p => ['majnu', 'laila', 'dream'].includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-32 md:pb-12" id={`product-detail-view-${product.id}`}>
      <div className="flex items-center gap-2 text-sm text-gray-300 mb-8">
        <button className="hover:text-gold-400 cursor-pointer min-h-[44px]" onClick={() => onSelectProduct('')}>Shop</button>
        <ChevronRight className="w-4 h-4" />
        <span className="capitalize">{product.collection === 'men' ? "Men's Collection" : product.collection === 'women' ? "Women's Collection" : 'Unisex'}</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gold-400 font-semibold">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="space-y-4">
          <div className="relative bg-[#241019] border border-gold-400/20 overflow-hidden aspect-square flex items-center justify-center shadow-2xl">
            <PerfumeImage
              src={displayImage}
              alt={`${product.name} perfume bottle by Zarbadshah, ${selectedSize} — ${product.shortDescription}`}
              fallbackTitle={product.name}
              className="w-full h-full object-cover"
              id="product-detail-hero-image"
            />
            {product.isBestSeller && (
              <span className="absolute top-4 left-4 bg-gold-400 text-black text-xs font-bold tracking-widest uppercase px-3 py-1.5 shadow-lg">★ Best Seller</span>
            )}
            {discountPercent > 0 && (
              <span className="absolute top-4 right-4 bg-rose-950 text-rose-200 text-xs font-bold tracking-widest uppercase px-3 py-1.5 shadow-lg border border-rose-500/20">
                {discountPercent}% OFF
              </span>
            )}
            {!inStock && (
              <span className="absolute bottom-4 left-4 bg-black text-gray-100 text-xs font-bold tracking-widest uppercase px-3 py-1.5 border border-white/30">Out of Stock</span>
            )}
          </div>
          {product.videoId && (
            <div className="border border-gold-400/20 bg-black">
              {showVideo ? (
                <video src={`/videos/${product.videoId}.mp4`} poster={`/videos/${product.videoId}.jpg`} controls autoPlay playsInline className="w-full aspect-[9/16] max-h-[520px] object-cover" />
              ) : (
                <button onClick={() => setShowVideo(true)} className="relative block w-full cursor-pointer" aria-label={`${product.name} ki video dekhen`}>
                  <img src={`/videos/${product.videoId}.jpg`} alt={`${product.name} royal film poster`} className="w-full aspect-[9/16] max-h-[520px] object-cover opacity-90" loading="lazy" />
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
                    <span className="w-16 h-16 rounded-full bg-gold-400 text-black flex items-center justify-center"><Play className="w-7 h-7 fill-black" /></span>
                    <span className="text-sm font-bold uppercase tracking-widest">{product.name} Royal Film Dekhen</span>
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-sm text-gold-400 tracking-[0.2em] font-semibold uppercase">
              {product.collection === 'men' ? "Men's Collection" : product.collection === 'women' ? "Women's Collection" : 'Unisex Scent'}
            </span>
            <span className="text-sm text-gray-300">Lasting: <strong className="text-white">{product.longevity}</strong></span>
          </div>

          <h1 className="text-4xl font-display font-bold text-white mt-3">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2 text-base">
            {reviewStats.count > 0 ? (
              <>
                <span className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className={`w-5 h-5 ${i <= Math.round(reviewStats.average) ? 'fill-gold-400 text-gold-400' : 'text-neutral-700'}`} />
                  ))}
                </span>
                <span className="text-gold-300 font-semibold">{reviewStats.average.toFixed(1)} / 5</span>
                <span className="text-gray-300">({reviewStats.count} verified review{reviewStats.count > 1 ? 's' : ''})</span>
              </>
            ) : (
              <span className="text-gray-300">New Arrival · No reviews yet — pehle kharidar ban kar review dein</span>
            )}
          </div>

          <p className="text-gray-200 text-base mt-4 leading-relaxed">{product.shortDescription}</p>

          <div className="mt-6 flex items-baseline flex-wrap gap-2">
            <span className="text-gold-400 font-display font-bold text-3xl">{formatPKR(price)}</span>
            {original > price && <span className="text-gray-400 line-through text-lg">{formatPKR(original)}</span>}
            <span className="text-gray-300 text-sm">(Price shown for {selectedSize})</span>
          </div>
          {discountPercent > 0 && <p className="text-rose-200 text-sm mt-1">Sale ends {SALE_END_DATE}</p>}
          {selectedSize === '100ml' && perMlSaving(product) > 0 && (
            <p className="text-emerald-300 text-sm mt-1">100ml mein do 50ml bottles ke muqable {formatPKR(perMlSaving(product))} ki bachat — per-ml sasta parta hai.</p>
          )}

          <div className="mt-6">
            <p className="text-white text-sm font-bold uppercase tracking-wider mb-2">Size Chunen</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-5 py-3 min-h-[44px] border text-base font-semibold cursor-pointer ${selectedSize === size ? 'bg-gold-400 text-black border-gold-400' : 'border-gold-400/30 text-gray-200 hover:border-gold-400'}`}
                >
                  {size} · {formatPKR(priceForSize(product, size))}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <p className="text-white text-sm font-bold uppercase tracking-wider">Quantity</p>
            <div className="flex items-center border border-gold-400/30">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Quantity kam karen" className="p-3 min-w-[44px] min-h-[44px] text-white cursor-pointer"><Minus className="w-4 h-4 mx-auto" /></button>
              <span className="w-10 text-center text-white font-bold">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} aria-label="Quantity barhayen" className="p-3 min-w-[44px] min-h-[44px] text-white cursor-pointer"><Plus className="w-4 h-4 mx-auto" /></button>
            </div>
            <span className="text-gray-300 text-sm">Total: <strong className="text-gold-300">{formatPKR(price * quantity)}</strong></span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7">
            <button
              onClick={(e) => { trackAddToCart(product.id, product.name, price); onAddToCart(product, selectedSize, quantity, e); }}
              disabled={!inStock}
              className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] bg-black border border-gold-400/40 text-white text-sm font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
            >
              <ShoppingBag className="w-4 h-4 text-gold-400" /> Add to Cart
            </button>
            <button
              onClick={(e) => onBuyNow(product, selectedSize, e)}
              disabled={!inStock}
              className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
            >
              <Zap className="w-4 h-4" /> Buy Now
            </button>
            <a
              href={`https://wa.me/923001211872?text=${encodeURIComponent(`Assalamualaikum Zarbadshah, I want to order ${product.name} (${selectedSize}) x${quantity}. Please confirm availability and total.`)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 min-h-[44px] bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Order
            </a>
          </div>

          <button onClick={(e) => onToggleWishlist(product, e)} className="mt-3 inline-flex items-center gap-2 text-gray-200 hover:text-gold-300 text-sm font-semibold cursor-pointer min-h-[44px]">
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-gold-400 text-gold-400' : ''}`} />
            {isWishlisted ? 'Wishlist mein hai' : 'Wishlist mein dalain'}
          </button>

          <div className="mt-6 border border-gold-400/20 bg-[#150510] p-4 space-y-2 text-base text-gray-200">
            <p className="flex items-start gap-2"><Truck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" /> {DELIVERY_TEXT}</p>
            <p className="flex items-start gap-2"><ShieldCheck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" /> Cash on Delivery ya EasyPaisa (0344-1211053). 7 din exchange — bottle kam az kam 95% bhari ho.</p>
            {product.id !== 'tester-5ml' && (
              <p className="text-gray-300">Yaqeen nahi? Pehle <button className="text-gold-300 underline cursor-pointer" onClick={() => onSelectProduct('tester-5ml')}>5ml Tester (Rs. 499)</button> try karen.</p>
            )}
          </div>

          {(product.bestFor || product.notFor) && (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
              {product.bestFor && (
                <div className="border border-gold-400/20 p-4">
                  <h2 className="text-gold-300 font-display font-bold">Kis ke liye behtareen</h2>
                  <p className="text-gray-200 mt-2 leading-relaxed">{product.bestFor}</p>
                  {product.occasion && <p className="text-gray-300 mt-2"><strong className="text-white">Mauqa:</strong> {product.occasion}</p>}
                  {product.season && <p className="text-gray-300"><strong className="text-white">Mosam:</strong> {product.season}</p>}
                </div>
              )}
              {product.notFor && (
                <div className="border border-white/15 p-4">
                  <h2 className="text-white font-display font-bold">Kis ke liye nahi</h2>
                  <p className="text-gray-200 mt-2 leading-relaxed">{product.notFor}</p>
                  {product.projection && <p className="text-gray-300 mt-2"><strong className="text-white">Projection:</strong> {product.projection}</p>}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Comparison table (checklist item 17) */}
      {trio.length === 3 && (
        <section className="mt-16" id="comparison-table">
          <h2 className="text-2xl font-display font-bold text-white">Majnu vs Laila vs Dream</h2>
          <div className="overflow-x-auto mt-5 border border-gold-400/20">
            <table className="w-full text-left text-base min-w-[560px]">
              <thead>
                <tr className="bg-[#1d0a18] text-gold-300">
                  <th className="p-3 font-display">Khasiyat</th>
                  {trio.map(p => <th key={p.id} className="p-3 font-display">{p.name}</th>)}
                </tr>
              </thead>
              <tbody className="text-gray-200">
                <tr className="border-t border-gold-400/10"><td className="p-3 font-semibold text-white">Price (50ml)</td>{trio.map(p => <td key={p.id} className="p-3">{formatPKR(p.price)}</td>)}</tr>
                <tr className="border-t border-gold-400/10"><td className="p-3 font-semibold text-white">Lasting</td>{trio.map(p => <td key={p.id} className="p-3">{p.longevity}</td>)}</tr>
                <tr className="border-t border-gold-400/10"><td className="p-3 font-semibold text-white">Intensity</td>{trio.map(p => <td key={p.id} className="p-3">{p.intensity}</td>)}</tr>
                <tr className="border-t border-gold-400/10"><td className="p-3 font-semibold text-white">Mauqa</td>{trio.map(p => <td key={p.id} className="p-3">{p.occasion || '—'}</td>)}</tr>
                <tr className="border-t border-gold-400/10"><td className="p-3 font-semibold text-white">Mosam</td>{trio.map(p => <td key={p.id} className="p-3">{p.season || '—'}</td>)}</tr>
                <tr className="border-t border-gold-400/10"><td className="p-3 font-semibold text-white">Kis ke liye</td>{trio.map(p => <td key={p.id} className="p-3">{p.bestFor || '—'}</td>)}</tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Tabs */}
      <div className="mt-16">
        <div className="flex flex-wrap gap-2 border-b border-gold-400/20">
          {(['description', 'notes', 'reviews'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 min-h-[44px] text-sm font-bold uppercase tracking-wider cursor-pointer ${activeTab === tab ? 'bg-gold-400 text-black' : 'text-gray-200 hover:text-gold-300'}`}
            >
              {tab === 'description' ? 'Tafseel' : tab === 'notes' ? 'Fragrance Notes' : `Verified Reviews (${reviewStats.count})`}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div className="py-8 text-gray-200 text-base leading-relaxed max-w-3xl">
            <p>{product.description}</p>
            <p className="mt-4">Har bottle Zarbadshah ki royal packaging mein aati hai. {DELIVERY_TEXT}.</p>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl">
            {([['Top Notes', product.notes.top], ['Heart Notes', product.notes.heart], ['Base Notes', product.notes.base]] as const).map(([label, notes]) => (
              <div key={label} className="border border-gold-400/20 p-5">
                <h3 className="text-gold-300 font-display font-bold">{label}</h3>
                <ul className="mt-3 space-y-1.5 text-gray-200 text-base">
                  {notes.map(n => <li key={n}>• {n}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="py-8 grid grid-cols-1 lg:grid-cols-2 gap-10" id="reviews-panel">
            <div>
              <h3 className="text-white font-display font-bold text-xl">Verified Customer Reviews</h3>
              {reviews.length === 0 ? (
                <p className="text-gray-300 text-base mt-4">Abhi is perfume par koi verified review nahi hai. Order milne ke baad aap pehla review de sakte hain — sirf asal kharidar ka review lagega.</p>
              ) : (
                <div className="space-y-5 mt-5">
                  {reviews.map(rev => (
                    <article key={rev.id} className="border border-gold-400/15 p-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map(i => <Star key={i} className={`w-4 h-4 ${i <= rev.rating ? 'fill-gold-400 text-gold-400' : 'text-neutral-700'}`} />)}
                        </span>
                        <strong className="text-white">{rev.author}</strong>
                        {rev.verified === 1 && <span className="inline-flex items-center gap-1 text-emerald-300 text-xs font-bold uppercase"><BadgeCheck className="w-4 h-4" /> Verified Buyer</span>}
                        <span className="text-gray-400 text-sm">{new Date(rev.created_at).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <p className="text-gray-200 text-base mt-2 leading-relaxed">{rev.comment}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
            <form onSubmit={handleReviewSubmit} className="border border-gold-400/20 p-5 h-fit">
              <h3 className="text-white font-display font-bold text-xl">Apna Review Dein</h3>
              <p className="text-gray-300 text-sm mt-2">Sirf asal kharidar review de sakte hain. Apna order number (masalan ZB-001) aur wahi mobile number likhen jo order mein diya tha.</p>
              <div className="space-y-4 mt-5">
                <div>
                  <label className="text-sm text-gray-200 font-semibold" htmlFor="rev-name">Aap ka naam</label>
                  <input id="rev-name" value={revName} onChange={e => setRevName(e.target.value)} required className="w-full mt-1 bg-black border border-gold-400/25 px-3 py-3 text-base text-white outline-none" placeholder="Masalan: Ahmed Khan" />
                </div>
                <div>
                  <label className="text-sm text-gray-200 font-semibold">Rating</label>
                  <div className="flex gap-1 mt-1" role="radiogroup" aria-label="Rating 1 se 5 stars">
                    {[1, 2, 3, 4, 5].map(i => (
                      <button key={i} type="button" onClick={() => setRevRating(i)} aria-label={`${i} star`} className="p-2 min-w-[44px] min-h-[44px] cursor-pointer">
                        <Star className={`w-7 h-7 ${i <= revRating ? 'fill-gold-400 text-gold-400' : 'text-neutral-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-200 font-semibold" htmlFor="rev-comment">Review</label>
                  <textarea id="rev-comment" value={revComment} onChange={e => setRevComment(e.target.value)} required rows={3} className="w-full mt-1 bg-black border border-gold-400/25 px-3 py-3 text-base text-white outline-none" placeholder="Khushbu kaisi lagi? Lasting kitni rahi?" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-200 font-semibold" htmlFor="rev-order">Order Number</label>
                    <input id="rev-order" value={revOrderRef} onChange={e => setRevOrderRef(e.target.value)} required className="w-full mt-1 bg-black border border-gold-400/25 px-3 py-3 text-base text-white outline-none" placeholder="ZB-001" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-200 font-semibold" htmlFor="rev-phone">Mobile Number</label>
                    <input id="rev-phone" value={revPhone} onChange={e => setRevPhone(e.target.value)} required className="w-full mt-1 bg-black border border-gold-400/25 px-3 py-3 text-base text-white outline-none" placeholder="03XXXXXXXXX" />
                  </div>
                </div>
                {revError && <p className="text-rose-300 text-sm">{revError}</p>}
                {revMessage && <p className="text-emerald-300 text-sm">{revMessage}</p>}
                <button type="submit" disabled={revSubmitting} className="w-full py-3.5 min-h-[44px] gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50">
                  {revSubmitting ? 'Bhej rahe hain...' : 'Verified Review Bhejen'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2"><Award className="w-6 h-6 text-gold-400" /> Mazeed Royal Khushbuen</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} isWishlisted={wishlistIds.includes(p.id)} onToggleWishlist={onToggleWishlist} onAddToCart={(prod, sz, ev) => onAddToCart(prod, sz, 1, ev)} onBuyNow={onBuyNow} onSelect={onSelectProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { CreditCard, Truck, MessageSquare, Check, ShoppingBag, ShieldCheck, Tag } from 'lucide-react';
import { CartItem, Product, PageId } from '../types';
import { formatPKR, priceForSize, DELIVERY_TEXT, GIFT_WRAP_FEE } from '../data/products';
import { trackBeginCheckout, trackPurchase } from '../analytics';
import PerfumeImage from './PerfumeImage';
import Logo from './Logo';
import { API_BASE, openExternal } from '../api';

interface CheckoutViewProps {
  cartItems: CartItem[];
  appliedCouponCode: string | null;
  discountAmount: number;
  onClearCart: () => void;
  onNavigate: (page: PageId) => void;
  onSetOrderTrackingReference: (orderRef: string, orderDetails: any) => void;
  giftWrap: boolean;
}

export default function CheckoutView({
  cartItems,
  appliedCouponCode,
  discountAmount,
  onClearCart,
  onNavigate,
  onSetOrderTrackingReference,
  giftWrap
}: CheckoutViewProps) {
  
  // Billing form states
  const [billingName, setBillingName] = useState('');
  const [billingPhone, setBillingPhone] = useState('');
  const [billingEmail, setBillingEmail] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [billingCity, setBillingCity] = useState('');
  const [billingProvince, setBillingProvince] = useState('Punjab');
  
  // Payment methods selection
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'easypaisa'>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Math totals
  const subtotal = useMemo(() => cartItems.reduce((acc, item) => acc + priceForSize(item.product, item.selectedSize) * item.quantity, 0), [cartItems]);
  const giftWrapAmount = giftWrap ? GIFT_WRAP_FEE : 0;
  const finalTotal = subtotal - discountAmount + giftWrapAmount;

  // Delivery estimate: dispatch within 24h, delivery 3-5 working days
  const deliveryEstimate = useMemo(() => {
    const fmt = (d: Date) => d.toLocaleDateString('en-PK', { weekday: 'short', day: 'numeric', month: 'short' });
    const addWorking = (from: Date, days: number) => {
      const d = new Date(from);
      let added = 0;
      while (added < days) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() !== 0) added++;
      }
      return d;
    };
    const now = new Date();
    return `${fmt(addWorking(now, 3))} – ${fmt(addWorking(now, 5))}`;
  }, []);

  React.useEffect(() => { trackBeginCheckout(finalTotal); /* once on mount */ // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [phoneError, setPhoneError] = useState('');

  // Build the WhatsApp order slip text
  const buildSlipMessage = (order: any) => {
    let itemsText = '';
    order.items.forEach((item: any, i: number) => {
      itemsText += `${i + 1}. ${item.name} (${item.size}) x${item.quantity} - Rs. ${(item.price * item.quantity).toLocaleString()}\n`;
    });
    const paymentLabel =
      order.paymentMethod === 'easypaisa' ? 'EasyPaisa Mobile' : 'Cash on Delivery';
    return `⚜ *ZARBADSHAH PERFUMES ORDER* ⚜
Reference: *${order.orderId}*
Date: ${order.date}

*CUSTOMER DETAILS:*
Name: ${order.customerName}
Phone: ${order.phone}
Address: ${order.address}

*FRAGRANCES ORDERED:*
${itemsText}
Subtotal: Rs. ${order.subtotal.toLocaleString()}
Discount: Rs. ${order.discount.toLocaleString()}
*Grand Total:* *Rs. ${order.total.toLocaleString()}*

*Payment Method:* ${paymentLabel}

Please verify my order. Thank you!`;
  };

  // Handle Order Placement: save order to backend (Netlify Forms) + open WhatsApp slip
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!billingName || !billingPhone || !billingAddress || !billingCity) return;

    // Pakistani mobile validation (03XXXXXXXXX)
    const cleanPhone = billingPhone.replace(/[\s-]/g, '');
    if (!/^03\d{9}$/.test(cleanPhone)) {
      setPhoneError('Please enter a valid mobile number, e.g. 03001234567');
      return;
    }
    setPhoneError('');
    setIsSubmitting(true);

    // 1. Generate unique royal order reference
    const orderRef = `ZB-WEB-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderDetails = {
      orderId: orderRef,
      items: cartItems.map(item => ({
        name: item.product.name,
        size: item.selectedSize,
        quantity: item.quantity,
        price: priceForSize(item.product, item.selectedSize)
      })),
      customerName: billingName,
      phone: cleanPhone,
      address: `${billingAddress}, ${billingCity}, ${billingProvince}`,
      email: billingEmail,
      paymentMethod: paymentMethod,
      subtotal: subtotal,
      discount: discountAmount,
      total: finalTotal,
      date: new Date().toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: 'Order Received'
    };

    // 2. Save the order in the backend; the server assigns the ZB-001 series number
    let finalOrderId = orderRef;
    try {
      const res = await fetch(`${API_BASE}/api/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: orderDetails.customerName,
          phone: orderDetails.phone,
          email: orderDetails.email || '',
          address: billingAddress,
          city: billingCity,
          province: billingProvince,
          couponCode: appliedCouponCode || '',
          giftWrap: giftWrap,
          items: orderDetails.items,
          subtotal: orderDetails.subtotal,
          discount: orderDetails.discount,
          total: orderDetails.total,
          paymentMethod: orderDetails.paymentMethod
        })
      });
      const data = await res.json();
      if (data && data.ok && data.orderId) finalOrderId = data.orderId;
    } catch { /* WhatsApp slip still carries the order with the fallback reference */ }
    orderDetails.orderId = finalOrderId;
    trackPurchase(finalOrderId, finalTotal);

    // 3. Keep a copy on this device for order tracking
    try { localStorage.setItem('zarbadshah-last-order', JSON.stringify(orderDetails)); } catch { /* ignore */ }

    // 4. Open WhatsApp with the full order slip to Zarbadshah (03001211872)
    const slipUrl = `https://wa.me/923001211872?text=${encodeURIComponent(buildSlipMessage(orderDetails))}`;
    openExternal(slipUrl);

    // 5. Go to the Thank You page
    setTimeout(() => {
      setIsSubmitting(false);
      onSetOrderTrackingReference(finalOrderId, orderDetails);
      onClearCart();
      onNavigate('thank-you');
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-300" id="checkout-view-container">
      <div>
          
          <div className="border-b border-gold-400/10 pb-6 mb-10 text-center sm:text-left">
            <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.3em] block">SECURE CHECKOUT</span>
            <h1 className="text-3xl font-display font-bold text-white tracking-wider">Checkout</h1>
            <div className="w-12 h-[1px] bg-gold-400 mx-auto sm:mx-0 mt-4" />
          </div>

          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left side: Form fields & payment (lg:col-span-7) */}
            <div className="lg:col-span-7 space-y-8 font-sans">
              
              {/* Billing Info Group */}
              <div className="p-6 sm:p-8 bg-plum-900 border border-gold-400/20 rounded-none space-y-6">
                <h3 className="text-white font-display text-base font-bold tracking-wider flex items-center gap-2 border-b border-gold-400/10 pb-3">
                  <Truck className="w-5 h-5 text-gold-400" />
                  <span>1. Shipping & Billing Details</span>
                </h3>

                <div className="space-y-4">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-sm text-gray-200 font-semibold">Recipient Full Name *</label>
                    <input
                      type="text"
                      value={billingName}
                      onChange={(e) => setBillingName(e.target.value)}
                      placeholder="e.g. Zain Ul Abideen"
                      className="w-full bg-black text-base text-white placeholder-gray-400 px-3.5 py-3 border border-gold-400/20 focus:border-gold-400/50 outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone Number */}
                    <div className="space-y-1">
                      <label className="text-sm text-gray-200 font-semibold">WhatsApp / Phone Number *</label>
                      <input
                        type="tel"
                        value={billingPhone}
                        onChange={(e) => setBillingPhone(e.target.value)}
                        placeholder="e.g. 03001234567"
                        className="w-full bg-black text-base text-white placeholder-gray-400 px-3.5 py-3 border border-gold-400/20 focus:border-gold-400/50 outline-none"
                        required
                      />
                      {phoneError ? (
                        <span className="text-sm text-rose-300 block">{phoneError}</span>
                      ) : (
                        <span className="text-sm text-gray-300 block">Delivery coordination aur verification ke liye zaroori hai.</span>
                      )}
                    </div>

                    {/* Email address */}
                    <div className="space-y-1">
                      <label className="text-sm text-gray-200 font-semibold">Email Address (Optional)</label>
                      <input
                        type="email"
                        value={billingEmail}
                        onChange={(e) => setBillingEmail(e.target.value)}
                        placeholder="e.g. zain@gmail.com"
                        className="w-full bg-black text-base text-white placeholder-gray-400 px-3.5 py-3 border border-gold-400/20 focus:border-gold-400/50 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Shipping Address */}
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-sm text-gray-200 font-semibold">Street Address *</label>
                      <input
                        type="text"
                        value={billingAddress}
                        onChange={(e) => setBillingAddress(e.target.value)}
                        placeholder="House / Apartment #, Street Name, Area Name"
                        className="w-full bg-black text-base text-white placeholder-gray-400 px-3.5 py-3 border border-gold-400/20 focus:border-gold-400/50 outline-none"
                        required
                      />
                    </div>

                    {/* City selection */}
                    <div className="space-y-1">
                      <label className="text-sm text-gray-200 font-semibold">City *</label>
                      <input
                        type="text"
                        value={billingCity}
                        onChange={(e) => setBillingCity(e.target.value)}
                        placeholder="e.g. Lahore, Karachi"
                        className="w-full bg-black text-base text-white placeholder-gray-400 px-3.5 py-3 border border-gold-400/20 focus:border-gold-400/50 outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm text-gray-200 font-semibold">Province *</label>
                    <select
                      value={billingProvince}
                      onChange={(e) => setBillingProvince(e.target.value)}
                      className="w-full bg-black text-base text-white px-3.5 py-3 border border-gold-400/20 focus:border-gold-400/50 outline-none"
                      required
                    >
                      {['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan', 'Gilgit-Baltistan', 'Azad Kashmir', 'Islamabad'].map(p => (
                        <option key={p} value={p} className="bg-neutral-950">{p}</option>
                      ))}
                    </select>
                  </div>

                </div>
              </div>

              {/* Payment Methods Group */}
              <div className="p-6 sm:p-8 bg-plum-900 border border-gold-400/20 rounded-none space-y-6">
                <h3 className="text-white font-display text-base font-bold tracking-wider flex items-center gap-2 border-b border-gold-400/10 pb-3">
                  <CreditCard className="w-5 h-5 text-gold-400" />
                  <span>2. Select Payment Method</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* COD */}
                  <label 
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 border rounded-none cursor-pointer flex flex-col justify-between h-28 transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-gold-400 bg-gold-400/10 text-gold-300'
                        : 'border-gold-400/20 bg-black hover:border-gold-400/50 text-gray-400'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-wider">Cash on Delivery</span>
                      <input type="radio" checked={paymentMethod === 'cod'} onChange={() => {}} className="accent-gold-450" />
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                      Pay <strong className="text-white">{formatPKR(finalTotal)}</strong> in cash to the courier representative when your royal fragrances arrive at your doorstep.
                    </p>
                  </label>

                  {/* EasyPaisa */}
                  <label 
                    onClick={() => setPaymentMethod('easypaisa')}
                    className={`p-4 border rounded-none cursor-pointer flex flex-col justify-between h-28 transition-all ${
                      paymentMethod === 'easypaisa'
                        ? 'border-gold-400 bg-gold-400/10 text-gold-300'
                        : 'border-gold-400/20 bg-black hover:border-gold-400/50 text-gray-400'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">EasyPaisa Mobile</span>
                      <input type="radio" checked={paymentMethod === 'easypaisa'} onChange={() => {}} className="accent-gold-450" />
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                      Transfer directly to our corporate EasyPaisa mobile account prior to delivery. Details shown on success page.
                    </p>
                  </label>

                </div>

                {/* EasyPaisa account details if selected */}
                {paymentMethod === 'easypaisa' && (
                  <div className="p-4 bg-black border border-gold-400/20 rounded-none text-xs text-gray-400 leading-relaxed space-y-2 animate-in slide-in-from-top-2">
                    <span className="text-gold-400 text-[10px] font-bold uppercase tracking-wider block">⚜ EASYPAISA ACCOUNT DETAILS:</span>
                    <p>Title: <strong>Zarbadshah Perfumes</strong><br />EasyPaisa Mobile Account Number: <strong>0344-1211053</strong></p>
                    <span className="text-[9px] text-gray-600 block mt-1">Please take a screenshot of your transfer receipt and send it to our WhatsApp after order placement for instant verification!</span>
                  </div>
                )}

              </div>

            </div>

            {/* Right side: Itemized receipt review & submit trigger (lg:col-span-5) */}
            <div className="lg:col-span-5 p-6 bg-plum-900 border border-gold-400/20 rounded-none space-y-6 font-sans">
              
              <h3 className="text-white font-display text-sm font-bold uppercase tracking-wider border-b border-gold-400/10 pb-3">Review Order</h3>
              
              {/* Simple scrollbox listing items */}
              <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                {cartItems.map((item) => {
                  const itemPrice = priceForSize(item.product, item.selectedSize);
                  return (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center justify-between text-xs py-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-black rounded-none overflow-hidden flex-shrink-0">
                          <PerfumeImage src={item.product.image} alt={item.product.name} fallbackTitle={item.product.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-white font-medium">{item.product.name}</p>
                          <span className="text-[9px] text-gray-500 uppercase">{item.selectedSize} | x{item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-mono text-gold-300 font-bold">{formatPKR(itemPrice * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>

              {/* Totals panel */}
              <div className="border-t border-gold-400/10 pt-4 space-y-3 text-xs">
                <div className="flex justify-between text-gray-400">
                  <span>Items Subtotal</span>
                  <span className="font-mono text-white font-medium">{formatPKR(subtotal)}</span>
                </div>
                
                {appliedCouponCode && (
                  <div className="flex justify-between text-emerald-400">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" /> Coupon: {appliedCouponCode}
                    </span>
                    <span className="font-mono font-medium">- {formatPKR(discountAmount)}</span>
                  </div>
                )}
                
                {giftWrap && (
                  <div className="flex justify-between text-gray-300">
                    <span>Gift Wrapping</span>
                    <span className="text-white font-medium">{formatPKR(giftWrapAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-300">
                  <span>Delivery</span>
                  <span className="text-emerald-300 font-bold uppercase tracking-widest text-xs">Free Delivery</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Delivery Estimate</span>
                  <span className="text-white font-medium">{deliveryEstimate}</span>
                </div>
                <p className="text-gray-300 text-sm">{DELIVERY_TEXT}</p>

                <div className="border-t border-gold-400/10 pt-4 flex justify-between text-white font-bold text-sm sm:text-base">
                  <span className="font-display uppercase tracking-wider">Order Total</span>
                  <span className="text-gold-300 font-mono font-bold">{formatPKR(finalTotal)}</span>
                </div>
              </div>

              <div className="border border-gold-400/25 bg-black p-4 text-sm text-gray-200 leading-relaxed space-y-2">
                <p><strong className="text-gold-300">Agla step:</strong> "Place Secure Order" dabane par aap ki order slip WhatsApp mein khul jayegi — bas <strong className="text-white">Send</strong> daba dein taake hum order foran confirm kar saken. Order is website par bhi save ho jayega aur aap use track kar sakenge.</p>
                {paymentMethod === 'cod' && <p>Cash on Delivery: delivery ke waqt courier ko <strong className="text-white">{formatPKR(finalTotal)}</strong> cash dein.</p>}
                {paymentMethod === 'easypaisa' && <p>EasyPaisa: <strong className="text-white">{formatPKR(finalTotal)}</strong> 0344-1211053 (Zarbadshah Perfumes) par bhejen aur screenshot WhatsApp par bhej dein.</p>}
                <p className="text-gray-300">Order karne se aap hamari 7-day exchange policy se mutafiq hain. Koi credit card darkaar nahi.</p>
              </div>

              {/* Place order Trigger button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 min-h-[44px] bg-gold-400 hover:bg-gold-300 disabled:bg-neutral-800 disabled:text-gray-500 text-black text-sm font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  id="checkout-place-order-btn"
                >
                  {isSubmitting ? (
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Place Secure Order</span>
                    </>
                  )}
                </button>
              </div>


            </div>

          </form>

        </div>
    </div>
  );
}

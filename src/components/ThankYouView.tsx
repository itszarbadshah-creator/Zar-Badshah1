import React from 'react';
import { CheckCircle2, MessageSquare, PackageSearch, ShoppingBag, Truck, PhoneCall, Wallet, ClipboardCheck } from 'lucide-react';
import { PageId } from '../types';
import { formatPKR } from '../data/products';
import Logo from './Logo';

interface ThankYouViewProps {
  order: any | null;
  onNavigate: (page: PageId) => void;
}

function buildSlipMessage(o: any): string {
  const lines = [
    'Assalamualaikum Zarbadshah, I have placed an order on your website.',
    '',
    `Order Reference: ${o.orderId}`,
    `Date: ${o.date}`,
    '',
    `Name: ${o.customerName}`,
    `Phone: ${o.phone}`,
    o.email ? `Email: ${o.email}` : '',
    `Address: ${o.address}`,
    '',
    'Items:',
    ...o.items.map((i: any) => `- ${i.name} (${i.size}) x${i.quantity} - Rs. ${(i.price * i.quantity).toLocaleString()}`),
    '',
    `Subtotal: Rs. ${Number(o.subtotal).toLocaleString()}`,
    o.discount ? `Discount: -Rs. ${Number(o.discount).toLocaleString()}` : '',
    'Shipping: FREE',
    `Grand Total: Rs. ${Number(o.total).toLocaleString()}`,
    `Payment Method: ${o.paymentMethod === 'easypaisa' ? 'EasyPaisa' : 'Cash on Delivery'}`,
    '',
    'Please confirm my order. Shukriya!'
  ].filter(Boolean);
  return lines.join('\n');
}

export default function ThankYouView({ order, onNavigate }: ThankYouViewProps) {
  const o = order || (() => {
    try {
      const raw = localStorage.getItem('zarbadshah-last-order');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const slipUrl = o ? `https://wa.me/923001211872?text=${encodeURIComponent(buildSlipMessage(o))}` : 'https://wa.me/923001211872';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 animate-in fade-in duration-300" id="thank-you-view">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Logo variant="emblem" size="lg" glow={true} />
        </div>
        <div className="flex justify-center mb-4">
          <CheckCircle2 className="w-16 h-16 text-gold-400" />
        </div>
        <span className="text-[10px] text-gold-400 font-bold uppercase tracking-[0.35em] block">Order Confirmed</span>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-wide mt-3">Shukriya! Thank You</h1>
        <p className="text-gray-300 text-sm mt-4 max-w-xl mx-auto leading-relaxed">
          {o
            ? <>Aap ka order mil gaya hai, <span className="text-gold-300 font-semibold">{o.customerName}</span>. Zarbadshah ki royal khushboo jald aap tak pohanchay gi.</>
            : 'Aap ka order mil gaya hai. Zarbadshah ki royal khushboo jald aap tak pohanchay gi.'}
        </p>
        {o && (
          <div className="inline-flex items-center gap-3 mt-6 px-6 py-3 border border-gold-400/40 bg-gold-400/10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold-300 font-bold">Order Reference</span>
            <span className="text-lg font-mono font-bold text-white">{o.orderId}</span>
          </div>
        )}
      </div>

      {o && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 text-left">
          {/* Order summary */}
          <div className="border border-gold-400/15 bg-[#0d0510] p-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4" /> Order Summary
            </h2>
            <div className="mt-5 space-y-3">
              {o.items.map((i: any, idx: number) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-200">{i.name} <span className="text-gray-500">({i.size}) x{i.quantity}</span></span>
                  <span className="text-white font-semibold">{formatPKR(i.price * i.quantity)}</span>
                </div>
              ))}
              <div className="border-t border-gold-400/10 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatPKR(o.subtotal)}</span></div>
                {o.discount > 0 && (
                  <div className="flex justify-between text-emerald-400"><span>Discount</span><span>-{formatPKR(o.discount)}</span></div>
                )}
                <div className="flex justify-between text-gray-400"><span>Shipping</span><span className="text-emerald-400 font-semibold">FREE</span></div>
                <div className="flex justify-between text-base font-bold text-white border-t border-gold-400/10 pt-3">
                  <span>Grand Total</span><span className="text-gold-300">{formatPKR(o.total)}</span>
                </div>
              </div>
            </div>
            <div className="mt-5 text-sm text-gray-400 space-y-1">
              <p><span className="text-gray-500">Name:</span> {o.customerName}</p>
              <p><span className="text-gray-500">Phone:</span> {o.phone}</p>
              <p><span className="text-gray-500">Address:</span> {o.address}</p>
              <p><span className="text-gray-500">Payment:</span> {o.paymentMethod === 'easypaisa' ? 'EasyPaisa' : 'Cash on Delivery'}</p>
            </div>
          </div>

          {/* Payment + next steps */}
          <div className="space-y-6">
            <div className="border border-gold-400/15 bg-[#0d0510] p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400 flex items-center gap-2">
                <Wallet className="w-4 h-4" /> Payment
              </h2>
              {o.paymentMethod === 'easypaisa' ? (
                <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                  EasyPaisa par <span className="text-white font-semibold">{formatPKR(o.total)}</span> bhejen:
                  <br />Account: <span className="text-gold-300 font-mono">0344-1211053</span>
                  <br />Title: <span className="text-white">Zarbadshah Perfumes</span>
                  <br />Payment ke baad screenshot WhatsApp par bhej dein taake order jald dispatch ho.
                </p>
              ) : (
                <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                  Cash on Delivery: parcel milne par courier ko <span className="text-white font-semibold">{formatPKR(o.total)}</span> ada karen. Koi advance payment nahi chahiye.
                </p>
              )}
            </div>

            <div className="border border-gold-400/15 bg-[#0d0510] p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400 flex items-center gap-2">
                <Truck className="w-4 h-4" /> What Happens Next
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-gray-300">
                <li className="flex gap-3"><span className="text-gold-400 font-bold">1.</span> WhatsApp par order slip bhej dein (neeche button hai) — is se order foran confirm ho jata hai.</li>
                <li className="flex gap-3"><span className="text-gold-400 font-bold">2.</span> Hum call ya WhatsApp par aap se order confirm karenge.</li>
                <li className="flex gap-3"><span className="text-gold-400 font-bold">3.</span> Order 24 ghante ke andar dispatch ho jayega (TCS / Leopards).</li>
                <li className="flex gap-3"><span className="text-gold-400 font-bold">4.</span> Delivery aam tor par 2–4 working days mein ho jati hai.</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
        <a
          href={slipUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-[1.02]"
        >
          <MessageSquare className="w-4 h-4" /> Send Slip on WhatsApp
        </a>
        <button
          onClick={() => onNavigate('order-tracking')}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 gold-gradient-bg text-black text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
        >
          <PackageSearch className="w-4 h-4" /> Track Your Order
        </button>
        <button
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-gold-400/40 text-gold-300 hover:text-white hover:border-gold-300 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" /> Continue Shopping
        </button>
      </div>

      <p className="text-center text-gray-500 text-xs mt-10 flex items-center justify-center gap-2">
        <PhoneCall className="w-3.5 h-3.5" />
        Koi sawal ho to WhatsApp karen: <span className="text-gold-300">0300-1211872</span> (Mon–Sat, 9 AM – 9 PM)
      </p>
      <p className="text-center text-gold-400/70 font-display tracking-[0.3em] text-xs mt-6 uppercase">Zarbadshah — The Scent of Royalty</p>
    </div>
  );
}

import React from 'react';
import { PageId } from '../types';

export default function NotFoundView({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center" id="not-found-view">
      <p className="text-gold-400 text-sm font-bold tracking-[0.35em] uppercase">404</p>
      <h1 className="text-4xl font-display font-bold text-white mt-4">Ye page nahi mila</h1>
      <p className="text-gray-300 mt-4 text-base leading-relaxed">
        Maaf kijiye, jo page aap dhoond rahe hain woh yahan nahi hai. Link purana ho sakta hai ya ghalat likha gaya ho.
      </p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <button onClick={() => onNavigate('shop')} className="px-6 py-3 gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">
          Perfumes Dekhen
        </button>
        <button onClick={() => onNavigate('home')} className="px-6 py-3 border border-gold-400/50 text-gold-300 text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">
          Home Par Jayen
        </button>
        <button onClick={() => onNavigate('order-tracking')} className="px-6 py-3 border border-white/20 text-white text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">
          Order Track Karen
        </button>
      </div>
    </div>
  );
}

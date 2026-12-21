import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, Check, CheckSquare } from 'lucide-react';
import { PageId } from '../types';
import Logo from './Logo';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in duration-300" id="about-view-container">
      
      {/* Editorial Header */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
        <div className="flex justify-center mb-2">
          <Logo variant="emblem" size="md" glow={true} className="h-16 w-16" />
        </div>
        <span className="text-[10px] text-gold-400 font-bold uppercase tracking-[0.35em] block">OUR STORY</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-wider">About Zarbadshah</h1>
        <p className="text-gray-400 text-xs font-sans">
          The heritage of royal Pakistani perfumery meets modern European formulation.
        </p>
        <div className="w-12 h-[1px] bg-gold-400 mx-auto mt-4" />
      </div>

      {/* Main Grid: Story & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
        
        {/* Left: Beautiful Typography Scent Manifesto */}
        <div className="space-y-6">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-gold-400/10 border border-gold-400/20 text-gold-400 text-[10px] uppercase font-bold tracking-widest rounded-none">
            ⚜ Established 2024 · Mansehra, Pakistan
          </span>
          <h2 className="text-2xl sm:text-3xl font-display text-white font-bold leading-tight">
            Crafting Splendid Royal Olfactory Experiences
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed font-sans">
            Zarbadshah Perfumes was born out of a simple yet profound realization: that high-end, long-lasting, royal fragrances should be accessible to perfume enthusiasts in Pakistan without the exorbitant international designer markups. 
          </p>
          <p className="text-gray-400 text-xs leading-relaxed font-sans">
            Our name, <strong>Zarbadshah</strong>, means the "Golden Emperor" — a title that guides everything we make. Founded in 2024 in Mansehra by <strong>Huzaifa</strong>, Zarbadshah blends high-concentration fragrance oils into long-lasting perfumes with honest performance: Majnu 12+ hours, Dream 8–12 hours, Laila 6–8 hours. Our physical outlet is Ahsaniya Cash & Carry, Balakot, and we deliver across Pakistan with Cash on Delivery.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('shop')}
              className="px-6 py-3 bg-gold-400 hover:bg-gold-300 text-black text-xs font-bold uppercase tracking-[0.15em] rounded-none transition-all duration-200 cursor-pointer"
            >
              Explore Our Fragrances
            </button>
          </div>
        </div>

        {/* Right: Immersive Text block styled like a Luxury Plaquet */}
        <div className="p-8 sm:p-10 bg-plum-900 border border-gold-400/20 rounded-none relative shadow-2xl space-y-6">
          <div className="absolute top-0 right-10 -translate-y-1/2 w-10 h-10 rounded-none bg-gold-400 text-black flex items-center justify-center font-display font-bold text-xl">
            ⚜
          </div>
          
          <h3 className="text-white font-display text-lg tracking-wider font-semibold">The Zarbadshah Vows</h3>
          
          <ul className="space-y-4 text-xs text-gray-300 font-sans">
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white block font-medium">Honest Longevity</strong>
                High-concentration blends with per-scent lasting stated plainly on every product page — Majnu 12+ hours, Dream 8–12 hours, Laila 6–8 hours.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white block font-medium">Premium Glass Bottles</strong>
                Each scent comes in a premium glass bottle with royal packaging, made to protect the fragrance and look beautiful on your shelf.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-white block font-medium">Exquisite Customer Care</strong>
                Our team provides custom fragrance guidance directly via WhatsApp to ensure you receive your perfect match.
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Founder & Outlet (checklist item 21) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        <div className="p-8 bg-plum-900 border border-gold-400/20">
          <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.3em]">Founder</span>
          <h2 className="text-2xl font-display font-bold text-white mt-3">Huzaifa — Founder, Zarbadshah</h2>
          <p className="text-gray-200 text-base mt-3 leading-relaxed">
            Huzaifa ne 2024 mein Mansehra se Zarbadshah ki bunyad rakhi — aik hi maqsad ke saath: Pakistan ke logon ko shahi, dairpa khushbuen munasib qeemat par milen, baghair jhoote daawon ke. Har khushbu ki lasting aur projection website par sachai se likhi jati hai.
          </p>
          <p className="text-gray-300 text-base mt-3">Sawal ho to WhatsApp par seedha baat karen: <a className="text-gold-300 underline" href="https://wa.me/923001211872" target="_blank" rel="noopener noreferrer">0300 1211872</a></p>
        </div>
        <div className="p-8 bg-plum-900 border border-gold-400/20">
          <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.3em]">Physical Outlet</span>
          <h2 className="text-2xl font-display font-bold text-white mt-3">Ahsaniya Cash & Carry, Balakot</h2>
          <p className="text-gray-200 text-base mt-3 leading-relaxed">
            Zarbadshah perfumes Balakot mein Ahsaniya Cash & Carry par bhi dastiyab hain. Head office Mansehra mein hai; online orders poore Pakistan mein TCS/Leopards ke zariye 3–5 working days mein pohanchte hain.
          </p>
          <a className="inline-flex items-center gap-2 mt-4 px-5 py-3 min-h-[44px] border border-gold-400/50 text-gold-300 text-sm font-bold uppercase tracking-wider" href="https://www.google.com/maps/search/?api=1&query=Ahsaniya+Cash+%26+Carry+Balakot" target="_blank" rel="noopener noreferrer">
            Google Maps Par Dekhen
          </a>
          <p className="text-gray-300 text-base mt-4">Email: <a className="text-gold-300 underline" href="mailto:support@zarbadshah.com">support@zarbadshah.com</a></p>
        </div>
      </div>

      {/* Brand Values / Production stages */}
      <div className="border-t border-gold-400/10 pt-20">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] text-gold-400 font-bold uppercase tracking-[0.35em] block">THE PURSUIT OF PERFECTION</span>
          <h2 className="text-2xl font-display text-white font-bold tracking-wider">Our Scent Crafting Process</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="p-6 bg-plum-900 border border-gold-400/10 hover:border-gold-400/30 rounded-none text-center space-y-3 transition-colors duration-300">
            <span className="text-gold-400 font-display font-bold text-2xl">01</span>
            <h3 className="text-white font-display text-sm font-semibold uppercase tracking-wider">Oil Sourcing</h3>
            <p className="text-gray-400 text-xs leading-relaxed font-sans">
              We select quality fragrance oils — oud, jasmine, rose, amber and musks — from trusted suppliers.
            </p>
          </div>
          
          {/* Step 2 */}
          <div className="p-6 bg-plum-900 border border-gold-400/10 hover:border-gold-400/30 rounded-none text-center space-y-3 transition-colors duration-300">
            <span className="text-gold-400 font-display font-bold text-2xl">02</span>
            <h3 className="text-white font-display text-sm font-semibold uppercase tracking-wider">Sartorial Blending</h3>
            <p className="text-gray-400 text-xs leading-relaxed font-sans">
              Meticulous calculations are made in clean rooms, maturing the compositions for weeks to achieve perfect balance and safety.
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 bg-plum-900 border border-gold-400/10 hover:border-gold-400/30 rounded-none text-center space-y-3 transition-colors duration-300">
            <span className="text-gold-400 font-display font-bold text-2xl">03</span>
            <h3 className="text-white font-display text-sm font-semibold uppercase tracking-wider">Magnetic Sealing</h3>
            <p className="text-gray-400 text-xs leading-relaxed font-sans">
              Bottled in heavy frosted glass and secured under signature metallic sprayers, then beautifully boxed in gold-accented packaging.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

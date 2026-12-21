import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { guides } from '../data/guides';

export default function GuidesView({ onOpenGuide }: { onOpenGuide: (slug: string) => void }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14" id="guides-view">
      <div className="text-center">
        <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.35em]">Perfume Guides</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mt-3">Khushbu ki Rehnumai</h1>
        <p className="text-gray-300 mt-3 text-base max-w-2xl mx-auto">Majnu, Laila aur Dream ke baare mein sachhi maloomat — lasting, mauqa aur tohfe ke intekhab par mukammal rehnumaen.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {guides.map(g => (
          <article key={g.slug} className="bg-[#150510] border border-gold-400/20 p-6 flex flex-col">
            <BookOpen className="w-7 h-7 text-gold-400" />
            <h2 className="text-white font-display font-bold text-xl mt-4 leading-snug">{g.title}</h2>
            <p className="text-gray-300 text-base mt-3 leading-relaxed flex-1">{g.intro}</p>
            <button onClick={() => onOpenGuide(g.slug)} className="inline-flex items-center gap-2 text-gold-300 text-sm font-bold uppercase tracking-wider mt-5 cursor-pointer min-h-[44px]">
              Parhen <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

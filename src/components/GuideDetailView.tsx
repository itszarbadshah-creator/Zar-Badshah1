import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageId } from '../types';
import { guides } from '../data/guides';
import { products, formatPKR } from '../data/products';

interface Props {
  slug: string;
  onNavigate: (p: PageId) => void;
  onSelectProduct: (id: string) => void;
  onOpenGuide: (slug: string) => void;
}

export default function GuideDetailView({ slug, onNavigate, onSelectProduct, onOpenGuide }: Props) {
  const guide = guides.find(g => g.slug === slug);
  useEffect(() => {
    if (guide) document.title = `${guide.title} | Zarbadshah`;
  }, [guide]);
  if (!guide) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-display font-bold text-white">Ye rehnuma nahi mili</h1>
        <button onClick={() => onNavigate('guides')} className="mt-6 px-6 py-3 gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">Saari Rehnumaen Dekhen</button>
      </div>
    );
  }
  const related = guide.relatedProductIds.map(id => products.find(p => p.id === id)).filter(Boolean);
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-14" id="guide-detail-view">
      <button onClick={() => onNavigate('guides')} className="inline-flex items-center gap-2 text-gold-300 text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">
        <ArrowLeft className="w-4 h-4" /> Rehnumaen
      </button>
      <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mt-4 leading-tight">{guide.title}</h1>
      <p className="text-gray-300 text-lg mt-5 leading-relaxed">{guide.intro}</p>
      {guide.sections.map(sec => (
        <section key={sec.heading} className="mt-10">
          <h2 className="text-2xl font-display font-bold text-gold-300">{sec.heading}</h2>
          <p className="text-gray-200 text-base mt-3 leading-relaxed">{sec.body}</p>
        </section>
      ))}
      <section className="mt-14 border-t border-gold-400/20 pt-8">
        <h2 className="text-xl font-display font-bold text-white">Is Rehnuma Mein Mazkoor Perfumes</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
          {related.map(p => p && (
            <button key={p.id} onClick={() => onSelectProduct(p.id)} className="text-left bg-[#150510] border border-gold-400/20 p-3 cursor-pointer">
              <img src={p.image} alt={`${p.name} perfume bottle by Zarbadshah`} className="w-full h-28 object-cover bg-[#241019]" loading="lazy" />
              <p className="text-white font-bold mt-2">{p.name}</p>
              <p className="text-gold-400 text-sm">{formatPKR(p.price)}</p>
            </button>
          ))}
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-xl font-display font-bold text-white">Mazeed Rehnumaen</h2>
        <div className="mt-4 space-y-2">
          {guides.filter(g => g.slug !== guide.slug).map(g => (
            <button key={g.slug} onClick={() => onOpenGuide(g.slug)} className="block text-gold-300 underline text-base cursor-pointer min-h-[44px] text-left">{g.title}</button>
          ))}
        </div>
      </section>
    </article>
  );
}

import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../data/products';

interface Props {
  products: Product[];
  onSelectProduct: (id: string) => void;
}

const QUESTIONS = [
  {
    q: 'Ye perfume kis ke liye hai?',
    options: [
      { label: 'Mere liye (mard)', score: { majnu: 2, dream: 1 } },
      { label: 'Mere liye (khatoon)', score: { laila: 2, dream: 1 } },
      { label: 'Gift ke liye', score: { 'royal-trio-combo': 2, dream: 1 } },
      { label: 'Rozana istemal, koi bhi', score: { dream: 2 } }
    ]
  },
  {
    q: 'Kis tarah ki khushbu pasand hai?',
    options: [
      { label: 'Gehri, purkashish, leather-amber', score: { majnu: 3 } },
      { label: 'Narm, phoolon wali, romantic', score: { laila: 3 } },
      { label: 'Taaza, saaf, hawa-daar', score: { dream: 3 } },
      { label: 'Sab kuch try karna hai', score: { 'royal-trio-combo': 3 } }
    ]
  },
  {
    q: 'Khushbu kitni der rehni chahiye?',
    options: [
      { label: '12 ghante se zyada, raat bhar', score: { majnu: 2 } },
      { label: '8–12 ghante, poora din', score: { dream: 2 } },
      { label: '6–8 ghante, halki aur narm', score: { laila: 2 } },
      { label: 'Mauqe ke hisaab se alag alag', score: { 'royal-trio-combo': 2 } }
    ]
  }
];

export default function ScentFinderView({ products, onSelectProduct }: Props) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const done = step >= QUESTIONS.length;

  const choose = (score: Record<string, number>) => {
    setScores(prev => {
      const next = { ...prev };
      Object.entries(score).forEach(([k, v]) => { next[k] = (next[k] || 0) + v; });
      return next;
    });
    setStep(step + 1);
  };

  const winnerId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'dream';
  const winner = products.find(p => p.id === winnerId) || products[0];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14" id="scent-finder-view">
      <div className="text-center">
        <span className="text-xs text-gold-400 font-bold uppercase tracking-[0.35em]">Scent Finder</span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mt-3">Apni Khushbu Chunen</h1>
        <p className="text-gray-300 mt-3 text-base">Teen sawalon ke jawab dein, hum aap ke liye behtareen Zarbadshah perfume tajweez karenge.</p>
      </div>

      {!done ? (
        <div className="mt-10 bg-[#150510] border border-gold-400/20 p-6 sm:p-8">
          <p className="text-gold-400 text-sm font-bold">Sawal {step + 1} / {QUESTIONS.length}</p>
          <h2 className="text-white text-xl font-display font-bold mt-2">{QUESTIONS[step].q}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            {QUESTIONS[step].options.map(opt => (
              <button
                key={opt.label}
                onClick={() => choose(opt.score)}
                className="text-left px-5 py-4 border border-gold-400/30 text-gray-100 text-base hover:border-gold-400 hover:bg-gold-400/10 transition cursor-pointer min-h-[44px]"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-10 bg-[#150510] border border-gold-400/30 p-6 sm:p-8 text-center">
          <Sparkles className="w-8 h-8 text-gold-400 mx-auto" />
          <p className="text-gold-400 text-sm font-bold uppercase tracking-widest mt-3">Aap ke liye tajweez</p>
          <img src={winner.image} alt={`${winner.name} perfume bottle by Zarbadshah`} className="w-44 h-44 object-cover mx-auto mt-5 bg-[#241019]" />
          <h2 className="text-white text-3xl font-display font-bold mt-4">{winner.name}</h2>
          <p className="text-gray-300 mt-2 text-base">{winner.shortDescription}</p>
          <p className="text-gold-400 font-bold text-lg mt-3">{formatPKR(winner.price)} <span className="text-gray-400 text-sm font-normal">({winner.sizes[0]})</span></p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <button onClick={() => onSelectProduct(winner.id)} className="inline-flex items-center gap-2 px-6 py-3 gold-gradient-bg text-black text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">
              {winner.name} Dekhen <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => { setStep(0); setScores({}); }} className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white text-sm font-bold uppercase tracking-wider cursor-pointer min-h-[44px]">
              <RotateCcw className="w-4 h-4" /> Dobara Try Karen
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-5">Yaqeen nahi? Pehle <button className="text-gold-300 underline cursor-pointer" onClick={() => onSelectProduct('tester-5ml')}>5ml Tester (Rs. 499)</button> se try kar lein.</p>
        </div>
      )}
    </div>
  );
}

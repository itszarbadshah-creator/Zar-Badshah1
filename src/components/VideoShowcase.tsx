import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Film } from 'lucide-react';

interface RoyalFilm {
  id: string;
  title: string;
  caption: string;
  src: string;
  poster: string;
}

const films: RoyalFilm[] = [
  {
    id: 'crown-returns',
    title: 'The Crown Returns',
    caption: 'A new era. A new presence. The same royal soul.',
    src: '/videos/crown-returns.mp4',
    poster: '/videos/crown-returns.jpg'
  },
  {
    id: 'three-scents',
    title: 'Three Scents. Three Stories.',
    caption: 'Majnu, Laila and Dream. One royal identity.',
    src: '/videos/three-scents.mp4',
    poster: '/videos/three-scents.jpg'
  },
  {
    id: 'laila',
    title: 'Laila — Become Your Identity',
    caption: 'Some fragrances do not just complete your look, they become your identity.',
    src: '/videos/laila.mp4',
    poster: '/videos/laila.jpg'
  },
  {
    id: 'dream',
    title: 'Dream — Made for Every Soul',
    caption: 'An ethereal, celestial scent for him and her.',
    src: '/videos/dream.mp4',
    poster: '/videos/dream.jpg'
  },
  {
    id: 'royal-price',
    title: 'The Royal Price Reveal',
    caption: 'Luxury fragrance, now more affordable than ever.',
    src: '/videos/royal-price.mp4',
    poster: '/videos/royal-price.jpg'
  },
  {
    id: 'perfume-talk',
    title: 'The Perfume Talk by Zarbadshah',
    caption: 'Explore the world of perfumes and discover the art of fragrance.',
    src: '/videos/perfume-talk.mp4',
    poster: '/videos/perfume-talk.jpg'
  }
];

function FilmCard({ film, index }: { film: RoyalFilm; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12 }}
      className="group relative bg-plum-900 border border-gold-400/20 overflow-hidden hover:border-gold-400/60 transition-all duration-300 shadow-2xl"
      id={`royal-film-${film.id}`}
    >
      <div className="relative aspect-[9/16] max-h-[520px] w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={film.src}
          poster={film.poster}
          preload="none"
          playsInline
          controls={playing}
          onEnded={() => setPlaying(false)}
          className="w-full h-full object-cover"
        />
        {!playing && (
          <button
            onClick={handlePlay}
            aria-label={`Play ${film.title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/35 group-hover:bg-black/25 transition-colors duration-300 cursor-pointer"
          >
            <span className="flex items-center justify-center w-16 h-16 rounded-full border border-gold-400/70 bg-black/60 text-gold-400 group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.35)]">
              <Play className="w-6 h-6 ml-1" />
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-white font-display text-sm tracking-wide font-semibold group-hover:text-gold-400 transition-colors duration-200">
          {film.title}
        </h3>
        <p className="text-gray-400 text-xs mt-1.5 leading-relaxed font-sans">{film.caption}</p>
      </div>
    </motion.div>
  );
}

export default function VideoShowcase() {
  return (
    <section className="py-24 bg-black border-t border-gold-400/10 relative overflow-hidden scroll-mt-24" id="royal-films-section">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.05)_0,transparent_55%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-12 space-y-2"
        >
          <span className="text-[10px] text-gold-400 font-bold uppercase tracking-[0.35em] block">
            <Film className="w-4 h-4 inline-block mr-2 -mt-0.5" />
            Watch the Royalty
          </span>
          <h2 className="text-3xl font-display text-white font-bold tracking-wider">Royal Films</h2>
          <p className="text-gray-400 text-xs leading-relaxed max-w-sm mx-auto mt-2">
            Our fragrances in motion. Tap any film to watch, and follow the journey on TikTok and Instagram.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="royal-films-grid">
          {films.map((film, index) => (
            <FilmCard key={film.id} film={film} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'emblem' | 'full' | 'horizontal';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
}

export function LogoEmblem({ className = '', glow = false }: { className?: string; glow?: boolean }) {
  return (
    <img
      src="/images/logo-emblem.png"
      alt="Zarbadshah emblem"
      className={`object-contain ${glow ? 'drop-shadow-[0_0_15px_rgba(212,175,55,0.45)]' : ''} ${className}`}
    />
  );
}

export default function Logo({
  className = '',
  variant = 'full',
  size = 'md',
  glow = false,
}: LogoProps) {
  const sizeClasses = {
    xs: 'h-8',
    sm: 'h-12',
    md: 'h-20',
    lg: 'h-32',
    xl: 'h-48 md:h-64',
  };

  if (variant === 'emblem') {
    return <LogoEmblem className={`${sizeClasses[size]} ${className}`} glow={glow} />;
  }

  if (variant === 'horizontal') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <LogoEmblem className="h-14 w-14" glow={glow} />
        <div className="flex flex-col items-start">
          <span className="font-display text-lg sm:text-xl font-bold tracking-[0.25em] gold-shine-text leading-none">
            ZARBADSHAH
          </span>
          <span className="text-[7.5px] tracking-[0.3em] text-gold-400 font-sans uppercase mt-1 font-medium">
            The Scent of Royalty
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src="/images/logo-full.png"
      alt="Zarbadshah — The Scent of Royalty"
      className={`object-contain ${sizeClasses[size]} w-auto ${glow ? 'drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]' : ''} ${className}`}
    />
  );
}

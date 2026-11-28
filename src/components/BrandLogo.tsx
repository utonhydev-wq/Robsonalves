import { useState } from 'react';
import { BRAND } from '../data/brand';

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export function BrandLogo({ className = 'h-28 w-auto', priority = false }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="inline-flex flex-col items-center justify-center rounded-2xl border border-[#D4A359]/30 bg-[#141111] px-6 py-4 text-center"
        aria-label={BRAND.fullName}
      >
        <span className="font-display text-2xl font-semibold tracking-wider text-[#F6F1EA]">
          {BRAND.name}
        </span>
        <span className="mt-1 text-xs tracking-[0.22em] text-[#D4A359]">
          {BRAND.subtitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={BRAND.logoUrl}
      alt={BRAND.fullName}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={`object-contain select-none ${className}`}
    />
  );
}

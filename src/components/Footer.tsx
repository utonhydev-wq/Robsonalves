import { MapPin, Star } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon } from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#060505] py-16 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label="Voltar ao início"
          className="inline-block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A359]"
        >
          <BrandLogo className="h-24 w-auto sm:h-28" />
        </a>

        <h2 className="mt-5 font-display text-xl font-semibold tracking-wide text-[#F6F1EA] sm:text-2xl">
          {BRAND.fullName}
        </h2>

        <a
          href={BRAND.links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#D4A359] transition-colors duration-200 hover:text-[#E8C78B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A359]"
        >
          <span>Instagram: {BRAND.instagramHandle}</span>
        </a>

        {/* Footer Action Buttons */}
        <div className="mt-8 flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={BRAND.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-[#120F0F] px-5 py-2.5 text-sm font-medium text-[#F6F1EA] transition-all duration-200 hover:border-[#E25C74]/60 hover:bg-[#1A1315] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359]"
          >
            <InstagramIcon className="h-4 w-4 text-[#E25C74]" />
            <span>Instagram</span>
          </a>

          <a
            href={BRAND.links.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-[#120F0F] px-5 py-2.5 text-sm font-medium text-[#F6F1EA] transition-all duration-200 hover:border-[#D4A359]/60 hover:bg-[#191512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359]"
          >
            <MapPin className="h-4 w-4 text-[#D4A359]" aria-hidden="true" />
            <span>Como chegar</span>
          </a>

          <a
            href={BRAND.links.googleReview}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-[#120F0F] px-5 py-2.5 text-sm font-medium text-[#F6F1EA] transition-all duration-200 hover:border-[#D4A359]/60 hover:bg-[#191512] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359]"
          >
            <Star className="h-4 w-4 text-[#D4A359]" aria-hidden="true" />
            <span>Avaliar no Google</span>
          </a>
        </div>

        <p className="mt-10 font-display text-lg italic text-[#E8C78B] sm:text-xl">
          &ldquo;Esperamos você para brindar bons momentos!&rdquo;
        </p>

        <div className="mt-10 w-full border-t border-white/[0.07] pt-6 text-xs text-[#AEA49A]">
          © {currentYear} {BRAND.fullName}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

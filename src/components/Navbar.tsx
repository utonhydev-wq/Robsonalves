import { MapPin } from 'lucide-react';
import { BRAND } from '../data/brand';

const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#horarios', label: 'Horários' },
  { href: '#localizacao', label: 'Localização' },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080707]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-display shrink-0 whitespace-nowrap text-lg font-semibold tracking-wide text-[#F6F1EA] transition-colors duration-200 hover:text-[#E8C78B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A359]"
        >
          Robson Alves
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#AEA49A] transition-colors duration-200 hover:text-[#F6F1EA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A359]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center">
          <a
            href={BRAND.links.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#D4A359] px-4 py-2 text-xs font-semibold tracking-wide text-[#0A0807] transition-all duration-200 hover:bg-[#E8C78B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C78B] sm:text-sm"
          >
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Como chegar</span>
          </a>
        </div>
      </div>
    </header>
  );
}

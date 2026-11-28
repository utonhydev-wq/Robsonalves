import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Wine, X } from 'lucide-react';
import { BRAND, GALLERY_ITEMS } from '../data/brand';
import { InstagramIcon } from './Icons';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-heading"
      className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4A359]">
              Galeria de drinks e experiências
            </p>
            <h2
              id="galeria-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#F6F1EA] sm:text-4xl"
            >
              Cores, taças e apresentações que encantam
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#AEA49A]">
              Inspire-se nos detalhes visuais dos nossos drinks e do ambiente. Toque em qualquer imagem para ampliar.
            </p>
          </div>

          <a
            href={BRAND.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl border border-[#D4A359]/35 bg-[#141111] px-5 py-2.5 text-sm font-medium text-[#F6F1EA] transition-all duration-200 hover:border-[#D4A359] hover:bg-[#1B1615] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359]"
          >
            <InstagramIcon className="h-4 w-4 text-[#E25C74]" />
            <span>Ver mais no {BRAND.instagramHandle}</span>
          </a>
        </div>

        {/* Responsive Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {GALLERY_ITEMS.map((item, index) => {
            const isFailed = Boolean(failedImages[item.id]);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ampliar imagem: ${item.themeLabel}`}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141111] text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] sm:aspect-[4/4] lg:aspect-[4/3]"
              >
                {isFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1514] via-[#120E0E] to-[#1A1013] p-6 text-center">
                    <Wine className="h-8 w-8 text-[#D4A359]/70" aria-hidden="true" />
                    <span className="mt-3 text-sm font-medium text-[#F6F1EA]">
                      {item.themeLabel}
                    </span>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                )}

                {/* Measured gradient scrim for WCAG AA legibility */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-95"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 sm:p-5">
                  <span className="text-sm font-medium text-[#F6F1EA] sm:text-[15px]">
                    {item.themeLabel}
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-black/50 text-[#F6F1EA] backdrop-blur-sm transition-colors duration-200 group-hover:border-[#D4A359]/60 group-hover:text-[#E8C78B]"
                    aria-hidden="true"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeItem.themeLabel}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="mb-3 flex w-full items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-[#AEA49A] tabular-nums">
                <span className="font-medium text-[#F6F1EA]">{activeItem.themeLabel}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar visualização ampliada"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#161313] text-[#F6F1EA] transition-colors duration-200 hover:border-[#D4A359] hover:text-[#E8C78B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Enlarged Photo */}
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#100D0D]">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-full object-contain"
              />

              {/* Previous / Next Controls */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="Imagem anterior"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-black/70 text-[#F6F1EA] backdrop-blur-sm transition-colors duration-200 hover:border-[#D4A359] hover:text-[#E8C78B] focus-visible:outline-2 focus-visible:outline-[#D4A359] sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/15 bg-black/70 text-[#F6F1EA] backdrop-blur-sm transition-colors duration-200 hover:border-[#D4A359] hover:text-[#E8C78B] focus-visible:outline-2 focus-visible:outline-[#D4A359] sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <p className="mt-3 text-center text-sm text-[#AEA49A]">{activeItem.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}

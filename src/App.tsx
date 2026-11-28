import { useState } from 'react';
import { ArrowUpRight, MapPin, Navigation, Star, Wine } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BrandLogo } from './components/BrandLogo';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HoursSection } from './components/HoursSection';
import { InstagramIcon } from './components/Icons';
import { Navbar } from './components/Navbar';
import { StatusIndicator } from './components/StatusIndicator';
import { BRAND } from './data/brand';
import { useBusinessStatus } from './utils/businessHours';

const QUICK_ACCESS_ITEMS = [
  {
    id: 'instagram',
    label: 'Instagram',
    description: BRAND.instagramHandle,
    href: BRAND.links.instagram,
    accentClass: 'group-hover:border-[#E25C74]/55 group-hover:bg-[#191114]',
    iconBgClass: 'bg-[#C9354D]/15 text-[#E25C74]',
  },
  {
    id: 'localizacao',
    label: 'Como chegar',
    description: 'Abrir rota no Google Maps',
    href: BRAND.links.maps,
    accentClass: 'group-hover:border-[#D4A359]/55 group-hover:bg-[#191511]',
    iconBgClass: 'bg-[#D4A359]/15 text-[#E8C78B]',
  },
  {
    id: 'avaliar',
    label: 'Avaliar no Google',
    description: 'Compartilhe sua experiência',
    href: BRAND.links.googleReview,
    accentClass: 'group-hover:border-[#D4A359]/55 group-hover:bg-[#191511]',
    iconBgClass: 'bg-[#D4A359]/15 text-[#E8C78B]',
  },
] as const;

export default function App() {
  const businessStatus = useBusinessStatus();
  const prefersReducedMotion = useReducedMotion();
  const [heroImageError, setHeroImageError] = useState(false);
  const [aboutImageError, setAboutImageError] = useState(false);

  const revealInitial = prefersReducedMotion ? false : { opacity: 0, y: 14 };
  const revealAnimate = { opacity: 1, y: 0 };

  return (
    <div className="min-h-screen bg-[#080707] text-[#F6F1EA]">
      <Navbar />

      <main>
        {/* 1. PRIMEIRA TELA — APRESENTAÇÃO */}
        <section
          id="inicio"
          aria-labelledby="hero-heading"
          className="relative isolate overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
        >
          {/* Full-bleed atmospheric background with measured scrim */}
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            {!heroImageError && (
              <img
                src={BRAND.heroImage}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImageError(true)}
                className="h-full w-full object-cover object-center opacity-35"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-[#080707]/85 via-[#080707]/75 to-[#080707]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,163,89,0.14)_0%,rgba(201,53,77,0.06)_38%,transparent_72%)]" />
          </div>

          <div className="mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
            {/* Official Brand Logo (unmodified, original proportions & colors) */}
            <motion.div
              initial={revealInitial}
              animate={revealAnimate}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center"
            >
              <div
                className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,163,89,0.18)_0%,rgba(201,53,77,0.1)_48%,transparent_75%)] blur-2xl"
                aria-hidden="true"
              />
              <BrandLogo
                priority
                className="relative h-32 w-auto drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)] sm:h-40 md:h-44"
              />
            </motion.div>

            {/* Brand Title */}
            <motion.div
              initial={revealInitial}
              animate={revealAnimate}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <p className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F6F1EA] sm:text-3xl">
                {BRAND.name}
              </p>
              <p className="mt-1.5 text-sm font-medium tracking-[0.26em] text-[#D4A359] sm:text-base">
                {BRAND.subtitle}
              </p>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              id="hero-heading"
              initial={revealInitial}
              animate={revealAnimate}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.12] font-semibold tracking-tight text-[#F6F1EA]"
            >
              Mais que drinks, experiências que ficam na memória.
            </motion.h1>

            {/* Complementary Text */}
            <motion.p
              initial={revealInitial}
              animate={revealAnimate}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#AEA49A] sm:text-lg"
            >
              Um espaço pensado especialmente em você! Venha aproveitar bons momentos, drinks especiais e experiências únicas.
            </motion.p>

            {/* Primary & Secondary Presentation Buttons */}
            <motion.div
              initial={revealInitial}
              animate={revealAnimate}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4"
            >
              <a
                href={BRAND.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#D4A359] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0A0807] transition-all duration-200 hover:bg-[#E8C78B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C78B] sm:text-[15px]"
              >
                <InstagramIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Conheça nosso Instagram</span>
              </a>

              <a
                href={BRAND.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-[#D4A359]/45 bg-[#120F0F]/85 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F6F1EA] backdrop-blur-sm transition-all duration-200 hover:border-[#D4A359] hover:bg-[#1B1615] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] sm:text-[15px]"
              >
                <MapPin className="h-[18px] w-[18px] shrink-0 text-[#D4A359]" aria-hidden="true" />
                <span>Como chegar</span>
              </a>
            </motion.div>

            {/* Automatic Live Open/Closed Indicator */}
            <motion.div
              initial={revealInitial}
              animate={revealAnimate}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex w-full justify-center"
            >
              <StatusIndicator status={businessStatus} variant="hero" />
            </motion.div>
          </div>
        </section>

        {/* 2. BOTÕES DE ACESSO RÁPIDO */}
        <section
          aria-label="Acesso rápido"
          className="border-t border-white/[0.06] bg-[#0B0909] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
              {QUICK_ACCESS_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex min-h-[84px] items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#131010] p-5 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] ${item.accentClass}`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${item.iconBgClass}`}
                      aria-hidden="true"
                    >
                      {item.id === 'instagram' && <InstagramIcon className="h-6 w-6" />}
                      {item.id === 'localizacao' && <MapPin className="h-6 w-6" />}
                      {item.id === 'avaliar' && <Star className="h-6 w-6" />}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-base font-semibold text-[#F6F1EA] sm:text-lg">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[#AEA49A] sm:text-sm">
                        {item.description}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#AEA49A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8C78B]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SOBRE O ESTABELECIMENTO */}
        <section
          id="sobre"
          aria-labelledby="sobre-heading"
          className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium text-[#D4A359]">
                  Sobre o estabelecimento
                </p>
                <h2
                  id="sobre-heading"
                  className="mt-2 text-3xl font-semibold tracking-tight text-[#F6F1EA] sm:text-4xl"
                >
                  Uma experiência especial espera por você!
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#AEA49A] sm:text-lg sm:leading-8">
                  Um espaço pensado especialmente em você! No Robson Alves Cocktails &amp; Drinks, cada detalhe faz parte da experiência. Drinks especiais, apresentações criativas e um ambiente para aproveitar bons momentos com amigos e pessoas especiais.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-6 text-sm text-[#E8C78B]/90">
                  <span>Drinks especiais</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>Apresentações criativas</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>Ambiente acolhedor</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141111] sm:min-h-[360px]">
                  {aboutImageError ? (
                    <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1414] via-[#120E0E] to-[#1A1013] p-8 text-center">
                      <Wine className="h-10 w-10 text-[#D4A359]/75" aria-hidden="true" />
                      <p className="mt-3 font-display text-lg text-[#F6F1EA]">
                        {BRAND.fullName}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={BRAND.aboutImage}
                      alt="Ambiente acolhedor do Robson Alves Cocktails & Drinks com drinks especiais servidos à mesa"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={() => setAboutImageError(true)}
                      className="h-full w-full object-cover lg:h-full"
                    />
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. GALERIA DE DRINKS E EXPERIÊNCIAS */}
        <GallerySection />

        {/* 5. HORÁRIO DE FUNCIONAMENTO */}
        <HoursSection status={businessStatus} />

        {/* 6. LOCALIZAÇÃO & AVALIAÇÕES DO GOOGLE */}
        <section
          id="localizacao"
          aria-label="Localização e avaliações no Google"
          className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
              {/* Localização Card */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4A359]/25 bg-gradient-to-br from-[#171210] via-[#120F0E] to-[#100D0D] p-7 sm:p-10">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4A359]/15 text-[#E8C78B]">
                    <Navigation className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-6 text-sm font-medium text-[#D4A359]">
                    Localização
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F6F1EA] sm:text-3xl">
                    Estamos esperando por você!
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#AEA49A]">
                    Venha conhecer nosso espaço e aproveitar uma experiência especial.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={BRAND.links.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#D4A359] px-6 py-3.5 text-sm font-semibold tracking-wider text-[#0A0807] transition-all duration-200 hover:bg-[#E8C78B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C78B] sm:w-auto"
                  >
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>ABRIR NO GOOGLE MAPS</span>
                  </a>
                </div>
              </div>

              {/* Avaliações no Google Card */}
              <div
                id="avaliacoes"
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9354D]/25 bg-gradient-to-br from-[#181012] via-[#120D0E] to-[#100D0D] p-7 sm:p-10"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C9354D]/15 text-[#E25C74]">
                    <Star className="h-6 w-6 fill-current" aria-hidden="true" />
                  </div>
                  <p className="mt-6 text-sm font-medium text-[#E25C74]">
                    Avaliações no Google
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F6F1EA] sm:text-3xl">
                    Sua opinião é muito importante!
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#AEA49A]">
                    Gostou da experiência? Compartilhe sua opinião e ajude outras pessoas a conhecerem nosso trabalho. Sua avaliação faz toda a diferença!
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={BRAND.links.googleReview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-[#D4A359]/50 bg-[#1B1413] px-6 py-3.5 text-sm font-semibold tracking-wider text-[#F6F1EA] transition-all duration-200 hover:border-[#D4A359] hover:bg-[#241B19] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] sm:w-auto"
                  >
                    <Star className="h-4 w-4 shrink-0 fill-[#D4A359] text-[#D4A359]" aria-hidden="true" />
                    <span>AVALIAR NO GOOGLE</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

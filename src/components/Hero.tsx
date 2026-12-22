import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_FAN_CARDS, type PillarId } from '../data/studioData';

interface HeroProps {
  onSelectHeroPackage: (pillarId: PillarId, packageId: string) => void;
}

const HERO_CARD_CONFIG: Record<
  string,
  { packageId: string; hoverHint: string }
> = {
  'hero-1': {
    packageId: 'grazing-picnic',
    hoverHint: 'From $24 / guest',
  },
  'hero-2': {
    packageId: 'milestone-suite',
    hoverHint: '$85 flat',
  },
  'hero-3': {
    packageId: 'twilight-lantern',
    hoverHint: '$78 flat',
  },
  'hero-4': {
    packageId: 'bespoke-hatbox',
    hoverHint: '$95 flat',
  },
  'hero-5': {
    packageId: 'canvas-cork-duo',
    hoverHint: '$145 flat',
  },
  'hero-6': {
    packageId: 'luxe-sleepover',
    hoverHint: 'From $32 / guest',
  },
};

// Symmetrical hand-of-cards curved arch for the 6 desktop cards
const ARC_REST_POSITIONS = [
  { rotate: -6, y: 22 },
  { rotate: -3.2, y: 6 },
  { rotate: -1, y: -3 },
  { rotate: 1, y: -3 },
  { rotate: 3.2, y: 6 },
  { rotate: 6, y: 22 },
];

export default function Hero({ onSelectHeroPackage }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const totalCards = HERO_FAN_CARDS.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCards);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalCards]);

  const handlePrev = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
  };

  const handleNext = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev + 1) % totalCards);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const activeCard = HERO_FAN_CARDS[activeIndex];
  const activeConfig = HERO_CARD_CONFIG[activeCard.id] ?? {
    packageId: 'grazing-picnic',
    hoverHint: 'Build quote',
  };
  const nextCard = HERO_FAN_CARDS[(activeIndex + 1) % totalCards];
  const prevCard = HERO_FAN_CARDS[(activeIndex - 1 + totalCards) % totalCards];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#F8F6F4] pt-20 pb-7 sm:pt-24 md:min-h-[100dvh] md:pt-[5rem] md:pb-7"
    >
      {/* Subtle Non-Clipped Studio Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-ambient-slow absolute top-6 left-1/2 h-[300px] w-[320px] -translate-x-1/2 rounded-full bg-[#F5D3DF]/26 blur-3xl sm:h-[380px] sm:w-[560px]" />
        <div className="animate-ambient-reverse absolute top-44 -left-24 h-[240px] w-[240px] rounded-full bg-[#F2E3D5]/40 blur-3xl sm:h-[320px] sm:w-[320px]" />
        <div className="animate-ambient-slow absolute right-[-90px] bottom-16 h-[220px] w-[220px] rounded-full bg-[#F6D6E2]/22 blur-3xl sm:h-[300px] sm:w-[300px]" />
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage:
              'radial-gradient(#D5C5C9 0.75px, transparent 0.75px)',
            backgroundSize: '28px 28px',
            maskImage:
              'radial-gradient(ellipse 75% 65% at 50% 42%, black 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 65% at 50% 42%, black 30%, transparent 100%)',
          }}
        />
      </div>

      {/* Headline & CTAs */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <h1 className="animate-hero-reveal max-w-3xl text-balance text-[2.2rem] leading-[1.08] font-semibold tracking-tight text-[#1B1417] sm:text-5xl lg:text-[3.45rem] lg:leading-[1.05]">
          Colourful gatherings, styled with{' '}
          <span className="inline-block pl-0.5 font-serif text-[1.12em] font-normal italic text-[#B02E58]">
            effortless grace.
          </span>
        </h1>

        <p
          className="animate-hero-reveal mt-3.5 max-w-xl text-sm leading-relaxed text-[#5C5055] sm:text-base lg:text-[1.05rem]"
          style={{ animationDelay: '70ms' }}
        >
          Bespoke garden picnics, milestone room styling, and curated gift hampers across Bulawayo.
        </p>

        <div
          className="animate-hero-reveal mt-5 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:justify-center sm:gap-3.5"
          style={{ animationDelay: '130ms' }}
        >
          <a
            href="#quote-builder"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#C83E6B] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(200,62,107,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A93158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B] sm:px-7"
          >
            Build a Quote
          </a>
          <a
            href="#lookbook"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/85 bg-white/75 px-4 py-2.5 text-sm font-medium text-[#1B1417] whitespace-nowrap shadow-[0_8px_24px_-12px_rgba(59,13,30,0.2)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B1417]/30 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1417] sm:px-7"
          >
            View Lookbook
          </a>
        </div>
      </div>

      {/* MOBILE (<md): Interactive Layered Glass Deck */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-[360px] px-4 md:hidden">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto h-[330px] w-full select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-0 h-[280px] w-[78%] -rotate-6 overflow-hidden rounded-3xl border-[3px] border-white/90 bg-[#EAE4E0] opacity-75 shadow-md transition-all duration-500"
          >
            <img
              src={prevCard.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-0 h-[280px] w-[78%] rotate-6 overflow-hidden rounded-3xl border-[3px] border-white/90 bg-[#EAE4E0] opacity-75 shadow-md transition-all duration-500"
          >
            <img
              src={nextCard.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectHeroPackage(activeCard.pillarId, activeConfig.packageId)
            }
            aria-label={`Price ${activeCard.caption} in the Quote Builder`}
            className="group relative z-10 mx-auto block h-[315px] w-[86%] overflow-hidden rounded-3xl border-4 border-white bg-[#EAE4E0] text-left shadow-[0_22px_45px_-16px_rgba(59,13,30,0.34)] transition-transform duration-300 active:scale-[0.98]"
          >
            <img
              key={activeCard.id}
              src={activeCard.image}
              alt={activeCard.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/30 bg-[#1B1417]/50 px-3.5 py-2.5 text-white backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-white">
                  {activeCard.caption}
                </p>
                <p className="text-[11px] text-[#F5D6DF] tabular-nums">
                  Tap to quote · {activeConfig.hoverHint}
                </p>
              </div>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#C83E6B] text-white">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between gap-3 rounded-full border border-white/80 bg-white/75 px-2 py-1.5 shadow-[0_8px_24px_-12px_rgba(59,13,30,0.16)] backdrop-blur-md">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous setup photo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B1417] shadow-xs transition-colors hover:text-[#C83E6B]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose hero setup">
            {HERO_FAN_CARDS.map((card, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show ${card.caption}`}
                  onClick={() => {
                    setIsPaused(true);
                    setActiveIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    selected
                      ? 'w-6 bg-[#C83E6B]'
                      : 'w-1.5 bg-[#1B1417]/20 hover:bg-[#1B1417]/40'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next setup photo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B1417] shadow-xs transition-colors hover:text-[#C83E6B]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* DESKTOP (md+): Symmetrical Curved Arc with Live Pop-Out & Sibling Parting */}
      <div className="relative z-10 mt-3 hidden w-full md:block lg:mt-4">
        <div className="mx-auto max-w-[1320px] px-8 lg:px-10">
          <div
            aria-label="Select any setup to price it in the Quote Builder"
            onMouseLeave={() => setHoveredIndex(null)}
            className="grid grid-cols-6 gap-0 px-4 pt-9 pb-10"
          >
            {HERO_FAN_CARDS.map((card, index) => {
              const config = HERO_CARD_CONFIG[card.id] ?? {
                packageId: 'grazing-picnic',
                hoverHint: 'Build quote',
              };
              const rest = ARC_REST_POSITIONS[index] ?? { rotate: 0, y: 0 };
              const isHovered = hoveredIndex === index;
              const hasOtherHovered =
                hoveredIndex !== null && hoveredIndex !== index;

              let transformValue = `translate3d(0px, ${rest.y}px, 0) rotate(${rest.rotate}deg) scale(1)`;
              let zIndexValue = index + 1;

              if (isHovered) {
                // Pop smoothly out of the curved stack without losing pointer coverage
                transformValue = `translate3d(0px, -18px, 0) rotate(0deg) scale(1.18)`;
                zIndexValue = 40;
              } else if (hasOtherHovered && hoveredIndex !== null) {
                const distance = index - hoveredIndex;
                const dir = distance < 0 ? -1 : 1;
                const absDist = Math.abs(distance);
                const pushX = dir * (absDist === 1 ? 26 : absDist === 2 ? 15 : 8);
                transformValue = `translate3d(${pushX}px, ${rest.y + 6}px, 0) rotate(${rest.rotate + dir * 1.4}deg) scale(0.96)`;
                zIndexValue = 15 - absDist;
              }

              return (
                <button
                  key={card.id}
                  type="button"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  onClick={() =>
                    onSelectHeroPackage(card.pillarId, config.packageId)
                  }
                  aria-label={`Select ${card.caption} in the Quote Builder`}
                  style={{
                    transform: transformValue,
                    zIndex: zIndexValue,
                    transition:
                      'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease, box-shadow 320ms ease, border-color 260ms ease',
                  }}
                  className={`relative origin-center overflow-hidden rounded-2xl border-4 bg-[#EAE4E0] text-left will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E6B] ${
                    index > 0 ? '-ml-5' : ''
                  } ${
                    isHovered
                      ? 'border-white shadow-[0_32px_68px_-14px_rgba(59,13,30,0.44)]'
                      : hasOtherHovered
                        ? 'border-white/85 opacity-75 shadow-[0_14px_30px_-16px_rgba(59,13,30,0.2)]'
                        : 'border-white/95 shadow-[0_18px_38px_-16px_rgba(59,13,30,0.24)]'
                  }`}
                >
                  <div className="aspect-[4/3.85] w-full bg-[#EAE4E0]">
                    <img
                      src={card.image}
                      alt={card.alt}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                        isHovered ? 'scale-[1.06]' : 'scale-100'
                      }`}
                    />
                  </div>

                  {/* Frosted Glass Caption Tag */}
                  <div
                    className={`pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-1.5 backdrop-blur-md transition-all duration-200 ${
                      isHovered
                        ? 'border-[#F5C2D2]/55 bg-[#3B0D1E]/88'
                        : 'border-white/30 bg-[#1B1417]/48'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate text-xs font-semibold tracking-tight text-white">
                        {card.caption}
                      </span>
                      <span
                        className={`block truncate text-[10px] text-[#F5C2D2] tabular-nums transition-all duration-200 ${
                          isHovered
                            ? 'mt-0.5 max-h-4 opacity-100'
                            : 'max-h-0 opacity-0'
                        }`}
                      >
                        {config.hoverHint}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-200 ${
                        isHovered ? 'bg-[#C83E6B]' : 'bg-white/15'
                      }`}
                    >
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isHovered ? 'translate-x-0.5 -translate-y-0.5' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Grounded Frosted Glass Studio Credibility Strip */}
          <div className="mx-auto mt-1 flex max-w-2xl items-center justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 rounded-full border border-white/85 bg-white/70 px-5 py-1.5 text-xs font-medium text-[#5C5055] shadow-[0_10px_28px_-14px_rgba(59,13,30,0.14)] backdrop-blur-xl">
              <span className="text-[#1B1417]">Suburbs, Bulawayo</span>
              <span aria-hidden="true" className="text-[#D4C5CA]">·</span>
              <span className="tabular-nums">13 transparent USD packages</span>
              <span aria-hidden="true" className="text-[#D4C5CA]">·</span>
              <span>Hover &amp; click any card to price it instantly</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

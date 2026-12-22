import { ArrowUpRight } from 'lucide-react';
import { DARK_SPOTLIGHTS } from '../data/studioData';

interface DarkShowcaseProps {
  onInspectPackage: (packageId: string) => void;
}

const SPOTLIGHT_META: Record<string, { eyebrow: string; gridClass: string; imgPos: string }> = {
  'spotlight-twilight': {
    eyebrow: 'For 2 · 3-hour evening slot',
    gridClass: 'lg:col-span-7',
    imgPos: 'object-center',
  },
  'spotlight-proposal': {
    eyebrow: 'Hotel, lodge or home · Full transformation',
    gridClass: 'lg:col-span-5',
    imgPos: 'object-[45%_65%]',
  },
  'spotlight-hatbox': {
    eyebrow: 'Same-day Bulawayo hand-delivery',
    gridClass: 'lg:col-span-5',
    imgPos: 'object-center',
  },
  'spotlight-sleepover': {
    eyebrow: 'Overnight indoor setup · Min. 4 guests',
    gridClass: 'lg:col-span-7',
    imgPos: 'object-center',
  },
};

export default function DarkShowcase({ onInspectPackage }: DarkShowcaseProps) {
  return (
    <section className="bg-[#3B0D1E] py-14 text-[#F8F6F4] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Signature setups built for the camera—and the room.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#E7D4DB] sm:mt-3 sm:text-base">
              Four client favourites ready to book as styled or tailor with your own colour palette in our studio estimator.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <a
              href="#quote-builder"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 text-xs font-medium text-[#F5C2D2] transition-colors hover:text-white sm:text-sm"
            >
              <span>Compare all 13 packages</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="text-xs font-medium text-[#F2B5C7] lg:hidden">
              Swipe →
            </span>
          </div>
        </div>

        {/* Horizontal snap carousel on mobile/tablet (<lg), unified 7/5 + 5/7 Bento Grid on lg+ */}
        <div className="no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-12 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {DARK_SPOTLIGHTS.map((item) => {
            const meta = SPOTLIGHT_META[item.id] ?? {
              eyebrow: 'Bulawayo Studio Package',
              gridClass: 'lg:col-span-6',
              imgPos: 'object-center',
            };

            return (
              <article
                key={item.id}
                className={`group flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#6E2942] bg-[#4C1328] transition-colors duration-200 hover:border-[#F2B5C7]/60 lg:w-auto lg:max-w-none ${meta.gridClass}`}
              >
                {/* Unified Card Photography */}
                <div className="relative h-48 w-full overflow-hidden bg-[#2D0916] sm:h-64 lg:h-72">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${meta.imgPos}`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D0916]/55 via-transparent to-transparent" />

                  <span className="absolute top-3.5 left-3.5 rounded-md border border-white/15 bg-[#2A0815]/85 px-2.5 py-1 text-xs font-semibold text-[#F8D6E0] backdrop-blur-md tabular-nums">
                    {item.priceTag}
                  </span>
                </div>

                {/* Unified Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7">
                  <div>
                    <p className="text-xs font-medium text-[#F2B5C7]">
                      {meta.eyebrow}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-white sm:mt-1.5 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#EAD8DF]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#6E2942]/80 pt-3.5 sm:mt-6 sm:pt-4">
                    <span className="text-xs text-[#D9BFC8]">
                      Setup &amp; pack-down
                    </span>
                    <button
                      type="button"
                      aria-label={`Inspect and price ${item.title}`}
                      onClick={() => onInspectPackage(item.packageId)}
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#C83E6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B5C7] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-sm"
                    >
                      <span>Inspect &amp; Price</span>
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

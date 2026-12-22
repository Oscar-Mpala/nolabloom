import { ArrowRight } from 'lucide-react';
import { PACKAGES, SERVICE_PILLARS, type PillarId } from '../data/studioData';

interface ServicePillarsProps {
  onOpenPillarDrawer: (pillarId: PillarId) => void;
}

export default function ServicePillars({ onOpenPillarDrawer }: ServicePillarsProps) {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-[#E5DDD8] bg-[#F8F6F4] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-[#1B1417] sm:text-4xl">
              Four ways we style Bulawayo gatherings
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6A5D62] sm:mt-3 sm:text-base">
              Clear USD tiers for intimate gardens, lively lawn socials, hotel suites, and delivered keepsake gifts.
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6A5D62] sm:text-sm">
            <span className="tabular-nums">
              {PACKAGES.length} bookable tiers · USD pricing
            </span>
            <span className="text-[#8D2348] sm:hidden">Swipe →</span>
          </div>
        </div>

        {/* Horizontal snap carousel on mobile (<sm), clean grid on sm+ */}
        <div className="no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {SERVICE_PILLARS.map((pillar) => {
            const tierCount = PACKAGES.filter(
              (pkg) => pkg.pillarId === pillar.id
            ).length;

            return (
              <article
                key={pillar.id}
                className="group flex w-[80vw] max-w-[310px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E5DDD8] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C83E6B]/45 hover:shadow-[0_14px_32px_-16px_rgba(27,20,23,0.14)] sm:w-auto sm:max-w-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4E0] sm:aspect-[4/3]">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      pillar.objectPosition ?? 'object-center'
                    }`}
                  />
                  <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-[#1B1417]/82 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md tabular-nums">
                    {pillar.startingPriceLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="text-xs font-medium text-[#8D2348] tabular-nums">
                      {tierCount} package tiers
                    </span>
                    <h3 className="mt-1 text-base font-semibold tracking-tight text-[#1B1417] sm:mt-1.5 sm:text-lg">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6A5D62] sm:mt-2">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#EAE4E0]/80 pt-3.5 sm:mt-6 sm:pt-4">
                    <button
                      type="button"
                      aria-label={`See packages and inclusions for ${pillar.title}`}
                      onClick={() => onOpenPillarDrawer(pillar.id)}
                      className="inline-flex min-h-[40px] w-full items-center justify-between gap-2 text-sm font-medium text-[#1B1417] transition-colors duration-150 hover:text-[#C83E6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B]"
                    >
                      <span>See Packages &amp; Inclusions</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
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

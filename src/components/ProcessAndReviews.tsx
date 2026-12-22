import { Star } from 'lucide-react';
import { CLIENT_REVIEWS, PROCESS_STEPS } from '../data/studioData';

function parseReviewDetail(detail: string) {
  const parts = detail.split(' · ').map((part) => part.trim());
  const bookedPackage = parts[0] ?? detail;
  const suburb = parts[1] ?? 'Bulawayo';
  const dateLabel = parts[2] ?? '';
  return { bookedPackage, suburb, dateLabel };
}

export default function ProcessAndReviews() {
  return (
    <>
      {/* Band 1: Connected 01-04 Studio Process */}
      <section className="border-t border-[#E5DDD8] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#1B1417] sm:text-4xl">
                How booking with our studio works
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6A5D62]">
                Clear timings, upfront USD pricing, and full clear-down once your guests leave.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-medium text-[#6A5D62]">
              <span className="rounded-md border border-[#EAE4E0] bg-[#F8F6F4] px-3 py-1.5">
                90-min pre-event setup
              </span>
              <span className="rounded-md border border-[#EAE4E0] bg-[#F8F6F4] px-3 py-1.5">
                Complimentary rain backup
              </span>
              <span className="rounded-md border border-[#EAE4E0] bg-[#F8F6F4] px-3 py-1.5">
                Suburbs, Bulawayo studio
              </span>
            </div>
          </div>

          {/* Connected Sequence: Vertical rail on mobile, dashed horizontal connector on lg+ */}
          <div className="relative mt-12">
            {/* Desktop Horizontal Dashed Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 right-[12%] left-[4%] hidden border-t border-dashed border-[#D6C6CC] lg:block"
            />

            <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-8">
              {PROCESS_STEPS.map((step, index) => {
                const isLast = index === PROCESS_STEPS.length - 1;
                const cleanNum = step.number.replace('.', '');

                return (
                  <li
                    key={step.number}
                    className="relative flex gap-4 lg:block"
                  >
                    {/* Mobile Vertical Timeline Rail */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-11 bottom-[-2rem] left-5 border-l border-dashed border-[#D6C6CC] lg:hidden"
                      />
                    )}

                    {/* Circular Number Badge */}
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EED3DC] bg-[#FBF0F3] text-xs font-semibold text-[#C83E6B] ring-4 ring-white tabular-nums">
                      {cleanNum}
                    </div>

                    <div className="pt-0.5 lg:mt-5 lg:pt-0">
                      <h3 className="text-lg font-semibold tracking-tight text-[#1B1417]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6A5D62]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Band 2: Full-Bleed Whisper Blush Client Reviews Band */}
      <section className="border-y border-[#EED9E0] bg-[#FBF0F3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#1B1417] sm:text-4xl">
                Notes from recent Bulawayo hosts
              </h2>
            </div>
            <p className="text-sm text-[#6A5D62]">
              Verified styling &amp; gifting bookings across Kumalo, Burnside, and Matopos Rd
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review) => {
              const { bookedPackage, suburb, dateLabel } = parseReviewDetail(
                review.setupDetail
              );

              return (
                <figure
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#EED9E0] bg-white p-7 shadow-[0_10px_30px_-16px_rgba(59,13,30,0.12)]"
                >
                  <div>
                    {/* 5-Star Rating + Booked Package Tag */}
                    <div className="flex flex-col items-start gap-3">
                      <div
                        className="flex items-center gap-0.5 text-[#C83E6B]"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={`${review.id}-star-${i}`}
                            className="h-4 w-4 fill-[#C83E6B] text-[#C83E6B]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <span className="inline-block rounded-md border border-[#F2DAE2] bg-[#FBF0F3] px-2.5 py-1 text-xs font-medium text-[#8D2348]">
                        Booked: {bookedPackage} · {suburb}
                      </span>
                    </div>

                    <blockquote className="mt-4 text-[15px] leading-relaxed text-[#1B1417]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 flex items-baseline justify-between gap-3 border-t border-[#F2E5E9] pt-4">
                    <p className="text-sm font-semibold text-[#1B1417]">
                      {review.author}
                    </p>
                    {dateLabel && (
                      <span className="text-xs text-[#6A5D62] tabular-nums">
                        {dateLabel}
                      </span>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

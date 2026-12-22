import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_ITEMS, PACKAGES, type PillarId } from '../data/studioData';

type FilterId = 'all' | PillarId;

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Setups' },
  { id: 'intimate', label: 'Intimate Tables' },
  { id: 'group', label: 'Group Socials' },
  { id: 'suite', label: 'Suites & Sleepovers' },
  { id: 'gifting', label: 'Gifting' },
];

const HIDDEN_DUPLICATE_IDS = new Set(['lb-picnic-pink', 'lb-keepsake-hamper']);

interface LookbookProps {
  onSelectLookbookPackage: (packageId: string) => void;
}

export default function Lookbook({ onSelectLookbookPackage }: LookbookProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [showAllMobile, setShowAllMobile] = useState(false);

  const packageLookup = useMemo(
    () => new Map(PACKAGES.map((pkg) => [pkg.id, pkg])),
    []
  );

  const curatedItems = useMemo(
    () => LOOKBOOK_ITEMS.filter((item) => !HIDDEN_DUPLICATE_IDS.has(item.id)),
    []
  );

  const filteredItems = useMemo(
    () =>
      activeFilter === 'all'
        ? curatedItems
        : curatedItems.filter((item) => item.pillarId === activeFilter),
    [activeFilter, curatedItems]
  );

  const handleFilterChange = (filter: FilterId) => {
    setActiveFilter(filter);
    setShowAllMobile(false);
  };

  const isSingleFeatured = filteredItems.length === 1;

  return (
    <section
      id="lookbook"
      className="scroll-mt-24 border-t border-[#E5DDD8] bg-[#F8F6F4] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#1B1417] sm:text-4xl">
              Recent Bulawayo lookbook
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6A5D62]">
              Select any setup to inspect full package inclusions and load it straight into the Quote Builder.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter lookbook by service category"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = tab.id === activeFilter;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? 'bg-[#1B1417] text-white'
                      : 'border border-[#E5DDD8] bg-white text-[#6A5D62] hover:border-[#1B1417]/40 hover:text-[#1B1417]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-Item Filter View */}
        {isSingleFeatured ? (
          (() => {
            const item = filteredItems[0];
            const pkg = packageLookup.get(item.packageId);
            return (
              <div className="mt-10 overflow-hidden rounded-2xl border border-[#E5DDD8] bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative h-72 bg-[#EAE4E0] sm:h-80 lg:col-span-7 lg:h-[400px]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className={`h-full w-full object-cover ${item.objectPosition ?? 'object-center'}`}
                    />
                    {pkg && (
                      <span className="absolute top-4 left-4 rounded-md bg-[#1B1417]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md tabular-nums">
                        {pkg.priceLabel}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <p className="text-xs font-medium text-[#C83E6B]">
                        {item.neighbourhood} · {item.meta}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#1B1417]">
                        {item.title}
                      </h3>
                      {pkg && (
                        <>
                          <p className="mt-3 text-sm leading-relaxed text-[#6A5D62]">
                            {pkg.stylingContext}
                          </p>
                          <ul className="mt-5 space-y-2 border-t border-[#EAE4E0] pt-5 text-sm text-[#1B1417]">
                            {pkg.inclusions.slice(0, 3).map((inc) => (
                              <li key={inc} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C83E6B]"
                                />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>

                    <div className="mt-6 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectLookbookPackage(item.packageId)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1B1417] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#C83E6B]"
                      >
                        <span>Inspect Package &amp; Price</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()
        ) : (
          /* Uniform-Height Bento Grid with High-Contrast Frosted Glass Captions */
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {filteredItems.map((item, index) => {
              const pkg = packageLookup.get(item.packageId);
              const hiddenOnMobile = !showAllMobile && index >= 4;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Inspect ${item.title} (${item.neighbourhood})`}
                  onClick={() => onSelectLookbookPackage(item.packageId)}
                  className={`group relative h-[280px] overflow-hidden rounded-2xl border border-[#E5DDD8] bg-[#EAE4E0] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B] sm:h-[320px] lg:h-[360px] ${
                    activeFilter === 'all' ? item.bentoSpan : 'md:col-span-6'
                  } ${hiddenOnMobile ? 'hidden md:block' : 'block'}`}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      item.objectPosition ?? 'object-center'
                    }`}
                  />

                  {/* Deepened Bottom Scrim for Bright Photography */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  />

                  {/* Top Price Tag */}
                  {pkg && (
                    <span className="absolute top-4 left-4 rounded-md border border-white/15 bg-[#1B1417]/82 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md tabular-nums">
                      {pkg.priceLabel}
                    </span>
                  )}

                  {/* Frosted Glass Caption Bar matching Hero Cards */}
                  <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-[#1B1417]/58 px-4 py-3 text-white backdrop-blur-md transition-colors duration-200 group-hover:border-[#F5C2D2]/40 group-hover:bg-[#3B0D1E]/78">
                    <div className="min-w-0">
                      <p className="truncate text-xs text-[#F5D6DF]">
                        {item.neighbourhood} · {item.meta}
                      </p>
                      <h3 className="mt-0.5 truncate text-base font-semibold tracking-tight text-white sm:text-lg">
                        {item.title}
                      </h3>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-colors duration-150 group-hover:border-[#C83E6B] group-hover:bg-[#C83E6B]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Mobile Cap Toggle (<md) */}
        {!isSingleFeatured && filteredItems.length > 4 && (
          <div className="mt-6 flex justify-center md:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E5DDD8] bg-white px-6 py-2.5 text-sm font-medium text-[#1B1417] transition-colors hover:border-[#1B1417]"
            >
              {showAllMobile
                ? 'Show Fewer Setups'
                : `Show All Setups (${filteredItems.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

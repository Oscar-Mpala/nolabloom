import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  PACKAGES,
  SERVICE_PILLARS,
  type PillarId,
  type StudioPackage,
} from '../data/studioData';
import { formatUsd } from '../utils/quoteCalculator';

interface PackageDrawerProps {
  isOpen: boolean;
  selectedPackageId: string | null;
  filterPillarId: PillarId | null;
  onSelectPackage: (packageId: string) => void;
  onClose: () => void;
  onLoadIntoBuilder: (pkg: StudioPackage) => void;
}

export default function PackageDrawer({
  isOpen,
  selectedPackageId,
  filterPillarId,
  onSelectPackage,
  onClose,
  onLoadIntoBuilder,
}: PackageDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePackage =
    PACKAGES.find((p) => p.id === selectedPackageId) ??
    PACKAGES.find((p) => p.pillarId === filterPillarId) ??
    PACKAGES[0];

  const pillar = SERVICE_PILLARS.find((p) => p.id === activePackage.pillarId);
  const siblingPackages = PACKAGES.filter(
    (p) => p.pillarId === activePackage.pillarId
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close package quick-view"
        onClick={onClose}
        className="fixed inset-0 bg-[#1B1417]/55 backdrop-blur-[2px]"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#EAE4E0] bg-[#F8F6F4] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#8D2348]">
              {pillar?.title ?? 'Package Details'}
            </p>
            <p className="text-xs text-[#6A5D62] tabular-nums">
              Compare {siblingPackages.length} studio tiers
            </p>
          </div>
          <button
            type="button"
            aria-label="Close package details"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DDD8] bg-white text-[#1B1417] transition-colors hover:border-[#1B1417]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Sibling Package Switcher with Inline Price Chips */}
          {siblingPackages.length > 1 && (
            <div className="mb-5">
              <div className="flex flex-wrap gap-2">
                {siblingPackages.map((sib) => {
                  const isCurrent = sib.id === activePackage.id;
                  return (
                    <button
                      key={sib.id}
                      type="button"
                      onClick={() => onSelectPackage(sib.id)}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isCurrent
                          ? 'border-[#C83E6B] bg-[#FBF0F3] text-[#9E2B53]'
                          : 'border-[#E5DDD8] bg-[#F8F6F4] text-[#1B1417] hover:border-[#1B1417]/40'
                      }`}
                    >
                      <span>{sib.name}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                          isCurrent
                            ? 'bg-[#C83E6B] text-white'
                            : 'bg-white text-[#6A5D62]'
                        }`}
                      >
                        {formatUsd(sib.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Setup Photography */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EAE4E0]">
            <img
              src={activePackage.image}
              alt={activePackage.imageAlt}
              className="h-full w-full object-cover"
            />
            <span className="absolute top-3.5 left-3.5 rounded-md border border-white/15 bg-[#1B1417]/82 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md tabular-nums">
              {activePackage.priceLabel}
            </span>
          </div>

          {/* Metadata & Title */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {activePackage.pricingMode === 'per-guest' && (
              <span className="rounded-md border border-[#EAE4E0] bg-[#F8F6F4] px-2.5 py-1 text-xs font-medium text-[#6A5D62] tabular-nums">
                Min. {activePackage.minGuests} guests · Max {activePackage.maxGuests}
              </span>
            )}
            {activePackage.pricingMode === 'flat-duo' && (
              <span className="rounded-md border border-[#EAE4E0] bg-[#F8F6F4] px-2.5 py-1 text-xs font-medium text-[#6A5D62] tabular-nums">
                Flat rate for 2 guests
              </span>
            )}
            {activePackage.pricingMode === 'flat' && (
              <span className="rounded-md border border-[#EAE4E0] bg-[#F8F6F4] px-2.5 py-1 text-xs font-medium text-[#6A5D62]">
                Full room transformation
              </span>
            )}
            {activePackage.pricingMode === 'quantity' && (
              <span className="rounded-md border border-[#EAE4E0] bg-[#F8F6F4] px-2.5 py-1 text-xs font-medium text-[#6A5D62] tabular-nums">
                Order 1–{activePackage.maxGuests} units · Bulawayo courier
              </span>
            )}
          </div>

          <h3
            id="package-drawer-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-[#1B1417]"
          >
            {activePackage.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#6A5D62]">
            {activePackage.stylingContext}
          </p>

          {/* Inclusions */}
          <div className="mt-6 border-t border-[#EAE4E0] pt-5">
            <h4 className="text-sm font-semibold text-[#1B1417]">
              What&apos;s included
            </h4>
            <ul className="mt-3.5 space-y-2.5">
              {activePackage.inclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1B1417]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FBF0F3] text-[#C83E6B]"
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[#EAE4E0] bg-[#F8F6F4] px-6 py-4">
          <button
            type="button"
            onClick={() => onLoadIntoBuilder(activePackage)}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C83E6B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A93158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B]"
          >
            <span>Load Into Quote Builder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

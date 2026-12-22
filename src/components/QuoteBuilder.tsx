import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import {
  BULAWAYO_ZONES,
  COLOR_PALETTES,
  PACKAGES,
  SERVICE_PILLARS,
  type PillarId,
} from '../data/studioData';
import {
  buildWhatsAppUrl,
  calculateQuote,
  clampGuestCountForPackage,
  filterValidAddonIds,
  formatCustomInspoBriefText,
  formatPackageBriefText,
  formatUsd,
  formatUsdExact,
  getAddonsForPillar,
  getDefaultEventDate,
  getDefaultVenueTypeForPillar,
  getTimeSlotsForPillar,
  getTodayDateString,
  isShortNoticeDate,
  type CustomInspoInput,
} from '../utils/quoteCalculator';

export type BuilderMode = 'package' | 'custom';

export interface QuoteBuilderSelection {
  pillarId: PillarId;
  packageId: string;
  mode: BuilderMode;
  revision: number;
}

interface QuoteBuilderProps {
  externalSelection: QuoteBuilderSelection | null;
}

const COMPACT_ZONE_LABELS: Record<string, string> = {
  'suburbs-kumalo-cbd': 'Suburbs / CBD',
  'hillside-burnside': 'Hillside / Burnside',
  'selborne-matopos-outer': 'Matopos / Outer',
};

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function QuoteBuilder({ externalSelection }: QuoteBuilderProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const summaryRef = useRef<HTMLElement | null>(null);
  const [showFloatingPill, setShowFloatingPill] = useState(false);

  const [mode, setMode] = useState<BuilderMode>('package');
  const [pillarId, setPillarId] = useState<PillarId>('group');
  const [packageId, setPackageId] = useState<string>('grazing-picnic');
  const [guestCount, setGuestCount] = useState<number>(6);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [paletteId, setPaletteId] = useState<string>('blush-champagne');
  const [eventDate, setEventDate] = useState<string>(() => getDefaultEventDate());
  const [timeSlotId, setTimeSlotId] = useState<string>('golden-hour');
  const [zoneId, setZoneId] = useState<string>('suburbs-kumalo-cbd');
  const [venueType, setVenueType] = useState<string>('Private Residence');
  const [venueDetail, setVenueDetail] = useState<string>('');
  const [giftNote, setGiftNote] = useState<string>('');
  const [copiedPackageBrief, setCopiedPackageBrief] = useState(false);

  // Custom Inspo Quote state
  const [customInput, setCustomInput] = useState<CustomInspoInput>(() => ({
    clientName: '',
    occasionType: '',
    preferredDate: getDefaultEventDate(),
    estimatedGuests: '',
    suburbOrVenue: '',
    notes: '',
  }));
  const [customErrors, setCustomErrors] = useState<{
    clientName?: string;
    occasionType?: string;
  }>({});
  const [customSubmitted, setCustomSubmitted] = useState(false);
  const [copiedCustomBrief, setCopiedCustomBrief] = useState(false);

  const todayStr = useMemo(() => getTodayDateString(), []);

  // Sync external selection from Hero cards or PackageDrawer
  useEffect(() => {
    if (!externalSelection) return;
    const targetPkg =
      PACKAGES.find((p) => p.id === externalSelection.packageId) ??
      PACKAGES.find((p) => p.pillarId === externalSelection.pillarId) ??
      PACKAGES[0];

    setMode(externalSelection.mode);
    setPillarId(targetPkg.pillarId);
    setPackageId(targetPkg.id);
    setGuestCount((prev) => clampGuestCountForPackage(targetPkg, prev));
    setSelectedAddonIds((prev) => filterValidAddonIds(targetPkg.pillarId, prev));

    const validSlots = getTimeSlotsForPillar(targetPkg.pillarId);
    setTimeSlotId((prev) =>
      validSlots.some((s) => s.id === prev) ? prev : validSlots[0].id
    );
    setVenueType(getDefaultVenueTypeForPillar(targetPkg.pillarId));
  }, [externalSelection]);

  // Reliable viewport tracking for the floating mobile summary pill
  useEffect(() => {
    if (mode !== 'package') {
      setShowFloatingPill(false);
      return;
    }

    let rafId: number | null = null;

    const updateVisibility = () => {
      rafId = null;
      const sectionEl = sectionRef.current;
      const summaryEl = summaryRef.current;
      if (!sectionEl || !summaryEl) {
        setShowFloatingPill(false);
        return;
      }

      const vh = window.innerHeight;
      const sectionRect = sectionEl.getBoundingClientRect();
      const summaryRect = summaryEl.getBoundingClientRect();

      const insideBuilder = sectionRect.top < vh * 0.65 && sectionRect.bottom > 120;
      const summaryBelowFold = summaryRect.top > vh - 90;

      setShowFloatingPill(insideBuilder && summaryBelowFold);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [mode]);

  const pillarPackages = useMemo(
    () => PACKAGES.filter((p) => p.pillarId === pillarId),
    [pillarId]
  );

  const activePackage = useMemo(
    () =>
      PACKAGES.find((p) => p.id === packageId) ?? pillarPackages[0] ?? PACKAGES[0],
    [packageId, pillarPackages]
  );

  const activeAddons = useMemo(() => getAddonsForPillar(pillarId), [pillarId]);
  const activeTimeSlots = useMemo(() => getTimeSlotsForPillar(pillarId), [pillarId]);
  const activePalette = useMemo(
    () => COLOR_PALETTES.find((c) => c.id === paletteId) ?? COLOR_PALETTES[0],
    [paletteId]
  );

  const breakdown = useMemo(
    () =>
      calculateQuote({
        pillarId,
        packageId: activePackage.id,
        guestCount,
        selectedAddonIds,
        paletteId,
        eventDate,
        timeSlotId,
        zoneId,
        venueType,
        venueDetail,
        giftNote,
      }),
    [
      pillarId,
      activePackage.id,
      guestCount,
      selectedAddonIds,
      paletteId,
      eventDate,
      timeSlotId,
      zoneId,
      venueType,
      venueDetail,
      giftNote,
    ]
  );

  const packageBriefText = useMemo(
    () =>
      formatPackageBriefText(
        {
          pillarId,
          packageId: activePackage.id,
          guestCount: breakdown.effectiveCount,
          selectedAddonIds,
          paletteId,
          eventDate,
          timeSlotId,
          zoneId,
          venueType,
          venueDetail,
          giftNote,
        },
        breakdown
      ),
    [
      pillarId,
      activePackage.id,
      breakdown,
      selectedAddonIds,
      paletteId,
      eventDate,
      timeSlotId,
      zoneId,
      venueType,
      venueDetail,
      giftNote,
    ]
  );

  const packageWhatsAppUrl = useMemo(
    () => buildWhatsAppUrl(packageBriefText),
    [packageBriefText]
  );

  const customBriefText = useMemo(
    () => formatCustomInspoBriefText(customInput),
    [customInput]
  );

  const customWhatsAppUrl = useMemo(
    () => buildWhatsAppUrl(customBriefText),
    [customBriefText]
  );

  const customShortNotice = useMemo(
    () => isShortNoticeDate(customInput.preferredDate),
    [customInput.preferredDate]
  );

  const handleSelectPillar = (nextPillar: PillarId) => {
    setPillarId(nextPillar);
    const firstPkg = PACKAGES.find((p) => p.pillarId === nextPillar) ?? PACKAGES[0];
    setPackageId(firstPkg.id);
    setGuestCount((prev) => clampGuestCountForPackage(firstPkg, prev));
    setSelectedAddonIds((prev) => filterValidAddonIds(nextPillar, prev));

    const nextSlots = getTimeSlotsForPillar(nextPillar);
    setTimeSlotId((prev) =>
      nextSlots.some((s) => s.id === prev) ? prev : nextSlots[0].id
    );
    setVenueType(getDefaultVenueTypeForPillar(nextPillar));
  };

  const handleSelectPackage = (nextPkgId: string) => {
    const nextPkg = PACKAGES.find((p) => p.id === nextPkgId);
    if (!nextPkg) return;
    setPackageId(nextPkg.id);
    setGuestCount((prev) => clampGuestCountForPackage(nextPkg, prev));
  };

  const handleToggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleCopyPackageBrief = async () => {
    const ok = await copyTextSafe(packageBriefText);
    if (ok) {
      setCopiedPackageBrief(true);
      window.setTimeout(() => setCopiedPackageBrief(false), 2000);
    }
  };

  const handleCopyCustomBrief = async () => {
    const ok = await copyTextSafe(customBriefText);
    if (ok) {
      setCopiedCustomBrief(true);
      window.setTimeout(() => setCopiedCustomBrief(false), 2000);
    }
  };

  const handleJumpToSummary = () => {
    summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCustomSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: { clientName?: string; occasionType?: string } = {};
    if (!customInput.clientName.trim()) {
      errors.clientName = 'Please enter your name.';
    }
    if (!customInput.occasionType.trim()) {
      errors.occasionType = 'Please mention the occasion type.';
    }
    setCustomErrors(errors);
    if (Object.keys(errors).length > 0) {
      setCustomSubmitted(false);
      return;
    }
    setCustomSubmitted(true);
  };

  const activeSlotObj =
    activeTimeSlots.find((s) => s.id === timeSlotId) ?? activeTimeSlots[0];

  const compactZoneLabel = COMPACT_ZONE_LABELS[zoneId] ?? breakdown.zoneLabel;
  const isGifting = pillarId === 'gifting';
  const showGuestStepper =
    activePackage.pricingMode === 'per-guest' ||
    activePackage.pricingMode === 'quantity';

  return (
    <section
      id="quote-builder"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F8F6F4] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-[#1B1417] sm:text-4xl">
              Build an instant studio estimate
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6A5D62] sm:mt-3 sm:text-base">
              Pick a package, colour theme, and Bulawayo zone—your live USD breakdown updates automatically and hands off straight to WhatsApp.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Quote builder mode"
            className="inline-flex w-full shrink-0 rounded-full border border-[#E5DDD8] bg-white p-1 shadow-xs md:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'package'}
              onClick={() => setMode('package')}
              className={`min-h-[40px] flex-1 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 sm:px-5 sm:text-sm md:flex-initial ${
                mode === 'package'
                  ? 'bg-[#1B1417] text-white'
                  : 'text-[#6A5D62] hover:text-[#1B1417]'
              }`}
            >
              Package Estimate
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'custom'}
              onClick={() => setMode('custom')}
              className={`min-h-[40px] flex-1 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 sm:px-5 sm:text-sm md:flex-initial ${
                mode === 'custom'
                  ? 'bg-[#1B1417] text-white'
                  : 'text-[#6A5D62] hover:text-[#1B1417]'
              }`}
            >
              Custom Inspo Quote
            </button>
          </div>
        </div>

        {/* Builder Workspace */}
        <div className="mt-6 sm:mt-8">
          {mode === 'package' ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
              {/* Left 7 cols: 3 Compact Bento Cards */}
              <div className="space-y-4 sm:space-y-5 lg:col-span-7">
                {/* CARD 01: Pillar, Package & Guest Count */}
                <div className="rounded-2xl border border-[#E5DDD8] bg-white p-4 sm:p-6">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FBF0F3] text-xs font-semibold text-[#C83E6B] tabular-nums sm:h-7 sm:w-7">
                      01
                    </span>
                    <h3 className="text-sm font-semibold text-[#1B1417] sm:text-base">
                      Choose your service &amp; package
                    </h3>
                  </div>

                  {/* Pillar Segmented Control */}
                  <div
                    role="tablist"
                    aria-label="Service pillars"
                    className="mt-3.5 grid grid-cols-2 gap-1 rounded-xl border border-[#EAE4E0] bg-[#F8F6F4] p-1 sm:mt-4 sm:grid-cols-4 sm:gap-1.5"
                  >
                    {SERVICE_PILLARS.map((pillar) => {
                      const active = pillar.id === pillarId;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleSelectPillar(pillar.id)}
                          className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold transition-colors duration-150 sm:min-h-[40px] sm:px-3 sm:py-2 sm:text-sm ${
                            active
                              ? 'bg-[#1B1417] text-white shadow-xs'
                              : 'text-[#6A5D62] hover:text-[#1B1417]'
                          }`}
                        >
                          {pillar.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Compact Package Selector Grid */}
                  <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3">
                    {pillarPackages.map((pkg) => {
                      const selected = pkg.id === activePackage.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => handleSelectPackage(pkg.id)}
                          className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-150 sm:p-4 ${
                            selected
                              ? 'border-[#C83E6B] bg-[#FBF0F3]/60 ring-1 ring-[#C83E6B]/20'
                              : 'border-[#EAE4E0] bg-white hover:border-[#1B1417]/30'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-[#1B1417]">
                                {pkg.name}
                              </span>
                              <span
                                className={`shrink-0 text-sm font-semibold tabular-nums sm:hidden ${
                                  selected ? 'text-[#9E2B53]' : 'text-[#1B1417]'
                                }`}
                              >
                                {pkg.priceLabel}
                              </span>
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 hidden h-4 w-4 shrink-0 items-center justify-center rounded-full border sm:flex ${
                                  selected
                                    ? 'border-[#C83E6B] bg-[#C83E6B] text-white'
                                    : 'border-[#D5CCD0] bg-white'
                                }`}
                              >
                                {selected && <Check className="h-2.5 w-2.5" />}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#6A5D62]">
                              {pkg.shortDescription}
                            </p>
                          </div>

                          <div className="mt-2.5 hidden items-center justify-between gap-2 border-t border-[#EAE4E0]/80 pt-3 sm:mt-3.5 sm:flex">
                            <span
                              className={`text-sm font-semibold tabular-nums ${
                                selected ? 'text-[#9E2B53]' : 'text-[#1B1417]'
                              }`}
                            >
                              {pkg.priceLabel}
                            </span>
                            {pkg.pricingMode === 'per-guest' && (
                              <span className="rounded-md bg-[#F8F6F4] px-2 py-0.5 text-[11px] font-medium text-[#6A5D62] tabular-nums">
                                Min. {pkg.minGuests} guests
                              </span>
                            )}
                            {pkg.pricingMode === 'flat-duo' && (
                              <span className="rounded-md bg-[#F8F6F4] px-2 py-0.5 text-[11px] font-medium text-[#6A5D62] tabular-nums">
                                2 guests
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Guest Count / Quantity Stepper */}
                  {showGuestStepper ? (
                    <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-[#EAE4E0] bg-[#F8F6F4] px-3.5 py-2.5 sm:mt-4 sm:px-4 sm:py-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1B1417]">
                          {isGifting ? 'Quantity' : 'Guests'}
                        </p>
                        <p className="text-xs text-[#6A5D62] tabular-nums">
                          {isGifting
                            ? `1 to ${activePackage.maxGuests} items`
                            : `Min. ${activePackage.minGuests} · Max ${activePackage.maxGuests}`}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          aria-label={isGifting ? 'Decrease quantity' : 'Decrease guest count'}
                          disabled={breakdown.effectiveCount <= activePackage.minGuests}
                          onClick={() =>
                            setGuestCount(
                              Math.max(
                                activePackage.minGuests,
                                breakdown.effectiveCount - 1
                              )
                            )
                          }
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD8] bg-white text-[#1B1417] transition-colors hover:border-[#1B1417] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span
                          data-testid="guest-count-value"
                          className="w-8 text-center text-base font-semibold text-[#1B1417] tabular-nums"
                        >
                          {breakdown.effectiveCount}
                        </span>
                        <button
                          type="button"
                          aria-label={isGifting ? 'Increase quantity' : 'Increase guest count'}
                          disabled={breakdown.effectiveCount >= activePackage.maxGuests}
                          onClick={() =>
                            setGuestCount(
                              Math.min(
                                activePackage.maxGuests,
                                breakdown.effectiveCount + 1
                              )
                            )
                          }
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD8] bg-white text-[#1B1417] transition-colors hover:border-[#1B1417] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#EAE4E0] bg-[#F8F6F4] px-3.5 py-2.5 text-xs text-[#6A5D62] sm:mt-4 sm:px-4 sm:py-3 sm:text-sm">
                      <span>
                        {activePackage.pricingMode === 'flat-duo'
                          ? 'Flat rate styled for 2 guests'
                          : 'Flat full-room styling rate'}
                      </span>
                      <span className="font-semibold text-[#1B1417] tabular-nums">
                        {formatUsd(activePackage.price)}
                      </span>
                    </div>
                  )}
                </div>

                {/* CARD 02: Colour Palette & Optional Add-ons */}
                <div className="rounded-2xl border border-[#E5DDD8] bg-white p-4 sm:p-6">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FBF0F3] text-xs font-semibold text-[#C83E6B] tabular-nums sm:h-7 sm:w-7">
                      02
                    </span>
                    <h3 className="text-sm font-semibold text-[#1B1417] sm:text-base">
                      Colour palette &amp; optional add-ons
                    </h3>
                  </div>

                  {/* Mobile: Single horizontal scrollable pill row | sm+: 3-column swatch grid */}
                  <div className="mt-3.5 sm:mt-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-[#6A5D62]">
                        Styling palette
                      </p>
                      <span className="text-[11px] font-medium text-[#8D2348] sm:hidden">
                        Swipe →
                      </span>
                    </div>

                    <div className="no-scrollbar -mx-4 mt-2 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-2.5 sm:grid sm:grid-cols-3 sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0">
                      {COLOR_PALETTES.map((palette) => {
                        const selected = palette.id === paletteId;
                        return (
                          <button
                            key={palette.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setPaletteId(palette.id)}
                            className={`flex shrink-0 snap-start items-center gap-2 rounded-full border px-3 py-2 text-left transition-all duration-150 sm:flex-col sm:items-start sm:gap-0 sm:rounded-xl sm:p-3 ${
                              selected
                                ? 'border-[#C83E6B] bg-[#FBF0F3]/80 ring-1 ring-[#C83E6B]/20'
                                : 'border-[#EAE4E0] bg-white hover:border-[#1B1417]/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 sm:w-full">
                              <div className="flex items-center -space-x-1" aria-hidden="true">
                                {palette.swatches.map((hex, i) => (
                                  <span
                                    key={`${palette.id}-${i}`}
                                    style={{ backgroundColor: hex }}
                                    className="h-3.5 w-3.5 rounded-full border border-white ring-1 ring-black/10 sm:h-4 sm:w-4"
                                  />
                                ))}
                              </div>
                              {selected && (
                                <Check
                                  className="hidden h-3.5 w-3.5 text-[#C83E6B] sm:block"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <span className="text-xs font-semibold text-[#1B1417] whitespace-nowrap sm:mt-2 sm:whitespace-normal sm:text-sm">
                              {palette.name}
                            </span>
                            {palette.note && (
                              <span className="mt-0.5 hidden text-[11px] text-[#6A5D62] sm:block">
                                {palette.note}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Compact 2-Column Add-on Chips on Mobile, Detailed Cards on sm+ */}
                  <div className="mt-4 border-t border-[#EAE4E0] pt-4 sm:mt-5 sm:pt-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-medium text-[#6A5D62]">
                        Optional {isGifting ? 'gifting extras' : 'styling upgrades'}
                      </p>
                      {selectedAddonIds.length > 0 && (
                        <span className="text-xs font-medium text-[#C83E6B] tabular-nums">
                          {selectedAddonIds.length} selected
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:gap-2.5">
                      {activeAddons.map((addon) => {
                        const checked = selectedAddonIds.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => handleToggleAddon(addon.id)}
                            className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all duration-150 sm:flex-row sm:items-start sm:gap-3 sm:p-3.5 ${
                              checked
                                ? 'border-[#C83E6B] bg-[#FBF0F3]/60 ring-1 ring-[#C83E6B]/20'
                                : 'border-[#EAE4E0] bg-white hover:border-[#1B1417]/30'
                            }`}
                          >
                            <div className="flex items-start gap-2 sm:gap-2.5">
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                  checked
                                    ? 'border-[#C83E6B] bg-[#C83E6B] text-white'
                                    : 'border-[#CFC5C9] bg-white'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                              <div className="min-w-0">
                                <span className="block text-xs font-semibold leading-snug text-[#1B1417] sm:text-sm sm:font-medium">
                                  {addon.name}
                                </span>
                                <span className="mt-0.5 hidden text-xs text-[#6A5D62] sm:block">
                                  {addon.note}
                                </span>
                              </div>
                            </div>
                            <span className="mt-2 pl-6 text-xs font-semibold text-[#8D2348] tabular-nums sm:mt-0 sm:shrink-0 sm:pl-0 sm:text-sm sm:text-[#1B1417]">
                              +{formatUsd(addon.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* CARD 03: Schedule, Bulawayo Zone & Logistics */}
                <div className="rounded-2xl border border-[#E5DDD8] bg-white p-4 sm:p-6">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FBF0F3] text-xs font-semibold text-[#C83E6B] tabular-nums sm:h-7 sm:w-7">
                      03
                    </span>
                    <h3 className="text-sm font-semibold text-[#1B1417] sm:text-base">
                      Schedule, Bulawayo zone &amp; {isGifting ? 'recipient' : 'venue'}
                    </h3>
                  </div>

                  {/* Date & Time Slot */}
                  <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:mt-4 sm:grid-cols-12 sm:gap-4">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="quote-event-date"
                        className="block text-xs font-medium text-[#6A5D62]"
                      >
                        {isGifting ? 'Delivery Date' : 'Preferred Date'}
                      </label>
                      <input
                        id="quote-event-date"
                        type="date"
                        min={todayStr}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3 py-2 text-sm text-[#1B1417] tabular-nums focus:border-[#C83E6B] focus:bg-white focus:outline-none sm:min-h-[44px] sm:px-3.5"
                      />
                    </div>

                    <div className="sm:col-span-7">
                      <span className="block text-xs font-medium text-[#6A5D62]">
                        {isGifting ? 'Delivery Window' : 'Time Slot'}
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:gap-2">
                        {activeTimeSlots.map((slot) => {
                          const selected = slot.id === timeSlotId;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setTimeSlotId(slot.id)}
                              className={`min-h-[42px] rounded-xl border px-2 py-1.5 text-left transition-colors duration-150 sm:min-h-[44px] sm:px-2.5 sm:py-2 ${
                                selected
                                  ? 'border-[#C83E6B] bg-[#FBF0F3]/60'
                                  : 'border-[#EAE4E0] bg-white hover:border-[#1B1417]/30'
                              }`}
                            >
                              <span className="block truncate text-xs font-semibold text-[#1B1417]">
                                {slot.label}
                              </span>
                              <span className="block text-[10px] text-[#6A5D62] tabular-nums sm:text-[11px]">
                                {slot.hours}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {breakdown.isShortNotice && (
                    <div
                      role="status"
                      className="mt-3 flex items-start gap-2 rounded-lg border border-[#E9C3CF] bg-[#FBF0F3] px-3 py-2 text-xs text-[#8D2348]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Short-Notice Inquiry (&lt;72h) — subject to immediate stock &amp; team availability.
                      </span>
                    </div>
                  )}

                  {/* Always-3-Column Compact Bulawayo Zone Picker */}
                  <div className="mt-4 border-t border-[#EAE4E0] pt-4 sm:mt-5 sm:pt-5">
                    <p className="text-xs font-medium text-[#6A5D62]">
                      {isGifting ? 'Bulawayo Delivery Zone' : 'Bulawayo Setup Zone'}
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2 sm:mt-2.5 sm:gap-2.5">
                      {BULAWAYO_ZONES.map((zone) => {
                        const selected = zone.id === zoneId;
                        const fee = isGifting ? zone.giftingFee : zone.eventFee;
                        const compactLabel = COMPACT_ZONE_LABELS[zone.id] ?? zone.label;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setZoneId(zone.id)}
                            className={`flex flex-col justify-between rounded-xl border p-2.5 text-left transition-all duration-150 sm:p-3.5 ${
                              selected
                                ? 'border-[#C83E6B] bg-[#FBF0F3]/60 ring-1 ring-[#C83E6B]/20'
                                : 'border-[#EAE4E0] bg-white hover:border-[#1B1417]/30'
                            }`}
                          >
                            <span className="text-[11px] font-semibold leading-snug text-[#1B1417] sm:hidden">
                              {compactLabel}
                            </span>
                            <span className="hidden text-xs font-semibold leading-snug text-[#1B1417] sm:block">
                              {zone.label}
                            </span>
                            <div className="mt-2 flex items-center justify-between gap-1 sm:mt-3 sm:gap-2">
                              <span className="hidden text-[11px] text-[#6A5D62] sm:inline">
                                {fee === 0
                                  ? 'Studio radius'
                                  : isGifting
                                    ? 'Courier fee'
                                    : 'Setup travel'}
                              </span>
                              <span
                                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums sm:text-xs ${
                                  selected
                                    ? 'bg-[#C83E6B] text-white'
                                    : 'bg-[#F8F6F4] text-[#1B1417]'
                                }`}
                              >
                                {fee === 0 ? 'Free' : `+${formatUsd(fee)}`}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Venue / Recipient Logistics */}
                  <div className="mt-4 border-t border-[#EAE4E0] pt-4 sm:mt-5 sm:pt-5">
                    {isGifting ? (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                        <div>
                          <label
                            htmlFor="gift-recipient-area"
                            className="block text-xs font-medium text-[#6A5D62]"
                          >
                            Recipient Suburb / Address Area
                          </label>
                          <input
                            id="gift-recipient-area"
                            type="text"
                            value={venueDetail}
                            onChange={(e) => setVenueDetail(e.target.value)}
                            placeholder="e.g., Kumalo North, Hillside"
                            className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3 py-2 text-sm text-[#1B1417] placeholder:text-[#9A8E93] focus:border-[#C83E6B] focus:bg-white focus:outline-none sm:min-h-[44px] sm:px-3.5"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="gift-card-note"
                            className="block text-xs font-medium text-[#6A5D62]"
                          >
                            Short Gift Card Note (optional)
                          </label>
                          <input
                            id="gift-card-note"
                            type="text"
                            value={giftNote}
                            onChange={(e) => setGiftNote(e.target.value)}
                            placeholder="Handwritten message for the card"
                            className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3 py-2 text-sm text-[#1B1417] placeholder:text-[#9A8E93] focus:border-[#C83E6B] focus:bg-white focus:outline-none sm:min-h-[44px] sm:px-3.5"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-3.5">
                        <div className="sm:col-span-6">
                          <span className="block text-xs font-medium text-[#6A5D62]">
                            Venue Type
                          </span>
                          <div className="mt-1.5 grid grid-cols-2 gap-2">
                            {(pillarId === 'suite'
                              ? ['Private Home', 'Hotel / Lodge / Airbnb']
                              : ['Private Residence', 'Garden / Public Venue']
                            ).map((option) => {
                              const selected = venueType === option;
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => setVenueType(option)}
                                  className={`min-h-[42px] rounded-xl border px-2.5 py-2 text-xs font-medium leading-tight transition-colors duration-150 sm:min-h-[44px] ${
                                    selected
                                      ? 'border-[#C83E6B] bg-[#FBF0F3]/70 text-[#9E2B53]'
                                      : 'border-[#EAE4E0] bg-white text-[#1B1417] hover:border-[#1B1417]/30'
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="sm:col-span-6">
                          <label
                            htmlFor="venue-detail-input"
                            className="block text-xs font-medium text-[#6A5D62]"
                          >
                            {pillarId === 'suite'
                              ? 'Property or lodge name (optional)'
                              : 'Venue name or suburb (optional)'}
                          </label>
                          <input
                            id="venue-detail-input"
                            type="text"
                            value={venueDetail}
                            onChange={(e) => setVenueDetail(e.target.value)}
                            placeholder={
                              pillarId === 'suite'
                                ? 'For check-in coordination'
                                : 'e.g., Matopos Rd garden, Burnside'
                            }
                            className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3 py-2 text-sm text-[#1B1417] placeholder:text-[#9A8E93] focus:border-[#C83E6B] focus:bg-white focus:outline-none sm:min-h-[44px] sm:px-3.5"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Elevated Sticky Studio Receipt Card */}
              <aside
                id="live-booking-summary"
                ref={summaryRef}
                aria-label="Live booking summary"
                className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5"
              >
                <div className="overflow-hidden rounded-2xl border border-[#E5DDD8] bg-white shadow-[0_14px_38px_-14px_rgba(27,20,23,0.10)]">
                  {/* Live 3-Tone Palette Strip */}
                  <div
                    className="grid h-2 w-full grid-cols-3"
                    aria-label={`Selected palette preview: ${activePalette.name}`}
                  >
                    {activePalette.swatches.map((hex, index) => (
                      <div
                        key={`summary-swatch-${index}`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  {/* Deep Mulberry Anchor Header with Inline Mini Swatch Circles */}
                  <div className="bg-[#3B0D1E] px-5 py-4 text-[#F8F6F4] sm:px-6 sm:py-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#DFC4CE]">
                        Live Booking Summary
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-[#F8D6E0] whitespace-nowrap">
                        <span className="flex items-center -space-x-1" aria-hidden="true">
                          {activePalette.swatches.map((hex, i) => (
                            <span
                              key={`header-dot-${i}`}
                              style={{ backgroundColor: hex }}
                              className="h-3 w-3 rounded-full border border-[#3B0D1E] ring-1 ring-white/25"
                            />
                          ))}
                        </span>
                        <span>{activePalette.name}</span>
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-white sm:mt-2 sm:text-xl">
                      {breakdown.pkg.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#E4CDD5] tabular-nums">
                      {breakdown.baseLineMath}
                    </p>
                  </div>

                  {/* Receipt Breakdown Body */}
                  <div className="p-5 sm:p-6">
                    <dl className="space-y-2.5 text-sm sm:space-y-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="min-w-0 truncate text-[#6A5D62]">Base package</dt>
                        <dd className="shrink-0 font-semibold text-[#1B1417] tabular-nums">
                          {formatUsd(breakdown.baseSubtotal)}
                        </dd>
                      </div>

                      {breakdown.selectedAddons.map((addon) => (
                        <div
                          key={addon.id}
                          className="flex items-baseline justify-between gap-4"
                        >
                          <dt className="min-w-0 truncate text-[#6A5D62]">{addon.name}</dt>
                          <dd className="shrink-0 font-medium text-[#1B1417] tabular-nums">
                            +{formatUsd(addon.price)}
                          </dd>
                        </div>
                      ))}

                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="min-w-0 truncate text-[#6A5D62]">
                          {isGifting ? 'Delivery' : 'Zone'}: {compactZoneLabel}
                        </dt>
                        <dd className="shrink-0 font-medium text-[#1B1417] tabular-nums">
                          {breakdown.zoneFee === 0
                            ? 'Free'
                            : `+${formatUsd(breakdown.zoneFee)}`}
                        </dd>
                      </div>
                    </dl>

                    {/* Schedule, Palette & Location Recap Box */}
                    <div className="mt-4 space-y-1.5 rounded-xl border border-[#EAE4E0] bg-[#F8F6F4] px-3.5 py-3 text-xs text-[#6A5D62] sm:mt-5 sm:space-y-2 sm:px-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0">Palette</span>
                        <span className="inline-flex items-center gap-2 font-medium text-[#1B1417]">
                          <span className="flex items-center -space-x-1" aria-hidden="true">
                            {activePalette.swatches.map((hex, i) => (
                              <span
                                key={`recap-dot-${i}`}
                                style={{ backgroundColor: hex }}
                                className="h-3.5 w-3.5 rounded-full border border-white ring-1 ring-black/10"
                              />
                            ))}
                          </span>
                          <span>{activePalette.name}</span>
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="shrink-0">{isGifting ? 'Delivery' : 'Date & slot'}</span>
                        <span className="truncate text-right font-medium text-[#1B1417] tabular-nums">
                          {eventDate} · {activeSlotObj.label}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="shrink-0">{isGifting ? 'Recipient area' : 'Location'}</span>
                        <span className="max-w-[210px] truncate text-right font-medium text-[#1B1417]">
                          {isGifting
                            ? venueDetail.trim() || compactZoneLabel
                            : venueDetail.trim()
                              ? `${venueType} · ${venueDetail.trim()}`
                              : venueType}
                        </span>
                      </div>
                    </div>

                    {/* Total Estimate */}
                    <div className="mt-4 flex items-baseline justify-between border-t border-[#EAE4E0] pt-4 sm:mt-5 sm:pt-5">
                      <span className="text-sm font-medium text-[#6A5D62]">
                        Estimated Total (USD)
                      </span>
                      <span
                        data-testid="summary-total"
                        className="text-2xl font-semibold tracking-tight text-[#1B1417] tabular-nums sm:text-3xl"
                      >
                        {formatUsdExact(breakdown.total)}
                      </span>
                    </div>

                    {/* Context-Aware Payment Terms */}
                    <div className="mt-4 rounded-xl border border-[#F0DCE2] bg-[#FBF0F3] p-3.5 sm:p-4">
                      {isGifting ? (
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <span className="font-medium text-[#8D2348]">
                            Full Payment Before Dispatch
                          </span>
                          <span
                            data-testid="summary-payment-term"
                            className="shrink-0 font-semibold text-[#1B1417] tabular-nums"
                          >
                            {formatUsdExact(breakdown.total)}
                          </span>
                        </div>
                      ) : (
                        <div className="space-y-1.5 text-sm">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-medium text-[#8D2348]">
                              50% Deposit to Lock Date
                            </span>
                            <span
                              data-testid="summary-deposit"
                              className="shrink-0 font-semibold text-[#1B1417] tabular-nums"
                            >
                              {formatUsdExact(breakdown.depositAmount)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3 text-xs text-[#6A5D62]">
                            <span>50% Balance on Setup Day</span>
                            <span className="shrink-0 font-medium text-[#1B1417] tabular-nums">
                              {formatUsdExact(breakdown.balanceAmount)}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Primary & Secondary Actions */}
                    <div className="mt-5 space-y-2.5">
                      <a
                        href={packageWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C83E6B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A93158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E6B]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send Booking Brief on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyPackageBrief}
                        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E5DDD8] bg-white px-5 py-2.5 text-sm font-medium text-[#1B1417] transition-colors duration-150 hover:border-[#1B1417] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1417]"
                      >
                        {copiedPackageBrief ? (
                          <>
                            <Check className="h-4 w-4 text-[#C83E6B]" aria-hidden="true" />
                            <span>Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copy Quote Summary</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          ) : (
            /* Custom Inspo Quote Mode */
            <form
              onSubmit={handleCustomSubmit}
              noValidate
              className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6"
            >
              <div className="space-y-4 rounded-2xl border border-[#E5DDD8] bg-white p-5 sm:space-y-5 sm:p-8 lg:col-span-7">
                <div>
                  <h3 className="text-lg font-semibold text-[#1B1417]">
                    Request a Custom Inspo Quote
                  </h3>
                  <p className="mt-1 text-sm text-[#6A5D62]">
                    Planning a bespoke dinner, bridal shower, or styled installation outside our standard tiers? Fill in the basics and attach your reference photos directly in WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label
                      htmlFor="custom-client-name"
                      className="block text-xs font-medium text-[#6A5D62]"
                    >
                      Client Name *
                    </label>
                    <input
                      id="custom-client-name"
                      type="text"
                      required
                      value={customInput.clientName}
                      onChange={(e) => {
                        setCustomInput((prev) => ({
                          ...prev,
                          clientName: e.target.value,
                        }));
                        if (customErrors.clientName) {
                          setCustomErrors((prev) => ({ ...prev, clientName: undefined }));
                        }
                      }}
                      placeholder="Your full name"
                      className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3.5 py-2.5 text-sm text-[#1B1417] focus:border-[#C83E6B] focus:bg-white focus:outline-none"
                    />
                    {customErrors.clientName && (
                      <p className="mt-1 text-xs text-[#C83E6B]">
                        {customErrors.clientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="custom-occasion"
                      className="block text-xs font-medium text-[#6A5D62]"
                    >
                      Occasion Type *
                    </label>
                    <input
                      id="custom-occasion"
                      type="text"
                      required
                      value={customInput.occasionType}
                      onChange={(e) => {
                        setCustomInput((prev) => ({
                          ...prev,
                          occasionType: e.target.value,
                        }));
                        if (customErrors.occasionType) {
                          setCustomErrors((prev) => ({ ...prev, occasionType: undefined }));
                        }
                      }}
                      placeholder="e.g., Bridal Shower, 30th Dinner"
                      className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3.5 py-2.5 text-sm text-[#1B1417] focus:border-[#C83E6B] focus:bg-white focus:outline-none"
                    />
                    {customErrors.occasionType && (
                      <p className="mt-1 text-xs text-[#C83E6B]">
                        {customErrors.occasionType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="custom-date"
                      className="block text-xs font-medium text-[#6A5D62]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="custom-date"
                      type="date"
                      min={todayStr}
                      value={customInput.preferredDate}
                      onChange={(e) =>
                        setCustomInput((prev) => ({
                          ...prev,
                          preferredDate: e.target.value,
                        }))
                      }
                      className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3.5 py-2.5 text-sm text-[#1B1417] tabular-nums focus:border-[#C83E6B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-guests"
                      className="block text-xs font-medium text-[#6A5D62]"
                    >
                      Estimated Guests
                    </label>
                    <input
                      id="custom-guests"
                      type="text"
                      value={customInput.estimatedGuests}
                      onChange={(e) =>
                        setCustomInput((prev) => ({
                          ...prev,
                          estimatedGuests: e.target.value,
                        }))
                      }
                      placeholder="e.g., 15–20 guests"
                      className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3.5 py-2.5 text-sm text-[#1B1417] tabular-nums focus:border-[#C83E6B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-venue"
                    className="block text-xs font-medium text-[#6A5D62]"
                  >
                    Bulawayo Suburb / Venue
                  </label>
                  <input
                    id="custom-venue"
                    type="text"
                    value={customInput.suburbOrVenue}
                    onChange={(e) =>
                      setCustomInput((prev) => ({
                        ...prev,
                        suburbOrVenue: e.target.value,
                      }))
                    }
                    placeholder="e.g., Burnside home garden, Matopos Rd lodge"
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3.5 py-2.5 text-sm text-[#1B1417] focus:border-[#C83E6B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-notes"
                    className="block text-xs font-medium text-[#6A5D62]"
                  >
                    Brief Notes
                  </label>
                  <textarea
                    id="custom-notes"
                    rows={3}
                    value={customInput.notes}
                    onChange={(e) =>
                      setCustomInput((prev) => ({
                        ...prev,
                        notes: e.target.value,
                      }))
                    }
                    placeholder="Mention colours, Pinterest links, or special requests"
                    className="mt-1.5 block w-full rounded-xl border border-[#E5DDD8] bg-[#F8F6F4]/50 px-3.5 py-2.5 text-sm text-[#1B1417] focus:border-[#C83E6B] focus:bg-white focus:outline-none"
                  />
                </div>

                {customShortNotice && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-lg border border-[#E9C3CF] bg-[#FBF0F3] px-3.5 py-2.5 text-xs text-[#8D2348]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Short-Notice Inquiry (&lt;72h) — subject to immediate stock &amp; team availability.
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:sticky lg:top-24 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E5DDD8] bg-white shadow-[0_14px_38px_-14px_rgba(27,20,23,0.10)]">
                  <div className="bg-[#3B0D1E] px-6 py-5 text-[#F8F6F4]">
                    <p className="text-xs font-medium text-[#DFC4CE]">
                      WhatsApp Brief Preview
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      Custom Styling Inquiry
                    </h3>
                  </div>

                  <div className="p-6">
                    <pre className="whitespace-pre-wrap rounded-xl border border-[#EAE4E0] bg-[#F8F6F4] p-4 font-sans text-xs leading-relaxed text-[#1B1417]">
                      {customBriefText}
                    </pre>

                    <p className="mt-3 text-xs leading-relaxed text-[#6A5D62]">
                      Once WhatsApp opens, send your inspiration screenshots or Pinterest moodboard straight in the chat so we can price accurately.
                    </p>

                    <div className="mt-5 space-y-2.5">
                      {customInput.clientName.trim() && customInput.occasionType.trim() ? (
                        <a
                          href={customWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C83E6B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A93158]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Send Custom Brief on WhatsApp</span>
                        </a>
                      ) : (
                        <button
                          type="submit"
                          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C83E6B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A93158]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Send Custom Brief on WhatsApp</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleCopyCustomBrief}
                        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E5DDD8] bg-white px-5 py-2.5 text-sm font-medium text-[#1B1417] transition-colors duration-150 hover:border-[#1B1417]"
                      >
                        {copiedCustomBrief ? (
                          <>
                            <Check className="h-4 w-4 text-[#C83E6B]" aria-hidden="true" />
                            <span>Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copy Custom Brief</span>
                          </>
                        )}
                      </button>

                      {customSubmitted && (
                        <p className="text-center text-xs font-medium text-[#9E2B53]">
                          Brief ready — use the WhatsApp button above to send.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Floating Mobile Frosted-Glass Summary Pill */}
      {showFloatingPill && (
        <div
          data-testid="mobile-sticky-summary"
          className="animate-pill-in fixed inset-x-3 bottom-3.5 z-40 mx-auto max-w-md rounded-full border border-white/15 bg-[#3B0D1E]/92 py-2 pr-2 pl-4 text-white shadow-[0_18px_42px_-10px_rgba(27,20,23,0.48)] backdrop-blur-xl lg:hidden"
        >
          <div className="flex items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[#F5D6DF] tabular-nums">
                <span className="text-sm font-semibold text-white">
                  {formatUsdExact(breakdown.total)}
                </span>
                <span className="mx-1.5 text-white/35">·</span>
                <span>
                  {isGifting
                    ? 'Full before dispatch'
                    : `Deposit ${formatUsdExact(breakdown.depositAmount)}`}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleJumpToSummary}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full bg-[#C83E6B] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#A93158]"
            >
              <span>Review</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

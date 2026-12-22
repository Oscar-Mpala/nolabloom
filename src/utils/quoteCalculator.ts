import {
  BULAWAYO_ZONES,
  COLOR_PALETTES,
  EVENT_ADDONS,
  EVENT_TIME_SLOTS,
  GIFTING_ADDONS,
  GIFTING_TIME_SLOTS,
  PACKAGES,
  SERVICE_PILLARS,
  WHATSAPP_NUMBER,
  type PillarId,
  type StudioAddon,
  type StudioPackage,
} from '../data/studioData';

export interface PackageQuoteInput {
  pillarId: PillarId;
  packageId: string;
  guestCount: number;
  selectedAddonIds: string[];
  paletteId: string;
  eventDate: string; // YYYY-MM-DD
  timeSlotId: string;
  zoneId: string;
  venueType: string;
  venueDetail: string;
  giftNote: string;
}

export interface QuoteBreakdown {
  pkg: StudioPackage;
  isGifting: boolean;
  effectiveCount: number;
  baseSubtotal: number;
  baseLineMath: string;
  selectedAddons: StudioAddon[];
  addonsTotal: number;
  zoneLabel: string;
  zoneFee: number;
  total: number;
  depositAmount: number;
  balanceAmount: number;
  isShortNotice: boolean;
  daysUntilEvent: number | null;
}

export interface CustomInspoInput {
  clientName: string;
  occasionType: string;
  preferredDate: string;
  estimatedGuests: string;
  suburbOrVenue: string;
  notes: string;
}

export function formatUsd(amount: number): string {
  const fixed = Number.isInteger(amount) ? `${amount}` : amount.toFixed(2);
  return `$${fixed}`;
}

export function formatUsdExact(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function toLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDefaultEventDate(referenceDate: Date = new Date()): string {
  const target = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate() + 7
  );
  return toLocalDateString(target);
}

export function getTodayDateString(referenceDate: Date = new Date()): string {
  return toLocalDateString(referenceDate);
}

export function getDaysUntilDate(
  eventDateStr: string,
  referenceDate: Date = new Date()
): number | null {
  if (!eventDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(eventDateStr)) {
    return null;
  }
  const [y, m, d] = eventDateStr.split('-').map(Number);
  const eventMidnight = new Date(y, m - 1, d);
  const todayMidnight = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const diffMs = eventMidnight.getTime() - todayMidnight.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function isShortNoticeDate(
  eventDateStr: string,
  referenceDate: Date = new Date()
): boolean {
  const days = getDaysUntilDate(eventDateStr, referenceDate);
  if (days === null) return false;
  return days >= 0 && days <= 3;
}

export function clampGuestCountForPackage(
  pkg: StudioPackage,
  requestedCount: number
): number {
  if (pkg.pricingMode === 'flat-duo') {
    return 2;
  }
  if (pkg.pricingMode === 'flat') {
    return 1;
  }
  const sanitized = Number.isFinite(requestedCount) ? Math.round(requestedCount) : pkg.minGuests;
  return Math.min(pkg.maxGuests, Math.max(pkg.minGuests, sanitized));
}

export function getAddonsForPillar(pillarId: PillarId): StudioAddon[] {
  return pillarId === 'gifting' ? GIFTING_ADDONS : EVENT_ADDONS;
}

export function filterValidAddonIds(pillarId: PillarId, addonIds: string[]): string[] {
  const validIds = new Set(getAddonsForPillar(pillarId).map((a) => a.id));
  return addonIds.filter((id) => validIds.has(id));
}

export function getTimeSlotsForPillar(pillarId: PillarId) {
  return pillarId === 'gifting' ? GIFTING_TIME_SLOTS : EVENT_TIME_SLOTS;
}

export function getDefaultVenueTypeForPillar(pillarId: PillarId): string {
  if (pillarId === 'suite') return 'Private Home';
  if (pillarId === 'gifting') return 'Bulawayo Courier';
  return 'Private Residence';
}

export function calculateQuote(
  input: PackageQuoteInput,
  referenceDate: Date = new Date()
): QuoteBreakdown {
  const pkg =
    PACKAGES.find((p) => p.id === input.packageId) ??
    PACKAGES.find((p) => p.pillarId === input.pillarId) ??
    PACKAGES[0];

  const isGifting = pkg.pillarId === 'gifting';
  const effectiveCount = clampGuestCountForPackage(pkg, input.guestCount);

  let baseSubtotal = pkg.price;
  let baseLineMath = `${formatUsd(pkg.price)} flat`;

  if (pkg.pricingMode === 'per-guest') {
    baseSubtotal = pkg.price * effectiveCount;
    baseLineMath = `${formatUsd(pkg.price)} × ${effectiveCount} guests = ${formatUsd(baseSubtotal)}`;
  } else if (pkg.pricingMode === 'quantity') {
    baseSubtotal = pkg.price * effectiveCount;
    baseLineMath = `${formatUsd(pkg.price)} × ${effectiveCount} ${effectiveCount === 1 ? 'item' : 'items'} = ${formatUsd(baseSubtotal)}`;
  } else if (pkg.pricingMode === 'flat-duo') {
    baseSubtotal = pkg.price;
    baseLineMath = `${formatUsd(pkg.price)} flat (2 guests)`;
  }

  const availableAddons = getAddonsForPillar(pkg.pillarId);
  const selectedAddons = availableAddons.filter((a) =>
    input.selectedAddonIds.includes(a.id)
  );
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);

  const zone = BULAWAYO_ZONES.find((z) => z.id === input.zoneId) ?? BULAWAYO_ZONES[0];
  const zoneFee = isGifting ? zone.giftingFee : zone.eventFee;

  const total = baseSubtotal + addonsTotal + zoneFee;
  const depositAmount = isGifting ? total : total * 0.5;
  const balanceAmount = isGifting ? 0 : total - depositAmount;

  const daysUntilEvent = getDaysUntilDate(input.eventDate, referenceDate);
  const isShortNotice = isShortNoticeDate(input.eventDate, referenceDate);

  return {
    pkg,
    isGifting,
    effectiveCount,
    baseSubtotal,
    baseLineMath,
    selectedAddons,
    addonsTotal,
    zoneLabel: zone.label,
    zoneFee,
    total,
    depositAmount,
    balanceAmount,
    isShortNotice,
    daysUntilEvent,
  };
}

export function formatPackageBriefText(
  input: PackageQuoteInput,
  breakdown: QuoteBreakdown
): string {
  const pillar = SERVICE_PILLARS.find((p) => p.id === breakdown.pkg.pillarId);
  const palette =
    COLOR_PALETTES.find((c) => c.id === input.paletteId) ?? COLOR_PALETTES[0];
  const slots = getTimeSlotsForPillar(breakdown.pkg.pillarId);
  const slot = slots.find((s) => s.id === input.timeSlotId) ?? slots[0];

  const lines: string[] = [
    `Hello Nola & Bloom! I'd like to request a booking brief:`,
    '',
  ];

  if (breakdown.isShortNotice) {
    lines.push(`[Short-Notice <72h]`);
  }

  lines.push(`Pillar: ${pillar?.title ?? breakdown.pkg.pillarId}`);
  lines.push(`Package: ${breakdown.pkg.name} (${breakdown.baseLineMath})`);

  if (breakdown.selectedAddons.length > 0) {
    const addonSummary = breakdown.selectedAddons
      .map((a) => `${a.name} (+${formatUsd(a.price)})`)
      .join(', ');
    lines.push(`Add-ons: ${addonSummary}`);
  } else {
    lines.push(`Add-ons: None`);
  }

  lines.push(
    `Palette: ${palette.name}${palette.isCustom ? ' (will send inspo photos here)' : ''}`
  );
  lines.push(
    `Date & ${breakdown.isGifting ? 'Delivery Window' : 'Time Slot'}: ${input.eventDate || 'Flexible'} · ${slot.label} (${slot.hours})`
  );
  lines.push(
    `${breakdown.isGifting ? 'Bulawayo Delivery Zone' : 'Bulawayo Setup Zone'}: ${breakdown.zoneLabel} (${breakdown.zoneFee === 0 ? 'Free' : `+${formatUsd(breakdown.zoneFee)}`})`
  );

  if (breakdown.isGifting) {
    if (input.venueDetail.trim()) {
      lines.push(`Recipient Area: ${input.venueDetail.trim()}`);
    }
    if (input.giftNote.trim()) {
      lines.push(`Gift Card Note: "${input.giftNote.trim()}"`);
    }
  } else {
    const venueLine = input.venueDetail.trim()
      ? `${input.venueType} — ${input.venueDetail.trim()}`
      : input.venueType;
    lines.push(`Location: ${venueLine}`);
  }

  lines.push('');
  lines.push(`Estimated Total: ${formatUsdExact(breakdown.total)}`);
  if (breakdown.isGifting) {
    lines.push(`Payment Terms: Full Payment Before Dispatch (${formatUsdExact(breakdown.total)})`);
  } else {
    lines.push(
      `50% Deposit to Lock Date: ${formatUsdExact(breakdown.depositAmount)} | 50% Balance on Setup Day: ${formatUsdExact(breakdown.balanceAmount)}`
    );
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatCustomInspoBriefText(
  input: CustomInspoInput,
  referenceDate: Date = new Date()
): string {
  const shortNotice = isShortNoticeDate(input.preferredDate, referenceDate);
  const lines: string[] = [
    `Hello Nola & Bloom! I'd like a Custom Inspo Quote:`,
    '',
  ];

  if (shortNotice) {
    lines.push(`[Short-Notice <72h]`);
  }

  lines.push(`Name: ${input.clientName.trim() || 'Not provided'}`);
  lines.push(`Occasion: ${input.occasionType.trim() || 'Custom Event'}`);
  lines.push(`Preferred Date: ${input.preferredDate || 'Flexible'}`);
  lines.push(`Estimated Guests: ${input.estimatedGuests.trim() || 'TBD'}`);
  lines.push(`Bulawayo Suburb / Venue: ${input.suburbOrVenue.trim() || 'TBD'}`);

  if (input.notes.trim()) {
    lines.push(`Notes: ${input.notes.trim()}`);
  }

  lines.push('');
  lines.push(`I will attach my inspiration photos / Pinterest screenshots right after this message.`);

  return lines.join('\n');
}

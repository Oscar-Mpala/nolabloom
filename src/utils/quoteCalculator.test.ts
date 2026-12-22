import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateQuote,
  filterValidAddonIds,
  formatCustomInspoBriefText,
  formatPackageBriefText,
  isShortNoticeDate,
  type PackageQuoteInput,
} from './quoteCalculator';

const REF_DATE = new Date(2026, 11, 21); // 2026-12-21

function makeInput(overrides: Partial<PackageQuoteInput> = {}): PackageQuoteInput {
  return {
    pillarId: 'group',
    packageId: 'grazing-picnic',
    guestCount: 6,
    selectedAddonIds: [],
    paletteId: 'blush-champagne',
    eventDate: '2026-12-28',
    timeSlotId: 'golden-hour',
    zoneId: 'suburbs-kumalo-cbd',
    venueType: 'Private Residence',
    venueDetail: '',
    giftNote: '',
    ...overrides,
  };
}

test('enforces per-guest minimum counts across group and sleepover packages', () => {
  const grazingLow = calculateQuote(
    makeInput({ packageId: 'grazing-picnic', guestCount: 2 }),
    REF_DATE
  );
  assert.equal(grazingLow.effectiveCount, 5);
  assert.equal(grazingLow.baseSubtotal, 120);

  const grandLow = calculateQuote(
    makeInput({ packageId: 'grand-lawn-celebration', guestCount: 3 }),
    REF_DATE
  );
  assert.equal(grandLow.effectiveCount, 6);
  assert.equal(grandLow.baseSubtotal, 204);

  const sleepoverLow = calculateQuote(
    makeInput({ pillarId: 'suite', packageId: 'luxe-sleepover', guestCount: 1 }),
    REF_DATE
  );
  assert.equal(sleepoverLow.effectiveCount, 4);
  assert.equal(sleepoverLow.baseSubtotal, 128);
});

test('locks intimate tables for two to 2 guests and flat rate', () => {
  const twilight = calculateQuote(
    makeInput({
      pillarId: 'intimate',
      packageId: 'twilight-lantern',
      guestCount: 10,
      zoneId: 'hillside-burnside',
      selectedAddonIds: ['acrylic-sign'],
    }),
    REF_DATE
  );
  assert.equal(twilight.effectiveCount, 2);
  assert.equal(twilight.baseSubtotal, 78);
  assert.equal(twilight.addonsTotal, 18);
  assert.equal(twilight.zoneFee, 10);
  assert.equal(twilight.total, 106);
  assert.equal(twilight.depositAmount, 53);
  assert.equal(twilight.balanceAmount, 53);
});

test('calculates group package total with add-ons, zone fee, and 50/50 split', () => {
  const breakdown = calculateQuote(
    makeInput({
      pillarId: 'group',
      packageId: 'grazing-picnic',
      guestCount: 6,
      selectedAddonIds: ['balloon-arch'],
      zoneId: 'hillside-burnside',
    }),
    REF_DATE
  );
  // $24 * 6 = 144 + 35 + 10 = 189
  assert.equal(breakdown.baseSubtotal, 144);
  assert.equal(breakdown.addonsTotal, 35);
  assert.equal(breakdown.zoneFee, 10);
  assert.equal(breakdown.total, 189);
  assert.equal(breakdown.depositAmount, 94.5);
  assert.equal(breakdown.balanceAmount, 94.5);
});

test('switches to gifting pricing, delivery zone fees, and full payment before dispatch', () => {
  const filtered = filterValidAddonIds('gifting', ['balloon-arch', 'extra-roses']);
  assert.deepEqual(filtered, ['extra-roses']);

  const breakdown = calculateQuote(
    makeInput({
      pillarId: 'gifting',
      packageId: 'bespoke-hatbox',
      guestCount: 2,
      selectedAddonIds: ['balloon-arch', 'extra-roses', 'ribbon-wax-note'],
      zoneId: 'selborne-matopos-outer',
      timeSlotId: 'gift-afternoon',
      venueDetail: 'Selborne Park',
      giftNote: 'Happy birthday!',
    }),
    REF_DATE
  );

  // $95 * 2 = 190 + (18 + 8 = 26) + $10 gifting delivery fee = 226
  // Note: incompatible event addon 'balloon-arch' is ignored automatically.
  assert.equal(breakdown.isGifting, true);
  assert.equal(breakdown.effectiveCount, 2);
  assert.equal(breakdown.baseSubtotal, 190);
  assert.equal(breakdown.addonsTotal, 26);
  assert.equal(breakdown.zoneFee, 10);
  assert.equal(breakdown.total, 226);
  assert.equal(breakdown.depositAmount, 226);
  assert.equal(breakdown.balanceAmount, 0);
});

test('detects short-notice dates within 72 hours and tags WhatsApp brief', () => {
  assert.equal(isShortNoticeDate('2026-12-21', REF_DATE), true);
  assert.equal(isShortNoticeDate('2026-12-24', REF_DATE), true);
  assert.equal(isShortNoticeDate('2026-12-25', REF_DATE), false);

  const input = makeInput({
    eventDate: '2026-12-23',
    paletteId: 'garden-sage',
    venueDetail: 'Burnside garden',
  });
  const breakdown = calculateQuote(input, REF_DATE);
  assert.equal(breakdown.isShortNotice, true);

  const text = formatPackageBriefText(input, breakdown);
  assert.match(text, /\[Short-Notice <72h\]/);
  assert.match(text, /The Grazing Picnic/);
  assert.match(text, /Garden Sage & Ivory/);
  assert.match(text, /Burnside garden/);

  const url = buildWhatsAppUrl(text);
  assert.ok(url.startsWith('https://wa.me/263770000000?text='));
});

test('formats custom inspo quote brief with WhatsApp screenshot reminder', () => {
  const text = formatCustomInspoBriefText(
    {
      clientName: 'Chiedza',
      occasionType: '30th Birthday Dinner',
      preferredDate: '2026-12-23',
      estimatedGuests: '14',
      suburbOrVenue: 'Hillside',
      notes: 'Mulberry linens with taper candles',
    },
    REF_DATE
  );

  assert.match(text, /\[Short-Notice <72h\]/);
  assert.match(text, /Chiedza/);
  assert.match(text, /30th Birthday Dinner/);
  assert.match(text, /inspiration photos/);
});

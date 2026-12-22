export type PillarId = 'intimate' | 'group' | 'suite' | 'gifting';

export type PricingMode = 'flat-duo' | 'flat' | 'per-guest' | 'quantity';

export interface ServicePillar {
  id: PillarId;
  shortLabel: string;
  title: string;
  startingPriceLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface StudioPackage {
  id: string;
  pillarId: PillarId;
  name: string;
  price: number;
  pricingMode: PricingMode;
  minGuests: number;
  maxGuests: number;
  priceLabel: string;
  shortDescription: string;
  stylingContext: string;
  inclusions: string[];
  image: string;
  imageAlt: string;
}

export interface StudioAddon {
  id: string;
  name: string;
  price: number;
  category: 'event' | 'gifting';
  note: string;
}

export interface ColorPalette {
  id: string;
  name: string;
  swatches: [string, string, string];
  isCustom?: boolean;
  note?: string;
}

export interface BulawayoZone {
  id: string;
  label: string;
  areas: string;
  eventFee: number;
  giftingFee: number;
}

export interface TimeSlotOption {
  id: string;
  label: string;
  hours: string;
}

export interface HeroFanCard {
  id: string;
  image: string;
  alt: string;
  caption: string;
  tiltClass: string;
  pillarId: PillarId;
}

export interface DarkSpotlight {
  id: string;
  packageId: string;
  title: string;
  priceTag: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  pillarId: PillarId;
  packageId: string;
  neighbourhood: string;
  meta: string;
  image: string;
  imageAlt: string;
  bentoSpan: string;
  aspectClass: string;
  objectPosition?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ClientReview {
  id: string;
  author: string;
  setupDetail: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '263790912255';

export const HERO_FAN_CARDS: HeroFanCard[] = [
  {
    id: 'hero-1',
    image: '/images/hero-picnic-pink.webp',
    alt: 'Pink outdoor group picnic setup on a sunlit Bulawayo garden lawn',
    caption: 'Lawn Socials',
    tiltClass: 'md:-rotate-4 md:translate-y-4',
    pillarId: 'group',
  },
  {
    id: 'hero-2',
    image: '/images/hero-balloon-suite.webp',
    alt: 'Indoor milestone balloon suite styling with silk ribbons and rose petals',
    caption: 'Suite Styling',
    tiltClass: 'md:-rotate-2 md:translate-y-1',
    pillarId: 'suite',
  },
  {
    id: 'hero-3',
    image: '/images/hero-candlelit-table.webp',
    alt: 'Evening brass lanterns and candlelit picnic table for two at twilight',
    caption: 'Twilight Tables',
    tiltClass: 'md:-rotate-1 md:-translate-y-1',
    pillarId: 'intimate',
  },
  {
    id: 'hero-4',
    image: '/images/hero-gift-hatbox.webp',
    alt: 'Curated blush floral hatbox and pink celebration gift hamper',
    caption: 'Floral Hatboxes',
    tiltClass: 'md:rotate-1 md:-translate-y-1',
    pillarId: 'gifting',
  },
  {
    id: 'hero-5',
    image: '/images/hero-garden-duo.webp',
    alt: 'Garden picnic table for two with tabletop paint easels and grazing board',
    caption: 'Paint & Sip Duo',
    tiltClass: 'md:rotate-2 md:translate-y-1',
    pillarId: 'intimate',
  },
  {
    id: 'hero-6',
    image: '/images/hero-sleepover-lounge.webp',
    alt: 'Indoor luxe sleepover floor lounge with sheer canopies and snack trays',
    caption: 'Sleepover Lounges',
    tiltClass: 'md:rotate-4 md:translate-y-4',
    pillarId: 'suite',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'intimate',
    shortLabel: 'Intimate Tables',
    title: 'Intimate Tables for Two',
    startingPriceLabel: 'From $45',
    description:
      'Garden dates, anniversaries, candlelit evenings, and paint-and-sip tables styled for two.',
    image: '/images/pillar-intimate.webp',
    imageAlt: 'Intimate candlelit table for two with florals and grazing platter',
    objectPosition: 'object-center',
  },
  {
    id: 'group',
    shortLabel: 'Group Socials',
    title: 'Group Socials & Picnics',
    startingPriceLabel: 'From $14 / guest',
    description:
      'Birthdays, bridal showers, and lawn socials styled for 4 to 24+ guests across Bulawayo.',
    image: '/images/pillar-group.webp',
    imageAlt: 'Group social lawn picnic with blush cushions and balloon arch',
    objectPosition: 'object-[50%_62%]',
  },
  {
    id: 'suite',
    shortLabel: 'Suites & Sleepovers',
    title: 'Suite Styling & Sleepovers',
    startingPriceLabel: 'From $85',
    description:
      'Hotel or home room transformations, proposals, and indoor floor lounge sleepovers.',
    image: '/images/pillar-suite.webp',
    imageAlt: 'Romantic hotel suite styled with balloons, fairy lights, and rose petals',
    objectPosition: 'object-[45%_65%]',
  },
  {
    id: 'gifting',
    shortLabel: 'Curated Gifting',
    title: 'Curated Gifting',
    startingPriceLabel: 'From $42',
    description:
      'Floral hatboxes, self-care boxes, and celebration hampers delivered across Bulawayo.',
    image: '/images/pillar-gifting.webp',
    imageAlt: 'Curated velvet floral hatbox and keepsake celebration hamper',
    objectPosition: 'object-[70%_50%]',
  },
];

export const PACKAGES: StudioPackage[] = [
  // Intimate Tables for Two (flat rate, guest count locked to 2)
  {
    id: 'petite-garden-table',
    pillarId: 'intimate',
    name: 'The Petite Garden Table',
    price: 45,
    pricingMode: 'flat-duo',
    minGuests: 2,
    maxGuests: 2,
    priceLabel: '$45 flat',
    shortDescription: 'Styling, rugs, low table, cushions & florals',
    stylingContext:
      'Styled at your home garden or preferred Bulawayo lawn for a relaxed 3-hour date window.',
    inclusions: [
      'Low solid-wood picnic table with ironed linen runner',
      'Layered woven rugs and 4 plush velvet & cotton floor cushions',
      'Fresh seasonal floral arrangement in ceramic bud vases',
      'Ceramic plates, linen napkins, glassware, and gold cutlery for two',
      'Full 90-minute setup and prompt clear-down after your slot',
    ],
    image: '/images/hero-garden-duo.webp',
    imageAlt: 'Low garden table styled for two on woven rugs with blush cushions',
  },
  {
    id: 'signature-duo',
    pillarId: 'intimate',
    name: 'The Signature Duo',
    price: 68,
    pricingMode: 'flat-duo',
    minGuests: 2,
    maxGuests: 2,
    priceLabel: '$68 flat',
    shortDescription: 'Full styling + savoury & sweet grazing platter + juices',
    stylingContext:
      'Our most-booked daytime garden table for anniversaries and slow weekend afternoons.',
    inclusions: [
      'Complete low table styling, rugs, floor cushions, and linen place settings',
      'Fresh seasonal floral centerpiece matched to your colour palette',
      'Generous savoury & sweet artisanal grazing board for two',
      'Chilled pressed fruit juices or sparkling blush lemonade in carafe',
      'Full setup and teardown across Suburbs, Kumalo, and wider Bulawayo',
    ],
    image: '/images/pillar-intimate.webp',
    imageAlt: 'Styled picnic table for two with grazing board and fresh blooms',
  },
  {
    id: 'twilight-lantern',
    pillarId: 'intimate',
    name: 'Twilight Lantern Experience',
    price: 78,
    pricingMode: 'flat-duo',
    minGuests: 2,
    maxGuests: 2,
    priceLabel: '$78 flat',
    shortDescription: 'Evening candlelit lanterns, warm lighting + grazing board',
    stylingContext:
      'Designed for golden-hour transitions into night under warm brass lanterns and taper candlelight.',
    inclusions: [
      'Full table styling with layered rugs, throw blankets, and floor cushions',
      'Brass floor lanterns, coloured taper candles, and warm fairy lighting',
      'Lush floral arrangement styled for low-light photography',
      'Savoury & sweet evening grazing board with chilled non-alcoholic pours',
      'Full pre-dusk installation and late-evening collection',
    ],
    image: '/images/hero-candlelit-table.webp',
    imageAlt: 'Twilight candlelit garden table for two with brass lanterns and grazing board',
  },
  {
    id: 'canvas-cork-duo',
    pillarId: 'intimate',
    name: 'Canvas & Cork Duo',
    price: 145,
    pricingMode: 'flat-duo',
    minGuests: 2,
    maxGuests: 2,
    priceLabel: '$145 flat',
    shortDescription:
      'Private garden venue coordination, full styling, grazing + 2 paint easels',
    stylingContext:
      'All-inclusive private garden afternoon in Bulawayo with venue coordination handled by our studio.',
    inclusions: [
      'Private Bulawayo garden venue booking & access coordination included',
      'Full tablescape styling, cushions, linen runners, and fresh florals',
      'Two wooden tabletop easels, stretched canvases, paints, brushes & aprons',
      'Curated grazing board, pastries, seasonal fruit, and chilled mocktails',
      'Take-home canvas wrap bags plus complete studio setup and clear-down',
    ],
    image: '/images/lookbook-sip-paint.webp',
    imageAlt: 'Garden paint and sip table for two with wooden easels and grazing platter',
  },

  // Group Socials & Picnics (per-guest rate with enforced minimums)
  {
    id: 'styling-only-social',
    pillarId: 'group',
    name: 'Styling-Only Social',
    price: 14,
    pricingMode: 'per-guest',
    minGuests: 4,
    maxGuests: 30,
    priceLabel: '$14 / guest',
    shortDescription: 'Min. 4 guests; tablescape, rugs, cushions & florals',
    stylingContext:
      'Bring your own cake and catering while we handle the full tablescape, seating, and florals.',
    inclusions: [
      'Connected low timber tables styled to fit 4 to 30 guests',
      'Layered woven rugs, linen table runners, and floor cushions per guest',
      'Fresh palette-matched floral arrangements down the centre of the table',
      'Full crockery, glassware, cloth napkins, and gold cutlery place settings',
      'Complete delivery, 90-minute installation, and post-event clear-down',
    ],
    image: '/images/pillar-group.webp',
    imageAlt: 'Styled group lawn picnic table with floor cushions and floral vases',
  },
  {
    id: 'grazing-picnic',
    pillarId: 'group',
    name: 'The Grazing Picnic',
    price: 24,
    pricingMode: 'per-guest',
    minGuests: 5,
    maxGuests: 30,
    priceLabel: '$24 / guest',
    shortDescription: 'Min. 5 guests; full styling + curated snack platters & juices',
    stylingContext:
      'Built for birthdays, baby showers, and afternoon socials where guests arrive straight to the table.',
    inclusions: [
      'Full group picnic tablescape, rugs, cushions, and coordinated tableware',
      'Fresh floral centerpieces in your chosen colour palette',
      'Abundant savoury & sweet grazing platters scaled to your headcount',
      'Chilled infused juices, sparkling water, and ice-bucket service',
      'Setup and clear-down handled by our Bulawayo styling team',
    ],
    image: '/images/hero-picnic-pink.webp',
    imageAlt: 'Friends gathered around a pink styled lawn picnic with grazing platters',
  },
  {
    id: 'grand-lawn-celebration',
    pillarId: 'group',
    name: 'The Grand Lawn Celebration',
    price: 34,
    pricingMode: 'per-guest',
    minGuests: 6,
    maxGuests: 30,
    priceLabel: '$34 / guest',
    shortDescription: 'Min. 6 guests; backdrop arch, signage, full catering & drinks',
    stylingContext:
      'A complete milestone celebration with a photo-ready balloon backdrop, custom welcome sign, and full menu.',
    inclusions: [
      'Organic balloon arch backdrop with personalised welcome sign on easel',
      'Full group tablescape, upgraded lush floral runners, and plush seating',
      'Substantial celebration catering platters, sweet treats, and mocktails',
      'Dedicated chilled drinks station with ribbed glassware & garnishes',
      'Full delivery, styling, and end-of-event pack-down',
    ],
    image: '/images/lookbook-arch-celebration.webp',
    imageAlt: 'Grand lawn picnic featuring pastel organic balloon arch and acrylic welcome sign',
  },

  // Suite Styling & Sleepovers
  {
    id: 'milestone-suite',
    pillarId: 'suite',
    name: 'Milestone Suite Styling',
    price: 85,
    pricingMode: 'flat',
    minGuests: 1,
    maxGuests: 1,
    priceLabel: '$85 flat',
    shortDescription: 'Balloon ceiling, fairy lights, florals & bed styling',
    stylingContext:
      'Coordinated with Bulawayo hotels, boutique lodges, Airbnbs, or styled discreetly at home before arrival.',
    inclusions: [
      'Helium-look ceiling balloon installation with trailing satin ribbons',
      'Warm headboard fairy lights and ambient flameless candlelight',
      'Fresh bedside floral arrangement and crisp rose-petal bed detailing',
      'Chilled sparkling non-alcoholic welcome pour with two flutes',
      'Discreet check-in coordination with your hotel or property host',
    ],
    image: '/images/hero-balloon-suite.webp',
    imageAlt: 'Hotel bedroom styled with pearl and pink ceiling balloons and warm fairy lights',
  },
  {
    id: 'proposal-suite',
    pillarId: 'suite',
    name: 'The Proposal Suite',
    price: 135,
    pricingMode: 'flat',
    minGuests: 1,
    maxGuests: 1,
    priceLabel: '$135 flat',
    shortDescription: 'Full romantic transformation, marquee letters, candles & petals',
    stylingContext:
      'High-impact romantic room styling timed around your exact check-in and proposal reveal.',
    inclusions: [
      'Full room transformation with illuminated marquee letters or signage',
      'Dense rose-petal pathway, bed scattering, and clustered pillar candles',
      'Ceiling balloon canopy with trailing silk ribbons and warm fairy lights',
      'Statement fresh rose bouquet in keepsake vase plus chilled celebratory glasses',
      'Coordinated arrival timing and discreet next-day teardown',
    ],
    image: '/images/pillar-suite.webp',
    imageAlt: 'Romantic proposal suite with rose petal bed, flowers, and glowing lights',
  },
  {
    id: 'luxe-sleepover',
    pillarId: 'suite',
    name: 'Luxe Sleepover Lounge',
    price: 32,
    pricingMode: 'per-guest',
    minGuests: 4,
    maxGuests: 30,
    priceLabel: '$32 / guest',
    shortDescription: 'Min. 4 guests; floor loungers, canopies, styling & snack trays',
    stylingContext:
      'Overnight indoor floor lounge styled in your living room or guest wing for bridal nights and birthdays.',
    inclusions: [
      'Individual plush floor mattresses with freshly laundered cotton linens',
      'Draped sheer canopy styling with warm fairy lights and foliage accents',
      'Layered velvet throw pillows and woven floor rugs across the lounge',
      'Individual wooden breakfast trays with sweet treats, fruit & glassware',
      'Afternoon setup and next-morning collection at a time that suits you',
    ],
    image: '/images/hero-sleepover-lounge.webp',
    imageAlt: 'Indoor luxe sleepover lounge with cream canopies, floor beds, and macaron trays',
  },

  // Curated Gifting (flat rate, quantity stepper 1-10)
  {
    id: 'unwind-bloom-box',
    pillarId: 'gifting',
    name: 'The Unwind & Bloom Box',
    price: 42,
    pricingMode: 'quantity',
    minGuests: 1,
    maxGuests: 10,
    priceLabel: '$42 / box',
    shortDescription: 'Self-care essentials, scented candle, florals & treats',
    stylingContext:
      'Hand-packed in our Suburbs studio and couriered directly across Bulawayo in a rigid keepsake box.',
    inclusions: [
      'Hand-poured botanical soy candle in matte ceramic vessel',
      'Fresh mini seasonal floral posy wrapped in tissue',
      'Artisanal bath & self-care essentials plus sweet confectionery',
      'Handwritten note on heavy cotton cardstock with wax seal',
      'Careful hand-delivery within your chosen Bulawayo delivery window',
    ],
    image: '/images/pillar-gifting.webp',
    imageAlt: 'Curated self-care gift box with ceramic candle, treats, and wax-sealed card',
  },
  {
    id: 'celebration-hamper',
    pillarId: 'gifting',
    name: 'Celebration Keepsake Hamper',
    price: 65,
    pricingMode: 'quantity',
    minGuests: 1,
    maxGuests: 10,
    priceLabel: '$65 / hamper',
    shortDescription: 'Sparkling non-alcoholic drink, chocolates, bouquet & card',
    stylingContext:
      'An effortless celebratory gift for birthdays, engagements, thank-yous, and corporate milestones.',
    inclusions: [
      '750ml sparkling non-alcoholic rosé or celebration pour',
      'Box of artisanal dark and praline chocolates tied with satin ribbon',
      'Hand-tied fresh seasonal bouquet styled to your chosen palette',
      'Personalised handwritten message card sealed in cream envelope',
      'Presented in a hinged ivory keepsake box with direct Bulawayo courier',
    ],
    image: '/images/pillar-gifting.webp',
    imageAlt: 'Hinged ivory keepsake celebration hamper with sparkling rosé and chocolates',
  },
  {
    id: 'bespoke-hatbox',
    pillarId: 'gifting',
    name: 'Bespoke Luxe Hatbox & Bouquet',
    price: 95,
    pricingMode: 'quantity',
    minGuests: 1,
    maxGuests: 10,
    priceLabel: '$95 / hatbox',
    shortDescription: 'Premium floral hatbox, seasonal blooms & custom satin ribbon',
    stylingContext:
      'Our signature oversized velvet hatbox arranged fresh each morning with curated luxury pairings.',
    inclusions: [
      'Ribbed blush or ivory velvet hatbox overflowing with garden roses & seasonal blooms',
      'Deep mulberry or palette-matched wide satin ribbon wrap',
      'Paired keepsake box with sparkling rosé, chocolates, and scented candle',
      'Custom wax-sealed greeting card written with your exact message',
      'Priority hand-delivery across Suburbs, Kumalo, Hillside & greater Bulawayo',
    ],
    image: '/images/hero-gift-hatbox.webp',
    imageAlt: 'Ribbed blush velvet floral hatbox with pink garden roses and mulberry ribbon',
  },
];

export const DARK_SPOTLIGHTS: DarkSpotlight[] = [
  {
    id: 'spotlight-twilight',
    packageId: 'twilight-lantern',
    title: 'Twilight Lantern Experience',
    priceTag: '$78 flat',
    description:
      'Evening golden-hour to night candlelit table for two, brass lanterns, florals, and a savoury-sweet grazing board.',
    image: '/images/hero-candlelit-table.webp',
    imageAlt: 'Evening candlelit garden table for two illuminated by brass lanterns',
  },
  {
    id: 'spotlight-proposal',
    packageId: 'proposal-suite',
    title: 'The Proposal Suite',
    priceTag: '$135 flat',
    description:
      'Full romantic room styling with marquee letters, ceiling balloons, fresh rose bouquet, candles, and petal pathway.',
    image: '/images/pillar-suite.webp',
    imageAlt: 'Romantic proposal suite transformation with rose petals and fairy lights',
  },
  {
    id: 'spotlight-sleepover',
    packageId: 'luxe-sleepover',
    title: 'Luxe Sleepover Lounge',
    priceTag: '$32 / guest · min. 4',
    description:
      'Plush floor loungers, sheer linen canopies, warm fairy lights, layered pillows, and individual macaron snack trays.',
    image: '/images/hero-sleepover-lounge.webp',
    imageAlt: 'Indoor luxe sleepover lounge with four styled floor beds and canopies',
  },
  {
    id: 'spotlight-hatbox',
    packageId: 'bespoke-hatbox',
    title: 'Bespoke Luxe Hatbox & Bouquet',
    priceTag: '$95 flat',
    description:
      'Oversized ribbed velvet floral hatbox, hand-tied satin ribbon detailing, curated pairings, and direct Bulawayo courier.',
    image: '/images/hero-gift-hatbox.webp',
    imageAlt: 'Bespoke blush floral hatbox paired with celebration gift box',
  },
];

export const EVENT_ADDONS: StudioAddon[] = [
  {
    id: 'acrylic-sign',
    name: 'Custom Acrylic Welcome Sign',
    price: 18,
    category: 'event',
    note: 'Lettered with guest name & wooden easel',
  },
  {
    id: 'balloon-arch',
    name: 'Organic Balloon Arch',
    price: 35,
    category: 'event',
    note: 'Palette-matched cluster backdrop installation',
  },
  {
    id: 'polaroid-kit',
    name: 'Polaroid Guestbook Kit',
    price: 20,
    category: 'event',
    note: 'Instant camera hire, 10 film frames & album',
  },
  {
    id: 'fresh-florals',
    name: 'Fresh Floral Table Upgrade',
    price: 25,
    category: 'event',
    note: 'Extra premium roses & fuller greenery runner',
  },
];

export const GIFTING_ADDONS: StudioAddon[] = [
  {
    id: 'extra-roses',
    name: 'Extra Long-Stem Roses',
    price: 18,
    category: 'gifting',
    note: 'Additional dozen seasonal blush or crimson roses',
  },
  {
    id: 'artisan-chocolates',
    name: 'Artisanal Chocolate Box',
    price: 14,
    category: 'gifting',
    note: '12-piece handcrafted praline & truffle assortment',
  },
  {
    id: 'ribbon-wax-note',
    name: 'Custom Ribbon & Wax-Sealed Note',
    price: 8,
    category: 'gifting',
    note: 'Monogrammed satin ribbon & calligraphy card',
  },
  {
    id: 'sparkling-rose',
    name: 'Sparkling Non-Alcoholic Rosé',
    price: 16,
    category: 'gifting',
    note: 'Chilled 750ml botanical sparkling rosé bottle',
  },
];

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'blush-champagne',
    name: 'Blush & Champagne',
    swatches: ['#E8A0B4', '#F5E6D3', '#C83E6B'],
  },
  {
    id: 'garden-sage',
    name: 'Garden Sage & Ivory',
    swatches: ['#8FA992', '#F6F2EA', '#4E6753'],
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral',
    swatches: ['#E67E6E', '#F6B89E', '#B9443B'],
  },
  {
    id: 'mulberry-pearl',
    name: 'Mulberry & Pearl',
    swatches: ['#5E1D34', '#E8D7DC', '#3B0D1E'],
  },
  {
    id: 'soft-lilac',
    name: 'Soft Lilac & Cream',
    swatches: ['#B8A1D1', '#F4EFEA', '#6F588C'],
  },
  {
    id: 'custom-inspo',
    name: 'Custom Inspo',
    swatches: ['#C83E6B', '#EAE4E0', '#1B1417'],
    isCustom: true,
    note: 'Send reference photos on WhatsApp',
  },
];

export const EVENT_TIME_SLOTS: TimeSlotOption[] = [
  { id: 'morning', label: 'Morning', hours: '10:00–13:00' },
  { id: 'golden-hour', label: 'Golden Hour', hours: '14:30–17:30' },
  { id: 'evening', label: 'Evening', hours: '18:30–21:30' },
];

export const GIFTING_TIME_SLOTS: TimeSlotOption[] = [
  { id: 'gift-morning', label: 'Morning', hours: '09:00–12:00' },
  { id: 'gift-afternoon', label: 'Afternoon', hours: '13:00–17:00' },
  { id: 'gift-evening', label: 'Surprise Evening', hours: '17:30–19:30' },
];

export const BULAWAYO_ZONES: BulawayoZone[] = [
  {
    id: 'suburbs-kumalo-cbd',
    label: 'Suburbs / Kumalo / CBD',
    areas: 'Within 5km of our Suburbs studio',
    eventFee: 0,
    giftingFee: 0,
  },
  {
    id: 'hillside-burnside',
    label: 'Hillside / Burnside / Matsheumhlope / Bradfield',
    areas: 'Mid-radius Bulawayo residential suburbs',
    eventFee: 10,
    giftingFee: 5,
  },
  {
    id: 'selborne-matopos-outer',
    label: 'Selborne Park / Matopos Rd / Outer Bulawayo',
    areas: 'Extended venues, lodges & outer gardens',
    eventFee: 20,
    giftingFee: 10,
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-arch-celebration',
    title: 'Grand Lawn Birthday Social',
    pillarId: 'group',
    packageId: 'grand-lawn-celebration',
    neighbourhood: 'Kumalo',
    meta: '12 guests · Blush & Champagne',
    image: '/images/lookbook-arch-celebration.webp',
    imageAlt: 'Grand lawn birthday picnic with pastel organic balloon arch and welcome sign',
    bentoSpan: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'lb-candlelit-table',
    title: 'Twilight Anniversary Table',
    pillarId: 'intimate',
    packageId: 'twilight-lantern',
    neighbourhood: 'Matopos Rd',
    meta: 'Table for 2 · Brass Lanterns',
    image: '/images/hero-candlelit-table.webp',
    imageAlt: 'Candlelit garden table for two at twilight with pink taper candles',
    bentoSpan: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-[4/3.4]',
  },
  {
    id: 'lb-balloon-suite',
    title: 'Rose Petal Proposal Suite',
    pillarId: 'suite',
    packageId: 'proposal-suite',
    neighbourhood: 'Burnside',
    meta: 'Hotel Suite · Mulberry & Pearl',
    image: '/images/hero-balloon-suite.webp',
    imageAlt: 'Hotel suite decorated with ceiling balloons, fairy lights, and rose petals',
    bentoSpan: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-[4/3.4]',
  },
  {
    id: 'lb-sip-paint',
    title: 'Canvas & Cork Garden Afternoon',
    pillarId: 'intimate',
    packageId: 'canvas-cork-duo',
    neighbourhood: 'Suburbs',
    meta: 'Table for 2 · Paint & Sip',
    image: '/images/lookbook-sip-paint.webp',
    imageAlt: 'Garden picnic table for two with tabletop paint easels and watercolor canvases',
    bentoSpan: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
  },
  {
    id: 'lb-sleepover',
    title: 'Bridal Eve Sleepover Lounge',
    pillarId: 'suite',
    packageId: 'luxe-sleepover',
    neighbourhood: 'Hillside',
    meta: '6 guests · Sheer Canopy Lounge',
    image: '/images/hero-sleepover-lounge.webp',
    imageAlt: 'Indoor floor lounge sleepover with draped cream canopies and macaron trays',
    bentoSpan: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'lb-gift-hatbox',
    title: 'Velvet Rose Hatbox & Rosé Pairing',
    pillarId: 'gifting',
    packageId: 'bespoke-hatbox',
    neighbourhood: 'Bradfield',
    meta: 'Same-Day Delivery · Mulberry Satin',
    image: '/images/hero-gift-hatbox.webp',
    imageAlt: 'Ribbed pink velvet floral hatbox paired with celebration hamper',
    bentoSpan: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'lb-picnic-pink',
    title: 'Sunday Grazing Social',
    pillarId: 'group',
    packageId: 'grazing-picnic',
    neighbourhood: 'Matsheumhlope',
    meta: '8 guests · Grazing & Mocktails',
    image: '/images/hero-picnic-pink.webp',
    imageAlt: 'Eight friends enjoying a pink garden grazing picnic with fresh roses',
    bentoSpan: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
    objectPosition: 'object-[50%_70%]',
  },
  {
    id: 'lb-keepsake-hamper',
    title: 'Keepsake Milestone Hamper',
    pillarId: 'gifting',
    packageId: 'celebration-hamper',
    neighbourhood: 'Suburbs',
    meta: 'Curated Box · Wax-Sealed Note',
    image: '/images/pillar-gifting.webp',
    imageAlt: 'Curated ivory keepsake gift box with chocolates, sparkling rosé, and candle',
    bentoSpan: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-[4/3.4]',
    objectPosition: 'object-[80%_50%]',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Configure Your Brief',
    description:
      'Pick a package, guest count, colour palette, and Bulawayo zone for an instant transparent USD estimate.',
  },
  {
    number: '02.',
    title: 'Confirm Slot on WhatsApp',
    description:
      'Send your pre-filled summary straight to our Suburbs studio so we verify date, stock, and venue timing.',
  },
  {
    number: '03.',
    title: '50% Deposit Locks Date',
    description:
      'Reserve your slot with a 50% deposit (or full payment before dispatch on curated gifting orders).',
  },
  {
    number: '04.',
    title: 'Arrive to a Finished Space',
    description:
      'We set up 90 minutes before your start time and return afterward to clear everything away cleanly.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Nomalanga D.',
    setupDetail: 'The Grazing Picnic (8 guests) · Kumalo · Nov 2026',
    quote:
      'The team arrived on time, styled the entire lawn in Blush & Champagne before my friends turned up, and cleared every cushion and glass at dusk. The grazing boards were genuinely generous.',
  },
  {
    id: 'rev-2',
    author: 'Sithembile & Bongani',
    setupDetail: 'Twilight Lantern Experience · Matopos Rd · Oct 2026',
    quote:
      'We booked the evening slot for our anniversary. Walking out to warm brass lanterns, pink tapers, and a table ready for two made a quiet Friday night feel properly thought through.',
  },
  {
    id: 'rev-3',
    author: 'Thandeka M.',
    setupDetail: 'The Proposal Suite · Burnside · Sep 2026',
    quote:
      'They coordinated directly with the lodge reception while we were out at lunch. Everything—from the ceiling ribbons to the fresh roses and candles—looked exactly like the palette I picked.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-deposits',
    question: 'How do deposits and date changes work?',
    answer:
      'A 50% deposit locks your date and styling inventory, with the remaining 50% balance due on setup day. Curated gifting orders are paid in full before dispatch. You receive one complimentary reschedule when you notify us at least 72 hours before your slot.',
  },
  {
    id: 'faq-rain',
    question: 'What happens if it rains on an outdoor picnic day?',
    answer:
      'We offer a complimentary switch to an indoor living room, covered veranda, or gazebo setup up to 6 hours before your scheduled start time so your gathering goes ahead smoothly without losing your deposit.',
  },
  {
    id: 'faq-venue-fees',
    question: 'Do prices include garden venue entry fees?',
    answer:
      'Canvas & Cork Duo includes private garden venue access and coordination. All other outdoor packages can be styled at your private home lawn or your preferred Bulawayo garden venue with standard entry clearance arranged directly with the venue.',
  },
  {
    id: 'faq-timing',
    question: 'How early do you arrive to set up and clear down?',
    answer:
      'Our styling team arrives 90 minutes before your slot to build the table, florals, and backdrops. Standard picnic slots run for 3 hours, and we return promptly afterward to pack down and leave the space spotless.',
  },
  {
    id: 'faq-custom',
    question: 'Can I customize the colour theme or dietary items on platters?',
    answer:
      'Yes. Select one of our five house palettes or choose Custom Inspo in the Quote Builder and send reference photos on WhatsApp. Vegetarian and halal-friendly grazing swaps are available at no extra charge when noted in your brief.',
  },
];

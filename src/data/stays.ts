export type ViewId =
  | "home"
  | "hotel"
  | "passes"
  | "account"
  | "terms"
  | "privacy"
  | "cancellation";

export type ModalId = null | "auth" | "buy" | "cal" | "roompay";

export interface ApiPropertySummary {
  id: string;
  slug: string;
  name: string;
  shortName?: string | null;
  tag?: string | null;
  category?: string;
  location: string;
  city: string;
  rating?: number | null;
  reviewCount?: number;
  fromPrice: number;
  currency?: string;
  image: string;
  featured?: boolean;
  liked?: boolean;
}

export interface ApiRoomType {
  id: string;
  name: string;
  spec?: string | null;
  sizeSqft?: number | null;
  bedType?: string | null;
  badge?: string | null;
  description?: string | null;
  images?: Array<{ url: string }>;
  amenities?: Array<{ label: string }>;
  maxAdults?: number;
  maxChildren?: number;
  baseOccupancy?: number;
  baseRate: number;
  weekendRate?: number | null;
  pass?: {
    accepted: boolean;
    topUpPerNight: number;
  } | null;
  available?: number;
  averageNightlyRate?: number;
  soldOut?: boolean;
}

export interface ApiPropertyDetail extends ApiPropertySummary {
  tagline?: string | null;
  description?: string | null;
  address?: string | null;
  coordinates?: { lat: number; lng: number } | null;
  mapUrl?: string | null;
  gallery?: Array<{ url: string }>;
  videoTour?: {
    url: string;
    thumbnail?: string | null;
    durationSec?: number | null;
  } | null;
  amenities?: Array<{ label: string; icon?: string }>;
  nearbyPlaces?: Array<{
    id: string;
    name: string;
    distanceKm?: number | null;
    driveMinutes?: number | null;
    image?: string | null;
    description?: string | null;
  }>;
  checkInTime?: string | null;
  checkOutTime?: string | null;
  checkInLabel?: string | null;
  checkOutLabel?: string | null;
  policies?: {
    cancellation?: {
      summary?: string | null;
      text?: string | null;
      rules?: Array<{
        label: string;
        minHoursBeforeCheckIn?: number;
        refundPercent?: number;
      }>;
    } | null;
    house?: string | null;
    pets?: string | null;
    children?: string | null;
  } | null;
  tax?: {
    label?: string;
    percent?: number;
    inclusive?: boolean;
  } | null;
  bookingRules?: {
    minNights?: number;
    maxNights?: number;
    maxRoomsPerBooking?: number;
    maxAdvanceDays?: number;
  } | null;
  contact?: {
    phone?: string | null;
    whatsapp?: string | null;
  } | null;
  roomTypes: ApiRoomType[];
  dates?: {
    checkIn: string;
    checkOut: string;
    nights: number;
  } | null;
  reviews?: Array<{
    id: string;
    name: string;
    rating: number;
    quote: string;
    photos?: string[];
    date?: string;
  }>;
}

export interface ApiCalendarDay {
  date: string;
  bookable: boolean;
  lowestRate?: number;
  available?: number;
  rate?: number;
  minNights?: number | null;
}

export interface ApiPassOption {
  passId: string;
  passNumber: string;
  name: string;
  nightsLeft: number;
  validUntil: string;
  nightsNeeded: number;
  canUse: boolean;
  reason: string | null;
  topUpPerNight: number;
}

export interface ApiQuote {
  propertyId: string;
  roomTypeId: string;
  roomType?: { name: string; image?: string };
  checkIn: string;
  checkOut: string;
  nights: number;
  rooms: number;
  adults: number;
  children: number;
  availableUnits: number;
  soldOut: boolean;
  unavailableDates: string[];
  pricing: {
    currency: string;
    roomTotal: number;
    extrasTotal: number;
    subtotal: number;
    discount: number;
    offer?: { offerId?: string; code?: string; title?: string } | null;
    taxLabel: string;
    taxInclusive: boolean;
    tax: number;
    total: number;
    pass?: {
      nights: number;
      topUpPerNight: number;
      topUpTotal: number;
      roomValue: number;
    } | null;
  };
  offer?: { code: string; applied: boolean; reason: string | null } | null;
  pass?: {
    applied: boolean;
    reason: string | null;
    passId: string | null;
    name: string | null;
    nights: number | null;
    nightsLeftAfter: number | null;
    topUpPerNight: number | null;
  } | null;
  passOptions: ApiPassOption[];
  wallet?: { available: boolean; balance: number; amount: number };
  payable: number;
  paymentMethod: "gateway" | "pass" | "wallet";
  cancellation?: {
    freeCancellation: boolean;
    freeUntil?: string;
    summary?: string | null;
  } | null;
}

export interface ApiBooking {
  bookingId: string;
  referenceCode: string | null;
  status: string;
  tab?: "upcoming" | "completed" | "cancelled" | null;
  property: {
    id: string;
    name: string;
    slug: string;
    area?: string;
    city?: string;
    address?: string;
    image?: string;
    checkInLabel?: string;
    checkOutLabel?: string;
  };
  roomType: {
    id: string;
    name: string;
    image?: string;
  };
  checkIn: string;
  checkOut: string;
  nights: number;
  rooms: number;
  adults: number;
  children: number;
  pricing?: {
    currency: string;
    roomTotal: number;
    discount: number;
    taxLabel: string;
    tax: number;
    total: number;
  };
  pass?: {
    passId: string;
    passNumber?: string;
    name: string;
    nights: number;
    topUpPerNight: number;
    roomValue?: number;
    foodDiscountPercent?: number;
    returned?: boolean;
    nightsReturnIfCancelled?: boolean | null;
  } | null;
  payment?: {
    status: string;
    amount: number;
    method: string;
    gateway?: string | null;
    transactionId?: string | null;
    instrument?: string | null;
    paidAt?: string | null;
    lastError?: string | null;
  };
  holdExpiresAt?: string | null;
  holdSecondsLeft?: number | null;
  refund?: {
    status?: string;
    amount?: number;
    refundId?: string;
  } | null;
  refundPreview?: {
    hoursBeforeCheckIn?: number;
    ruleLabel?: string;
    refundPercent?: number;
    paid?: number;
    refundAmount?: number;
  } | null;
  canCancel?: boolean;
  canReview?: boolean;
  review?: { rating: number; quote?: string } | null;
}

export interface ApiPassPlan {
  code: string;
  name: string;
  nights: number;
  validityMonths: number;
  badge: string | null;
  tagline: string | null;
  description: string | null;
  image: string | null;
  perks: string[];
  foodDiscountPercent: number;
  price: {
    price: number;
    gstPercent: number;
    gst: number;
    roundOff: number;
    total: number;
  };
  pricePerNight: number;
  savings: {
    minPercent: number;
    maxPercent: number;
  };
}

export interface ApiPassStay {
  id: string;
  slug: string;
  name: string;
  city: string;
  area: string;
  image: string;
  roomTypes: Array<{
    id: string;
    name: string;
    baseRate: number;
    topUpPerNight: number;
  }>;
}

export interface ApiPassCatalog {
  enabled: boolean;
  plans: ApiPassPlan[];
  stays: ApiPassStay[];
  foodDiscountAt?: string;
  returnNightsHoursBefore?: number;
  blackouts?: string[];
  terms: string[];
  faqs: Array<{ q: string; a: string }>;
}

export interface ApiUserPass {
  passId: string;
  passNumber: string | null;
  state: string;
  usable: boolean;
  planCode?: string;
  name: string;
  nightsTotal: number;
  nightsLeft: number;
  nightsUsed?: number;
  validFrom?: string | null;
  validUntil: string | null;
  daysLeft?: number;
  foodDiscountPercent?: number;
  price?: {
    price: number;
    gstPercent: number;
    gst: number;
    total: number;
  };
  payment?: {
    status: string;
    amount: number;
    lastError?: string | null;
  };
  redemptions?: Array<{
    bookingId?: string;
    propertyName?: string;
    checkIn?: string;
    checkOut?: string;
    nights?: number;
    status?: string;
  }>;
}

export interface AuthUser {
  name: string;
  email: string;
  phoneNumber: string;
}

export const SLIDES: Array<{
  img: string;
  name: string;
  place: string;
  slug: string;
  pos: string;
}> = [
  {
    img: "/assets/eebe9fc0bd88072366bead27cfb2b0d3.jpg",
    name: "One More Sunset by Fracspace",
    place: "Goa",
    slug: "dreamscape",
    pos: "center 48%",
  },
  {
    img: "/assets/9a11f2ff7bfd0ecc901f7c1c76e0a6ea.jpg",
    name: "Hilltop By Fracspace",
    place: "Munnar, Kerala",
    slug: "hilltop-by-fracspace",
    pos: "center 55%",
  },
  {
    img: "/assets/86b40ffd830cf6ffca5864c1d204500e.jpg",
    name: "Dreamscape",
    place: "Hyderabad",
    slug: "dreamscape",
    pos: "center 35%",
  },
  {
    img: "/assets/ccb73aaebb3a9c4a659f36bf2bca06b3.jpg",
    name: "Fracspace Abode",
    place: "Amangal, Hyderabad",
    slug: "fracspace-abode",
    pos: "center 58%",
  },
  {
    img: "/assets/avtaravida/DSC08420.webp",
    name: "Avtara Vida",
    place: "Calangute, Goa",
    slug: "avtara-vida",
    pos: "center 45%",
  },
];

export function inr(n: number): string {
  return "₹" + Math.round(Number(n)).toLocaleString("en-IN");
}

export function iso(d: Date): string {
  const z = (x: number) => String(x).padStart(2, "0");
  return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
}

export function nice(isoStr: string): string {
  return new Date(isoStr + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function addDays(isoStr: string, n: number): string {
  const d = new Date(isoStr + "T00:00:00");
  d.setDate(d.getDate() + n);
  return iso(d);
}

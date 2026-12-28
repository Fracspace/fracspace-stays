export type HotelId = "goa" | "munnar" | "banjara" | "ou" | "abode" | "avtara";
export type PassId = "escape" | "unwind" | "retreat";
export type ViewId =
  | "home"
  | "hotel"
  | "passes"
  | "account"
  | "terms"
  | "privacy"
  | "cancellation";
export type ModalId = null | "auth" | "buy" | "cal" | "roompay";

export interface RoomType {
  id: string;
  name: string;
  cat: "any" | null;
  rate: number;
  upgrade?: number;
  passNote?: string;
  desc: string;
  prefix: string;
  start: number;
  count: number;
}

export interface PropertyDetail {
  id: string;
  slug?: string;
  name?: string;
  location?: string;
  city?: string;
  address?: string;
  description?: string;
  checkInLabel?: string;
  checkOutLabel?: string;
  fromPrice?: number;
  bookingRules?: {
    minNights?: number;
    maxNights?: number;
    maxRoomsPerBooking?: number;
    maxAdvanceDays?: number;
  };
  amenities?: Array<{ label: string; icon?: string }>;
  gallery?: Array<{ url: string }>;
  roomTypes?: Array<{
    id?: string;
    name: string;
    spec?: string | null;
    sizeSqft?: number | null;
    bedType?: string | null;
    description?: string | null;
    baseRate?: number | null;
    maxAdults?: number;
    maxChildren?: number;
    amenities?: Array<{ label: string }>;
  }>;
  reviews?: Array<{
    id: string;
    name: string;
    rating: number;
    quote: string;
    date?: string;
  }>;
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
  nearbyPlaces?: Array<{
    id: string;
    name: string;
    distanceKm?: number | null;
    driveMinutes?: number | null;
    image?: string | null;
    description?: string | null;
  }>;
  videoTour?: {
    url: string;
    thumbnail?: string | null;
    durationSec?: number | null;
  } | null;
  contact?: {
    phone?: string | null;
    whatsapp?: string | null;
  } | null;
  coordinates?: {
    lat: number;
    lng: number;
  } | null;
  mapUrl?: string | null;
}

export interface Hotel {
  apiId?: string;
  city: string;
  name: string;
  kind: string;
  noun: string;
  place: string;
  passNote?: string;
  address?: string;
  about: string;
  highlights: string[];
  rooms: RoomType[];
}

export interface PassPlan {
  id: PassId;
  name: string;
  nights: number;
  days: number;
  price: number;
  total: number;
  perNight: number;
  validity: string;
  months: number;
  food: string;
  combos: Array<Record<string, number>>;
}

export interface Booking {
  id: number;
  hotelId: HotelId;
  roomName: string;
  cat: "any" | null;
  unit: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  via: "pass" | "pay";
}

export interface Account {
  name: string;
  email: string;
  phone: string;
}

export interface ActivePass {
  passId: PassId;
  comboIdx: number;
  left: Record<string, number>;
  until: string;
}

export const CAT: Record<string, string> = {
  any: "Fracspace hotels (except Abode-I)",
};

export const CAT_HOTEL: Record<string, HotelId> = { any: "goa" };
export const CAT_ROOM: Record<string, string> = { any: "cottage" };

export const HOTELS: Record<HotelId, Hotel> = {
  goa: {
    city: "Goa",
    name: "One More Sunset by Fracspace",
    kind: "Resort · Goa",
    noun: "resort",
    place: "Goa · [AREA / ADDRESS]",
    about:
      "Wood-panelled cottages set around a pool under the coconut palms, with an in-house restaurant. [ONE LINE ON THE AREA AND HOW FAR THE BEACH IS]",
    highlights: [
      "Swimming pool among the coconut palms",
      "In-house restaurant",
      "Air-conditioned, wood-panelled cottages",
      "[AMENITY]",
    ],
    rooms: [
      {
        id: "cottage",
        name: "Cottage",
        cat: "any",
        rate: 7999,
        desc: "Air-conditioned · [BED TYPE · SLEEPS]",
        prefix: "C",
        start: 1,
        count: 8,
      },
    ],
  },
  munnar: {
    apiId: "6ae46d54639f102b30cdc1d4",
    city: "Munnar",
    name: "Hilltop Munnar",
    kind: "Resort · Kerala",
    noun: "resort",
    place: "Munnar, Kerala · [ADDRESS]",
    about:
      "Wooden cottages raised on stilts along a rocky hillside, linked by walkways and stairs through the gardens. Each has its own balcony, and the higher ones look out over the valley. [ONE LINE ON WHAT GUESTS DO NEARBY]",
    highlights: [
      "Wooden cottages on stilts with private balconies",
      "Valley views from the upper cottages",
      "Landscaped gardens and walkways",
      "In-house restaurant, 15–20% off for pass holders",
    ],
    rooms: [
      {
        id: "cottage",
        name: "Cottage",
        cat: "any",
        rate: 5249,
        desc: "[BED TYPE · SLEEPS · VIEW]",
        prefix: "C",
        start: 1,
        count: 8,
      },
    ],
  },
  banjara: {
    apiId: "6ae46d54639f102b30cdc1e5",
    city: "Hyderabad",
    name: "Dreamscape Banjara Hills",
    kind: "Hotel · Hyderabad",
    noun: "hotel",
    place: "Banjara Hills, Hyderabad · [ADDRESS]",
    about:
      "A boutique city hotel in Banjara Hills with Deluxe, Luxury and Suite rooms. Rooms have wooden floors, lit feature walls behind the bed and stone-finish en-suite bathrooms, and some open onto a private balcony. [ONE LINE ON WHAT IS NEARBY]",
    highlights: [
      "Deluxe, Luxury and Suite rooms",
      "Private balconies in some rooms",
      "En-suite bathrooms with hairdryer and toiletries",
      "TV, kettle and in-room phone",
    ],
    rooms: [
      {
        id: "deluxe",
        name: "Deluxe Room",
        cat: "any",
        rate: 5000,
        desc: "[BED TYPE · SLEEPS · SIZE]",
        prefix: "",
        start: 101,
        count: 10,
      },
      {
        id: "luxury",
        name: "Luxury Room",
        cat: "any",
        rate: 6000,
        desc: "[BED TYPE · SLEEPS · SIZE]",
        prefix: "",
        start: 201,
        count: 6,
      },
      {
        id: "suite",
        name: "Suite",
        cat: "any",
        upgrade: 1500,
        rate: 7000,
        desc: "[BED TYPE · SLEEPS · SIZE]",
        prefix: "",
        start: 301,
        count: 2,
      },
    ],
  },
  ou: {
    apiId: "6ae46d54639f102b30cdc1ef",
    city: "Hyderabad",
    name: "Dreamscape OU Colony",
    kind: "Hotel · Hyderabad",
    noun: "hotel",
    place: "OU Colony, Hyderabad · [ADDRESS]",
    about:
      "A modern city hotel in OU Colony, Hyderabad. Rooms are air-conditioned, with marble floors, upholstered headboards and full-length curtains, and there is a reception lounge on arrival. [ONE LINE ON WHAT IS NEARBY]",
    highlights: [
      "Air-conditioned rooms with marble floors",
      "TV, kettle and in-room phone",
      "Open clothes rail and drawers",
      "Reception lounge",
    ],
    rooms: [
      {
        id: "room",
        name: "[ROOM TYPE]",
        cat: "any",
        rate: 4500,
        desc: "[BED TYPE · SLEEPS · SIZE]",
        prefix: "",
        start: 101,
        count: 8,
      },
    ],
  },
  abode: {
    apiId: "6ae46d54639f102b30cdc1dc",
    city: "Hyderabad",
    name: "Fracspace Abode-I",
    kind: "Retreat · Hyderabad",
    noun: "retreat",
    place: "Ananta One, NH 765, Amangal, Telangana",
    passNote: "Stay passes can't be used at Abode-I",
    address: "Ananta One, NH 765, Amangal 509321, Telangana, India",
    about:
      "Red-tiled cottages set around a swimming pool, with a party lawn, a pool table and a play area for the kids. Rooms have herringbone wooden floors, panelled walls and sheer-curtained glass doors that open onto the poolside. [ONE LINE ON HOW FAR IT IS FROM HYDERABAD]",
    highlights: ["Swimming pool", "Party lawn", "Pool table", "Kids' play area"],
    rooms: [
      {
        id: "cottage",
        name: "Cottage",
        cat: null,
        rate: 15000,
        desc: "One cottage by the pool · Air-conditioned · [BED TYPE · SLEEPS]",
        prefix: "A",
        start: 1,
        count: 2,
      },
      {
        id: "villa",
        name: "Entire villa",
        cat: null,
        rate: 25000,
        desc: "The whole property to yourselves: both cottages, pool, lawn and pool table · [SLEEPS]",
        prefix: "V",
        start: 1,
        count: 1,
      },
    ],
  },
  avtara: {
    apiId: "6ae46d54639f102b30cdc1f6",
    city: "Goa",
    name: "Avtara Vida",
    kind: "Apartments · Goa",
    noun: "property",
    place: "Calangute, Goa · [ADDRESS]",
    about:
      "1BHK apartments with a kitchen and balcony, around a courtyard pool near Calangute. [ONE LINE ON THE AREA AND HOW FAR THE BEACH IS]",
    highlights: [
      "1BHK apartments with private balconies",
      "Equipped kitchen",
      "Courtyard swimming pool",
      "Near Calangute, Goa",
    ],
    rooms: [
      {
        id: "1bhk",
        name: "1BHK Apartment",
        cat: "any",
        rate: 6000,
        desc: "Air-conditioned · Kitchen & balcony · [BED TYPE · SLEEPS]",
        prefix: "AV",
        start: 101,
        count: 8,
      },
    ],
  },
};

export const PASSES: PassPlan[] = [
  {
    id: "escape",
    name: "Escape Pass",
    nights: 3,
    days: 4,
    price: 10099,
    total: Math.round(10099 * 1.05),
    perNight: Math.round(10099 / 3),
    validity: "6 months",
    months: 6,
    food: "15%",
    combos: [{ any: 3 }],
  },
  {
    id: "unwind",
    name: "Unwind Pass",
    nights: 5,
    days: 6,
    price: 15499,
    total: Math.round(15499 * 1.05),
    perNight: Math.round(15499 / 5),
    validity: "9 months",
    months: 9,
    food: "20%",
    combos: [{ any: 5 }],
  },
  {
    id: "retreat",
    name: "Retreat Pass",
    nights: 7,
    days: 8,
    price: 19999,
    total: Math.round(19999 * 1.05),
    perNight: Math.round(19999 / 7),
    validity: "12 months",
    months: 12,
    food: "20%",
    combos: [{ any: 7 }],
  },
];

export const SLIDES: Array<{
  img: string;
  name: string;
  place: string;
  id: HotelId;
  pos: string;
}> = [
  {
    img: "/assets/eebe9fc0bd88072366bead27cfb2b0d3.jpg",
    name: "One More Sunset by Fracspace",
    place: "Goa",
    id: "goa",
    pos: "center 48%",
  },
  {
    img: "/assets/9a11f2ff7bfd0ecc901f7c1c76e0a6ea.jpg",
    name: "Hilltop Munnar",
    place: "Munnar, Kerala",
    id: "munnar",
    pos: "center 55%",
  },
  {
    img: "/assets/86b40ffd830cf6ffca5864c1d204500e.jpg",
    name: "Dreamscape Banjara Hills",
    place: "Hyderabad",
    id: "banjara",
    pos: "center 35%",
  },
  {
    img: "/assets/ccb73aaebb3a9c4a659f36bf2bca06b3.jpg",
    name: "Fracspace Abode-I",
    place: "Amangal, Hyderabad",
    id: "abode",
    pos: "center 58%",
  },
  {
    img: "/assets/e70e4c6e1030a4c35f63ecc3442b9ff4.jpg",
    name: "Hilltop Munnar",
    place: "Munnar, Kerala",
    id: "munnar",
    pos: "center 40%",
  },
  {
    img: "/assets/61b3609f4f9d5261b553dc4e0198a5a8.jpg",
    name: "Dreamscape Banjara Hills",
    place: "Hyderabad",
    id: "banjara",
    pos: "center",
  },
  {
    img: "/assets/avtaravida/DSC08420.webp",
    name: "Avtara Vida",
    place: "Calangute, Goa",
    id: "avtara",
    pos: "center 45%",
  },
];

export function inr(n: number): string {
  return "₹" + Number(n).toLocaleString("en-IN");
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

export function addMonths(m: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + m);
  return iso(d);
}

export function comboLabel(c: Record<string, number>): string {
  return Object.keys(c)
    .map(
      (k) =>
        c[k] +
        (c[k] === 1 ? " night" : " nights") +
        " at One More Sunset, Hilltop Munnar or the Dreamscape hotels"
    )
    .join(" + ");
}

export function isRoomBusy(
  bookings: Booking[],
  hotelId: HotelId,
  unit: string,
  checkIn: string,
  nights: number
): boolean {
  for (let i = 0; i < nights; i++) {
    const s = addDays(checkIn, i) + hotelId + unit;
    let h = 0;
    for (let j = 0; j < s.length; j++) {
      h = (h * 31 + s.charCodeAt(j)) >>> 0;
    }
    if (h % 4 === 0) return true;
  }
  const end = addDays(checkIn, nights);
  return bookings.some(
    (b) =>
      b.hotelId === hotelId &&
      b.unit === unit &&
      b.checkIn < end &&
      checkIn < b.checkOut
  );
}

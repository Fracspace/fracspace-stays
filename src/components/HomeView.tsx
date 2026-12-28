"use client";

import React, { useState } from "react";
import { useStays } from "@/context/StaysContext";
import { HotelId, PASSES, SLIDES, inr } from "@/data/stays";
import {
  ArrowRightIcon,
  FracspaceSeal,
  PlaneIcon,
  TravelDoodle,
} from "@/components/Icons";

interface PropertyCardData {
  id: HotelId;
  apiId?: string;
  city: "Goa" | "Munnar" | "Hyderabad";
  locationLabel: string;
  badge: string;
  toCode: string;
  title: string;
  tagline: string;
  classLabel: string;
  flightCode: string;
  fareLabel: string;
  photo: string;
  photoAlt: string;
  photoPlace: string;
  stampPlace: string;
  photoRight?: boolean;
  stampIcon: "palm" | "mountain" | "city";
  amenities: Array<{ label: string; icon: React.ReactNode }>;
}

const PROPERTY_CARDS: PropertyCardData[] = [
  {
    id: "goa",
    city: "Goa",
    locationLabel: "Goa",
    badge: "New in Goa",
    toCode: "GOA",
    title: "One More Sunset",
    tagline:
      "Wooden cottages set around a pool under the coconut palms, with an in-house restaurant.",
    classLabel: "Cottage",
    flightCode: "FS-OMS",
    fareLabel: "₹7,999",
    photo: "/assets/162a4d63ac10acef853a5c2f43efdeeb.jpg",
    photoAlt: "Pool and cottages at One More Sunset, Goa",
    photoPlace: "Goa",
    stampPlace: "Goa",
    stampIcon: "palm",
    amenities: [
      {
        label: "Pool",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
            <path d="M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8" />
          </svg>
        ),
      },
      {
        label: "Restaurant",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8M3 3v8a2 2 0 0 0 2 2h2" />
            <path d="M17 21V3c-2 1-3 4-3 8h3" />
          </svg>
        ),
      },
      {
        label: "Cottages",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 11l9-7 9 7" />
            <path d="M5 10v10h14V10" />
            <path d="M10 20v-6h4v6" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "munnar",
    apiId: "6ae46d54639f102b30cdc1d4",
    city: "Munnar",
    locationLabel: "Munnar, Kerala",
    badge: "Pass nights accepted",
    toCode: "MNR",
    title: "Hilltop Munnar",
    tagline:
      "Wooden cottages on stilts up a rocky hillside, linked by garden walkways, with views over the valley.",
    classLabel: "Cottage",
    flightCode: "FS-HTM",
    fareLabel: "₹5,249",
    photo: "/assets/9ec4d89f65003e1940d40bec217bc117.jpg",
    photoAlt: "Walkway up to the cottages at Hilltop Munnar",
    photoPlace: "Munnar",
    stampPlace: "Munnar",
    photoRight: true,
    stampIcon: "mountain",
    amenities: [
      {
        label: "On stilts",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10l8-6 8 6" />
            <path d="M6 9v5h12V9" />
            <path d="M8 14v7M16 14v7M8 18l8-3" />
          </svg>
        ),
      },
      {
        label: "Valley views",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 20l7-12 4 6 3-4 6 10z" />
            <circle cx="17" cy="5" r="2" />
          </svg>
        ),
      },
      {
        label: "Restaurant",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8M3 3v8a2 2 0 0 0 2 2h2" />
            <path d="M17 21V3c-2 1-3 4-3 8h3" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "banjara",
    apiId: "6ae46d54639f102b30cdc1e5",
    city: "Hyderabad",
    locationLabel: "Banjara Hills, Hyderabad",
    badge: "Pass nights accepted",
    toCode: "HYD",
    title: "Dreamscape Banjara Hills",
    tagline:
      "A boutique city hotel with wood-floored rooms, lit feature walls and private balconies in some rooms.",
    classLabel: "Deluxe · Luxury · Suite",
    flightCode: "FS-DBH",
    fareLabel: "from ₹5,000",
    photo: "/assets/61b3609f4f9d5261b553dc4e0198a5a8.jpg",
    photoAlt: "Room with balcony doors at Dreamscape Banjara Hills",
    photoPlace: "Hyderabad",
    stampPlace: "Hyderabad",
    stampIcon: "city",
    amenities: [
      {
        label: "Deluxe & luxury",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M3 18v2M21 18v2" />
            <path d="M7 9V7h4v2M13 9V7h4v2" />
          </svg>
        ),
      },
      {
        label: "Suites",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" />
            <path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z" />
          </svg>
        ),
      },
      {
        label: "Balconies",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 3h16v8H4z" />
            <path d="M12 3v8" />
            <path d="M3 14h18M5 14v7M9 14v7M13 14v7M17 14v7M3 21h18" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "ou",
    apiId: "6ae46d54639f102b30cdc1ef",
    city: "Hyderabad",
    locationLabel: "OU Colony, Hyderabad",
    badge: "Pass nights accepted",
    toCode: "HYD",
    title: "Dreamscape OU Colony",
    tagline:
      "Modern, air-conditioned rooms with marble floors and a reception lounge, in OU Colony.",
    classLabel: "Room",
    flightCode: "FS-DOU",
    fareLabel: "₹4,500",
    photo: "/assets/dd4ff0793b8aa5ae80f196673c02fca3.jpg",
    photoAlt: "Room at Dreamscape OU Colony",
    photoPlace: "Hyderabad",
    stampPlace: "Hyderabad",
    photoRight: true,
    stampIcon: "city",
    amenities: [
      {
        label: "Air-con",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2v20M4.9 7l14.2 10M4.9 17L19.1 7" />
          </svg>
        ),
      },
      {
        label: "Marble floors",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" />
            <path d="M3 12h18M12 3v18" />
          </svg>
        ),
      },
      {
        label: "Lounge",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 21h18" />
            <path d="M5 21V10h14v11" />
            <path d="M9 14h6M12 10V6M8 6h8" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "abode",
    apiId: "6ae46d54639f102b30cdc1dc",
    city: "Hyderabad",
    locationLabel: "Amangal, Hyderabad",
    badge: "New in Hyderabad",
    toCode: "HYD",
    title: "Fracspace Abode-I",
    tagline:
      "Red-tiled cottages around a swimming pool outside Hyderabad, with a party lawn, a pool table and a play area for kids.",
    classLabel: "Cottage · Villa",
    flightCode: "FS-AB1",
    fareLabel: "from ₹15,000",
    photo: "/assets/ccb73aaebb3a9c4a659f36bf2bca06b3.jpg",
    photoAlt: "Fracspace Abode-I cottage lit at dusk, with chairs by the pool",
    photoPlace: "Amangal",
    stampPlace: "Amangal",
    stampIcon: "city",
    amenities: [
      {
        label: "Swimming pool",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 19c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
            <path d="M8 15V6a2 2 0 0 1 4 0M14 15V6a2 2 0 0 1 4 0M8 9h6M8 12h6" />
          </svg>
        ),
      },
      {
        label: "Party lawn",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 20h18" />
            <path d="M6 20c0-3 1-5 2-6M10 20c0-4 1-7 3-9M15 20c0-3 1-5 2-6" />
            <path d="M18 4v3M16.5 5.5h3" />
          </svg>
        ),
      },
      {
        label: "Pool table",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="6" width="18" height="12" rx="2" />
            <circle cx="9" cy="12" r="1.6" />
            <circle cx="14" cy="11" r="1.6" />
            <path d="M17 16l4 4" />
          </svg>
        ),
      },
      {
        label: "Kids' play area",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 21V4h16v17" />
            <path d="M9 4v9M15 4v9M8 13h8" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "avtara",
    apiId: "6ae46d54639f102b30cdc1f6",
    city: "Goa",
    locationLabel: "Calangute, Goa",
    badge: "Pass nights accepted",
    toCode: "GOA",
    title: "Avtara Vida",
    tagline:
      "1BHK apartments with a kitchen and balcony, around a courtyard pool near Calangute.",
    classLabel: "1BHK",
    flightCode: "FS-AVV",
    fareLabel: "from ₹6,000",
    photo: "/assets/avtaravida/DSC08420.webp",
    photoAlt: "Courtyard swimming pool and apartments at Avtara Vida, Calangute",
    photoPlace: "Calangute",
    stampPlace: "Calangute",
    photoRight: true,
    stampIcon: "palm",
    amenities: [
      {
        label: "Swimming pool",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
            <path d="M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8" />
          </svg>
        ),
      },
      {
        label: "Kitchen",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12h16" />
            <path d="M6 12a6 6 0 0 0 12 0" />
            <path d="M9 18h6M10 6v2M14 6v2" />
          </svg>
        ),
      },
      {
        label: "Balcony",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 3h16v8H4z" />
            <path d="M12 3v8" />
            <path d="M3 14h18M5 14v7M9 14v7M13 14v7M17 14v7M3 21h18" />
          </svg>
        ),
      },
    ],
  },
];

function StampIcon({ kind }: { kind: "palm" | "mountain" | "city" }) {
  if (kind === "palm") {
    return (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22c0-6 1-10 3-13" />
        <path d="M15 9c-3-2-7-1-9 1M15 9c-1-3-4-5-7-4M15 9c1-3 4-4 7-3M15 9c3 0 5 2 6 4" />
      </svg>
    );
  }
  if (kind === "mountain") {
    return (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 20l7-12 4 6 3-4 6 10z" />
        <circle cx="17" cy="5" r="2" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21V10l5-3v14M8 21V4h7v17M15 21V11h6v10" />
      <path d="M1 21h22" />
    </svg>
  );
}

export function HomeView() {
  const [cityFilter, setCityFilter] = useState<
    "all" | "Goa" | "Munnar" | "Hyderabad"
  >("all");
  const filteredCards =
    cityFilter === "all"
      ? PROPERTY_CARDS
      : PROPERTY_CARDS.filter((c) => c.city === cityFilter);
  const filterTabs: Array<{
    key: "all" | "Goa" | "Munnar" | "Hyderabad";
    label: string;
    count: number;
  }> = [
      { key: "all", label: "All stays", count: PROPERTY_CARDS.length },
      {
        key: "Goa",
        label: "Goa",
        count: PROPERTY_CARDS.filter((c) => c.city === "Goa").length,
      },
      {
        key: "Munnar",
        label: "Munnar",
        count: PROPERTY_CARDS.filter((c) => c.city === "Munnar").length,
      },
      {
        key: "Hyderabad",
        label: "Hyderabad",
        count: PROPERTY_CARDS.filter((c) => c.city === "Hyderabad").length,
      },
    ];
  const {
    qHotel,
    setQHotel,
    checkIn,
    checkOut,
    guests,
    guestsDown,
    guestsUp,
    openCal,
    openHotel,
    goPasses,
    slide,
    prevSlide,
    paused,
    goSlide,
    togglePause,
    reduceMotion,
  } = useStays();

  const cur = slide % SLIDES.length;
  const pad2 = (n: number) => String(n).padStart(2, "0");
  const dayOf = (isoStr: string) =>
    isoStr ? pad2(new Date(isoStr + "T00:00:00").getDate()) : "--";
  const monOf = (isoStr: string) =>
    isoStr
      ? "/ " +
      new Date(isoStr + "T00:00:00").toLocaleDateString("en-IN", {
        month: "short",
      })
      : "Add date";

  return (
    <main>
      {/* HERO SLIDESHOW */}
      <section
        aria-roledescription="carousel"
        aria-label="Our properties"
        style={{
          position: "relative",
          minHeight: 760,
          color: "#FFFFFF",
          overflow: "hidden",
          background: "#3B2A20",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {SLIDES.map((sl, i) => {
          let zIndex = 0;
          let clipPath = "inset(0 100% 0 0)";
          let transform = `scale(${reduceMotion ? 1 : 1.08})`;
          let transition = "none";

          if (i === cur) {
            zIndex = 2;
            clipPath = "inset(0 0 0 0)";
            transform = "scale(1)";
            transition = reduceMotion
              ? "none"
              : "clip-path 1.4s cubic-bezier(0.77, 0, 0.18, 1), transform 7s ease-out";
          } else if (i === prevSlide) {
            zIndex = 1;
            clipPath = "inset(0 0 0 0)";
            transform = "scale(1)";
          }

          return (
            <img
              key={`${sl.id}-${i}`}
              src={sl.img}
              alt=""
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: sl.pos,
                zIndex,
                clipPath,
                transform,
                transition,
              }}
            />
          );
        })}

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            background: "rgba(30, 20, 14, 0.36)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 4,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "150px 24px 44px",
          }}
        >
          <p
            className="track"
            style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: "0.5em",
              color: "#F7EEE6",
            }}
          >
            Goa · Munnar · Hyderabad
          </p>
          <h1
            style={{
              margin: "22px 0 0",
              fontFamily: "var(--font-montserrat)",
              fontWeight: 300,
              fontSize: "clamp(42px, 6vw, 84px)",
              lineHeight: 1.05,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textShadow: "0 2px 30px rgba(0, 0, 0, 0.25)",
            }}
          >
            Fracspace Stays
          </h1>
          <p
            className="ital"
            style={{
              margin: "26px 0 0",
              fontSize: "clamp(22px, 2.2vw, 30px)",
              color: "#F7EEE6",
            }}
          >
            Hillside cottages <span aria-hidden="true">&nbsp;·&nbsp;</span>{" "}
            Poolside retreats <span aria-hidden="true">&nbsp;·&nbsp;</span>{" "}
            City hotels
          </p>
          <a
            href="#properties"
            className="pill"
            style={{
              marginTop: 38,
              border: "1.5px solid rgba(255, 255, 255, 0.85)",
              color: "#FFFFFF",
            }}
          >
            Discover our stays <ArrowRightIcon color="#FFFFFF" />
          </a>
        </div>

        {/* SEARCH BAR */}
        <div
          style={{
            position: "relative",
            zIndex: 4,
            width: "100%",
            maxWidth: 1120,
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "stretch",
              borderRadius: 20,
              background: "rgba(40, 26, 18, 0.66)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
            }}
          >
            <label
              className="bfield"
              style={{
                flex: "1.4 1 220px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 8,
                padding: "18px 24px",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#E2C9B6",
              }}
            >
              Where
              <select
                onChange={(e) => setQHotel(e.target.value as HotelId)}
                value={qHotel}
                style={{
                  minHeight: 44,
                  padding: 0,
                  border: "none",
                  background: "transparent",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-montserrat)",
                  fontSize: 18,
                  fontWeight: 500,
                  letterSpacing: 0,
                  textTransform: "none",
                  cursor: "pointer",
                }}
              >
                <option value="goa" style={{ color: "#3A2A21" }}>
                  One More Sunset · Goa
                </option>
                <option value="munnar" style={{ color: "#3A2A21" }}>
                  Hilltop Munnar
                </option>
                <option value="banjara" style={{ color: "#3A2A21" }}>
                  Dreamscape Banjara Hills
                </option>
                <option value="ou" style={{ color: "#3A2A21" }}>
                  Dreamscape OU Colony
                </option>
                <option value="abode" style={{ color: "#3A2A21" }}>
                  Fracspace Abode-I
                </option>
                <option value="avtara" style={{ color: "#3A2A21" }}>
                  Avtara Vida · Goa
                </option>
              </select>
            </label>

            <button
              type="button"
              className="bfield"
              onClick={() => openCal("in")}
              style={{
                position: "relative",
                border: "none",
                background: "none",
                fontFamily: "inherit",
                textAlign: "left",
                flex: "1 1 150px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 4,
                padding: "18px 24px",
                borderLeft: "1px solid rgba(255, 255, 255, 0.14)",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#E2C9B6",
                cursor: "pointer",
              }}
            >
              Check-in
              <span
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  textTransform: "none",
                  letterSpacing: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: 44,
                    fontWeight: 300,
                    lineHeight: 1,
                    color: "#FFFFFF",
                  }}
                >
                  {dayOf(checkIn)}
                </span>
                <span
                  style={{ fontSize: 15, fontWeight: 500, color: "#EBD7C8" }}
                >
                  {monOf(checkIn)}
                </span>
              </span>
            </button>

            <button
              type="button"
              className="bfield"
              onClick={() => openCal("out")}
              style={{
                position: "relative",
                border: "none",
                background: "none",
                fontFamily: "inherit",
                textAlign: "left",
                flex: "1 1 150px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 4,
                padding: "18px 24px",
                borderLeft: "1px solid rgba(255, 255, 255, 0.14)",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#E2C9B6",
                cursor: "pointer",
              }}
            >
              Check-out
              <span
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  textTransform: "none",
                  letterSpacing: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: 44,
                    fontWeight: 300,
                    lineHeight: 1,
                    color: "#FFFFFF",
                  }}
                >
                  {dayOf(checkOut)}
                </span>
                <span
                  style={{ fontSize: 15, fontWeight: 500, color: "#EBD7C8" }}
                >
                  {monOf(checkOut)}
                </span>
              </span>
            </button>

            <div
              style={{
                flex: "1 1 170px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 4,
                padding: "18px 24px",
                borderLeft: "1px solid rgba(255, 255, 255, 0.14)",
              }}
            >
              <span
                id="guests-label"
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#E2C9B6",
                }}
              >
                Guests
              </span>
              <div
                role="group"
                aria-labelledby="guests-label"
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                <button
                  type="button"
                  aria-label="Fewer guests"
                  onClick={guestsDown}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 999,
                    border: "1px solid rgba(255, 255, 255, 0.35)",
                    background: "none",
                    color: "#FFFFFF",
                    fontSize: 22,
                    lineHeight: 1,
                    cursor: "pointer",
                  }}
                >
                  −
                </button>
                <span
                  aria-live="polite"
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: 44,
                    fontWeight: 300,
                    lineHeight: 1,
                    minWidth: 56,
                    textAlign: "center",
                  }}
                >
                  {pad2(guests)}
                </span>
                <button
                  type="button"
                  aria-label="More guests"
                  onClick={guestsUp}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 999,
                    border: "1px solid rgba(255, 255, 255, 0.35)",
                    background: "none",
                    color: "#FFFFFF",
                    fontSize: 22,
                    lineHeight: 1,
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div
              style={{
                flex: "1 1 200px",
                display: "flex",
                alignItems: "center",
                padding: "18px 20px",
              }}
            >
              <button
                type="button"
                onClick={() => openHotel(qHotel)}
                style={{
                  width: "100%",
                  minHeight: 56,
                  padding: "0 22px",
                  borderRadius: 999,
                  border: "1.5px solid #F3DCCB",
                  background: "#F3DCCB",
                  color: "#3B2A20",
                  fontWeight: 600,
                  fontSize: "13.5px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Check availability
              </button>
            </div>
          </div>
        </div>

        {/* SLIDE CONTROLS */}
        <div
          style={{
            position: "relative",
            zIndex: 4,
            width: "100%",
            maxWidth: 1120,
            margin: "0 auto",
            padding: "22px 24px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div
            aria-live="polite"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "#EBD7C8",
              }}
            >
              {pad2(cur + 1)} / {pad2(SLIDES.length)}
            </span>
            <span
              style={{
                width: 28,
                height: 1,
                background: "rgba(255, 255, 255, 0.5)",
              }}
            />
            <span style={{ fontSize: 15 }}>
              <strong style={{ fontWeight: 600 }}>{SLIDES[cur].name}</strong>{" "}
              <span style={{ color: "#EBD7C8" }}>· {SLIDES[cur].place}</span>
            </span>
            <button
              type="button"
              onClick={() => openHotel(SLIDES[cur].id)}
              style={{
                minHeight: 44,
                padding: "0 4px",
                border: "none",
                background: "none",
                color: "#F3DCCB",
                fontWeight: 600,
                cursor: "pointer",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              View property →
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {SLIDES.map((sl, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show photo ${i + 1} of ${SLIDES.length}: ${sl.name}`}
                aria-current={i === cur ? "true" : "false"}
                onClick={() => goSlide(i)}
                style={{
                  width: 32,
                  height: 44,
                  border: "none",
                  background: "none",
                  padding: 0,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    display: "block",
                    height: 3,
                    borderRadius: 3,
                    transition: "width 0.3s",
                    width: i === cur ? 26 : 10,
                    background:
                      i === cur ? "#FFFFFF" : "rgba(255, 255, 255, 0.45)",
                  }}
                />
              </button>
            ))}

            <button
              type="button"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={togglePause}
              style={{
                marginLeft: 8,
                width: 44,
                height: 44,
                borderRadius: 999,
                border: "1px solid rgba(255, 255, 255, 0.35)",
                background: "none",
                color: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {paused ? (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M3 1.5v11l9-5.5z" fill="#FFFFFF" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <rect x="2.5" y="1.5" width="3" height="11" fill="#FFFFFF" />
                  <rect x="8.5" y="1.5" width="3" height="11" fill="#FFFFFF" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </section>

      <TravelDoodle />

      {/* EXPERIENCE: STAY PASS CARD */}
      <section style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <div
          className="ticket"
          style={{
            display: "flex",
            flexWrap: "wrap",
            background: "#FBF5F0",
            borderRadius: 26,
            boxShadow: "0 20px 50px rgba(60, 38, 24, 0.12)",
            position: "relative",
          }}
        >
          <div style={{ flex: "1 1 440px", minWidth: 0, padding: 14, position: "relative" }}>
            <div
              className="xpimg"
              style={{
                position: "relative",
                height: "100%",
                minHeight: 480,
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <img
                src="/assets/e9014d1ffd6b5224de8f4d0c6fd44d46.jpg"
                alt="Cottage balcony at Hilltop Munnar looking out over the valley and hills"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 35%",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  bottom: 18,
                  padding: "10px 16px",
                  borderRadius: 12,
                  background: "rgba(40, 26, 18, 0.62)",
                  color: "#F7EEE6",
                  fontSize: 13,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Hilltop Munnar · Kerala
              </div>
            </div>
          </div>

          <div
            className="stub"
            style={{
              flex: "1.15 1 480px",
              minWidth: 0,
              padding: "44px clamp(24px, 4vw, 60px) 40px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    border: "1.5px solid #85654D",
                  }}
                  aria-hidden="true"
                />
                <span
                  className="track"
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.3em",
                    color: "#85654D",
                  }}
                >
                  Fracspace · Stay pass
                </span>
              </span>
              <span
                style={{
                  fontSize: 12,
                  letterSpacing: "0.16em",
                  color: "#A0806A",
                  marginRight: 76,
                }}
              >
                NO. FS-2026-001
              </span>
            </div>

            <p
              className="track"
              style={{
                margin: "30px 0 0",
                fontSize: "12.5px",
                fontWeight: 500,
                color: "#A0806A",
              }}
            >
              The experience
            </p>
            <h2
              style={{
                margin: "12px 0 0",
                fontFamily: "var(--font-montserrat)",
                fontWeight: 300,
                fontSize: "clamp(38px, 4vw, 58px)",
                lineHeight: 1.05,
                letterSpacing: "-0.015em",
                color: "#5A4031",
              }}
            >
              More than a stay
            </h2>
            <p
              className="ital"
              style={{
                margin: "16px 0 0",
                fontSize: 23,
                lineHeight: 1.42,
                color: "#6B4F3A",
                maxWidth: 520,
              }}
            >
              Five Fracspace properties across the hills, the coast and the city.
              Book a night, or buy your nights ahead and save.
            </p>

            <div
              style={{
                marginTop: 28,
                padding: "18px 20px 14px",
                border: "1px solid #EAD9CC",
                borderRadius: 16,
                background: "#F8EFE8",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <span
                  className="track"
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.24em",
                    color: "#85654D",
                  }}
                >
                  Your nights
                </span>
                <span style={{ fontSize: "12.5px", color: "#7A604F" }}>
                  Escape 3 · Unwind 5 · Retreat 7
                </span>
              </div>

              <div
                role="img"
                aria-label="A pass punch card: 3, 5 or 7 nights"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 6,
                  marginTop: 14,
                  flexWrap: "wrap",
                }}
              >
                {[1, 2, 3, 4, 5, 6, 7].map((num) => {
                  const filled = num <= 3;
                  const showNum = num === 3 || num === 5 || num === 7;
                  return (
                    <div
                      key={num}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span
                        className="punch"
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          ...(filled
                            ? { background: "#6B4F3A" }
                            : { border: "1.5px dashed #C9A68C" }),
                        }}
                      >
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          fill={filled ? "#FBF5F0" : "none"}
                          stroke={filled ? "none" : "#C29A7E"}
                          strokeWidth="1.4"
                        >
                          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
                        </svg>
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: showNum ? 600 : 400,
                          color: showNum ? "#85654D" : "transparent",
                        }}
                      >
                        {showNum ? num : "·"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 14,
                marginTop: 24,
              }}
            >
              <div>
                <div style={{ fontSize: "10.5px", letterSpacing: "0.22em", color: "#A0806A" }}>
                  VALID
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#5A4031", marginTop: 4 }}>
                  Up to 12 months
                </div>
              </div>
              <div>
                <div style={{ fontSize: "10.5px", letterSpacing: "0.22em", color: "#A0806A" }}>
                  FROM
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#5A4031", marginTop: 4 }}>
                  ₹2,857 a night
                </div>
              </div>
              <div>
                <div style={{ fontSize: "10.5px", letterSpacing: "0.22em", color: "#A0806A" }}>
                  MIN. STAY
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#5A4031", marginTop: 4 }}>
                  1 night
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 20,
                flexWrap: "wrap",
                marginTop: 30,
              }}
            >
              <div style={{ flex: "1 1 200px" }}>
                <div style={{ fontSize: "10.5px", letterSpacing: "0.22em", color: "#A0806A" }}>
                  PASS HOLDER
                </div>
                <div
                  className="ital"
                  style={{
                    fontSize: 26,
                    color: "#6B4F3A",
                    borderBottom: "1px solid #C9A68C",
                    padding: "2px 4px 4px",
                    maxWidth: 240,
                  }}
                >
                  You
                </div>
              </div>
              <button
                type="button"
                onClick={() => goPasses(false)}
                style={{
                  minHeight: 54,
                  padding: "0 28px",
                  borderRadius: 999,
                  border: "none",
                  background: "#6B4F3A",
                  color: "#FFFFFF",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                Get your pass <ArrowRightIcon color="#FFFFFF" />
              </button>
            </div>
          </div>

          <svg
            aria-hidden="true"
            className="float-stamp"
            width="124"
            height="124"
            viewBox="0 0 124 124"
            style={{
              position: "absolute",
              top: -58,
              right: -22,
              transform: "rotate(14deg)",
            }}
          >
            <circle cx="62" cy="62" r="56" fill="#F3DCCB" stroke="#85654D" strokeWidth="1.5" />
            <circle cx="62" cy="62" r="46" fill="none" stroke="#85654D" strokeWidth="1" strokeDasharray="2 4" />
            <text x="62" y="52" textAnchor="middle" fontFamily="var(--font-montserrat)" fontSize="10" letterSpacing="2.5" fill="#5A4031">
              ADMIT
            </text>
            <text x="62" y="70" textAnchor="middle" fontFamily="var(--font-montserrat)" fontSize="15" fontWeight="600" letterSpacing="1" fill="#5A4031">
              ONE STAY
            </text>
            <text x="62" y="86" textAnchor="middle" fontFamily="var(--font-montserrat)" fontSize="9" letterSpacing="2.5" fill="#85654D">
              FROM ₹2,857
            </text>
          </svg>
        </div>
      </section>

      {/* PROPERTIES */}
      <section id="properties" style={{ background: "#F8EFE8", padding: "120px 0 24px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px 56px", textAlign: "center" }}>
          <p className="track" style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "#85654D" }}>
            Our properties
          </p>
          <h2
            style={{
              margin: "20px 0 0",
              fontFamily: "var(--font-montserrat)",
              fontWeight: 300,
              fontSize: "clamp(36px, 4vw, 56px)",
              lineHeight: 1.08,
              color: "#5A4031",
            }}
          >
            Hills, coast &amp; city
          </h2>
          <p className="ital" style={{ margin: "16px auto 0", fontSize: 24, color: "#6B4F3A", maxWidth: 620 }}>
            Choose where to go, then pick your dates and your room.
          </p>

          <div
            role="tablist"
            aria-label="Filter properties by destination"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              marginTop: 34,
            }}
          >
            {filterTabs.map((tab) => {
              const active = cityFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCityFilter(tab.key)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    minHeight: 46,
                    padding: "6px 14px 6px 20px",
                    borderRadius: 999,
                    border: active ? "1px solid #6B4F3A" : "1px solid #D9C3B2",
                    background: active ? "#6B4F3A" : "#FBF5F0",
                    color: active ? "#FFFFFF" : "#5A4031",
                    fontSize: 15,
                    fontWeight: active ? 600 : 500,
                    cursor: "pointer",
                    transition: "background 0.2s, color 0.2s, border-color 0.2s",
                  }}
                >
                  <span>{tab.label}</span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minWidth: 26,
                      height: 26,
                      padding: "0 7px",
                      borderRadius: 999,
                      background: active ? "rgba(255, 255, 255, 0.2)" : "#F3DCCB",
                      color: active ? "#FFFFFF" : "#5A4031",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 0, maxWidth: 1320, margin: "0 auto" }}>
          {filteredCards.map((card, idx) => {
            const photoEl = (
              <div
                className="pphoto"
                style={{
                  flex: "0 1 400px",
                  minWidth: 260,
                  position: "relative",
                  padding: "26px 30px 40px",
                }}
              >
                <div
                  className="float-photo"
                  style={{
                    background: "#FFFFFF",
                    padding: "12px 12px 54px",
                    borderRadius: "220px 220px 12px 12px",
                    boxShadow: "0 18px 40px rgba(60, 38, 24, 0.16)",
                    transform: `rotate(${card.photoRight ? 2.2 : -2.2}deg)`,
                    animationDelay: `${idx * 0.45}s`,
                  }}
                >
                  <img
                    src={card.photo}
                    alt={card.photoAlt}
                    style={{
                      display: "block",
                      width: "100%",
                      aspectRatio: "4 / 5",
                      objectFit: "cover",
                      objectPosition: "center",
                      borderRadius: "210px 210px 6px 6px",
                    }}
                  />
                  <p className="ital" style={{ margin: "12px 0 0", textAlign: "center", fontSize: 22, color: "#6B4F3A" }}>
                    {card.photoPlace}
                  </p>
                </div>

                <div
                  className="float-stamp"
                  style={{
                    position: "absolute",
                    top: 6,
                    ...(card.photoRight ? { left: 0 } : { right: 0 }),
                    transform: `rotate(${card.photoRight ? -8 : 8}deg)`,
                    background: "#FBF5F0",
                    padding: 7,
                    boxShadow: "0 6px 16px rgba(60, 38, 24, 0.18)",
                    animationDelay: `${idx * 0.45 + 0.6}s`,
                  }}
                >
                  <div
                    style={{
                      border: "1.5px dashed #C29A7E",
                      width: 92,
                      padding: "10px 6px 8px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <StampIcon kind={card.stampIcon} />
                    <span
                      className="track"
                      style={{
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: "0.22em",
                        color: "#85654D",
                      }}
                    >
                      {card.stampPlace}
                    </span>
                    <span style={{ fontSize: 10, color: "#A0806A" }}>Est. 2026</span>
                  </div>
                </div>

                <FracspaceSeal
                  className="float-seal"
                  style={{
                    position: "absolute",
                    bottom: 8,
                    ...(card.photoRight ? { right: 4 } : { left: 4 }),
                    opacity: 0.9,
                    animationDelay: `${idx * 0.45 + 1.1}s`,
                  }}
                />
              </div>
            );

            const ticketEl = (
              <div
                className="ticket"
                style={{
                  flex: "1 1 520px",
                  minWidth: 0,
                  display: "flex",
                  flexWrap: "wrap",
                  background: "#FBF5F0",
                  borderRadius: 22,
                  boxShadow: "0 14px 40px rgba(60, 38, 24, 0.10)",
                }}
              >
                <div style={{ flex: "1 1 340px", minWidth: 0, padding: "30px 34px 32px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      className="track"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: "11.5px",
                        fontWeight: 600,
                        letterSpacing: "0.26em",
                        color: "#A0806A",
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#A0806A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 17h16M6 17a6 6 0 0 1 12 0M12 11V8M10 8h4M3 20h18" />
                      </svg>
                      Fracspace Stays
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        padding: "5px 12px",
                        borderRadius: 999,
                        background: "#F3DCCB",
                        color: "#5A4031",
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <h2
                    style={{
                      margin: "20px 0 0",
                      fontFamily: "var(--font-montserrat)",
                      fontWeight: 300,
                      fontSize: "clamp(30px, 3vw, 42px)",
                      lineHeight: 1.1,
                      color: "#5A4031",
                    }}
                  >
                    {card.title}
                  </h2>

                  <p
                    style={{
                      margin: "10px 0 0",
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                      fontSize: 14,
                      color: "#7A604F",
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#85654D"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 2a7 7 0 0 0-7 7c0 6 7 13 7 13s7-7 7-13a7 7 0 0 0-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    <span>{card.locationLabel}</span>
                  </p>

                  <p className="ital" style={{ margin: "14px 0 0", fontSize: 21, lineHeight: 1.45, color: "#6B4F3A" }}>
                    {card.tagline}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "14px 24px",
                      marginTop: 22,
                      paddingTop: 18,
                      borderTop: "1px solid #EAD9CC",
                    }}
                  >
                    {card.amenities.map((am) => (
                      <div key={am.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {am.icon}
                        <span style={{ fontSize: "13.5px", color: "#6B4F3A" }}>{am.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="stub"
                  style={{
                    flex: "0 1 230px",
                    minWidth: 210,
                    padding: "30px 28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 18,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <div style={{ fontSize: "10.5px", letterSpacing: "0.2em", color: "#A0806A" }}>ROOM TYPE</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#5A4031", marginTop: 4 }}>
                        {card.classLabel}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: "10.5px", letterSpacing: "0.2em", color: "#A0806A" }}>ROOM RATE</div>
                      <div
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          fontSize: 26,
                          fontWeight: 400,
                          color: "#5A4031",
                          marginTop: 4,
                        }}
                      >
                        {card.fareLabel}
                        <span style={{ fontFamily: "var(--font-poppins)", fontSize: 13, color: "#7A604F" }}>
                          {" "}
                          / night
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#7A604F" }}>
                    <svg
                      width="36"
                      height="16"
                      viewBox="0 0 40 16"
                      fill="none"
                      stroke="#85654D"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="8" cy="8" r="6" />
                      <circle cx="8" cy="8" r="2.2" />
                      <path d="M14 8h24M30 8v4M35 8v4" />
                    </svg>
                    <span className="ital" style={{ fontSize: 16 }}>
                      Your room awaits
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openHotel(card.id)}
                    style={{
                      minHeight: 50,
                      borderRadius: 999,
                      border: "none",
                      background: "#6B4F3A",
                      color: "#FFFFFF",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                    }}
                  >
                    Book a stay <ArrowRightIcon color="#FFFFFF" />
                  </button>
                </div>
              </div>
            );

            return (
              <React.Fragment key={card.id}>
                <article
                  className="pcard"
                  data-property-id={card.apiId}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "24px 40px",
                    padding: "0 24px",
                  }}
                >
                  {card.photoRight ? (
                    <>
                      {ticketEl}
                      {photoEl}
                    </>
                  ) : (
                    <>
                      {photoEl}
                      {ticketEl}
                    </>
                  )}
                </article>
                {idx < filteredCards.length - 1 && (
                  <div aria-hidden="true" style={{ padding: "4px 24px" }}>
                    <svg
                      viewBox="0 0 1320 120"
                      width="100%"
                      height="120"
                      preserveAspectRatio="none"
                      fill="none"
                      style={{ display: "block" }}
                    >
                      <path
                        d={
                          idx % 2 === 0
                            ? "M200 10 C 520 10, 800 110, 1120 110"
                            : "M1120 10 C 800 10, 520 110, 200 110"
                        }
                        stroke="#C29A7E"
                        strokeWidth="1.6"
                        strokeDasharray="2 9"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* WHY */}
      <section style={{ background: "#F6E6DB", padding: "72px 24px", marginTop: 96 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap" }}>
          <div className="benef" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12, padding: "12px 20px" }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 12V8H6a2 2 0 0 1 0-4h12v4" />
              <path d="M4 6v12a2 2 0 0 0 2 2h14v-4" />
              <circle cx="17" cy="14" r="1.5" />
            </svg>
            <span className="track" style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#5A4031" }}>
              From ₹2,857 a night
            </span>
            <span style={{ fontSize: "14.5px", color: "#7A604F", lineHeight: 1.5 }}>
              Stay passes cost less a night than room rates.
            </span>
          </div>
          <div className="benef" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12, padding: "12px 20px", borderLeft: "1px solid #EAD9CC" }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="1" />
              <path d="M16 3v4M8 3v4M3 11h18" />
            </svg>
            <span className="track" style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#5A4031" }}>
              1 night or 7
            </span>
            <span style={{ fontSize: "14.5px", color: "#7A604F", lineHeight: 1.5 }}>
              Use pass nights in one trip or spread them out.
            </span>
          </div>
          <div className="benef" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12, padding: "12px 20px", borderLeft: "1px solid #EAD9CC" }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="6" y="2" width="12" height="20" rx="2" />
              <path d="M11 18h2" />
            </svg>
            <span className="track" style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#5A4031" }}>
              No passwords
            </span>
            <span style={{ fontSize: "14.5px", color: "#7A604F", lineHeight: 1.5 }}>
              Log in with a one-time code to your phone or email.
            </span>
          </div>
          <div className="benef" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12, padding: "12px 20px", borderLeft: "1px solid #EAD9CC" }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11l9-7 9 7" />
              <path d="M5 10v10h14V10" />
              <path d="M10 20v-6h4v6" />
            </svg>
            <span className="track" style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", color: "#5A4031" }}>
              Our own properties
            </span>
            <span style={{ fontSize: "14.5px", color: "#7A604F", lineHeight: 1.5 }}>
              Every stay here is a Fracspace hotel or resort.
            </span>
          </div>
        </div>
      </section>

      {/* PASSES TEASER */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "96px 24px 96px" }}>
        <div
          style={{
            background: "#5A4031",
            color: "#FFFFFF",
            borderRadius: 28,
            padding: 44,
            display: "flex",
            flexWrap: "wrap",
            gap: 36,
            alignItems: "center",
          }}
        >
          <div style={{ flex: "1 1 360px", minWidth: 0 }}>
            <p
              style={{
                margin: "0 0 10px",
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#F3DCCB",
              }}
            >
              Stay passes
            </p>
            <h2
              style={{
                margin: 0,
                fontFamily: "var(--font-montserrat)",
                fontWeight: 700,
                fontSize: 36,
                lineHeight: 1.15,
              }}
            >
              Buy nights in advance, from ₹2,857 a night
            </h2>
            <p style={{ margin: "14px 0 0", fontSize: "16.5px", lineHeight: 1.55, color: "#F2E4D8" }}>
              Use all your nights in one trip or split them across multiple
              stays, even 1 night at a time. Book rooms from your account
              whenever you&apos;re ready.
            </p>
            <button
              type="button"
              onClick={() => goPasses(false)}
              className="pill"
              style={{ marginTop: 26, border: "1.5px solid #F3DCCB", color: "#F7EEE6" }}
            >
              Compare passes <ArrowRightIcon color="#F7EEE6" />
            </button>
          </div>

          <div
            style={{
              flex: "1 1 460px",
              minWidth: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 14,
            }}
          >
            {PASSES.map((p) => (
              <div key={p.id} style={{ borderRadius: 18, padding: 20, background: "#85654D" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#F3DCCB" }}>
                  {p.nights}N / {p.days}D
                </div>
                <div style={{ fontSize: 19, fontWeight: 600, marginTop: 4 }}>{p.name}</div>
                <div style={{ fontSize: 24, fontWeight: 700, marginTop: 10 }}>{inr(p.price)}</div>
                <div style={{ fontSize: 14, color: "#F2E4D8", marginTop: 2 }}>
                  about {inr(p.perNight)} a night
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

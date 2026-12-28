"use client";

import React, { useEffect, useRef } from "react";
import { useStays } from "@/context/StaysContext";
import { HOTELS, addDays, inr, nice } from "@/data/stays";
import { FracspaceSeal, PlaneIcon } from "@/components/Icons";

function AutoVideo({
  src,
  label,
  aspectRatio,
  reduceMotion,
}: {
  src: string;
  label: string;
  aspectRatio: "9 / 16" | "16 / 9";
  reduceMotion: boolean;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    if (reduceMotion) {
      el.pause();
    } else {
      el.play().catch(() => { });
    }
  }, [reduceMotion]);

  return (
    <video
      ref={ref}
      src={src}
      loop
      playsInline
      controls
      preload="metadata"
      aria-label={label}
      style={{
        display: "block",
        width: "100%",
        aspectRatio,
        objectFit: "cover",
        borderRadius: 16,
        background: "#3B2A20",
      }}
    />
  );
}

export function HotelView() {
  const {
    hotelId,
    roomId,
    checkIn,
    checkOut,
    method,
    bookErr,
    loggedIn,
    account,
    pass,
    propertyDetail,
    reduceMotion,
    goHotels,
    goPasses,
    openCal,
    selectRoom,
    setMethod,
    pickPassMethod,
    book,
    passLeft,
    getFreeUnits,
  } = useStays();

  const H = HOTELS[hotelId];
  const detail =
    propertyDetail && (!H.apiId || propertyDetail.id === H.apiId)
      ? propertyDetail
      : null;

  const displayRooms =
    detail?.roomTypes && detail.roomTypes.length > 0
      ? detail.roomTypes.map((rt, idx) => {
          const fallback = H.rooms[idx] || H.rooms[0];
          const isSuite = rt.name.toLowerCase().includes("suite");
          const parts = [
            rt.description,
            rt.bedType,
            rt.sizeSqft ? `${rt.sizeSqft} sq ft` : null,
            rt.maxAdults ? `Sleeps ${rt.maxAdults}` : null,
          ].filter(Boolean);
          return {
            id: rt.id || fallback.id || `room-${idx}`,
            name: rt.name,
            cat: fallback.cat,
            rate: rt.baseRate ?? fallback.rate,
            upgrade:
              hotelId === "banjara" && isSuite
                ? 1500
                : fallback.upgrade,
            passNote: fallback.passNote,
            desc: parts.length > 0 ? parts.join(" · ") : fallback.desc,
            prefix: fallback.prefix,
            start: fallback.start + idx * 100,
            count: fallback.count,
          };
        })
      : H.rooms;

  const room = displayRooms.find((r) => r.id === roomId) || displayRooms[0];
  const displayPlace = detail?.location || detail?.address || H.place;
  const displayCity = detail?.city || H.city;
  const displayAbout = detail?.description || H.about;
  const displayAmenities =
    detail?.amenities && detail.amenities.length > 0
      ? detail.amenities
      : H.highlights.map((hl) => ({ label: hl, icon: undefined }));
  const displayAddress = detail?.address || H.address || "[ADDRESS]";
  const displayCheckIn = detail?.checkInLabel || "[TIME]";
  const displayCheckOut = detail?.checkOutLabel || "[TIME]";
  const displayCancellation =
    detail?.policies?.cancellation?.text ||
    detail?.policies?.cancellation?.summary ||
    (detail?.bookingRules
      ? `Min ${detail.bookingRules.minNights ?? 1} night · Max ${detail.bookingRules.maxNights ?? 30} nights`
      : "[YOUR POLICY]");

  const policyItems = [
    detail?.policies?.house ? { label: "House rules", text: detail.policies.house } : null,
    detail?.policies?.pets ? { label: "Pets", text: detail.policies.pets } : null,
    detail?.policies?.children ? { label: "Children", text: detail.policies.children } : null,
  ].filter((x): x is { label: string; text: string } => x !== null);
  const left = passLeft(room.cat);
  const passUsable = left > 0;
  const activeMethod = method === "pass" && passUsable ? "pass" : "pay";

  const diffDays = (a: string, b: string) =>
    Math.round(
      (new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) /
      86400000
    );
  const stayN = checkIn && checkOut ? diffDays(checkIn, checkOut) : 0;
  const nights = stayN > 0 ? stayN : 1;
  const noDate = !checkIn || stayN <= 0;

  const longOf = (isoStr: string) =>
    isoStr
      ? new Date(isoStr + "T00:00:00").toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
      : "Add date";

  let stayLabel = "Pick check-in and check-out dates.";
  if (checkIn && checkOut) {
    stayLabel =
      stayN > 0
        ? `${stayN} ${stayN === 1 ? "night" : "nights"}${activeMethod === "pass"
          ? ` · ${left} pass ${left === 1 ? "night" : "nights"} left`
          : ""
        }`
        : "Check-out must be after check-in.";
  }

  let passOptLabel: string;
  if (!room.cat) {
    passOptLabel =
      room.passNote || H.passNote || "Pass nights can't be used for this room";
  } else if (!loggedIn) {
    passOptLabel = "Use stay pass nights (log in to use)";
  } else if (!pass) {
    passOptLabel = "Use stay pass nights (you don't have a pass)";
  } else if (!left) {
    passOptLabel = "Use stay pass nights (none left)";
  } else {
    passOptLabel = `Use stay pass nights · ${left} left${room.upgrade ? ` · + ${inr(room.upgrade)} suite upgrade` : ""
      }`;
  }

  const radioStyle = (on: boolean, dis: boolean): React.CSSProperties => ({
    display: "flex",
    gap: 10,
    alignItems: "center",
    padding: "12px 14px",
    borderRadius: 10,
    fontSize: 15,
    cursor: dis ? "not-allowed" : "pointer",
    color: dis ? "#7A6A60" : "inherit",
    border: on ? "2px solid #6B4F3A" : "1px solid #EAD9CC",
    background: on ? "#F6E9E0" : "transparent",
  });

  const unitsHint = noDate
    ? "Pick your dates to check availability."
    : `${nice(checkIn)} → ${nice(addDays(checkIn, nights))}.`;

  const bookLabel =
    activeMethod === "pass"
      ? `Book with ${nights} ${nights === 1 ? "pass night" : "pass nights"}${room.upgrade ? ` + ${inr(room.upgrade)}` : ""
      }`
      : "Continue to payment";

  return (
    <main style={{ maxWidth: 1240, margin: "0 auto", padding: "24px 24px 110px" }}>
      <button
        type="button"
        onClick={() => goHotels(false)}
        className="track"
        style={{
          minHeight: 44,
          padding: 0,
          border: "none",
          background: "none",
          color: "#85654D",
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.2em",
          cursor: "pointer",
        }}
      >
        ← All stays
      </button>

      <div style={{ textAlign: "center", padding: "20px 0 8px" }}>
        <p className="track" style={{ margin: 0, fontSize: 13, fontWeight: 500, letterSpacing: "0.42em", color: "#85654D" }}>
          {H.kind}
        </p>
        <h1
          style={{
            margin: "16px 0 0",
            fontFamily: "var(--font-montserrat)",
            fontWeight: 300,
            fontSize: "clamp(34px, 4.6vw, 62px)",
            lineHeight: 1.08,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#5A4031",
          }}
        >
          {H.name}
        </h1>
        <p className="ital" style={{ margin: "14px 0 0", fontSize: 23, color: "#6B4F3A" }}>
          {displayPlace}
        </p>
        <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 14, maxWidth: 520, margin: "22px auto 0" }}>
          <svg width="20" height="22" viewBox="0 0 24 26" fill="none" stroke="#C29A7E" strokeWidth="1.5">
            <path d="M12 2a8 8 0 0 0-8 8c0 7 8 14 8 14s8-7 8-14a8 8 0 0 0-8-8z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 300 4" preserveAspectRatio="none" style={{ flex: 1, height: 4, minWidth: 60 }}>
            <path d="M2 2 H298" stroke="#C29A7E" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="track" style={{ fontSize: 11, letterSpacing: "0.3em", color: "#A0806A" }}>
            You are here
          </span>
          <svg aria-hidden="true" viewBox="0 0 300 4" preserveAspectRatio="none" style={{ flex: 1, height: 4, minWidth: 60 }}>
            <path d="M2 2 H298" stroke="#C29A7E" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <PlaneIcon size={18} />
        </div>
      </div>

      {/* GALLERY */}
      <div style={{ position: "relative" }}>
        {hotelId === "goa" && (
          <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridAutoRows: "clamp(140px, 15vw, 210px)", gap: 12, marginTop: 24 }}>
            <img src="/assets/eebe9fc0bd88072366bead27cfb2b0d3.jpg" alt="Aerial view of the pool and cottages" style={{ gridColumn: "span 2", gridRow: "span 2", width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/dc01e24e0f73624a2ad5405b6b48ffbc.jpg" alt="The pool lit up at night" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/ed5c4f5f5affb30f987e75cf74912ceb.jpg" alt="Cottage balcony overlooking the pool" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/6a59ae201a0d9d477602d196e149313d.jpg" alt="Cottage bedroom with wood-panelled walls" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/9a0afd1682fc6c8048c9c207d90d1466.jpg" alt="Cottage porch among the palms" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", objectPosition: "center 35%", borderRadius: 18 }} />
          </div>
        )}

        {hotelId === "munnar" && (
          <>
            <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridAutoRows: "clamp(140px, 15vw, 210px)", gap: 12, marginTop: 24 }}>
              <img src="/assets/c21196dae9a730a58d06ad10361ec5dc.jpg" alt="Wooden walkways down to a cottage, with the mountains and a lake behind" style={{ gridColumn: "span 2", gridRow: "span 2", objectPosition: "center 35%", width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/e70e4c6e1030a4c35f63ecc3442b9ff4.jpg" alt="The cottages lit up at dusk" style={{ width: "100%", height: "100%", minHeight: 0, objectPosition: "center 40%", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/d04fceb8dc30c950fd44462e25f63d08.jpg" alt="Cottage with stairs and a view over the valley" style={{ width: "100%", height: "100%", minHeight: 0, objectPosition: "center 60%", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/9476379fe7bd7f8fdce2d261d1dfb068.jpg" alt="Cottage balcony above the agave garden" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/9ba82ba387acaaa99b4638a856196e5e.jpg" alt="Cottages on stilts above the rock face" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            </div>
            <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12, marginTop: 12 }}>
              <img src="/assets/9022637ce866237957378bae26e0684e.jpg" alt="Wooden walkways between the cottages, with hills behind" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/3cd833a759f90336e2d691a226f91d20.jpg" alt="Flower beds below two cottages" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/481578bb44f0a273c15674ab0c0116e8.jpg" alt="Stairs up to a cottage" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/9ec4d89f65003e1940d40bec217bc117.jpg" alt="Walkway leading up to the cottages on the hillside" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
            </div>
          </>
        )}

        {hotelId === "banjara" && (
          <>
            <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridAutoRows: "clamp(140px, 15vw, 210px)", gap: 12, marginTop: 24 }}>
              <img src="/assets/86b40ffd830cf6ffca5864c1d204500e.jpg" alt="Dreamscape Hotel Banjara Hills lit up at night" style={{ gridColumn: "span 2", gridRow: "span 2", width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/61b3609f4f9d5261b553dc4e0198a5a8.jpg" alt="Room with wooden floor, TV wall and balcony doors" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", objectPosition: "center", borderRadius: 18 }} />
              <img src="/assets/14978a03261b8a4cdbd4afdfe52ec1ad.jpg" alt="Private balcony with chairs and a glass railing" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", objectPosition: "center", borderRadius: 18 }} />
              <img src="/assets/953a65b068e2b3258ba74a735f1679fd.jpg" alt="Reception desk with the Dreamscape Banjara Hills sign" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", objectPosition: "center", borderRadius: 18 }} />
              <img src="/assets/c6f390b585103207bbf3b04ec392015e.jpg" alt="Sitting area with a sofa and doors to the balcony" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", objectPosition: "center", borderRadius: 18 }} />
            </div>
            <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12, marginTop: 12 }}>
              <img src="/assets/72ba19767dbbfe4a69cf380cab8c0100.jpg" alt="Double bed with a lit feature wall" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "center", borderRadius: 18 }} />
              <img src="/assets/7b620a74ffd92763108935980ea6574a.jpg" alt="Room with the bed, entrance door and en-suite bathroom" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "center", borderRadius: 18 }} />
              <img src="/assets/6eb5385c10b440e917307e42630da570.jpg" alt="En-suite bathroom with stone-finish walls" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "center 40%", borderRadius: 18 }} />
              <img src="/assets/4d502b49610a41243e12cac2cdcd8b89.jpg" alt="The hotel building by day" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "center", borderRadius: 18 }} />
            </div>
          </>
        )}

        {hotelId === "abode" && (
          <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridAutoRows: "clamp(140px, 15vw, 210px)", gap: 12, marginTop: 24 }}>
            <img src="/assets/ccb73aaebb3a9c4a659f36bf2bca06b3.jpg" alt="Abode-I cottage lit at dusk, with two chairs on the pool deck" style={{ gridColumn: "span 2", gridRow: "span 2", width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/658aa5bb6a9a8d178d782fd12992a561.jpg" alt="Guests talking beside the pool in front of a cottage" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/edf3a1b8b33527a6623088ca63d2e738.jpg" alt="Bedroom with panelled wall, marble headboard wall and herringbone floor" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/63f98346a074a8fec8a305f9cadea448.jpg" alt="The pool and cottage lit up at night during a party" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/51dc48815c71f67276f99fb42640a375.jpg" alt="Covered lounge with hanging marigold garlands by the pool at night" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/28efa65f6b190cbeb292f18c16f214db.jpg" alt="Aerial view of the two red-tiled cottages, the pool and the lawns" style={{ gridColumn: "1 / -1", width: "100%", height: "100%", minHeight: 0, objectFit: "cover", objectPosition: "center 55%", borderRadius: 18 }} />
          </div>
        )}

        {hotelId === "ou" && (
          <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridAutoRows: "clamp(140px, 15vw, 210px)", gap: 12, marginTop: 24 }}>
            <img src="/assets/dd4ff0793b8aa5ae80f196673c02fca3.jpg" alt="Room with a double bed, upholstered headboard and marble floor" style={{ gridColumn: "span 2", gridRow: "span 2", width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/aa5c0cf58d844525904371205dc3a64a.jpg" alt="Lobby with the Dreamscape OU Colony sign and reception desk" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/cef1e050517030f0f8f0de5c0b3d0eba.jpg" alt="Room with full-length curtains, chair and clothes rail" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/5696eaeaccd347f9f7eeb30ed57d8203.jpg" alt="Room with wall-mounted TV and window curtains" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            <img src="/assets/f4170ae38cde8d73e02132f60770ad67.jpg" alt="Another room with a double bed and rug" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
          </div>
        )}

        {hotelId === "avtara" && (
          <>
            <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridAutoRows: "clamp(140px, 15vw, 210px)", gap: 12, marginTop: 24 }}>
              <img src="/assets/avtaravida/DSC08420.webp" alt="Courtyard swimming pool and 1BHK apartments at Avtara Vida, Calangute" style={{ gridColumn: "span 2", gridRow: "span 2", width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/avtaravida/DSC08359.webp" alt="Living room with sofa, armchair, TV and balcony doors" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/avtaravida/DSC08313.webp" alt="Bedroom overlooking the courtyard swimming pool" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/avtaravida/DSC08323.webp" alt="Private balcony overlooking the courtyard pool" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/avtaravida/DSC08407.webp" alt="Poolside loungers and umbrella by the courtyard pool" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover", borderRadius: 18 }} />
            </div>
            <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12, marginTop: 12 }}>
              <img src="/assets/avtaravida/DSC08270.webp" alt="1BHK living area, dining table and bedroom" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/avtaravida/DSC08521.webp" alt="Dining table beside the living room window" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/avtaravida/DSC08410.webp" alt="Apartments facade above the swimming pool" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
              <img src="/assets/avtaravida/DSC08411.webp" alt="Swimming pool and garden at Avtara Vida" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }} />
            </div>
          </>
        )}

        <div aria-hidden="true" className="float-stamp" style={{ position: "absolute", top: 2, right: -14, transform: "rotate(9deg)", background: "#FBF5F0", padding: 7, boxShadow: "0 8px 18px rgba(60, 38, 24, 0.2)", zIndex: 2 }}>
          <div style={{ border: "1.5px dashed #C29A7E", width: 100, padding: "10px 6px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <PlaneIcon size={30} />
            <span className="track" style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.2em", color: "#85654D" }}>{displayCity}</span>
            <span style={{ fontSize: 10, color: "#A0806A" }}>Fracspace Stays</span>
          </div>
        </div>
        <FracspaceSeal
          className="float-seal"
          stroke="#FBF5F0"
          textFill="#FBF5F0"
          style={{ position: "absolute", bottom: 14, left: 14, opacity: 0.85, zIndex: 2, width: 120, height: 120 }}
        />
      </div>

      {/* DOODLE */}
      <div aria-hidden="true" style={{ padding: "40px 0 10px" }}>
        <svg viewBox="0 0 1200 70" width="100%" height="70" preserveAspectRatio="xMidYMid meet" fill="none" stroke="#C29A7E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
          <path d="M40 50 C 300 0, 520 70, 760 34 S 1060 10, 1150 30" strokeDasharray="2 9" />
          <g transform="translate(190 8)"><path d="M10 52 Q8 32 18 14" /><path d="M18 14 q-16 -6 -26 4M18 14 q-8 -14 -22 -12M18 14 q6 -14 20 -12M18 14 q14 -2 20 10" /></g>
          <g transform="translate(470 20)"><path d="M0 40 L28 6 L44 26 L56 14 L82 40" /><path d="M-6 40 h94" /></g>
          <path d="M650 22 q6 -6 12 0 q6 -6 12 0" />
          <g transform="translate(860 36)"><path d="M0 8 q10 -8 20 0 t20 0 t20 0" /></g>
          <g transform="translate(1000 30)"><rect x="0" y="6" width="28" height="22" rx="3" /><path d="M9 6 V1 h10 v5M0 14 h28" /></g>
          <g transform="translate(1150 16) rotate(10)"><path d="M0 14 L28 4 L18 28 L14 18 Z" /><path d="M14 18 L28 4" /></g>
        </svg>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 44, marginTop: 28, alignItems: "flex-start" }}>
        {/* LEFT */}
        <div style={{ flex: "999 1 560px", minWidth: 0 }}>
          <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
            About the {H.noun}
          </p>
          <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
            {H.name}
          </h2>
          <p className="ital" style={{ margin: "16px 0 0", fontSize: 23, lineHeight: 1.5, color: "#6B4F3A" }}>
            {displayAbout}
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            {displayAmenities.map((am) => (
              <li
                key={am.label}
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  fontSize: "15.5px",
                  lineHeight: 1.45,
                  color: "#5A4031",
                  padding: "14px 16px",
                  background: "#FBF5F0",
                  borderRadius: 14,
                  border: "1px solid #EFE2D8",
                }}
              >
                <span style={{ flex: "none", display: "flex", alignItems: "center" }}>
                  {am.icon ? (
                    <img
                      src={am.icon}
                      alt=""
                      width={18}
                      height={18}
                      style={{ width: 18, height: 18, objectFit: "contain" }}
                    />
                  ) : (
                    <PlaneIcon size={18} />
                  )}
                </span>
                <span>{am.label}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 64 }}>
            <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
              Where you&apos;ll sleep
            </p>
            <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
              Rooms
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 22 }}>
            {displayRooms.map((r) => {
              const sel = r.id === room.id;
              return (
                <div
                  key={r.id}
                  className="ticket"
                  style={{
                    background: "#FBF5F0",
                    borderRadius: 20,
                    display: "flex",
                    flexWrap: "wrap",
                    boxShadow: "0 10px 26px rgba(60, 38, 24, 0.08)",
                    outline: sel ? "2px solid #6B4F3A" : "1px solid #EFE2D8",
                    outlineOffset: sel ? -2 : -1,
                  }}
                >
                  <div style={{ flex: "1 1 300px", minWidth: 0, padding: "22px 26px" }}>
                    <div className="track" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "10.5px", fontWeight: 600, letterSpacing: "0.26em", color: "#A0806A" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A0806A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="8" cy="15" r="4" />
                        <path d="M11 12 L21 2M17 6l3 3M15 8l2 2" />
                      </svg>
                      Room key
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginTop: 8 }}>
                      <h3 style={{ margin: 0, fontFamily: "var(--font-montserrat)", fontSize: 24, fontWeight: 400, color: "#5A4031" }}>
                        {r.name}
                      </h3>
                      {r.cat && (
                        <span style={{ fontSize: 13, fontWeight: 600, padding: "4px 10px", borderRadius: 999, background: "#E7F3EC", color: "#1F5E3D" }}>
                          Pass nights accepted
                        </span>
                      )}
                    </div>
                    <p className="ital" style={{ margin: "6px 0 0", fontSize: 19, color: "#7A604F" }}>
                      {r.desc}
                    </p>
                  </div>
                  <div
                    className="stub"
                    style={{
                      flex: "0 1 220px",
                      minWidth: 190,
                      padding: "22px 24px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      justifyContent: "center",
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "10.5px", letterSpacing: "0.22em", color: "#A0806A" }}>FARE</div>
                      <span style={{ fontFamily: "var(--font-montserrat)", fontSize: 26, fontWeight: 400, color: "#3A2A21" }}>
                        {inr(r.rate)}
                      </span>
                      <span style={{ fontSize: 13, color: "#7A604F" }}> / night</span>
                    </div>
                    <button
                      type="button"
                      aria-pressed={sel}
                      onClick={() => selectRoom(r.id)}
                      style={{
                        minHeight: 44,
                        padding: "0 20px",
                        borderRadius: 10,
                        fontWeight: 600,
                        cursor: "pointer",
                        ...(sel
                          ? { border: "none", background: "#6B4F3A", color: "#FFFFFF" }
                          : { border: "1.5px solid #6B4F3A", background: "#FFFFFF", color: "#6B4F3A" }),
                      }}
                    >
                      {sel ? "Selected" : "Select"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {hotelId === "goa" && (
            <>
              <div style={{ marginTop: 64 }}>
                <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
                  Postcards in motion
                </p>
                <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
                  Take a look around
                </h2>
                <p className="ital" style={{ margin: "10px 0 0", fontSize: 20, color: "#7A604F" }}>
                  Short clips from the resort.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 22, marginTop: 26 }}>
                {[
                  { src: "/assets/e04b8ccaf3695aa378b48ad41900470b.mp4", label: "Video: the pool", cap: "The pool", rot: -2 },
                  { src: "/assets/a73f7ab4fc995662e6cc050461e5fb13.mp4", label: "Video: cottage bedroom", cap: "Cottage bedroom", rot: 1.5 },
                  { src: "/assets/ed8c5b81348ecfe599ea052eb96d6b14.mp4", label: "Video: cottage seating corner", cap: "Seating corner", rot: -1 },
                  { src: "/assets/fcb6bb03fa2832ee52d994047baf6fbc.mp4", label: "Video: inside a cottage", cap: "Inside a cottage", rot: 2 },
                ].map((v) => (
                  <figure key={v.src} style={{ margin: 0, background: "#FFFFFF", padding: "8px 8px 10px", boxShadow: "0 10px 24px rgba(60, 38, 24, 0.14)", transform: `rotate(${v.rot}deg)` }}>
                    <AutoVideo src={v.src} label={v.label} aspectRatio="9 / 16" reduceMotion={reduceMotion} />
                    <figcaption className="ital" style={{ marginTop: 8, textAlign: "center", fontSize: 18, color: "#6B4F3A" }}>
                      {v.cap}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 22, marginTop: 22 }}>
                {[
                  { src: "/assets/7ca693322bf60c5c5107925426edd68a.mp4", label: "Video: the restaurant", cap: "The restaurant", rot: -1.5 },
                  { src: "/assets/321e9e551d5f96d8931a9a6b680a969b.mp4", label: "Video: reception", cap: "Reception", rot: 1 },
                  { src: "/assets/5325f362dffe3951edb00b3139c74967.mp4", label: "Video: cottage room", cap: "Cottage room", rot: -2 },
                  { src: "/assets/41e93871c28e217ce699ec243cd6c2ec.mp4", label: "Video: One More Sunset entrance sign", cap: "Welcome sign", rot: 1.5 },
                ].map((v) => (
                  <figure key={v.src} style={{ margin: 0, background: "#FFFFFF", padding: "8px 8px 10px", boxShadow: "0 10px 24px rgba(60, 38, 24, 0.14)", transform: `rotate(${v.rot}deg)` }}>
                    <AutoVideo src={v.src} label={v.label} aspectRatio="16 / 9" reduceMotion={reduceMotion} />
                    <figcaption className="ital" style={{ marginTop: 8, textAlign: "center", fontSize: 18, color: "#6B4F3A" }}>
                      {v.cap}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}

          {detail?.videoTour?.url && (
            <div style={{ marginTop: 64 }}>
              <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
                Walkthrough
              </p>
              <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
                Video tour
              </h2>
              <figure
                style={{
                  margin: "22px 0 0",
                  background: "#FFFFFF",
                  padding: "10px 10px 14px",
                  borderRadius: 20,
                  boxShadow: "0 12px 30px rgba(60, 38, 24, 0.12)",
                }}
              >
                <video
                  src={detail.videoTour.url}
                  poster={detail.videoTour.thumbnail || undefined}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`Video tour of ${H.name}`}
                  style={{
                    display: "block",
                    width: "100%",
                    aspectRatio: "16 / 9",
                    objectFit: "cover",
                    borderRadius: 14,
                    background: "#3B2A20",
                  }}
                />
                <figcaption className="ital" style={{ marginTop: 10, textAlign: "center", fontSize: 18, color: "#6B4F3A" }}>
                  {H.name}
                  {detail.videoTour.durationSec ? ` · ${detail.videoTour.durationSec}s` : ""}
                </figcaption>
              </figure>
            </div>
          )}

          <div style={{ marginTop: 64 }}>
            <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
              Before you pack
            </p>
            <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
              Good to know
            </h2>
          </div>

          <dl style={{ margin: "24px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 18 }}>
            {[
              { dt: "Check-in", dd: displayCheckIn, rot: -1, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg> },
              { dt: "Check-out", dd: displayCheckOut, rot: 1, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l-3 2" /></svg> },
              { dt: "Cancellation", dd: displayCancellation, rot: -0.6, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M16 3v4M8 3v4M3 11h18M9 15l6 4M15 15l-6 4" /></svg> },
              { dt: "Address", dd: displayAddress, rot: 0.8, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2a8 8 0 0 0-8 8c0 7 8 13 8 13s8-6 8-13a8 8 0 0 0-8-8z" /><circle cx="12" cy="10" r="3" /></svg> },
              ...(detail?.contact?.phone
                ? [
                    {
                      dt: "Contact",
                      dd: (
                        <a
                          href={`tel:${detail.contact.phone}`}
                          style={{ color: "#3A2A21", textDecoration: "underline", textUnderlineOffset: "4px" }}
                        >
                          {detail.contact.phone}
                        </a>
                      ),
                      rot: -0.5,
                      icon: (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      ),
                    },
                  ]
                : []),
            ].map((item) => (
              <div
                key={item.dt}
                style={{
                  position: "relative",
                  background: "#FBF5F0",
                  border: "1px solid #EFE2D8",
                  borderRadius: "10px 30px 30px 10px",
                  padding: "18px 20px 18px 44px",
                  transform: `rotate(${item.rot}deg)`,
                  boxShadow: "0 8px 18px rgba(60, 38, 24, 0.08)",
                }}
              >
                <span aria-hidden="true" style={{ position: "absolute", left: 14, top: "50%", width: 14, height: 14, marginTop: -7, borderRadius: "50%", border: "1.5px solid #C9A68C", background: "#F8EFE8" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {item.icon}
                  <dt className="track" style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", color: "#85654D" }}>
                    {item.dt}
                  </dt>
                </div>
                <dd style={{ margin: "8px 0 0", fontSize: 16, fontWeight: 500, color: "#3A2A21" }}>
                  {item.dd}
                </dd>
              </div>
            ))}
          </dl>

          {policyItems.length > 0 && (
            <div style={{ marginTop: 28, background: "#FBF5F0", border: "1px solid #EFE2D8", borderRadius: 18, padding: "20px 24px" }}>
              <p className="track" style={{ margin: 0, fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", color: "#85654D" }}>
                Property policies
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px 24px", marginTop: 14 }}>
                {policyItems.map((p) => (
                  <div key={p.label}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#5A4031" }}>{p.label}</div>
                    <div style={{ fontSize: 14.5, color: "#6B4F3A", marginTop: 4, lineHeight: 1.5 }}>{p.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {detail?.coordinates?.lat != null && detail?.coordinates?.lng != null && (
            <div style={{ marginTop: 64 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
                    Location
                  </p>
                  <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
                    Find us on the map
                  </h2>
                </div>
                <a
                  href={
                    detail.mapUrl ||
                    `https://www.google.com/maps?q=${detail.coordinates.lat},${detail.coordinates.lng}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 14, fontWeight: 600, color: "#6B4F3A", textDecoration: "underline", textUnderlineOffset: "4px" }}
                >
                  Open in Google Maps ↗
                </a>
              </div>
              <div
                style={{
                  marginTop: 22,
                  background: "#FFFFFF",
                  padding: 10,
                  borderRadius: 20,
                  boxShadow: "0 12px 30px rgba(60, 38, 24, 0.10)",
                  border: "1px solid #EFE2D8",
                }}
              >
                <iframe
                  title={`Map showing ${H.name}`}
                  src={`https://maps.google.com/maps?q=${detail.coordinates.lat},${detail.coordinates.lng}&z=15&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    width: "100%",
                    height: 360,
                    border: 0,
                    borderRadius: 14,
                    display: "block",
                  }}
                />
              </div>
            </div>
          )}

          {detail?.nearbyPlaces && detail.nearbyPlaces.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
                Around the stay
              </p>
              <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
                Nearby places
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18, marginTop: 22 }}>
                {detail.nearbyPlaces.map((np) => (
                  <article
                    key={np.id}
                    style={{
                      background: "#FBF5F0",
                      border: "1px solid #EFE2D8",
                      borderRadius: 18,
                      overflow: "hidden",
                      boxShadow: "0 10px 24px rgba(60, 38, 24, 0.08)",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {np.image && (
                      <img
                        src={np.image}
                        alt={np.name}
                        style={{ display: "block", width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }}
                      />
                    )}
                    <div style={{ padding: "16px 18px 18px", flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                        <h3 style={{ margin: 0, fontFamily: "var(--font-montserrat)", fontSize: 17, fontWeight: 600, color: "#5A4031" }}>
                          {np.name}
                        </h3>
                        {(np.distanceKm != null || np.driveMinutes != null) && (
                          <span style={{ fontSize: 12.5, fontWeight: 600, color: "#85654D", whiteSpace: "nowrap" }}>
                            {np.distanceKm != null ? `${np.distanceKm} km` : ""}
                            {np.distanceKm != null && np.driveMinutes != null ? " · " : ""}
                            {np.driveMinutes != null ? `${np.driveMinutes} min` : ""}
                          </span>
                        )}
                      </div>
                      {np.description && (
                        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.5, color: "#6B4F3A" }}>
                          {np.description}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: BOOKING PANEL */}
        <aside
          style={{
            flex: "1 1 340px",
            minWidth: 0,
            background: "#FBF5F0",
            border: "1px solid #EFE2D8",
            borderRadius: 24,
            overflow: "hidden",
            position: "sticky",
            top: 92,
            boxShadow: "0 20px 44px rgba(60, 38, 24, 0.14)",
          }}
        >
          <div style={{ background: "#5A4031", color: "#F7EEE6", padding: "20px 26px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="track" style={{ fontSize: "10.5px", letterSpacing: "0.28em" }}>Boarding pass</span>
              <PlaneIcon size={20} color="#F3DCCB" />
            </div>
            <h2 style={{ margin: "10px 0 0", fontFamily: "var(--font-montserrat)", fontSize: 26, fontWeight: 300, color: "#FFFFFF" }}>
              Book your stay
            </h2>
            <p className="ital" style={{ margin: "4px 0 0", fontSize: 18, color: "#EBD7C8" }}>
              {room.name} · {inr(room.rate)} a night
            </p>
          </div>

          <div style={{ padding: "22px 26px 26px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, marginTop: 18 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, minWidth: 0 }}>
                <span id="aside-ci">Check-in</span>
                <button
                  type="button"
                  aria-labelledby="aside-ci"
                  aria-describedby="aside-ci-v"
                  onClick={() => openCal("in")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    minHeight: 48,
                    padding: "0 12px",
                    border: "1.5px solid #D9C3B2",
                    borderRadius: 10,
                    background: "#FFFFFF",
                    color: "#3A2A21",
                    font: "inherit",
                    fontWeight: 400,
                    fontSize: 15,
                    width: "100%",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span id="aside-ci-v">{longOf(checkIn)}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, minWidth: 0 }}>
                <span id="aside-co">Check-out</span>
                <button
                  type="button"
                  aria-labelledby="aside-co"
                  aria-describedby="aside-co-v"
                  onClick={() => openCal("out")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    minHeight: 48,
                    padding: "0 12px",
                    border: "1.5px solid #D9C3B2",
                    borderRadius: 10,
                    background: "#FFFFFF",
                    color: "#3A2A21",
                    font: "inherit",
                    fontWeight: 400,
                    fontSize: 15,
                    width: "100%",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span id="aside-co-v">{longOf(checkOut)}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </button>
              </div>
            </div>

            <p style={{ margin: "10px 0 0", fontSize: 14, color: "#7A604F" }}>{stayLabel}</p>

            <fieldset style={{ border: "none", padding: 0, margin: "18px 0 0" }}>
              <legend style={{ fontSize: 14, fontWeight: 600, padding: 0 }}>Room type</legend>
              <p style={{ margin: "4px 0 0", fontSize: 14, color: "#7A604F" }}>{unitsHint}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
                {displayRooms.map((r) => {
                  const free = getFreeUnits(hotelId, r.id).length;
                  const sel = r.id === room.id;
                  const soldOut = !noDate && free === 0;
                  const note = noDate
                    ? r.upgrade
                      ? `Pass holders add ${inr(r.upgrade)} to upgrade`
                      : r.cat
                        ? "Pass nights accepted"
                        : ""
                    : soldOut
                      ? "Sold out for these dates"
                      : free <= 2
                        ? `Only ${free} left`
                        : "Available";

                  return (
                    <label
                      key={r.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "12px 14px",
                        borderRadius: 12,
                        fontSize: 15,
                        cursor: soldOut ? "not-allowed" : "pointer",
                        opacity: soldOut ? 0.55 : 1,
                        border: soldOut
                          ? "1px dashed #D9C3B2"
                          : sel
                            ? "2px solid #6B4F3A"
                            : "1px solid #EAD9CC",
                        background: !soldOut && sel ? "#F6E9E0" : "#FFFFFF",
                      }}
                    >
                      <input
                        type="radio"
                        name="roomtype"
                        checked={sel}
                        disabled={soldOut}
                        onChange={() => selectRoom(r.id)}
                        style={{ width: 20, height: 20, accentColor: "#6B4F3A", flex: "none", margin: 0 }}
                      />
                      <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                        <span style={{ fontWeight: 600, color: "#3A2A21" }}>{r.name}</span>
                        <span style={{ fontSize: "13.5px", color: "#7A604F" }}>{note}</span>
                      </span>
                      <span style={{ fontFamily: "var(--font-montserrat)", fontSize: 16, color: "#3A2A21", whiteSpace: "nowrap" }}>
                        {inr(r.rate)}
                        <span style={{ fontSize: 12, color: "#7A604F" }}> /night</span>
                      </span>
                    </label>
                  );
                })}
              </div>
              <p style={{ margin: "10px 0 0", fontSize: "13.5px", color: "#7A604F", display: "flex", gap: 8, alignItems: "flex-start" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: 2 }}>
                  <circle cx="8" cy="15" r="4" />
                  <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
                </svg>
                We assign your room number at check-in.
              </p>
            </fieldset>

            <div className="perf" aria-hidden="true" style={{ margin: "24px -7px 0" }} />

            <fieldset style={{ border: "none", padding: 0, margin: "20px 0 0" }}>
              <legend style={{ fontSize: 14, fontWeight: 600, padding: 0 }}>Pay with</legend>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                <label style={radioStyle(activeMethod === "pay", false)}>
                  <input
                    type="radio"
                    name="method"
                    checked={activeMethod === "pay"}
                    onChange={() => setMethod("pay")}
                    style={{ width: 20, height: 20, accentColor: "#6B4F3A", flex: "none" }}
                  />
                  <span>
                    Pay now · {inr(room.rate * nights)} for {nights}{" "}
                    {nights === 1 ? "night" : "nights"} + taxes
                  </span>
                </label>
                <label style={radioStyle(activeMethod === "pass", !passUsable)}>
                  <input
                    type="radio"
                    name="method"
                    checked={activeMethod === "pass"}
                    onChange={pickPassMethod}
                    style={{ width: 20, height: 20, accentColor: "#6B4F3A", flex: "none" }}
                  />
                  <span>{passOptLabel}</span>
                </label>
              </div>
            </fieldset>

            {!!room.cat && !(loggedIn && pass) && (
              <button
                type="button"
                onClick={() => goPasses(false)}
                style={{
                  marginTop: 6,
                  minHeight: 44,
                  padding: 0,
                  border: "none",
                  background: "none",
                  color: "#85654D",
                  fontWeight: 600,
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Stay from ₹2,857 a night with a pass
              </button>
            )}

            <button
              type="button"
              onClick={book}
              style={{
                marginTop: 20,
                width: "100%",
                minHeight: 56,
                borderRadius: 999,
                border: "none",
                background: "#6B4F3A",
                color: "#FFFFFF",
                fontWeight: 600,
                fontSize: 13,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              {bookLabel}
            </button>

            {bookErr && (
              <p role="alert" style={{ margin: "12px 0 0", color: "#A3302A", fontSize: "14.5px" }}>
                {bookErr}
              </p>
            )}

            <p style={{ margin: "12px 0 0", fontSize: "13.5px", color: "#7A604F" }}>
              {loggedIn
                ? `Booking as ${account?.email || ""}`
                : "You'll verify your email and phone with a one-time code before booking."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

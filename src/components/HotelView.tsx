"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";
import { inr, nice } from "@/data/stays";
import { FracspaceSeal, PlaneIcon } from "@/components/Icons";

export function HotelView() {
  const {
    propertyDetail,
    propertyLoading,
    propertyError,
    roomId,
    checkIn,
    checkOut,
    couponCode,
    usePass,
    quote,
    quoteLoading,
    bookErr,
    bookingBusy,
    loggedIn,
    user,
    goHotels,
    goPasses,
    openCal,
    selectRoom,
    setCouponCode,
    setUsePass,
    book,
  } = useStays();

  if (propertyLoading && !propertyDetail) {
    return (
      <main style={{ maxWidth: 1240, margin: "0 auto", padding: "64px 24px 110px", textAlign: "center" }}>
        <p style={{ fontSize: 17, color: "#7A604F" }}>Loading stay details...</p>
      </main>
    );
  }

  if (propertyError && !propertyDetail) {
    return (
      <main style={{ maxWidth: 1240, margin: "0 auto", padding: "64px 24px 110px", textAlign: "center" }}>
        <p role="alert" style={{ fontSize: 17, color: "#A3302A" }}>{propertyError}</p>
        <button
          type="button"
          onClick={() => goHotels(false)}
          style={{
            marginTop: 20,
            minHeight: 48,
            padding: "0 24px",
            borderRadius: 999,
            border: "none",
            background: "#6B4F3A",
            color: "#FFFFFF",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          ← Back to all stays
        </button>
      </main>
    );
  }

  if (!propertyDetail) return null;

  const detail = propertyDetail;
  const rooms = detail.roomTypes || [];
  const room = rooms.find((r) => r.id === roomId) || rooms[0];
  const gallery =
    detail.gallery && detail.gallery.length > 0
      ? detail.gallery
      : detail.image
      ? [{ url: detail.image }]
      : [];

  const longOf = (isoStr: string) =>
    isoStr
      ? new Date(isoStr + "T00:00:00").toLocaleDateString("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "Add date";

  const displayCancellation =
    detail.policies?.cancellation?.text ||
    detail.policies?.cancellation?.summary ||
    (detail.bookingRules
      ? `Min ${detail.bookingRules.minNights ?? 1} night · Max ${detail.bookingRules.maxNights ?? 30} nights`
      : "See booking policy");

  const policyItems = [
    detail.policies?.house ? { label: "House rules", text: detail.policies.house } : null,
    detail.policies?.pets ? { label: "Pets", text: detail.policies.pets } : null,
    detail.policies?.children ? { label: "Children", text: detail.policies.children } : null,
  ].filter((x): x is { label: string; text: string } => x !== null);

  const usablePass = quote?.passOptions?.find((p) => p.canUse);
  const anyPassOption = quote?.passOptions?.[0];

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
          {detail.city}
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
          {detail.name}
        </h1>
        <p className="ital" style={{ margin: "14px 0 0", fontSize: 23, color: "#6B4F3A" }}>
          {detail.location || detail.address || detail.city}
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
        {gallery.length >= 5 ? (
          <>
            <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gridAutoRows: "clamp(140px, 15vw, 210px)", gap: 12, marginTop: 24 }}>
              {gallery.slice(0, 5).map((g, i) => (
                <img
                  key={`${g.url}-${i}`}
                  src={g.url}
                  alt={detail.name}
                  style={{
                    ...(i === 0 ? { gridColumn: "span 2", gridRow: "span 2" } : {}),
                    width: "100%",
                    height: "100%",
                    minHeight: 0,
                    objectFit: "cover",
                    borderRadius: 18,
                  }}
                />
              ))}
            </div>
            {gallery.length > 5 && (
              <div className="gal" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12, marginTop: 12 }}>
                {gallery.slice(5, 9).map((g, i) => (
                  <img
                    key={`${g.url}-extra-${i}`}
                    src={g.url}
                    alt={detail.name}
                    style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 18 }}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div style={{ marginTop: 24 }}>
            {gallery[0] && (
              <img
                src={gallery[0].url}
                alt={detail.name}
                style={{ width: "100%", maxHeight: 520, objectFit: "cover", borderRadius: 18, display: "block" }}
              />
            )}
          </div>
        )}

        <div aria-hidden="true" className="float-stamp" style={{ position: "absolute", top: 2, right: -14, transform: "rotate(9deg)", background: "#FBF5F0", padding: 7, boxShadow: "0 8px 18px rgba(60, 38, 24, 0.2)", zIndex: 2 }}>
          <div style={{ border: "1.5px dashed #C29A7E", width: 100, padding: "10px 6px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <PlaneIcon size={30} />
            <span className="track" style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.2em", color: "#85654D" }}>{detail.city}</span>
            <span style={{ fontSize: 10, color: "#A0806A" }}>Fracspace Collective</span>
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
            About the stay
          </p>
          <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
            {detail.name}
          </h2>
          {detail.description && (
            <p className="ital" style={{ margin: "16px 0 0", fontSize: 23, lineHeight: 1.5, color: "#6B4F3A" }}>
              {detail.description}
            </p>
          )}

          {detail.amenities && detail.amenities.length > 0 && (
            <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
              {detail.amenities.map((am) => (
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
                      <img src={am.icon} alt="" width={18} height={18} style={{ width: 18, height: 18, objectFit: "contain" }} />
                    ) : (
                      <PlaneIcon size={18} />
                    )}
                  </span>
                  <span>{am.label}</span>
                </li>
              ))}
            </ul>
          )}

          <div style={{ marginTop: 64 }}>
            <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
              Where you&apos;ll sleep
            </p>
            <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
              Rooms
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 22 }}>
            {rooms.map((r) => {
              const sel = room?.id === r.id;
              const soldOut = r.soldOut === true;
              const rate = r.averageNightlyRate ?? r.baseRate;
              const parts = [
                r.description,
                r.bedType,
                r.sizeSqft ? `${r.sizeSqft} sq ft` : null,
                r.maxAdults ? `Sleeps ${r.maxAdults}` : null,
              ].filter(Boolean);

              let passTag: string | null = null;
              if (r.pass) {
                if (!r.pass.accepted) passTag = "Pass not accepted";
                else if (r.pass.topUpPerNight > 0) passTag = `Pass holders add ${inr(r.pass.topUpPerNight)} / night`;
                else passTag = "Pass nights accepted";
              }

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
                    opacity: soldOut ? 0.65 : 1,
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
                      {passTag && (
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            padding: "4px 10px",
                            borderRadius: 999,
                            background: r.pass?.accepted ? "#E7F3EC" : "#F6E9E0",
                            color: r.pass?.accepted ? "#1F5E3D" : "#7A604F",
                          }}
                        >
                          {passTag}
                        </span>
                      )}
                      {r.available !== undefined && !soldOut && (
                        <span style={{ fontSize: 13, color: "#85654D" }}>
                          {r.available} left
                        </span>
                      )}
                      {soldOut && (
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#A3302A" }}>
                          Sold out
                        </span>
                      )}
                    </div>
                    {parts.length > 0 && (
                      <p className="ital" style={{ margin: "6px 0 0", fontSize: 19, color: "#7A604F" }}>
                        {parts.join(" · ")}
                      </p>
                    )}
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
                        {inr(rate)}
                      </span>
                      <span style={{ fontSize: 13, color: "#7A604F" }}> / night</span>
                    </div>
                    <button
                      type="button"
                      disabled={soldOut}
                      aria-pressed={sel}
                      onClick={() => selectRoom(r.id)}
                      style={{
                        minHeight: 44,
                        padding: "0 20px",
                        borderRadius: 10,
                        fontWeight: 600,
                        cursor: soldOut ? "not-allowed" : "pointer",
                        ...(sel
                          ? { border: "none", background: "#6B4F3A", color: "#FFFFFF" }
                          : { border: "1.5px solid #6B4F3A", background: "#FFFFFF", color: "#6B4F3A" }),
                      }}
                    >
                      {soldOut ? "Sold out" : sel ? "Selected" : "Select"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {detail.videoTour?.url && (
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
                  aria-label={`Video tour of ${detail.name}`}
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
                  {detail.name}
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
              { dt: "Check-in", dd: detail.checkInLabel || "2:00 PM", rot: -1, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg> },
              { dt: "Check-out", dd: detail.checkOutLabel || "11:00 AM", rot: 1, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l-3 2" /></svg> },
              { dt: "Cancellation", dd: displayCancellation, rot: -0.6, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M16 3v4M8 3v4M3 11h18M9 15l6 4M15 15l-6 4" /></svg> },
              ...(detail.address ? [{ dt: "Address", dd: detail.address, rot: 0.8, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#85654D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2a8 8 0 0 0-8 8c0 7 8 13 8 13s8-6 8-13a8 8 0 0 0-8-8z" /><circle cx="12" cy="10" r="3" /></svg> }] : []),
              ...(detail.contact?.phone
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

          {detail.coordinates?.lat != null && detail.coordinates?.lng != null && (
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
                  title={`Map showing ${detail.name}`}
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

          {detail.nearbyPlaces && detail.nearbyPlaces.length > 0 && (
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

          {detail.reviews && detail.reviews.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <p className="track" style={{ margin: 0, fontSize: "12.5px", fontWeight: 500, color: "#85654D" }}>
                Guest experiences
              </p>
              <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(30px, 3vw, 40px)", lineHeight: 1.1, color: "#5A4031" }}>
                Reviews
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18, marginTop: 22 }}>
                {detail.reviews.map((rv) => (
                  <article
                    key={rv.id}
                    style={{
                      background: "#FBF5F0",
                      border: "1px solid #EFE2D8",
                      borderRadius: 18,
                      padding: 20,
                      boxShadow: "0 8px 20px rgba(60, 38, 24, 0.06)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                      <strong style={{ color: "#5A4031" }}>{rv.name}</strong>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#85654D" }}>
                        ★ {rv.rating} {rv.date ? `· ${rv.date}` : ""}
                      </span>
                    </div>
                    <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.55, color: "#6B4F3A" }}>
                      {rv.quote}
                    </p>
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
              <span className="track" style={{ fontSize: "10.5px", letterSpacing: "0.28em" }}>Fracspace Collective</span>
              <PlaneIcon size={20} color="#F3DCCB" />
            </div>
            <h2 style={{ margin: "10px 0 0", fontFamily: "var(--font-montserrat)", fontSize: 26, fontWeight: 300, color: "#FFFFFF" }}>
              Book your stay
            </h2>
            {room && (
              <p className="ital" style={{ margin: "4px 0 0", fontSize: 18, color: "#EBD7C8" }}>
                {room.name} · {inr(room.averageNightlyRate ?? room.baseRate)} a night
              </p>
            )}
          </div>

          <div style={{ padding: "22px 26px 26px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, marginTop: 10 }}>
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

            <fieldset style={{ border: "none", padding: 0, margin: "18px 0 0" }}>
              <legend style={{ fontSize: 14, fontWeight: 600, padding: 0 }}>Room type</legend>
              <p style={{ margin: "4px 0 0", fontSize: 14, color: "#7A604F" }}>
                {checkIn && checkOut ? `${nice(checkIn)} → ${nice(checkOut)}` : "Pick your dates to see availability & exact price."}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
                {rooms.map((r) => {
                  const sel = room?.id === r.id;
                  const soldOut = r.soldOut === true;
                  const note = soldOut
                    ? "Sold out for these dates"
                    : r.available !== undefined
                    ? `${r.available} available`
                    : r.pass?.accepted
                    ? r.pass.topUpPerNight > 0
                      ? `Pass + ${inr(r.pass.topUpPerNight)}/night`
                      : "Pass nights accepted"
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
                        {inr(r.averageNightlyRate ?? r.baseRate)}
                        <span style={{ fontSize: 12, color: "#7A604F" }}> /night</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* COUPON OR PASS */}
            <div style={{ marginTop: 18 }}>
              <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 }}>
                Offer code
                <input
                  type="text"
                  placeholder="e.g. WELCOME10"
                  disabled={usePass}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{
                    minHeight: 44,
                    padding: "0 12px",
                    border: "1.5px solid #D9C3B2",
                    borderRadius: 10,
                    background: usePass ? "#F6E9E0" : "#FFFFFF",
                    fontWeight: 400,
                  }}
                />
              </label>
              {quote?.offer && !quote.offer.applied && quote.offer.reason && (
                <p style={{ margin: "6px 0 0", fontSize: 13, color: "#A3302A" }}>
                  {quote.offer.reason}
                </p>
              )}
            </div>

            {(usablePass || anyPassOption) && (
              <div style={{ marginTop: 14 }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    borderRadius: 10,
                    border: usePass ? "2px solid #6B4F3A" : "1px solid #EAD9CC",
                    background: usePass ? "#F6E9E0" : "#FFFFFF",
                    cursor: "pointer",
                    fontSize: 14.5,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={usePass}
                    onChange={(e) =>
                      setUsePass(e.target.checked, usablePass?.passId || null)
                    }
                    style={{ width: 18, height: 18, accentColor: "#6B4F3A" }}
                  />
                  <span>
                    Use my pass ({usablePass ? `${usablePass.name} · ${usablePass.nightsLeft} nights left` : anyPassOption?.name})
                  </span>
                </label>
                {usePass && quote?.pass && !quote.pass.applied && quote.pass.reason && (
                  <p style={{ margin: "6px 0 0", fontSize: 13, color: "#A3302A" }}>
                    {quote.pass.reason}
                  </p>
                )}
              </div>
            )}

            {/* QUOTE BREAKDOWN */}
            {quoteLoading && (
              <p style={{ margin: "16px 0 0", fontSize: 14, color: "#7A604F" }}>
                Calculating price...
              </p>
            )}

            {quote && !quoteLoading && (
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px dashed #D9C3B2" }}>
                {quote.soldOut ? (
                  <p role="alert" style={{ margin: 0, color: "#A3302A", fontSize: 14.5, fontWeight: 600 }}>
                    Sold out on {quote.unavailableDates.join(", ")}.
                  </p>
                ) : (
                  <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "1fr auto", gap: "8px 14px", fontSize: 14.5 }}>
                    <dt style={{ color: "#7A604F" }}>
                      Room total ({quote.nights} {quote.nights === 1 ? "night" : "nights"})
                    </dt>
                    <dd style={{ margin: 0, textAlign: "right" }}>
                      {inr(quote.pricing.roomTotal)}
                    </dd>

                    {quote.pricing.discount > 0 && (
                      <>
                        <dt style={{ color: "#1F5E3D" }}>Discount</dt>
                        <dd style={{ margin: 0, textAlign: "right", color: "#1F5E3D" }}>
                          −{inr(quote.pricing.discount)}
                        </dd>
                      </>
                    )}

                    <dt style={{ color: "#7A604F" }}>{quote.pricing.taxLabel}</dt>
                    <dd style={{ margin: 0, textAlign: "right" }}>
                      {inr(quote.pricing.tax)}
                    </dd>

                    <dt style={{ fontWeight: 700, borderTop: "1px solid #EAD9CC", paddingTop: 8 }}>
                      Total
                    </dt>
                    <dd style={{ margin: 0, textAlign: "right", fontWeight: 700, borderTop: "1px solid #EAD9CC", paddingTop: 8 }}>
                      {inr(quote.pricing.total)}
                    </dd>

                    <dt style={{ fontWeight: 700, color: "#5A4031" }}>To pay now</dt>
                    <dd style={{ margin: 0, textAlign: "right", fontWeight: 700, color: "#5A4031" }}>
                      {inr(quote.payable)}
                    </dd>
                  </dl>
                )}

                {quote.cancellation?.summary && (
                  <p style={{ margin: "10px 0 0", fontSize: 13, color: "#7A604F" }}>
                    {quote.cancellation.summary}
                  </p>
                )}
              </div>
            )}

            {!loggedIn && (
              <button
                type="button"
                onClick={() => goPasses(false)}
                style={{
                  marginTop: 10,
                  minHeight: 40,
                  padding: 0,
                  border: "none",
                  background: "none",
                  color: "#85654D",
                  fontWeight: 600,
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Save with a Stay Pass
              </button>
            )}

            <button
              type="button"
              disabled={bookingBusy || quote?.soldOut}
              onClick={book}
              style={{
                marginTop: 18,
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
                cursor: bookingBusy ? "wait" : "pointer",
                opacity: bookingBusy || quote?.soldOut ? 0.65 : 1,
              }}
            >
              {bookingBusy
                ? "Reserving..."
                : quote
                ? quote.payable === 0
                  ? "Confirm with pass"
                  : `Reserve & pay ${inr(quote.payable)}`
                : "Reserve & pay"}
            </button>

            {bookErr && (
              <p role="alert" style={{ margin: "12px 0 0", color: "#A3302A", fontSize: "14.5px" }}>
                {bookErr}
              </p>
            )}

            <p style={{ margin: "12px 0 0", fontSize: "13.5px", color: "#7A604F" }}>
              {loggedIn && user
                ? `Booking as ${user.email || user.phoneNumber}`
                : "You'll sign in with an SMS code before reserving."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";
import { HotelId, PASSES, PassId, SLIDES, inr } from "@/data/stays";
import { ArrowRightIcon, Barcode, PlaneIcon, TravelDoodle } from "@/components/Icons";

const PASS_MEDIA: Record<
  PassId,
  {
    img: string;
    alt: string;
    pos: string;
    code: string;
    rot: number;
    savePct: string;
    saveRange: string;
  }
> = {
  escape: {
    img: "/assets/9476379fe7bd7f8fdce2d261d1dfb068.jpg",
    alt: "Cottage above the agave garden at Hilltop Munnar",
    pos: "center",
    code: "ESC",
    rot: -1.2,
    savePct: "44%",
    saveRange: "25–44%",
  },
  unwind: {
    img: "/assets/61b3609f4f9d5261b553dc4e0198a5a8.jpg",
    alt: "Room with balcony doors at Dreamscape Banjara Hills",
    pos: "center",
    code: "UNW",
    rot: 0,
    savePct: "48%",
    saveRange: "31–48%",
  },
  retreat: {
    img: "/assets/d04fceb8dc30c950fd44462e25f63d08.jpg",
    alt: "Cottage with a valley view at Hilltop Munnar",
    pos: "center 60%",
    code: "RET",
    rot: 1.2,
    savePct: "52%",
    saveRange: "37–52%",
  },
};

const POLAROID_STAYS: Array<{
  id: HotelId;
  apiId?: string;
  img: string;
  alt: string;
  title: string;
  sub: string;
  stamp: string;
  rot: number;
  icon: "palm" | "mountain" | "city";
}> = [
  {
    id: "goa",
    img: "/assets/eebe9fc0bd88072366bead27cfb2b0d3.jpg",
    alt: "Pool and cottages at One More Sunset, Goa",
    title: "One More Sunset",
    sub: "Cottages · Goa",
    stamp: "GOA",
    rot: 2,
    icon: "palm",
  },
  {
    id: "munnar",
    apiId: "6ae46d54639f102b30cdc1d4",
    img: "/assets/9ec4d89f65003e1940d40bec217bc117.jpg",
    alt: "Cottages on the hillside at Hilltop Munnar",
    title: "Hilltop Munnar",
    sub: "Cottages · Munnar",
    stamp: "MUNNAR",
    rot: -2,
    icon: "mountain",
  },
  {
    id: "banjara",
    apiId: "6ae46d54639f102b30cdc1e5",
    img: "/assets/86b40ffd830cf6ffca5864c1d204500e.jpg",
    alt: "Dreamscape Hotel Banjara Hills at night",
    title: "Dreamscape Banjara Hills",
    sub: "Deluxe & Luxury · Hyderabad",
    stamp: "HYDERABAD",
    rot: 1.5,
    icon: "city",
  },
  {
    id: "ou",
    apiId: "6ae46d54639f102b30cdc1ef",
    img: "/assets/dd4ff0793b8aa5ae80f196673c02fca3.jpg",
    alt: "Room at Dreamscape OU Colony",
    title: "Dreamscape OU Colony",
    sub: "Rooms · Hyderabad",
    stamp: "HYDERABAD",
    rot: -1.5,
    icon: "city",
  },
  {
    id: "avtara",
    apiId: "6ae46d54639f102b30cdc1f6",
    img: "/assets/avtaravida/DSC08411.webp",
    alt: "Courtyard pool and apartments at Avtara Vida, Calangute",
    title: "Avtara Vida",
    sub: "1BHK · Calangute, Goa",
    stamp: "CALANGUTE",
    rot: 1.5,
    icon: "palm",
  },
];

export function PassesView() {
  const { openBuyPass, openHotel, slide, prevSlide, goSlide, reduceMotion } =
    useStays();
  const cur = slide % SLIDES.length;

  return (
    <main style={{ background: "#F8EFE8" }}>
      <section
        aria-roledescription="carousel"
        aria-label="Our properties"
        style={{
          position: "relative",
          background: "#3B2A20",
          color: "#FFFFFF",
          overflow: "hidden",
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
            background:
              "linear-gradient(90deg, rgba(24, 15, 10, 0.84) 0%, rgba(24, 15, 10, 0.56) 58%, rgba(24, 15, 10, 0.42) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 4,
            maxWidth: 1240,
            margin: "0 auto",
            padding: "165px 24px 195px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textAlign: "left",
          }}
        >
          <p
            className="track"
            style={{
              margin: 0,
              fontSize: 12.5,
              fontWeight: 500,
              letterSpacing: "0.34em",
              color: "#EBD7C8",
            }}
          >
            Stay passes
          </p>
          <h1
            style={{
              margin: "20px 0 0",
              fontFamily: "var(--font-montserrat)",
              fontWeight: 300,
              fontSize: "clamp(34px, 4.4vw, 56px)",
              lineHeight: 1.12,
              letterSpacing: "-0.01em",
              maxWidth: 740,
              color: "#FFFFFF",
            }}
          >
            From a quick weekend break to a slow week away, your pass fits{" "}
            <strong style={{ fontWeight: 600 }}>every kind of trip.</strong>
          </h1>
          <p
            style={{
              margin: "20px 0 0",
              fontSize: "clamp(16px, 1.5vw, 18.5px)",
              lineHeight: 1.5,
              color: "#F2E4D8",
              maxWidth: 620,
            }}
          >
            Buy 3, 5 or 7 nights up front and save up to 52% on room rates.
          </p>
          <p
            style={{
              margin: "18px 0 0",
              fontSize: 14.5,
              color: "#E2C9B6",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px 14px",
            }}
          >
            <span>
              From <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>₹2,857</strong> a night
            </span>
            <span aria-hidden="true">·</span>
            <span>Valid up to 12 months</span>
            <span aria-hidden="true">·</span>
            <span>Goa · Munnar · Hyderabad</span>
          </p>

          <div
            style={{
              width: "100%",
              marginTop: 22,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            <div aria-live="polite" style={{ fontSize: 14, color: "#EBD7C8" }}>
              <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>
                {SLIDES[cur].name}
              </strong>{" "}
              · {SLIDES[cur].place}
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
                    width: 28,
                    height: 36,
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
                      width: i === cur ? 24 : 10,
                      background:
                        i === cur ? "#FFFFFF" : "rgba(255, 255, 255, 0.45)",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ position: "relative", zIndex: 5, maxWidth: 1240, margin: "-150px auto 0", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: 34 }}>
          {PASSES.map((p) => {
            const best = p.id === "retreat";
            const m = PASS_MEDIA[p.id];
            const points = [
              "Use at One More Sunset, Avtara Vida, Hilltop Munnar and both Dreamscape hotels",
              "Top-ups: Banjara Hills suite +₹1,000, Avtara Vida pool 1BHK +₹1,500, One More Sunset +₹2,000",
              "Split your nights across trips, even 1 night at a time",
              `Valid for ${p.validity}`,
            ];

            return (
              <article
                key={p.id}
                style={{
                  position: "relative",
                  background: "#FBF5F0",
                  borderRadius: 24,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 18px 44px rgba(60, 38, 24, 0.14)",
                  transform: `rotate(${m.rot}deg)`,
                  ...(best ? { outline: "2px solid #85654D", outlineOffset: -2 } : {}),
                }}
              >
                <div
                  style={{
                    background: "#5A4031",
                    color: "#F7EEE6",
                    padding: "16px 22px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: "10.5px", letterSpacing: "0.3em" }}>FRACSPACE · STAY PASS</span>
                    <span style={{ fontSize: 11, letterSpacing: "0.18em", color: "#E2C9B6" }}>PASS FS-{m.code}</span>
                  </span>
                  <span style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontFamily: "var(--font-montserrat)", fontSize: 30, fontWeight: 300, lineHeight: 1 }}>
                      {String(p.nights).padStart(2, "0")}
                    </span>
                    <span style={{ fontSize: "10.5px", letterSpacing: "0.22em" }}>NIGHTS</span>
                  </span>
                </div>

                <div style={{ position: "relative", padding: "14px 14px 0" }}>
                  <img
                    src={m.img}
                    alt={m.alt}
                    style={{
                      display: "block",
                      width: "100%",
                      aspectRatio: "16 / 10",
                      objectFit: "cover",
                      objectPosition: m.pos,
                      borderRadius: 14,
                    }}
                  />
                  {best && (
                    <span
                      style={{
                        position: "absolute",
                        top: 26,
                        left: 26,
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        padding: "6px 12px",
                        borderRadius: 999,
                        background: "#F3DCCB",
                        color: "#3B2A20",
                      }}
                    >
                      Lowest price a night
                    </span>
                  )}
                  <svg
                    aria-hidden="true"
                    className="float-stamp"
                    width="92"
                    height="92"
                    viewBox="0 0 92 92"
                    style={{ position: "absolute", right: 22, bottom: -30, transform: "rotate(-12deg)" }}
                  >
                    <circle cx="46" cy="46" r="42" fill="#FBF5F0" stroke="#85654D" strokeWidth="1.4" />
                    <circle cx="46" cy="46" r="34" fill="none" stroke="#85654D" strokeWidth="1" strokeDasharray="2 4" />
                    <text x="46" y="40" textAnchor="middle" fontFamily="var(--font-montserrat)" fontSize="8.5" letterSpacing="2" fill="#85654D">
                      VALID
                    </text>
                    <text x="46" y="57" textAnchor="middle" fontFamily="var(--font-montserrat)" fontSize="15" fontWeight="600" fill="#5A4031">
                      {p.months} MO
                    </text>
                  </svg>
                </div>

                <div style={{ padding: "22px 26px 22px" }}>
                  <h2 style={{ margin: 0, fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: 34, letterSpacing: "0.01em", color: "#5A4031" }}>
                    {p.name}
                  </h2>
                  <div style={{ display: "flex", gap: 8, marginTop: 16 }} aria-label={`${p.nights}N / ${p.days}D`} role="img">
                    {Array.from({ length: 7 }, (_, i) => (
                      <span
                        key={i}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          display: "block",
                          ...(i < p.nights
                            ? { background: "#6B4F3A", boxShadow: "inset 0 0 0 4px #F3DCCB" }
                            : { border: "1.5px dashed #C9A68C" }),
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ marginTop: 18, display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "var(--font-montserrat)", fontSize: 40, fontWeight: 400, letterSpacing: "-0.01em", color: "#3A2A21" }}>
                      {inr(p.price)}
                    </span>
                    <span style={{ fontSize: 14, color: "#7A604F" }}>+ 5% GST</span>
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: 14, color: "#7A604F" }}>
                    {inr(p.total)} with GST · about {inr(p.perNight)} a night
                  </p>

                  <div
                    style={{
                      marginTop: 18,
                      padding: "14px 18px",
                      borderRadius: 16,
                      background: "#6B4F3A",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <div style={{ flex: "none" }}>
                      <div
                        className="track"
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          letterSpacing: "0.2em",
                          color: "#F3DCCB",
                        }}
                      >
                        SAVE UP TO
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          fontSize: 30,
                          fontWeight: 400,
                          lineHeight: 1.1,
                          marginTop: 2,
                        }}
                      >
                        {m.savePct}
                      </div>
                    </div>
                    <div
                      style={{
                        borderLeft: "1px solid rgba(255, 255, 255, 0.24)",
                        paddingLeft: 16,
                        fontSize: 13.5,
                        lineHeight: 1.4,
                        color: "#F7EEE6",
                      }}
                    >
                      <div style={{ fontWeight: 600, color: "#FFFFFF" }}>
                        on room rates
                      </div>
                      <div>{m.saveRange} less than booking a night</div>
                    </div>
                  </div>
                </div>

                <div className="perf" aria-hidden="true" />

                <div style={{ padding: "22px 26px 26px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: "14.5px", lineHeight: 1.45, color: "#5A4031" }}>
                    {points.map((pt) => (
                      <li key={pt} style={{ display: "flex", gap: 10 }}>
                        <PlaneIcon size={18} style={{ flex: "none", marginTop: 2 }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "auto", paddingTop: 22, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
                    <Barcode width={170} height={40} />
                    <button
                      type="button"
                      onClick={() => openBuyPass(p.id)}
                      style={{
                        minHeight: 50,
                        padding: "0 22px",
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
                        gap: 10,
                      }}
                    >
                      Buy pass <ArrowRightIcon color="currentColor" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p style={{ margin: "28px 0 0", textAlign: "center", fontSize: 14, color: "#7A604F" }}>
          Prices in Indian rupees. 5% GST is added at checkout.
        </p>
      </section>

      <div style={{ marginTop: 70 }}>
        <TravelDoodle />
      </div>

      {/* WHERE PASS NIGHTS WORK */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "40px 24px 20px" }}>
        <div style={{ textAlign: "center" }}>
          <p className="track" style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "#85654D" }}>
            Where your nights take you
          </p>
          <h2 style={{ margin: "18px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(34px, 3.8vw, 52px)", color: "#5A4031" }}>
            Use your pass here
          </h2>
          <p className="ital" style={{ margin: "14px 0 0", fontSize: 23, color: "#6B4F3A" }}>
            Five Fracspace stays, one set of nights.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 34, marginTop: 44 }}>
          {POLAROID_STAYS.map((st) => (
            <div
              key={st.id}
              data-property-id={st.apiId}
              style={{
                position: "relative",
                background: "#FFFFFF",
                padding: "12px 12px 20px",
                boxShadow: "0 16px 36px rgba(60, 38, 24, 0.14)",
                transform: `rotate(${st.rot}deg)`,
              }}
            >
              <img src={st.img} alt={st.alt} style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12, padding: "16px 6px 0", flexWrap: "wrap" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 500, color: "#5A4031" }}>{st.title}</h3>
                  <p className="ital" style={{ margin: "4px 0 0", fontSize: 18, color: "#7A604F" }}>{st.sub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openHotel(st.id)}
                  className="pill"
                  style={{ minHeight: 44, padding: "0 18px", fontSize: "11.5px", border: "1.3px solid #6B4F3A", color: "#6B4F3A" }}
                >
                  View <ArrowRightIcon color="currentColor" />
                </button>
              </div>

              <div className="float-stamp" style={{ position: "absolute", top: -16, right: 14, transform: "rotate(8deg)", background: "#FBF5F0", padding: 6, boxShadow: "0 6px 14px rgba(60, 38, 24, 0.16)" }}>
                <div style={{ border: "1.4px dashed #C29A7E", width: 76, padding: "8px 4px 6px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  {st.icon === "palm" && (
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 22c0-6 1-10 3-13" />
                      <path d="M15 9c-3-2-7-1-9 1M15 9c-1-3-4-5-7-4M15 9c1-3 4-4 7-3M15 9c3 0 5 2 6 4" />
                    </svg>
                  )}
                  {st.icon === "mountain" && (
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 20l7-12 4 6 3-4 6 10z" />
                    </svg>
                  )}
                  {st.icon === "city" && (
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 21V10l5-3v14M8 21V4h7v17M15 21V11h6v10" />
                      <path d="M1 21h22" />
                    </svg>
                  )}
                  <span style={{ fontSize: "8.5px", fontWeight: 600, letterSpacing: "0.18em", color: "#85654D" }}>{st.stamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="ital" style={{ margin: "30px 0 0", textAlign: "center", fontSize: 19, color: "#7A604F" }}>
          Top-ups with pass nights: Banjara Hills suite +₹1,000, Avtara Vida pool 1BHK +₹1,500, One More Sunset +₹2,000.
        </p>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: "#F6E6DB", marginTop: 110, padding: "100px 24px 110px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ textAlign: "center" }}>
            <p className="track" style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "#85654D" }}>Your route</p>
            <h2 style={{ margin: "18px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(34px, 3.8vw, 52px)", color: "#5A4031" }}>
              How passes work
            </h2>
          </div>

          <div style={{ position: "relative", marginTop: 56 }}>
            <svg className="routeline" aria-hidden="true" viewBox="0 0 1180 120" preserveAspectRatio="none" style={{ position: "absolute", left: 0, right: 0, top: 10, width: "100%", height: 120 }}>
              <path d="M140 50 C 300 -10, 440 110, 590 50 S 880 -10, 1040 50" fill="none" stroke="#C29A7E" strokeWidth="1.6" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol style={{ position: "relative", listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 30, textAlign: "center" }}>
              {[
                { n: 1, title: "Pick a pass", text: "3, 5 or 7 nights, usable at any Fracspace hotel.", icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M8 6v12" strokeDasharray="2 2" /><path d="M12 10h6M12 14h4" /></svg> },
                { n: 2, title: "Verify email & phone", text: "A one-time code confirms both. They become your login.", icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2M9 7h6M9 10h6" /></svg> },
                { n: 3, title: "Pay once", text: "Pass price plus 5% GST. Validity starts the day you buy.", icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg> },
                { n: 4, title: "Book your nights", text: "Open any Fracspace hotel, pick dates and a room.", icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6B4F3A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M3 18v2M21 18v2" /><path d="M7 9V7h4v2M13 9V7h4v2" /></svg> },
              ].map((step) => (
                <li key={step.n} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ position: "relative", width: 104, height: 104, borderRadius: "50%", background: "#FBF5F0", border: "1.4px solid #C9A68C", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px rgba(60, 38, 24, 0.10)" }}>
                    {step.icon}
                    <span style={{ position: "absolute", top: -6, right: -6, width: 34, height: 34, borderRadius: "50%", background: "#6B4F3A", color: "#FFFFFF", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {step.n}
                    </span>
                  </div>
                  <h3 className="track" style={{ margin: "22px 0 0", fontSize: 13, fontWeight: 600, letterSpacing: "0.2em", color: "#5A4031" }}>
                    {step.title}
                  </h3>
                  <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.55, color: "#7A604F", maxWidth: 240 }}>
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: 860, margin: "0 auto", padding: "110px 24px 120px" }}>
        <p className="track" style={{ margin: 0, textAlign: "center", fontSize: 13, fontWeight: 500, color: "#85654D" }}>
          Before you go
        </p>
        <h2 style={{ margin: "18px 0 36px", textAlign: "center", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: "clamp(34px, 3.8vw, 52px)", color: "#5A4031" }}>
          Questions
        </h2>
        <details style={{ borderTop: "1px solid #EAD9CC", padding: "18px 0" }}>
          <summary style={{ fontSize: "17.5px", fontWeight: 600, cursor: "pointer", minHeight: 28 }}>
            Can I split my nights across trips?
          </summary>
          <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.6, color: "#7A604F" }}>
            Yes. Use them in one trip or across several within your pass&apos;s validity. A single night is fine.
          </p>
        </details>
        <details style={{ borderTop: "1px solid #EAD9CC", padding: "18px 0" }}>
          <summary style={{ fontSize: "17.5px", fontWeight: 600, cursor: "pointer", minHeight: 28 }}>
            Can I use pass nights for a suite?
          </summary>
          <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.6, color: "#7A604F" }}>
            Yes, with a ₹1,500 upgrade. Pass nights cover every room at One More Sunset, Hilltop Munnar and both Dreamscape hotels, except the suites at Dreamscape Banjara Hills. Stay passes can&apos;t be used at Fracspace Abode-I.
          </p>
        </details>
        <details style={{ borderTop: "1px solid #EAD9CC", padding: "18px 0" }}>
          <summary style={{ fontSize: "17.5px", fontWeight: 600, cursor: "pointer", minHeight: 28 }}>
            What happens to nights I don&apos;t use?
          </summary>
          <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.6, color: "#7A604F" }}>
            [YOUR POLICY ON UNUSED NIGHTS]
          </p>
        </details>
        <details style={{ borderTop: "1px solid #EAD9CC", borderBottom: "1px solid #EAD9CC", padding: "18px 0" }}>
          <summary style={{ fontSize: "17.5px", fontWeight: 600, cursor: "pointer", minHeight: 28 }}>
            Where does the food and drinks discount apply?
          </summary>
          <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.6, color: "#7A604F" }}>
            At the restaurant at Hilltop Munnar: 15% off with the Escape Pass, 20% off with Unwind and Retreat.
          </p>
        </details>
      </section>
    </main>
  );
}

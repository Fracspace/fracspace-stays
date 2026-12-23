"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";
import {
  HOTELS,
  PASSES,
  addDays,
  addMonths,
  comboLabel,
  inr,
  iso,
  nice,
} from "@/data/stays";
import { CloseIcon } from "@/components/Icons";

const firstOf = (isoStr: string) => isoStr.slice(0, 8) + "01";
const addMonthsIso = (isoStr: string, n: number) => {
  const d = new Date(isoStr + "T00:00:00");
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  return iso(d);
};

export function Modals() {
  const {
    modal,
    view,
    hotelId,
    roomId,
    checkIn,
    checkOut,
    calPick,
    calMonth,
    method,
    today,
    authMode,
    authStep,
    name,
    email,
    phone,
    loginVal,
    otp,
    err,
    account,
    buyStep,
    passId,
    comboIdx,
    passLeft,
    closeModal,
    setName,
    setEmail,
    setPhone,
    setLoginVal,
    setOtp,
    authSwitch,
    authNext,
    setComboIdx,
    buyContinue,
    buyBack,
    payPass,
    setCalPick,
    setCalMonth,
    pickDay,
    calClear,
    payRoom,
  } = useStays();

  if (!modal) return null;

  const P = PASSES.find((p) => p.id === passId) || PASSES[0];
  const H = HOTELS[hotelId];
  const room = H.rooms.find((r) => r.id === roomId) || H.rooms[0];
  const left = passLeft(room.cat);
  const activeMethod = method === "pass" && left > 0 ? "pass" : "pay";
  const diffDays = (a: string, b: string) =>
    Math.round(
      (new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) /
        86400000
    );
  const stayN = checkIn && checkOut ? diffDays(checkIn, checkOut) : 0;
  const nights = stayN > 0 ? stayN : 1;

  // Auth modal
  if (modal === "auth") {
    const authWhere =
      authMode === "signup" ? `+91 ${phone} and ${email}` : loginVal;
    const authTitle =
      authStep === "otp"
        ? "Enter the code"
        : authMode === "signup"
        ? "Verify your details"
        : "Log in";
    const authSub =
      authStep === "otp"
        ? `Sent to ${authWhere}.`
        : authMode === "signup"
        ? "Your verified email and phone become your login."
        : "We'll send you a one-time code.";

    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(60, 38, 24, 0.6)",
          zIndex: 50,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "64px 16px",
          overflowY: "auto",
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="au-title"
          style={{
            background: "#FFFFFF",
            borderRadius: 20,
            width: "100%",
            maxWidth: 480,
            padding: 30,
            boxShadow: "0 24px 60px rgba(60, 38, 24, 0.35)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
            <div>
              <h2 id="au-title" style={{ margin: 0, fontFamily: "var(--font-montserrat)", fontWeight: 700, fontSize: 28 }}>
                {authTitle}
              </h2>
              <p style={{ margin: "6px 0 0", fontSize: 15, color: "#7A604F" }}>{authSub}</p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={closeModal}
              style={{
                flex: "none",
                width: 44,
                height: 44,
                borderRadius: 10,
                border: "1px solid #EAD9CC",
                background: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CloseIcon />
            </button>
          </div>

          {authStep === "form" && authMode === "signup" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
              <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 }}>
                Full name
                <input
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ minHeight: 48, padding: "0 14px", border: "1.5px solid #D9C3B2", borderRadius: 10, fontWeight: 400 }}
                />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 }}>
                Email
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ minHeight: 48, padding: "0 14px", border: "1.5px solid #D9C3B2", borderRadius: 10, fontWeight: 400 }}
                />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 }}>
                Mobile number
                <span style={{ display: "flex", gap: 8 }}>
                  <span style={{ minHeight: 48, padding: "0 14px", border: "1.5px solid #D9C3B2", borderRadius: 10, display: "flex", alignItems: "center", fontWeight: 400, background: "#F8EFE8" }}>
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ flex: 1, minWidth: 0, minHeight: 48, padding: "0 14px", border: "1.5px solid #D9C3B2", borderRadius: 10, fontWeight: 400 }}
                  />
                </span>
              </label>
            </div>
          )}

          {authStep === "form" && authMode === "login" && (
            <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, marginTop: 20 }}>
              Email or mobile number
              <input
                type="text"
                autoComplete="username"
                value={loginVal}
                onChange={(e) => setLoginVal(e.target.value)}
                style={{ minHeight: 48, padding: "0 14px", border: "1.5px solid #D9C3B2", borderRadius: 10, fontWeight: 400 }}
              />
            </label>
          )}

          {authStep === "otp" && (
            <>
              <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, marginTop: 20 }}>
                One-time code
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  style={{ minHeight: 56, padding: "0 16px", border: "1.5px solid #D9C3B2", borderRadius: 10, fontSize: 24, letterSpacing: "0.3em", fontWeight: 600 }}
                />
              </label>
              <p style={{ margin: "10px 0 0", fontSize: 14, color: "#7A604F" }}>
                Prototype: use code 123456.
              </p>
            </>
          )}

          {err && (
            <p role="alert" style={{ margin: "14px 0 0", color: "#A3302A", fontSize: 15 }}>
              {err}
            </p>
          )}

          <button
            type="button"
            onClick={authNext}
            style={{
              width: "100%",
              minHeight: 52,
              marginTop: 22,
              borderRadius: 12,
              border: "none",
              background: "#6B4F3A",
              color: "#FFFFFF",
              fontWeight: 600,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            {authStep === "otp" ? "Verify" : "Send OTP"}
          </button>

          {authStep === "form" && (
            <button
              type="button"
              onClick={authSwitch}
              style={{
                width: "100%",
                minHeight: 44,
                marginTop: 8,
                border: "none",
                background: "none",
                color: "#85654D",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {authMode === "signup"
                ? "Already booked with us? Log in"
                : "New here? Sign up with email and phone"}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Buy pass modal
  if (modal === "buy") {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(60, 38, 24, 0.6)",
          zIndex: 50,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "40px 16px",
          overflowY: "auto",
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="buy-title"
          style={{
            background: "#FFFFFF",
            borderRadius: 20,
            width: "100%",
            maxWidth: 760,
            padding: 30,
            boxShadow: "0 24px 60px rgba(60, 38, 24, 0.35)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
            <div>
              <div style={{ fontSize: 14, color: "#7A604F" }}>
                {P.name} · {P.nights} nights
              </div>
              <h2 id="buy-title" style={{ margin: "6px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 700, fontSize: 28 }}>
                {buyStep === "combo" ? "Your stay pass" : "Review and pay"}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={closeModal}
              style={{
                flex: "none",
                width: 44,
                height: 44,
                borderRadius: 10,
                border: "1px solid #EAD9CC",
                background: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CloseIcon />
            </button>
          </div>

          {buyStep === "combo" ? (
            <>
              <fieldset style={{ border: "none", padding: 0, margin: "20px 0 0" }}>
                <legend style={{ fontSize: "15.5px", color: "#7A604F", padding: 0, marginBottom: 12 }}>
                  Your {P.nights} nights work at One More Sunset, Hilltop Munnar and
                  both Dreamscape hotels (not Fracspace Abode-I). A suite at
                  Dreamscape Banjara Hills is ₹1,500 extra.
                </legend>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 10 }}>
                  {P.combos.map((c, i) => (
                    <label
                      key={i}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                        padding: "14px 16px",
                        borderRadius: 12,
                        cursor: "pointer",
                        border: comboIdx === i ? "2px solid #6B4F3A" : "1px solid #EAD9CC",
                        background: comboIdx === i ? "#F6E9E0" : "#FFFFFF",
                      }}
                    >
                      <input
                        type="radio"
                        name="combo"
                        checked={comboIdx === i}
                        onChange={() => setComboIdx(i)}
                        style={{ width: 20, height: 20, accentColor: "#6B4F3A", flex: "none", margin: "2px 0 0" }}
                      />
                      <span style={{ fontSize: "15.5px", lineHeight: 1.45 }}>{comboLabel(c)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginTop: 24 }}>
                <span style={{ fontSize: 16 }}>
                  {inr(P.total)} <span style={{ color: "#7A604F" }}>incl. GST</span>
                </span>
                <button
                  type="button"
                  onClick={buyContinue}
                  style={{
                    minHeight: 52,
                    padding: "0 28px",
                    borderRadius: 12,
                    border: "none",
                    background: "#6B4F3A",
                    color: "#FFFFFF",
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: "pointer",
                  }}
                >
                  Continue
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 10, background: "#E7F3EC", color: "#1F5E3D", fontSize: 15 }}>
                <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" stroke="#1F7A4D" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Verified +91 {account?.phone || ""} and {account?.email || ""}
              </div>
              <dl style={{ margin: "20px 0 0", display: "grid", gridTemplateColumns: "1fr auto", gap: "12px 20px", fontSize: 16 }}>
                <dt style={{ color: "#7A604F" }}>{P.name}</dt>
                <dd style={{ margin: 0, textAlign: "right" }}>{inr(P.price)}</dd>
                <dt style={{ color: "#7A604F" }}>Use at</dt>
                <dd style={{ margin: 0, textAlign: "right" }}>{comboLabel(P.combos[comboIdx])}</dd>
                <dt style={{ color: "#7A604F" }}>GST 5%</dt>
                <dd style={{ margin: 0, textAlign: "right" }}>{inr(P.total - P.price)}</dd>
                <dt style={{ fontWeight: 700, borderTop: "1px solid #EAD9CC", paddingTop: 12 }}>Total</dt>
                <dd style={{ margin: 0, textAlign: "right", fontWeight: 700, borderTop: "1px solid #EAD9CC", paddingTop: 12 }}>
                  {inr(P.total)}
                </dd>
              </dl>
              <p style={{ margin: "14px 0 0", fontSize: 14, color: "#7A604F" }}>
                Valid until {nice(addMonths(P.months))}. Payment gateway: [YOUR GATEWAY].
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={buyBack}
                  style={{ minHeight: 52, padding: "0 20px", borderRadius: 12, border: "1.5px solid #D9C3B2", background: "#FFFFFF", color: "#3A2A21", fontWeight: 600, cursor: "pointer" }}
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={payPass}
                  style={{ minHeight: 54, padding: "0 30px", borderRadius: 12, border: "none", background: "#6B4F3A", color: "#FFFFFF", fontWeight: 600, fontSize: 16, cursor: "pointer" }}
                >
                  Pay {inr(P.total)}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Date calendar modal
  if (modal === "cal") {
    const checkOutMax =
      activeMethod === "pass" && checkIn && left > 0 ? addDays(checkIn, left) : "";
    const calMax = view === "hotel" ? checkOutMax : "";
    const calStart = calMonth || firstOf(checkIn || today);
    const prevOff = calStart <= firstOf(today);
    const calN = checkIn && checkOut ? diffDays(checkIn, checkOut) : 0;

    const longOf = (isoStr: string) =>
      isoStr
        ? new Date(isoStr + "T00:00:00").toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "Add date";

    const chip = (on: boolean): React.CSSProperties => ({
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 4,
      padding: "12px 16px",
      borderRadius: 14,
      font: "inherit",
      cursor: "pointer",
      textAlign: "left",
      background: "#FFFFFF",
      border: on ? "2px solid #6B4F3A" : "1.5px dashed #D9C3B2",
    });

    const months = [0, 1].map((k) => {
      const m0 = addMonthsIso(calStart, k);
      const d0 = new Date(m0 + "T00:00:00");
      const lead = (d0.getDay() + 6) % 7;
      const count = new Date(d0.getFullYear(), d0.getMonth() + 1, 0).getDate();
      const days: Array<{
        key: string;
        n: string;
        off: boolean;
        aria: string;
        sel: "true" | "false";
        isoStr: string;
        style: React.CSSProperties;
      }> = [];

      for (let i = 0; i < lead; i++) {
        days.push({
          key: `empty-${i}`,
          n: "",
          off: true,
          aria: "",
          sel: "false",
          isoStr: "",
          style: { visibility: "hidden", height: 44 },
        });
      }

      for (let n = 1; n <= count; n++) {
        const dIso = m0.slice(0, 8) + String(n).padStart(2, "0");
        const isIn = dIso === checkIn;
        const isOut = dIso === checkOut;
        const inRange = !!(checkIn && checkOut && dIso > checkIn && dIso < checkOut);
        const off =
          dIso < today ||
          !!(calPick === "out" && checkIn && dIso > checkIn && calMax && dIso > calMax);

        const st: React.CSSProperties = {
          height: 44,
          border: "none",
          font: "inherit",
          fontSize: 15,
          padding: 0,
          cursor: off ? "not-allowed" : "pointer",
          color: off ? "#CDB9AA" : isIn || isOut ? "#FFFFFF" : "#3A2A21",
          background: isIn || isOut ? "#6B4F3A" : inRange ? "#F3DCCB" : "transparent",
          fontWeight: isIn || isOut ? 600 : dIso === today ? 700 : 400,
          borderRadius:
            isIn && checkIn && checkOut
              ? "999px 0 0 999px"
              : isOut && checkIn && checkOut
              ? "0 999px 999px 0"
              : inRange
              ? 0
              : 999,
          textDecoration: dIso === today && !isIn && !isOut ? "underline" : "none",
          textUnderlineOffset: "4px",
        };

        const aria =
          new Date(dIso + "T00:00:00").toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          }) + (isIn ? ", check-in" : isOut ? ", check-out" : off ? ", not available" : "");

        days.push({
          key: dIso,
          n: String(n),
          off,
          aria,
          sel: isIn || isOut || inRange ? "true" : "false",
          isoStr: dIso,
          style: st,
        });
      }

      return {
        label: d0.toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
        days,
      };
    });

    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(60, 38, 24, 0.6)",
          zIndex: 60,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "56px 12px",
          overflowY: "auto",
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cal-title"
          style={{
            position: "relative",
            background: "#FBF5F0",
            borderRadius: 24,
            width: "100%",
            maxWidth: 780,
            padding: "28px 28px 24px",
            boxShadow: "0 24px 60px rgba(60, 38, 24, 0.35)",
            overflow: "hidden",
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 400 40" style={{ position: "absolute", top: 18, right: 70, width: 220, height: 30, opacity: 0.5 }}>
            <path d="M4 30 C 90 4, 200 40, 330 12" fill="none" stroke="#C29A7E" strokeWidth="1.4" strokeDasharray="3 6" />
            <path d="M330 12l14-4-6 13-2-6z" fill="none" stroke="#C29A7E" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
            <div>
              <span className="track" style={{ fontSize: 11, fontWeight: 600, color: "#85654D" }}>
                {view === "hotel" ? H.name : "Fracspace Stays"}
              </span>
              <h2 id="cal-title" style={{ margin: "8px 0 0", fontFamily: "var(--font-montserrat)", fontWeight: 300, fontSize: 28, color: "#3B2A20" }}>
                {calPick === "out" && checkIn ? "Now pick your check-out" : "When do you arrive?"}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close calendar"
              onClick={closeModal}
              style={{
                flex: "none",
                width: 44,
                height: 44,
                borderRadius: 999,
                border: "1.5px solid #D9C3B2",
                background: "#FFFFFF",
                color: "#5A4031",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <CloseIcon size={16} color="#5A4031" />
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, marginTop: 20 }}>
            <button type="button" onClick={() => setCalPick("in")} style={chip(calPick === "in" || !checkIn)}>
              <span className="track" style={{ fontSize: "10.5px", fontWeight: 600, color: "#85654D" }}>Check-in</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#3B2A20" }}>{longOf(checkIn)}</span>
            </button>
            <button type="button" onClick={() => checkIn && setCalPick("out")} style={chip(calPick === "out" && !!checkIn)}>
              <span className="track" style={{ fontSize: "10.5px", fontWeight: 600, color: "#85654D" }}>Check-out</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#3B2A20" }}>{longOf(checkOut)}</span>
            </button>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 22 }}>
            <button
              type="button"
              aria-label="Previous month"
              disabled={prevOff}
              onClick={() => !prevOff && setCalMonth(addMonthsIso(calStart, -1))}
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                border: "1.5px solid #D9C3B2",
                background: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: prevOff ? "not-allowed" : "pointer",
                opacity: prevOff ? 0.35 : 1,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3L5 8l5 5" stroke="#5A4031" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span aria-live="polite" style={{ fontSize: 14, color: "#7A604F" }}>
              {calPick === "out" && checkIn
                ? calMax
                  ? `Pass nights allow up to ${nice(calMax)}`
                  : "Tap your check-out date"
                : "Tap your check-in date"}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setCalMonth(addMonthsIso(calStart, 1))}
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                border: "1.5px solid #D9C3B2",
                background: "#FFFFFF",
                color: "#5A4031",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 3l5 5-5 5" stroke="#5A4031" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="calmonths" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 36, marginTop: 10 }}>
            {months.map((m) => (
              <div key={m.label} style={{ minWidth: 0 }}>
                <h3 style={{ margin: "0 0 8px", textAlign: "center", fontFamily: "var(--font-montserrat)", fontWeight: 500, fontSize: 17, color: "#5A4031" }}>
                  {m.label}
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}>
                  {["MO", "TU", "WE", "TH", "FR", "SA", "SU"].map((wd) => (
                    <span key={wd} aria-hidden="true" style={{ textAlign: "center", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", color: "#A0806A", padding: "6px 0" }}>
                      {wd}
                    </span>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", rowGap: 4 }}>
                  {m.days.map((d) => (
                    <button
                      key={d.key}
                      type="button"
                      className="calday"
                      disabled={d.off}
                      aria-label={d.aria}
                      aria-pressed={d.sel}
                      onClick={() => d.isoStr && pickDay(d.isoStr)}
                      style={d.style}
                    >
                      {d.n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 22, paddingTop: 18, borderTop: "1px dashed #D9C3B2" }}>
            <button
              type="button"
              onClick={calClear}
              style={{ minHeight: 44, padding: "0 6px", border: "none", background: "none", color: "#85654D", font: "inherit", fontWeight: 600, textDecoration: "underline", cursor: "pointer" }}
            >
              Clear dates
            </button>
            <span style={{ fontSize: 15, fontWeight: 600, color: "#5A4031" }}>
              {calN > 0 ? `${calN} ${calN === 1 ? "night" : "nights"}` : "No dates yet"}
            </span>
            <button
              type="button"
              onClick={closeModal}
              style={{ minHeight: 48, padding: "0 28px", borderRadius: 999, border: "none", background: "#6B4F3A", color: "#FFFFFF", font: "inherit", fontWeight: 600, cursor: "pointer" }}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Room payment modal
  if (modal === "roompay") {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(60, 38, 24, 0.6)",
          zIndex: 50,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "64px 16px",
          overflowY: "auto",
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rp-title"
          style={{
            background: "#FFFFFF",
            borderRadius: 20,
            width: "100%",
            maxWidth: 520,
            padding: 30,
            boxShadow: "0 24px 60px rgba(60, 38, 24, 0.35)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
            <h2 id="rp-title" style={{ margin: 0, fontFamily: "var(--font-montserrat)", fontWeight: 700, fontSize: 28 }}>
              Review and pay
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={closeModal}
              style={{
                flex: "none",
                width: 44,
                height: 44,
                borderRadius: 10,
                border: "1px solid #EAD9CC",
                background: "#FFFFFF",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CloseIcon />
            </button>
          </div>

          <dl style={{ margin: "20px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "12px 20px", fontSize: 16 }}>
            <dt style={{ color: "#7A604F" }}>Hotel</dt>
            <dd style={{ margin: 0, textAlign: "right" }}>{H.name}</dd>
            <dt style={{ color: "#7A604F" }}>Room</dt>
            <dd style={{ margin: 0, textAlign: "right" }}>{room.name} · assigned at check-in</dd>
            <dt style={{ color: "#7A604F" }}>Dates</dt>
            <dd style={{ margin: 0, textAlign: "right" }}>
              {checkIn ? `${nice(checkIn)} → ${nice(addDays(checkIn, nights))}` : ""}
            </dd>
            <dt style={{ color: "#7A604F" }}>Room charges</dt>
            <dd style={{ margin: 0, textAlign: "right" }}>
              {inr(room.rate)} × {nights} = {inr(room.rate * nights)}
            </dd>
            <dt style={{ color: "#7A604F" }}>Taxes</dt>
            <dd style={{ margin: 0, textAlign: "right" }}>[GST %]</dd>
            <dt style={{ fontWeight: 700, borderTop: "1px solid #EAD9CC", paddingTop: 12 }}>Total</dt>
            <dd style={{ margin: 0, textAlign: "right", fontWeight: 700, borderTop: "1px solid #EAD9CC", paddingTop: 12 }}>
              {inr(room.rate * nights)} + GST
            </dd>
          </dl>

          <button
            type="button"
            onClick={payRoom}
            style={{
              width: "100%",
              minHeight: 54,
              marginTop: 24,
              borderRadius: 12,
              border: "none",
              background: "#6B4F3A",
              color: "#FFFFFF",
              fontWeight: 600,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            Pay and confirm
          </button>
        </div>
      </div>
    );
  }

  return null;
}

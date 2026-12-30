"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";
import { iso } from "@/data/stays";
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
    propertyDetail,
    checkIn,
    checkOut,
    calPick,
    calMonth,
    calendarDays,
    calendarLoading,
    today,
    authMode,
    authStep,
    name,
    email,
    phone,
    otp,
    sentTo,
    resendSeconds,
    err,
    authLoading,
    closeModal,
    setName,
    setEmail,
    setPhone,
    setOtp,
    setAuthMode,
    setAuthStep,
    authNext,
    resendOtp,
    setCalPick,
    setCalMonth,
    pickDay,
    calClear,
  } = useStays();

  if (!modal) return null;

  const diffDays = (a: string, b: string) =>
    Math.round(
      (new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) /
        86400000
    );

  // Auth modal
  if (modal === "auth") {
    const authTitle =
      authStep === "otp"
        ? "Enter the code"
        : authStep === "details"
        ? "Create your account"
        : "Sign in or sign up";
    const authSub =
      authStep === "otp"
        ? `Code sent to ${sentTo}.`
        : authStep === "details"
        ? "Enter your mobile number, name, and email to get your SMS code."
        : "We'll send a one-time code by SMS.";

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

          {authStep === "form" && authMode === "phone" && (
            <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, marginTop: 20 }}>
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
          )}

          {authStep === "form" && authMode === "email" && (
            <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, marginTop: 20 }}>
              Email
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ minHeight: 48, padding: "0 14px", border: "1.5px solid #D9C3B2", borderRadius: 10, fontWeight: 400 }}
              />
            </label>
          )}

          {authStep === "details" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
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
            </div>
          )}

          {authStep === "otp" && (
            <>
              <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, marginTop: 20 }}>
                6-digit code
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
              <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14, color: "#7A604F" }}>
                <span>Valid for 10 minutes</span>
                <button
                  type="button"
                  disabled={resendSeconds > 0 || authLoading}
                  onClick={resendOtp}
                  style={{
                    border: "none",
                    background: "none",
                    padding: 0,
                    color: resendSeconds > 0 ? "#A0806A" : "#6B4F3A",
                    fontWeight: 600,
                    cursor: resendSeconds > 0 ? "default" : "pointer",
                    textDecoration: resendSeconds > 0 ? "none" : "underline",
                  }}
                >
                  {resendSeconds > 0 ? `Resend in ${resendSeconds}s` : "Resend code"}
                </button>
              </div>
            </>
          )}

          {err && (
            <p role="alert" style={{ margin: "14px 0 0", color: "#A3302A", fontSize: 15 }}>
              {err}
            </p>
          )}

          <button
            type="button"
            disabled={authLoading}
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
              cursor: authLoading ? "wait" : "pointer",
              opacity: authLoading ? 0.7 : 1,
            }}
          >
            {authLoading
              ? authStep === "otp"
                ? "Verifying..."
                : "Sending code..."
              : authStep === "otp"
              ? "Verify"
              : "Send code"}
          </button>

          {authStep === "form" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 8 }}>
              <button
                type="button"
                onClick={() => setAuthMode(authMode === "phone" ? "email" : "phone")}
                style={{
                  width: "100%",
                  minHeight: 40,
                  border: "none",
                  background: "none",
                  color: "#85654D",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {authMode === "phone"
                  ? "Log in with email instead"
                  : "Use mobile number instead"}
              </button>
              <button
                type="button"
                onClick={() => setAuthStep("details")}
                style={{
                  width: "100%",
                  minHeight: 40,
                  border: "none",
                  background: "none",
                  color: "#6B4F3A",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                New here? Sign up
              </button>
            </div>
          )}

          {authStep === "details" && (
            <button
              type="button"
              onClick={() => setAuthStep("form")}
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
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>
    );
  }

  // Date calendar modal
  if (modal === "cal") {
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
        const dayInfo = view === "hotel" ? calendarDays[dIso] : undefined;
        // A checkout day may be a sold-out night: guest doesn't sleep there.
        const isPickingCheckout = calPick === "out" && checkIn && dIso > checkIn;
        const soldOutNight =
          dayInfo !== undefined && dayInfo.bookable === false && !isPickingCheckout;
        const off = dIso < today || soldOutNight;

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
          textDecoration:
            dIso === today && !isIn && !isOut
              ? "underline"
              : soldOutNight
              ? "line-through"
              : "none",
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
            <div>
              <span className="track" style={{ fontSize: 11, fontWeight: 600, color: "#85654D" }}>
                {view === "hotel" && propertyDetail ? propertyDetail.name : "Fracspace Collective"}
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
              {calendarLoading
                ? "Checking availability..."
                : calPick === "out" && checkIn
                ? "Tap your check-out date"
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

  return null;
}

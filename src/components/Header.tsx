"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";

export function Header() {
  const {
    view,
    scrolled,
    modal,
    menuOpen,
    loggedIn,
    passNightsLeft,
    passCatalog,
    msg,
    msgOk,
    goHome,
    goHotels,
    goPasses,
    goAccount,
    openLogin,
    toggleMenu,
    clearMsg,
  } = useStays();

  const overlayHdr =
    (view === "home" || view === "passes") && !scrolled && !modal && !menuOpen;
  const hfg = overlayHdr ? "#FFFFFF" : "#5A4031";

  const navStyle = (on: boolean): React.CSSProperties => ({
    minHeight: 44,
    padding: "0 14px",
    border: "none",
    background: "none",
    cursor: "pointer",
    fontSize: "12.5px",
    fontWeight: on ? 600 : 500,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: hfg,
    textDecoration: on ? "underline" : "none",
    textUnderlineOffset: "8px",
    textDecorationThickness: "1px",
  });

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          transition: "background 0.3s, border-color 0.3s",
          marginBottom: view === "home" || view === "passes" ? -69 : 0,
          background: overlayHdr ? "transparent" : "#FBF5F0",
          borderBottom: overlayHdr
            ? "1px solid rgba(255, 255, 255, 0.22)"
            : "1px solid #EAD9CC",
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            aria-label="Fracspace Collective home"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              border: "none",
              background: "none",
              padding: "0 4px",
              minHeight: 44,
              justifyContent: "center",
              cursor: "pointer",
              color: hfg,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontWeight: 400,
                fontSize: 20,
                letterSpacing: "0.28em",
                lineHeight: 1,
              }}
            >
              FRACSPACE
            </span>
            <span
              style={{
                fontSize: "10.5px",
                fontWeight: 500,
                letterSpacing: "0.42em",
                lineHeight: 1,
              }}
            >
              COLLECTIVE
            </span>
          </button>

          <nav
            aria-label="Main"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              flexWrap: "wrap",
            }}
          >
            <span className="navlinks" style={{ display: "contents" }}>
              <button
                type="button"
                onClick={() => goHotels(false)}
                style={navStyle(view === "home" || view === "hotel")}
              >
                Hotels &amp; resorts
              </button>
              {(!passCatalog || passCatalog.enabled) && (
                <button
                  type="button"
                  onClick={() => goPasses(false)}
                  style={navStyle(view === "passes")}
                >
                  Stay passes
                </button>
              )}
            </span>

            {!loggedIn ? (
              <button
                type="button"
                className="hdrbtn"
                onClick={openLogin}
                style={{
                  minHeight: 44,
                  marginLeft: 10,
                  padding: "0 24px",
                  borderRadius: 999,
                  border: `1.2px solid ${hfg}`,
                  background: "none",
                  color: hfg,
                  fontSize: "12.5px",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Log in
              </button>
            ) : (
              <button
                type="button"
                className="hdrbtn"
                onClick={goAccount}
                style={{
                  minHeight: 44,
                  marginLeft: 10,
                  padding: "0 24px",
                  borderRadius: 999,
                  border: `1.2px solid ${hfg}`,
                  background: "none",
                  color: hfg,
                  fontSize: "12.5px",
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Account{passNightsLeft > 0 ? ` (${passNightsLeft})` : ""}
              </button>
            )}

            <button
              type="button"
              className="menubtn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={toggleMenu}
              style={{
                width: 44,
                height: 44,
                marginLeft: 4,
                borderRadius: 999,
                border: `1.2px solid ${hfg}`,
                background: "none",
                color: hfg,
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            </button>
          </nav>
        </div>

        {menuOpen && (
          <div
            style={{
              position: "absolute",
              left: 12,
              right: 12,
              top: "calc(100% + 8px)",
              background: "#FBF5F0",
              border: "1px solid #EAD9CC",
              borderRadius: 20,
              boxShadow: "0 18px 40px rgba(60, 38, 24, 0.18)",
              padding: 10,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <button
              type="button"
              onClick={() => goHotels(true)}
              className="track"
              style={{
                minHeight: 52,
                textAlign: "left",
                padding: "0 16px",
                border: "none",
                background: "none",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.2em",
                color: "#5A4031",
                cursor: "pointer",
              }}
            >
              Hotels &amp; resorts
            </button>
            {(!passCatalog || passCatalog.enabled) && (
              <button
                type="button"
                onClick={() => goPasses(true)}
                className="track"
                style={{
                  minHeight: 52,
                  textAlign: "left",
                  padding: "0 16px",
                  border: "none",
                  borderTop: "1px dashed #D9C3B2",
                  background: "none",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  color: "#5A4031",
                  cursor: "pointer",
                }}
              >
                Stay passes
              </button>
            )}
          </div>
        )}
      </header>

      {msg && (
        <div style={{ maxWidth: 1200, margin: "16px auto 0", padding: "0 24px" }}>
          <div
            role="status"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              padding: "6px 6px 6px 16px",
              borderRadius: 12,
              fontSize: 15,
              background: msgOk ? "#E7F3EC" : "#FBEAEA",
              color: msgOk ? "#1F5E3D" : "#A3302A",
            }}
          >
            <span>{msg}</span>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={clearMsg}
              style={{
                minWidth: 44,
                minHeight: 44,
                border: "none",
                background: "none",
                cursor: "pointer",
                color: "inherit",
                fontSize: 20,
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}

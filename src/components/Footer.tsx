"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";

export function Footer() {
  const { goHome, goHotels, goPasses, goLegal, openLogin, openHotel } = useStays();

  return (
    <footer
      style={{
        position: "relative",
        background: "#3B2A20",
        color: "#D9C3B2",
        fontSize: 15,
        overflow: "hidden",
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          top: 26,
          left: 0,
          width: "100%",
          height: 60,
          opacity: 0.18,
        }}
      >
        <path
          d="M0 40 C 200 10, 400 60, 600 30 S 1000 10, 1200 36"
          fill="none"
          stroke="#F3DCCB"
          strokeWidth="1.2"
          strokeDasharray="3 7"
        />
      </svg>

      <div
        style={{
          position: "relative",
          maxWidth: 1200,
          margin: "0 auto",
          padding: "72px 24px 36px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "44px 36px",
        }}
      >
        <div style={{ gridColumn: "span 1", minWidth: 0 }}>
          <button
            type="button"
            onClick={goHome}
            aria-label="Fracspace Stays home"
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 4,
              border: "none",
              background: "none",
              padding: 0,
              minHeight: 44,
              cursor: "pointer",
              color: "#FFFFFF",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-montserrat)",
                fontWeight: 400,
                fontSize: 24,
                letterSpacing: "0.28em",
                lineHeight: 1,
              }}
            >
              FRACSPACE
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.5em",
                lineHeight: 1,
                color: "#F3DCCB",
              }}
            >
              STAYS
            </span>
          </button>

          <p style={{ margin: "18px 0 0", lineHeight: 1.65, maxWidth: 300 }}>
            Hillside cottages, a poolside retreat in Goa and boutique city
            hotels, all owned by Fracspace. Book a night, or buy your nights
            ahead with a stay pass.
          </p>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 22,
              flexWrap: "wrap",
            }}
          >
            <a
              href="#"
              aria-label="Fracspace Stays on Instagram"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 46,
                height: 46,
                borderRadius: 14,
                background: "rgba(243, 220, 203, 0.08)",
                border: "1px solid rgba(243, 220, 203, 0.16)",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F3DCCB"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="#F3DCCB" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Fracspace Stays on Facebook"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 46,
                height: 46,
                borderRadius: 14,
                background: "rgba(243, 220, 203, 0.08)",
                border: "1px solid rgba(243, 220, 203, 0.16)",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F3DCCB"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
              </svg>
            </a>
            <a
              href="https://wa.me/919880626111"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Fracspace Stays on WhatsApp"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 46,
                height: 46,
                borderRadius: 14,
                background: "rgba(243, 220, 203, 0.08)",
                border: "1px solid rgba(243, 220, 203, 0.16)",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F3DCCB"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20l1.3-4A8 8 0 1 1 8.6 19z" />
                <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Fracspace Stays on YouTube"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 46,
                height: 46,
                borderRadius: 14,
                background: "rgba(243, 220, 203, 0.08)",
                border: "1px solid rgba(243, 220, 203, 0.16)",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F3DCCB"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                <path d="M10 9.5v5l4.5-2.5z" fill="#F3DCCB" />
              </svg>
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 15,
              fontWeight: 600,
              color: "#FFFFFF",
              margin: "0 0 18px",
              letterSpacing: "0.02em",
            }}
          >
            Explore
          </h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <li>
              <button type="button" className="flink" onClick={goHome}>
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => goHotels(false)}
              >
                Hotels &amp; resorts
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => goPasses(false)}
              >
                Stay passes
              </button>
            </li>
            <li>
              <button type="button" className="flink" onClick={openLogin}>
                Log in
              </button>
            </li>
            <li>
              <a
                className="flink"
                href="https://fracspace.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#F3C98B" }}
              >
                Fracspace.com ↗
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 15,
              fontWeight: 600,
              color: "#FFFFFF",
              margin: "0 0 18px",
              letterSpacing: "0.02em",
            }}
          >
            Our stays
          </h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => openHotel("goa")}
              >
                One More Sunset, Goa
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => openHotel("munnar")}
              >
                Hilltop Munnar
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => openHotel("banjara")}
              >
                Dreamscape Banjara Hills
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => openHotel("ou")}
              >
                Dreamscape OU Colony
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => openHotel("abode")}
              >
                Fracspace Abode-I
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => openHotel("avtara")}
              >
                Avtara Vida, Goa
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 15,
              fontWeight: 600,
              color: "#FFFFFF",
              margin: "0 0 18px",
              letterSpacing: "0.02em",
            }}
          >
            Contact
          </h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <li>
              <a className="flink" href="mailto:stay@fracspace.com">
                stay@fracspace.com
              </a>
            </li>
            <li>
              <a className="flink" href="tel:+919880626111">
                +91 98806 26111
              </a>
            </li>
          </ul>

          <h2
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 15,
              fontWeight: 600,
              color: "#FFFFFF",
              margin: "26px 0 18px",
              letterSpacing: "0.02em",
            }}
          >
            Legal
          </h2>
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => goLegal("terms")}
              >
                Terms of service
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => goLegal("privacy")}
              >
                Privacy policy
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flink"
                onClick={() => goLegal("cancellation")}
              >
                Cancellation &amp; refund policy
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          maxWidth: 1200,
          margin: "0 auto",
          padding: "20px 24px 28px",
          borderTop: "1px solid rgba(243, 220, 203, 0.16)",
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
          fontSize: "13.5px",
          color: "#B89B86",
        }}
      >
        <span>© 2026 Fracspace Stays. All rights reserved.</span>
        <span className="ital" style={{ fontSize: 16 }}>
          Every stay, one set of nights.
        </span>
      </div>
    </footer>
  );
}

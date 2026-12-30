"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";

interface Section {
  heading: string;
  body: string[];
}

const LEGAL_CONTENT: Record<
  "terms" | "privacy" | "cancellation",
  { eyebrow: string; title: string; updated: string; sections: Section[] }
> = {
  terms: {
    eyebrow: "Legal",
    title: "Terms of service",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "1. Overview",
        body: [
          "Welcome to Fracspace Collective. By accessing our website, purchasing a Stay Pass, or booking a room at any Fracspace property, you agree to these Terms of Service.",
        ],
      },
      {
        heading: "2. Bookings & Check-in",
        body: [
          "All reservations are subject to room availability for your selected dates. Specific room or cottage numbers are assigned at check-in.",
          "Guests must present a valid government-issued photo ID at check-in. Standard check-in and check-out times apply at each property.",
        ],
      },
      {
        heading: "3. Stay Passes",
        body: [
          "Stay Passes (Escape 3 nights, Unwind 5 nights, Retreat 7 nights) are valid from the date of purchase for 6, 9, or 12 months respectively.",
          "Pass nights may be redeemed at One More Sunset (Goa), Avtara Vida (Calangute, Goa), Hilltop Munnar, Dreamscape Banjara Hills, and Dreamscape OU Colony. Stay Passes cannot be used at Fracspace Abode-I.",
          "Suites at Dreamscape Banjara Hills require an upgrade fee of ₹1,500 per night when booked with pass nights.",
          "Pass holder food and beverage discounts (15% for Escape, 20% for Unwind and Retreat) apply at the Hilltop Munnar restaurant.",
        ],
      },
      {
        heading: "4. Pricing & Taxes",
        body: [
          "All prices are listed in Indian Rupees (INR). Applicable GST (5% on Stay Passes and standard accommodation taxes on room bookings) is added at checkout.",
        ],
      },
      {
        heading: "5. Guest Conduct",
        body: [
          "Guests are expected to respect property rules, quiet hours, and fellow visitors. Fracspace Collective reserves the right to recover costs for any damage to property during a stay.",
        ],
      },
      {
        heading: "6. Contact",
        body: [
          "For questions regarding these terms, contact us at stay@fracspace.com or +91 98806 26111.",
        ],
      },
    ],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy policy",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: [
          "When you sign up, purchase a Stay Pass, or book a stay, we collect your full name, email address, mobile number (+91), and booking details (selected property, dates, room type, and guest count).",
        ],
      },
      {
        heading: "2. How We Use Your Information",
        body: [
          "We use your email and mobile number to send one-time verification codes (OTP), booking confirmations, Stay Pass balance updates, and essential stay communications.",
          "We do not sell or rent your personal information to third parties.",
        ],
      },
      {
        heading: "3. Payments",
        body: [
          "Online payments are processed through our designated payment gateway partner. Fracspace Collective does not store your full card or banking credentials.",
        ],
      },
      {
        heading: "4. Data Security & Retention",
        body: [
          "We take reasonable technical and organizational measures to protect your personal details against unauthorized access, loss, or misuse, and retain booking records as required for service delivery and tax compliance.",
        ],
      },
      {
        heading: "5. Your Rights & Contact",
        body: [
          "You may request access to, correction of, or deletion of your account information at any time by writing to stay@fracspace.com or calling +91 98806 26111.",
        ],
      },
    ],
  },
  cancellation: {
    eyebrow: "Legal",
    title: "Cancellation & refund policy",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "1. Bookings Made with Stay Pass Nights",
        body: [
          "If you cancel a Stay Pass booking from your account before check-in, the redeemed nights are returned to your Stay Pass balance, subject to your pass's original validity date.",
        ],
      },
      {
        heading: "2. Paid Room Bookings",
        body: [
          "Refund eligibility for paid room bookings depends on the property's cancellation window at the time of booking. Approved refunds are processed back to the original payment method within 5–7 business days.",
        ],
      },
      {
        heading: "3. Stay Pass Purchases",
        body: [
          "Stay Passes are non-transferable and valid until the expiry date shown in your account. Unused nights expire at the end of the pass validity period.",
        ],
      },
      {
        heading: "4. Need Help?",
        body: [
          "To modify or cancel a reservation or request assistance with a refund, reach out to stay@fracspace.com or +91 98806 26111.",
        ],
      },
    ],
  },
};

export function LegalView({
  kind,
}: {
  kind: "terms" | "privacy" | "cancellation";
}) {
  const { goHome, goLegal } = useStays();
  const doc = LEGAL_CONTENT[kind];

  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px 100px" }}>
      <button
        type="button"
        onClick={goHome}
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
        ← Back to home
      </button>

      <div
        style={{
          marginTop: 20,
          background: "#FBF5F0",
          border: "1px solid #EFE2D8",
          borderRadius: 24,
          padding: "clamp(28px, 5vw, 48px)",
          boxShadow: "0 14px 40px rgba(60, 38, 24, 0.08)",
        }}
      >
        <p
          className="track"
          style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#85654D" }}
        >
          {doc.eyebrow}
        </p>
        <h1
          style={{
            margin: "12px 0 0",
            fontFamily: "var(--font-montserrat)",
            fontWeight: 300,
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.1,
            color: "#5A4031",
          }}
        >
          {doc.title}
        </h1>
        <p style={{ margin: "10px 0 0", fontSize: 14, color: "#7A604F" }}>
          {doc.updated}
        </p>

        <div
          style={{
            marginTop: 28,
            paddingTop: 24,
            borderTop: "1px solid #EAD9CC",
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {doc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-montserrat)",
                  fontSize: 19,
                  fontWeight: 600,
                  color: "#5A4031",
                }}
              >
                {sec.heading}
              </h2>
              {sec.body.map((p, i) => (
                <p
                  key={i}
                  style={{
                    margin: "8px 0 0",
                    fontSize: "15.5px",
                    lineHeight: 1.65,
                    color: "#6B4F3A",
                  }}
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div
          style={{
            marginTop: 34,
            paddingTop: 20,
            borderTop: "1px dashed #D9C3B2",
            display: "flex",
            gap: 18,
            flexWrap: "wrap",
            fontSize: 14,
          }}
        >
          <button
            type="button"
            onClick={() => goLegal("terms")}
            style={{
              border: "none",
              background: "none",
              padding: 0,
              cursor: "pointer",
              color: kind === "terms" ? "#3A2A21" : "#85654D",
              fontWeight: kind === "terms" ? 700 : 500,
              textDecoration: "underline",
            }}
          >
            Terms of service
          </button>
          <button
            type="button"
            onClick={() => goLegal("privacy")}
            style={{
              border: "none",
              background: "none",
              padding: 0,
              cursor: "pointer",
              color: kind === "privacy" ? "#3A2A21" : "#85654D",
              fontWeight: kind === "privacy" ? 700 : 500,
              textDecoration: "underline",
            }}
          >
            Privacy policy
          </button>
          <button
            type="button"
            onClick={() => goLegal("cancellation")}
            style={{
              border: "none",
              background: "none",
              padding: 0,
              cursor: "pointer",
              color: kind === "cancellation" ? "#3A2A21" : "#85654D",
              fontWeight: kind === "cancellation" ? 700 : 500,
              textDecoration: "underline",
            }}
          >
            Cancellation &amp; refund policy
          </button>
        </div>
      </div>
    </main>
  );
}

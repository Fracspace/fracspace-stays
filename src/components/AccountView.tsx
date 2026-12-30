"use client";

import React, { useState } from "react";
import { useStays } from "@/context/StaysContext";
import { ApiBooking, inr, nice } from "@/data/stays";

export function AccountView() {
  const {
    user,
    myPasses,
    bookings,
    bookingsTab,
    bookingCounts,
    bookingsLoading,
    logout,
    goPasses,
    openHotel,
    setBookingsTab,
    finishPayingBooking,
    getBookingDetail,
    cancelBooking,
    reviewBooking,
  } = useStays();

  const [cancelTarget, setCancelTarget] = useState<ApiBooking | null>(null);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [cancelReason, setCancelReason] = useState("");

  const [reviewTargetId, setReviewTargetId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewQuote, setReviewQuote] = useState("");

  const startCancel = async (bk: ApiBooking) => {
    setCancelLoading(true);
    try {
      const full = await getBookingDetail(bk.bookingId);
      setCancelTarget(full);
    } catch {
      setCancelTarget(bk);
    } finally {
      setCancelLoading(false);
    }
  };

  const confirmCancel = async () => {
    if (!cancelTarget) return;
    await cancelBooking(cancelTarget.bookingId, cancelReason);
    setCancelTarget(null);
    setCancelReason("");
  };

  const submitReview = async (bookingId: string) => {
    await reviewBooking(bookingId, reviewRating, reviewQuote);
    setReviewTargetId(null);
    setReviewQuote("");
  };

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 96px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div>
          <p style={{ margin: 0, fontSize: 15, color: "#7A604F" }}>
            {user?.name || ""} · {user?.email || ""} · {user?.phoneNumber || ""}
          </p>
          <h1
            style={{
              margin: "8px 0 0",
              fontFamily: "var(--font-montserrat)",
              fontWeight: 700,
              fontSize: 40,
            }}
          >
            My account
          </h1>
        </div>
        <button
          type="button"
          onClick={logout}
          style={{
            minHeight: 44,
            padding: "0 16px",
            borderRadius: 10,
            border: "1.5px solid #D9C3B2",
            background: "#FFFFFF",
            color: "#3A2A21",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Log out
        </button>
      </div>

      {/* MY PASSES */}
      {myPasses.length === 0 ? (
        <div
          style={{
            marginTop: 28,
            background: "#FFFFFF",
            border: "1px solid #EAD9CC",
            borderRadius: 18,
            padding: 30,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: 21, fontWeight: 600 }}>
              No stay pass yet
            </h2>
            <p style={{ margin: "6px 0 0", fontSize: "15.5px", color: "#7A604F" }}>
              Buy one and book Fracspace hotels with pass nights.
            </p>
          </div>
          <button
            type="button"
            onClick={() => goPasses(false)}
            style={{
              minHeight: 48,
              padding: "0 22px",
              borderRadius: 12,
              border: "none",
              background: "#6B4F3A",
              color: "#FFFFFF",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            See stay passes
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 28 }}>
          {myPasses.map((p) => (
            <section
              key={p.passId}
              style={{
                background: "#6B4F3A",
                color: "#FFFFFF",
                borderRadius: 20,
                padding: "24px 28px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#E9D5C5" }}>
                  {p.name} {p.passNumber ? `· ${p.passNumber}` : ""}
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 600, padding: "4px 12px", borderRadius: 999, background: "rgba(255,255,255,0.18)" }}>
                  {p.state}
                </span>
              </div>
              <div style={{ marginTop: 8, fontFamily: "var(--font-montserrat)", fontWeight: 700, fontSize: 28 }}>
                {p.nightsLeft} <span style={{ fontSize: 16, fontWeight: 400, color: "#E9D5C5" }}>of {p.nightsTotal} nights left</span>
              </div>
              <div style={{ marginTop: 8, fontSize: 14.5, color: "#F2E4D8" }}>
                {p.validUntil ? `Valid until ${nice(p.validUntil)}` : "Pending payment"}
                {p.foodDiscountPercent ? ` · ${p.foodDiscountPercent}% off food` : ""}
              </div>
              <p style={{ margin: "12px 0 0", fontSize: 13.5, color: "#E9D5C5" }}>
                Need help with a pass? Contact stay@fracspace.com or +91 98806 26111.
              </p>
            </section>
          ))}
        </div>
      )}

      {/* MY BOOKINGS */}
      <div style={{ marginTop: 40, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>My bookings</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {(["upcoming", "completed", "cancelled"] as const).map((tab) => {
            const active = bookingsTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setBookingsTab(tab)}
                style={{
                  minHeight: 40,
                  padding: "0 16px",
                  borderRadius: 999,
                  border: active ? "1px solid #6B4F3A" : "1px solid #D9C3B2",
                  background: active ? "#6B4F3A" : "#FFFFFF",
                  color: active ? "#FFFFFF" : "#5A4031",
                  fontSize: 14,
                  fontWeight: 600,
                  textTransform: "capitalize",
                  cursor: "pointer",
                }}
              >
                {tab} ({bookingCounts[tab]})
              </button>
            );
          })}
        </div>
      </div>

      {bookingsLoading && (
        <p style={{ margin: "16px 0 0", fontSize: "15.5px", color: "#7A604F" }}>
          Loading bookings...
        </p>
      )}

      {!bookingsLoading && bookings.length === 0 && (
        <p style={{ margin: "16px 0 0", fontSize: "15.5px", color: "#7A604F" }}>
          No {bookingsTab} bookings.
        </p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 16,
          marginTop: 16,
        }}
      >
        {bookings.map((bk) => (
          <div
            key={bk.bookingId}
            style={{
              background: "#FFFFFF",
              border: "1px solid #EAD9CC",
              borderRadius: 16,
              padding: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
              <div>
                <button
                  type="button"
                  onClick={() => openHotel(bk.property.slug)}
                  style={{
                    border: "none",
                    background: "none",
                    padding: 0,
                    fontWeight: 600,
                    fontSize: 17,
                    color: "#3A2A21",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  {bk.property.name}
                </button>
                {bk.referenceCode && (
                  <div style={{ fontSize: 12.5, color: "#85654D", marginTop: 2 }}>
                    Ref: {bk.referenceCode}
                  </div>
                )}
              </div>
              <span
                style={{
                  flex: "none",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: bk.pass ? "#E7F3EC" : "#F6E9E0",
                  color: bk.pass ? "#1F5E3D" : "#6B4F3A",
                  textTransform: "capitalize",
                }}
              >
                {bk.status.replace(/_/g, " ")}
              </span>
            </div>

            <div style={{ fontSize: 15, marginTop: 8 }}>{bk.roomType.name}</div>
            <div style={{ fontSize: "14.5px", color: "#7A604F", marginTop: 4 }}>
              {nice(bk.checkIn)} → {nice(bk.checkOut)} · {bk.nights}{" "}
              {bk.nights === 1 ? "night" : "nights"}
            </div>

            {bk.pricing && (
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "#5A4031", marginTop: 6 }}>
                Total: {inr(bk.pricing.total)}
              </div>
            )}

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 12 }}>
              {(bk.status === "held" || bk.status === "pending_payment") && (
                <button
                  type="button"
                  onClick={() => finishPayingBooking(bk.bookingId)}
                  style={{
                    minHeight: 40,
                    padding: "0 16px",
                    borderRadius: 999,
                    border: "none",
                    background: "#6B4F3A",
                    color: "#FFFFFF",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Finish paying
                </button>
              )}

              {bk.canCancel && (
                <button
                  type="button"
                  disabled={cancelLoading}
                  onClick={() => startCancel(bk)}
                  style={{
                    minHeight: 40,
                    padding: 0,
                    border: "none",
                    background: "none",
                    color: "#A3302A",
                    fontWeight: 600,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Cancel booking
                </button>
              )}

              {bk.canReview && (
                <button
                  type="button"
                  onClick={() => setReviewTargetId(bk.bookingId)}
                  style={{
                    minHeight: 40,
                    padding: 0,
                    border: "none",
                    background: "none",
                    color: "#6B4F3A",
                    fontWeight: 600,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Write a review
                </button>
              )}
            </div>

            {reviewTargetId === bk.bookingId && (
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px dashed #D9C3B2" }}>
                <label style={{ display: "block", fontSize: 13.5, fontWeight: 600 }}>
                  Rating
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    style={{ marginLeft: 8, padding: "4px 8px", borderRadius: 8, border: "1px solid #D9C3B2" }}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} ★</option>
                    ))}
                  </select>
                </label>
                <textarea
                  rows={2}
                  placeholder="Share your experience..."
                  value={reviewQuote}
                  onChange={(e) => setReviewQuote(e.target.value)}
                  style={{ width: "100%", marginTop: 8, padding: 10, borderRadius: 10, border: "1px solid #D9C3B2", font: "inherit" }}
                />
                <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                  <button
                    type="button"
                    onClick={() => submitReview(bk.bookingId)}
                    style={{ minHeight: 38, padding: "0 16px", borderRadius: 999, border: "none", background: "#6B4F3A", color: "#FFFFFF", fontWeight: 600, cursor: "pointer" }}
                  >
                    Submit review
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewTargetId(null)}
                    style={{ minHeight: 38, padding: "0 12px", border: "none", background: "none", color: "#7A604F", cursor: "pointer" }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CANCEL CONFIRMATION MODAL */}
      {cancelTarget && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(60, 38, 24, 0.6)",
            zIndex: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div role="dialog" aria-modal="true" style={{ background: "#FFFFFF", borderRadius: 20, maxWidth: 460, width: "100%", padding: 28 }}>
            <h2 style={{ margin: 0, fontFamily: "var(--font-montserrat)", fontSize: 22 }}>
              Cancel booking?
            </h2>
            <p style={{ margin: "10px 0 0", fontSize: 15, color: "#6B4F3A", lineHeight: 1.55 }}>
              {cancelTarget.refundPreview
                ? `You'll get ${inr(cancelTarget.refundPreview.refundAmount ?? 0)} back (${cancelTarget.refundPreview.ruleLabel || ""}).`
                : cancelTarget.pass?.nightsReturnIfCancelled
                ? `Your ${cancelTarget.pass.nights} pass nights will be returned to your pass.`
                : "Are you sure you want to cancel this booking?"}
            </p>
            <input
              type="text"
              placeholder="Reason (optional)"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              style={{ width: "100%", marginTop: 14, minHeight: 44, padding: "0 12px", borderRadius: 10, border: "1px solid #D9C3B2" }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 20 }}>
              <button
                type="button"
                onClick={() => setCancelTarget(null)}
                style={{ minHeight: 44, padding: "0 18px", borderRadius: 10, border: "1px solid #D9C3B2", background: "#FFFFFF", cursor: "pointer" }}
              >
                Keep booking
              </button>
              <button
                type="button"
                onClick={confirmCancel}
                style={{ minHeight: 44, padding: "0 18px", borderRadius: 10, border: "none", background: "#A3302A", color: "#FFFFFF", fontWeight: 600, cursor: "pointer" }}
              >
                Confirm cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

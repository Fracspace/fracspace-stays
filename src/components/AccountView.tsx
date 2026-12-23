"use client";

import React from "react";
import { useStays } from "@/context/StaysContext";
import {
  CAT,
  CAT_HOTEL,
  CAT_ROOM,
  HOTELS,
  PASSES,
  comboLabel,
  nice,
} from "@/data/stays";

export function AccountView() {
  const {
    account,
    pass,
    bookings,
    logout,
    goPasses,
    openHotel,
    setMethod,
    cancelBooking,
  } = useStays();

  const PP = pass ? PASSES.find((p) => p.id === pass.passId) : null;
  const combo = PP && pass ? PP.combos[pass.comboIdx] : null;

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
            {account?.name || ""} · {account?.email || ""} · +91{" "}
            {account?.phone || ""}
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

      {!pass || !PP || !combo ? (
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
        <section
          style={{
            marginTop: 28,
            background: "#6B4F3A",
            color: "#FFFFFF",
            borderRadius: 20,
            padding: "28px 30px",
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#E9D5C5",
            }}
          >
            {PP.name}
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "var(--font-montserrat)",
              fontWeight: 700,
              fontSize: 24,
              lineHeight: 1.25,
            }}
          >
            {comboLabel(combo)}
          </div>
          <div style={{ marginTop: 10, fontSize: 15, color: "#F2E4D8" }}>
            Valid until {nice(pass.until)} · {PP.food} off food and drinks at
            Hilltop Munnar
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 14,
              marginTop: 22,
            }}
          >
            {Object.keys(combo).map((k) => (
              <div
                key={k}
                style={{
                  background: "#85654D",
                  borderRadius: 14,
                  padding: "16px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div style={{ fontSize: 28, fontWeight: 700 }}>
                    {pass.left[k]}
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 500,
                        color: "#E9D5C5",
                      }}
                    >
                      {" "}
                      of {combo[k]} nights left
                    </span>
                  </div>
                  <div
                    style={{ fontSize: "14.5px", color: "#F2E4D8", marginTop: 2 }}
                  >
                    {CAT[k]}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    openHotel(CAT_HOTEL[k], CAT_ROOM[k]);
                    setMethod("pass");
                  }}
                  style={{
                    minHeight: 44,
                    padding: "0 16px",
                    borderRadius: 10,
                    border: "none",
                    background: "#FFFFFF",
                    color: "#6B4F3A",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Book
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <h2 style={{ margin: "40px 0 0", fontSize: 22, fontWeight: 600 }}>
        My bookings
      </h2>
      {bookings.length === 0 ? (
        <p style={{ margin: "12px 0 0", fontSize: "15.5px", color: "#7A604F" }}>
          No bookings yet. Open a hotel to book a room.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 14,
            marginTop: 14,
          }}
        >
          {bookings.map((bk) => (
            <div
              key={bk.id}
              style={{
                background: "#FFFFFF",
                border: "1px solid #EAD9CC",
                borderRadius: 14,
                padding: 18,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 10,
                  alignItems: "flex-start",
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 16 }}>
                  {HOTELS[bk.hotelId].name}
                </div>
                <span
                  style={{
                    flex: "none",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: bk.via === "pass" ? "#E7F3EC" : "#F6E9E0",
                    color: bk.via === "pass" ? "#1F5E3D" : "#6B4F3A",
                  }}
                >
                  {bk.via === "pass" ? "Pass nights" : "Paid"}
                </span>
              </div>
              <div style={{ fontSize: 15, marginTop: 4 }}>
                {bk.roomName} · room number at check-in
              </div>
              <div style={{ fontSize: "14.5px", color: "#7A604F", marginTop: 4 }}>
                {nice(bk.checkIn)} → {nice(bk.checkOut)} · {bk.nights}{" "}
                {bk.nights === 1 ? "night" : "nights"}
              </div>
              <button
                type="button"
                onClick={() => cancelBooking(bk)}
                style={{
                  marginTop: 6,
                  minHeight: 44,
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
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

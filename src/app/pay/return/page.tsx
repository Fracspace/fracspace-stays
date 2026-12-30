"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ApiError, api, goToPayment, waitForPayment } from "@/lib/client";

interface PayReturnState {
  next:
    | "checking"
    | "confirmed"
    | "failed"
    | "expired"
    | "pending"
    | "signin"
    | "missing"
    | "problem";
  message?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  booking?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pass?: any;
}

/** The guest lands here after paying: /pay/return?type=booking|pass&id=…&attemptId=… */
export default function PayReturn() {
  const [state, setState] = useState<PayReturnState>({ next: "checking" });
  const [target, setTarget] = useState<{
    type: "booking" | "pass";
    id: string;
  } | null>(null);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const type = q.get("type") === "pass" ? "pass" : "booking";
    const id = q.get("id");
    const attemptId = q.get("attemptId");
    if (!id || !attemptId) {
      setState({ next: "missing" });
      return;
    }
    setTarget({ type, id });
    const stop = new AbortController();
    waitForPayment(type, id, attemptId, stop.signal)
      .then((r) => !stop.signal.aborted && setState(r as PayReturnState))
      .catch(
        (e) =>
          !stop.signal.aborted &&
          setState({
            next:
              e instanceof ApiError && e.status === 401 ? "signin" : "problem",
            message: e.message,
          })
      );
    return () => stop.abort();
  }, []);

  const again = async () => {
    if (!target || retrying) return;
    setRetrying(true);
    try {
      const answer = await api<{
        requiresPayment: boolean;
        payment: {
          web: {
            action: string;
            method: string;
            fields: Record<string, string>;
          };
        } | null;
      }>(
        `${target.type === "pass" ? "passes" : "bookings"}/${target.id}/pay`,
        {}
      );
      goToPayment(answer);
    } catch (e) {
      setState({
        next: "problem",
        message:
          e instanceof ApiError
            ? e.message
            : "Something went wrong. Please try again.",
      });
      setRetrying(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F8EFE8",
        color: "#3A2A21",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 560,
          background: "#FBF5F0",
          border: "1px solid #EFE2D8",
          borderRadius: 24,
          padding: "36px 32px",
          boxShadow: "0 20px 50px rgba(60, 38, 24, 0.12)",
        }}
      >
        <p
          className="track"
          style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#85654D" }}
        >
          Fracspace Collective · Payment
        </p>

        {state.next === "checking" && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Checking your payment…
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              Please wait while we confirm with the payment gateway.
            </p>
          </>
        )}

        {state.next === "confirmed" && target?.type === "pass" && state.pass && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Your {state.pass.name} is ready
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              {state.pass.nightsLeft} nights until {state.pass.validUntil}. Pass{" "}
              <strong>{state.pass.passNumber}</strong>
            </p>
          </>
        )}

        {state.next === "confirmed" &&
          target?.type !== "pass" &&
          state.booking && (
            <>
              <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
                Booking confirmed
              </h1>
              <p
                style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}
              >
                Booked: <strong>{state.booking.property?.name}</strong>,{" "}
                {state.booking.checkIn} to {state.booking.checkOut}. Booking{" "}
                <strong>{state.booking.referenceCode}</strong>
              </p>
            </>
          )}

        {state.next === "failed" && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Payment didn&apos;t go through
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              The payment didn&apos;t go through. You have not lost your{" "}
              {target?.type === "pass" ? "order" : "room"} yet.
            </p>
            <button
              type="button"
              onClick={again}
              disabled={retrying}
              style={{
                marginTop: 22,
                minHeight: 50,
                padding: "0 28px",
                borderRadius: 999,
                border: "none",
                background: "#6B4F3A",
                color: "#FFFFFF",
                fontWeight: 600,
                cursor: retrying ? "wait" : "pointer",
              }}
            >
              {retrying ? "Opening payment…" : "Try again"}
            </button>
          </>
        )}

        {state.next === "expired" && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Time ran out
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              Time ran out before the payment. If any money left your account it
              comes back by itself. Please start again.
            </p>
          </>
        )}

        {state.next === "pending" && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Waiting on your bank
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              Your bank hasn&apos;t confirmed yet. You can close this page:
              we&apos;ll email you as soon as it does.
            </p>
          </>
        )}

        {state.next === "signin" && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Please sign in
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              Please sign in to see your booking.
            </p>
          </>
        )}

        {state.next === "missing" && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Nothing to check here
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              Open this page from your payment, or look under My bookings.
            </p>
          </>
        )}

        {state.next === "problem" && (
          <>
            <h1 style={{ margin: "14px 0 0", fontSize: 28, fontWeight: 300 }}>
              Something went wrong
            </h1>
            <p style={{ margin: "12px 0 0", color: "#6B4F3A", lineHeight: 1.6 }}>
              {state.message ?? "Something went wrong."} Your booking is under
              My bookings.
            </p>
          </>
        )}

        <div style={{ marginTop: 28 }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              fontWeight: 600,
              color: "#6B4F3A",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
            }}
          >
            ← Back to Fracspace Collective
          </Link>
        </div>
      </div>
    </main>
  );
}

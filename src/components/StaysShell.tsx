"use client";

import React from "react";
import { StaysProvider, useStays } from "@/context/StaysContext";
import { ViewId } from "@/data/stays";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HomeView } from "@/components/HomeView";
import { HotelView } from "@/components/HotelView";
import { PassesView } from "@/components/PassesView";
import { AccountView } from "@/components/AccountView";
import { LegalView } from "@/components/LegalView";
import { Modals } from "@/components/Modals";

function StaysApp() {
  const { view } = useStays();

  return (
    <div style={{ minHeight: "100vh", maxWidth: "100%", overflowX: "clip", background: "#F8EFE8", color: "#3A2A21" }}>
      <Header />
      {view === "home" && <HomeView />}
      {view === "hotel" && <HotelView />}
      {view === "passes" && <PassesView />}
      {view === "account" && <AccountView />}
      {(view === "terms" || view === "privacy" || view === "cancellation") && (
        <LegalView kind={view} />
      )}
      <Footer />
      <Modals />
    </div>
  );
}

export function StaysShell({ initialView = "home" }: { initialView?: ViewId }) {
  return (
    <StaysProvider initialView={initialView}>
      <StaysApp />
    </StaysProvider>
  );
}

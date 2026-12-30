import type { Metadata } from "next";
import { StaysShell } from "@/components/StaysShell";

export const metadata: Metadata = {
  title: "Stay Passes · Fracspace Collective",
  description:
    "Pre-buy 3, 5, or 7 nights with a Fracspace Stay Pass and use them one night at a time across participating properties.",
};

export default function PassesPage() {
  return <StaysShell initialView="passes" />;
}

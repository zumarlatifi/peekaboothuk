import type { Metadata } from "next";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Photo Booth Rental Pricing UK | Packages & Rates",
  description:
    "View transparent photo booth rental prices in the UK. Packages for Open Air, 360, Vogue & Digital booths. Starting from £250 for weddings & events.",
  alternates: {
    canonical: "https://peekaboothuk.com/pricing",
  }
};

export default function PricingPage() {
  return <PricingClient />;
}

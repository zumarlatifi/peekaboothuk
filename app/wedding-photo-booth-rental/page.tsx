import type { Metadata } from "next";
import WeddingsClient from "./WeddingsClient";

export const metadata: Metadata = {
  title: "Wedding Photo Booth Rental UK | Wedding Receptions & Parties",
  description: "Add magic with our wedding photo booth rental in the UK. Perfect for wedding receptions, engagements & parties. Instant prints, custom overlays & sharing. Book now!",
  alternates: {
    canonical: "https://peekaboothuk.com/wedding-photo-booth-rental",
  }
};

export default function WeddingsPage() {
  return <WeddingsClient />;
}

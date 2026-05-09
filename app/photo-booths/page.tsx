import type { Metadata } from "next";
import PhotoBoothsClient from "./PhotoBoothsClient";

export const metadata: Metadata = {
  title: "Photo Booths in the UK | Open Air, 360, Vogue & Digital",
  description: "Explore all photo booths in the UK — Open Air, 360 Degree, Vogue Magazine & Digital booths. Premium rentals for weddings & events across all major cities.",
  alternates: {
    canonical: "https://peekaboothuk.com/photo-booths",
  }
};

export default function PhotoBoothsPage() {
  return <PhotoBoothsClient />;
}

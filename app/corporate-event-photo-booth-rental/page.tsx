import type { Metadata } from "next";
import BrandClient from "./BrandClient";

export const metadata: Metadata = {
  title: "Corporate Event Photo Booth Rental UK | Peek-A-Booth UK",
  description: "Boost brand engagement with a corporate photo booth in the UK. Custom branded setups, 360 video booths & data capture for product launches.",
  alternates: {
    canonical: "https://peekaboothuk.com/corporate-event-photo-booth-rental",
  }
};

export default function BrandCorporatePage() {
  return <BrandClient />;
}

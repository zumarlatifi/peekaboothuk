import type { Metadata } from "next";
import DigitalClient from "./DigitalClient";

export const metadata: Metadata = {
  title: "Digital Photo Booth Rental UK | GIFs & Boomerangs",
  description: "Book a digital photo booth rental in the UK. GIFs, boomerangs, instant sharing for birthdays, weddings & corporate events. Available in major cities.",
  alternates: {
    canonical: "https://peekaboothuk.com/digital-photo-booth-rental",
  }
};

export default function DigitalBoothPage() {
  return <DigitalClient />;
}

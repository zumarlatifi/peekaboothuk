import type { Metadata } from "next";
import BirthdayClient from "./BirthdayClient";

export const metadata: Metadata = {
  title: "Birthday Photo Booth Rental UK | Parties & Celebration",
  description: "Birthday photo booth rental in the UK—make your party unforgettable with custom themes, props, instant prints & 360 booths in London, Birmingham, Manchester & Leeds.",
  alternates: {
    canonical: "https://peekaboothuk.com/birthday-photo-booth-rental",
  }
};

export default function BirthdayBoothPage() {
  return <BirthdayClient />;
}

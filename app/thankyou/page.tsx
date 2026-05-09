import type { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "Thank You for Contacting Us | Peek-A-Booth UK",
  description: "Thank you for reaching out to Peek-A-Booth UK! We’re excited to help make your event unforgettable with our premium photo booths across the UK.",
  alternates: {
    canonical: "https://peekaboothuk.com/thankyou",
  }
};

import { Suspense } from "react";

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <ThankYouClient />
    </Suspense>
  );
}

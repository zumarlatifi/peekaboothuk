import type { Metadata } from "next";
import TermsClient from "./TermsClient";

export const metadata: Metadata = {
  title: "Terms & Conditions | Peek-A-Booth UK",
  description: "Review the terms and conditions for booking photo booth rentals with Peek-A-Booth UK in the United Kingdom. Understand our booking, payment & cancellation policies.",
  alternates: {
    canonical: "https://peekaboothuk.com/terms-and-conditions",
  }
};

export default function TermsPage() {
  return <TermsClient />;
}

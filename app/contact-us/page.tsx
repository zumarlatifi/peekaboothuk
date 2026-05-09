import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Peek-A-Booth UK | Photo Booth Rentals United Kingdom",
  description: "Contact Peek-A-Booth UK for photo booth rentals in the UK. Call +44 7700 900077 or email us. Serving London, Birmingham, Manchester & Leeds.",
  alternates: {
    canonical: "https://peekaboothuk.com/contact-us",
  }
};

export default function ContactUsPage() {
  return <ContactClient />;
}

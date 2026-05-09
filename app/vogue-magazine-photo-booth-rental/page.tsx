import type { Metadata } from "next";
import MagazineClient from "./MagazineClient";
import { FAQSchema, BreadcrumbSchema } from "@/components/seo/Schema";

export const metadata: Metadata = {
  title: "Vogue Magazine Photo Booth Rental UK | Peek-A-Booth UK",
  description: "Rent a Vogue Magazine photo booth rental in the UK. Custom covers, high-res prints & red carpet experience for weddings & events. Book your date now!",
  alternates: {
    canonical: "https://peekaboothuk.com/vogue-magazine-photo-booth-rental",
  }
};

const faqs = [
  { q: "What is the difference between a Vogue Magazine Booth and a Mirror Photo Booth?", a: "The Vogue Magazine Booth refers to the magazine-cover aesthetic and format, while a magic mirror or selfie mirror photo booth refers to the interactive, touch-screen mirror design. Our Vogue Magazine Booth combines both — offering an interactive experience with a glamorous magazine-cover output." },
  { q: "Can the magazine cover design be fully customised?", a: "Yes! We fully customise every magazine cover with your event name, date, personalised headings, colour scheme, and branding. For corporate events, we incorporate your company logo and brand identity." },
  { q: "What size are the printed magazine covers?", a: "Our prints are produced in a striking large format — perfect for display or as a framed keepsake. Contact us for specific size options." },
  { q: "Is the magazine photo booth available near me?", a: "We serve London, Birmingham, Manchester, and Leeds. Fill out our quote form to check availability for your city and event date." },
];

const breadcrumbs = [
  { name: "Home", item: "https://peekaboothuk.com" },
  { name: "Photo Booth Rentals", item: "https://peekaboothuk.com/events" },
  { name: "Vogue Magazine Photo Booth", item: "https://peekaboothuk.com/vogue-magazine-photo-booth-rental" }
];

export default function MagazinePage() {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <FAQSchema faqs={faqs} />
      <MagazineClient />
    </>
  );
}

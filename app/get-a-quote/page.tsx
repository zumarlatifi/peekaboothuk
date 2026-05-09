import type { Metadata } from "next";
import QuoteClient from "./QuoteClient";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Get a Free Photo Booth Quote in the UK | Peek-A-Booth UK",
  description: "Get a free photo booth rental quote in the UK. Share your event details and receive a custom package within 24 hours. Available in all major cities.",
  alternates: {
    canonical: "https://peekaboothuk.com/get-a-quote",
  }
};

export default function GetAQuotePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white/50">Loading quote form...</div>}>
      <QuoteClient />
    </Suspense>
  );
}

import FaqsClient from "./FaqsClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Booth FAQs | Common Questions | Peek-A-Booth UK",
  description: "Find answers to common photo booth rental questions in the UK. Learn about pricing, setup, what's included & how to book Peek-A-Booth UK for your event.",
  alternates: {
    canonical: "https://peekaboothuk.com/faqs"
  }
};

export default function FaqsPage() {
  return <FaqsClient />;
}

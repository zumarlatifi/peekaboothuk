import type { Metadata } from "next";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "Photo Booth for Every Event in the UK | Peek-A-Booth UK",
  description: "Premium photo booth experiences for UK events — weddings, birthdays, corporate activations & parties. Book for your event now!",
  alternates: {
    canonical: "https://peekaboothuk.com/events",
  }
};

export default function EventsPage() {
  return <EventsClient />;
}

import type { Metadata } from "next";
import PartyClient from "./PartyClient";

export const metadata: Metadata = {
  title: "Party Photo Booth Rental UK | Private Parties & Events",
  description: "Elevate every event with the UK's best party photo booth rental. Custom props, boomerangs, GIFs & instant sharing for private parties, anniversaries & celebrations.",
  alternates: {
    canonical: "https://peekaboothuk.com/party-photo-booth-rental",
  }
};

export default function PartyBoothPage() {
  return <PartyClient />;
}

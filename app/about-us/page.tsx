import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Peek-A-Booth UK | The UK's Premier Photo Booth Company",
  description: "Discover Peek-A-Booth UK — the UK's premier photo booth rental company. Premium setups for weddings, events & parties in London, Birmingham, Manchester & Leeds.",
  alternates: {
    canonical: "https://peekaboothuk.com/about-us",
  }
};

export default function AboutUsPage() {
  return <AboutClient />;
}

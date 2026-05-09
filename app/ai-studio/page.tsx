import type { Metadata } from "next";
import StudioClient from "./StudioClient";

export const metadata: Metadata = {
  title: "AI Photo Booth Studio | Smart Package Generator UK",
  description: "Use Peek-A-Booth UK's AI Studio to design your perfect photo booth package. Generate custom setups, moodboards & 3D previews for your event in the UK.",
  alternates: {
    canonical: "https://peekaboothuk.com/ai-studio",
  }
};

export default function AIStudioPage() {
  return <StudioClient />;
}

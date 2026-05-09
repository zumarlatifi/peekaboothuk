import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Photo Booth Gallery | Real Events Across the UK",
  description:
    "Browse our photo booth gallery featuring real photos & 360 videos from weddings, birthdays & corporate events across all major cities in the UK.",
  alternates: {
    canonical: "https://peekaboothuk.com/gallery",
  }
};

export default function GalleryPage() {
  return <GalleryClient />;
}

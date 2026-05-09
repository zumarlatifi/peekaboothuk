import type { Metadata } from "next";
import BlogsClient from "./BlogsClient";

export const metadata: Metadata = {
  title: "Photo Booth Blog | Event Tips & Trends in the UK",
  description: "Explore photo booth tips, event ideas & wedding trends on the Peek-A-Booth UK blog. Expert guides for weddings, birthdays & corporate events.",
  alternates: {
    canonical: "https://peekaboothuk.com/blogs",
  }
};

export default function BlogsPage() {
  return <BlogsClient />;
}

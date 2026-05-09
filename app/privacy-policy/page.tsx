import type { Metadata } from "next";
import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Peek-A-Booth UK",
  description: "Read Peek-A-Booth UK's privacy policy. Learn how we collect, use and protect your personal data when booking photo booth rental services in the UK.",
  alternates: {
    canonical: "https://peekaboothuk.com/privacy-policy",
  }
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}

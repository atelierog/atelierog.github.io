import type { Metadata } from "next";
import BusinessCardClient from "./BusinessCardClient";

export const metadata: Metadata = {
  title: "Rahul Kumar | Founder & Director — Atelier OG",
  description: "Connect with Rahul Kumar, Founder & Director of Atelier OG. Design, digital tools, data systems and business automation in Jamshedpur, India.",
  alternates: { canonical: "https://atelierog.co.in/Business-Card/" },
  openGraph: {
    title: "Rahul Kumar | Atelier OG",
    description: "Founder & Director · Design · Digital · Data · Automation",
    url: "https://atelierog.co.in/Business-Card/",
    type: "profile",
    images: [{ url: "https://atelierog.co.in/Business-Card/aog-logo.jpg", alt: "Atelier OG silver logo" }]
  },
  robots: { index: true, follow: true }
};

export default function BusinessCardPage() {
  return <BusinessCardClient />;
}

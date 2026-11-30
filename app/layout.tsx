import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://atelierog.co.in"),
  applicationName: "Atelier OG",
  title: {
    default: "Atelier OG | Independent Digital & Technology Studio",
    template: "%s | Atelier OG",
  },
  description:
    "Atelier OG is an independent technology studio in Jamshedpur, India, bringing together thoughtful design, Excel and data support, digital products and practical business automation.",
  keywords: [
    "Atelier OG",
    "digital studio India",
    "business technology",
    "digital products",
    "Excel and data services",
    "business automation",
    "Jamshedpur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Atelier OG | Independent Digital & Technology Studio",
    description:
      "Creative design, Excel master files, smart forms, websites and AI-powered Google Review services for businesses.",
    url: "https://atelierog.co.in",
    siteName: "Atelier OG",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Atelier OG — Thoughtful design. Practical technology.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atelier OG | Independent Digital & Technology Studio",
    description:
      "Creative design, Excel and data systems, smart forms, websites and AI-powered review workflows from Jamshedpur, India.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9ecef" },
    { media: "(prefers-color-scheme: dark)", color: "#171c21" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}

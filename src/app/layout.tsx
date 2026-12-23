import type { Metadata, Viewport } from "next";
import { Ysabeau } from "next/font/google";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const ysabeau = Ysabeau({
  subsets: ["latin"],
  variable: "--font-ysabeau",
  display: "swap",
});

const title = "Flora’s Women’s Physiotherapy Centre | Indiranagar, Bengaluru";
const description =
  "Women-owned physiotherapy for women in Indiranagar, Bengaluru. A calm, attentive approach to women’s health at every stage of life. Call or WhatsApp +91 81977 00239.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: site.name,
  keywords: [
    "women's physiotherapy Bengaluru",
    "women's physiotherapist Indiranagar",
    "physiotherapy HAL 2nd Stage",
    "women's health physiotherapy Bangalore",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#f8f3eb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${ysabeau.variable} antialiased`}>
      <body className="grain">{children}</body>
    </html>
  );
}

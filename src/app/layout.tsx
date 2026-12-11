import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter, WhatsAppFloat } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "EcoPest Jamaica | Protect Your Crops. Naturally.",
  description: "Explore ecological pest monitoring and control products for Jamaican farms, gardens, homes and food storage operators.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /><WhatsAppFloat /></body></html>;
}

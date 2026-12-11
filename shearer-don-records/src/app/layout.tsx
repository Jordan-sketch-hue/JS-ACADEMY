import type { Metadata } from "next";
import { Bebas_Neue, Montserrat, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/nav/SiteNav";
import { SiteFooter } from "@/components/nav/SiteFooter";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Shearer Don Records — Music & Culture",
    template: "%s — Shearer Don Records",
  },
  description:
    "Independent Jamaican record label. Music catalogue, artist roster, production projects and label operations. Rooted in culture. Driven by sound.",
  keywords: [
    "Shearer Don Records",
    "Jamaican record label",
    "reggae music",
    "independent label Jamaica",
    "riddims",
    "reggae production",
  ],
  openGraph: {
    type: "website",
    siteName: "Shearer Don Records",
    title: "Shearer Don Records — Music & Culture",
    description: "Independent Jamaican record label. Rooted in culture. Driven by sound.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${montserrat.variable} ${ibmPlexMono.variable}`}>
      <body>
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

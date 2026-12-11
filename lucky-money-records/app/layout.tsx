import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { BeatPlayerProvider } from "@/components/beats/BeatPlayerProvider";

export const metadata: Metadata = {
  title: {
    default: "Lucky Money Records — Independent Jamaican Record Label",
    template: "%s | Lucky Money Records",
  },
  description:
    "Lucky Money Records — Independent sound. Jamaican roots. Global ambition. Recording sessions, beat licensing and artist development with Cash.",
  keywords: [
    "Lucky Money Records",
    "Cash artist Jamaica",
    "Jamaican record label",
    "beats for sale Jamaica",
    "recording studio Jamaica",
    "dancehall producer",
    "independent music Jamaica",
  ],
  openGraph: {
    type: "website",
    locale: "en_JM",
    siteName: "Lucky Money Records",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <link
            href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@300;400;500;600;700&display=swap"
            rel="stylesheet"
          />
        </head>
        <body>
          <Suspense fallback={null}>
            <BeatPlayerProvider>{children}</BeatPlayerProvider>
          </Suspense>
        </body>
      </html>
    </ClerkProvider>
  );
}

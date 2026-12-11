import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'C&Z Car Rentals | Montego Bay, Jamaica',
  description: 'Reliable car rentals in Montego Bay. Book online and hit the road.',
  keywords: 'car rental, Montego Bay, Jamaica, vehicle hire',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

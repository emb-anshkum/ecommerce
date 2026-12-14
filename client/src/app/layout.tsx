import type { Metadata, Viewport } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import CartHydrator from '@/components/CartHydrator';
import { BRAND } from '@/lib/brand';
// @ts-ignore -- Next.js handles global CSS imports.
import './globals.css';

export const metadata: Metadata = {
  title: BRAND.pageTitle,
  description: BRAND.tagline,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <CartHydrator />
        <Navbar />
        {children}
        <Footer />
        <Cart />
      </body>
    </html>
  );
}

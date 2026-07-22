import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Paal Dybsjord',
  description: 'Asset Management operations professional specialising in data quality, control, and automation. Based in Zürich, relocating to Norway.',
  metadataBase: new URL('https://paaldybsjord.com'),
  openGraph: {
    title: 'Paal Dybsjord',
    description: 'Asset Management operations professional specialising in data quality, control, and automation. Based in Zürich, relocating to Norway.',
    url: 'https://paaldybsjord.com',
    siteName: 'Paal Dybsjord',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-offwhite text-navy antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

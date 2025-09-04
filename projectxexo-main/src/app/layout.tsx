import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FinBoard - Customizable Finance Dashboard',
  description: 'A powerful, drag-and-drop finance dashboard with real-time data integration, customizable widgets, and modern analytics.',
  keywords: ['finance', 'dashboard', 'analytics', 'widgets', 'trading', 'investments'],
  authors: [{ name: 'FinBoard Team' }],

  robots: 'index, follow',
  openGraph: {
    title: 'FinBoard - Customizable Finance Dashboard',
    description: 'Build custom finance dashboards with drag-and-drop widgets, real-time data, and powerful analytics.',
    type: 'website',
    url: 'https://finboard.app',
    siteName: 'FinBoard',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FinBoard Dashboard Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FinBoard - Customizable Finance Dashboard',
    description: 'Build custom finance dashboards with drag-and-drop widgets, real-time data, and powerful analytics.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div id="root" className="min-h-screen bg-background">
          {children}
        </div>
        <div id="portal-root" />
      </body>
    </html>
  );
}

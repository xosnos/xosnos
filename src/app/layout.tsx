import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Source_Sans_3 } from 'next/font/google';
import FloatingActions from '@/components/FloatingActions';
import { ThemeProvider } from '@/components/theme-provider';
import { SITE_URL } from '@/lib/metadata';
import './globals.css';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
  preload: true,
});

const sourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-source-sans-3',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Steven Nguyen | Portfolio',
  description:
    'Portfolio of Steven Nguyen, Software Engineer and co-founder of Terraces. Previously at Workday. Full-stack web, mobile, and AI-native systems.',
  icons: {
    apple: '/assets/img/icon/apple-touch-icon.png',
    icon: [
      { url: '/assets/img/icon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/assets/img/icon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      {
        url: '/assets/img/icon/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        url: '/assets/img/icon/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${beVietnamPro.variable} ${sourceSans3.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://i.scdn.co" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-display focus:font-bold focus:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <FloatingActions />
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}

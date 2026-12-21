import type { Metadata, Viewport } from 'next';
import { Fira_Code, Instrument_Sans } from 'next/font/google';
import { SITE_NAME, TAGLINE } from '@/lib/site';
import './globals.css';

const instrument = Instrument_Sans({
  variable: '--font-instrument',
  subsets: ['latin'],
});

const fira = Fira_Code({
  variable: '--font-fira',
  subsets: ['latin'],
});

const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: a fast macOS terminal for coding agents`,
    template: `%s · ${SITE_NAME}`,
  },
  description: TAGLINE,
  keywords: [
    'terminal',
    'macOS',
    'Linux',
    'GPU terminal',
    'Claude Code',
    'Codex',
    'coding agents',
    'kitty',
    'lazygit',
    'Rust',
  ],
  openGraph: {
    title: 'purr',
    description: TAGLINE,
    type: 'website',
    siteName: SITE_NAME,
  },
  twitter: { card: 'summary_large_image', title: 'purr', description: TAGLINE },
};

export const viewport: Viewport = {
  themeColor: '#0c0c0d',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${instrument.variable} ${fira.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}

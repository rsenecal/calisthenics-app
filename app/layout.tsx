import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Calisthenics Daily',
  description: '15-minute daily calisthenics workouts — Shaolin, yoga, bodyweight',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Calisthenics Daily' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="theme-color" content="#F0EBE3" />
      </head>
      <body className="min-h-screen bg-[#F0EBE3] max-w-[430px] mx-auto relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

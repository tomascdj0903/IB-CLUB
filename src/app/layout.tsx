import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IB Club · Trésorerie',
  description: 'Comptabilité de l\'association IB Club IAE Nice',
};

export const viewport: Viewport = { themeColor: '#ffbd80' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

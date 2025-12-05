import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Category Repository - Lookrooz API',
  description: 'Browse and explore categories from the Lookrooz API',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


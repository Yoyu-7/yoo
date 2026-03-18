import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'YONI — who are you',
  description: 'YONI NCRISG platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
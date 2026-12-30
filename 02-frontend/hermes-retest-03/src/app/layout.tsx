import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HabitPal | Build Better Habits Together',
  description: 'Bilingual habit tracking app and landing page.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">{children}</body>
    </html>
  );
}

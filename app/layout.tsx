import type { Metadata } from 'next';
import { Cinzel } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
});

export const metadata: Metadata = {
  title: 'Land Of Kings',
  description:
    'A cinematic royal dining experience where medieval grandeur meets modern fine cuisine. Step into a kingdom of fire, flavor, and legendary hospitality.',

  icons: {
    icon: '/log.jpeg',
    shortcut: '/log.jpeg',
    apple: '/log.jpeg',
  },

  openGraph: {
    title: 'Land Of Kings',
    description:
      'A cinematic royal dining experience where medieval grandeur meets modern fine cuisine.',
    images: ['/log.jpeg'],
  },

  twitter: {
    card: 'summary_large_image',
    images: ['/log.jpeg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${cinzel.variable}`}>
      <body suppressHydrationWarning className="h-full">{children}</body>
    </html>
  );
}

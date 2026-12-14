import {
  Space_Grotesk,
  Cormorant_Garamond,
  Inter,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/config/site';
import { LabProvider } from '@/providers/LabProvider';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.shortTitle}`,
  description: SITE_CONFIG.description,
  icons: {
    icon: '/images/portrait.jpg',
    shortcut: '/images/portrait.jpg',
    apple: '/images/portrait.jpg',
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.shortTitle}`,
    description: SITE_CONFIG.description,
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-lab-bg text-lab-text antialiased selection:bg-lab-blue/30">
        <LabProvider>{children}</LabProvider>
      </body>
    </html>
  );
}

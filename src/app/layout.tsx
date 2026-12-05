import type { Metadata } from 'next';
import { Bricolage_Grotesque, Figtree, Noto_Sans_Khmer } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/lib/i18n';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });
const khmer = Noto_Sans_Khmer({ subsets: ['khmer'], variable: '--font-khmer' });

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: 'Tours in Cambodia, with an AI Travel Planner. Siem Reap, Phnom Penh and Sihanoukville & Islands.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${khmer.variable}`}>
      <body>
        <LangProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}

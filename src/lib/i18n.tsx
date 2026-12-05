'use client';
import { createContext, useContext, ReactNode } from 'react';

export type Lang = 'en';

const en = {
  'nav.home': 'Home',
  'nav.explore': 'Explore Cambodia',
  'nav.tours': 'Tours & Experiences',
  'nav.planner': 'AI Travel Planner',
  'nav.about': 'About Us',
  'nav.contact': 'Contact Us',
  'nav.booking': 'Booking',
  'cta.plan': 'Plan my trip',
  'cta.tours': 'See tours',
  'hero.title': 'Explore Cambodia. Travel Smarter.',
  'hero.sub': 'Discover tours across Siem Reap, Phnom Penh and Sihanoukville & Islands. Plan with our team, or let the AI draft your itinerary in a minute.',
  'footer.desc': 'A Cambodia-based travel agency for guided tours and memorable experiences.',
  'footer.quick': 'Quick links',
  'footer.services': 'Services',
  'footer.legal': 'Legal & support',
  'footer.contact': 'Contact',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms & Conditions',
  'footer.faq': 'FAQ',
  'footer.rights': 'All rights reserved.',
};
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof en) => string };
const LangContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: (k) => en[k] });

export function LangProvider({ children }: { children: ReactNode }) {
  const lang: Lang = 'en';

  return (
    <LangContext.Provider value={{ lang, setLang: () => {}, t: (k) => en[k] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

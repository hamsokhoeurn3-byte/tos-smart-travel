'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Music2, Phone } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { site } from '@/lib/site';

export default function Footer() {
  const { t } = useLang();
  const col = 'space-y-2 text-sm text-white/75';
  const head = 'mb-3 font-display text-base font-semibold text-white';
  const link = 'hover:text-gold';

  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <Image src={site.logo} alt="" width={40} height={40} unoptimized />
            {site.name}
          </Link>
          <p className="text-sm text-white/75">{t('footer.desc')}</p>
          <div className="flex gap-3">
            <a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="rounded-full bg-white/10 p-2 hover:bg-gold hover:text-navy"><Music2 size={18} /></a>
            <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full bg-white/10 p-2 hover:bg-gold hover:text-navy"><Facebook size={18} /></a>
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full bg-white/10 p-2 hover:bg-gold hover:text-navy"><Instagram size={18} /></a>
          </div>
        </div>

        <div>
          <h3 className={head}>{t('footer.quick')}</h3>
          <ul className={col}>
            <li><Link className={link} href="/">{t('nav.home')}</Link></li>
            <li><Link className={link} href="/explore">{t('nav.explore')}</Link></li>
            <li><Link className={link} href="/tours">{t('nav.tours')}</Link></li>
            <li><Link className={link} href="/planner">{t('nav.planner')}</Link></li>
            <li><Link className={link} href="/about">{t('nav.about')}</Link></li>
            <li><Link className={link} href="/contact">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className={head}>{t('footer.services')}</h3>
          <ul className={col}>
            <li><Link className={link} href="/booking">{t('nav.booking')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className={head}>{t('footer.legal')}</h3>
          <ul className={col}>
            <li><Link className={link} href="/privacy-policy">{t('footer.privacy')}</Link></li>
            <li><Link className={link} href="/terms">{t('footer.terms')}</Link></li>
            <li><Link className={link} href="/faq">{t('footer.faq')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className={head}>{t('footer.contact')}</h3>
          <ul className={col}>
            <li className="flex items-center gap-2"><Phone size={15} /> <a className={link} href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
            <li className="flex items-center gap-2"><MessageCircle size={15} /> <a className={link} href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li className="flex items-center gap-2"><Mail size={15} /> <a className={link} href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="flex items-center gap-2"><MapPin size={15} /> {site.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. {t('footer.rights')}</p>
          <p className="flex gap-4">
            <Link className={link} href="/privacy-policy">{t('footer.privacy')}</Link>
            <Link className={link} href="/terms">{t('footer.terms')}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

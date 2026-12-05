'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useLang } from '@/lib/i18n';

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image src="/Siem Reap Tour/Day 1 Angkor Highlights/01 Angkor Wat/photo_1.jpg" alt="Angkor Wat at sunrise" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-navy/65" />
      <div className="wrap relative flex min-h-[560px] flex-col justify-center py-24 md:min-h-[640px]">
        <h1 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] !text-white sm:text-5xl md:text-6xl">
          {t('hero.title')}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">{t('hero.sub')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/planner" className="btn btn-gold">{t('cta.plan')}</Link>
          <Link href="/tours" className="btn btn-line">{t('cta.tours')}</Link>
        </div>
      </div>
    </section>
  );
}

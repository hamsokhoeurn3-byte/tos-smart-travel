'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { site } from '@/lib/site';

const links = [
  { href: '/', key: 'nav.home' },
  { href: '/explore', key: 'nav.explore' },
  { href: '/tours', key: 'nav.tours' },
  { href: '/planner', key: 'nav.planner' },
  { href: '/about', key: 'nav.about' },
  { href: '/contact', key: 'nav.contact' },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-navy text-white shadow-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold" onClick={() => setOpen(false)}>
          <Image src={site.logo} alt="" width={36} height={36} unoptimized />
          <span>TOS Travel</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm xl:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`py-1 transition-colors hover:text-gold ${pathname === l.href ? 'border-b-2 border-gold text-gold' : 'text-white/85'}`}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy-800 xl:hidden" aria-label="Mobile">
          <div className="wrap flex flex-col py-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 text-white/90 hover:text-gold">
                {t(l.key)}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

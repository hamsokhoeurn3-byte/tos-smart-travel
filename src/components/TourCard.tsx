import Link from 'next/link';
import Image from 'next/image';
import { Clock, MapPin } from 'lucide-react';
import type { Tour } from '@/lib/data';

export const tones = [
  'from-navy-700 to-navy',
  'from-emerald to-navy-800',
  'from-gold to-navy-700',
];

export default function TourCard({ tour }: { tour: Tour }) {
  return (
    <Link href={`/tours/${tour.slug}`} className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-navy/10 transition-shadow hover:shadow-md">
      <div className={`relative flex h-44 items-end overflow-hidden bg-gradient-to-br p-4 ${tones[tour.tone % 3]}`}>
        {tour.image && (
          <Image src={tour.image} alt={tour.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        )}
        {tour.image && <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />}
        <span className="relative z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy">{tour.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug">{tour.title}</h3>
        <p className="mt-2 flex-1 text-sm text-ink/70">{tour.summary}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="flex items-center gap-3 text-ink/70">
            <span className="flex items-center gap-1"><Clock size={14} />{tour.duration}</span>
            <span className="flex items-center gap-1"><MapPin size={14} />{tour.area}</span>
          </span>
          <span className="font-semibold text-emerald-dark">From ${tour.price}</span>
        </div>
      </div>
    </Link>
  );
}

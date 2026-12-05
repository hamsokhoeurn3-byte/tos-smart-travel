import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check, Clock, MapPin } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { tours } from '@/lib/data';

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const tour = tours.find((t) => t.slug === params.slug);
  return { title: tour?.title ?? 'Tour' };
}

export default function TourDetail({ params }: { params: { slug: string } }) {
  const tour = tours.find((t) => t.slug === params.slug);
  if (!tour) notFound();

  return (
    <>
      <PageHero title={tour.title} text={tour.summary} />
      {tour.image && (
        <div className="relative h-72 md:h-96">
          <Image src={tour.image} alt={tour.title} fill priority sizes="100vw" className="object-cover" />
        </div>
      )}
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-bold">Highlights</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-emerald" size={18} />{h}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Itinerary</h2>
              <ol className="mt-4 space-y-3 border-l-2 border-emerald/40 pl-5">
                {tour.itinerary.map((s) => (
                  <li key={s.time + s.text}><span className="font-semibold text-navy">{s.time}</span> <span className="text-ink/80">{s.text}</span></li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Included</h2>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-ink/80">
                {tour.includes.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          </div>

          <aside className="h-fit rounded-xl bg-white p-6 ring-1 ring-navy/10 lg:sticky lg:top-24">
            <p className="text-sm text-ink/70">From</p>
            <p className="font-display text-4xl font-bold text-navy">${tour.price}<span className="text-base font-normal text-ink/70"> / person</span></p>
            <div className="mt-4 space-y-2 text-sm text-ink/80">
              <p className="flex items-center gap-2"><Clock size={16} />{tour.duration}</p>
              <p className="flex items-center gap-2"><MapPin size={16} />{tour.area}</p>
            </div>
            <Link href={`/booking?tour=${encodeURIComponent(tour.title)}`} className="btn btn-navy mt-6 w-full">Book this tour</Link>
          </aside>
        </div>
      </section>
    </>
  );
}

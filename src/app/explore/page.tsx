import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { destinations } from '@/lib/data';
import { tones } from '@/components/TourCard';

export const metadata = { title: 'Explore Cambodia' };

export default function Explore() {
  return (
    <>
      <PageHero title="Explore Cambodia" text="Three places to start. Each one works as a day trip, a weekend or a base for a longer stay." />
      <section className="section">
        <div className="wrap grid gap-8 md:grid-cols-2">
          {destinations.map((d) => (
            <article key={d.slug} className="overflow-hidden rounded-xl bg-white ring-1 ring-navy/10">
              <div className={`relative h-36 overflow-hidden bg-gradient-to-br p-5 ${tones[d.tone % 3]}`}>
                {d.image && <Image src={d.image} alt={d.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />}
                {d.image && <div className="absolute inset-0 bg-navy/45" />}
                <div className="relative z-10">
                  <p className="text-sm text-white/80">{d.region}</p>
                  <h2 className="font-display text-2xl font-bold !text-white">{d.name}</h2>
                </div>
              </div>
              <div className="p-5">
                <p className="text-ink/80">{d.blurb}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink/80">
                  {d.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p className="mt-4 text-sm"><span className="font-semibold text-navy">Best time:</span> {d.bestTime}</p>
                <Link href="/tours" className="mt-4 inline-block text-sm font-semibold text-emerald-dark hover:underline">See tours</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

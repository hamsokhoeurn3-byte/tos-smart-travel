import Link from 'next/link';
import { Compass, Car, ShieldCheck, Sparkles } from 'lucide-react';
import Hero from '@/components/Hero';
import TourCard, { tones } from '@/components/TourCard';
import { destinations, tours } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold">Popular tours</h2>
            <Link href="/tours" className="text-sm font-semibold text-emerald-dark hover:underline">All tours</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.slice(0, 3).map((t) => <TourCard key={t.slug} tour={t} />)}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="text-3xl font-bold">Where do you want to go?</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {destinations.map((d) => (
              <Link key={d.slug} href="/explore" className={`flex h-32 items-end rounded-xl bg-gradient-to-br p-4 text-white md:h-40 ${tones[d.tone % 3]}`}>
                <span className="font-display text-lg font-semibold">{d.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="text-3xl font-bold">Why travel with TOS</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Compass, title: 'Local knowledge', text: 'Routes and timings built around real conditions: heat, crowds and road times.' },
              { icon: Car, title: 'Tours arranged by local experts', text: 'Our team prepares the guide, route and itinerary for each destination.' },
              { icon: ShieldCheck, title: 'Clear prices', text: 'You see what is included before you pay. No surprise add-ons.' },
              { icon: Sparkles, title: 'AI that drafts, people that confirm', text: 'The planner gives you a starting itinerary. Our team checks and books it.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="text-emerald" size={28} />
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-ink/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald text-white">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold !text-white">Get a draft itinerary in a minute</h2>
            <p className="mt-2 max-w-xl text-white/90">Tell the AI Travel Planner your days, budget and interests. Send the result to us and we will turn it into a booking.</p>
          </div>
          <Link href="/planner" className="btn btn-gold shrink-0">Open the planner</Link>
        </div>
      </section>
    </>
  );
}

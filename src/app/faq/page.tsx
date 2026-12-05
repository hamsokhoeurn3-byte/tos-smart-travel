import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { faqs } from '@/lib/data';

export const metadata = { title: 'FAQ' };

export default function FAQ() {
  return (
    <>
      <PageHero title="Frequently asked questions" />
      <section className="section">
        <div className="wrap max-w-3xl">
          <div className="relative h-64 overflow-hidden rounded-xl ring-1 ring-navy/10 mb-8">
            <Image
              src="/Siem Reap Tour/Day 1 Angkor Highlights/02 Angkor Thom and Bayon/photo_1.jpg"
              alt="Cambodia travel FAQ"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-2xl font-bold font-display">Frequently Asked Questions</h2>
              <p className="text-white/90">Everything you need to know before traveling to Cambodia</p>
            </div>
          </div>
          <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-xl bg-white p-5 ring-1 ring-navy/10">
              <summary className="cursor-pointer font-display text-lg font-semibold text-navy">{f.q}</summary>
              <p className="mt-3 text-ink/80">{f.a}</p>
            </details>
          ))}
          </div>
        </div>
      </section>
    </>
  );
}

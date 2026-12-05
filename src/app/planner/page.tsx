'use client';
import { FormEvent, Fragment, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { useLang } from '@/lib/i18n';

const interests = ['Temples', 'Nature', 'Food', 'Beaches', 'Culture', 'Adventure', 'Relaxing'];

function Bold({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}

function Result({ text }: { text: string }) {
  return (
    <div className="space-y-2">
      {text.split('\n').map((raw, i) => {
        const line = raw.trim();
        if (!line) return null;
        if (line.startsWith('#')) return <h3 key={i} className="pt-3 text-lg font-semibold"><Bold text={line.replace(/^#+\s*/, '')} /></h3>;
        if (/^[-*]\s/.test(line)) return <p key={i} className="pl-4 text-ink/85">• <Bold text={line.replace(/^[-*]\s/, '')} /></p>;
        return <p key={i} className="text-ink/85"><Bold text={line} /></p>;
      })}
    </div>
  );
}

export default function Planner() {
  const { lang } = useLang();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [plan, setPlan] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      days: Number(fd.get('days')),
      travelers: Number(fd.get('travelers')),
      budget: String(fd.get('budget')),
      start: String(fd.get('start')),
      interests: fd.getAll('interests').map(String),
      notes: String(fd.get('notes') ?? ''),
      lang,
    };
    setLoading(true); setError(''); setPlan('');
    try {
      const res = await fetch('/api/planner', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'The planner could not respond. Please try again.');
      setPlan(json.plan);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The planner could not respond. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHero title="AI Travel Planner" text="Answer five quick questions and get a draft day-by-day plan. Our team can then check it and book it for you." />
      <section className="section">
        <div className="wrap">
          <div className="relative h-64 overflow-hidden rounded-xl ring-1 ring-navy/10 mb-8">
            <Image
              src="/Siem Reap Tour/Day 1 Angkor Highlights/03 Ta Prohm/photo_1.jpg"
              alt="AI Travel Planner Cambodia"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-2xl font-bold font-display">Plan Your Trip</h2>
              <p className="text-white/90">Let our AI draft your perfect Cambodia itinerary</p>
            </div>
          </div>
        </div>
        <div className="wrap grid gap-10 lg:grid-cols-5">
          <form onSubmit={onSubmit} className="space-y-4 lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="label" htmlFor="days">Days</label><input id="days" name="days" type="number" min={1} max={21} defaultValue={4} className="field" /></div>
              <div><label className="label" htmlFor="travelers">Travelers</label><input id="travelers" name="travelers" type="number" min={1} max={30} defaultValue={2} className="field" /></div>
            </div>
            <div>
              <label className="label" htmlFor="budget">Budget</label>
              <select id="budget" name="budget" defaultValue="Mid-range" className="field">
                <option>Budget</option><option>Mid-range</option><option>Comfort</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="start">Arriving in</label>
              <select id="start" name="start" className="field"><option>Siem Reap</option><option>Phnom Penh</option><option>Sihanoukville</option></select>
            </div>
            <fieldset>
              <legend className="label">Interests</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((i) => (
                  <label key={i} className="cursor-pointer">
                    <input type="checkbox" name="interests" value={i} className="peer sr-only" defaultChecked={i === 'Temples' || i === 'Food'} />
                    <span className="inline-block rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-navy/15 peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold">{i}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div><label className="label" htmlFor="notes">Anything else?</label><textarea id="notes" name="notes" rows={3} maxLength={800} className="field" placeholder="Kids, mobility, dates, must-see places…" /></div>
            <button className="btn btn-navy w-full" disabled={loading}>{loading ? 'Planning…' : 'Create my itinerary'}</button>
          </form>

          <div className="rounded-xl bg-white p-6 ring-1 ring-navy/10 lg:col-span-3" aria-live="polite">
            {error && <p role="alert" className="text-red-700">{error}</p>}
            {!plan && !error && !loading && <p className="text-ink/70">Your itinerary will appear here.</p>}
            {loading && <p className="text-ink/70">Drafting your itinerary…</p>}
            {plan && (
              <>
                <Result text={plan} />
                <div className="mt-6 flex flex-wrap gap-3 border-t border-navy/10 pt-5">
                  <Link href="/booking" className="btn btn-gold">Send this plan to our team</Link>
                  <p className="basis-full text-xs text-ink/60">AI drafts can contain mistakes. Prices and opening times are confirmed by our team before booking.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

'use client';
import { useSearchParams } from 'next/navigation';
import { tours } from '@/lib/data';
import { useSubmit } from '@/lib/useSubmit';

export default function BookingForm() {
  const params = useSearchParams();
  const preset = params.get('tour') ?? '';
  const { state, error, submit } = useSubmit('/api/booking');

  if (state === 'done') {
    return <p className="rounded-lg bg-emerald-light p-5 text-emerald-dark">Booking request received. We will confirm availability and price by email.</p>;
  }
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="access_key" value="be8ffe25-3fb5-49c3-8b49-411e8e0e48ad" />
      <input type="hidden" name="subject" value="New booking request from TOS Travel Agency" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div><label className="label" htmlFor="b-name">Full name</label><input id="b-name" name="name" required maxLength={120} className="field" /></div>
      <div><label className="label" htmlFor="b-email">Email</label><input id="b-email" name="email" type="email" required className="field" /></div>
      <div><label className="label" htmlFor="b-phone">Phone / WhatsApp</label><input id="b-phone" name="phone" maxLength={40} className="field" /></div>
      <div>
        <label className="label" htmlFor="b-tour">Tour</label>
        <select id="b-tour" name="tour" defaultValue={preset} className="field">
          <option value="">Custom trip / not sure yet</option>
          {tours.map((t) => <option key={t.slug} value={t.title}>{t.title}</option>)}
        </select>
      </div>
      <div><label className="label" htmlFor="b-date">Travel date</label><input id="b-date" name="travel_date" type="date" className="field" /></div>
      <div><label className="label" htmlFor="b-guests">Guests</label><input id="b-guests" name="guests" type="number" min={1} max={50} defaultValue={2} className="field" /></div>
      <div className="sm:col-span-2"><label className="label" htmlFor="b-notes">Notes</label><textarea id="b-notes" name="notes" rows={4} maxLength={2000} className="field" placeholder="Hotel, interests, dietary needs, kids…" /></div>
      {state === 'error' && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><button className="btn btn-navy" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send booking request'}</button></div>
    </form>
  );
}

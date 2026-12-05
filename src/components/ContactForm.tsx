'use client';
import { useSubmit } from '@/lib/useSubmit';

export default function ContactForm() {
  const { state, error, submit } = useSubmit('/api/contact');
  if (state === 'done') {
    return <p className="rounded-lg bg-emerald-light p-5 text-emerald-dark">Message sent. We reply by email, usually within one business day.</p>;
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="hidden" name="access_key" value="be8ffe25-3fb5-49c3-8b49-411e8e0e48ad" />
      <input type="hidden" name="subject" value="New contact message from TOS Travel Agency" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div><label className="label" htmlFor="c-name">Your name</label><input id="c-name" name="name" required maxLength={120} className="field" /></div>
      <div><label className="label" htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" required className="field" /></div>
      <div><label className="label" htmlFor="c-msg">How can we help?</label><textarea id="c-msg" name="message" rows={5} required maxLength={3000} className="field" /></div>
      {state === 'error' && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button className="btn btn-navy" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}

import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { getAdminClient } from '@/lib/supabase';
import { tours } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

type Booking = { id: string; created_at: string; name: string; email: string; phone: string | null; tour: string | null; travel_date: string | null; guests: number | null; notes: string | null; status: string };
type Message = { id: string; created_at: string; name: string; email: string; message: string };

async function setStatus(formData: FormData) {
  'use server';
  const status = String(formData.get('status'));
  if (!['pending', 'confirmed', 'cancelled'].includes(status)) return;
  const db = getAdminClient();
  if (!db) return;
  await db.from('bookings').update({ status }).eq('id', String(formData.get('id')));
  revalidatePath('/admin');
}

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'messages', label: 'Messages' },
  { id: 'tours', label: 'Tours' },
];

export default async function Admin({ searchParams }: { searchParams: { tab?: string } }) {
  const tab = tabs.some((t) => t.id === searchParams.tab) ? searchParams.tab! : 'overview';
  const db = getAdminClient();
  let bookings: Booking[] = [];
  let messages: Message[] = [];
  if (db) {
    const [b, m] = await Promise.all([
      db.from('bookings').select('*').order('created_at', { ascending: false }).limit(200),
      db.from('messages').select('*').order('created_at', { ascending: false }).limit(200),
    ]);
    bookings = (b.data ?? []) as Booking[];
    messages = (m.data ?? []) as Message[];
  }
  const fmt = (s: string) => new Date(s).toLocaleString();

  return (
    <div className="wrap section">
      <h1 className="text-3xl font-bold">Admin dashboard</h1>
      {!db && <p className="mt-4 rounded-lg bg-gold/20 p-4 text-sm text-navy">Supabase is not configured. Add the keys in .env.local and run supabase/schema.sql.</p>}

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Admin sections">
        {tabs.map((t) => (
          <Link key={t.id} href={`/admin?tab=${t.id}`} className={`rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.id ? 'bg-navy text-white' : 'bg-white ring-1 ring-navy/15'}`}>{t.label}</Link>
        ))}
      </nav>

      {tab === 'overview' && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ['Pending bookings', bookings.filter((b) => b.status === 'pending').length],
            ['All bookings', bookings.length],
            ['Messages', messages.length],
          ].map(([label, n]) => (
            <div key={String(label)} className="rounded-xl bg-white p-6 ring-1 ring-navy/10">
              <p className="text-sm text-ink/70">{label}</p>
              <p className="font-display text-4xl font-bold text-navy">{n}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'bookings' && (
        <div className="mt-8 overflow-x-auto rounded-xl bg-white ring-1 ring-navy/10">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-navy/5 text-navy"><tr>{['Received', 'Guest', 'Tour', 'Date', 'Guests', 'Notes', 'Status'].map((h) => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {bookings.length === 0 && <tr><td colSpan={7} className="p-6 text-ink/60">No bookings yet.</td></tr>}
              {bookings.map((b) => (
                <tr key={b.id} className="border-t border-navy/10 align-top">
                  <td className="p-3">{fmt(b.created_at)}</td>
                  <td className="p-3"><div className="font-medium">{b.name}</div><a className="text-emerald-dark" href={`mailto:${b.email}`}>{b.email}</a><div>{b.phone}</div></td>
                  <td className="p-3">{b.tour ?? 'Custom'}</td>
                  <td className="p-3">{b.travel_date ?? '-'}</td>
                  <td className="p-3">{b.guests}</td>
                  <td className="max-w-xs p-3">{b.notes}</td>
                  <td className="p-3">
                    <form action={setStatus} className="flex gap-1">
                      <input type="hidden" name="id" value={b.id} />
                      <select name="status" defaultValue={b.status} className="rounded border border-navy/20 px-2 py-1">
                        <option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="cancelled">Cancelled</option>
                      </select>
                      <button className="rounded bg-navy px-2 py-1 text-white">Save</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'messages' && (
        <ul className="mt-8 space-y-3">
          {messages.length === 0 && <li className="text-ink/60">No messages yet.</li>}
          {messages.map((m) => (
            <li key={m.id} className="rounded-xl bg-white p-5 ring-1 ring-navy/10">
              <p className="font-medium">{m.name} <a className="font-normal text-emerald-dark" href={`mailto:${m.email}`}>{m.email}</a></p>
              <p className="text-xs text-ink/60">{fmt(m.created_at)}</p>
              <p className="mt-2 whitespace-pre-wrap">{m.message}</p>
            </li>
          ))}
        </ul>
      )}

      {tab === 'tours' && (
        <div className="mt-8">
          <p className="mb-4 text-sm text-ink/70">Tours are edited in <code>src/lib/data.ts</code>. A database-backed editor is the next step.</p>
          <ul className="divide-y divide-navy/10 rounded-xl bg-white ring-1 ring-navy/10">
            {tours.map((t) => (
              <li key={t.slug} className="flex items-center justify-between p-4"><span>{t.title}</span><span className="text-sm text-ink/70">{t.duration} · ${t.price}</span></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

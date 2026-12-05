import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase';

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? '').trim().slice(0, 120);
  const email = String(b?.email ?? '').trim().slice(0, 200);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: 'Enter your name and a valid email.' }, { status: 400 });
  }
  const guests = Math.min(50, Math.max(1, Number(b?.guests) || 1));
  const travelDate = /^\d{4}-\d{2}-\d{2}$/.test(String(b?.travel_date ?? '')) ? String(b.travel_date) : null;

  const db = getAdminClient();
  if (!db) return NextResponse.json({ ok: true, demo: true });
  const { error } = await db.from('bookings').insert({
    name,
    email,
    phone: String(b?.phone ?? '').slice(0, 40) || null,
    tour: String(b?.tour ?? '').slice(0, 200) || null,
    travel_date: travelDate,
    guests,
    notes: String(b?.notes ?? '').slice(0, 2000) || null,
  });
  if (error) return NextResponse.json({ error: 'We could not save your request. Please try again.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}

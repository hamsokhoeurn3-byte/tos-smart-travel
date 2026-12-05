import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase';

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? '').trim().slice(0, 120);
  const email = String(b?.email ?? '').trim().slice(0, 200);
  const message = String(b?.message ?? '').trim().slice(0, 3000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    return NextResponse.json({ error: 'Enter your name, a valid email and a message.' }, { status: 400 });
  }
  const db = getAdminClient();
  if (!db) return NextResponse.json({ ok: true, demo: true }); // Supabase not configured yet
  const { error } = await db.from('messages').insert({ name, email, message });
  if (error) return NextResponse.json({ error: 'We could not save your message. Please try again.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}

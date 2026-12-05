'use client';
import { useState, FormEvent } from 'react';

export function useSubmit(endpoint: string) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState('sending');
    setError('');
    try {
      const payload = {
        ...data,
        access_key: 'be8ffe25-3fb5-49c3-8b49-411e8e0e48ad',
        from_name: 'TOS Travel Agency Website',
        to_email: 'hamsokhoeurn3@gmail.com',
      };
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || 'Something went wrong. Please try again.');
      form.reset();
      setState('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  }
  return { state, error, submit };
}

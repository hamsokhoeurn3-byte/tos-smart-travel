'use client';
import { useState } from 'react';
import { tours, tourCategories } from '@/lib/data';
import TourCard from './TourCard';

export default function ToursList() {
  const [cat, setCat] = useState<string>('All');
  const list = cat === 'All' ? tours : tours.filter((t) => t.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tours">
        {tourCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${cat === c ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-navy/15 hover:bg-navy/5'}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => <TourCard key={t.slug} tour={t} />)}
      </div>
    </>
  );
}

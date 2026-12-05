import { Suspense } from 'react';
import PageHero from '@/components/PageHero';
import BookingForm from '@/components/BookingForm';

export const metadata = { title: 'Booking' };

export default function BookingPage() {
  return (
    <>
      <PageHero title="Booking & inquiry" text="Send a request. We confirm availability and price by email before you pay anything." />
      <section className="section">
        <div className="wrap max-w-3xl">
          <Suspense fallback={<p>Loading form…</p>}><BookingForm /></Suspense>
        </div>
      </section>
    </>
  );
}

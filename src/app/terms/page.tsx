import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/site';

export const metadata = { title: 'Terms & Conditions' };

export default function Terms() {
  return (
    <>
      <PageHero title="Terms & Conditions" text="The rules for booking and traveling with us." />
      <section className="section">
        <div className="wrap max-w-3xl">
          <div className="relative h-64 overflow-hidden rounded-xl ring-1 ring-navy/10 mb-8">
            <Image
              src="/Siem Reap Tour/Day 1 Angkor Highlights/05 Pub Street/photo_2.jpg"
              alt="Terms and Conditions Cambodia"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-2xl font-bold font-display">Terms & Conditions</h2>
              <p className="text-white/90">Booking rules, payment and cancellation policy</p>
            </div>
          </div>
          <div className="prose-legal max-w-3xl">
            <p><em>Template text. Replace the example numbers with your real policy and have it reviewed before launch.</em></p>
            <h2>Bookings</h2>
            <p>A booking request is not confirmed until we confirm availability and price by email. Prices are in US dollars and may change until confirmed.</p>
            <h2>Payment</h2>
            <p>We tell you the accepted payment methods and any deposit when we confirm. The balance is due before or at the start of the service, as stated in your confirmation.</p>
            <h2>Cancellation and changes</h2>
            <ul>
              <li>Example: free cancellation up to 48 hours before a day tour.</li>
              <li>Example: multi-day trips and island stays may carry earlier deadlines, shown in your confirmation.</li>
              <li>Changes are accommodated when availability allows.</li>
            </ul>
            <h2>Weather and safety</h2>
            <p>Tours may change or be rescheduled because of weather, road, boat or safety conditions. We will offer an alternative or a refund of unused services.</p>
            <h2>Traveler responsibilities</h2>
            <p>You are responsible for your visa, passport, health and travel insurance, and for respecting local laws and temple dress codes.</p>
            <h2>Liability</h2>
            <p>We act as an organizer and use third-party providers. We are not liable for events outside our reasonable control, to the extent the law allows.</p>
            <h2>AI Travel Planner</h2>
            <p>Planner output is a draft for inspiration. It can be wrong. Prices, hours and availability are confirmed by our team.</p>
            <h2>Contact</h2>
            <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}

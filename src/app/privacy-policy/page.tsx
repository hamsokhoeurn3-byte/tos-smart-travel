import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/site';

export const metadata = { title: 'Privacy Policy' };

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" text="What we collect, why, and how to ask us to delete it." />
      <section className="section">
        <div className="wrap max-w-3xl">
          <div className="relative h-64 overflow-hidden rounded-xl ring-1 ring-navy/10 mb-8">
            <Image
              src="/Siem Reap Tour/Day 1 Angkor Highlights/04 Pre Rup/photo_1.jpg"
              alt="Privacy Policy Cambodia"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-2xl font-bold font-display">Privacy Policy</h2>
              <p className="text-white/90">Your data protection and privacy rights</p>
            </div>
          </div>
          <div className="prose-legal max-w-3xl">
          <p><em>Template text. Have it reviewed against the laws that apply to your business before launch.</em></p>
          <h2>What we collect</h2>
          <ul>
            <li>Contact and booking forms: name, email, phone, travel dates, number of guests and your notes.</li>
            <li>AI Travel Planner: the preferences you enter (days, budget, interests, notes). Do not enter passport numbers or payment details.</li>
            <li>Basic technical data such as browser type and pages visited, if analytics are enabled.</li>
          </ul>
          <h2>How we use it</h2>
          <ul>
            <li>To reply to you, confirm bookings and arrange tours and experiences.</li>
            <li>To generate your itinerary: planner inputs are sent to Google Gemini to produce the draft.</li>
            <li>To improve the website.</li>
          </ul>
          <h2>Where it is stored</h2>
          <p>Form submissions are stored in our database hosted by Supabase. Access is limited to authorized staff.</p>
          <h2>Sharing</h2>
          <p>We share details only with partners needed to deliver your trip, such as hotels, drivers and guides, or when the law requires it. We do not sell personal data.</p>
          <h2>Cookies and language setting</h2>
          <p>We store your language choice in your browser. If we add analytics cookies, we will say so here.</p>
          <h2>Your choices</h2>
          <p>You can ask to see, correct or delete your data by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <h2>Changes</h2>
          <p>We will update this page when our practices change.</p>
          </div>
        </div>
      </section>
    </>
  );
}

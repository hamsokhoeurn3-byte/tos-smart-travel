import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';

export const metadata = { title: 'About Us' };

export default function About() {
  return (
    <>
      <PageHero title="About TOS Travel Agency" text="A Cambodia-based team that plans tours and experiences for visitors from across Asia and beyond." />
      <section className="section">
        <div className="wrap grid max-w-4xl gap-10">
          <div className="lg:col-span-2">
            <div className="relative h-64 overflow-hidden rounded-xl ring-1 ring-navy/10">
              <Image
                src="/Siem Reap Tour/Day 1 Angkor Highlights/01 Angkor Wat/photo_1.jpg"
                alt="TOS Travel Agency team"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h2 className="text-2xl font-bold font-display">Our story</h2>
                <p className="mt-2 text-white/90">
                  Replace this paragraph with the real company story: when TOS started, who founded it and why. Visitors trust agencies they can picture, so name the people and the place.
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold">How we work</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/80">
              <li>We reply to every inquiry by email and confirm price and availability before you pay.</li>
              <li>We work with ZAP (Zeal Aspiration Partner) on tour content and planning.</li>
              <li>We support visitors in English, Chinese, Korean and Japanese.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Team</h2>
            <p className="mt-3 text-ink/80">Meet our local guides and travel coordinators.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { name: 'Guide Sopheap', role: 'Temple Specialist', img: '/Siem Reap Tour/Day 1 Angkor Highlights/01 Angkor Wat/photo_2.jpg' },
                { name: 'Guide Visoth', role: 'Nature & Wildlife', img: '/Siem Reap Tour/Day 3 Culture and Tonle Sap/04 Tonle Sap Sunset/photo_1.jpg' },
                { name: 'Coordinator Srey', role: 'Island & Beach Tours', img: '/Siem Reap Tour/Day 2 Temples and Circus/05 Phare Circus/photo_1.jpg' },
              ].map((member) => (
                <div key={member.name} className="rounded-xl bg-white p-4 ring-1 ring-navy/10 text-center">
                  <Image src={member.img} alt={member.name} width={120} height={120} className="mx-auto rounded-full object-cover" />
                  <h3 className="mt-3 font-semibold text-navy">{member.name}</h3>
                  <p className="text-sm text-ink/60">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
          <div><Link href="/contact" className="btn btn-navy">Talk to us</Link></div>
        </div>
      </section>
    </>
  );
}

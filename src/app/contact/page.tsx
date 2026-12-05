import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata = { title: 'Contact Us' };

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" text="Questions about a tour, a price or a date? Write to us or message us directly." />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <div className="relative h-64 overflow-hidden rounded-xl ring-1 ring-navy/10 mb-8">
              <Image
                src="/Siem Reap Tour/Day 1 Angkor Highlights/05 Pub Street/photo_1.jpg"
                alt="TOS Travel Agency office Siem Reap"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h2 className="text-2xl font-bold font-display">Visit Our Office</h2>
                <p className="text-white/90">{site.address}</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-bold">Send a message</h2>
            <ContactForm />
          </div>
          <div className="space-y-6">
            <ul className="space-y-3 text-ink/85">
              <li className="flex items-center gap-3"><Phone size={18} className="text-emerald" /><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
              <li className="flex items-center gap-3"><MessageCircle size={18} className="text-emerald" /><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
              <li className="flex items-center gap-3"><Mail size={18} className="text-emerald" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="flex items-center gap-3"><MapPin size={18} className="text-emerald" />{site.address}</li>
            </ul>
            <iframe
              title="Map of Siem Reap"
              className="h-72 w-full rounded-xl border-0"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=103.82%2C13.33%2C103.89%2C13.40&layer=mapnik&marker=13.3633%2C103.8564"
            />
          </div>
        </div>
      </section>
    </>
  );
}

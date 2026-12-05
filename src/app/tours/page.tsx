import PageHero from '@/components/PageHero';
import ToursList from '@/components/ToursList';

export const metadata = { title: 'Tours & Experiences' };

export default function ToursPage() {
  return (
    <>
      <PageHero title="Tours & Experiences" text="Guided temple visits, nature trips and island experiences. Prices are per person." />
      <section className="section"><div className="wrap"><ToursList /></div></section>
    </>
  );
}

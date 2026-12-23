import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { FaqHero, FaqList } from './Sections';

export const metadata = {
  title: 'FAQ | The Uttrayan, Chakrata',
  description: 'Answers to common questions about The Uttrayan in Purodi New, Chakrata: location, rooms and rates, booking, dining and weddings.',
};

export default function FaqPage() {
  return (
    <>
      <Header />
      <main>
        <FaqHero />
        <FaqList />
      </main>
      <Footer />
    </>
  );
}

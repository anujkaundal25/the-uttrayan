import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import RateCard from './RateCard';
import RoomsHero from './RoomsHero';

export const metadata = {
  title: 'Room Rates | The Uttrayan, Chakrata',
  description:
    'Room types and rates at The Uttrayan in Purodi New, Chakrata. Deluxe Rooms sleep up to three guests, with a smart TV and a mini-fridge.',
};

export default function RoomsPage() {
  return (
    <>
      <Header />
      <main>
        <RoomsHero />
        <div id="room-list" className="scroll-mt-24"><RateCard /></div>
      </main>
      <Footer />
    </>
  );
}

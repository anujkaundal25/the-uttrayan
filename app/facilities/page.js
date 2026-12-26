import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import PageHero from '@/components/ui/PageHero';
import EditorialRows from '@/components/ui/EditorialRows';
import Gallery from '@/components/home/Gallery';
import ContactCTA from '@/components/home/ContactCTA';
import { facilities, slugify } from '@/lib/data';

export const metadata = {
  title: 'Facilities | The Uttrayan, Chakrata',
  description: 'Restaurant, bar and lounge, games lounge and an open-air terrace at The Uttrayan, Chakrata.',
};

// A longer description for each facility on this page (the home page shows the short one).
const more = {
  Restaurant: 'Buffet and table dining under a timber ceiling, with fresh, home-style mountain cooking and multi-cuisine favourites from breakfast to dinner.',
  'Bar and lounge': 'Velvet seating beside an arched, softly lit bar. Settle in after dinner with a drink and good company.',
  'Games lounge': 'A pool table and a relaxed lounge for rainy afternoons, cold evenings and friendly rivalries.',
  'Open-air terrace': 'Tables set out in front of the ridgelines. Take breakfast in the sun or sit out by the bonfire after dark.',
};

export default function FacilitiesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          image="/images/restaurant.jpg"
          alt="The Uttrayan restaurant with a timber ceiling"
          crumb="Facilities"
          title={['Everything', 'under one roof']}
          intro="Dining, drinks, games and an open-air terrace, all a few steps from your room."
        />
        <EditorialRows
          heading="Spaces to share"
          intro="Every space is open to hotel guests. Ask the front desk about timings and private bookings."
          items={facilities.map(([name, img, , text]) => ({
            id: slugify(name),
            title: name,
            text: more[name] ?? text,
            image: `/images/${img}`,
            alt: `${name} at The Uttrayan`,
          }))}
        />
        <Gallery />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

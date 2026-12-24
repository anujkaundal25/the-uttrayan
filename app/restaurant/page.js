import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import RestaurantHero from './RestaurantHero';
import { AboutRestaurant, AmbienceGallery, CuisineHighlights, DiningExperience } from './Sections';

export const metadata = {
  title: 'Restaurant | The Uttrayan, Chakrata',
  description:
    'Paakuyi Dining at The Uttrayan, Chakrata: a multi-cuisine restaurant under a timber ceiling, with home-style Pahadi food, buffet and table service, and valley views.',
};

export default function RestaurantPage() {
  return (
    <>
      <Header />
      <main>
        <RestaurantHero />
        <AboutRestaurant />
        <DiningExperience />
        <CuisineHighlights />
        <AmbienceGallery />
      </main>
      <Footer />
    </>
  );
}

import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { restaurantMenu } from '@/lib/restaurantdata';
import MenuOverlay from '../bar/MenuOverlay';
import { About, Experience, Hero, Kitchens, MenuTeaser, Occasions } from './Sections';

export const metadata = {
  title: 'Restaurant | The Uttrayan, Chakrata',
  description:
    'Paakuyi Dining at The Uttrayan, Chakrata: a multi-cuisine restaurant under a timber ceiling, with North Indian, tandoor, Chinese and Continental food, open 8 AM to 10 PM.',
};

export default function RestaurantPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Kitchens />
        <MenuTeaser />
        <Occasions />
      </main>
      <Footer />
      <MenuOverlay menu={restaurantMenu} menuId="restaurant" />
    </>
  );
}

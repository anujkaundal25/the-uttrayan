import { ChefHat, Soup, UtensilsCrossed, Wine } from 'lucide-react';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { AboutSplit, GhostLink, PhotoRow, VenueHero } from '@/components/venue/Venue';
import { restaurantMenu } from '@/lib/restaurantdata';
import MenuOverlay, { OpenMenuButton } from '../bar/MenuOverlay';
import { Kitchens, MenuTeaser } from './Sections';
import { about, hero, moments } from './content';

export const metadata = {
  title: 'Restaurant | The Uttrayan, Chakrata',
  description:
    'Paakuyi Dining at The Uttrayan, Chakrata: a multi-cuisine restaurant under a timber ceiling, with North Indian, tandoor, Chinese and Continental food, open 8 AM to 10 PM.',
};

const featureIcons = { cuisine: UtensilsCrossed, buffet: ChefHat, bar: Wine };

export default function RestaurantPage() {
  return (
    <>
      <Header />
      <main>
        <VenueHero
          crumb="Restaurant" eyebrow="The Uttrayan" title="Paakuyi" accent="Dining"
          tagline={hero.tagline} text={hero.text} image={hero.image} imageAlt={hero.imageAlt}
          badge={{ Icon: Soup, label: 'Open 8 AM to 10 PM' }}
          actions={<>
            <OpenMenuButton menuId="restaurant">Explore Menu</OpenMenuButton>
            <GhostLink href="#through-the-day" Icon={UtensilsCrossed}>Through the Day</GhostLink>
          </>}
        />
        <AboutSplit
          eyebrow="About Paakuyi Dining" title={about.title} paragraphs={about.paragraphs}
          image={about.image} imageAlt={about.imageAlt}
          badge={{ Icon: ChefHat, label: 'Multi-Cuisine Kitchen' }}
          features={about.features.map((f) => ({ ...f, Icon: featureIcons[f.icon] }))}
        />
        <Kitchens />
        <MenuTeaser />
        <PhotoRow id="through-the-day" eyebrow="Through the Day" title="From First Light to Lamplight" photos={moments} />
      </main>
      <Footer />
      <MenuOverlay menu={restaurantMenu} menuId="restaurant" />
    </>
  );
}

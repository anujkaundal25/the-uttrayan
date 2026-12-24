import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import BarHero from './BarHero';
import { AboutBar, AmbienceGallery, BeverageMenu, SignatureDrinks } from './Sections';

export const metadata = {
  title: 'Paakuyi Bar | The Uttrayan, Chakrata',
  description:
    'Paakuyi Bar at The Uttrayan, Chakrata: signature cocktails, mocktails and classics in a warm timber lounge beside the restaurant, with valley views.',
};

export default function BarPage() {
  return (
    <>
      <Header />
      <main>
        <BarHero />
        <AboutBar />
        <SignatureDrinks />
        <BeverageMenu />
        <AmbienceGallery />
      </main>
      <Footer />
    </>
  );
}

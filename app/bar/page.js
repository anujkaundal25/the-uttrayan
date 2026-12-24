import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import BarHero from './BarHero';
import MenuOverlay from './MenuOverlay';
import { AboutBar, Experience, MenuTeaser, SignatureDrinks } from './Sections';

export const metadata = {
  title: 'Paakuyi Bar | The Uttrayan, Chakrata',
  description:
    'Paakuyi Bar at The Uttrayan, Chakrata: signature cocktails, premium spirits and live music in a warm timber lounge, indoors or under the stars.',
};

export default function BarPage() {
  return (
    <>
      <Header />
      <main>
        <BarHero />
        <AboutBar />
        <SignatureDrinks />
        <MenuTeaser />
        <Experience />
      </main>
      <Footer />
      {/* The menu book opens over the whole page from "Explore Menu", "View Menu" or the book itself */}
      <MenuOverlay />
    </>
  );
}

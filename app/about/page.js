import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { AboutHero, StoryFounder, RoomsAccommodation, ServicesExperiences, Hospitality } from './Sections';

export const metadata = {
  title: 'About | The Uttrayan, Chakrata',
  description: 'The story of The Uttrayan, a wood-built mountain hotel in Purodi New, Chakrata, Uttarakhand.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <StoryFounder />
        <RoomsAccommodation />
        <ServicesExperiences />
        <Hospitality />
      </main>
      <Footer />
    </>
  );
}

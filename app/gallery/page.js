import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import PageHero from '@/components/ui/PageHero';
import PhotoGrid from './PhotoGrid';
import ContactCTA from '@/components/home/ContactCTA';

export const metadata = {
  title: 'Gallery | The Uttrayan, Chakrata',
  description: 'Photos of the rooms, dining, celebrations and mountain views at The Uttrayan, Chakrata.',
};

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          short
          image="/gallery/10.webp"
          alt="Flower-decorated venue lit up at dusk"
          crumb="Gallery"
          title={['Moments', 'to remember']}
          intro="Rooms, dining, celebrations and the views from the hill. Choose any photo to see it larger."
        />
        <PhotoGrid />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

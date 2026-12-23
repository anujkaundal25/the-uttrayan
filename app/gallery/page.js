import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import GalleryHero from './GalleryHero';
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
        <GalleryHero />
        <PhotoGrid />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

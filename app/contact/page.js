import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import ContactHero from './ContactHero';
import ContactDetails from './ContactDetails';
import BookingRequest from './BookingRequest';

export const metadata = {
  title: 'Contact | The Uttrayan, Chakrata',
  description: 'Call, message or email The Uttrayan in Purodi New, Chakrata, and send your dates for a booking request.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <ContactDetails />
        <BookingRequest />
      </main>
      <Footer />
    </>
  );
}

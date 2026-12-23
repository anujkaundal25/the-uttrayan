import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import PageHero from '@/components/ui/PageHero';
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
        <PageHero
          short
          image="/images/terrace.jpg"
          alt="Open-air terrace in front of the ridgelines"
          crumb="Contact"
          title={['Plan your', 'stay with us']}
          intro="Call, message or email the front desk, or send your dates below and we will reply with availability."
          actions={
            <div className="flex flex-wrap items-center gap-4">
              <a href="#book" className="fill-btn rounded-full bg-gold px-8 py-4 font-semibold text-night [--fill:white]">
                Send your dates
              </a>
            </div>
          }
        />
        <ContactDetails />
        <BookingRequest />
      </main>
      <Footer />
    </>
  );
}

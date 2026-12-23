import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import PageHero from '@/components/ui/PageHero';
import EditorialRows from '@/components/ui/EditorialRows';
import ContactCTA from '@/components/home/ContactCTA';
import { services, mail, slugify } from '@/lib/data';

export const metadata = {
  title: 'Services | The Uttrayan, Chakrata',
  description: 'Stays, dining, weddings, bonfires, indoor games and nature experiences at The Uttrayan, Chakrata.',
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          image="/images/weddings.webp"
          alt="Wedding celebration venue at The Uttrayan"
          crumb="Services"
          title={['More to', 'experience']}
          intro="From a quiet night's stay to a full mountain wedding, here is everything we can arrange for you."
        />
        <EditorialRows
          heading="Everything we offer"
          intro="Tell us what you have in mind and we will put the details together for you."
          items={services.map((s) => ({ id: slugify(s.title), title: s.title, subtitle: s.fullName, text: s.text, image: s.image, alt: s.alt }))}
          action={(item) => (
            <a href={mail(`Enquiry: ${item.title}`)} className="btn-dark rounded-full">
              Ask about {item.title.toLowerCase()}
            </a>
          )}
        />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

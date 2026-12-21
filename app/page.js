import Loader from '@/components/ui/Loader';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Statistics from '@/components/home/Statistics';
import Rooms from '@/components/home/Rooms';
import WhyUs from '@/components/home/WhyUs';
import Testimonials from '@/components/home/Testimonials';
import Facilities from '@/components/home/Facilities';
import ContactCTA from '@/components/home/ContactCTA';
import Blog from '@/components/home/Blog';

export default function Home() {
  return (
    <>
      <Loader />
      <Header />
      <main>
        <Hero />
        <About />
        <Statistics />
        <Rooms />
        <WhyUs />
        <Facilities />
        <Testimonials />
        <Blog />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

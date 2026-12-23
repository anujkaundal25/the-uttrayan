import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { BlogHero, FeaturedStory, StoryCards, PlanYourStay } from './Sections';

export const metadata = {
  title: 'Blog | The Uttrayan, Chakrata',
  description: 'Travel tips and stories from The Uttrayan, a mountain hotel in Chakrata, Uttarakhand.',
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main>
        <BlogHero />
        <FeaturedStory />
        <StoryCards />
        <PlanYourStay />
      </main>
      <Footer />
    </>
  );
}

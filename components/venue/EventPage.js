// One event page (Weddings, Corporate Events, Birthday Parties): the words and photos are in lib/eventsdata.js.
import {
  BedDouble, Briefcase, Cake, Camera, Coffee, Gamepad2, Gift, Heart, Mountain, Music, PartyPopper,
  Presentation, Sparkles, Sun, UtensilsCrossed, Users,
} from 'lucide-react';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { mail } from '@/lib/data';
import { AboutSplit, ArchCards, EnquiryBand, GhostLink, GoldLink, PhotoRow, VenueHero } from './Venue';

const icons = {
  heart: Heart, sparkles: Sparkles, food: UtensilsCrossed, bed: BedDouble, music: Music, briefcase: Briefcase,
  meeting: Presentation, coffee: Coffee, mountain: Mountain, cake: Cake, party: PartyPopper, family: Users,
  games: Gamepad2, terrace: Sun, gift: Gift, camera: Camera,
};

export default function EventPage({ event }) {
  const { hero, about, cards, photos, enquiry } = event;
  return (
    <>
      <Header />
      <main>
        <VenueHero
          {...hero}
          badge={{ Icon: icons[hero.badge.icon], label: hero.badge.label }}
          actions={<>
            <GoldLink href="#enquire">Plan Your Event</GoldLink>
            <GhostLink href={mail(enquiry.subject)} Icon={Camera}>Ask for Photos</GhostLink>
          </>}
        />
        <AboutSplit
          {...about}
          badge={{ Icon: icons[about.badge.icon], label: about.badge.label }}
          features={about.features.map((f) => ({ ...f, Icon: icons[f.icon] }))}
        />
        <ArchCards eyebrow={cards.eyebrow} title={cards.title}
          cards={cards.items.map((c) => ({ ...c, Icon: icons[c.icon] }))} />
        <PhotoRow eyebrow={photos.eyebrow} title={photos.title} text={photos.text} photos={photos.items} />
        <EnquiryBand {...enquiry} />
      </main>
      <Footer />
    </>
  );
}

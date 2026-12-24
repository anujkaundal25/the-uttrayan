import EventPage from '@/components/venue/EventPage';
import { events } from '@/lib/eventsdata';

const event = events['birthday-parties'];

export const metadata = event.meta;

export default function BirthdayPartiesPage() {
  return <EventPage event={event} />;
}

import EventPage from '@/components/venue/EventPage';
import { events } from '@/lib/eventsdata';

const event = events['weddings'];

export const metadata = event.meta;

export default function WeddingsPage() {
  return <EventPage event={event} />;
}

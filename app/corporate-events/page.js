import EventPage from '@/components/venue/EventPage';
import { events } from '@/lib/eventsdata';

const event = events['corporate-events'];

export const metadata = event.meta;

export default function CorporateEventsPage() {
  return <EventPage event={event} />;
}

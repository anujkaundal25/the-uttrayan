import WeddingPage from '@/components/venue/WeddingPage';
import { weddings } from '@/lib/eventsdata';

export const metadata = weddings.meta;

export default function Page() {
  return <WeddingPage page={weddings} />;
}

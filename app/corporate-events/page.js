import CorporatePage from '@/components/venue/CorporatePage';
import { corporate } from '@/lib/eventsdata';

export const metadata = corporate.meta;

export default function Page() {
  return <CorporatePage page={corporate} />;
}

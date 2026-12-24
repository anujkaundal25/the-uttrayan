import BirthdayPage from '@/components/venue/BirthdayPage';
import { birthdays } from '@/lib/eventsdata';

export const metadata = birthdays.meta;

export default function Page() {
  return <BirthdayPage page={birthdays} />;
}

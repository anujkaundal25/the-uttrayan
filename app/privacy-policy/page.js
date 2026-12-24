import LegalPage from '@/components/ui/LegalPage';
import { legalPages } from '@/lib/legaldata';

const page = legalPages.privacy;
export const metadata = page.meta;

export default function PrivacyPage() {
  return <LegalPage page={page} />;
}

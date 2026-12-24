import LegalPage from '@/components/ui/LegalPage';
import { legalPages } from '@/lib/legaldata';

const page = legalPages.terms;
export const metadata = page.meta;

export default function TermsPage() {
  return <LegalPage page={page} />;
}

import type { Metadata } from 'next';
import PolicyPage from '@/views/policies/PolicyPage';

export const metadata: Metadata = { title: 'Quy định chung', alternates: { canonical: '/terms' } };

export default function Page() {
  return <PolicyPage policy="terms" />;
}

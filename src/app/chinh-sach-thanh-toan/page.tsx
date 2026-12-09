import type { Metadata } from 'next';
import PolicyPage from '@/views/policies/PolicyPage';

export const metadata: Metadata = { title: 'Chính sách thanh toán', alternates: { canonical: '/chinh-sach-thanh-toan' } };

export default function Page() {
  return <PolicyPage policy="payment" />;
}

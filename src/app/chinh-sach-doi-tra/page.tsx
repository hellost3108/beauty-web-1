import type { Metadata } from 'next';
import PolicyPage from '@/views/policies/PolicyPage';

export const metadata: Metadata = { title: 'Chính sách đổi trả và hoàn tiền', alternates: { canonical: '/chinh-sach-doi-tra' } };

export default function Page() {
  return <PolicyPage policy="returns" />;
}

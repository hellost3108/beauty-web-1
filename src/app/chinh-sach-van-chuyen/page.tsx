import type { Metadata } from 'next';
import PolicyPage from '@/views/policies/PolicyPage';

export const metadata: Metadata = { title: 'Chính sách vận chuyển và giao nhận', alternates: { canonical: '/chinh-sach-van-chuyen' } };

export default function Page() {
  return <PolicyPage policy="shipping" />;
}

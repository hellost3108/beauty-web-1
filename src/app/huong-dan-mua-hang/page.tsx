import type { Metadata } from 'next';
import PolicyPage from '@/views/policies/PolicyPage';

export const metadata: Metadata = { title: 'Hướng dẫn mua hàng', alternates: { canonical: '/huong-dan-mua-hang' } };

export default function Page() {
  return <PolicyPage policy="guide" />;
}

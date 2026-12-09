import type { Metadata } from 'next';
import PolicyPage from '@/views/policies/PolicyPage';

export const metadata: Metadata = { title: 'Chính sách bảo mật thông tin cá nhân', alternates: { canonical: '/privacy' } };

export default function Page() {
  return <PolicyPage policy="privacy" />;
}

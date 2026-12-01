import { RegisterPage } from '@/components/auth/register-page';
import type { Metadata } from 'next';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function RegisterRoute() {
  return <RegisterPage />;
}

import { LoginPage } from '@/components/auth/login-page';
import type { Metadata } from 'next';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LoginRoute() {
  return <LoginPage />;
}

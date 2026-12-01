import { SubscriptionCheckout } from '@/components/subscription/subscription-checkout';
import type { Metadata } from 'next';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function SubscribePage() {
  return <SubscriptionCheckout />;
}

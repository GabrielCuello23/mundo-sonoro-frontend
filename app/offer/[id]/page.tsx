import type { Metadata } from "next";
import { OfferCheckoutPage } from "@/components/offers/offer-checkout-page";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function OfferRoute({ params }: { params: Promise<{ id: string }> }) {
  return <OfferCheckoutPage offerId={(await params).id} />;
}

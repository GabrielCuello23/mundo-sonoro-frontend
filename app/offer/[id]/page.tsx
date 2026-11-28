"use client";

import { useParams } from "next/navigation";
import { OfferCheckoutPage } from "@/components/offers/offer-checkout-page";

export default function OfferRoute() {
  const params = useParams<{ id: string }>();
  return <OfferCheckoutPage offerId={params.id} />;
}

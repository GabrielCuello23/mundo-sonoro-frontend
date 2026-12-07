import type { Metadata } from "next";
import { PurchasesLibrary } from "@/components/purchases/purchases-library";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PurchasesRoute() {
  return <PurchasesLibrary />;
}

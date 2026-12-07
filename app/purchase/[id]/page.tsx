import type { Metadata } from "next";
import { PurchaseCenter } from "@/components/purchases/purchase-center";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function PurchaseRoute({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const [{ id }, { token }] = await Promise.all([params, searchParams]);
  return <PurchaseCenter purchaseId={id} initialToken={token ?? ""} />;
}

import { getStore, getStoreExtras } from "@/lib/storefront-server";
import { ProducerStorefront } from "@/components/storefront/producer-storefront";

export const metadata = { robots: { index: false, follow: false } };

export default async function StorePreview({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const store = await getStore(handle);
  const extras = await getStoreExtras(store.producer.username);
  return <ProducerStorefront store={{ ...store, ...extras }} preview />;
}

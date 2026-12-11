import { headers } from "next/headers";

export async function JsonLd({ data, nonce }: { data: Record<string, unknown>; nonce?: string }) {
  const scriptNonce = nonce ?? (await headers()).get("x-nonce") ?? undefined;
  const serialized = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" nonce={scriptNonce} dangerouslySetInnerHTML={{ __html: serialized }} />;
}

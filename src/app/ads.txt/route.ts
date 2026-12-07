import { siteConfig } from "@/site.config";

/**
 * The file ad networks read to confirm who may sell ads on this domain.
 * There is nothing to declare until an AdSense publisher ID is set in
 * site.config.ts, so until then this address answers 404.
 */
export function GET() {
  const client: string = siteConfig.monetization.adsenseClient;
  if (!client) {
    return new Response("Not found\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const publisher = client.replace(/^ca-/, "");
  return new Response(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

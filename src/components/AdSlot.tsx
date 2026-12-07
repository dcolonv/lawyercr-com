import Script from "next/script";
import { siteConfig } from "@/site.config";
import { AdPush } from "./AdPush";

export type AdSlotName = keyof typeof siteConfig.monetization.adsenseSlots;

/** Loads the ad script once, from the layout, only when an ad ID is set. */
export function AdScript() {
  const client = siteConfig.monetization.adsenseClient;
  if (!client) return null;
  return (
    <Script
      id="adsense"
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
    />
  );
}

/**
 * A position where an ad may appear. Renders nothing at all until both the
 * publisher ID and this position's ad unit ID are set in site.config.ts.
 * The container reserves its height so the page does not jump when an ad loads.
 */
export function AdSlot({ name }: { name: AdSlotName }) {
  const { adsenseClient, adsenseSlots } = siteConfig.monetization;
  const slot = adsenseSlots[name];
  if (!adsenseClient || !slot) return null;
  return (
    <aside aria-label="Advertisement" className="my-10 min-h-[300px]" data-ad-slot-name={name}>
      <p className="label mb-1">Advertisement</p>
      <ins
        className="adsbygoogle block"
        data-ad-client={adsenseClient}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <AdPush />
    </aside>
  );
}

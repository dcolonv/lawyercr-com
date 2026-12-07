"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics, with the query string removed from every address
 * before it is sent. The directory filters and the calculator keep their
 * state in the query string (a property value, for instance), and that is
 * the visitor’s business, not ours. The privacy page promises this.
 */
function withoutQuery(event: BeforeSendEvent): BeforeSendEvent {
  const cut = event.url.search(/[?#]/);
  return cut === -1 ? event : { ...event, url: event.url.slice(0, cut) };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={withoutQuery} />;
}

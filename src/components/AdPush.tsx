"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** Asks the ad script to fill the unit rendered just before this component. */
export function AdPush() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // An ad that fails to load must never break the page.
    }
  }, []);
  return null;
}

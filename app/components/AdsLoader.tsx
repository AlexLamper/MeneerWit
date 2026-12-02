"use client";

import { useEffect } from "react";
import { loadAds } from "@/lib/ads";
import { getPremiumToken, useIsPremium } from "@/lib/premium";

/** Loads AdSense for visitors who did not buy "zonder advertenties". */
export function AdsLoader() {
  const premium = useIsPremium();
  useEffect(() => {
    // Read storage directly: during hydration `premium` is still false.
    if (!premium && !getPremiumToken()) loadAds();
  }, [premium]);
  return null;
}

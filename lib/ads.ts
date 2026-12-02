"use client";

/**
 * After-game interstitials on meneerwit.com, via Google AdSense "H5 Games
 * Ads" (the Ad Placement API: adBreak / adConfig). Google renders the
 * full-screen ad and decides when it can be closed (about 5 seconds).
 *
 * Configure with NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX.
 * NEXT_PUBLIC_ADSENSE_TEST=1 serves Google's test ads.
 */

export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";
const TEST_MODE = process.env.NEXT_PUBLIC_ADSENSE_TEST === "1";

type AdBreakOptions = {
  type: "start" | "pause" | "next" | "browse" | "reward" | "preroll";
  name?: string;
  beforeAd?: () => void;
  afterAd?: () => void;
  adBreakDone?: (info: { breakStatus: string }) => void;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    adBreak?: (o: AdBreakOptions) => void;
    adConfig?: (o: Record<string, unknown>) => void;
  }
}

let loaded = false;

/** Injects the AdSense script once. Call only for non-premium visitors. */
export function loadAds() {
  if (loaded || !ADSENSE_CLIENT || typeof window === "undefined") return;
  loaded = true;

  window.adsbygoogle = window.adsbygoogle || [];
  window.adBreak = window.adConfig = function (o: unknown) {
    window.adsbygoogle!.push(o);
  };

  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  // Allow an ad after every finished game (a game takes minutes anyway).
  s.setAttribute("data-ad-frequency-hint", "30s");
  if (TEST_MODE) s.setAttribute("data-adbreak-test", "on");
  document.head.appendChild(s);

  window.adConfig({ preloadAdBreaks: "on", sound: "on" });
}

/**
 * Shows the after-game ad and resolves once the player may continue.
 * Resolves immediately-ish when no ad is available (ad blocker, no fill,
 * premium, ads not configured), so the game never gets stuck.
 */
export function showAfterGameAd(): Promise<void> {
  if (!loaded || !window.adBreak) return Promise.resolve();
  return new Promise((resolve) => {
    let done = false;
    let adStarted = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };
    // If the script was blocked, adBreakDone never fires.
    const fallback = window.setTimeout(() => {
      if (!adStarted) finish();
    }, 2500);
    window.adBreak!({
      type: "next",
      name: "einde-spel",
      beforeAd: () => {
        adStarted = true;
      },
      adBreakDone: () => {
        window.clearTimeout(fallback);
        finish();
      },
    });
  });
}

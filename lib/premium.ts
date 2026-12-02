"use client";

import { useSyncExternalStore } from "react";

const TOKEN_KEY = "meneerwit_premium";
const CODE_KEY = "meneerwit_premium_code";
const EVENT = "meneerwit-premium-change";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function getPremiumToken(): string | null {
  return typeof window === "undefined" ? null : read(TOKEN_KEY);
}

export function getRestoreCode(): string | null {
  return typeof window === "undefined" ? null : read(CODE_KEY);
}

/** Saves a proof of purchase returned by /api/premium/claim or /restore. */
export function savePremium(token: string, restoreCode?: string | null) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
    if (restoreCode) localStorage.setItem(CODE_KEY, restoreCode);
  } catch {
    // Private mode etc. — the purchase can still be restored with the code.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function clearPremium() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** True when this browser has bought "zonder advertenties". */
export function useIsPremium(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => !!getPremiumToken(),
    () => false,
  );
}

let shopStatus: Promise<boolean> | null = null;

/** Asks the server whether the shop (Stripe) is configured. */
export function checkShop(): Promise<boolean> {
  shopStatus ??= fetch("/api/premium/status", { method: "POST" })
    .then((r) => r.json())
    .then((s: { enabled: boolean }) => s.enabled)
    .catch(() => false);
  return shopStatus;
}

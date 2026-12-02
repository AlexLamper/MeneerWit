import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "crypto";
import Stripe from "stripe";

/** Price of "Meneer Wit zonder advertenties" in euro cents. */
export const PREMIUM_PRICE_CENTS = 199;
export const PREMIUM_PRODUCT = "remove_ads";

let stripeClient: Stripe | null = null;

/** Stripe client, or null when STRIPE_SECRET_KEY is not configured. */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  stripeClient ??= new Stripe(key);
  return stripeClient;
}

export function premiumEnabled(): boolean {
  return !!process.env.STRIPE_SECRET_KEY;
}

function signingKey(): Buffer {
  // A dedicated secret is preferred; otherwise derive one from the Stripe key
  // so a single environment variable is enough to run the shop.
  const base =
    process.env.PREMIUM_TOKEN_SECRET ??
    `meneerwit-premium:${process.env.STRIPE_SECRET_KEY ?? ""}`;
  return createHmac("sha256", "meneerwit").update(base).digest();
}

const b64url = (b: Buffer | string) => Buffer.from(b).toString("base64url");

/** A signed proof of purchase the browser keeps in localStorage. */
export function issueToken(paymentRef: string): string {
  const payload = b64url(JSON.stringify({ p: PREMIUM_PRODUCT, ref: paymentRef, iat: Date.now() }));
  const sig = b64url(createHmac("sha256", signingKey()).update(payload).digest());
  return `${payload}.${sig}`;
}

export function verifyToken(token: string): boolean {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = createHmac("sha256", signingKey()).update(payload).digest();
  const given = Buffer.from(sig, "base64url");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

// No 0/O/1/I so codes are easy to read back from a receipt.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** Restore code such as MW-7KQ4-X9TB, shown after purchase and on the receipt. */
export function newRestoreCode(): string {
  const part = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `MW-${part()}-${part()}`;
}

export function normalizeRestoreCode(input: string): string | null {
  const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^MW/, "");
  if (raw.length !== 8 || [...raw].some((c) => !ALPHABET.includes(c))) return null;
  return `MW-${raw.slice(0, 4)}-${raw.slice(4)}`;
}

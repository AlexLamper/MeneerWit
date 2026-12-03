import { NextResponse } from "next/server";
import { getStripe, newRestoreCode, PREMIUM_PRICE_CENTS, PREMIUM_PRODUCT } from "@/lib/premiumServer";

export const runtime = "nodejs";

/** Starts a Stripe Checkout for "Meneer Wit zonder advertenties". */
export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Betalen is nog niet beschikbaar." }, { status: 503 });
  }

  // The receipt with the restore code is mailed to this address.
  const body = (await req.json().catch(() => null)) as { email?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Vul een geldig e-mailadres in." }, { status: 400 });
  }

  const origin = new URL(req.url).origin;
  const restoreCode = newRestoreCode();
  const metadata = { product: PREMIUM_PRODUCT, restore_code: restoreCode };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "nl",
      // The Stripe account is shared, so show our own name and icon.
      branding_settings: {
        display_name: "Meneer Wit",
        icon: { type: "url", url: "https://www.meneerwit.com/favicon/android-chrome-512x512.png" },
      },
      customer_email: email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: PREMIUM_PRICE_CENTS,
            product_data: {
              name: "Meneer Wit zonder advertenties",
              description: "Eenmalige aankoop: speel meneerwit.com voor altijd zonder advertenties in deze browser.",
            },
          },
        },
      ],
      metadata,
      payment_intent_data: {
        // Passing receipt_email sends the receipt even though receipts are
        // switched off for the rest of the Stripe account.
        receipt_email: email,
        statement_descriptor_suffix: "MENEERWIT",
        // The description is printed on the Stripe receipt, so the buyer
        // always has their restore code in their mailbox.
        description: `Meneer Wit zonder advertenties - herstelcode ${restoreCode}`,
        metadata,
      },
      success_url: `${origin}/premium/succes?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/premium`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("checkout failed", e);
    return NextResponse.json({ error: "Kon de betaling niet starten. Probeer het later opnieuw." }, { status: 500 });
  }
}

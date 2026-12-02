import { NextResponse } from "next/server";
import { getStripe, newRestoreCode, PREMIUM_PRICE_CENTS, PREMIUM_PRODUCT } from "@/lib/premiumServer";

export const runtime = "nodejs";

/** Starts a Stripe Checkout for "Meneer Wit zonder advertenties". */
export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Betalen is nog niet beschikbaar." }, { status: 503 });
  }

  const origin = new URL(req.url).origin;
  const restoreCode = newRestoreCode();
  const metadata = { product: PREMIUM_PRODUCT, restore_code: restoreCode };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "nl",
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

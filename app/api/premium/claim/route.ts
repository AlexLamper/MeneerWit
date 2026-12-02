import { NextResponse } from "next/server";
import { getStripe, issueToken, PREMIUM_PRODUCT } from "@/lib/premiumServer";

export const runtime = "nodejs";

/** Exchanges a paid Checkout Session for a premium token + restore code. */
export async function GET(req: Request) {
  const stripe = getStripe();
  const sessionId = new URL(req.url).searchParams.get("session_id");
  if (!stripe || !sessionId || !sessionId.startsWith("cs_")) {
    return NextResponse.json({ error: "Ongeldige aankoop." }, { status: 400 });
  }
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.metadata?.product !== PREMIUM_PRODUCT) {
      return NextResponse.json({ error: "Ongeldige aankoop." }, { status: 400 });
    }
    if (session.payment_status !== "paid") {
      // iDEAL and some other methods confirm a few seconds later.
      return NextResponse.json({ pending: true }, { status: 202 });
    }
    return NextResponse.json({
      token: issueToken(session.id),
      restoreCode: session.metadata?.restore_code ?? null,
    });
  } catch (e) {
    console.error("claim failed", e);
    return NextResponse.json({ error: "Kon de aankoop niet controleren." }, { status: 500 });
  }
}

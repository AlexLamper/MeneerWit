import { NextResponse } from "next/server";
import { getStripe, issueToken, normalizeRestoreCode, PREMIUM_PRODUCT } from "@/lib/premiumServer";

export const runtime = "nodejs";

/** Restores a purchase on a new browser/device from its restore code. */
export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Herstellen is nog niet beschikbaar." }, { status: 503 });
  }
  const body = (await req.json().catch(() => ({}))) as { code?: string };
  const code = normalizeRestoreCode(body.code ?? "");
  if (!code) {
    return NextResponse.json({ error: "Dat is geen geldige herstelcode (bijv. MW-AB12-CD34)." }, { status: 400 });
  }
  try {
    const result = await stripe.paymentIntents.search({
      query: `metadata['restore_code']:'${code}' AND status:'succeeded'`,
      limit: 1,
    });
    const pi = result.data[0];
    if (!pi || pi.metadata?.product !== PREMIUM_PRODUCT) {
      return NextResponse.json(
        { error: "Geen aankoop gevonden met deze code. Net betaald? Probeer het over een minuut opnieuw." },
        { status: 404 },
      );
    }
    return NextResponse.json({ token: issueToken(pi.id), restoreCode: code });
  } catch (e) {
    console.error("restore failed", e);
    return NextResponse.json({ error: "Kon de aankoop niet herstellen." }, { status: 500 });
  }
}

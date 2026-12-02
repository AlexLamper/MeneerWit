import { NextResponse } from "next/server";
import { premiumEnabled, verifyToken } from "@/lib/premiumServer";

export const runtime = "nodejs";

/**
 * Whether the shop is configured, and (when a token is posted) whether that
 * token is a genuine proof of purchase.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { token?: string };
  return NextResponse.json({
    enabled: premiumEnabled(),
    valid: body.token ? verifyToken(body.token) : false,
  });
}

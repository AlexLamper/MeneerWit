// ads.txt for Google AdSense (website ads). Generated from the AdSense
// client ID so it never drifts from the ad code.
export const dynamic = "force-static";

export function GET() {
  const pub = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "").replace(/^ca-/, "");
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : "# no ad sellers configured\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

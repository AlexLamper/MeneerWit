// app-ads.txt for Google AdMob (ads in the iOS/Android app). AdMob checks
// this file on the developer website listed in the App Store / Play Store.
export const dynamic = "force-static";

export function GET() {
  const ids = [process.env.ADMOB_PUBLISHER_ID, process.env.NEXT_PUBLIC_ADSENSE_CLIENT]
    .map((v) => (v ?? "").replace(/^ca-(app-)?/, "").trim())
    .filter(Boolean);
  const lines = [...new Set(ids)].map((pub) => `google.com, ${pub}, DIRECT, f08c47fec0942fa0`);
  const body = lines.length ? lines.join("\n") + "\n" : "# no ad sellers configured\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

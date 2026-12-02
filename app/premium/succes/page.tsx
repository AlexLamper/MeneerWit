"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { savePremium } from "@/lib/premium";

function Success() {
  const sessionId = useSearchParams().get("session_id");
  const [state, setState] = useState<"loading" | "ok" | "error">(sessionId ? "loading" : "error");
  const [code, setCode] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    const claim = async (attempt: number) => {
      try {
        const r = await fetch(`/api/premium/claim?session_id=${encodeURIComponent(sessionId)}`);
        const j = await r.json();
        if (cancelled) return;
        if (j.token) {
          savePremium(j.token, j.restoreCode);
          setCode(j.restoreCode);
          setState("ok");
        } else if (j.pending && attempt < 15) {
          // Payment still being confirmed (e.g. iDEAL): poll for a bit.
          setTimeout(() => claim(attempt + 1), 2000);
        } else {
          setState("error");
        }
      } catch {
        if (!cancelled) setState("error");
      }
    };
    claim(0);
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <div className="rounded-2xl bg-card border border-border/60 px-6 py-8 text-center">
      {state === "loading" && (
        <>
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="font-bold">Betaling controleren...</p>
        </>
      )}
      {state === "ok" && (
        <>
          <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
            <Check className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black mb-2">Bedankt! Geen advertenties meer.</h1>
          {code && (
            <p className="text-sm text-muted-foreground mb-2">
              Bewaar je herstelcode:
              <span className="block mt-2 text-2xl font-mono font-black text-foreground tracking-wider">{code}</span>
              <span className="block mt-2">
                Hiermee zet je je aankoop over naar een andere browser of telefoon. De code staat ook op je betaalbewijs.
              </span>
            </p>
          )}
        </>
      )}
      {state === "error" && (
        <>
          <h1 className="text-2xl font-black mb-2">Dat ging niet helemaal goed</h1>
          <p className="text-sm text-muted-foreground">
            We konden je betaling (nog) niet bevestigen. Is er wel betaald? Gebruik dan de herstelcode van je betaalbewijs
            op de pagina &quot;Zonder advertenties&quot;.
          </p>
          <Link href="/premium" className="mt-4 inline-block underline underline-offset-4 text-sm font-semibold">
            Naar zonder advertenties
          </Link>
        </>
      )}
      <Link href="/" className="mt-6 w-full py-4 btn-game rounded-2xl font-bold text-lg flex items-center justify-center">
        Speel nu
      </Link>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-md mx-auto px-5 py-12 sm:py-16">
        <Suspense>
          <Success />
        </Suspense>
      </div>
    </main>
  );
}

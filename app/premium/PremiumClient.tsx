"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { checkShop, getRestoreCode, savePremium, useIsPremium } from "@/lib/premium";

export default function PremiumClient() {
  const premium = useIsPremium();
  const [shop, setShop] = useState<boolean | null>(null);
  const [buying, setBuying] = useState(false);
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [restoring, setRestoring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const savedCode = premium ? getRestoreCode() : null;

  useEffect(() => {
    checkShop().then(setShop);
  }, []);

  const buy = async (e: React.FormEvent) => {
    e.preventDefault();
    setBuying(true);
    setError(null);
    try {
      const r = await fetch("/api/premium/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const j = await r.json();
      if (j.url) {
        window.location.href = j.url;
        return;
      }
      setError(j.error ?? "Er ging iets mis.");
    } catch {
      setError("Geen verbinding. Probeer het opnieuw.");
    }
    setBuying(false);
  };

  const restore = async (e: React.FormEvent) => {
    e.preventDefault();
    setRestoring(true);
    setError(null);
    try {
      const r = await fetch("/api/premium/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const j = await r.json();
      if (j.token) savePremium(j.token, j.restoreCode);
      else setError(j.error ?? "Herstellen mislukt.");
    } catch {
      setError("Geen verbinding. Probeer het opnieuw.");
    }
    setRestoring(false);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-md mx-auto px-5 py-12 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Terug naar het spel
        </Link>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
          Meneer Wit <span className="text-brand">zonder advertenties</span>
        </h1>
        <p className="text-muted-foreground mb-8">
          Meneer Wit blijft gratis te spelen. Na elk spel zie je een korte advertentie; daarmee houden we het spel in de
          lucht. Wil je die niet meer zien? Voor eenmalig <strong className="text-foreground">€1,99</strong> speel je voor
          altijd zonder advertenties.
        </p>

        {premium ? (
          <div className="rounded-2xl bg-card border border-border/60 px-6 py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-black mb-1">Je speelt zonder advertenties</h2>
            <p className="text-sm text-muted-foreground mb-4">Bedankt voor je steun!</p>
            {savedCode && (
              <p className="text-sm text-muted-foreground">
                Je herstelcode: <span className="font-mono font-bold text-foreground">{savedCode}</span>
                <br />
                Hiermee zet je je aankoop over naar een andere browser of telefoon.
              </p>
            )}
            <Link href="/" className="mt-6 w-full py-4 btn-game rounded-2xl font-bold text-lg flex items-center justify-center">
              Speel nu
            </Link>
          </div>
        ) : (
          <>
            <ul className="space-y-2 mb-8">
              {[
                "Geen advertenties meer na een spel",
                "Eenmalige betaling, geen abonnement",
                "Betaal met iDEAL, kaart of Apple Pay",
                "Je steunt de ontwikkeling van nieuwe woorden",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm font-medium">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  {t}
                </li>
              ))}
            </ul>

            <form onSubmit={buy}>
              <label htmlFor="email" className="block text-sm font-bold mb-1">
                E-mailadres
              </label>
              <p className="text-sm text-muted-foreground mb-2">Hier sturen we je betaalbewijs met herstelcode naartoe.</p>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jij@voorbeeld.nl"
                className="w-full mb-3 rounded-xl bg-secondary border border-border/60 px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                disabled={buying || shop === false}
                className="w-full py-5 btn-game rounded-2xl font-bold text-xl flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {buying && <Loader2 className="w-5 h-5 animate-spin" />}
                {shop === false ? "Binnenkort beschikbaar" : "Koop voor €1,99"}
              </button>
            </form>

            <form onSubmit={restore} className="mt-10 rounded-2xl bg-card border border-border/60 px-5 py-5">
              <h2 className="font-bold mb-1">Al gekocht?</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Vul je herstelcode in. Die staat op het betaalbewijs in je mail (bijv. MW-AB12-CD34).
              </p>
              <div className="flex gap-2">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="MW-XXXX-XXXX"
                  autoCapitalize="characters"
                  className="flex-1 min-w-0 rounded-xl bg-secondary border border-border/60 px-4 py-3 font-mono uppercase outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  disabled={restoring || !code.trim()}
                  className="px-4 rounded-xl btn-game-secondary font-bold disabled:opacity-60"
                >
                  {restoring ? <Loader2 className="w-4 h-4 animate-spin" /> : "Herstel"}
                </button>
              </div>
            </form>
          </>
        )}

        {error && <p className="mt-4 text-sm font-medium text-destructive text-center">{error}</p>}

        <p className="mt-10 text-xs text-muted-foreground text-center leading-relaxed">
          De aankoop geldt voor de website meneerwit.com. In de iPhone- en Android-app koop je &quot;zonder
          advertenties&quot; los via de App Store of Google Play. Betalingen worden verwerkt door Stripe. Zie ons{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            privacybeleid
          </Link>
          .
        </p>
      </div>
    </main>
  );
}

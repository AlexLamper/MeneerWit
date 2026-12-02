import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacybeleid | Meneer Wit",
  description: "Lees het privacybeleid van Meneer Wit: welke gegevens er worden verwerkt voor advertenties en aankopen.",
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "Welkom",
    content:
      "Dit privacybeleid is van toepassing op de website meneerwit.com en op de Meneer Wit-app voor iOS en Android. Wij gaan zorgvuldig om met uw gegevens. Hieronder leest u welke gegevens er worden verwerkt en waarom.",
  },
  {
    title: "Geen account, geen eigen gegevensverzameling",
    content:
      "Voor Meneer Wit heeft u geen account nodig. Wij slaan zelf geen namen, e-mailadressen of andere persoonlijke gegevens op onze servers op. Het spel zelf draait volledig op uw eigen apparaat.",
  },
  {
    title: "Lokale opslag",
    content:
      "Spelersnamen, spelinstellingen, het scorebord, uw themavoorkeur en (als u die heeft gekocht) uw aankoop 'zonder advertenties' worden alleen lokaal op uw apparaat opgeslagen (localStorage in de browser, of de app-opslag op uw telefoon). Deze gegevens worden niet naar ons verzonden.",
  },
  {
    title: "Advertenties (Google)",
    content:
      "Meneer Wit is gratis te spelen en wordt bekostigd met advertenties. Na afloop van een spel kan een advertentie worden getoond. Op de website gebruiken we Google AdSense, in de app Google AdMob. Google kan hiervoor cookies of advertentie-ID's van uw apparaat gebruiken en gegevens verwerken zoals uw IP-adres en apparaatinformatie, om advertenties te tonen, te meten en fraude te voorkomen. Bij uw eerste bezoek vragen we via Google's toestemmingsmelding of u gepersonaliseerde advertenties accepteert. Weigert u, dan krijgt u alleen niet-gepersonaliseerde advertenties. U kunt uw keuze altijd aanpassen via de privacy-instellingen in de app of op de website. Lees meer in het privacybeleid van Google: https://policies.google.com/technologies/partner-sites",
  },
  {
    title: "Aankoop 'zonder advertenties'",
    content:
      "U kunt eenmalig betalen om advertenties uit te zetten. In de app verloopt die betaling via de App Store (Apple) of Google Play; wij ontvangen dan alleen een bevestiging van de aankoop, geen betaalgegevens. Op de website verloopt de betaling via Stripe. Stripe verwerkt uw betaalgegevens en e-mailadres om de betaling uit te voeren en u een betaalbewijs te sturen; wij slaan deze gegevens niet zelf op. Bij de aankoop hoort een herstelcode waarmee u de aankoop op een ander apparaat kunt terugzetten. Zie ook het privacybeleid van Stripe: https://stripe.com/nl/privacy",
  },
  {
    title: "Geen analytics of tracking door ons",
    content:
      "Wij gebruiken zelf geen analysediensten zoals Google Analytics en geen sociale-mediapixels. Gegevens worden alleen gedeeld met de hierboven genoemde partijen (Google voor advertenties, Apple/Google/Stripe voor betalingen) en nooit verkocht.",
  },
  {
    title: "Uw rechten",
    content:
      "U kunt lokaal opgeslagen gegevens altijd verwijderen door het scorebord te wissen, de app te verwijderen of uw browsergegevens te wissen. Toestemming voor advertenties kunt u op elk moment intrekken via de privacy-instellingen. Voor vragen over gegevens die Google of Stripe verwerkt, kunt u zich ook rechtstreeks tot hen wenden.",
  },
  {
    title: "Kinderen",
    content:
      "Meneer Wit is een gezelschapsspel voor alle leeftijden, maar is niet specifiek gericht op kinderen jonger dan 13 jaar. Advertenties worden niet gepersonaliseerd op basis van leeftijd.",
  },
  {
    title: "Wijzigingen in dit beleid",
    content:
      "Wij kunnen dit privacybeleid wijzigen. Wijzigingen worden op deze pagina gepubliceerd. Wij raden u aan deze pagina af en toe te bekijken.",
  },
  {
    title: "Contact",
    content:
      "Heeft u vragen over dit privacybeleid? Neem dan contact op via het e-mailadres dat in de App Store of Google Play bij de app staat vermeld.",
  },
];

export default function PrivacybeleidPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-5 py-12 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Terug naar het spel
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/60 mb-3">
            Privacybeleid
          </h1>
          <p className="text-sm text-muted-foreground">
            Laatst bijgewerkt: december 2026 &nbsp;·&nbsp; meneerwit.com
          </p>
        </div>

        <div className="rounded-2xl bg-accent/60 border border-border/60 px-5 py-4 mb-8 flex items-start gap-3">
          <span className="text-primary text-lg leading-none mt-0.5">✦</span>
          <p className="text-sm font-medium text-accent-foreground">
            Korte samenvatting: Meneer Wit heeft <strong>geen</strong> account nodig en slaat zelf <strong>geen</strong> persoonlijke gegevens op. Het spel is gratis te spelen dankzij advertenties van Google; daarvoor vragen we eerst uw toestemming. Betalen voor &quot;zonder advertenties&quot; gaat via Apple, Google of Stripe.
          </p>
        </div>

        <div className="space-y-5">
          {sections.map((section, i) => (
            <div
              key={i}
              className="rounded-2xl bg-card border border-border/60 px-6 py-5"
            >
              <h2 className="text-base font-bold mb-2">{section.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Meneer Wit · Alle rechten voorbehouden
        </p>
      </div>
    </main>
  );
}

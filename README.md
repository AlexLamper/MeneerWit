#  Meneer Wit - De Nederlandse Mister White

![Meneer Wit Banner](public/images/banner.png)

Een digitale versie van het populaire gezelschapsspel "Mr. White" (ook wel bekend als *Undercover*). Dit project is gebouwd als een snelle, mobiel-vriendelijke webapplicatie.

Met meer dan **1000+ unieke woordenparen** is het spel praktisch onbeperkt speelbaar. De kans dat je hetzelfde woord snel opnieuw krijgt is minimaal!

##  Hoe werkt het spel?

Het doel is simpel: ontmasker de **Mister White** voordat hij het geheime woord raadt.

### De Rollen
1.  **Burgers**: Krijgen het geheime woord (bijv. "Koffie").
2.  **Undercovers**: Krijgen een woord dat er erg op lijkt (bijv. "Thee"). Zij denken vaak dat ze een Burger zijn!
3.  **Mister White**: Krijgt **geen** woord. Hij moet bluffen en proberen te achterhalen wat het woord is door goed te luisteren naar de anderen.

### Het Spelverloop
1.  **Rollen verdelen**: Iedereen bekijkt stiekem zijn rol op de telefoon. Niemand weet elkaars rol.
2.  **Beschrijven**: Een willekeurige speler begint (niet Mister White in ronde 1). Om de beurt noemt elke speler één woord dat met hun geheime woord te maken heeft.
3.  **Stemmen**: Na de ronde stemt de groep wie ze denken dat Mister White is.
4.  **Ontknoping**:
    *   **Mister White wint** als hij geëlimineerd wordt maar het woord van de Burgers goed raadt.
    *   **Burgers winnen** (2 punten) als ze alle Undercovers en Mister Whites elimineren.
    *   **Infiltranten winnen** (Undercover 10 pnt, Mr White 6 pnt) als ze overleven tot er nog maar 1 Burger over is.

##  Waarom heb ik het spel 'opnieuw' gemaakt als het al bestaat?

Na het vaak spelen van het spel 'Undercover' met familie en vrienden kende ik uiteindelijk alle woorden/woordenparen. Dit maakte het spel een stuk minder leuk. Vervolgens was er de optie om te betalen voor extra woordenparen. Daarom heb ik een eigen versie gemaakt die gratis is en een onbeperkt aantal woordenparen bevat. De woorden zijn niet letterlijk “onbeperkt”, maar met meer dan 1000+ woordenparen is de kans zeer klein dat je hetzelfde woordenpaar meerdere keren krijgt.

##  Advertenties & "zonder advertenties"

Meneer Wit is gratis te spelen. Na elk spel (bij *Opnieuw spelen* of *Terug naar start*)
toont de site een advertentie via **Google AdSense H5 Games Ads** (`lib/ads.ts`).
Voor eenmalig **€1,99** (Stripe Checkout, o.a. iDEAL) speel je zonder advertenties
(`/premium`). Na betaling krijgt de koper een **herstelcode** (ook op het Stripe-betaalbewijs)
waarmee de aankoop in een andere browser kan worden teruggezet.

Omgevingsvariabelen (Vercel):

| Variabele | Waarvoor |
| --- | --- |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense publisher ID, bijv. `ca-pub-123…` (ook gebruikt voor `ads.txt`) |
| `NEXT_PUBLIC_ADSENSE_TEST` | `1` = Google's testadvertenties |
| `ADMOB_PUBLISHER_ID` | AdMob publisher ID voor `app-ads.txt` (`pub-123…`) |
| `STRIPE_SECRET_KEY` | Stripe secret key; zonder deze staat de koopknop op "Binnenkort beschikbaar" |
| `PREMIUM_TOKEN_SECRET` | (optioneel) eigen sleutel voor het ondertekenen van aankoopbewijzen |

##  Technologieën

Dit project is gebouwd met de nieuwste webtechnologieën voor snelheid en gebruiksgemak:

*   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
*   **UI Library**: [React 19](https://react.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Taal**: TypeScript
*   **Betalingen**: [Stripe](https://stripe.com/) Checkout
*   **Advertenties**: Google AdSense (H5 Games Ads)

##  Installatie & Lokaal Draaien

Wil je dit project zelf draaien of aanpassen? Volg deze stappen:

1.  **Clone de repository:**
    ```bash
    git clone https://github.com/AlexLamper/MeneerWit.git
    cd MeneerWit
    ```

2.  **Installeer dependencies:**
    ```bash
    npm install
    ```

3.  **Start de development server:**
    ```bash
    npm run dev
    ```

4.  Open je browser en ga naar `http://localhost:3000`.

##  Mobiel Gebruik

De applicatie is geoptimaliseerd voor mobiel gebruik. Je kunt het toevoegen aan je startscherm (als PWA) voor een app-achtige ervaring zonder adresbalk.

---
*Veel plezier met spelen! Pas op voor Mister White...* 

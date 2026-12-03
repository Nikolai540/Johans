# JL Bauprojekte – One-Pager

Next.js 16 (App Router) + Tailwind CSS 4. Design-Tokens aus `DESIGN.md` (BMW corporate) in `app/globals.css`.

## Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run preview  # wie auf Cloudflare, http://localhost:8787
```

## Vor dem Livegang ersetzen

Alle Platzhalter sind im Code mit `PLATZHALTER` markiert:

| Was | Wo |
| --- | --- |
| Straße, Rechtsform, Erreichbarkeit (Telefon/E-Mail von jlbauprojekte.de übernommen) | `lib/site.ts` |
| Baustellenfotos der Bildersammlung (einfarbige Platzhalter) | `lib/gallery.ts`, `public/images/galerie/` |
| Fotos Schadstoffe und Über uns (einfarbige Platzhalter) | `lib/placeholders.ts`, `public/images/platzhalter/` |
| Impressum, Datenschutzerklärung | `app/impressum/page.tsx`, `app/datenschutz/page.tsx` |
| Domain | `.env` → `NEXT_PUBLIC_SITE_URL` |

## Bereitstellung auf Cloudflare

Die Seite läuft als Cloudflare Worker über [OpenNext](https://opennext.js.org/cloudflare). Konfiguration:
`wrangler.jsonc` (Worker, Bindings) und `open-next.config.ts` (Zwischenspeicher). Der Worker ist komprimiert
etwa 6,5 MB groß (komprimiert 1,4 MB). Cloudflare zählt die unkomprimierte Größe, im kostenlosen Tarif
sind es bis zu 64 MiB.

Einmalig einrichten:

1. Cloudflare-Konto anlegen. R2 und ein Zahlungsmittel sind nicht nötig, die Seiten liegen als statische Dateien im Worker.
2. Workers & Pages → Erstellen → Repository importieren, dieses GitHub-Repo wählen.
   - Production Branch: `claude/epic-hypatia-0j2aat`
   - Build-Befehl: `npx opennextjs-cloudflare build`
   - Deploy-Befehl: `npx opennextjs-cloudflare deploy -- --keep-vars`
3. Variablen eintragen (Namen und Bedeutung in `.env.example`):
   - Unter „Build-Variablen“: `NEXT_PUBLIC_SITE_URL`, `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`,
     `GOOGLE_PLACE_ID_VILGERTSHOFEN`. Die Startseiten holen die Bewertungen beim Build.
   - Im Worker unter Einstellungen → Variablen und Secrets, jeweils als Secret: `RESEND_API_KEY`,
     `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Nur das Kontaktformular liest sie zur Laufzeit.
4. Nach dem ersten Build die Seite unter der Adresse `….workers.dev` prüfen, vor allem das Kontaktformular.
5. Domain umziehen, die Registrierung und das Postfach bleiben bei all-inkl:
   - In Cloudflare „Domain hinzufügen“, `jlbauprojekte.de`, kostenloser Tarif. Cloudflare übernimmt die
     bestehenden DNS-Einträge. Prüfen, dass MX (`w021ea4c.kasserver.com`), der SPF-TXT und `_dmarc` dabei sind,
     sonst kommt keine Mail mehr an.
   - Im KAS die Nameserver der Domain auf die zwei umstellen, die Cloudflare anzeigt.
   - Ist die Domain in Cloudflare aktiv: im Worker unter Einstellungen → Domains `jlbauprojekte.de` und
     `www.jlbauprojekte.de` als eigene Domain hinzufügen. Unter Regeln → Redirect Rules die Vorlage
     „Redirect from WWW to root“ anlegen, die Website rechnet mit der Adresse ohne www.
6. Danach das Projekt bei Vercel trennen, sonst baut jeder Merge doppelt.

Neue Google-Bewertungen erscheinen mit dem nächsten Build, jeder Merge löst einen aus. Einen Zeitplan für Neubauten
gibt es nicht. Deshalb darf keine Seite `revalidate` nutzen: Der Zwischenspeicher (`open-next.config.ts`) ist
schreibgeschützt. Soll die Seite einmal am Tag neu entstehen, braucht sie dafür einen R2-Speicher mit Warteschlange.

Im kostenlosen Workers-Tarif darf der Worker 10 ms Rechenzeit pro Anfrage nutzen. Erscheinen im Log Meldungen
„Worker exceeded resource limits“, wechselt man auf den bezahlten Tarif (5 $ im Monat), am Code ändert sich nichts.

Logs (Fehler beim Mailversand, CSP-Berichte) stehen im Worker unter Observability.

## Kontaktformular

`POST /api/kontakt` validiert, filtert Spam (Honeypot, Drosselung) und versendet per [Resend](https://resend.com).
Variablen siehe `.env.example`. Ohne Konfiguration wird die Anfrage im Entwicklungsmodus nur protokolliert;
in Produktion antwortet die API mit 503 und das Formular verweist auf die Telefonnummer.
Ohne JavaScript funktioniert das Formular als normales POST mit Weiterleitung auf `/anfrage`.

## SEO

- Metadata, Open Graph, Canonical, Geo-Tags: `app/layout.tsx`
- Schema.org `GeneralContractor`/`LocalBusiness` + `WebSite` + `FAQPage`: `components/JsonLd.tsx`
- `sitemap.xml`, `robots.txt`: `app/sitemap.ts`, `app/robots.ts`

## Leistungsseiten

`/entkernung-abbruch-rueckbau/` (Sprungmarke `#schadstoffsanierung` für Asbest und Mineralwolle),
`/entruempelung-haushaltsaufloesung/` und `/renovierung/` (Sprungmarken `#trockenbau`, `#bodenverlegung`, `#umzuege`).
Vorlage: `components/ServicePage.tsx`, Texte in `lib/subpages.ts`, Kurztexte und Formular-Auswahl in `lib/content.ts`.

## Ratgeber und Über uns

`/schadstoffe/` (Asbest, KMF, PAK/PCB, Ablauf nach TRGS 519; Texte in `lib/schadstoffe.ts`) und `/ueber-uns/`
(`app/ueber-uns/page.tsx`). Beide nutzen `components/PageHero.tsx`; Bild-Platzhalter in `lib/placeholders.ts`.

## Karte

Die Einsatzgebiet-Karte (`components/LocationMap.tsx`) nutzt [Leaflet](https://leafletjs.com) mit Kacheln von
OpenStreetMap. Leaflet und die Kacheln laden erst, wenn die Karte in Sichtweite kommt. Standorte und
Routenlinks (Google Maps) stehen in `lib/site.ts` → `locations`. Die Kachelabrufe übertragen die IP-Adresse
an die OpenStreetMap Foundation – in der Datenschutzerklärung beschrieben.

## Regionale Landingpages

Die Sektion „Einsatzgebiet“ auf der Startseite verteilt auf sechs Regionen (`lib/regions.ts` → `regions`):
`/einsatzgebiet/landsberg-am-lech/`, `/einsatzgebiet/ammersee-westufer/`, `/einsatzgebiet/buchloe-fuchstal/`,
`/einsatzgebiet/augsburg/`, `/einsatzgebiet/schongau/`, `/einsatzgebiet/allgaeu/`.
Vorlage: `components/RegionPage.tsx`, Texte in `lib/regions.ts`. Standorte (Vilgertshofen, Landsberg) in `lib/site.ts`.

Neue Region veröffentlichen:

1. In `lib/regions.ts` einen `RegionPage`-Datensatz anlegen und in `regionPages` eintragen (Sitemap).
2. Ordner `app/einsatzgebiet/landsberg-am-lech/` kopieren, Ordnername = Slug aus `regions[].href`, Import anpassen.
3. Texte je Region eigenständig schreiben (Schwerpunkte, Orte, FAQ) – reine Ortsnamen-Kopien wertet Google als Brückenseiten.

## Bilder

Alle Fotos stammen aus Wikimedia Commons (CC0 / CC BY / CC BY-SA), Quellen und Lizenzen in
`lib/images.ts` und im Footer. Die Gewerke-Fotos sind als Symbolbilder gekennzeichnet. Eigene Projektfotos
können in `lib/images.ts` direkt eingesetzt werden.

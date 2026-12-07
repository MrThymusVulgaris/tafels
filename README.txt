TAFELS OEFENEN — installeerbare webapp (PWA)

Inhoud
  index.html            de hele app (geen framework, geen build-stap)
  manifest.webmanifest  naam, kleuren, iconen
  sw.js                 service worker: app werkt na de eerste keer offline
  icons/                app-iconen (192, 512, maskable 512)

Online zetten (kies er één; het moet https zijn, anders installeert Android de app niet)
  - Netlify Drop: sleep deze map naar https://app.netlify.com/drop
  - GitHub Pages / Cloudflare Pages / Vercel: upload de map als statische site

Installeren op Android
  Open de link in Chrome > menu (drie puntjes) > "App installeren" (of de knop "Installeer app" op het startscherm).
  Daarna staat Tafels op het beginscherm, start volledig scherm en werkt zonder internet.

Update uitrollen
  Pas in sw.js de regel  const CACHE = 'tafels-v1';  aan naar 'tafels-v2' zodra je bestanden wijzigt.

Play Store (optioneel)
  Met https://www.pwabuilder.com maak je van de online link een Android-pakket (TWA).

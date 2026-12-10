# Tafels Oefenen

🇳🇱 [Nederlands](#nederlands) · 🇬🇧 [English](#english)

---

## Nederlands

### Wat is dit?

**Tafels Oefenen** is een app waarmee kinderen de tafels van 1 t/m 12 (of t/m 10) oefenen, verpakt als een spel. Elke ronde bestaat uit 20 vragen. Goede antwoorden leveren XP, edelstenen, kisten en een overwinningsscherm op. Het doel is dat oefenen aanvoelt als spelen: **alle beloningen zijn verdiend**.

De app is één enkel HTML-bestand (geen framework, geen build-stap) en is een installeerbare webapp (PWA): na de eerste keer werkt hij **volledig offline**. Alle gegevens blijven op het apparaat. Er is geen account, geen server en geen tracking.

### Functies

**Oefenen**
- Kies één, meerdere of alle tafels (1 t/m 12) en antwoord met meerkeuze of via een cijfertoetsenbord (standaard).
- Oefen je liever tot en met 10? Kies in de instellingen het bereik; je voortgang blijft bewaard.
- Een slimme ronde oefent vooral de sommen die nog lastig zijn, en gebruikt alleen sommen die je al eerder hebt geoefend.
- Het overzicht (een heatmap van alle sommen) en de statistieken laten per som zien hoe het gaat.

**Spelelementen**
- XP, levels, reeksen, snelheid en kisten maken van elke ronde een spel. Het overwinningsscherm telt alle beloningen één voor één op, na een stille opbouw van spanning vóór het totaal; hoe beter de ronde, hoe groter de ontknoping. Een tik slaat het over.
- Per tafel verdien je sterren naarmate je ze beter beheerst.
- Sommen die je al goed kent leveren minder op dan lastige sommen, zodat echt oefenen loont.
- Deeltjes, geluid en muziek groeien mee met je prestaties; geluiden hebben een gelijkmatig volume en nummers lopen netjes in elkaar over. Schermovergangen, knoppen, sterren en effecten gebruiken moderne, vloeiende animaties. In de instellingen zet je alle muziek, geluid en visuele effecten (rustige modus) aan of uit.

**Boosterkaarten**
- Tafelsterren leveren boosterpakjes op met kaarten van verschillende zeldzaamheid en met uiteenlopende effecten.
- Pakjes uitpakken gebeurt met animatie en muziek: het pakje straalt, scheurt open en elke kaart wordt onthuld met effecten die passen bij zijn zeldzaamheid. De verzameling staat op een eigen scherm; tik op een kaart voor een grote weergave. Een kaart die je nog niet eerder had krijgt een gouden gloed en het woord NIEUW.
- Voor een ronde zet je zelf kaarten in die extra XP opleveren. Wat ze opleveren zie je terug op het overwinningsscherm.
- Heb je alle sterren al, dan blijf je pakjes verdienen door te blijven spelen, en een snelle, goede ronde kan ook een pakje opleveren.

**Meer**
- Zet je een tafel op alle sterren, dan mag je voor die tafel een bonusronde spelen: een korte race tegen de klok met eigen vormgeving en muziek die steeds uitbundiger worden.
- Een geheim bonusscherm wacht op wie alle tafels volledig onder de knie heeft.
- Op een hoog level opent er 's avonds een geheimzinnige markt met een eigen sfeer en muziek. Daar koop je met XP bijzondere items die je op je profiel aan en uit zet: elk item geeft een voordeel én vraagt er iets voor terug.
- Tot 3 profielen met eigen voortgang. De profielkeuze is het hoofdmenu bij het opstarten; je eigen profielpagina toont je held en een paar statistieken, en leidt naar de puntenwinkel waar je verdiende XP aan cosmetische spullen uitgeeft: helden, randen, auras, accessoires, namen en knoppen.

**Als app**
- Werkt offline, start in volledig scherm en houdt het scherm aan tijdens een ronde.
- De Android-terugknop navigeert stap voor stap terug in de app.

### Installeren

De app moet via **https** worden aangeboden, anders installeert Android hem niet.

**Optie 1: gewoon gebruiken (GitHub Pages)**
1. Open in deze repository *Settings → Pages*.
2. Kies bij *Source* "Deploy from a branch", branch `main` en map `/ (root)`, en sla op.
3. Na een minuut staat de app op `https://<gebruikersnaam>.github.io/tafels/`.

**Optie 2: elke andere statische host**
Zet de map op Netlify (sleep de map naar <https://app.netlify.com/drop>), Cloudflare Pages of Vercel.

**Installeren op Android (Chrome)**
1. Open de link in Chrome.
2. Tik op het menu (drie puntjes) en kies **App installeren** (of **Toevoegen aan startscherm**). Ook de knop "Installeer app" op het startscherm kan verschijnen.
3. Tafels Oefenen staat nu op je beginscherm, start in volledig scherm en werkt zonder internet.

**Installeren op iPhone/iPad (Safari)**
Open de link in Safari, tik op *Delen* en kies *Zet op beginscherm*. (Dit is niet uitgebreid getest.)

### Een update uitrollen

1. Pas in `sw.js` de regel `const CACHE = 'tafels-v40';` aan naar het volgende nummer (bijvoorbeeld `'tafels-v41'`), en zet in `index.html` `APP_VERSION` op hetzelfde nummer (bijvoorbeeld `'41'`). Dat nummer staat klein onderaan het profielscherm en in de instellingen, zodat je op een geïnstalleerd apparaat kunt zien welke versie draait.
2. Zet de bestanden online.
3. Op een geïnstalleerd apparaat verschijnt de nieuwe versie nadat je de app **één keer helemaal sluit en weer opent**.

### Bestanden

| Bestand | Doel |
| --- | --- |
| `index.html` | de hele app (HTML, CSS en JavaScript) |
| `manifest.webmanifest` | naam, kleuren en iconen van de app |
| `sw.js` | service worker: zorgt dat de app offline werkt |
| `icons/` | app-iconen (192, 512 en maskable 512) |

### Opslag en privacy

Alles wordt lokaal in de browser (`localStorage`) bewaard: profielen, statistieken, XP, gekochte spullen en boosterkaarten. Wis je de browsergegevens of verwijder je de app, dan is die voortgang weg. Het wissen van statistieken kan ook binnen de app in het heatmap-scherm.

### Optioneel: Play Store

Met <https://www.pwabuilder.com> kun je van de online link een Android-pakket (TWA) maken.

---

## English

### What is this?

**Tafels Oefenen** ("Practice the Tables") is an app that helps kids practise the multiplication tables from 1 to 12 (or up to 10), wrapped in a game. Each round has 20 questions. Correct answers earn XP, gems, chests and a victory screen. The goal is that practising feels like playing: **all rewards are earned**.

The app is a single HTML file (no framework, no build step) and an installable web app (PWA): after the first visit it works **fully offline**. All data stays on the device. There is no account, no server and no tracking.

### Features

**Practice**
- Pick one, several or all tables (1 to 12) and answer with multiple choice or a number keypad (the default).
- Prefer to stop at 10? Choose the range in the settings; your progress is kept.
- A smart round mainly practises the sums that are still difficult, and only uses sums you have practised before.
- The overview (a heatmap of all sums) and the statistics show how each sum is going.

**Game mechanics**
- XP, levels, streaks, speed and chests turn every round into a game. The victory screen adds up all rewards one by one, after a quiet build-up of tension before the total; the better the round, the bigger the payoff. A tap skips ahead.
- Every table earns stars as you master it better.
- Sums you already know well earn less than difficult ones, so real practice pays off.
- Particles, sound and music grow with your performance; sounds have an even volume and tracks hand over cleanly. Screen transitions, buttons, stars and effects use modern, smooth animations. In the settings you can switch music, sound and visual effects (calm mode) on or off.

**Booster cards**
- Table stars earn booster packs with cards of different rarity and a variety of effects.
- Opening a pack comes with animation and music: the pack glows, tears open and each card is revealed with effects that match its rarity. The collection has its own screen; tap a card for a large view. A card you have not had before gets a golden glow and the word NIEUW (new).
- Before a round you choose cards to play for extra XP. What they earned shows up on the victory screen.
- Once you have all the stars, you keep earning packs by playing on, and a fast, accurate round can earn a pack too.

**More**
- Earn all the stars on a table and you may play a bonus round for that table: a short race against the clock with its own look and music that grow ever more exuberant.
- A secret bonus screen awaits anyone who has fully mastered all tables.
- At a high level a mysterious evening market opens, with its own atmosphere and music. There you buy special items with XP and switch them on and off on your profile: every item gives an advantage and asks something in return.
- Up to 3 profiles with their own progress. The profile selection is the main menu when the app starts; your own profile page shows your hero and a few statistics, and leads to the points shop where earned XP is spent on cosmetic items: heroes, frames, auras, accessories, names and buttons.

**As an app**
- Works offline, starts full screen and keeps the screen awake during a round.
- The Android back button steps back through the app.

### Installation

The app must be served over **https**, otherwise Android will not install it.

**Option 1: just use it (GitHub Pages)**
1. In this repository, open *Settings → Pages*.
2. Under *Source* choose "Deploy from a branch", branch `main` and folder `/ (root)`, and save.
3. After a minute the app is live at `https://<username>.github.io/tafels/`.

**Option 2: any other static host**
Upload the folder to Netlify (drag it onto <https://app.netlify.com/drop>), Cloudflare Pages or Vercel.

**Installing on Android (Chrome)**
1. Open the link in Chrome.
2. Tap the menu (three dots) and choose **Install app** (or **Add to Home screen**). An "Installeer app" button may also appear on the start screen.
3. Tafels Oefenen is now on your home screen, starts full screen and works without internet.

**Installing on iPhone/iPad (Safari)**
Open the link in Safari, tap *Share* and choose *Add to Home Screen*. (This has not been tested extensively.)

### Rolling out an update

1. In `sw.js`, change the line `const CACHE = 'tafels-v40';` to the next number (for example `'tafels-v41'`), and set `APP_VERSION` in `index.html` to the same number (for example `'41'`). That number is shown in small letters at the bottom of the profile selection and in the settings, so you can see which version an installed device is running.
2. Put the files online.
3. On an installed device the new version appears after you **fully close and reopen the app once**.

### Files

| File | Purpose |
| --- | --- |
| `index.html` | the whole app (HTML, CSS and JavaScript) |
| `manifest.webmanifest` | the app's name, colours and icons |
| `sw.js` | service worker: makes the app work offline |
| `icons/` | app icons (192, 512 and maskable 512) |

### Storage and privacy

Everything is stored locally in the browser (`localStorage`): profiles, statistics, XP, purchased items and booster cards. If you clear the browser data or uninstall the app, that progress is gone. Statistics can also be cleared inside the app, on the heatmap screen.

### Optional: Play Store

With <https://www.pwabuilder.com> you can turn the online link into an Android package (TWA).

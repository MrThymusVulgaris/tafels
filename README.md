# Tafels Oefenen

🇳🇱 [Nederlands](#nederlands) · 🇬🇧 [English](#english)

---

## Nederlands

### Wat is dit?

**Tafels Oefenen** is een app waarmee kinderen de tafels van 1 t/m 12 oefenen, verpakt als een spel. Elke ronde bestaat uit 20 vragen. Goede antwoorden leveren XP, edelstenen, kisten en een overwinningsscherm op. Het doel is dat oefenen aanvoelt als spelen: **alle beloningen zijn voorspelbaar en verdiend**.

De app is één enkel HTML-bestand (geen framework, geen build-stap) en is een installeerbare webapp (PWA): na de eerste keer werkt hij **volledig offline**. Alle gegevens blijven op het apparaat. Er is geen account, geen server en geen tracking.

### Functies

**Oefenen**
- **Tafels kiezen:** kies één, meerdere of alle tafels (1 t/m 12) per ronde.
- **Twee invoermodi:** meerkeuze (4 antwoorden) of numeriek (eigen cijfertoetsenbord of het toetsenbord van het apparaat).
- **Slimme ronde:** start een ronde met sommen die eerder fout of traag beantwoord zijn, aangevuld met nieuwe sommen die nog niet gevraagd zijn. De knop staat naast de groene "Start"-knop.
- **Zelfde ronde nogmaals:** speel direct opnieuw, in dezelfde soort ronde (gewoon of slim).
- **Heatmap en statistieken:** een 12×12-overzicht van alle sommen. Tik op een vakje voor het aantal pogingen, de nauwkeurigheid en de gemiddelde tijd.

**Spelelementen**
- **XP en levels:** elk goed antwoord levert XP op, met bonussen voor een reeks goede antwoorden en voor snelle antwoorden. Elke 5 goede antwoorden levert een kist met extra XP op. Een perfecte ronde geeft een grote bonus. Elk level vraagt iets meer XP dan het vorige.
- **Tijdbonus:** een snelle ronde geeft extra XP over alles wat je verdiende: Lichtsnelheid (< 60 s, +25%), Turbostand (< 90 s, +12,5%), Sprinter (< 180 s, +5%) en Doorzetter (< 300 s, +2,5%).
- **Moeilijkheidsweging:** sommen die je al blindelings kent leveren minder XP op (×0,5), lastige sommen meer (×2) en sommen die je vaak fout had het meest (×3). Zo loont het niet om alleen makkelijke sommen te herhalen.
- **Sterren:** per ronde verdien je 1 tot 3 sterren. Per tafel verdien je ook 1 tot 3 sterren als je genoeg sommen goed en vlot beheerst. Een nieuwe tafelster geeft bonus-XP.
- **Overwinningsscherm:** na elke ronde worden alle beloningen één voor één opgeteld, met animatie en geluid. Tik om te versnellen of over te slaan.
- **Effecten en geluid:** deeltjes, vuurwerk, een kist en een geluidsontwerp dat meegroeit met je reeks.
- **Rustige modus:** in de instellingen zet je visuele effecten uit: deeltjes en vuurwerk, flitsen/schudden/trillen en bewegende animaties. Handig voor wie snel overprikkeld raakt. Je kunt ze ook los van elkaar uitzetten.

**Boosterkaarten**
- **Packs verdienen:** voor elke tafelster krijg je een booster-pack met 3 kaarten. Sterren die je al had, tellen mee, dus bestaande spelers beginnen niet met lege handen. Je ziet het aantal ongeopende packs op de 📦-knop in het startscherm.
- **Willekeurige inhoud:** de drie kaarten in een pack worden bij het openen bepaald. De kans per kaart is vast en staat in de app: Gewoon 60%, Zeldzaam 28%, Episch 9% en Legendarisch 3%. Binnen een pack zitten, waar mogelijk, drie verschillende kaarten. Een geopend pack kun je niet opnieuw laten trekken: de kaarten worden direct bewaard.
- **Uitpakken:** een pack openen heeft een eigen scherm met animatie, geluid en muziek. Je tikt het pack open en draait de kaarten één voor één om; hoe zeldzamer de kaart, hoe groter de onthulling. De knop Overslaan toont meteen alles.
- **Kaarten inzetten:** voor elke ronde vraagt een venster of je kaarten wilt inzetten: geen, een of meer, tot maximaal 3. Een ingezette kaart is op zodra je de ronde afmaakt. Stop je eerder, dan houd je je kaarten.
- **Bonussen:** er zijn 24 kaarten in 4 zeldzaamheden (Gewoon, Zeldzaam, Episch, Legendarisch). Ze geven bijvoorbeeld extra XP op goede antwoorden (+10% tot +100%), een hogere snelheidsbonus (tot +400%), meer XP op moeilijke sommen (tot +300%), schatkisten ×2 tot ×5, een extra bonus bij een perfecte ronde, een hogere tijdbonus of sterbonus, of een reeksschild dat je eerste fout opvangt. Tijdens de ronde zie je de ingezette kaarten bovenin.
- **Eindscore:** wat de kaarten opleveren staat als aparte regel "Booster-bonus" in het overwinningsscherm, met een eigen geluidje. De kaarten geven alleen sneller XP; ze veranderen niets aan de vragen.
- **Eerste pack:** zodra je je eerste pack krijgt, verschijnt een korte uitleg. Alle kaarten vind je terug in de verzameling op het Boosters-scherm.

**Geheim kampioensscherm**
- Heb je alle 12 tafels op 3 sterren (36 van de 36), dan opent er één keer vanzelf een geheim bonusscherm met een felicitatie en een animatie: de tegels 1 t/m 12 lichten één voor één op, daarna verschijnt de trofee met fanfare, confetti en vuurwerk.
- Op dat scherm kun je één keer een kampioensbonus van 5.000 XP ophalen. Je vindt het scherm altijd terug door op je gouden 🏆 36/36 in het startscherm te tikken. Het scherm toont alleen de tafels, geen namen of spullen, en volgt de kalme modus.

**Muziek**
- Zes eigen, in de app gegenereerde tracks in verschillende stijlen (arcade, synthwave, crypte, metal, lo-fi jazz en dance/EDM). De muziek wordt intensiever naarmate je reeks langer wordt.
- Kies een vaste track of "Mix" in het instellingenmenu (⚙️ op het profielscherm). Muziek en geluidseffecten hebben elk een aan/uit-schakelaar en een volumeschuif.
- Ook de menu's zijn niet meer stil: het profielscherm, de instellingen, de boosters, de tafelkeuze en de statistieken delen één rustige menutrack die gewoon doorloopt als je tussen die schermen wisselt. De markt en het uitpakken van een pack hebben elk hun eigen soundtrack.

**Profielen en de markt**
- **Maximaal 3 profielen**, elk met eigen statistieken, XP en voorkeuren.
- **De markt** (de 🏮-knop op elke profielkaart): geef XP uit aan vaste prijzen. Je koopt hier speciale avatars, geanimeerde avatarranden, geanimeerde naamkleuren en knopthema's. De prijzen zijn hoog, vooral voor zeldzame, epische en legendarische spullen. Je level blijft altijd staan; alleen je te besteden XP gaat eraf.
- Wat je koopt, zie je alleen terug waar je avatar en naam al getoond werden (profielkeuze en de balk op het startscherm). Knopthema's kleuren de startknop en de tafeltegels.
- De markt heeft een eigen rustige sfeer en een eigen soundtrack.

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

1. Pas in `sw.js` de regel `const CACHE = 'tafels-v14';` aan naar het volgende nummer (bijvoorbeeld `'tafels-v15'`).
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

**Tafels Oefenen** ("Practice the Tables") is an app that helps kids practise the multiplication tables from 1 to 12, wrapped in a game. Each round has 20 questions. Correct answers earn XP, gems, chests and a victory screen. The goal is that practising feels like playing: **all rewards are predictable and earned**.

The app is a single HTML file (no framework, no build step) and an installable web app (PWA): after the first visit it works **fully offline**. All data stays on the device. There is no account, no server and no tracking.

### Features

**Practice**
- **Table selection:** pick one, several or all tables (1 to 12) per round.
- **Two input modes:** multiple choice (4 answers) or numeric (a built-in keypad or the device keyboard).
- **Smart round:** starts a round with sums that were answered wrongly or slowly in the past, topped up with new sums that have not been asked yet. The button sits next to the green "Start" button.
- **Replay:** play again straight away, with the same kind of round (normal or smart).
- **Heatmap and statistics:** a 12×12 overview of all sums. Tap a cell for the number of attempts, accuracy and average time.

**Game mechanics**
- **XP and levels:** every correct answer earns XP, with bonuses for streaks and fast answers. Every 5 correct answers drops a chest with extra XP. A perfect round gives a big bonus. Each level needs a little more XP than the last.
- **Time bonus:** a fast round gives extra XP on everything you earned: Lichtsnelheid (under 60 s, +25%), Turbostand (under 90 s, +12.5%), Sprinter (under 180 s, +5%) and Doorzetter (under 300 s, +2.5%).
- **Difficulty weighting:** sums you already know by heart give less XP (×0.5), hard sums more (×2) and sums you often got wrong the most (×3). Repeating only easy sums does not pay off.
- **Stars:** each round earns 1 to 3 stars. Each table also earns 1 to 3 stars once enough of its sums are mastered accurately and quickly. A new table star gives bonus XP.
- **Victory screen:** after each round every reward is tallied one by one, with animation and sound. Tap to speed up or skip.
- **Effects and sound:** particles, fireworks, a treasure chest and sound design that grows with your streak.
- **Calm mode:** in the settings you can turn off visual effects: particles and fireworks, flashes/shaking/vibration and moving animations. Useful for anyone who is easily overstimulated. You can also switch them off one by one.

**Booster cards**
- **Earning packs:** every table star earns a booster pack with 3 cards. Stars you already had count too, so existing players do not start empty-handed. The number of unopened packs shows on the 📦 button on the start screen.
- **Random contents:** the three cards in a pack are determined when you open it. The chance per card is fixed and shown in the app: Common 60%, Rare 28%, Epic 9% and Legendary 3%. Where possible, a pack holds three different cards. An opened pack cannot be re-rolled: the cards are saved immediately.
- **Opening:** opening a pack has its own screen with animation, sound and music. You tap the pack open and flip the cards one at a time; the rarer the card, the bigger the reveal. The Skip button shows everything at once.
- **Playing cards:** before every round a window asks whether you want to play cards: none, one or more, up to 3. A card you play is used up once you finish the round. If you quit early you keep your cards.
- **Bonuses:** there are 24 cards in 4 rarities (Common, Rare, Epic, Legendary). They give things like extra XP on correct answers (+10% up to +100%), a bigger speed bonus (up to +400%), more XP on hard sums (up to +300%), chests ×2 up to ×5, an extra bonus for a perfect round, a bigger time or star bonus, or a streak shield that absorbs your first mistake. During the round the cards in play are shown at the top.
- **Final score:** what the cards earn is a separate "Booster-bonus" line on the victory screen, with its own sound. The cards only speed up your XP; they change nothing about the questions.
- **First pack:** the moment you receive your first pack, a short explanation appears. All cards are kept in the collection on the Boosters screen.

**Secret champion screen**
- Once you have all 12 tables at 3 stars (36 out of 36), a secret bonus screen opens by itself one time, with congratulations and an animation: the tiles 1 to 12 light up one by one, then the trophy appears with a fanfare, confetti and fireworks.
- On that screen you can claim a one-time champion bonus of 5,000 XP. You can always find the screen again by tapping the golden 🏆 36/36 on the start screen. It only shows the tables, no names or items, and it follows calm mode.

**Music**
- Six original tracks generated inside the app, in different styles (arcade, synthwave, crypt, metal, lo-fi jazz and dance/EDM). The music gets more intense as your streak grows.
- Pick a fixed track or "Mix" in the settings menu (⚙️ on the profile screen). Music and sound effects each have an on/off switch and a volume slider.
- The menus are no longer silent either: the profile screen, settings, boosters, table selection and statistics share one calm menu track that keeps playing when you move between those screens. The market and pack opening each have their own soundtrack.

**Profiles and the market**
- **Up to 3 profiles**, each with its own statistics, XP and settings.
- **The market** (the 🏮 button on each profile card): spend XP at fixed prices. You can buy special avatars, animated avatar borders, animated name colours and button themes. Prices are high, especially for rare, epic and legendary items. Your level never drops; only your spendable XP goes down.
- What you buy only appears where your avatar and name were already shown (the profile picker and the bar on the start screen). Button themes recolour the start button and the table tiles.
- The market has its own calm look and its own soundtrack.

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

1. In `sw.js`, change the line `const CACHE = 'tafels-v14';` to the next number (for example `'tafels-v15'`).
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

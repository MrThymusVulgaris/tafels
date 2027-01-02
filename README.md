# Tafels Oefenen

🇳🇱 [Nederlands](#nederlands) · 🇬🇧 [English](#english) · 📜 [Changelog](CHANGELOG.md)

---

## Nederlands

**Tafels Oefenen** is een app waarmee kinderen de tafels van 1 t/m 12 (of t/m 10) oefenen, met daarna ook de deelsommen, verpakt als een spel, in het Nederlands, Engels en Duits. Goede antwoorden leveren XP en schatkisten op. Oefenen moet aanvoelen als spelen: **alle beloningen zijn verdiend**.

De app is één HTML-bestand (geen framework, geen build-stap) en een installeerbare webapp (PWA) die na de eerste keer **volledig offline** werkt. Alles blijft op het apparaat: geen account, geen server, geen tracking.

### Functies

- **Oefenen:** kies tafels en antwoord met cijfertoetsen (standaard) of meerkeuze. Liever alleen t/m 10? Stel het bereik in bij de instellingen; je voortgang blijft bewaard. Een slimme ronde oefent vooral lastige sommen, en de heatmap en statistieken laten per som zien hoe het gaat.
- **Spel:** XP, levels, reeksen, sterren per tafel en een overwinningsscherm dat alle beloningen optelt. Sommen die je al goed kent leveren minder op dan lastige. Geluid, muziek en effecten groeien mee met je prestaties en gaan aan of uit in de instellingen (rustige modus).
- **Boosterkaarten:** tafelsterren leveren pakjes op met kaarten van verschillende zeldzaamheid. Zet kaarten in voor extra XP. Heb je alle sterren, dan blijf je pakjes verdienen door door te spelen en met snelle, goede rondes.
- **Delen:** ken je een tafel goed genoeg, dan gaat de deeltafel met hetzelfde getal open, met eigen sterren en een eigen overzicht.
- **Meer:** een bonusronde voor elke tafel met alle sterren, een geheim bonusscherm voor wie alles onder de knie heeft, prestige (opnieuw beginnen met een gouden rand om je level, je spullen houd je), een geheimzinnige avondmarkt op een hoog level (elk item geeft een voordeel én vraagt er iets voor terug) en meerdere profielen met eigen voortgang en een puntenwinkel voor cosmetische spullen.
- **Kaartenstijl:** de app ziet eruit als geknipt papier op een gekleurde tafel, met geluidjes op marimba en ukelele. Dit is de stijl voor nieuwe gebruikers; wie de app al gebruikte, houdt de sterrenhemel. Wisselen kan met "Klassieke vormgeving" in de instellingen.
- **Kerstsfeer:** rond de feestdagen gaat een kerstthema vanzelf aan: diepgroene kleuren, lichtjes, vallende sneeuw die zich ophoopt, zuurstokken en kerstbellen op de maat van de muziek. In de instellingen zet je het uit, of op elk moment aan.
- **Talen:** Nederlands, Engels en Duits. De app volgt de taal van het apparaat (anders Engels); in de instellingen kies je zelf een taal.
- **Als app:** werkt offline, start in volledig scherm, houdt het scherm aan tijdens een ronde, en de Android-terugknop gaat stap voor stap terug.

### Installeren

De app moet via **https** worden aangeboden, anders installeert Android hem niet.

- **GitHub Pages:** open in deze repository *Settings → Pages*, kies "Deploy from a branch", branch `main`, map `/ (root)`, en sla op. Na een minuut staat de app op `https://<gebruikersnaam>.github.io/tafels/`. Elke andere statische host werkt ook, bijvoorbeeld Netlify (sleep de map naar <https://app.netlify.com/drop>), Cloudflare Pages of Vercel.
- **Android (Chrome):** open de link, tik op het menu en kies **App installeren** (of **Toevoegen aan startscherm**). De app start dan in volledig scherm en werkt zonder internet.
- **iPhone/iPad (Safari):** open de link, tik op *Delen* en kies *Zet op beginscherm* (niet uitgebreid getest).
- **Play Store (optioneel):** met <https://www.pwabuilder.com> maak je van de link een Android-pakket (TWA).

### Android-pakket

De map `android/` bevat een kleine schil die `index.html` in een zelfstandig Android-pakket zet, zonder netwerktoestemming. Bouwen: `cd android && ./gradlew assembleDebug` (test-app) of via de workflow *Android-pakket*. Het interne adres in `MainActivity.java` mag nooit veranderen: daar hangt de opgeslagen voortgang aan.

### Een update uitrollen

1. Verhoog het nummer in `sw.js` (`const CACHE = 'tafels-vN';`) en zet `APP_VERSION` in `index.html` op hetzelfde nummer. Dat staat onderaan het profielscherm en in de instellingen, zodat je ziet welke versie een apparaat draait.
2. Voeg een regel toe aan [`CHANGELOG.md`](CHANGELOG.md) en dezelfde regel, vertaald, aan [`CHANGELOG.nl.md`](CHANGELOG.nl.md) en [`CHANGELOG.de.md`](CHANGELOG.de.md). Zet daarna de bestanden online.
3. Op een geïnstalleerd apparaat verschijnt de nieuwe versie nadat je de app **één keer helemaal sluit en weer opent**.

### Bestanden

| Bestand | Doel |
| --- | --- |
| `index.html` | de hele app (HTML, CSS en JavaScript), met bovenin de woordenboeken voor de drie talen |
| `sw.js` | service worker: zorgt dat de app offline werkt |
| `manifest.webmanifest`, `icons/` | naam, kleuren en iconen van de app |
| `CHANGELOG.md`, `CHANGELOG.nl.md`, `CHANGELOG.de.md` | versiegeschiedenis in het Engels, Nederlands en Duits; de app toont die in de gekozen taal |
| `privacy.html` | privacyverklaring in drie talen (voor de Play Store) |

### Opslag en privacy

Alles staat lokaal in de browser (`localStorage`): profielen, statistieken, XP, gekochte spullen en boosterkaarten. Wis je de browsergegevens of verwijder je de app, dan is de voortgang weg. Maak daarom af en toe een back-up in de instellingen (💾 Back-up): dat bewaart het profiel dat nu speelt, of alle profielen tegelijk, met hun voortgang in een bestand dat je op een andere telefoon of in de Play Store-versie weer terugzet (ook meteen vanaf het welkomstscherm). Andere profielen op dat toestel blijven staan. De taalkeuze blijft van het toestel zelf. Statistieken wissen kan ook in de app, in het overzicht met de heatmap.

### Lettertypen, tekeningen en klanken van anderen

- **Londrina Solid** (Marcelo Magalhães) en **Andika** (SIL International), onder de [SIL Open Font License 1.1](https://openfontlicense.org). In de app zit van beide een deel van de tekens, onder de naam "Kaart Kop" en "Kaart Tekst".
- **Twemoji** (Twitter en bijdragers), onder [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Een deel van de emoji in de kaartenstijl is daarvan afgeleid en opnieuw ingekleurd.
- **MuseScore_General** (S. Christian Collins, Michael Cowgill, Frank Wen en anderen), onder de [MIT-licentie](https://opensource.org/license/mit). Korte opnames van marimba, contrabas, kalimba, klokjes en handtrommels in de rondemuziek van de kaartenstijl komen uit deze klankbibliotheek. De licentietekst staat in `index.html` bij de opnames.
- **Ukelele**: opnames van [stomachache op Freesound](https://freesound.org/people/stomachache/sounds/136942/), onder [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Bijgesneden, gestemd en op gelijke sterkte gebracht.

---

## English

**Tafels Oefenen** ("Practice the Tables") is an app that helps kids practise the multiplication tables from 1 to 12 (or up to 10), and then the matching divisions, wrapped in a game, in Dutch, English and German. Correct answers earn XP and treasure chests. Practising should feel like playing: **all rewards are earned**.

The app is a single HTML file (no framework, no build step) and an installable web app (PWA) that works **fully offline** after the first visit. Everything stays on the device: no account, no server, no tracking.

### Features

- **Practice:** pick tables and answer with the number keypad (default) or multiple choice. Prefer to stop at 10? Choose the range in the settings; your progress is kept. A smart round mainly practises the difficult sums, and the heatmap and statistics show how each sum is going.
- **Game:** XP, levels, streaks, stars per table and a victory screen that adds up every reward. Sums you already know well earn less than difficult ones. Sound, music and effects grow with your performance. In the settings, sound and music each have a volume slider and effects can be switched off (calm mode).
- **Booster cards:** table stars earn packs with cards of different rarity. Play cards for extra XP. Once you have all the stars, you keep earning packs by playing on and with fast, accurate rounds.
- **Division:** once you know a times table well enough, the division table for the same number opens, with its own stars and overview.
- **More:** a bonus round for every table with all stars, a secret bonus screen for anyone who has mastered everything, prestige (start again with a golden border around your level, keeping your items), a mysterious evening market at a high level (every item gives an advantage and asks something in return), and several profiles, each with its own progress and a points shop for cosmetic items.
- **Card style:** the app looks like cut paper on a coloured table, with sounds on marimba and ukulele. This is the style for new users; anyone who already used the app keeps the night sky. Switch with "Classic design" in the settings.
- **Christmas:** around the holidays a Christmas theme turns on by itself: deep green colours, fairy lights, falling snow that builds up, candy canes and sleigh bells on the beat of the music. You can switch it off in the settings, or switch it on at any time.
- **Languages:** Dutch, English and German. The app follows the device language (English otherwise); you can pick a language yourself in the settings.
- **As an app:** works offline, starts full screen, keeps the screen awake during a round, and the Android back button steps back through the app.

### Installation

The app must be served over **https**, otherwise Android will not install it.

- **GitHub Pages:** in this repository, open *Settings → Pages*, choose "Deploy from a branch", branch `main` and folder `/ (root)`, and save. After a minute the app is live at `https://<username>.github.io/tafels/`. Any other static host works too, for example Netlify (drag the folder onto <https://app.netlify.com/drop>), Cloudflare Pages or Vercel.
- **Android (Chrome):** open the link, tap the menu and choose **Install app** (or **Add to Home screen**). The app then starts full screen and works without internet.
- **iPhone/iPad (Safari):** open the link, tap *Share* and choose *Add to Home Screen* (not tested extensively).
- **Play Store (optional):** with <https://www.pwabuilder.com> you can turn the link into an Android package (TWA).

### Android package

The `android/` folder holds a small shell that puts `index.html` into a standalone Android package, without network permission. Build it with `cd android && ./gradlew assembleDebug` (test app) or through the *Android-pakket* workflow. Never change the internal address in `MainActivity.java`: saved progress is tied to it.

### Rolling out an update

1. Increase the number in `sw.js` (`const CACHE = 'tafels-vN';`) and set `APP_VERSION` in `index.html` to the same number. It is shown at the bottom of the profile screen and in the settings, so you can see which version a device is running.
2. Add a line to [`CHANGELOG.md`](CHANGELOG.md) and the same line, translated, to [`CHANGELOG.nl.md`](CHANGELOG.nl.md) and [`CHANGELOG.de.md`](CHANGELOG.de.md). Then put the files online.
3. On an installed device the new version appears after you **fully close and reopen the app once**.

### Files

| File | Purpose |
| --- | --- |
| `index.html` | the whole app (HTML, CSS and JavaScript), with the dictionaries for the three languages at the top |
| `sw.js` | service worker: makes the app work offline |
| `manifest.webmanifest`, `icons/` | the app's name, colours and icons |
| `CHANGELOG.md`, `CHANGELOG.nl.md`, `CHANGELOG.de.md` | version history in English, Dutch and German; the app shows the one for the chosen language |
| `privacy.html` | privacy policy in three languages (for the Play Store) |

### Storage and privacy

Everything is stored locally in the browser (`localStorage`): profiles, statistics, XP, purchased items and booster cards. If you clear the browser data or uninstall the app, that progress is gone. So make a backup in the settings now and then (💾 Backup): it saves the current profile, or all profiles at once, with their progress to a file that you can restore on another phone or in the Play Store version (also straight from the welcome screen). Other profiles on that device are left untouched. The language choice stays with the device itself. Statistics can also be cleared inside the app, in the overview with the heatmap.

### Fonts, drawings and sounds by others

- **Londrina Solid** (Marcelo Magalhães) and **Andika** (SIL International), under the [SIL Open Font License 1.1](https://openfontlicense.org). The app contains part of the characters of both, under the names "Kaart Kop" and "Kaart Tekst".
- **Twemoji** (Twitter and contributors), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Some of the emoji in the card style are derived from it and recoloured.
- **MuseScore_General** (S. Christian Collins, Michael Cowgill, Frank Wen and others), under the [MIT licence](https://opensource.org/license/mit). Short recordings of marimba, double bass, kalimba, chimes and hand drums in the round music of the card style come from this sound library. The licence text is next to the recordings in `index.html`.
- **Ukulele**: recordings by [stomachache on Freesound](https://freesound.org/people/stomachache/sounds/136942/), under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Trimmed, tuned and levelled.

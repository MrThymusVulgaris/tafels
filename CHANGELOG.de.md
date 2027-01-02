# Änderungen

Änderungen an Einmaleins üben (Tafels Oefenen), neueste zuerst, mit einer Liste der technischen Änderungen pro Version. Die Version (`v1.N`) steht in der App, unten auf dem Profilbildschirm und in den Einstellungen. Dies ist die deutsche Übersetzung von `CHANGELOG.md`.

## 2027-01-02

- **v111**
  - Kartenstil, Ukulele: Das Instrument, das in der Klangbibliothek „Ukulele“ heißt, war in Wirklichkeit eine Aufnahme einer klassischen Gitarre, und die Soundeffekte nutzten eine berechnete Gitarrensaite. Beide verwenden jetzt Aufnahmen einer echten Ukulele, im Tonumfang einer echten Ukulele. Zwei Saiten auf demselben Ton bekommen zwei verschiedene Aufnahmen.
  - Kartenstil, Ende einer Runde: neu geschrieben für dieselbe Band wie die Rundenmusik. Es beginnt fast still, wächst über einem liegenden Basston, während die Punkte gezählt werden, landet mit allen Instrumenten zugleich, und die Band spielt weiter bis zu einem Schlussakkord. Es nimmt wie im klassischen Design einen eigenen Weg zum Ausgang, sodass der Kompressor es nicht mehr flach drückt. Die Sterne erscheinen jetzt genau im Takt. Die Bonusrunde hat denselben Schluss.
  - Kartenstil, Mischung: Rundenmusik und Soundeffekte teilen sich eine Band und ein Mischpult, mit mehr Fülle im Bass und mehr Helligkeit bei Ukulele, Marimba und Handtrommeln. Jeder Soundeffekt wurde neu gemessen und im Pegel angepasst.
  - Kartenstil, Leistung: Jeder Soundeffekt wird einmal in einem eigenen Thread aufgenommen und klingt danach als ein einziger Clip statt als bis zu Dutzende Noten. Das Ende einer Runde wird kurz vorher in Blöcken aufgenommen: 22 Clips statt über 400 Noten. Aufnahmen werden mit halber Abtastrate gespeichert, das halbiert ihren Speicher. Die Musik hat Vorrang in der Aufnahmeschlange.
  - Kann ein Gerät die eingebauten Aufnahmen nicht abspielen, erklingen wie bisher berechnete Töne.

## 2027-01-01

- **v110**
  - Silvester und Neujahr: Der Gruß auf dem Startbildschirm erscheint jetzt einmal pro Sitzung statt bei jedem Öffnen des Bildschirms, gemerkt in `sessionStorage`. Der Countdown bis Mitternacht läuft weiterhin immer.

## 2026-12-31

- **v109**
  - Neuer Kartenstil: Alles sieht aus wie geschnittenes Papier auf einem farbigen Tisch, mit flachen Farben, zwei eingebetteten Schriften und einer Zeichnung zu jeder Reihe. Der Stil gilt für jeden Bildschirm, alle Sachen im Laden, Karten, Fenster und die Kombination mit dem Weihnachtsdesign. Ein Schalter in den Einstellungen schaltet ihn ein oder aus; alle Regeln hängen an einer Klasse, der alte Stil ist also unverändert.
  - Animationen für den Kartenstil: Die Aufgabe ist ein Stapel Karten, die wegrutschen, bei einer falschen Antwort schaukelt die Karte, am Ende der Runde schieben sich zwei Bögen mit Zackenrand über der letzten Aufgabe zusammen, und Partikel sind Papierformen. Feuer, Chilis und der Endgegner bewegen sich in Schritten, alles andere fließend. In einem Test mit gebremstem Prozessor kostet das Zeichnen während einer Runde etwa halb so viel wie im alten Stil.
  - Neue Klänge für den Kartenstil, in der App selbst berechnet: Marimba, Ukulele, Kontrabass, Daumenklavier, Glöckchen und Pfeifen. Jeder Klang hat eine feste Lautstärke passend zu seiner Rolle, gemessen so, wie ein Handylautsprecher ihn wiedergibt. Jede Reihe hat ihren eigenen Ton.
  - Der Kartenstil hat eigene Rundenmusik: vier neue Stücke, geschrieben für eine kleine Band aus Kontrabass, Ukulele, Marimba, Kalimba, Pfeifen und Handtrommeln, je 16 Takte lang. Die Noten sind kurze Aufnahmen echter Instrumente (MuseScore_General, MIT-Lizenz), eingebettet als ein Streifen Opus-Ton; kann ein Gerät ihn nicht dekodieren, spielen die berechneten Instrumente. Jedes Instrument hat einen eigenen Kanal mit Equalizer, Position und Raum, und alle Stücke stehen in derselben Tonfamilie wie die Spielklänge. Die Melodie ist ab der ersten Aufgabe da; wächst deine Serie, kommen Instrumente dazu. Lautheit und Klangfarbe wurden pro Instrument gemessen, mit dem Bereich eines Handylautsprechers als Richtschnur. Die Musik im Menü, im Laden, bei den Päckchen, auf dem Abendmarkt und in der Bonusrunde ist unverändert.
  - Das Ende einer Runde läuft im Kartenstil auf einem festen Takt, sodass Bild und Musik zusammenfallen.
  - Auch die Bildschirme zum Mitnehmen des Fortschritts im Android-Paket und die Seite `verhuis.html` folgen dem Kartenstil.
  - Flüssigerer Kartenstil auf Handys. Münzen, Papierschnipsel und Sterne werden einmal auf einen kleinen Bogen gezeichnet und danach nur noch platziert, statt jede Form in jedem Bild neu auszuschneiden; Münzen sind jetzt schlichte gelbe Scheiben. Die Strahlen hinter der Truhe sind Bitmaps statt sehr großer Vektorebenen. Der Endbildschirm wird unter den zugeschobenen Bögen aufgebaut, verteilt auf mehrere Bilder und ohne Kopie des Aufgabenbildschirms.
  - Ruhigerer Audio-Thread im Kartenstil: Jeder halbe Takt der Rundenmusik wird vorab in einem OfflineAudioContext berechnet und als ein Puffer abgespielt, mit den einzelnen Noten als Rückfallebene. In einer Offline-Messung mit langer Serie sinkt die Arbeit des Audio-Threads dadurch von 51 auf 15 ms pro Sekunde Ton. Die Noten am Ende einer Runde werden nach und nach eingeplant, und der Kartenstil startet mit einem Ausgabepuffer von 45 ms.
  - Fortschritt mitnehmen: Das Android-Paket speichert den einmaligen Code jetzt selbst, kurz bevor es den Browser öffnet. Schloss Android die App genau in diesem Moment, war der Code weg und die Antwort der alten App wurde ignoriert.
  - Die Taste zum Löschen der Statistik zählt erst, wenn du sie wirklich gedrückt hältst, und Loslassen stoppt sie immer: Das Loslassen wird jetzt im ganzen Fenster erkannt statt nur auf der Taste. Dasselbe gilt für die Prestige-Taste.
  - Kartenstil: Jede Zifferntaste und jede Antworttaste hat eine eigene, leicht schräge Form, und das Booster-Päckchen auf dem Startbildschirm liegt auf einer weißen Karte mit der Anzahl daneben.
  - Kartenstil, Lesbarkeit auf jedem Bildschirm geprüft: Kleine Tasten (Zurück, Überspringen, Einstellungen, Statistik, Später) und nicht gewählte Optionen sind jetzt weiße Karten mit dunklem Text statt losem oder blassem Text; der Multiplikator bei einer scharfen Aufgabe oder einem Endgegner steht in einem eigenen Feld, und die Übersicht hat größere Zahlen mit einer Chili oder einem Drachen unter scharfen Aufgaben und Endgegnern.
  - Kartenstil, Aufgabenbildschirm: Über der Aufgabenkarte bleibt Platz frei, sodass die Papierflammen mit wachsender Serie höher steigen und der Endgegner mit größerem Kopf und beweglichen Augen über den Rand schaut. Der Fortschritt zum Geschenk ist ein Papierstreifen mit fünf Blöcken. Münzen haben einen braunen Rand statt eines schwarzen.
  - Startbildschirm: Die Taste für die Übersicht ist jetzt in jedem Stil ein kleines Raster als Symbol, weil das Wort nicht immer passte und abgeschnitten wurde, und daneben öffnet ein Zahnrad direkt die Einstellungen. Die Kopfzeile passt auf schmalen Bildschirmen in allen drei Sprachen.
  - Startbildschirm: Die Vollbild-Taste ist weg, und die Tasten für Booster, Übersicht und Einstellungen sind gleich groß. Die Anzahl der Päckchen steht als Etikett in der Ecke der Taste.
  - Papierkartenstil: Zurück-Tasten, Symbole, Reiter und andere Nebentasten sind nicht mehr schwarz auf weiß, sondern hellblaues Papier aus der vorhandenen Palette, und eine gewählte Option ist dunkelblau. Die Spielerkarte auf dem Startbildschirm ist rosa. Der starke Kontrast bleibt den Aufgaben, den Zifferntasten und der Haupttaste vorbehalten.
  - Kartenstil als Standard für neue Nutzer. Beim ersten Start prüft die App einmal, ob sie auf dem Gerät schon etwas gespeichert hat: Wenn nicht, nutzt sie den Kartenstil, sonst bleibt der Sternenhimmel. Der Schalter in den Einstellungen heißt jetzt „Klassisches Design“ und schaltet den Sternenhimmel ein; er steht in einer Gruppe mit dem Weihnachtsthema. Sicherungen und die Seite `verhuis.html` nehmen den Stil mit, sodass bestehende Nutzer, die ihren Fortschritt in eine leere App zurückholen, das alte Aussehen behalten.
  - Kartenstil: Die Profilseite ist nicht mehr weiß. Jeder Teil ist Papier in einer eigenen Farbe auf einem rosa Tisch, und ein Link hat die Farbe des Bildschirms, den er öffnet. Auch die Prestige-Felder auf dieser Seite folgen jetzt dem Kartenstil.
- **v108**
  - Fortschritt in das Android-Paket mitnehmen: Jeder Browser hat eigenen Speicher, deshalb zeigt die App jetzt die Browser auf dem Handy und lässt dich wählen, wo sie sucht. Die alte App und die Meldung danach nennen die Profile und sagen, was zu tun ist, wenn eines fehlt.
  - Die Meldung bei einer Sicherung mit zu vielen Profilen nennt jetzt, wer dazukäme und wer schon da ist.
  - Die alte App gibt den Fortschritt jetzt über eine eigene kleine Seite weiter, `verhuis.html`. Der Service Worker einer alten Version kennt diese Adresse nicht, also kommt sie immer frisch vom Server; über `index.html` konnte zuerst eine alte Version ohne den Knopf aus dem Cache erscheinen. Die Seite nennt die Profile mit ihrem Level und kann auch eine Sicherungsdatei speichern.
  - Pakete, die noch `index.html` öffnen, werden ebenfalls zu dieser Seite weitergeleitet, auch wenn eine alte Version aus dem Cache angezeigt wird.

## 2026-12-27

- **v106**
  - Ton im Hintergrund: Manche Handys tauen die App im Hintergrund auf und melden sie als sichtbar, obwohl nichts auf dem Bildschirm erscheint. Ton, Rundenuhr und Bildschirmsperre laufen jetzt erst weiter, wenn wirklich Bilder gezeichnet werden, die App den Fokus bekommt oder der Bildschirm berührt wird. Der Tempobericht vermerkt, wann das passiert.

## 2026-12-23

- **v105**
  - Der eigene Knopf für den Tempobericht ist weg: Fortschritt und Bericht stecken jetzt zusammen in der Sicherung, mit einem Knopf.
- **v104**
  - Sicherung: Die Datei enthält jetzt auch den Tempobericht des Geräts, samt Protokoll zum Ton im Hintergrund, sodass eine Datei genügt, um ein Problem zu untersuchen. Beim Zurückholen wird der Bericht übersprungen, und ältere Versionen können die Datei weiterhin lesen.
- **v103**
  - Vorbereitung auf ein eigenständiges Android-Paket: Eine kleine WebView-Hülle in `android/` zeigt die unveränderte `index.html` aus dem Paket selbst, ohne Netzwerkberechtigung. In der Hülle überspringt die App den Service Worker und die Vollbildtaste, und die Systemleisten folgen der Designfarbe.
  - Fortschritt mitnehmen: Das Paket hat einen eigenen Speicher und öffnet deshalb beim ersten Start die alte App im Browser. Diese gibt alle Profile als komprimierte Sicherung zurück, über einen Intent, der nur bei unserem eigenen Paket ankommt. Ein einmaliger Code verbindet Anfrage und Antwort.
  - Eine Sicherung speichern, teilen und zurückholen läuft in der Hülle über die Systemfenster von Android. Im Browser ändert sich nichts.
- **v102**
  - Tempobericht: Der Browser meldet Bilder, die länger als 50 ms dauern, und die App zählt sie pro Bildschirm zusammen, nur auf dem Gerät selbst. Mit einem Knopf in den Einstellungen teilst du einen kurzen Text ohne Namen oder Fortschritt. Jede Runde im lokalen Rundenprotokoll bekommt eine Zusammenfassung.
  - Der Tempobericht hält auch fest, wann die App in den Hintergrund geht, ob der Ton dann wirklich stoppt und welcher Teil der App ihn wieder startet.
  - Der Tempobericht nennt technische Daten, die der Browser liefert: Gerätemodell, Android- und Browserversion, Grafikchip, Bildschirm, Tonverzögerung und Einstellungen.
  - Speicher: Berechnete Töne von Musik, die eine Weile nicht erklungen ist, werden freigegeben, und die Klänge der Ladenmusik werden erst vorbereitet, wenn das Profil geöffnet wird. Im Hintergrund behält die App viel weniger Klänge im Speicher.
  - Ton im Hintergrund: Timer, die ablaufen, nachdem die App nicht mehr sichtbar ist, können den Audiokontext nicht mehr starten, und das Pausieren hängt nicht mehr von einem Status ab, der nachhinkt, solange ein Fortsetzen noch läuft. Effekte, die im Hintergrund fällig werden, werden übersprungen.
- **v101**
  - Musik-Engine: Melodietöne, Akkorde, gezupfte Töne und trockene Schläge werden einmal in einem OfflineAudioContext berechnet und danach als Audiopuffer abgespielt. Bis ein Ton fertig ist, erklingt die direkte Version aus demselben Code; der Klang bleibt also gleich, während der Audio-Thread bei langen Reihen viel weniger Arbeit hat.
  - Trommeln, Saiten, Glöckchen und die Impulsantworten des Halls werden jetzt in einem Web Worker berechnet (aus einem Blob erzeugt, also weiterhin eine einzige Offline-Datei) statt in ruhigen Momenten im Haupt-Thread.
  - Leichtere feste Audiokette: Der Hall endet dort, wo er nicht mehr hörbar ist, der Limiter arbeitet ohne Oversampling, und fertige Musik-Engines werden beim Bildschirmwechsel wiederverwendet.
  - Der Audiokontext fordert einen etwas größeren Puffer an, und beim nächsten Mal einen noch größeren, wenn der Browser Lücken im Ton meldet. Nach einem Hänger wird die Musik vorübergehend weiter im Voraus geplant.
  - Punkteladen und Abendmarkt: Endlosanimationen kehren nach ihrem Auftritt zum Compositor zurück, sodass ein ruhender Bildschirm nicht mehr bei jedem Bild die Stile neu berechnet.
  - Das Leuchten des Bonusrunden-Knopfs und ein bewegter Avatar-Hintergrund animieren nur noch opacity und transform, und langsame Animationen außerhalb des sichtbaren Bereichs pausieren.
  - Partikel bei langen Reihen: Die Position der Aufgabenkarte wird ein paar Mal pro Sekunde gemessen statt bei jedem Bild, und ein Gerät, das weiter ruckelt, zeichnet die Partikel auf einem etwas gröberen Canvas.
  - Partikel, Flammen, schwebende Texte und die Lichteffekte des Endbildschirms werden in einem Web Worker auf einem OffscreenCanvas gezeichnet; Browser ohne diese Unterstützung nutzen denselben Code im Haupt-Thread. Ein schwebender Text samt Leuchten wird einmal gezeichnet und danach als Bild bewegt.
  - Nach einer Antwort werden zuerst alle Positionen gemessen, bevor sich etwas ändert, und die Verzierung folgt ein Bild nach Knopf und Ton. Die bewegten Farben hinter den Antwortknöpfen und das Leuchten des Knopfs auf dem Endbildschirm animieren nur noch opacity und transform.
  - Während ein Päckchen geöffnet wird, pausiert alles darunter. Der tiefe Grundton und die Glocke in der Musik des Abendmarkts kommen jetzt ebenfalls aus Puffern.
  - Schnellerer Start: Nur die gewählte Sprache wird gelesen (die anderen Wörterbücher stehen als JSON in der Seite), ein neuer Bildschirm erzwingt kein zusätzliches Layout mehr, neue Animationen werden gemeinsam geprüft, und die Klänge für die Runden und den Punkteladen werden erst nach dem Startbildschirm vorbereitet.
  - Sparmodus: Ein Gerät, das weiter ruckelt, bekommt weniger Partikel, 30-mal pro Sekunde gezeichnet, und weniger bewegte Dekoration; beim Rechnen steht der Hintergrund still. Er geht von selbst an, wird pro Gerät gemerkt und hat einen eigenen Schalter in den Einstellungen.
- **v100**
  - Weihnachtsdesign: Die Schlittenglocken werden jetzt als Audiobuffer in Stereo berechnet. Jedes Glöckchen hat seinen eigenen Platz zwischen links und rechts und klingt etwas länger nach, und jedes Schütteln unterscheidet sich leicht in Stärke und Timing, mit einem kleinen Raumhall.
  - Das Glockenspiel ist ebenfalls in Stereo: tiefe Stäbe links, hohe Stäbe rechts.
  - Im Laden klingen die Glocken leiser, sodass sie die Melodie nicht mehr übertönen.

## 2026-12-22

- **v99**
  - Geteiltaufgaben. Das Teilen durch eine Zahl öffnet sich, sobald die passende Reihe genug Sterne hat, und hat eigene Statistiken, Sterne, Belohnungen und eine eigene Bonusrunde, gespeichert unter getrennten Schlüsseln. Bestehender Fortschritt bleibt unverändert.
  - Die gesamte Logik für Sterne, Fragen und Belohnungen läuft pro Bereich (Malnehmen oder Teilen); XP, Level, Karten und Ladensachen sind gemeinsam. Geteiltaufgaben gibt es in zwei Formen, der normalen Aufgabe und dem fehlenden Faktor, die als dieselbe Aufgabe zählen.
  - Startbildschirm: Sobald das erste Teilen offen ist, steht der Umschalter Mal/Geteilt oben und die Antwortart rückt neben die Knöpfe Alle und Keine, in denselben Farben und auf den Linien des Rasters, mit einem Schloss auf Kacheln, die noch zu sind; ein Tipp darauf sagt, was noch fehlt. Pro Profil erscheint einmal eine kurze Erklärung.
  - Aufgaben haben jetzt gezeichnete Zeichen (Inline-SVG, ohne Filter) und ein Antwortkästchen, das auch zeigt, was du tippst und ob es richtig war.
  - Die Übersicht hat einen Reiter pro Aufgabenart, und der Endbildschirm zeigt, wenn sich ein neues Teilen geöffnet hat.
  - Drei Meisterbildschirme statt einem: Einmaleins, Teilen und beides zusammen. Das Profil zeigt die Pokale. Prestige gibt es nach dem letzten Bildschirm und fängt beide Arten neu an; beim Rückgängigmachen kommt beides zurück.
  - Das Rundenprotokoll speichert die Aufgabenart.
  - Die Beschriftungen in den kleinen Knöpfen auf dem Startbildschirm sitzen genau in der Mitte.
  - Der Sternenhintergrund besteht jetzt aus einzelnen kleinen Teilchen, die jeweils auf einer eigenen gebogenen Bahn schweben, statt aus einem wiederholten Muster im Seitenhintergrund.
  - Jedes Teilchen ist eine kleine Ebene, die nur transform, translate und opacity animiert, es wird also nichts neu gezeichnet. Im Ruhigen Modus und bei reduzierter Bewegung stehen sie still.
  - Der Punkteladen hat neue Musik: ein pfeifender Ladenbesitzer mit Ukulele und Kontrabass. Die Saiten nutzen dasselbe Saitenmodell wie die Gitarre, das Pfeifen läuft über Oszillatoren, und Spielzeugklavier, Glöckchen und Schlagwerk werden in ruhigen Momenten als Audiopuffer berechnet.
  - Die Musik-Engine kann jetzt längere Stücke spielen, die als Notentext geschrieben sind, mit eigenem Aufbau, Swing und einem kleinen gemeinsamen Raumhall. Die Weihnachts- und Einhornklänge folgen den Akkorden des Teils, der gerade spielt.
  - Weihnachtsdesign: Jede Schneeflocke fällt jetzt mit einer gleichbleibenden Geschwindigkeit. Fallen und Schwanken sind zwei getrennte Animationen, und nahe Flocken fallen weiterhin schneller als ferne.
  - Auch andere langsam schwebende Verzierungen bewegen sich mit gleichbleibender Geschwindigkeit.
  - Die vier Stücke während einer Runde, die Musik bei den Päckchen und die des Nachtmarkts haben dieselben Melodien und Akkorde, aber neue Instrumente. Trommeln, Taikos, Saiten und Synthesizertöne werden einmal in ruhigen Momenten als Audiobuffer berechnet, statt für jede Note aus Oszillatoren aufgebaut zu werden.
  - Diese Stücke sind jetzt in Stereo, mit einem kleinen Raumhall und einem Echo, das von links nach rechts wandert, und die Besetzung wechselt bei jeder zweiten Wiederholung. Die Melodie liegt etwas über dem Schlagwerk, während die Kickdrum ihren Pegel behält. Die Musik im Menü und im Laden ist unverändert.
- **v98**
  - Jede Boosterkarte hat jetzt eine eigene gezeichnete Szene hinter dem Symbol. Die Bilder sind flache Inline-SVGs, im Code aufgebaut, in ruhigen Momenten auf dem Startbildschirm in Blob-Bilder umgewandelt und über ein einziges Stylesheet geteilt, es wird also nichts aus dem Netz geladen.
  - Neuer Kartenaufbau: oben ein Bild, darunter ein Namensschild und auf der Naht ein Edelstein. Rahmen, Edelstein und Beschriftung folgen der Seltenheit. Die große Karte bewegt sich sanft, nur mit Transforms. Die Kartenrückseite hat ein neues Design, und Karten, die du noch nicht gefunden hast, zeigen einen schwachen Umriss ihrer Szene.
  - Leere Plätze und Karten sind beim Öffnen eines Päckchens gleich hoch, sodass nichts springt.
  - Schmale und niedrige Handys: Lange Kartennamen, das Guthaben im Laden, die Kopfzeile des Startbildschirms, der Spielername und die Beschriftungen auf dem Endbildschirm werden nicht mehr abgeschnitten, und die Heatmap in der Zusammenfassung behält ihre Größe und lässt sich bei Bedarf scrollen.
  - Lesbare Textfarben im hellen Design für Fenster, die Zusammenfassung, die Details der Heatmap, den Laden und die Meisterkarte.
  - Neue Animationen während einer Runde: ein Effekt, wenn du einen Endgegner oder eine scharfe Aufgabe löst, ein Funke, der zum Geschenkzähler reist, eine Welle, wenn eine Serie wächst, und gewählte Karten, die zur Aufgabenkarte fliegen.
  - Neue Animationen im Punkteladen, auf dem Nachtmarkt und im Profil: eigene Auftritte, Münzen und Gegenstände, die beim Kauf reisen, und ein Avatar, der sich zwischen den Bildschirmen mitbewegt.
  - Große Boosterkarten haben bewegte Details in ihrer Szene, und der Edelstein springt auf, wenn eine Karte umgedreht wird.
  - Alle neuen Bewegungen nutzen Transforms und Opacity in einer eigenen Ebene, räumen sich selbst auf und bleiben im Ruhigen Modus aus.
  - Neuer Trommelklang, wenn ein Endgegner erscheint. Jeder Schlag wird einmal als Audiobuffer aus den Schwingungen eines runden Trommelfells berechnet, mit eigener Ausklingzeit pro Oberton, einem kurzen Abfall der Tonhöhe und einem eigenen Stockanschlag. Vier kurze Rhythmen wechseln sich ab. Das ersetzt die gestapelten Oszillatoren und die lange Rauschschicht, die die Schläge ineinander verschwimmen ließen.
  - Punkteladen: neue Helden, Rahmen, Auren, Accessoires, Namensstile und Knopfdesigns. Ein Held ist als SVG gezeichnet statt als Emoji. Neue Profile beginnen mit einer kleineren Auswahl an Helden; die anderen sind in den Laden umgezogen, und bestehende Profile behalten ihren gewählten Helden.

## 2026-12-21

- **v97**
  - Jede beendete, abgebrochene oder Bonusrunde schreibt jetzt einen kurzen Eintrag in ein lokales Rundenprotokoll im Speicher des Profils (nur die letzten Runden). Es bleibt auf dem Gerät und ist in der Sicherungsdatei enthalten.

- **v96**
  - Die Boosterkarten-Sammlung zeigt jetzt zuerst die Karten, die du besitzt, nach Seltenheit sortiert, und danach den Rest.
  - Die Meldungen unten auf dem Endbildschirm der Bonusrunde stehen jetzt zentriert untereinander.
  - Eine Leerzeile trennt jetzt die Karten, die du besitzt, vom Rest, und die beiden Meldungen der Bonusrunde.

## 2026-12-20

- **v95**
  - Balance angepasst.

- **v94**
  - Interne Verbesserungen hinter den Kulissen.
  - Weiterer interner Feinschliff.
  - Kurzen farbigen Rand beim Start behoben: ein Button-Stil hatte denselben Klassennamen wie eine Zustandsklasse des Startbildschirms, und drei Keyframe-Animationen hießen genauso wie die Animationen des Startbildschirms. Beide haben jetzt eigene Namen.

## 2026-12-18

- **v93**
  - Interne Vorbereitungen für ein kommendes Update.
  - Die Abschnitte des Schatztruhen-Rings auf der Aufgabenkarte haben dunklere Farben, sodass leere und gefüllte Abschnitte bei jedem Aussehen der Aufgabenkarte gut zu sehen sind.

- **v92**
  - Eine scharfe Aufgabe spielt jetzt eine kurze Falseta auf einer spanischen Gitarre statt Kastagnetten: einen schnellen Lauf in der phrygischen Tonleiter, der auf einem E-Akkord landet. Die Gitarre wird im Code mit Karplus-Strong-Saiten erzeugt (ein Rauschimpuls, der in einer gestimmten Verzögerungsleitung mit fraktionalem Allpass kreist), pro Tonhöhe einmal in einen AudioBuffer gerechnet und durch Peaking-Filter geschickt, die einen hölzernen Korpus nachahmen. Die Saiten werden in ruhigen Momenten vorbereitet, sobald Ton freigegeben ist, sodass im Moment, in dem die Aufgabe erscheint, nichts berechnet wird. Die Lautstärke wurde in einem Offline-Rendering an den alten Klang angeglichen, und die Musik wird etwas länger abgesenkt, um Platz für den Schlussakkord zu machen.
  - Scharfe Aufgaben wechseln zwischen vier Gitarrenphrasen ab: der Falseta, einem Rasgueado auf E, der andalusischen Kadenz und einem Mariachi-Schluss mit Vihuela und Guitarrón, und dieselbe Phrase erklingt nie zweimal hintereinander. Jede Phrase hat ihren eigenen Pegel, angeglichen in einem Offline-Rendering. Saiten, die früh abgedämpft werden, werden als kurze Buffer gespeichert, sodass die vorbereiteten Saiten wenig Speicher brauchen.
  - In der Heatmap bekommen Aufgaben, die als scharf gelten, einen dünnen roten Strich unten in ihrem Feld, gezeichnet mit einem CSS-Pseudo-Element und dunkler auf roten Feldern, damit er sichtbar bleibt. Endgegner behalten ihren goldenen Rand, und ihr Drache steht jetzt mittig unter der Zahl, an derselben Stelle wie der scharfe Strich, mit Abstand zum goldenen Rand.
  - Das Fenster Neu in der App hat einen Punkt für diese Version.

- **v91**
  - Der Streifen unter dem Fortschrittsbalken ist weg. Der Zähler für Schatztruhen, der dort stand, ist jetzt ein rundes Abzeichen unten rechts auf der Aufgabenkarte, gegenüber den Abzeichen der Boosterkarten und im selben dezenten Stil: Ein Ring aus Stücken um ein Geschenk füllt sich mit jeder richtigen Antwort, das Geschenk springt auf, wenn eine Schatztruhe verdient ist, und der Ring beginnt wieder leer, sobald die Schatztruhe aufgeht. Der Ring ist ein Inline-SVG mit einem gestrichelten Kreis pro Stück (pathLength hält die Berechnung der Striche einfach), gefärbt mit den eigenen Farben der Aufgabenkarte über ihre CSS Custom Properties, sodass er der Serie, scharfen Aufgaben und dem Endgegner folgt. Die Aufgabenkarte hält jetzt immer etwas Platz unter sich frei, wie schon in Runden mit Boosterkarten.
  - Das aktive Nachtmarkt-Item steht immer als Siegel auf der Aufgabenkarte, nicht nur Items mit einem Abzug am Rundenende, und das kleine Symbol im Streifen ist weg. Nur Items mit einem Abzug am Rundenende können zerbrechen. Das Siegel springt auf, wenn sein Item XP bringt oder kostet, was vorher das Symbol im Streifen tat.
  - Das Fenster Neu in der App hat Punkte für diese Version; der Punkt zum Siegel erscheint nur, wenn der Nachtmarkt offen ist.
  - Die Abzeichen der Boosterkarten auf der Aufgabenkarte haben dieselbe Größe, Schriftgröße und Schriftstärke wie das Siegel vom Nachtmarkt, sodass Ober- und Unterkante der Karte zusammenpassen.
  - Die Aufgabenkarte hält etwas mehr Platz über sich frei, sodass das Siegel nicht mehr über den Fortschrittsbalken ragt, seit der Streifen dazwischen weg ist.

## 2026-12-17

- **v90**
  - Der Knopf für neue Päckchen auf dem Endbildschirm einer Runde öffnet das Päckchen sofort, über dem Booster-Bildschirm, statt nur die Sammlung zu zeigen. Das Päckchen schließen oder die Zurück-Taste lässt dich auf dem Booster-Bildschirm.
  - Bonusrunde: der Live-Zähler der richtigen Aufgaben und die XP-Zeile sind weg, sodass nur die Uhr und die Aufgabe zu sehen sind und der Stand bis zur Endauszählung verborgen bleibt. Partikel, die zur XP-Zeile flogen, sind durch ein paar Funken bei der Antwort ersetzt. Der Endbildschirm der Bonusrunde sagt beim Zählen, dass die Zeit um ist, und die Überschrift mit dem Urteil erscheint erst beim Schlusstreffer.
  - Endbildschirm einer Runde: Die Überschrift zeigt beim Zusammenzählen den neutralen Text, dass die Runde geschafft ist, und wechselt beim Höhepunkt (oder beim Überspringen) zum Urteil, damit eine perfekte Runde nicht schon vor der Summe verraten wird.
  - Jede beendete schlaue Runde addiert einen festen Bonus für die schlaue Runde zur Rundensumme, mit einer eigenen Zeile auf dem Endbildschirm. Wie die anderen Rundenboni zählt er vor dem Zeitbonus und der Boosterkarte, die die ganze Runde erhöht.
  - Das Fenster Neu in der App hat Punkte für diese Version; der Punkt zur Bonusrunde erscheint nur bei Spielern, die schon eine Bonusrunde verdient haben.
  - Nachtmarkt-Items stehen auf jedem Handy in der optischen Mitte ihres Kreises. Jede Marke liefert eine eigene Emoji-Schrift mit anderen Maßen, deshalb wird die Verschiebung auf dem Gerät selbst gemessen: Jedes Symbol wird einmal auf ein Canvas gezeichnet, um zu sehen, wo die Tinte relativ zur Grundlinie liegt, die Lage der Grundlinie in einer Zeile wird aus dem gerundeten Ascent und Descent der ersten Schrift abgeleitet, so wie der Browser sie setzt, und das Symbol wird mit einer CSS-Transformation verschoben. Die Messungen werden gespeichert und vorab in ruhigen Momenten (Idle-Callbacks) gemacht, ein Symbol nach dem anderen. Dasselbe gilt für das Item auf dem Siegel der Aufgabenkarte.

## 2026-12-15

- **v89**
  - Die Päckchen-Sammlung und die Kartenauswahl vor einer Runde zeigen Boosterkarten beide von der seltensten bis zur häufigsten, aus einer gemeinsamen sortierten Liste, sodass die Reihenfolge auf beiden Bildschirmen gleich ist. Karten derselben Seltenheit behalten ihre feste Reihenfolge.
  - Während einer Runde erscheint jede eingesetzte Boosterkarte als dezentes Abzeichen am unteren Rand der Aufgabenkarte, gefüllt mit der eigenen Farbe der Aufgabenkarte an dieser Stelle über CSS-Variablen, sodass die Abzeichen der Serie, scharfen Aufgaben und dem Endgegner folgen. Jedes Kartensymbol liegt auf einer dunklen Münze im Farbton seiner Seltenheit, sodass es auf jeder Kartenfarbe lesbar bleibt. Sie stehen nebeneinander wie das Nachtmarkt-Siegel oben, haben aber eigene Bewegungen: ein Abzeichen dreht sich wie eine Karte herein, und immer wenn eine Karte XP einbringt, springt ihr Emblem mit einem Ring in der Farbe ihrer Seltenheit auf, während der schwebende Text die Symbole der Karten zeigt, die etwas eingebracht haben. Karten, die aufgebraucht werden oder verloren gehen können, ändern sich sofort: ein verbrauchter Schild wirbelt mit einer kleinen Schockwelle davon, eine verlorene perfekte Runde wird grau, die Karte für die ersten Antworten zählt herunter, und ein Abzeichen dreht sich weg, sobald es nichts mehr einbringen kann. Die Abzeichen ersetzen die Boosterkarten-Symbole in der oberen Leiste, die entfernt wurden. Bei mehr als einem Abzeichen sind nur die Embleme zu sehen. In einer Runde mit Karten behält die Aufgabenkarte die ganze Runde etwas mehr Platz darunter, sodass die Abzeichen das Antwortfeld nie berühren und die Tastatur nicht springt. Einfache CSS-Animationen auf transform und opacity, die einmal laufen, keine endlosen.
  - Schwebende Texte von Boosterkarten und Nachtmarkt-Items bleiben länger sichtbar als normale XP-Texte und verblassen erst am Ende. Der Text, dass deine Serie gerettet ist, erscheint neben den Abzeichen oder über der Aufgabenkarte, wenn daneben kein Platz ist, und XP-Texte von Karten bleiben rechts davon.
  - Die Seltenheit gewöhnlich ist grün statt grau auf Boosterkarten, den Münzen der Abzeichen, der Schockwelle beim Aufdecken und gewöhnlichen Items im Punkteladen. Kartensymbole auf den Münzen der Abzeichen sitzen in der Mitte ihrer sichtbaren Form statt ihres Schriftfelds: beim ersten Erscheinen eines Symbols liefert eine unsichtbare Kopie des Abzeichens die echte Lage der Münze und der Grundlinie des Textes, und eine kleine Canvas in derselben Schrift zeigt, wo die Pixel des Symbols relativ zu dieser Grundlinie liegen. Der Unterschied wird pro Symbol eine kleine CSS-Verschiebung (translate), gemessen mit der Emoji-Schrift des Geräts selbst und für den Rest der Sitzung gespeichert.

## 2026-12-14

- **v88**
  - Der Android-Zurück-Knopf geht pro Druck eine Ebene nach oben: tiefere Menüs führen zurück zur Profilseite, die Profilseite zur Reihenauswahl, die Reihenauswahl zur Profilauswahl, und auf der Profilauswahl schließt er die App. Die Profilauswahl schließt zuerst ihr eigenes Formular, die Löschbestätigung oder den Verwaltungsmodus.
  - Verlaufseinträge für den Zurück-Knopf werden nur direkt nach einem Tippen oder Tastendruck hinzugefügt und nicht mehr im popstate-Handler erneut angelegt. Chrome überspringt Einträge, die eine Seite ohne User Activation hinzufügt, und berücksichtigt ein früheres Tippen nach einer Zurück-Navigation nicht mehr, wodurch ein zweiter Druck auf Zurück ohne Tippen dazwischen die App schloss. Ein Vorrat an Einträgen wird bei jedem Tippen aufgefüllt und zurückgespult, sobald die Profilauswahl erreicht ist.
  - Weihnachtsthema: Schneehauben auf Karten und Knöpfen sind im Verhältnis zum Eckenradius jedes Elements eingerückt, sodass ihre Enden auf den abgerundeten Ecken liegen, statt darüber zu schweben.
  - Weihnachtsthema: scrollende Listen bekommen unten zusätzlichen Abstand, sodass ihre letzte Kachel (etwa Datenschutz in den Einstellungen) über die Schneewehe scrollen kann.
  - Weihnachtsthema: die Geste für die kleine Überraschung im Schnee auf dem Willkommensbildschirm hat eine größere Tippfläche.
  - Weihnachtsthema: ein größerer, freundlicherer Schneemann steht jetzt immer im Schnee auf dem Willkommensbildschirm und blinzelt ab und zu. Jedes Tippen spielt die nächste einer Reihe kurzer Zeichentrickanimationen mit Klang, gebaut mit der Web Animations API auf getrennten SVG-Gruppen (nur transform und opacity, keine endlosen Animationen) und den vorhandenen synthetisierten Klangeffekten. Der Schneemann liegt unter der App-Ebene, daher prüft der vorhandene Pointer-Handler selbst, ob er getroffen wird; er verschwindet, solange ein neues Profil angelegt wird, und Ruhiger Modus sowie reduzierte Bewegung spielen nur den Klang. Die Schneewehe auf dem Willkommensbildschirm ist höher, und die Schneemänner stehen darin.
  - Nachtmarkt: vor dem Countdown bis zu den neuen Waren steht kein Mondsymbol mehr.
- **v87**
  - Die Seitenhöhe folgt dem sichtbaren Teil des Bildschirms (Visual Viewport), statt sich nur auf die dynamische Viewport-Einheit zu verlassen. Sie wird bei jeder Größenänderung, beim Zurückkehren in den Vordergrund und kurz nach dem Start neu gemessen, sodass eine spät erscheinende Statusleiste die unteren Knöpfe nicht mehr aus dem Bild schiebt. Ist der sichtbare Bereich kleiner als das Fenster, das der Browser meldet, bleiben auch Fenster darin.
- **v86**
  - Für eine Runde gewählte Boosterkarten werden beim Start der Runde aus der Sammlung genommen statt am Ende, sodass man sie beim Abbrechen nicht mehr für die nächste Runde behält.
  - Wer eine Runde abbricht, nachdem das Siegel vom Nachtmarkt gebrochen ist, bekommt die Endstrafe des Siegels auf die bis dahin in der Runde verdienten XP, genau wie beim Zuendespielen.
  - Der Schließen-Knopf einer normalen Runde verlangt ein zweites Tippen, bevor die Runde endet, wie in der Bonusrunde. Die Android-Zurück-Taste funktioniert genauso und zeigt einen kurzen Hinweis. Eine laufende Antwortverzögerung öffnet nach dem Abbrechen nicht mehr die nächste Aufgabe oder die Rundenübersicht.
  - Die Rundenuhr pausiert, solange die App nicht sichtbar ist (ein Anruf, der Bildschirm geht aus), sodass Zeitbonus und Zeit pro Aufgabe nur die Zeit in der App zählen.
  - Der Service Worker fragt beim Aktualisieren seines Caches im Hintergrund beim Server nach, am HTTP-Cache des Browsers vorbei, und läuft weiter, bis die neuen Dateien gespeichert sind. Ein Update erscheint jetzt beim nächsten Start statt womöglich einen Start später. Wird offline eine unbekannte Seite geöffnet, erscheint stattdessen die App.
  - Beim Löschen eines Profils werden alle Speicherschlüssel mit dem Präfix dieses Profils entfernt, auch Schlüssel, die in späteren Versionen dazukommen.
  - Die App bittet den Browser um dauerhaften Speicher, sobald ein Profil gewählt ist, damit der Fortschritt nicht gelöscht wird, wenn der Speicher des Geräts knapp wird.
  - Sicherungen können alle Profile in einer Datei enthalten (eine neue Version des Dateiformats neben der für ein einzelnes Profil). Bei mehr als einem Profil bietet die Sicherungskarte die Wahl zwischen dem aktuellen Profil und allen Profilen. Beim Zurückholen einer solchen Datei wird jedes Profil wie eine Sicherung eines einzelnen Profils behandelt: gleiche ID oder gleicher Name wird ersetzt, der Rest kommt dazu.
  - Der Willkommensbildschirm hat einen Knopf, um direkt eine Sicherung zurückzuholen, für ein neues Handy oder eine neu installierte App.
  - Ein kurzes Fenster „Neu in der App“ in der Sprache der App, einmal pro Profil nach einem Update, mit nur den Punkten, die für dieses Profil gelten. Neue Profile überspringen es. Sein Symbol springt einmal herein und wiederholt sich nicht.
  - Stilregeln und Animationen, die kein Bildschirm mehr nutzt, sind entfernt.
  - Das Web-App-Manifest enthält App-Namen, Kurznamen und Beschreibung auch auf Englisch und Deutsch. Browser, die Manifest-Lokalisierung unterstützen, zeigen sie für diese Sprachen; andere behalten den niederländischen Namen.
  - Eine kleine jahreszeitliche Überraschung auf dem Startbildschirm rund um den Jahreswechsel, in allen drei Sprachen. Sie nutzt die vorhandenen Partikeleffekte und Klänge und endet, sobald man den Startbildschirm verlässt.
  - Eine kleine Überraschung im Schnee des Winterthemas auf dem Willkommensbildschirm. Sie erscheint nur nach einer bewussten Geste und bleibt, bis die App geschlossen wird.
  - Englische und deutsche Texte korrekturgelesen, mit klareren Formulierungen an einigen Stellen. Die Erklärung der Boosterkarten sagt jetzt in allen drei Sprachen, dass eingesetzte Karten aufgebraucht sind, sobald die Runde beginnt.
  - Die Änderungsliste gibt es jetzt auch auf Niederländisch und Deutsch. Die App zeigt die Datei in der gewählten Sprache und greift auf die englische zurück, wenn sie sich nicht laden lässt.
- **v85**
  - Leistung auf Mittelklasse-Handys: Endlose Animationen, die box-shadow, background-position, text-shadow oder drop-shadow-Filter veränderten, ließen den Browser in jedem Frame auf dem Hauptthread Stile neu berechnen und neu zeichnen. Sie sind durch Versionen ersetzt, die nur transform und opacity auf dem Compositor animieren.
  - Leuchten (das NEU-Abzeichen, neue und seltene Karten in der Sammlung, auf dem Bildschirm zum Öffnen von Päckchen und in der Kartenansicht) sind feste Schatten oder eine eigene Leuchtebene, deren Deckkraft pulsiert.
  - Der wandernde Glanz auf dem Titel des Profilbildschirms und auf den Titeln von Punkteladen und Nachtmarkt ist eine weiße Kopie des Textes unter einer wandernden weichen Maske; die Kopie bewegt sich in die Gegenrichtung, sodass die Buchstaben an ihrem Platz bleiben.
  - Der goldene Name auf legendären Karten fließt nicht mehr; der Glanz über die Karte bewegt sich weiterhin.
  - Der funkelnde Sternenhintergrund ist ein festes Sternenmuster im Seitenhintergrund plus ein paar kleine funkelnde Sterne, statt einer bildschirmfüllenden Ebene, die sich in jedem Frame änderte.
  - Die rotierenden Strahlen hinter dem Bildschirm zum Öffnen von Päckchen werden einmal auf ein Canvas gezeichnet, das sich dreht, statt einer sehr großen Ebene mit conic gradient.
  - Das Partikel-Canvas ist ausgeblendet, solange es leer ist, sodass der Compositor es überspringen kann.
  - Das Pulsieren des Startknopfs skaliert nur den Knopf, auf einer eigenen Ebene, und kommt so den animierten Farbfiltern gekaufter Knopffarben nicht mehr in die Quere.
  - Endlose Animationen, die weiterhin neu gezeichnet werden müssen (einige Namensstile, Auren und Heiligenscheine), laufen in Schritten mit reduzierter Bildrate, gesteuert von einem kleinen Treiber, der sie pausiert und ihre Zeit vorstellt.

## 2026-12-13

- **v84**
  - Ein Päckchen, das schon zusammengestellt, aber noch nicht ganz aufgedeckt ist, wird als offenes Päckchen mit denselben Karten aufbewahrt. Es geht also nicht mehr verloren, wenn man den Öffnen-Bildschirm mit der Zurück-Geste oder der Zurück-Taste verlässt oder die App mittendrin schließt. Seine Karten kommen in die Sammlung, sobald das Aufdecken fertig ist oder übersprungen wird.
  - Der Bildschirm zum Öffnen von Päckchen hat oben in der Ecke einen Zurück-Knopf, wie der Profilbildschirm.
  - Die Übersicht hat denselben Zurück-Knopf in ihrer Kopfzeile statt des großen Schließen-Knopfs unten, was mehr Platz für das Raster lässt.
  - Beim ersten Start der Menümusik beginnt sie mit einem sanften Intro ohne Kick und Snare: die Lautstärke schwillt an, ein Tiefpassfilter öffnet sich, das E-Piano spielt gebrochene Akkorde und ein Walking Bass führt in den ersten Takt der Schleife. Handys, die Ton erst nach dem ersten Tippen erlauben, starten das Intro bei diesem Tippen.
  - Der Zurück-Knopf auf dem Päckchen-Bildschirm bleibt bei eingeschaltetem Weihnachtsthema oben in der Ecke, durch einen spezifischeren Selektor als die Schneehauben-Regel des Themas.
- **v83**
  - Neues Weihnachtsthema mit eigenem Schalter in den Einstellungen. Es schaltet sich um die Feiertage herum von selbst ein; der Schalter hat für die laufende Saison Vorrang und wird bei den Anzeigeeinstellungen des Geräts gespeichert, außerhalb der Profile und der Sicherung.
  - Die indigofarbenen Oberflächenfarben sind jetzt CSS Custom Properties, benannt nach ihrem ursprünglichen Wert, sodass das normale Aussehen genau gleich bleibt. Das Thema tauscht sie gegen tiefe Grüntöne mit gleicher wahrgenommener Helligkeit. Farben für Seltenheit, Kosmetik, Nachtmarkt, Prestige und Serien bleiben unverändert.
  - Dekorationen sind eigene Ebenen, die nur transform und opacity animieren: eine Lichterkette, die im Takt der gerade laufenden Musik mitläuft, fallender Schnee in einigen gruppierten Ebenen, und Schneehauben auf Karten und Knöpfen sowie eine Schneewehe, die langsam wachsen, solange die App offen ist. Während einer Runde bleibt der Schnee hinter den Knöpfen, und die Beschriftungen am oberen Rand der Aufgabenkarte bleiben über ihrer Schneehaube; die Bonusrunde hat keinen fallenden Schnee, und Ruhiger Modus sowie reduzierte Bewegung zeigen eine stillstehende Version.
  - Das Logo trägt eine Weihnachtsmütze (auch auf dem Intro-Bildschirm), die XP-Leisten werden rot, ausgewählte Reihen wechseln zwischen Rot und Grün, der Punkteladen wird zum Weihnachtsmarkt mit gestreifter Markise, und an einigen Knöpfen und Karten hängen Zuckerstangen.
  - Die Musik-Engine fügt Weihnachtsglocken hinzu, die Takt und Akkorden jedes Stücks folgen: Schlittenglocken, synthetisiert als Riemen mit kleinen Glöckchen, der von rasselnden Kügelchen geschüttelt wird (einmal berechnet, wenn das Gerät nichts zu tun hat, danach nur abgespielt), ein Glockenspiel mit dem Klang eines angeschlagenen Metallstabs, eine Röhrenglocke am Anfang jeder Schleife und in jeder zweiten Schleife der Anfang von Jingle Bells auf den Akkordtönen des Stücks. Beim Einschalten des Themas erklingt die Phrase „jingle all the way“.
- **v82**
  - Der Soundeffekt für Endgegner ist jetzt ein Kriegstrommel-Muster ohne feste Tonhöhe, sodass er zu jeder Tonart der Musik passt: tiefe Trommelschläge mit einem Fellklatschen und einem tiefen Grollen, dazu kurze Randschläge, gebaut mit neuen Hilfsfunktionen für Trommeln.
  - Die Schläge der Kriegstrommel sind nach einem Vergleich mit Referenzaufnahmen neu abgestimmt: die meiste Energie liegt jetzt in dem Bereich, den ein Handylautsprecher wiedergeben kann, mit stärkerem Fellklatschen und mehr Körper, einem schnellen Tonhöhenabfall beim Aufprall und einer zweiten Trommel ein paar Millisekunden später; der Rhythmus folgt einem schwereren Muster.
  - Das Endgegner-Muster ist voller und wie ein Taiko-Ensemble aufgebaut: eine kleine hohe Trommel hält einen wachsenden Grundrhythmus in Sechzehnteln, während die große Trommel volle Schläge, schnelle Doppelschläge und Randschläge bis zu einem verdoppelten Schlussschlag spielt. Die große Trommel ist tiefer gestimmt, klingt länger nach und hat ein weicheres Fellklatschen, und das ganze Muster läuft in einem langsameren Tempo.
  - Der Soundeffekt für scharfe Aufgaben ist jetzt ein Kastagnettenwirbel mit zwei Akzenten vor dem kurzen Gitarrenanschlag, gebaut aus sehr kurzen Holzklicks statt des anhaltenden Shaker-Rauschens.
  - Die Karte für scharfe Aufgaben fällt mehr auf: ein wärmerer Verlauf, ein roter Rand mit festem Leuchten und zwei Chilis als Wasserzeichen. Beim Erscheinen springen die Chilis herein und die Beschriftung wackelt einmal, mit einmaligen transform-Animationen; Ruhiger Modus und reduzierte Bewegung zeigen die stillstehende Karte.
- **v81**
  - Balance: Die Tabelle mit dem Zeitbonus pro Runde hat niedrigere Multiplikatoren, vor allem in den schnellsten Stufen, sodass die Schritte zwischen den Stufen kleiner sind. Schnellere Runden bringen weiterhin mehr. Die Zeitbonus-Karten bauen auf den neuen Werten auf, und dieselben Stufen werden in der Rundenübersicht hervorgehoben.
- **v79**
  - Die Beschriftung auf der Aufgabenkarte für eine scharfe Aufgabe zeigt ein kurzes Wort statt zwei.
  - Der Endgegner-Soundeffekt ist voller und lauter: ein doppelter Trommelschlag, ein ansteigendes Knurren, ein tiefer Bläserstoß und die zwei Glocken, mit einer tieferen Absenkung der Musik.
  - Neuer Soundeffekt, wenn eine scharfe Aufgabe erscheint: ein schneller Shaker-Rhythmus und danach ein kurzer, spanisch klingender Gitarrenanschlag, gebaut aus gefiltertem Rauschen und gezupften Oszillatoren.
  - Die deutsche Bezeichnung für scharfe Aufgaben folgt dem Chili-Thema in der Beschriftung, den Felddetails, der Rundenübersicht und dem Itemtext. Englische und deutsche Kartentexte nennen jetzt scharfe Aufgaben und Endgegner, wie die niederländischen Karten.
- **v78**
  - Der Glanz auf besonderen Ladenkarten und Angeboten auf dem Nachtmarkt bewegt sich mit einem transform auf dem Compositor statt einer animierten background-position. Er macht jetzt einen sauberen Durchgang pro Zyklus, statt mitten auf der Karte stehen zu bleiben.
  - Das Flackern um die Symbole der Nachtmarkt-Items ist ein festes Leuchten auf einer eigenen Ebene, die nur opacity animiert, statt eines animierten box-shadow.
  - Ruhiger Modus stoppt jetzt auch den Glanz auf dem kleinen Päckchen und das pulsierende Leuchten am Öffnen-Knopf im Booster-Bildschirm.
  - Die Einstellung „Bewegung reduzieren“ des Handys schaltet jetzt jede stillstehende Version des Ruhigen Modus ein, sodass der Booster-Knopf auf dem Reihen-Bildschirm dort nicht mehr wackelt.
  - XP in der Kopfzeile des Reihen-Bildschirms, in der oberen Leiste der Runde und in den schwebenden XP-Zahlen verwenden dasselbe Tausendertrennzeichen wie der Rest der App.
  - Der Titel des Nachtmarkts nutzt auf schmalen Bildschirmen eine etwas kleinere Schrift, sodass sein letzter Buchstabe neben einem großen Guthaben nicht mehr abgeschnitten wird.
  - Formulierungen: die niederländische Überschrift der Sammlung auf dem Nachtmarkt passt zu ihrem Reiter, eine niederländische Itembeschreibung verwendet den Begriff für scharfe Aufgaben, und einige deutsche und englische Texte wurden in Grammatik und Einheitlichkeit korrigiert.
  - Niederländische Karten- und Itemtexte, die für scharfe Aufgaben und Endgegner gelten, nennen jetzt beide statt eines allgemeinen Begriffs für schwere Aufgaben.
  - Der rotierende Rand der höchsten Ladenstufe ist eine eigene Ebene, die sich mit einem transform auf dem Compositor dreht, statt eines conic gradient, der von einer animierten, registrierten Custom Property angetrieben wird.
  - Das pulsierende Leuchten um besondere Karten in der Päckchen-Sammlung nutzt einen filter drop-shadow statt eines animierten box-shadow, und der Glanz auf diesen Karten bewegt sich mit einem transform auf dem Compositor statt einer animierten background-position.
- **v77**
  - Der Satz über scharfe Aufgaben und Endgegner in den Details eines Heatmap-Felds nutzt den normalen Detailtextstil statt fettem, farbigem Text.
  - Der Knopf zum Löschen der Statistik zeigt die Halte-Anweisung, solange er gehalten wird, und sonst seine normale Beschriftung.
  - Englische Formulierung: tricky sums heißen jetzt spicy sums.
- **v76**
  - Der Knopf in der Heatmap, der die Statistik löscht, muss jetzt gedrückt gehalten werden, bevor die Bestätigung erscheint, wie der Prestige-Knopf. Beim Halten wächst eine rote Füllung mit transform, mit einem leisen Tick und einer Vibration pro Sekunde; zu frühes Loslassen setzt sie zurück und zeigt kurz einen Hinweis auf dem Knopf. Ein schnelles oder versehentliches Tippen öffnet die Bestätigung nicht mehr; sie ist danach weiterhin nötig.
  - Die Details eines Heatmap-Felds erklären scharfe Aufgaben und Endgegner in einem kurzen, freundlichen Satz in der dritten Zeile, die meist leer war, statt mit einer Beschriftung in der Titelzeile.
- **v75**
  - Überall dieselbe Level-Pille: die obere Leiste der Runde, die Spielerkarten in der Profilauswahl und die Rundenübersicht nutzen jetzt dieselbe Pille wie der Reihen-Bildschirm, einschließlich der Prestige-Verzierung.
  - In der oberen Leiste der Runde werden die Verzierungen kleiner gezeichnet, damit sie in die Höhe der Leiste passen.
- **v74**
  - Scharfe Aufgaben und Endgegner sind jetzt erkennbar, solange die Aufgabe zu sehen ist: die Aufgabenkarte bekommt ein passendes Aussehen (eine warme Karte für scharfe Aufgaben, eine dunkle Drachenkarte für Endgegner) mit einer Beschriftung am oberen Rand, die den XP-Multiplikator zeigt. Die Beschriftung nutzt dieselbe Einteilung wie die XP für die Antwort. Die Themenkarte hat Vorrang vor den Serienfarben; Ruhiger Modus zeigt die Beschriftung ohne Einblendanimation.
  - Ein kurzer, tiefer Soundeffekt erklingt, wenn ein Endgegner erscheint: ein Trommelschlag, ein Knurren und zwei Glocken im Halbtonabstand, im Pegel an die anderen Effekte angeglichen.
  - Die Heatmap markiert Endgegner mit einem goldenen Ring und einem kleinen Symbol in der Ecke des Felds; scharfe Aufgaben und Endgegner werden mit ihrem Multiplikator in den Felddetails genannt.
  - Der Sicherungsexport enthält jetzt nur das aktuelle Profil: seine eigenen Speicherschlüssel plus seinen Eintrag aus der Profilliste, in einer neuen Version des Dateiformats. Beim Zurückholen einer solchen Datei wird nur das passende Profil auf dem Gerät ersetzt (gleiche ID, sonst gleicher Name) oder als neues Profil hinzugefügt; andere Profile und Geräteeinstellungen bleiben unberührt. Ältere Sicherungen mit allen Profilen lassen sich weiterhin wie bisher zurückholen.
  - Der Erklärtext auf der Sicherungskarte ist entfernt; die Bestätigung beim Zurückholen erklärt, was passieren wird.
- **v73**
  - Eine laufende Bonusrunde wird während des Spielens im lokalen Speicher gesichert (bei jeder Antwort, jede Sekunde, bei Pause und wenn die Seite ausgeblendet wird). Nach einem Absturz oder einer geschlossenen App bietet der Startbildschirm an, sie mit gleichem Punktestand und gleicher Restzeit fortzusetzen, pausiert, bis der Spieler weitermacht; die Bonusmusik startet dann an der passenden Stelle.
  - Die rotierenden Strahlen hinter der Bonusrunde werden pro Phase einmal auf ein kleines Canvas gezeichnet, das der Compositor nur hochskaliert, statt dreier conic-gradient-Ebenen in voller Auflösung. Das spart Grafikspeicher in der Bonusrunde, was helfen kann, wenn das Handy mitten in der Runde seine Bildwiederholrate ändert. Die Strahlen werden neu gezeichnet, wenn der Canvas-Kontext wiederhergestellt wird.
  - Das Pausenfenster der Bonusrunde erscheint wieder: die Pausenregel fror seine Einblendanimation im ersten, unsichtbaren Frame ein, sodass die Rückkehr in die App mitten in der Runde nur einen abgedunkelten Bildschirm zeigte.
- **v72**
  - Prestige-Abzeichen: der kleine Stern auf den ersten beiden Stufen ist weg, das Band sitzt mittig unter dem Abzeichen, und die funkelnden Sterne auf der höchsten Stufe sind entfernt.
  - Jeder Prestige-Rand bekommt einen sanften Lichtstreifen, der über den Ring gleitet: eine Ebene in der Größe des Rands, auf den Ring maskiert, mit transform bewegt.
  - Der Regenbogenrand auf der höchsten Stufe dreht sich jetzt: ein rotierender conic gradient unter derselben Maske. Ruhiger Modus und reduzierte Bewegung zeigen ihn stillstehend.
  - Balance: Inhalt der Päckchen für Spieler, die Prestige erreicht haben.
- **v71**
  - Längerer Aufbau auf dem Meister-Bildschirm: ein tiefes Grollen mit einem Herzschlag im Dunkeln, Felder, die nacheinander immer schneller und lauter aufleuchten, während sich ein Zähler füllt, eine Aufladephase mit Riser, zitternden Feldern und wachsenden Erschütterungen, dann ein kurzes Einatmen, bei dem alles nach innen gezogen wird, vor dem Einschlag.
  - Neue Soundeffekte für Grollen, Riser, Einatmen und Einschlag, gebaut aus anschwellenden Oszillatoren und geloopt gefiltertem Rauschen; die Musik wird während des Aufbaus leiser und kehrt beim Einschlag zurück. Überspringen der Animation stoppt die geplanten Klänge und stellt die Musik wieder her.
  - Das Aufladeleuchten auf den Feldern animiert jetzt opacity auf einem Pseudo-Element statt box-shadow; Zähler und Leuchten nutzen nur transform und opacity.
  - Kleine Überschrift und Hinweistext vom Meister-Bildschirm entfernt.

## 2026-12-12

- **v70**
  - Neue Art von Endstrafe für Nachtmarkt-Items: der erste Fehler markiert die Runde, und am Ende der Runde wird ein Anteil der Gesamt-XP dieser Runde (nach dem Zeitbonus) abgezogen. Nur XP aus der Runde selbst können verloren gehen; Level und XP von vor der Runde werden nie angetastet, sodass ein in der Runde erreichtes Level rückgängig gemacht werden kann.
  - Items, die feste oder steigende Strafen pro Fehler oder eine feste Gebühr nach jeder Runde nutzten, verwenden jetzt diese Endstrafe. Die Werte der Items sind insgesamt milder.
  - Ein Siegel-Abzeichen mit dem Namen des aktiven Items auf der Aufgabenkarte (spiegelbildlich zum Serien-Abzeichen) erinnert daran, dass die Runde XP kosten kann, ohne Beträge zu zeigen. Beim ersten Fehler bekommt es mit einem Ruck einen gezeichneten SVG-Riss und einen eigenen Soundeffekt und bleibt danach rot; das Ergebnis zeigt sich erst in der Rundenübersicht. Sein Leuchten animiert nur opacity auf einem Pseudo-Element; reduzierte Bewegung zeigt die stillstehenden Zustände.
  - Die Zeile mit der Nachtstrafe steht jetzt unten in der Rundenübersicht, unter dem Zeitbonus.
- **v69**
  - Größere Heatmap-Felder: die Kopfzeile und die Spalte mit den Reihennummern nutzen eine schmale feste Spur statt einer vollen Rasterspur, die verschachtelten Panelrahmen und doppelten Innenabstände in der Übersicht sind entfernt, und die Zahlen in den Feldern nutzen eine größere Schrift.
  - Der Hinweis „noch so oft richtig nötig“ steht jetzt in der Titelzeile des Detailfelds, das dadurch drei statt vier Zeilen reserviert.
  - Reihensterne auf den Kacheln des Startbildschirms haben die doppelte Schriftgröße, etwas kleiner auf niedrigen oder schmalen Bildschirmen.
- **v68**
  - Die Änderungsliste ist als Liste von Änderungen pro Version geschrieben und wird in der App als verschachtelte Listen angezeigt.
  - Der Eintrag „Was ist neu“ in den Einstellungen ist jetzt eine Zeile über die volle Breite, ausgerichtet an den anderen Zeilen der Einstellungen.
  - Sicherungsknöpfe haben kürzere Beschriftungen und bleiben in einer Reihe, mit engeren Abständen auf schmalen Bildschirmen.
  - Der Nachtmarkt ist in zwei Reiter aufgeteilt: den unveränderten Markt und eine Sammlung von Item-Karten, die man durch Tippen einschaltet, wie beim Auswählen von Karten für eine Runde; ein anderes Item zu wählen, tauscht sie.
  - Ein Info-Knopf auf jeder Karte öffnet eine vergrößerte Ansicht mit einem synthetisierten Windstoß, während der Tiefpassfilter der Musik kurz schließt und schwankt.
  - Das Profil zeigt den Nachtmarkt-Knopf und das aktive Item (Bild und Name) auf einer Kachel; die Schalter und die Anzahl aktiver Items sind weg.
  - Die vergrößerte Ansicht auf dem Nachtmarkt hält ihren Klang, solange sie offen ist: geloopte Windschichten mit langsamer Filter- und Lautstärkemodulation und ein LFO auf dem Tiefpassfilter der Musik; Schließen blendet beides aus und öffnet den Filter wieder.
  - Startbildschirm: Sterne und Tagesserie stehen unter dem Titel der Reihenauswahl, die Sternerklärung wurde eine dritte Pille neben Alle und Keine, und die Meldung „mindestens eine Reihe wählen“ behält ihren Platz, wenn sie ausgeblendet ist (`visibility` statt `display`), sodass die Knöpfe nicht mehr springen.
  - Das Detailfeld der Heatmap reserviert Platz für vier Zeilen, sodass die Übersicht nicht mehr springt, wenn die Zeile „noch so oft richtig nötig“ erscheint.
- **v67**
  - Flüssiger auf langsameren Handys, bei unveränderter Optik.
  - Das Effekt-Canvas stoppt seine Animation-Frame-Schleife, wenn nichts zu zeichnen ist, und wacht auf, wenn ein Effekt beginnt.
  - Der Glanz auf Fortschritts- und XP-Leisten bewegt sich als transform auf dem Compositor statt als animierte background-position.
  - Das Pulsieren des Startknopfs richtet sich nach dem Takt der Musik, statt in jedem Frame geprüft zu werden.
  - Ladentitel überspringen das Neuzeichnen, solange ihr Glanz außerhalb des Textes liegt.
  - Musiknoten werden weiter im Voraus auf einem langsameren Timer eingeplant, sodass kurze Hänger des Hauptthreads keine Lücken mehr verursachen; Noten, die über das alte Fenster hinaus eingereiht sind, werden gestrichen, wenn die Musik stoppt.
- **v66**
  - Ein kleiner Hilfe-Knopf neben der Reihenauswahl öffnet ein übersetztes Fenster, das erklärt, wie man Reihensterne verdient.
  - Verdiente Reihensterne werden jetzt pro Bereich in einem eigenen gespeicherten Datensatz geführt, sodass eine Aufgabe, die zurückfällt, nur ihre Heatmap-Farbe ändert und nie einen Stern wegnimmt. Statistik löschen oder neu anfangen setzt sie weiterhin zurück.
  - Die Einstellungen bekommen einen Knopf, der diese Änderungsliste in der App zeigt.
  - Die Datei mit der Änderungsliste wird vom Service Worker vorab zwischengespeichert und aus Markdown ohne die Datumsüberschriften dargestellt, sodass sie auch offline funktioniert.
- **v65**
  - Ein Antwortverlauf pro Aufgabe (ein kurzes gleitendes Fenster im Heatmap-Eintrag) bestimmt jetzt die Regel für „gekonnt“, die Heatmap-Farben und die schlaue Runde, sodass alte Fehler nicht mehr zählen, sobald eine Aufgabe wieder gut beantwortet wird.
  - Bestehende Einträge bekommen einen Verlauf, der aus ihren Summen geschätzt wird.
  - Normale Runden wählen Aufgaben aus den gewählten Reihen mit zusätzlichem Gewicht für frische Fehler und unbekannte Aufgaben, verteilen Wiederholungen und bringen eine falsch beantwortete Aufgabe ein paar Fragen später zurück.
- **v64**
  - Sicherung in den Einstellungen: alle Profile und ihr gespeicherter Fortschritt werden in eine JSON-Datei serialisiert (Download oder, wo verfügbar, über die Web Share API) und nach einer Prüfung aus einer Dateiauswahl zurückgeholt, sodass der Fortschritt auf ein anderes Handy oder in die Store-App umziehen kann.
- **v63**
  - Bonusrunde: Strahlen-, Leucht- und Kartenrand-Ebenen erben nicht mehr den animierten Farbtonübergang, die Strahlengröße wird wieder mit `hypot()` berechnet, und der Wechsel der Hintergrundfarbe erfolgt in Stufen, sodass der Compositor bei Phasenwechseln nicht mehr in jedem Frame bildschirmfüllende Ebenen neu zeichnet.
- **v62**
  - Effekt-Canvas: das Leeren läuft jetzt in Gerätepixeln mit zurückgesetzter Transformation, und die Skalierung wird in jedem Frame neu angewendet, auch nach einem Neuaufbau des Canvas, sodass fallende Münzen keine Spuren mehr hinterlassen.
- **v61**
  - Prestige-Modus: ein Prestige-Datensatz pro Profil (Anzahl, angesparte XP, bester Durchgang), archivierte Heatmaps und ein Rückgängig-Punkt für einen Schritt.
  - Das Guthaben wird aus Level-XP plus angesparten XP minus Ausgaben berechnet, und Prestige fügt Level-Ränder und exklusive Rahmen hinzu.
  - Neue Meisterkarte, aus Profildaten erstellt, zum Teilen.
- **v60**
  - Ladenrahmen und Leuchten: das Leuchten liegt auf einer eigenen Ebene, die nur opacity animiert (kein animierter `box-shadow` mehr), skaliert mit der Avatargröße und bleibt im Ruhigen Modus still in voller Stärke.

## 2026-12-11

- **v59**
  - Neue Regel für „gekonnt“ bei Aufgaben (gemeinsam für Heatmap und Reihensterne), mit einer Liste pro Profil, damit Aufgaben, die nach der alten Regel gekonnt waren, weiter zählen.
  - Die Details in der Heatmap zeigen, wie viele richtige Antworten noch nötig sind.
- **v58**
  - Sterne-Obergrenze pro Reihe, gespeichert pro Profil: nach jeder Runde kann nur die Reihe, die unter den geübten Reihen am weitesten zurückliegt, einen Stern bekommen.
  - Bestehende Profile werden aus ihren aktuellen Sternen eingerichtet.
- **v57**
  - Leistung auf älteren Handys: Effekte der Bonusrunde und beim Öffnen von Päckchen mit weniger Ebenen und compositor-freundlichen Animationen (`transform`/`opacity`) neu gezeichnet, gleiche Optik.
- **v56**
  - Kachel mit den Audio-Einstellungen verkleinert.
  - Das Profilbild öffnet sich in einer Ansicht in voller Größe.
  - Der Titel ist in einzelne Elemente pro Buchstabe aufgeteilt, jedes mit eigenem Verlauf, sodass Buchstaben Töne spielen und kleine Animationen machen können.
- **v55**
  - Tippen auf das Logo in der Kopfzeile spielt kurze Logo-Animationen über die Web Animations API auf einer eigenen Ebene, jede mit einem Soundeffekt, dessen Pegel durch Offline-Rendering abgestimmt ist.
- **v54**
  - Ruhiger Modus (`body.no-motion` und `prefers-reduced-motion`) bekommt stillstehende Versionen jeder bewegten Kosmetik, mit voller Farbe und vollem Leuchten.
- **v53**
  - Die Meisterfeier wird pro Profil als gesehen gespeichert, sodass sie einmal läuft, gefolgt von einem einmaligen Päckchen-Tipp.
  - Nachtmarkt-Items schließen sich gegenseitig aus, und Päckchen im Endspiel brauchen mehr XP.
- **v52**
  - Einmaliger Hinweis auf den Punkteladen, pro Profil gespeichert, und ein XP-Bonus für Runden, die komplett auf dem Zahlenfeld beantwortet wurden.
- **v51**
  - Inline-SVG-Flaggen auf den Sprachchips und eine Sprachauswahl auf dem Willkommensbildschirm, bevor es ein Profil gibt, vorausgewählt nach der Gerätesprache.
- **v50**
  - Internationalisierung: Wörterbücher für Niederländisch, Englisch und Deutsch mit Pluralformen und Zahlenformat pro Sprache; die Sprache kommt aus `navigator.languages` oder der gespeicherten Wahl.
  - Profile und Fortschritt sind sprachunabhängig.
  - Datenschutzseite übersetzt.
- **v49**
  - Die Animation des Schatztruhen-Bonus ist jetzt ein Geschenkkarton, der wackelt und aufgeht, statt eines rotierenden Symbolstreifens.
- **v48**
  - App-Symbole als randlose Quadrate neu erzeugt (maskable), sodass Launcher und Stores keine weißen Ecken zeigen.
- **v47**
  - Datenschutzhinweis in den Einstellungen und eine eigene Datenschutzseite für den Store-Eintrag.
- **v46**
  - Ein/Aus-Schalter für Audio entfernt.
  - Die Lautstärkeregler sind die einzige Steuerung, und null bedeutet stumm.
  - Gespeicherte „Aus“-Zustände werden in Lautstärke null umgewandelt.

## 2026-12-10

- **v45**
  - Animierte Custom Properties mit `@property` registriert, damit konische Ränder flüssig rotieren und Farbtöne der Bonusrunde weich übergehen.
  - Knopfglanz von `left` auf `transform` umgestellt (kein Layout pro Frame).
  - Doppelte `@keyframes` entfernt.
  - Formatierung von Punktestand und XP in der Übersicht korrigiert.
- **v44**
  - Niederländische Oberflächentexte vereinheitlicht: ein Name pro Bonus, Itemnamen nur am Anfang großgeschrieben, Rechtschreibfehler korrigiert.
- **v43**
  - Alle Toneinstellungen in einer Audio-Kachel zusammengefasst.
  - Das Menüstück läuft nicht mehr während der Runden, der Intro-Klang wurde darauf abgestimmt, ein Musikstück wurde entfernt, und gespeicherte Auswahlen für entfernte Stücke fallen auf den Mix zurück.
- **v42**
  - Intro-Klang synthetisiert, der der Logo-Animation folgt und an die Menümusik übergibt.
  - Eigene Verstärkung für die Menümusik mit eigenem, gespeichertem Regler.
  - Korrektur: Regler stellen nach einem Neustart wieder ihren gespeicherten Wert her.
- **v41**
  - Intro-Bildschirm: Logo-Intro aus CSS- und Canvas-Effekten, das das Logo an seinen Platz auf dem Profilbildschirm übergibt.
  - Tippen zum Überspringen und ein kurzes Ausblenden im Ruhigen Modus oder bei reduzierter Bewegung.
- **v40**
  - Einstellung pro Profil für den Reihenbereich (kurz oder vollständig), wobei beim Wechseln aller Fortschritt erhalten bleibt, plus ein Register pro Profil, damit Sternbelohnungen, Bonusrunden und Päckchen nur einmal ausgezahlt werden, auch nach einem Wechsel oder dem Löschen der Statistik.
  - Korrekturen: Sterne werden nach dem Löschen der Statistik aktualisiert.
  - Beim Löschen eines Spielers werden auch die Daten der Bonusrunde entfernt.

## 2026-12-09

- **v39**
  - Nachtmarkt neu gestaltet (dunkles Thema, Laternenkette) mit neuen Items und einem neuen synthetisierten Musikstück.
- **v38**
  - Nachtmarkt erst ab einem höheren Level.
  - Schatztruhe wieder auf dem Siegerbildschirm.
  - Bonusrunde endet mit der Siegermusik.
- **v37**
  - Das Hochzählen auf dem Siegerbildschirm nutzt einen langsameren linearen Tween.
  - Frage nach Boosterkarten wiederhergestellt.
  - Übersicht-Knopf hinzugefügt.
- **v36**
  - Neuer Ablauf auf dem Siegerbildschirm mit Spannungsaufbau, Hit-Stop-Pausen und geschichtetem Klang.
- **v35**
  - XP-Leiste über die volle Breite.
  - Das Pulsieren des Startknopfs läuft synchron zum Tempo der Menümusik.
- **v34**
  - Bonusrunde nutzt das Zahlenfeld mit einem Bestätigen-Knopf.
  - Pille mit der Anzahl der Päckchen.
  - Größere Profilkopfzeile.
- **v33**
  - Bonusrunde: ein Rennen gegen die Zeit, das pro Reihe freigeschaltet wird, sobald sie alle Sterne hat.
- **v32**
  - Punkteladen neu aufgebaut, mit mehr Upgrades und niedrigeren Preisen.
  - Das Leuchten des Startknopfs wird nicht mehr von seinem Container abgeschnitten.

## 2026-12-08

- **v31**
  - Animationen mit Feder-Easing neu gebaut.
  - Päckchen-Zähler vereinfacht.
  - Reihen-Leuchten nur bei Reihen mit allen Sternen.
- **v30**
  - Korrekturen an niederländischen Texten und reichere Animationen für Boosterkarten.
- **v29**
  - Profilseite ohne die Liste der Upgrades.
  - Laden-Knopf zwischen Statistik und Einstellungen platziert.
- **v28**
  - Profilseite.
  - Markierung „neu“ pro Karte für noch nicht angesehene Karten.
  - Version in den Einstellungen sichtbar.
- **v27**
  - Komplimente-Banner aus der Statistik entfernt.
  - Booster-Knopf mit einem Abzeichen für neue Karten.
  - In der niederländischen Oberfläche einheitlich „pakje“ für Päckchen.
- **v26**
  - Päckchen-Belohnungen für schnelle Runden neu skaliert.
- **v25**
  - Zusätzliche Stufe für den Tempobonus und neu skalierte Päckchen für schnelle Runden.
  - Heatmap und Rundenübersicht im Nachtthema.
  - Die schlaue Runde wählt nur Aufgaben, die schon einmal gefragt wurden.
- **v24**
  - Musikstücke wechseln ohne Überlappung.
  - Soundeffekte werden nicht mehr in die Tonart der Musik transponiert.
  - Leiserer Tippklang für Navigationsknöpfe.
- **v23**
  - Audiokette: Master-Limiter gegen Übersteuerung und normalisierte Effektpegel.
  - Tippklang auf allen Knöpfen.
  - Musik in Tonart und Tempo angeglichen, mit Überblendungen.
- **v22**
  - Versionsanzeige an den unteren Rand des Profilbildschirms verschoben.
- **v21**
  - Versionsanzeige und eine Prüfung des Offline-Caches (Service Worker) in den Einstellungen.
- **v20**
  - Glanzebene der Karten wieder über dem Kartentext.
- **v19**
  - Lesbarkeit der Boosterkarten: Textfeld hinter dem Text, Hintergrundmuster blendet aus, Textschatten.
- **v18**
  - Neues symmetrisches Logo als Inline-SVG für Kopfzeile, Favicon und App-Symbol.
  - Neutraler Stil für gesperrte Karten.
- **v17**
  - Nach allen Sternen kommen weiter Päckchen aus verdienten XP und schnellen Runden.
- **v16**
  - Einfachere Erklärung beim Öffnen des ersten Päckchens.
- **v15**
  - Kartensammlung als kompaktes Raster mit großer Vorschau.
  - Einzigartige Kartendesigns, mehr Karten und Kombinationstypen.
  - Höhere Belohnungen.
  - Die erste Karte dreht sich von selbst um.
  - Das Zahlenfeld ist die Standardeingabe.

## 2026-12-07

- **v14**
  - Das Absenken der Musik folgt der Lautstärkeeinstellung.
  - Eingabe über das Zahlenfeld ohne Verzögerung.
  - Versteckter Bonusbildschirm für die volle Beherrschung.
- **v13**
  - Boosterpäckchen, die Karten bündeln.
- **v12**
  - Belohnungsformel neu ausbalanciert (kleinerer Zeitbonus, größerer Bonus für Schwierigkeit und Tempo).
  - Aufgeräumterer Siegerbildschirm.
- **v11**
  - Boosterkarten.
- **v10**
  - Einstellungsmenü, Menümusik, Ruhiger Modus und ein Start-Knopf.
- **Vor v10**
  - Offline-PWA in einer einzigen Datei (Service-Worker-Cache, `localStorage` pro Profil) mit Runden, XP, Levels, Serien, Statistik und Heatmap.
  - Zahlenfeld und schlaue Runde.
  - Synthetisierte Musikstücke.
  - Punkteladen für Avatare, Rahmen, Namenseffekte und Knopf-Themen.

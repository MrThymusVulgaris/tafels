# Wijzigingen

Wijzigingen in Tafels Oefenen, nieuwste eerst, met per versie een lijst van technische wijzigingen. De versie (`v1.N`) staat in de app, onderaan het profielscherm en in de instellingen. Dit is de Nederlandse vertaling van `CHANGELOG.md`.

## 2027-01-02

- **v111**
  - Kaartenstijl, ukelele: het instrument dat in de klankbibliotheek "ukelele" heet, bleek een opname van een klassieke gitaar, en de geluidseffecten gebruikten een berekende gitaarsnaar. Beide gebruiken nu opnames van een echte ukelele, binnen het bereik dat een echte ukelele heeft. Twee snaren op dezelfde toon krijgen twee verschillende opnames.
  - Kaartenstijl, einde van een ronde: opnieuw geschreven voor hetzelfde bandje als de rondemuziek. Het begint bijna stil, groeit boven een liggende bastoon terwijl de punten worden geteld, landt met alle instrumenten tegelijk, en de band speelt door tot een slotakkoord. Het gaat langs een eigen weg naar buiten, net als in de klassieke vormgeving, zodat de compressor het niet meer plat drukt. De sterren verschijnen nu precies op de maat. De bonusronde heeft hetzelfde slot.
  - Kaartenstijl, mix: rondemuziek en geluidseffecten delen één bandje en één mengtafel, met meer body in de bas en meer helderheid in ukelele, marimba en handtrommels. Elk geluidseffect is opnieuw gemeten en op sterkte gebracht.
  - Kaartenstijl, prestaties: elk geluidseffect wordt één keer opgenomen op een aparte thread en klinkt daarna als één geluidje in plaats van tot tientallen noten. Het einde van een ronde wordt kort van tevoren in blokjes opgenomen: 22 geluidjes in plaats van ruim 400 noten. Opnames worden op halve samplesnelheid bewaard, dat halveert hun geheugen. De muziek gaat voor in de opnamerij.
  - Kan een toestel de ingebouwde opnames niet afspelen, dan klinken net als eerst berekende tonen.

## 2027-01-01

- **v110**
  - Oud en nieuw: de boodschap op het startscherm verschijnt nu één keer per sessie in plaats van elke keer dat het scherm opent, onthouden in `sessionStorage`. Het aftellen naar middernacht gaat nog steeds altijd door.

## 2026-12-31

- **v109**
  - Nieuwe kaartenstijl: alles ziet eruit als geknipt papier op een gekleurde tafel, met vlakke kleuren, twee ingebouwde lettertypen en een tekening bij elke tafel. De stijl geldt voor elk scherm, alle winkelspullen, kaarten, vensters en de combinatie met het kerstthema. Een schakelaar in de instellingen zet hem aan of uit; alle regels vallen onder één klasse, dus de oude stijl is ongewijzigd.
  - Animaties voor de kaartenstijl: de som is een stapel kaarten die wegschuiven, een fout antwoord laat de kaart schommelen, aan het einde van de ronde schuiven twee vellen met een zigzagrand dicht over de laatste som, en deeltjes zijn papieren vormpjes. Vuur, pepers en de eindbaas bewegen in stapjes, al het andere vloeiend. In een proef met een geremde processor kost het tekenen tijdens een ronde ongeveer de helft van de oude stijl.
  - Nieuwe geluiden voor de kaartenstijl, berekend in de app zelf: marimba, ukelele, contrabas, duimpiano, klokjes en gefluit. Elk geluid staat op een vast volume dat bij zijn rol past, gemeten zoals een telefoonluidspreker het laat horen. Elke tafel heeft een eigen toon.
  - De kaartenstijl heeft eigen rondemuziek: vier nieuwe nummers, geschreven voor een bandje met contrabas, ukelele, marimba, kalimba, gefluit en handtrommels, elk 16 maten lang. De noten zijn korte opnames van echte instrumenten (MuseScore_General, MIT-licentie), ingebouwd als één strook Opus-geluid; kan een toestel die niet uitpakken, dan spelen de berekende instrumenten. Elk instrument heeft een eigen kanaal met equalizer, plek en ruimte, en alle nummers staan in dezelfde toonfamilie als de spelgeluiden. De melodie is er vanaf de eerste som; als je reeks groeit, komen er instrumenten bij. Luidheid en klankkleur zijn per instrument gemeten, met de band van een telefoonluidspreker als richtlijn. De muziek van het menu, de winkel, de pakjes, de avondmarkt en de bonusronde is ongewijzigd.
  - Het einde van een ronde loopt in de kaartenstijl op een vaste tel, zodat beeld en muziek samenvallen.
  - De schermen voor het meenemen van voortgang in het Android-pakket en de pagina `verhuis.html` volgen ook de kaartenstijl.
  - Soepelere kaartenstijl op telefoons. Munten, papiersnippers en sterren worden één keer getekend op een klein vel met plaatjes en daarna alleen nog neergezet, in plaats van elke vorm in elk beeld opnieuw uit te knippen; munten zijn nu effen gele schijfjes. De stralen achter de kist zijn bitmaps in plaats van heel grote vectorlagen. Het eindscherm wordt onder de dichtschuivende vellen opgebouwd, verdeeld over een paar beelden en zonder kopie van het vraagscherm.
  - Rustigere geluidsthread in de kaartenstijl: elke halve maat van de rondemuziek wordt vooraf berekend in een OfflineAudioContext en als één buffer afgespeeld, met de losse noten als vangnet. In een offline meting met een hoge reeks gaat de geluidsthread daardoor van 51 naar 15 ms werk per seconde geluid. De noten aan het einde van een ronde worden stukje bij beetje klaargezet, en de kaartenstijl begint met een uitvoerbuffer van 45 ms.
  - Voortgang meenemen: het Android-pakket bewaart de eenmalige code nu zelf, vlak voordat het de browser opent. Sloot Android de app precies op dat moment, dan was de code weg en werd het antwoord van de oude app genegeerd.
  - De knop die de statistieken wist, begint pas te tellen als je hem echt vasthoudt, en loslaten stopt hem altijd: het loslaten wordt nu in het hele venster opgevangen in plaats van alleen op de knop. Hetzelfde geldt voor de prestigeknop.
  - Kaartenstijl: elke cijfertoets en elke antwoordknop heeft een eigen, licht scheve vorm, en het boosterpakje op het startscherm ligt op een wit kaartje met het aantal ernaast.
  - Kaartenstijl, leesbaarheid op elk scherm nagelopen: kleine knoppen (terug, overslaan, instellingen, statistieken, later) en niet-gekozen opties zijn nu witte kaartjes met donkere tekst in plaats van losse of bleke tekst; de vermenigvuldiger bij een pittige som of eindbaas staat in een eigen vakje, en het overzicht heeft grotere getallen met een peper of draak onder pittige sommen en eindbazen.
  - Kaartenstijl, sommenscherm: boven de sommenkaart blijft ruimte vrij, zodat de papieren vlammen hoger komen naarmate de reeks groeit en de eindbaas met een grotere kop en bewegende ogen over de rand kijkt. De voortgang naar het cadeautje is een papieren strook met vijf blokjes. Munten hebben een bruine rand in plaats van een zwarte.
  - Startscherm: de knop voor het overzicht is nu in elke stijl een klein raster als symbool, omdat het woord niet altijd paste en werd afgekapt, en ernaast opent een tandwiel meteen de instellingen. De kop past op smalle schermen in alle drie de talen.
  - Startscherm: de knop voor volledig scherm is weg, en de knoppen voor boosters, overzicht en instellingen zijn even groot. Het aantal pakjes staat als label in de hoek van de knop.
  - Kaartenstijl: terugknoppen, symbolen, tabbladen en andere bijknoppen zijn niet meer zwart op wit, maar lichtblauw papier uit het bestaande palet, en een gekozen optie is donkerblauw. De spelerkaart op het startscherm is roze. Het sterke contrast blijft voor de sommen, de cijfertoetsen en de hoofdknop.
  - Kaartenstijl als standaard voor nieuwe gebruikers. Bij de eerste start kijkt de app één keer of hij eerder iets op het toestel heeft bewaard: zo niet, dan gebruikt hij de kaartenstijl, en anders blijft de sterrenhemel. De schakelaar in de instellingen heet nu "Klassieke vormgeving" en zet de sterrenhemel aan; hij staat in één groep met de kerstsfeer. Back-ups en de pagina `verhuis.html` nemen de stijl mee, dus een bestaande gebruiker die zijn voortgang in een lege app terugzet, houdt de oude vormgeving.
  - Kaartenstijl: de profielpagina is niet meer wit. Elk deel is papier in een eigen kleur op een roze tafel, en een link heeft de kleur van het scherm dat hij opent. Ook de prestigevakken op die pagina volgen nu de kaartenstijl.
- **v108**
  - Voortgang meenemen naar het Android-pakket: elke browser heeft eigen opslag, dus de app toont nu de browsers op de telefoon en laat je kiezen waar hij zoekt. De oude app en de melding na afloop noemen de profielen en zeggen wat je doet als er een mist.
  - De melding bij een back-up met te veel profielen noemt nu wie erbij zou komen en wie er al staat.
  - De oude app geeft de voortgang nu mee vanaf een eigen kleine pagina, `verhuis.html`. De service worker van een oude versie kent dat adres niet, dus het komt altijd vers van de server; via `index.html` kon eerst een oude versie zonder de knop uit de cache verschijnen. De pagina noemt de profielen met hun level en kan ook een back-upbestand bewaren.
  - Pakketten die nog `index.html` openen, gaan ook door naar die pagina, ook als er een oude versie uit de cache op het scherm staat.

## 2026-12-27

- **v106**
  - Geluid op de achtergrond: sommige telefoons ontdooien de app op de achtergrond en melden haar als zichtbaar terwijl er niets op het scherm komt. Geluid, rondeklok en schermvergrendeling gaan nu pas verder als er echt beelden getekend worden, de app de focus krijgt of het scherm wordt aangeraakt. Het snelheidsverslag noteert wanneer dit gebeurt.

## 2026-12-23

- **v105**
  - De losse knop voor het snelheidsverslag is weg: voortgang en verslag gaan nu samen in de back-up, met één knop.
- **v104**
  - Back-up: het bestand bevat nu ook het snelheidsverslag van het toestel, met het logboek van geluid op de achtergrond, zodat één bestand genoeg is om een probleem uit te zoeken. Terugzetten slaat het verslag over, en oudere versies kunnen het bestand nog lezen.
- **v103**
  - Voorbereiding op een zelfstandig Android-pakket: een kleine WebView-schil in `android/` toont de ongewijzigde `index.html` uit het pakket zelf, zonder netwerktoestemming. In de schil slaat de app de service worker en de knop voor volledig scherm over, en volgen de systeembalken de themakleur.
  - Voortgang meenemen: het pakket heeft eigen opslag en opent daarom bij de eerste start de oude app in de browser. Die geeft alle profielen terug als ingepakte back-up, via een intent die alleen bij ons eigen pakket aankomt. Een eenmalige code koppelt vraag en antwoord.
  - Een back-up bewaren, delen en terugzetten loopt in de schil via de systeemvensters van Android. In de browser verandert er niets.
- **v102**
  - Snelheidsverslag: de browser meldt beelden die langer dan 50 ms duren, en de app telt die per scherm op, alleen op het toestel zelf. Met een knop in de instellingen deel je een korte tekst zonder namen of voortgang. Elke ronde in het lokale rondelogboek krijgt een samenvatting.
  - Het snelheidsverslag legt ook vast wanneer de app naar de achtergrond gaat, of het geluid dan echt stopt, en welk deel van de app het weer aanzet.
  - Het snelheidsverslag noemt technische gegevens die de browser doorgeeft: toestelmodel, Android- en browserversie, videochip, scherm, geluidsvertraging en instellingen.
  - Geheugen: berekende noten van muziek die een tijd niet heeft geklonken worden vrijgegeven, en de klanken van de winkelmuziek worden pas klaargezet als je het profiel opent. Op de achtergrond houdt de app veel minder klanken in het geheugen.
  - Geluid op de achtergrond: timers die aflopen nadat de app uit beeld is, kunnen de audiocontext niet meer aanzetten, en het pauzeren hangt niet meer af van een status die achterloopt zolang een hervatting nog bezig is. Effecten die op de achtergrond aan de beurt zijn, worden overgeslagen.
- **v101**
  - Muziekmotor: melodienoten, akkoorden, tokkels en droge slagen worden één keer in een OfflineAudioContext berekend en daarna als audiobuffer afgespeeld. Tot een noot klaar is, klinkt de rechtstreekse versie uit dezelfde code, dus de klank blijft gelijk terwijl de audiothread tijdens lange reeksen veel minder werk heeft.
  - Trommels, snaren, belletjes en de impulsresponsen van de galm worden nu in een Web Worker berekend (gemaakt uit een blob, dus nog steeds één offline bestand) in plaats van in rustige momenten op de hoofdthread.
  - Lichtere vaste geluidsketen: de galm stopt waar hij niet meer te horen is, de begrenzer werkt zonder oversampling, en uitgespeelde muziekmotoren worden hergebruikt bij het wisselen van scherm.
  - De audiocontext vraagt om een iets ruimere buffer, en de volgende keer om een nog ruimere als de browser gaten in het geluid meldt. Na een vastloper wordt de muziek tijdelijk verder vooruit klaargezet.
  - Puntenwinkel en avondmarkt: doorlopende animaties gaan na hun binnenkomst terug naar de compositor, zodat een stilstaand scherm niet meer elk beeld de stijlen herberekent.
  - De gloed van de bonusrondeknop en één bewegende avatarachtergrond animeren alleen nog opacity en transform, en trage animaties buiten beeld staan stil.
  - Deeltjes tijdens lange reeksen: de plek van de sommenkaart wordt een paar keer per seconde gemeten in plaats van elk beeld, en een toestel dat blijft haperen tekent de deeltjes op een iets grover canvas.
  - Deeltjes, vlammen, zwevende teksten en de lichteffecten van het eindscherm worden in een Web Worker op een OffscreenCanvas getekend; browsers die dat niet kunnen, gebruiken dezelfde code op de hoofdthread. Een zwevende tekst met zijn gloed wordt één keer getekend en daarna als plaatje verplaatst.
  - Na een antwoord worden eerst alle posities gemeten voordat er iets verandert, en de versiering volgt één beeld na de knop en het geluid. De bewegende kleuren achter de antwoordknoppen en de gloed van de knop op het eindscherm animeren alleen nog opacity en transform.
  - Tijdens het openen van een pakje staat alles eronder stil. De lage grondtoon en de klok in de muziek van de avondmarkt komen nu ook uit buffers.
  - Sneller opstarten: alleen de gekozen taal wordt gelezen (de andere woordenboeken staan als JSON in de pagina), een nieuw scherm dwingt geen extra layout meer af, nieuwe animaties worden samen gecontroleerd, en de klanken voor de rondes en de puntenwinkel worden pas na het opstartscherm klaargezet.
  - Zuinige stand: een toestel dat blijft haperen krijgt minder deeltjes, 30 keer per seconde getekend, en minder bewegende versiering; tijdens het rekenen staat de achtergrond stil. Hij gaat vanzelf aan, wordt per toestel onthouden en heeft een eigen schakelaar in de instellingen.
- **v100**
  - Kerstthema: de sleebellen worden nu als audiobuffers in stereo berekend. Elk belletje heeft een eigen plek tussen links en rechts en trilt iets langer na, en elke keer schudden verschilt een beetje in kracht en timing, met een kleine kamergalm.
  - Het klokkenspel is ook in stereo: lage staafjes links, hoge staafjes rechts.
  - In de winkel klinken de bellen zachter, zodat ze de melodie niet meer overstemmen.

## 2026-12-22

- **v99**
  - Deeltafels. Een deeltafel gaat open zodra de keertafel met hetzelfde getal genoeg sterren heeft, en heeft eigen statistieken, sterren, beloningen en een eigen bonusronde, bewaard onder aparte sleutels. Bestaande voortgang blijft gelijk.
  - Alle logica voor sterren, vragen en beloningen werkt per spoor (keer of delen); XP, level, kaarten en winkelspullen zijn gedeeld. Deelsommen komen in twee vormen, de gewone deelsom en de ontbrekende factor, die als dezelfde som tellen.
  - Startscherm: zodra de eerste deeltafel open is, staat de schakelaar Keer/Delen bovenaan en schuift Meerkeuze/Cijfers naar de regel met Alles en Niets, in dezelfde kleuren en op de lijnen van het raster, met een slotje op tegels die nog dicht zijn; een tik erop vertelt wat er nodig is. Per profiel verschijnt één keer een korte uitleg.
  - Sommen hebben nu getekende tekens (inline SVG, zonder filters) en een antwoordvakje dat ook laat zien wat je typt en of het goed was.
  - Het overzicht heeft een tabblad per soort som, en het eindscherm toont een deeltafel die net is opengegaan.
  - Drie kampioensschermen in plaats van één: tafels, delen, en beide samen. Het profiel toont de bekers. Prestige kan na het laatste scherm en begint beide soorten opnieuw; terugdraaien herstelt ze allebei.
  - Het rondelogboek bewaart de soort som.
  - De teksten in de kleine knoppen op het startscherm staan precies in het midden.
  - De sterrenachtergrond bestaat nu uit losse kleine deeltjes die elk in een eigen kromme baan zweven, in plaats van een herhalend patroon in de achtergrond van de pagina.
  - Elk deeltje is een klein laagje dat alleen transform, translate en opacity animeert, dus er wordt niets opnieuw getekend. In de rustige modus en bij minder beweging staan ze stil.
  - De puntenwinkel heeft nieuwe muziek: een fluitende winkelier met ukelele en contrabas. De snaren gebruiken hetzelfde snaarmodel als de gitaar, het fluiten loopt op oscillators, en speelgoedpiano, belletjes en slagwerk worden in rustige momenten berekend als audiobuffers.
  - De muziekmotor kan nu langere stukken spelen die als nootteksten zijn geschreven, met een eigen opbouw, swing en een kleine gedeelde kamergalm. De kerst- en eenhoornklanken volgen de akkoorden van het deel dat speelt.
  - Kerstthema: elke sneeuwvlok valt nu met één vaste snelheid. Vallen en zwaaien zijn twee aparte animaties, en vlokken dichtbij vallen nog steeds sneller dan vlokken ver weg.
  - Ook andere langzaam zwevende versieringen bewegen met één vaste snelheid.
  - De vier nummers tijdens een ronde, de muziek bij de pakjes en die van de avondmarkt hebben dezelfde melodie en akkoorden, maar nieuwe instrumenten. Trommels, taiko's, snaren en synthesizertonen worden één keer als audiobuffer berekend in rustige momenten, in plaats van per noot uit oscillators opgebouwd.
  - Deze nummers zijn nu in stereo, met een kleine kamergalm en een echo die van links naar rechts gaat, en de bezetting wisselt om de herhaling. De melodie ligt iets boven het slagwerk, terwijl de kickdrum zijn niveau houdt. De muziek van het menu en de winkel is niet veranderd.
- **v98**
  - Elke boosterkaart heeft nu een eigen getekend tafereel achter het icoon. De tekeningen zijn vlakke inline SVG, in code opgebouwd, in rustige momenten op het startscherm omgezet naar blob-plaatjes en gedeeld via één stylesheet, dus er wordt niets van het netwerk geladen.
  - Nieuwe kaartindeling: bovenin een tekening, daaronder een naambord en op de naad een edelsteen. Kader, edelsteen en label volgen de zeldzaamheid. De grote kaart beweegt zachtjes, alleen met transforms. De achterkant van de kaart heeft een nieuw ontwerp, en kaarten die je nog niet hebt gevonden tonen een vage schim van hun tekening.
  - Lege vakjes en kaarten zijn even hoog tijdens het openen van een pakje, zodat niets verspringt.
  - Smalle en lage telefoons: lange kaartnamen, het saldo in de winkel, de kop van het startscherm, de naam van de speler en de labels op het eindscherm worden niet meer afgekapt, en de heatmap in de samenvatting houdt zijn formaat en schuift als dat nodig is.
  - Leesbare tekstkleuren in het lichte thema voor vensters, de samenvatting, de details van de heatmap, de winkel en de kampioenskaart.
  - Nieuwe animaties tijdens een ronde: een effect als je een eindbaas of pittige som goed hebt, een vonk die naar de cadeauteller reist, een golf als een reeks groeit, en gekozen kaarten die naar de sommenkaart vliegen.
  - Nieuwe animaties in de puntenwinkel, de avondmarkt en het profiel: een eigen binnenkomst, munten en items die reizen als je iets koopt, en een avatar die meebeweegt tussen schermen.
  - Grote boosterkaarten hebben bewegende details in hun tekening, en de edelsteen springt open als een kaart wordt omgedraaid.
  - Alle nieuwe beweging gebruikt transforms en opacity in een aparte laag, ruimt zichzelf op en blijft uit in de rustige modus.
  - Nieuw trommelgeluid als er een eindbaas verschijnt. Elke slag wordt één keer als audiobuffer berekend uit de trillingen van een rond trommelvel, met een eigen uitklinktijd per boventoon, een korte daling in toonhoogte en een aparte stokslag. Vier korte ritmes wisselen elkaar af. Dit vervangt de gestapelde oscillators en de lange ruislaag die de slagen in elkaar lieten overlopen.
  - Puntenwinkel: nieuwe helden, randen, aura's, accessoires, naamstijlen en knopthema's. Eén held is getekend als SVG in plaats van een emoji. Nieuwe profielen beginnen met een kleinere keuze aan helden; de andere zijn naar de winkel verhuisd en bestaande profielen houden de held die ze kozen.

## 2026-12-21

- **v97**
  - Elke afgemaakte, gestopte of bonusronde schrijft nu een korte regel in een lokaal rondelogboek in de opslag van het profiel (alleen de laatste rondes). Het blijft op het toestel en gaat mee in het back-upbestand.

- **v96**
  - De boosterkaartenverzameling toont nu eerst de kaarten die je hebt, gesorteerd op zeldzaamheid, en daarna de rest.
  - De meldingen onderaan het eindscherm van de bonusronde staan nu gecentreerd onder elkaar.
  - Een witregel scheidt nu de kaarten die je hebt van de rest, en de twee meldingen van de bonusronde.

## 2026-12-20

- **v95**
  - Balans aangepast.

- **v94**
  - Interne verbeteringen achter de schermen.
  - Meer interne afwerking.
  - Korte gekleurde rand bij het opstarten opgelost: een knopstijl had dezelfde klassenaam als een toestandsklasse van het opstartscherm, en drie keyframe-animaties hadden dezelfde naam als de animaties van het opstartscherm. Beide hebben nu een eigen naam.

## 2026-12-18

- **v93**
  - Interne voorbereidingen voor een komende update.
  - De stukjes van de schatkistring op de sommenkaart hebben donkerdere kleuren, zodat zowel de lege als de gevulde stukjes bij elke look van de sommenkaart goed opvallen.

- **v92**
  - Een pittige som speelt nu een korte falseta op een Spaanse gitaar in plaats van castagnetten: een snel loopje in de frygische toonladder dat landt op een E-akkoord. De gitaar wordt in code gemaakt met Karplus-Strong-snaren (een ruisstoot die rondloopt in een gestemde vertragingslijn met een fractionele allpass), per toonhoogte één keer berekend in een AudioBuffer en door piekfilters gestuurd die een houten klankkast nabootsen. De snaren worden in rustige momenten voorbereid zodra geluid is vrijgegeven, zodat er niets berekend wordt op het moment dat de som verschijnt. De luidheid is in een offline render gelijkgezet met het oude geluid, en de muziek zakt iets langer weg om ruimte te maken voor het slotakkoord.
  - Pittige sommen wisselen af tussen vier gitaarfrasen: de falseta, een rasgueado op E, de Andalusische cadens en een mariachi-slot met vihuela en guitarrón, en dezelfde frase klinkt nooit twee keer na elkaar. Elke frase heeft een eigen niveau, gelijkgezet in een offline render. Snaren die vroeg worden afgedempt worden als korte buffers bewaard, zodat de voorbereide snaren weinig geheugen gebruiken.
  - In de heatmap krijgen sommen die als pittig tellen een dun rood streepje onderin hun vakje, getekend met een CSS-pseudo-element en donkerder op rode vakjes zodat het zichtbaar blijft. Eindbazen houden hun gouden rand, en hun draakje staat nu in het midden onder het getal, op dezelfde plek als het pittige streepje, vrij van de gouden rand.
  - Het venster Nieuw in de app heeft een punt voor deze versie.

- **v91**
  - De strook onder de voortgangsbalk is weg. De teller voor schatkisten die daar stond is nu een ronde badge rechtsonder op de sommenkaart, tegenover de badges van de boosterkaarten en in dezelfde rustige stijl: een ring in stukjes rond een cadeautje kleurt bij elk goed antwoord verder, het cadeautje springt op als je een schatkist verdient, en de ring begint weer leeg zodra de schatkist opengaat. De ring is een inline SVG met één gestreepte cirkel per stukje (pathLength houdt de berekening van de streepjes eenvoudig), gekleurd met de eigen kleuren van de sommenkaart via CSS custom properties, zodat hij meegaat met de reeks, pittige sommen en de eindbaas. De sommenkaart houdt nu altijd wat ruimte eronder vrij, zoals al gebeurde in rondes met boosterkaarten.
  - Het actieve avonditem staat altijd als zegel op de sommenkaart, niet alleen items met een eindkorting, en het icoontje in de strook is weg. Alleen items met een eindkorting kunnen barsten. Het zegel springt op als zijn item XP geeft of kost, wat eerst het icoontje in de strook deed.
  - Het venster Nieuw in de app heeft punten voor deze versie; het punt over het zegel verschijnt alleen als de avondmarkt open is.
  - De badges van boosterkaarten op de sommenkaart hebben dezelfde grootte, lettergrootte en letterdikte als het avondzegel, zodat boven- en onderkant van de kaart bij elkaar passen.
  - De sommenkaart houdt wat meer ruimte erboven vrij, zodat het zegel niet meer over de voortgangsbalk steekt nu de strook ertussen weg is.

## 2026-12-17

- **v90**
  - De knop voor nieuwe pakjes op het eindscherm van een ronde opent het pakje meteen, boven het boosterscherm, in plaats van alleen de verzameling te tonen. Het pakje sluiten, of de terugknop, laat je op het boosterscherm.
  - Bonusronde: de live teller van goede sommen en de XP-regel zijn weg, zodat alleen de klok en de som in beeld zijn en de stand verborgen blijft tot de eindtelling. Deeltjes die naar de XP-regel vlogen, zijn vervangen door een paar vonkjes bij het antwoord. Het eindscherm van de bonusronde zegt tijdens het tellen dat de tijd om is, en de kop met het oordeel verschijnt pas bij de slotklap.
  - Eindscherm van een ronde: de kop toont tijdens het optellen de neutrale tekst dat de ronde voltooid is en wisselt bij de klimax (of bij overslaan) naar het oordeel, zodat een perfecte ronde niet al vóór het totaal verklapt wordt.
  - Elke afgemaakte slimme ronde telt een vaste bonus voor de slimme ronde op bij het rondetotaal, met een eigen regel op het eindscherm. Net als de andere rondebonussen telt hij mee vóór de tijdbonus en de boosterkaart die de hele ronde verhoogt.
  - Het venster Nieuw in de app heeft punten voor deze versie; het punt over de bonusronde verschijnt alleen bij spelers die al een bonusronde hebben verdiend.
  - Avondmarkt-items staan op elke telefoon in het visuele midden van hun cirkel. Elk merk levert een eigen emoji-lettertype met andere maten, dus de verschuiving wordt op het toestel zelf gemeten: elk icoon wordt één keer op een canvas getekend om te zien waar de inkt t.o.v. de basislijn zit, de plek van de basislijn in een regel wordt afgeleid uit de afgeronde ascent en descent van het eerste lettertype, zoals de browser die opmaakt, en het icoon schuift mee met een CSS-transform. De metingen worden bewaard en vooraf gedaan in rustige momenten (idle callbacks), één icoon per keer. Hetzelfde geldt voor het item op het zegel van de sommenkaart.

## 2026-12-15

- **v89**
  - De verzameling van pakjeskaarten en de kaartkeuze voor een ronde tonen boosterkaarten allebei van meest naar minst zeldzaam, uit één gedeelde gesorteerde lijst, zodat de volgorde op beide schermen gelijk is. Kaarten van dezelfde zeldzaamheid houden hun vaste volgorde.
  - Tijdens een ronde staat elke ingezette boosterkaart als rustige badge op de onderrand van de sommenkaart, gevuld met de eigen kleur van de sommenkaart op die plek via CSS-variabelen, zodat de badges meegaan met de reeks, pittige sommen en de eindbaas. Elk kaarticoon staat op een donkere munt in de tint van zijn zeldzaamheid, zodat het op elke kaartkleur leesbaar blijft. Ze staan naast elkaar zoals het avondzegel bovenaan, maar met eigen bewegingen: een badge draait binnen als een kaart, en telkens als een kaart XP oplevert springt zijn embleem op met een ring in de kleur van de zeldzaamheid, terwijl de zwevende tekst de iconen toont van de kaarten die iets opleverden. Kaarten die op of verloren kunnen gaan, veranderen ter plekke: een gebruikt schild tolt weg met een kleine schokgolf, een verloren perfecte ronde wordt grijs, de kaart voor de eerste antwoorden telt af, en een badge draait weg zodra hij niets meer kan opleveren. De badges vervangen de icoontjes van boosterkaarten in de balk bovenaan, die zijn weggehaald. Met meer dan één badge staan alleen de emblemen er. In een ronde met kaarten houdt de sommenkaart de hele ronde wat extra ruimte eronder, zodat de badges het antwoordvenster nooit raken en het toetsenbord niet verspringt. Gewone CSS-animaties op transform en opacity die één keer lopen, geen eindeloze.
  - Zwevende teksten van boosterkaarten en avonditems blijven langer in beeld dan gewone XP-teksten en vervagen pas aan het eind. De tekst dat je reeks gered is, verschijnt naast de badges, of boven de sommenkaart als daar geen ruimte is, en XP-teksten van kaarten blijven rechts ervan.
  - De zeldzaamheid gewoon is groen in plaats van grijs op boosterkaarten, de munten in de badges, de schokgolf bij het onthullen en gewone items in de puntenwinkel. Kaarticonen op de munten van de badges staan in het midden van hun zichtbare vorm in plaats van hun letterblok: de eerste keer dat een icoon verschijnt, geeft een onzichtbare kopie van de badge de echte plek van de munt en de basislijn van de tekst, en een klein canvas in hetzelfde lettertype laat zien waar de pixels van het icoon ten opzichte van die basislijn staan. Het verschil wordt per icoon een kleine CSS-translate, gemeten met het emoji-lettertype van het apparaat zelf en bewaard voor de rest van de sessie.

## 2026-12-14

- **v88**
  - De Android-terugknop gaat per druk één niveau omhoog: diepere menu's gaan terug naar de profielpagina, de profielpagina naar de tafelkeuze, de tafelkeuze naar de profielkeuze, en op de profielkeuze sluit hij de app. De profielkeuze sluit eerst haar eigen formulier, verwijderbevestiging of beheermodus.
  - Geschiedenisstappen voor de terugknop worden alleen direct na een tik of toetsaanslag toegevoegd en niet meer opnieuw in de popstate-handler. Chrome slaat stappen over die een pagina zonder user activation toevoegt en telt een eerdere tik na een terug-navigatie niet meer mee, waardoor de app bij een tweede druk op terug zonder tik ertussen dichtging. Een voorraad stappen wordt bij elke tik aangevuld en teruggespoeld zodra de profielkeuze bereikt is.
  - Kerstthema: sneeuwlaagjes op kaarten en knoppen springen in naar verhouding van de hoekstraal van elk element, zodat hun uiteinden op de afgeronde hoeken rusten in plaats van erboven te zweven.
  - Kerstthema: lijsten die scrollen krijgen extra ruimte onderaan, zodat hun laatste tegel (zoals Privacy in de instellingen) boven de sneeuwduin kan scrollen.
  - Kerstthema: het gebaar voor de kleine verrassing in de sneeuw op het welkomstscherm heeft een groter tikvlak.
  - Kerstthema: een grotere, vriendelijkere sneeuwpop staat nu altijd in de sneeuw op het welkomstscherm en knippert af en toe. Elke tik speelt de volgende van een reeks korte tekenfilmanimaties met geluid, gemaakt met de Web Animations API op losse SVG-groepen (alleen transform en opacity, geen eindeloze animaties) en de bestaande gesynthetiseerde geluidseffecten. De sneeuwpop ligt onder de app-laag, dus de bestaande pointer-handler test zelf of hij geraakt wordt; hij verdwijnt zolang er een nieuw profiel wordt gemaakt, en de rustige modus en minder beweging spelen alleen het geluid. De sneeuwduin op het welkomstscherm is hoger, met de sneeuwpoppen erin.
  - Avondmarkt: het aftellen tot de nieuwe waren heeft geen maanpictogram meer ervoor.
- **v87**
  - De paginahoogte volgt het zichtbare deel van het scherm (visual viewport) in plaats van alleen de dynamische viewport-eenheid. Die hoogte wordt opnieuw gemeten bij elke maatwijziging, als de app weer op de voorgrond komt en kort na het starten, zodat een statusbalk die later verschijnt de onderste knoppen niet meer uit beeld duwt. Als het zichtbare deel kleiner is dan het venster dat de browser doorgeeft, blijven ook vensters daarbinnen.
- **v86**
  - Boosterkaarten die voor een ronde zijn gekozen, gaan bij de start van de ronde uit de verzameling in plaats van aan het eind, zodat je ze bij stoppen niet meer voor de volgende ronde houdt.
  - Stoppen met een ronde nadat het zegel van de avondmarkt is gebroken, past de eindstraf van het zegel toe op de XP die de ronde tot dan toe opleverde, net als bij uitspelen.
  - De sluitknop van een gewone ronde vraagt om een tweede tik voordat de ronde stopt, net als in de bonusronde. De Android-terugknop werkt hetzelfde en toont een korte hint. Een lopende antwoordvertraging opent na het stoppen niet meer alsnog de volgende som of het rondeoverzicht.
  - De rondeklok pauzeert zolang de app niet in beeld is (een telefoontje, het scherm dat uitgaat), zodat de tijdbonus en de tijd per som alleen tijd in de app meetellen.
  - De service worker vraagt bij het verversen van de cache op de achtergrond de server om de nieuwste versie, buiten de HTTP-cache van de browser om, en blijft actief tot de nieuwe bestanden zijn opgeslagen. Een update verschijnt nu bij de volgende start in plaats van mogelijk een start later. Offline een onbekende pagina openen valt terug op de app.
  - Een profiel verwijderen wist elke opslagsleutel met het voorvoegsel van dat profiel, ook sleutels die in latere versies bijkomen.
  - De app vraagt de browser om vaste opslag zodra een profiel is gekozen, zodat de voortgang niet wordt gewist als het toestel bijna vol is.
  - Een back-up kan alle profielen in één bestand bevatten (een nieuwe versie van het bestandsformaat naast die voor één profiel). Met meer dan één profiel biedt de back-upkaart een keuze tussen het huidige profiel en alle profielen. Terugzetten behandelt elk profiel uit zo'n bestand als een back-up van één profiel: zelfde id of zelfde naam wordt vervangen, de rest komt erbij.
  - Het welkomstscherm heeft een knop om meteen een back-up terug te zetten, voor een nieuwe telefoon of een opnieuw geïnstalleerde app.
  - Een kort venster "Nieuw in de app" in de taal van de app, één keer per profiel na een update, met alleen de punten die voor die speler gelden. Nieuwe profielen slaan het over. Het icoon popt één keer in en herhaalt niet.
  - Stijlregels en animaties die geen scherm meer gebruikt, zijn verwijderd.
  - Het webapp-manifest bevat de app-naam, korte naam en beschrijving ook in het Engels en Duits. Browsers die manifest-lokalisatie ondersteunen, tonen die voor die talen; andere houden de Nederlandse naam.
  - Een kleine seizoensverrassing op het startscherm rond de jaarwisseling, in alle drie de talen. Ze gebruikt de bestaande deeltjeseffecten en geluiden en stopt zodra je het startscherm verlaat.
  - Een kleine verrassing in de sneeuw van het winterthema op het welkomstscherm. Ze verschijnt alleen na een bewuste handeling en blijft tot de app sluit.
  - Engelse en Duitse teksten nagelezen, met duidelijkere formuleringen op een aantal plekken. De uitleg van boosterkaarten zegt nu in alle drie de talen dat ingezette kaarten op zijn zodra de ronde begint.
  - De changelog bestaat nu ook in het Nederlands en Duits. De app toont het bestand in de gekozen taal en valt terug op het Engelse als dat niet te laden is.
- **v85**
  - Prestaties op middenklasse-telefoons: eindeloze animaties die box-shadow, background-position, text-shadow of drop-shadow-filters veranderden, lieten de browser elk beeld opnieuw stijlen berekenen en tekenen op de hoofdthread. Ze zijn vervangen door versies die alleen transform en opacity animeren op de compositor.
  - Gloed (het NIEUW-label, nieuwe en zeldzame kaarten in de verzameling, op het scherm waar je een pakje opent en in de kaartweergave) is een vaste schaduw, of een aparte gloedlaag waarvan de opacity pulseert.
  - De bewegende glans over de titel op het profielscherm en over de titels van de puntenwinkel en de avondmarkt is een witte kopie van de tekst onder een bewegend zacht masker; de kopie beweegt de andere kant op, zodat de letters op hun plek blijven.
  - De gouden naam op legendarische kaarten stroomt niet meer; de glans over de kaart beweegt nog wel.
  - De twinkelende sterrenachtergrond is een vast sterrenpatroon in de pagina-achtergrond plus een paar kleine twinkelende sterren, in plaats van een schermvullende laag die elk beeld veranderde.
  - De draaiende stralen achter het scherm waar je een pakje opent, worden één keer getekend op een canvas dat draait, in plaats van een zeer grote laag met een conic gradient.
  - Het deeltjescanvas is verborgen zolang het leeg is, zodat de compositor het kan overslaan.
  - De puls van de startknop schaalt alleen de knop, op een eigen laag, zodat die niet meer botst met de geanimeerde kleurfilters van gekochte knopkleuren.
  - Eindeloze animaties die nog wel opnieuw getekend moeten worden (sommige naamstijlen, aura's en halo's), worden met een lagere beeldsnelheid in stapjes afgespeeld door een kleine driver die ze pauzeert en hun tijd vooruitzet.

## 2026-12-13

- **v84**
  - Een pakje dat al is samengesteld maar nog niet helemaal is uitgepakt, wordt bewaard als openstaand pakje met dezelfde kaarten. Het gaat dus niet meer verloren als je het uitpakscherm verlaat met het terug-gebaar of de terugknop, of de app halverwege sluit. De kaarten komen in de verzameling zodra het uitpakken klaar is of wordt overgeslagen.
  - Het scherm waar je een pakje opent heeft een terugknop in de bovenhoek, net als het profielscherm.
  - Het overzicht heeft dezelfde terugknop in de kop in plaats van de grote sluitknop onderaan, wat meer ruimte laat voor het rooster.
  - De eerste keer dat de menumuziek start, begint die met een zachte intro zonder kick en snare: het volume zwelt aan, een laagdoorlaatfilter gaat open, de elektrische piano speelt gebroken akkoorden en een wandelende bas leidt naar de eerste maat van de loop. Telefoons die pas geluid toestaan na de eerste tik, starten de intro bij die tik.
  - De terugknop op het uitpakscherm houdt zijn plek in de bovenhoek als het kerstthema aan staat, met een specifiekere selector dan de regel voor de sneeuwlaagjes van het thema.
- **v83**
  - Nieuw kerstthema met een eigen schakelaar in de instellingen. Het gaat rond de feestdagen vanzelf aan; de schakelaar gaat daar voor het lopende seizoen boven en wordt opgeslagen bij de beeldinstellingen van het toestel, buiten de profielen en de back-up.
  - De indigo interfacekleuren zijn nu CSS custom properties met hun oorspronkelijke waarde als naam, zodat het gewone uiterlijk precies gelijk blijft. Het thema vervangt ze door diepgroen met dezelfde waargenomen helderheid. Kleuren van zeldzaamheid, cosmetica, avondmarkt, prestige en reeksen blijven ongemoeid.
  - Versieringen zijn aparte lagen die alleen transform en opacity animeren: een lichtsnoer dat meeloopt op de maat van de muziek die speelt, vallende sneeuw in een paar gegroepeerde lagen, en sneeuwlaagjes op kaarten en knoppen plus een sneeuwduin die langzaam aangroeien zolang de app open is. Tijdens een ronde blijft de sneeuw achter de knoppen en blijven de labels op de bovenrand van de somkaart boven het sneeuwlaagje; de bonusronde heeft geen vallende sneeuw, en de rustige modus en minder beweging tonen een stilstaande versie.
  - Het logo draagt een kerstmuts (ook op het opstartscherm), de XP-balken worden rood, gekozen tafels wisselen rood en groen af, de puntenwinkel wordt een kerstmarkt met een gestreepte luifel, en aan een paar knoppen en kaarten hangen zuurstokken.
  - De muziekengine voegt kerstbellen toe die de maat en de akkoorden van elk nummer volgen: sleebellen, gesynthetiseerd als een riem met kleine belletjes die geschud wordt door rammelende balletjes (één keer berekend als het toestel niets te doen heeft, daarna alleen afgespeeld), een klokkenspel met de klank van een aangeslagen metalen staaf, een buisklok aan het begin van elke loop, en om de loop het begin van Jingle Bells op de akkoordtonen van het nummer. Het thema aanzetten speelt de frase "jingle all the way".
- **v82**
  - Het geluidseffect van de eindbaas is nu een oorlogstrompatroon zonder vaste toonhoogte, zodat het in elke toonsoort van de muziek past: diepe trommelslagen met een velklap en een laag gerommel, plus korte randtikken, gemaakt met nieuwe hulpfuncties voor trommels.
  - De slagen van de oorlogstrom zijn opnieuw afgesteld na vergelijking met referentieopnamen: de meeste energie zit nu in het bereik dat een telefoonspeaker kan weergeven, met een sterkere velklap en meer body, een snelle toonhoogtedaling bij de inslag en een tweede trom een paar milliseconden later; het ritme volgt een zwaarder patroon.
  - Het eindbaaspatroon is voller, opgebouwd als een taiko-ensemble: een kleine hoge trom houdt een groeiend basisritme in zestienden aan, terwijl de grote trom volle slagen, snelle dubbelslagen en randtikken speelt naar een verdubbelde slotslag. De grote trom is lager gestemd met een langere naklank en een zachtere velklap, en het hele patroon speelt in een lager tempo.
  - Het geluidseffect voor een pittige som is nu een castagnettenroffel met twee accenten vóór de korte gitaaraanslag, opgebouwd uit heel korte houten tikken in plaats van het aanhoudende shakergeruis.
  - De pittige somkaart valt meer op: een warmer verloop, een rode rand met een vaste gloed en twee pepers als watermerk. Bij het verschijnen poppen de pepers in en schudt het label één keer, met eenmalige transform-animaties; rustige modus en minder beweging tonen de stilstaande kaart.
- **v81**
  - Balans: de tabel met de tijdbonus per ronde heeft lagere vermenigvuldigers, vooral in de snelste treden, zodat de stappen tussen de treden kleiner zijn. Snellere rondes leveren nog steeds meer op. De tijdbonuskaarten bouwen voort op de nieuwe waarden, en dezelfde treden worden gemarkeerd in het rondeoverzicht.
- **v79**
  - Het label op de somkaart voor een pittige som toont één kort woord in plaats van twee.
  - Het geluidseffect van de eindbaas is voller en harder: een dubbele trommelslag, een stijgend gegrom, een lage koperstoot en de twee bellen, met een diepere dip in de muziek.
  - Nieuw geluidseffect als een pittige som verschijnt: een snel shakerritme gevolgd door een korte, Spaans klinkende gitaaraanslag, gemaakt van gefilterde ruis en getokkelde oscillatoren.
  - De Duitse benaming van pittige sommen volgt het pepperthema in het label, de details van een vakje, het rondeoverzicht en de itemtekst. Engelse en Duitse kaartteksten noemen nu pittige sommen en eindbazen, net als de Nederlandse kaarten.
- **v78**
  - De glans op speciale winkelkaarten en aanbiedingen op de avondmarkt beweegt met een transform op de compositor in plaats van een geanimeerde background-position. Hij maakt nu één schone veeg per cyclus in plaats van halverwege de kaart te stoppen.
  - Het flikkeren rond de iconen van avonditems is een vaste gloed op een eigen laag die alleen opacity animeert, in plaats van een geanimeerde box-shadow.
  - Rustige modus stopt nu ook de glans op het kleine pakje en de pulserende gloed op de openknop in het boosterscherm.
  - De instelling 'minder beweging' van de telefoon zet nu elke stilstaande versie van de rustige modus aan, zodat de boosterknop op het tafelscherm daar niet meer wiebelt.
  - XP in de kop van het tafelscherm, in de bovenbalk van de ronde en in de zwevende XP-getallen gebruikt hetzelfde scheidingsteken voor duizendtallen als de rest van de app.
  - De titel van de avondmarkt gebruikt op smalle schermen een iets kleiner lettertype, zodat de laatste letter naast een groot saldo niet meer wegvalt.
  - Formulering: de Nederlandse kop van de verzameling op de avondmarkt komt overeen met het tabblad, een Nederlandse itembeschrijving gebruikt de term pittige som, en een paar Duitse en Engelse teksten kregen correcties in grammatica en consistentie.
  - Nederlandse kaart- en itemteksten die voor zowel pittige sommen als eindbazen gelden, noemen nu beide, in plaats van een algemene term voor moeilijke sommen.
  - De draaiende rand van de hoogste winkeltrede is een aparte laag die draait met een transform op de compositor, in plaats van een conic gradient die door een geanimeerde, geregistreerde custom property wordt aangedreven.
  - De pulserende gloed rond speciale kaarten in de pakjesverzameling gebruikt een filter drop-shadow in plaats van een geanimeerde box-shadow, en de glans op die kaarten beweegt met een transform op de compositor in plaats van een geanimeerde background-position.
- **v77**
  - De zin over pittige sommen en eindbazen in de details van een heatmapvakje gebruikt de gewone detailtekststijl in plaats van vetgedrukte gekleurde tekst.
  - De knop om statistieken te wissen toont de vasthoudinstructie zolang hij wordt vastgehouden, en anders zijn gewone label.
  - Engelse formulering: tricky sums heten nu spicy sums.
- **v76**
  - De knop in de heatmap die de statistieken wist, moet nu worden vastgehouden voordat de bevestiging verschijnt, net als de prestigeknop. Tijdens het vasthouden groeit een rode vulling met transform, met per seconde een zacht tikje en een trilling; te vroeg loslaten zet hem terug en toont kort een hint op de knop. Een snelle of onbedoelde tik opent de bevestiging niet meer; die blijft daarna wel nodig.
  - De details van een heatmapvakje leggen pittige sommen en eindbazen uit in een korte, vriendelijke zin op de derde regel, die meestal leeg was, in plaats van een label in de titelregel.
- **v75**
  - Overal één levelpil: de bovenbalk van de ronde, de spelerkaarten bij de profielkeuze en het rondeoverzicht gebruiken nu dezelfde pil als het tafelscherm, inclusief de prestigeversiering.
  - In de bovenbalk van de ronde worden de versieringen kleiner getekend, zodat ze in de hoogte van de balk passen.
- **v74**
  - Pittige sommen en eindbazen zijn nu te herkennen terwijl de som in beeld is: de somkaart krijgt een passend uiterlijk (een warme kaart voor pittige sommen, een donkere drakenkaart voor eindbazen) met een label op de bovenrand dat de XP-vermenigvuldiger toont. Het label gebruikt dezelfde indeling als de XP die het antwoord oplevert. De themakaart gaat voor de reekskleuren; rustige modus toont het label zonder inpop-animatie.
  - Een kort, laag geluidseffect klinkt als een eindbaas verschijnt: een trommelslag, een gegrom en twee bellen die een halve toon van elkaar liggen, op niveau gebracht met de andere effecten.
  - De heatmap markeert eindbazen met een gouden ring en een klein icoon in de hoek van het vakje; pittige sommen en eindbazen worden met hun vermenigvuldiger genoemd in de details van het vakje.
  - Een back-up exporteren bevat nu alleen het huidige profiel: zijn eigen opslagsleutels plus zijn regel uit de profielenlijst, in een nieuwe versie van het bestandsformaat. Zo'n bestand terugzetten vervangt alleen het overeenkomende profiel op het toestel (zelfde id, anders zelfde naam) of voegt het toe als nieuw profiel; andere profielen en toestelinstellingen blijven ongemoeid. Oudere back-ups met alle profielen kunnen nog steeds zoals vroeger worden teruggezet.
  - De uitlegtekst op de back-upkaart is verwijderd; de bevestiging bij het terugzetten legt uit wat er gaat gebeuren.
- **v73**
  - Een lopende bonusronde wordt tijdens het spelen in de lokale opslag bewaard (bij elk antwoord, elke seconde, bij pauze en als de pagina verborgen wordt). Na een crash of een gesloten app biedt het startscherm aan om hem te hervatten met dezelfde score en resterende tijd, gepauzeerd tot de speler verdergaat; de bonusmuziek start dan op het bijpassende punt.
  - De draaiende stralen achter de bonusronde worden per fase één keer getekend op een klein canvas dat de compositor alleen opschaalt, in plaats van drie conic-gradient-lagen op volle resolutie. Dat scheelt grafisch geheugen in de bonusronde, wat kan helpen als de telefoon midden in een ronde van verversingssnelheid wisselt. De stralen worden opnieuw getekend als de canvascontext wordt hersteld.
  - Het pauzevenster van de bonusronde verschijnt weer: de pauzeregel bevroor zijn opkomstanimatie op het eerste, onzichtbare beeld, waardoor terugkeren naar de app midden in een ronde alleen een verduisterd scherm toonde.
- **v72**
  - Prestigebadges: het kleine sterretje op de eerste twee niveaus is weg, het lint staat gecentreerd onder de badge, en de twinkelende sterren op het hoogste niveau zijn verwijderd.
  - Elke prestigerand krijgt een zachte lichtstreep die over de ring glijdt: een laag ter grootte van de rand, gemaskeerd tot alleen de ring, verplaatst met transform.
  - De regenboogrand op het hoogste niveau draait nu: een draaiende conic gradient onder hetzelfde masker. Rustige modus en minder beweging tonen hem stilstaand.
  - Balans: inhoud van pakjes voor spelers die prestige hebben bereikt.
- **v71**
  - Langere opbouw op het kampioensscherm: een laag gerommel met een hartslag in het donker, tegels die steeds sneller en harder na elkaar oplichten terwijl een teller volloopt, een oplaadfase met een riser, trillende tegels en groeiende schokken, en dan een korte inademing waarbij alles naar binnen wordt getrokken vóór de inslag.
  - Nieuwe geluidseffecten voor het gerommel, de riser, de inademing en de inslag, gemaakt van aanzwellende oscillatoren en herhalende gefilterde ruis; de muziek zakt weg tijdens de opbouw en komt terug bij de inslag. De animatie overslaan stopt de ingeplande geluiden en zet de muziek terug.
  - De oplaadgloed op de tegels animeert nu opacity op een pseudo-element in plaats van box-shadow; de teller en de gloed gebruiken alleen transform en opacity.
  - De kleine kop en de hinttekst zijn van het kampioensscherm verwijderd.

## 2026-12-12

- **v70**
  - Nieuw soort eindstraf voor avonditems: de eerste fout markeert de ronde, en aan het eind van de ronde gaat er een deel van het totaal van die ronde af (na de tijdbonus). Alleen XP uit de ronde zelf kan verloren gaan; het level en de XP van vóór de ronde worden nooit aangeraakt, dus een level dat in de ronde is gehaald, kan worden teruggedraaid.
  - Items die vaste of oplopende straffen per fout gebruikten, of een vast bedrag na elke ronde, gebruiken nu deze eindstraf. De waarden van items zijn over het geheel milder.
  - Een zegelbadge met de naam van het actieve item op de somkaart (gespiegeld aan de reeksbadge) herinnert de speler eraan dat de ronde XP kan kosten, zonder bedragen te tonen. Bij de eerste fout barst hij met een schok, een getekende SVG-barst en een eigen geluidseffect, en daarna blijft hij rood; de uitkomst verschijnt pas op het rondeoverzicht. Zijn gloed animeert alleen opacity op een pseudo-element; minder beweging toont de stilstaande toestanden.
  - De rij met de nachtstraf staat nu onderaan het rondeoverzicht, onder de tijdbonus.
- **v69**
  - Grotere heatmapvakjes: de kopregel en de kolom met tafelnummers gebruiken een smal vast spoor in plaats van een volledig rasterspoor, de geneste paneelranden en dubbele opvulling in het overzicht zijn weg, en de getallen in de vakjes gebruiken een groter lettertype.
  - De hint "nog zoveel keer goed nodig" staat nu op de titelregel van het detailvak, dat daardoor drie regels reserveert in plaats van vier.
  - Tafelsterren op de tegels van het startscherm zijn twee keer zo groot, iets kleiner op lage of smalle schermen.
- **v68**
  - De changelog is geschreven als een lijst met wijzigingen per versie en wordt in de app getoond als geneste lijsten.
  - De regel "Wat is er nieuw" in de instellingen is nu een rij over de volle breedte, uitgelijnd met de andere rijen van de instellingen.
  - Back-upknoppen hebben kortere labels en blijven op één rij, met minder tussenruimte op smalle schermen.
  - De avondmarkt is opgesplitst in twee tabbladen: de ongewijzigde markt en een verzameling itemkaarten die je aanzet door te tikken, zoals bij het kiezen van kaarten voor een ronde; een ander item kiezen wisselt ze om.
  - Een infoknop op elke kaart opent een vergrote weergave met een gesynthetiseerde windvlaag, terwijl het laagdoorlaatfilter van de muziek even sluit en golft.
  - Het profiel toont de avondmarktknop en het actieve item (afbeelding en naam) op één tegel; de schakelaars en de teller van actieve items zijn weg.
  - De vergrote weergave op de avondmarkt houdt zijn geluid aan zolang hij open is: herhalende windlagen met langzame filter- en volumemodulatie, en een LFO op het laagdoorlaatfilter van de muziek; sluiten laat beide uitfaden en opent het filter weer.
  - Startscherm: sterren en dagreeks staan onder de titel van de tafelkiezer, de sterrenuitleg werd een derde pil naast Alles en Niets, en de melding "kies minimaal één tafel" houdt zijn ruimte als hij verborgen is (`visibility` in plaats van `display`), zodat de knoppen niet meer verspringen.
  - Het detailvak van de heatmap reserveert ruimte voor vier regels, zodat het overzicht niet meer verspringt als de regel "nog zoveel keer goed nodig" verschijnt.
- **v67**
  - Soepeler op tragere telefoons, met ongewijzigd beeld.
  - Het effectencanvas stopt zijn animation-frame-lus als er niets te tekenen is en wordt wakker als een effect start.
  - De glans op voortgangs- en XP-balken beweegt als transform op de compositor in plaats van een geanimeerde background-position.
  - De puls van de startknop volgt de maat van de muziek in plaats van elk beeld te worden gecontroleerd.
  - Winkeltitels slaan hertekenen over zolang hun glans buiten de tekst valt.
  - Muzieknoten worden verder vooruit ingepland op een tragere timer, zodat korte haperingen van de hoofdthread geen gaten meer geven; noten die voorbij het oude venster in de wachtrij staan, worden geannuleerd als de muziek stopt.
- **v66**
  - Een kleine helpknop naast de tafelkiezer opent een vertaald venster dat uitlegt hoe je tafelsterren verdient.
  - Verdiende tafelsterren worden nu per bereik in een eigen opgeslagen record bijgehouden, zodat een som die terugzakt alleen zijn heatmapkleur verandert en nooit een ster weghaalt. Statistieken wissen of opnieuw beginnen zet ze nog steeds terug.
  - De instellingen krijgen een knop die deze changelog in de app toont.
  - Het changelogbestand wordt vooraf in de cache gezet door de service worker en vanuit Markdown weergegeven zonder de datumkoppen, zodat het ook offline werkt.
- **v65**
  - Een antwoordgeschiedenis per som (een kort schuivend venster in het heatmapitem) bepaalt nu de regel voor "gekend", de heatmapkleuren en de slimme ronde, zodat oude fouten niet meer meetellen zodra een som weer goed gaat.
  - Bestaande items krijgen een geschiedenis die uit hun totalen is geschat.
  - Gewone rondes kiezen sommen uit de gekozen tafels met extra gewicht voor recente fouten en onbekende sommen, spreiden herhalingen en laten een fout beantwoorde som een paar vragen later terugkomen.
- **v64**
  - Back-up in de instellingen: alle profielen en hun opgeslagen voortgang worden geserialiseerd naar een JSON-bestand (downloaden, of via de Web Share API waar beschikbaar) en na controle teruggezet vanuit een bestandskiezer, zodat de voortgang mee kan naar een andere telefoon of naar de app uit de Store.
- **v63**
  - Bonusronde: stralen-, gloed- en kaartrandlagen erven niet meer de geanimeerde tintovergang, de grootte van de stralen wordt weer met `hypot()` berekend, en de wisseling van achtergrondkleur gaat in stappen, zodat de compositor tijdens faseovergangen niet meer elk beeld schermvullende lagen opnieuw tekent.
- **v62**
  - Effectencanvas: het wissen gebeurt nu in apparaatpixels met de transform teruggezet, en de schaal wordt elk beeld opnieuw toegepast, ook nadat het canvas opnieuw is opgebouwd, zodat vallende munten geen sporen meer achterlaten.
- **v61**
  - Prestigemodus: een prestigerecord per profiel (aantal, opgespaarde XP, beste run), gearchiveerde heatmaps en een terugzetpunt van één stap.
  - De portemonnee wordt berekend uit level-XP plus opgespaarde XP min uitgaven, en prestige voegt levelranden en exclusieve kaders toe.
  - Nieuwe kampioenskaart, opgebouwd uit profielgegevens, om te delen.
- **v60**
  - Winkelkaders en gloed: de gloed staat op een eigen laag die alleen opacity animeert (geen geanimeerde `box-shadow` meer), schaalt mee met de grootte van de avatar en blijft in rustige modus stil op volle sterkte.

## 2026-12-11

- **v59**
  - Nieuwe regel voor "gekend" bij sommen (gedeeld door de heatmap en de tafelsterren), met een lijst per profiel zodat sommen die onder de oude regel gekend waren, blijven meetellen.
  - De details in de heatmap tonen hoeveel goede antwoorden er nog nodig zijn.
- **v58**
  - Sterrenplafond per tafel, opgeslagen per profiel: na elke ronde kan alleen de tafel die van de geoefende tafels het verst achterloopt, één ster krijgen.
  - Bestaande profielen worden ingesteld vanuit hun huidige sterren.
- **v57**
  - Prestaties op oudere telefoons: effecten van de bonusronde en het openen van pakjes opnieuw getekend met minder lagen en compositorvriendelijke animaties (`transform`/`opacity`), zelfde beeld.
- **v56**
  - Tegel met audio-instellingen compacter gemaakt.
  - De profielfoto opent in een weergave op volle grootte.
  - De titel is opgesplitst in losse elementen per letter, elk met een eigen verloop, zodat letters noten kunnen spelen en kleine animaties kunnen doen.
- **v55**
  - Tikken op het logo in de kop speelt korte logo-animaties via de Web Animations API op een aparte laag, elk met een geluidseffect waarvan het niveau is afgesteld door offline te renderen.
- **v54**
  - Rustige modus (`body.no-motion` en `prefers-reduced-motion`) krijgt stilstaande versies van elke bewegende cosmetica, met volle kleur en gloed.
- **v53**
  - Het kampioensfeest wordt per profiel als gezien opgeslagen, zodat het één keer speelt, gevolgd door een eenmalige tip over pakjes.
  - Avonditems sluiten elkaar uit, en pakjes in het eindspel vragen meer XP.
- **v52**
  - Eenmalige hint voor de puntenwinkel, per profiel opgeslagen, en een XP-bonus voor rondes die helemaal op het cijfertoetsenbord zijn beantwoord.
- **v51**
  - Inline SVG-vlaggen op de taalkeuzes, en een taalkiezer op het welkomstscherm voordat er een profiel bestaat, vooraf ingesteld op de taal van het toestel.
- **v50**
  - Internationalisering: woordenboeken voor Nederlands, Engels en Duits met meervoudsvormen en getalnotatie per taal; de taal komt uit `navigator.languages` of de opgeslagen keuze.
  - Profielen en voortgang zijn taalonafhankelijk.
  - Privacypagina vertaald.
- **v49**
  - De animatie van de schatkistbonus is nu een cadeaudoos die wiebelt en opengaat, in plaats van een draaiende strook met symbolen.
- **v48**
  - App-iconen opnieuw gemaakt als vierkanten tot de rand (maskable), zodat launchers en stores geen witte hoeken tonen.
- **v47**
  - Privacytekst in de instellingen en een losse privacyverklaring voor de Store-vermelding.
- **v46**
  - Aan/uit-schakelaars voor audio verwijderd.
  - De volumeschuifjes zijn de enige bediening, en nul betekent stil.
  - Opgeslagen "uit"-standen worden omgezet naar volume nul.

## 2026-12-10

- **v45**
  - Geanimeerde custom properties geregistreerd met `@property`, zodat conische randen soepel draaien en de tinten in de bonusronde vloeiend overlopen.
  - Knopglans verplaatst van `left` naar `transform` (geen layout per beeld).
  - Dubbele `@keyframes` verwijderd.
  - Opmaak van score en XP in het overzicht gerepareerd.
- **v44**
  - Nederlandse teksten consistent gemaakt: één naam per bonus, itemnamen met alleen een hoofdletter aan het begin, spelfouten verbeterd.
- **v43**
  - Alle geluidsinstellingen samengevoegd in één audiotegel.
  - Het menunummer speelt niet meer tijdens rondes, het opstartgeluid is erop afgestemd, één muzieknummer is verwijderd en opgeslagen keuzes voor verwijderde nummers vallen terug op de mix.
- **v42**
  - Opstartgeluid gesynthetiseerd dat de logo-animatie volgt en overgaat in de menumuziek.
  - Aparte versterking voor de menumuziek met een eigen, bewaarde schuif.
  - Reparatie: schuifjes krijgen na een herstart weer hun opgeslagen waarde.
- **v41**
  - Opstartscherm: logo-intro opgebouwd uit CSS- en canvaseffecten die het logo overdraagt aan zijn plek op het profielscherm.
  - Tik om over te slaan, en een korte vervaging in rustige modus of bij minder beweging.
- **v40**
  - Instelling per profiel voor het tafelbereik (kort of volledig), waarbij alle voortgang bij wisselen behouden blijft, plus een register per profiel zodat sterbeloningen, bonusrondes en pakjes maar één keer worden uitgekeerd, ook na wisselen of statistieken wissen.
  - Reparaties: sterren worden ververst na het wissen van statistieken.
  - Een speler verwijderen wist ook de gegevens van de bonusronde.

## 2026-12-09

- **v39**
  - Avondmarkt opnieuw vormgegeven (donker thema, lampionsnoer) met nieuwe items en een nieuw gesynthetiseerd muzieknummer.
- **v38**
  - Avondmarkt pas vanaf een hoger level.
  - Schatkist terug op het overwinningsscherm.
  - Bonusronde eindigt met de overwinningsmuziek.
- **v37**
  - Het optellen op het overwinningsscherm gebruikt een tragere lineaire tween.
  - De vraag om boosterkaarten in te zetten is terug.
  - Overzichtsknop toegevoegd.
- **v36**
  - Nieuwe volgorde op het overwinningsscherm met spanningsopbouw, hit-stop-pauzes en gelaagd geluid.
- **v35**
  - XP-balk over de volle breedte.
  - De puls van de startknop loopt synchroon met het tempo van de menumuziek.
- **v34**
  - Bonusronde gebruikt het cijfertoetsenbord met een bevestigknop.
  - Pil met het aantal pakjes.
  - Grotere profielkop.
- **v33**
  - Bonusronde: een race tegen de klok die per tafel vrijkomt zodra die alle sterren heeft.
- **v32**
  - Puntenwinkel opnieuw opgebouwd met meer upgrades en lagere prijzen.
  - Gloed van de startknop wordt niet meer afgeknipt door zijn container.

## 2026-12-08

- **v31**
  - Animaties opnieuw gemaakt met veer-easing.
  - Pakjesteller vereenvoudigd.
  - Tafelgloed alleen op tafels met alle sterren.
- **v30**
  - Nederlandse tekstcorrecties en rijkere animaties voor boosterkaarten.
- **v29**
  - Profielpagina zonder de lijst met upgrades.
  - Winkelknop tussen statistieken en instellingen geplaatst.
- **v28**
  - Profielpagina.
  - Vlag "nieuw" per kaart voor kaarten die nog niet bekeken zijn.
  - Versie zichtbaar in de instellingen.
- **v27**
  - Complimentenbanner uit de statistieken verwijderd.
  - Boosterknop met een badge voor nieuwe kaarten.
  - Overal consequent "pakje".
- **v26**
  - Pakjesbeloningen voor snelle rondes opnieuw geschaald.
- **v25**
  - Extra trede voor de snelheidsbonus en opnieuw geschaalde pakjes voor snelle rondes.
  - Heatmap en rondeoverzicht in het nachtthema.
  - De slimme ronde kiest alleen sommen die al eens gevraagd zijn.
- **v24**
  - Muzieknummers wisselen zonder overlap.
  - Geluidseffecten worden niet meer getransponeerd naar de toonsoort van de muziek.
  - Zachter tikgeluid voor navigatieknoppen.
- **v23**
  - Audioketen: master-limiter tegen oversturing en genormaliseerde effectniveaus.
  - Tikgeluid op alle knoppen.
  - Muziek afgestemd in toonsoort en tempo, met crossfades.
- **v22**
  - Versielabel verplaatst naar onderaan het profielscherm.
- **v21**
  - Versielabel en een controle van de offline cache (service worker) in de instellingen.
- **v20**
  - Glanslaag van kaarten weer boven de kaarttekst.
- **v19**
  - Leesbaarheid van boosterkaarten: tekstvlak achter de tekst, achtergrondpatroon dat vervaagt, tekstschaduw.
- **v18**
  - Nieuw symmetrisch logo als inline SVG voor de kop, het favicon en het app-icoon.
  - Neutrale stijl voor vergrendelde kaarten.
- **v17**
  - Na alle sterren blijven er pakjes komen uit verdiende XP en snelle rondes.
- **v16**
  - Eenvoudigere uitleg bij het openen van het eerste pakje.
- **v15**
  - Kaartenverzameling als compact raster met een grote voorvertoning.
  - Unieke kaartontwerpen, meer kaarten en combinatietypes.
  - Hogere beloningen.
  - De eerste kaart draait vanzelf om.
  - Het cijfertoetsenbord is de standaardinvoer.

## 2026-12-07

- **v14**
  - Het wegzakken van de muziek volgt de volume-instelling.
  - Invoer via het cijfertoetsenbord zonder vertraging.
  - Verborgen bonusscherm voor volledige beheersing.
- **v13**
  - Boosterpakjes die kaarten bundelen.
- **v12**
  - Beloningsformule opnieuw afgesteld (kleinere tijdbonus, grotere bonus voor moeilijkheid en snelheid).
  - Overzichtelijker overwinningsscherm.
- **v11**
  - Boosterkaarten.
- **v10**
  - Instellingenmenu, menumuziek, rustige modus en een Start-knop.
- **Vóór v10**
  - Offline PWA in één bestand (service-workercache, `localStorage` per profiel) met rondes, XP, levels, reeksen, statistieken en heatmap.
  - Cijfertoetsenbord en slimme ronde.
  - Gesynthetiseerde muzieknummers.
  - Puntenwinkel voor avatars, kaders, nameffecten en knopthema's.

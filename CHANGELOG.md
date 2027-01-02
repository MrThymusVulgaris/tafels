# Changelog

Changes to Tafels Oefenen, newest first, with a list of technical changes per version. The version (`v1.N`) is shown in the app, at the bottom of the profile screen and in the settings.

## 2027-01-02

- **v111**
  - Card style, ukulele: the instrument called "ukulele" in the sound library turned out to be a recording of a classical guitar, and the sound effects used a calculated guitar string. Both now use recordings of a real ukulele, within the range a real ukulele has. Two strings on the same note use two different recordings.
  - Card style, end of a round: rewritten for the same band as the round music. It starts almost silent, grows over a held bass note while the points are counted, lands with every instrument at once, and the band plays on to a closing chord. It takes its own route to the output, like the classic style, so the compressor no longer flattens it. The stars now appear exactly on the beat. The bonus round has the same ending.
  - Card style, mix: round music and sound effects share one band and one mixing desk, with more body in the bass and more brightness in the ukulele, marimba and hand drums. Every sound effect was measured and levelled again.
  - Card style, performance: each sound effect is recorded once on a separate thread and then plays as a single clip instead of up to dozens of notes. The end of a round is recorded in short blocks just ahead of time: 22 clips instead of more than 400 notes. Recordings are kept at half the sample rate, which halves their memory. Music goes first in the recording queue.
  - Without support for the built-in recordings, calculated tones play instead, as before.

## 2027-01-01

- **v110**
  - New Year: the greeting on the start screen now appears once per session instead of every time the screen opens, kept in `sessionStorage`. The countdown to midnight still always runs.

## 2026-12-31

- **v109**
  - New card style: everything looks like cut paper on a coloured table, with flat colours, two embedded fonts and a drawing for every table. It covers every screen, all shop items, cards, dialogs and the combination with the Christmas theme. A switch in the settings turns it on or off; all rules live under one class, so the old style is unchanged.
  - Animations for the card style: the sum is a stack of cards that slide away, wrong answers swing, at the end of a round two zigzag sheets slide shut over the last sum, and particles are paper shapes. Fire, peppers and the boss move in steps, everything else moves smoothly. In a test with a slowed-down processor, drawing during a round takes about half the work of the old style.
  - New sounds for the card style, computed in the app itself: marimba, ukulele, double bass, thumb piano, chimes and whistling. Every sound is set to a fixed loudness for its role, measured the way a phone speaker plays it. Each table has its own note.
  - The card style has its own round music: four new tracks written for a small band of double bass, ukulele, marimba, kalimba, whistling and hand drums, 16 bars each. The notes are short recordings of real instruments (MuseScore_General, MIT licence), embedded as one strip of Opus audio; if a device cannot decode it, the calculated instruments play instead. Every instrument has its own channel with equaliser, position and room, and all tracks are in the same key family as the game sounds. The melody is there from the first question; as your streak grows, instruments join in. Loudness and spectrum were measured per instrument, with the phone speaker band as a guide. The music of the menu, shop, packs, evening market and bonus round is unchanged.
  - The end of a round runs on a fixed beat in the card style, so picture and music land together.
  - The screens for bringing progress along in the Android package, and the page `verhuis.html`, follow the card style too.
  - Smoother card style on phones. Coins, paper snippets and stars are drawn once on a small sprite sheet and then only placed, instead of cutting out every shape again in every frame; coins are plain yellow discs now. The rays behind the chest are bitmaps instead of very large vector layers. The end screen is built up under the closing sheets, spread over several frames, without copying the question screen.
  - Calmer audio thread in the card style: every half bar of the round music is rendered ahead in an OfflineAudioContext and played as one buffer, with the live notes as a fallback. In an offline measurement at a high streak this takes the audio thread from 51 to 15 ms of work per second of sound. The notes at the end of a round are scheduled bit by bit, and the card style starts with a 45 ms output buffer.
  - Bringing progress along: the Android package now stores the one-time code itself, right before it opens the browser. If Android closed the app at that moment, the code was lost and the answer from the old app was ignored.
  - The button that wipes the statistics only starts counting after you really hold it, and letting go always stops it: the release is now caught for the whole window instead of only on the button. The same goes for the prestige button.
  - Card style: each key of the number pad and each answer button has its own slightly slanted outline, and the booster pack on the start screen sits on a white card with the number next to it.
  - Card style, readability pass over every screen: small buttons (back, skip, settings, statistics, later) and unselected options are now white cards with dark text instead of loose or pale text; the multiplier on a spicy sum or boss sits in its own contrasting box, and the overview has larger numbers with a pepper or dragon below spicy sums and bosses.
  - Card style, sum screen: room is kept free above the sum card, so the paper flames rise higher as the streak grows and the boss peeks over the edge with a larger head and moving eyes. Progress towards the gift is a paper strip with five blocks. Coins have a brown edge instead of a black one.
  - Start screen: the overview button is now a small grid symbol in every style, because the word did not always fit and was cut off, and next to it a gear opens the settings directly. The header is laid out to fit narrow screens in all three languages.
  - Start screen: the full screen button is gone, and the booster, overview and settings buttons are the same size. The number of packs sits as a label in the corner of its button.
  - Paper card style: back buttons, symbols, tabs and other secondary buttons are no longer black on white but light blue paper from the existing palette, and a chosen option is dark blue. The player card on the start screen is pink. The strong contrast is kept for the questions, the number keys and the main button.
  - Card style as the default for new users. At the first start the app checks once whether it has saved anything on the device before: if not, it uses the card style, otherwise the night sky stays. The switch in the settings is now called "Classic design" and turns the night sky on; it sits in one group with the Christmas theme. Backups and the page `verhuis.html` carry the style along, so an existing user who restores progress into an empty app keeps the old look.
  - Card style: the profile page is no longer white. Every part is paper in its own colour on a pink table, and a link has the colour of the screen it opens. The prestige boxes on that page follow the card style too.
- **v108**
  - Moving progress to the Android package: every browser has its own storage, so the app now lists the browsers on the phone and lets you choose where to look. The old app and the message afterwards name the profiles and say what to do if one is missing.
  - The message for a backup with too many profiles now names who would come in and who is already here.
  - The old app now hands over progress from a small page of its own, `verhuis.html`. The service worker of an old version does not know that address, so it always comes fresh from the server; via `index.html` a cached old version without the button could appear first. The page lists the profiles with their level and can also save a backup file.
  - Packages that still open `index.html` are sent on to that page as well, also when an old version from the cache is on screen.

## 2026-12-27

- **v106**
  - Sound in the background: some phones thaw the app in the background and report it as visible while nothing is drawn on the screen. Sound, round clock and wake lock now only continue once frames are really drawn, the app gets focus or the screen is touched. The speed report notes when this happens.

## 2026-12-23

- **v105**
  - The separate button for the speed report is gone: progress and report now go together in the backup, with one button.
- **v104**
  - Backup: the file now also contains the speed report of the device, including the log of sound in the background, so one file is enough to look into a problem. Restoring ignores the report, and older versions can still read the file.
- **v103**
  - Groundwork for a standalone Android package: a small WebView shell in `android/` serves the unchanged `index.html` from the package itself, without network permission. Inside the shell the app skips the service worker and the fullscreen button, and the system bars follow the theme colour.
  - Moving progress along: the package has its own storage, so on first start it opens the old app in the browser, which hands back all profiles as a compressed backup through an intent that only reaches our own package. A one-time code ties request and answer together.
  - Saving, sharing and restoring a backup run through the system dialogs of Android inside the shell. In the browser nothing changes.
- **v102**
  - Speed report: the browser reports frames that take longer than 50 ms, and the app adds them up per screen, on the device only. A button in the settings shares a short text without names or progress. Each round in the local round log gets a summary.
  - The speed report also records when the app goes to the background, whether the sound really stops then, and which part of the app starts it again.
  - The speed report lists technical details the browser provides: device model, Android and browser version, graphics chip, screen, audio latency and settings.
  - Memory: rendered notes of music that has not played for a while are released, and the sounds of the shop music are only prepared when the profile is opened. In the background the app keeps far fewer sounds in memory.
  - Sound in the background: timers that finish after the app has left the screen can no longer restart the audio context, and suspending no longer depends on a state that lags behind while a resume is still pending. Effects that fall due in the background are skipped.
- **v101**
  - Music engine: melody notes, chords, plucks and dry drum hits are rendered once in an OfflineAudioContext and then played back as audio buffers. Until a note is ready the live version plays, from the same code, so the sound stays the same while the audio thread does far less work during long streaks.
  - Drums, strings, bells and reverb impulse responses are now computed in a Web Worker (created from a blob, so still a single offline file) instead of in idle moments on the main thread.
  - Lighter fixed audio chain: reverb tails end where they are no longer audible, the limiter runs without oversampling, and finished music engines are reused when switching screens.
  - The audio context asks for a slightly larger buffer, and a larger one next time if the browser reports gaps in the sound. After a stall the music is temporarily scheduled further ahead.
  - Shop and evening market: looping animations return to the compositor after their entrance animation, so a still screen no longer recalculates styles every frame.
  - The glow of the bonus round button and one moving avatar background now only animate opacity and transform, and slow animations outside the visible area are paused.
  - Particles during long streaks: the position of the question card is measured a few times per second instead of every frame, and a device that keeps lagging draws the particles on a slightly coarser canvas.
  - Particles, flames, floating texts and the light effects of the end screen are drawn in a Web Worker on an OffscreenCanvas; browsers without that support use the same code on the main thread. A floating text and its glow are rendered once and then moved as an image.
  - After an answer all positions are read before anything changes, and the decoration follows one frame after the button and the sound. The moving colours behind the answer buttons and the glow of the end screen button only animate opacity and transform.
  - While a pack is being opened, everything underneath it is paused. The low drone and the bell of the evening market music are now played from buffers too.
  - Faster start: only the chosen language is read (the other dictionaries are stored as JSON in the page), entering a screen no longer forces an extra layout, new animations are checked together, and the sounds for rounds and the shop are prepared after the splash screen.
  - Economy mode: a device that keeps lagging gets fewer particles, drawn 30 times per second, and less moving decoration; while answering, the background stands still. It turns on by itself, is remembered per device and has its own switch in the settings.
- **v100**
  - Christmas theme: the sleigh bells are now computed as stereo audio buffers. Every small bell has its own place between left and right and rings on a little longer, and each shake differs slightly in strength and timing, with a small room reverb.
  - The glockenspiel is in stereo too: low bars on the left, high bars on the right.
  - In the shop the bells are softer, so they no longer cover the melody.

## 2026-12-22

- **v99**
  - Division tables. A division table opens once the matching times table has enough stars, and has its own statistics, stars, reward ledger and bonus round, stored under separate keys. Existing progress is unchanged.
  - All logic for stars, questions and rewards runs per track (multiplying or dividing); XP, level, cards and shop items are shared. Division questions come in two forms, the plain division and the missing factor, which count as the same sum.
  - Start screen: as soon as the first division table is open, a Times/Divide switch appears at the top and the answer mode moves next to the table buttons, in their colours and on the lines of the table grid, with a lock on tiles that are still closed; tapping one tells what is needed. A short explanation appears once per profile.
  - Sums now use drawn signs (inline SVG, no filters) and an answer box that also shows what you type and whether it was right.
  - The overview has a tab for each kind of sum, and the end screen shows a newly opened division table.
  - Three champion screens instead of one: times tables, division, and both together. The profile shows the cups. Prestige is available after the last one and restarts both kinds; undoing it restores both.
  - The round log records the kind of sum.
  - Labels in the small start screen buttons are vertically centred.
  - The star background is now made of separate small particles that each float along their own curved path, instead of a repeating pattern in the page background.
  - Each particle is a tiny layer that only animates transform, translate and opacity, so nothing is repainted. In quiet mode, and with reduced motion on, they stand still.
  - The shop has new music: a whistling shopkeeper with ukulele and double bass. The strings use the same plucked-string model as the guitar, the whistle runs on oscillators, and toy piano, bells and percussion are computed as audio buffers during idle time.
  - The music engine can now play longer pieces written as note text with their own form, swing and a small shared room reverb. The seasonal and unicorn sounds follow the chords of the part that is playing.
  - Christmas theme: every snowflake now falls at one constant speed. Falling and swaying are two separate animations, and nearby flakes still fall faster than distant ones.
  - Other slow floating decorations also move at one constant speed.
  - The four round tracks, the booster pack music and the night market music have the same melodies and chords but new instruments. Drums, taiko, strings and synth notes are computed once as audio buffers during idle time instead of being built from oscillators for every note.
  - These tracks are now in stereo, with a small room reverb and an echo that moves from side to side, and the arrangement changes on every other pass. The melody sits slightly above the percussion, while the kick drum keeps its level. The menu and shop music are unchanged.
- **v98**
  - Every booster card now has its own illustrated scene behind the icon. The scenes are flat inline SVG built in code, turned into blob images during idle time on the start screen and shared through one stylesheet, so nothing is loaded from the network.
  - New card layout: a picture on top, a name plate below, and a gem on the seam between them. Frame, gem and label follow the rarity. The large card moves gently using transforms only. The card back has a new design, and cards you have not found yet show a faint outline of their scene.
  - Empty slots and cards have the same height while opening a pack, so nothing jumps.
  - Narrow and low phones: long card names, the shop balance, the start screen header, the player name and the labels on the end screen are no longer cut off, and the heatmap in the round summary keeps its size and scrolls when needed.
  - Readable text colours in the light theme for dialogs, the round summary, the heatmap details, the shop and the champion card.
  - New animations during a round: an effect for beating a boss or a spicy sum, a spark that travels to the gift counter, a wave when a streak grows, and selected cards that fly to the question card.
  - New animations in the points shop, the night market and the profile: entrances, coins and items that travel when you buy something, and an avatar that moves along between screens.
  - Large booster cards have moving details in their scene, and the gem opens when a card is turned over.
  - All new movement uses transforms and opacity in a separate layer, cleans up after itself and stays off in calm mode.
  - New drum sound when a boss appears. Each stroke is calculated once as an audio buffer from the vibrations of a round drum skin, with its own decay per overtone, a short pitch drop and a separate stick attack. Four short rhythms take turns. It replaces the stacked oscillators and long noise layer that blurred the strokes together.
  - Points shop: new heroes, frames, auras, accessories, name styles and button themes. One hero is drawn as an SVG instead of an emoji. New profiles start with a smaller set of heroes; the others moved to the shop, and existing profiles keep the hero they chose.

## 2026-12-21

- **v97**
  - Each finished, stopped or bonus round now writes a compact entry to a local round log in the profile's own storage (kept to the most recent rounds). It stays on the device and is included in the backup file.

- **v96**
  - The booster card collection now shows the cards you own first, sorted by rarity, followed by the rest.
  - The messages at the bottom of the bonus round end screen are now stacked and centred.
  - A blank line now separates owned and missing cards in the collection, and the two bonus round messages.

## 2026-12-20

- **v95**
  - Balancing.

- **v94**
  - Internal improvements behind the scenes.
  - More internal polishing.
  - Fixed a brief coloured border at startup: a button style shared a class name with a state class of the splash screen, and three keyframe animations had the same name as the splash animations. Both now have their own names.

## 2026-12-18

- **v93**
  - Internal preparations for an upcoming update.
  - The segments of the treasure chest ring on the sum card are drawn in darker colours, so both the empty and the filled segments stand out on every sum card look.

- **v92**
  - A spicy sum now plays a short falseta on a Spanish guitar instead of castanets: a quick run in the Phrygian scale that lands on an E chord. The guitar is synthesised in code with Karplus-Strong strings (a noise burst circulating in a tuned delay line with a fractional allpass), rendered once per pitch into an AudioBuffer and sent through peaking filters that mimic a wooden body. The strings are prepared in idle time once sound is unlocked, so nothing is computed at the moment the sum appears. Loudness was matched to the old sound in an offline render, and the music ducks a little longer to make room for the final chord.
  - Spicy sums take turns between four guitar phrases: the falseta, a rasgueado on E, the Andalusian cadence and a mariachi ending with vihuela and guitarrón, and the same phrase never plays twice in a row. Each phrase has its own level, matched in an offline render. Strings that are damped early are stored as short buffers, which keeps the prepared strings small in memory.
  - In the heatmap, sums that count as spicy get a thin red line at the bottom of their cell, drawn with a CSS pseudo-element and darker on red cells so it stays visible. Bosses keep their gold border, and their dragon now sits centred under the number, in the same spot as the spicy line, clear of the gold border.
  - The New in the app window has an entry for this version.

- **v91**
  - The strip under the progress bar is gone. The treasure chest counter that lived there is now a round badge on the bottom right of the sum card, opposite the booster card badges and in the same muted style: a segmented ring around a gift fills up with every correct answer, the gift pops when a chest is earned, and the ring starts over once the chest opens. The ring is an inline SVG with one dashed circle per segment (pathLength keeps the dash maths simple), coloured with the sum card's own colours through its CSS custom properties, so it follows the streak, spicy sum and boss looks. The sum card now always keeps a little room below it, as it already did in rounds with booster cards.
  - The active night market item always shows as a seal on the sum card, not only items with an end-of-round cut, and the small icon in the strip is removed. Only items with an end-of-round cut can crack. The seal pops whenever its item adds or takes XP, which the strip icon used to do.
  - The New in the app window has entries for this version; the one about the seal only shows once the night market is open.
  - Booster card badges on the sum card use the same size, type size and weight as the night market seal, so both rows of the card match.
  - The sum card keeps a little more room above it, so the seal no longer overlaps the progress bar now that the strip between them is gone.

## 2026-12-17

- **v90**
  - The button for new packs on the end-of-round screen opens the pack straight away, on top of the booster screen, instead of only showing the collection. Closing the pack, or the back button, leaves you on the booster screen.
  - Bonus round: the live count of correct sums and the XP line are gone, so only the clock and the sum are on screen and the score stays hidden until the final count. Particles that flew to the XP line are replaced by a few sparkles at the answer. The end screen of the bonus round says that time is up while it counts, and the verdict heading appears with the final hit.
  - Round summary: the heading shows the neutral round-complete text while the rows are counted and switches to the verdict at the climax (or when the count is skipped), so a perfect round is not given away before the total is in.
  - Every finished smart round adds a fixed smart-round bonus to the round total, with its own row on the summary. Like the other round bonuses it counts before the time bonus and the booster card that raises the whole round.
  - The New in the app window has entries for this version; the one about the bonus round only shows for players who have earned a bonus round.
  - Night market items sit in the visual centre of their circle on every phone. Each brand ships its own emoji font with different metrics, so the offset is measured on the device: every icon is drawn once on a canvas to find its ink bounds relative to the baseline, the baseline position inside a one-line box is derived from the primary font's rounded ascent and descent the way the browser lays it out, and the icon is shifted with a CSS transform. The measurements are cached and taken ahead of time in idle callbacks, one icon at a time. The same applies to the item on the seal of the question card.

## 2026-12-15

- **v89**
  - The pack collection and the card choice before a round both list booster cards from the rarest to the most common, taken from one shared sorted list, so the order is the same on both screens. Cards of the same rarity keep their fixed order.
  - During a round, every booster card in play shows as a muted badge on the bottom edge of the sum card, filled with the sum card's own colour at that spot through CSS custom properties, so the badges follow the streak, spicy sum and boss looks. Each card icon sits on a dark coin tinted by its rarity, so it stays readable on every card colour. They sit next to each other like the night market seal at the top but have their own motion: a badge turns in like a card, and whenever a card adds XP its emblem pops with a ring in its rarity colour while the floating text shows the icons of the cards that paid out. Cards that can run out or be lost change on the spot: a spent shield spins away with a small shockwave, a lost perfect round turns grey, the early-answer card counts down, and a badge turns away as soon as it can no longer pay out. The badges replace the booster card icons in the top bar, which are removed. With more than one badge only the emblems are shown. In a round with cards the sum card keeps a little extra space below it for the whole round, so the badges never touch the answer field and the keypad does not shift. Plain CSS animations on transform and opacity that run once, no endless ones.
  - Floating texts from booster cards and night market items stay on screen longer than regular XP texts and only fade out at the end. The streak-saved text appears next to the badges, or above the sum card when there is no room beside them, and booster XP texts keep to the right of them.
  - The common rarity is shown in green instead of grey on booster cards, badge coins, the reveal shockwave and common items in the points shop. Card icons on the badge coins are centred on their visible shape instead of their font box: the first time an icon appears, a hidden copy of the badge gives the real position of the coin and the text baseline, and a small canvas in the same font shows where the icon's pixels sit relative to that baseline. The difference becomes a small CSS translate per icon, measured with the emoji font of the device itself and kept for the rest of the session.

## 2026-12-14

- **v88**
  - The Android back button goes up one level per press: deeper menus lead back to the profile page, the profile page to the table selection, the table selection to the profile selection, and on the profile selection it closes the app. The profile selection first closes its own form, delete confirmation or manage mode.
  - History entries for the back button are only added right after a tap or key press and are no longer pushed again inside the popstate handler. Chrome skips entries that a page adds without user activation and stops honouring an earlier tap after a back navigation, which made a second back press without a tap in between close the app. A reserve of entries is topped up on each tap and rewound when the profile selection is reached.
  - Christmas theme: snow caps on cards and buttons are inset relative to each element's corner radius, so their ends rest on the rounded corners instead of floating above them.
  - Christmas theme: scrolling lists get extra bottom padding, so their last tile (such as Privacy in the settings) can scroll above the snow drift.
  - Christmas theme: the gesture for the small surprise in the snow on the welcome screen has a larger touch area.
  - Christmas theme: a bigger, friendlier snowman now always stands in the snow on the welcome screen and blinks now and then. Each tap plays the next of a series of short cartoon animations with sound, made with the Web Animations API on separate SVG groups (transform and opacity only, no endless animations) and the existing synthesized sound effects. The snowman sits below the app layer, so the existing pointer handler hit-tests it; it hides while a new profile is being created, and calm mode and reduced motion only play the sound. The snow drift on the welcome screen is taller, with the snowmen standing in it.
  - Night market: the countdown to new wares no longer has a moon icon in front of it.
- **v87**
  - The page height follows the visible part of the screen (visual viewport) instead of relying on the dynamic viewport unit alone. It is measured again on every resize, when the app comes back to the foreground and shortly after launch, so a status bar that appears late no longer pushes the bottom buttons off screen. When the visible area is smaller than the window the browser reports, overlays are kept inside it too.
- **v86**
  - Booster cards chosen for a round are taken from the collection when the round starts instead of when it ends, so stopping a round no longer keeps them for the next one.
  - Stopping a round after the night market seal has cracked applies the seal's end-of-round penalty to the XP earned in that round so far, the same way finishing the round would.
  - The close button of a regular round asks for a second tap before it stops the round, like the bonus round. The Android back button works the same way and shows a short hint. A pending answer delay no longer opens the next question or the summary after the round was stopped.
  - The round clock pauses while the app is hidden (a call, the screen turning off), so the time bonus and the time per sum only count time spent in the app.
  - The service worker revalidates with the server when it refreshes its cache in the background, bypassing the browser's HTTP cache, and keeps running until the new files are stored. An update now shows on the next launch instead of possibly one launch later. Opening an unknown page while offline falls back to the app.
  - Deleting a profile removes every storage key with that profile's prefix, including keys added in later versions.
  - The app asks the browser for persistent storage once a profile is chosen, so progress is not cleared when the device runs low on space.
  - Backups can contain all profiles in one file (a new file format version next to the single-profile one). With more than one profile the backup card offers a choice between the current profile and all profiles. Restoring such a file handles each profile like a single-profile restore: same id or same name is replaced, the rest is added.
  - The welcome screen has a button to restore a backup straight away, for a new phone or a reinstalled app.
  - A short "New in the app" window in the app's language, shown once per profile after an update, with only the points that apply to that player. New profiles skip it. Its icon pops in once and does not loop.
  - Style rules and animations that no screen uses any more are removed.
  - The web app manifest also has the app name, short name and description in English and German. Browsers that support manifest localization show them for those languages; others keep the Dutch name.
  - A small seasonal surprise on the start screen around the turn of the year, in all three languages. It uses the existing particle effects and sounds and stops as soon as the start screen is left.
  - A small surprise hidden in the snow of the winter theme on the welcome screen. It only appears after a deliberate gesture and lasts until the app is closed.
  - English and German texts proofread, with clearer wording in a number of places. The explanation of booster cards in all three languages now says that played cards are used up when the round starts.
  - The changelog is also available in Dutch and German. The app shows the file for the chosen language and falls back to the English one if it cannot be loaded.
- **v85**
  - Performance on mid-range phones: infinite animations that changed box-shadow, background-position, text-shadow or drop-shadow filters made the browser restyle and repaint on the main thread every frame. They are replaced by versions that only animate transform and opacity on the compositor.
  - Glows (the NEW badge, new and rare cards in the collection, on the pack opening screen and in the card view) are fixed shadows, or a separate glow layer whose opacity pulses.
  - The moving shine on the title on the profile screen and on the points shop and night market titles is a white copy of the text under a moving soft mask, with the copy moving the other way so the letters stay in place.
  - The gold name on legendary cards no longer flows; the shine across the card still moves.
  - The twinkling star background is a static star pattern in the page background plus a few small twinkling stars, instead of a full-screen layer that changed every frame.
  - The rotating rays behind the pack opening screen are drawn once on a canvas that rotates, instead of a very large conic gradient layer.
  - The particle canvas is hidden while it is empty, so the compositor can skip it.
  - The start button pulse only scales the button, on its own layer, so it no longer clashes with the animated colour filters of bought button colours.
  - Infinite animations that still need a repaint (some name styles, auras and halos) are stepped at a reduced frame rate by a small driver that pauses them and advances their time.

## 2026-12-13

- **v84**
  - A pack that is drawn but not fully revealed is kept as a pending pack with the same cards, so leaving the opening screen with the back gesture or the back button, or closing the app halfway, no longer loses it. Its cards join the collection once the reveal is finished or skipped.
  - The pack opening screen has a back button in the top corner, like the profile screen.
  - The overview has the same back button in its header instead of the large close button at the bottom, which leaves more room for the grid.
  - The first time the menu music starts, it comes in with a soft intro without kick and snare: the level swells, a low-pass filter opens, the electric piano plays broken chords and a walking bass leads into the first bar of the loop. Phones that only allow sound after the first tap start the intro at that tap.
  - The back button on the pack opening screen keeps its place in the top corner when the Christmas theme is on, using a more specific selector than the theme's snow cap rule.
- **v83**
  - New Christmas theme with its own switch in the settings. It turns on by itself around the holidays; the switch overrides that for the current season and is stored with the device's visual settings, outside the profiles and the backup.
  - The indigo interface colours are now CSS custom properties named after their original value, so the regular look stays exactly the same. The theme swaps them for deep greens with the same perceived lightness. Rarity, cosmetic, night market, prestige and streak colours are not touched.
  - Decorations are separate layers that only animate transform and opacity: a string of lights that chases along with the beat of the music that is playing, falling snow in a few grouped layers, and snow caps on cards and buttons plus a snow drift that slowly build up while the app is open. During a round the snow stays behind the buttons and the labels on the top edge of the question card stay on top of its snow cap, the bonus round has no falling snow, and calm mode and reduced motion show a still version.
  - The logo wears a Santa hat (also on the splash screen), the XP bars turn red, selected tables alternate red and green, the points shop becomes a Christmas market with a striped awning, and candy canes hang on a few buttons and cards.
  - The music engine adds Christmas bells that follow the beat and the chords of every track: sleigh bells synthesised as a strap of small ringing bells shaken by rattling pellets (computed once while the device is idle, then only played back), a glockenspiel with the sound of a struck metal bar, a tubular bell at the start of each loop, and in every other loop the opening of Jingle Bells on the chord tones of the track. Turning the theme on plays the phrase "jingle all the way".
- **v82**
  - The boss sound effect is now a war drum pattern without a fixed pitch, so it fits any key of the music: deep drum hits with a skin slap and a low rumble, plus short rim clicks, built from new drum helpers.
  - The war drum hits are retuned after comparing with reference recordings: most energy now sits in the range a phone speaker can play, with a stronger skin slap and body, a quick pitch drop on impact and a second drum a few milliseconds later; the rhythm follows a heavier pattern.
  - The boss pattern is fuller, built like a taiko ensemble: a small high drum keeps a growing sixteenth-note base rhythm, while the big drum plays full strokes, quick double strokes and rim clicks towards a doubled final hit. The big drum is tuned lower with a longer ring and a softer skin slap, and the whole pattern plays at a slower tempo.
  - The spicy sum sound effect is now a castanet roll with two accents before the short guitar strum, built from very short wooden clicks instead of the sustained shaker noise.
  - The spicy question card stands out more: a warmer gradient, a red border with a fixed glow and two chili watermarks. When it appears, the chilies pop in and the label shakes once, using one-shot transform animations; calm mode and reduced motion show the still card.
- **v81**
  - Balancing: the round time bonus table has lower multipliers, most of all in the fastest tiers, so the steps between tiers are smaller. Faster rounds still earn more. The time bonus cards build on the new values, and the same tiers are highlighted in the round summary.
- **v79**
  - The label on the question card for a spicy sum shows one short word instead of two.
  - The boss sound effect is fuller and louder: a double drum hit, a rising growl, a low brass stab and the two bells, with a deeper dip in the music.
  - New sound effect when a spicy sum appears: a quick shaker rhythm followed by a short Spanish-style guitar strum, built from filtered noise and plucked oscillators.
  - German wording for spicy sums follows the pepper theme in the label, the cell details, the round summary and the item text. English and German card texts now name spicy sums and bosses, matching the Dutch cards.
- **v78**
  - The sheen on special shop cards and night market offers moves with a composited transform instead of an animated background-position. It now makes one clean sweep per cycle instead of stopping halfway across the card.
  - The flicker around night market item icons is a fixed glow on its own layer that only animates opacity, instead of an animated box-shadow.
  - Calm mode now also stops the shine on the small pack and the pulsing glow on the open button in the boosters screen.
  - The phone's reduce-motion setting now switches on every still version from calm mode, so the boosters button on the tables screen no longer wiggles there.
  - XP in the tables screen header, in the round's top bar and in the floating XP numbers uses the same thousands separator as the rest of the app.
  - The night market title uses a slightly smaller font on narrow screens, so its last letter is no longer cut off next to a large balance.
  - Wording: the Dutch collection heading in the night market matches its tab, a Dutch item description uses the spicy sum term, and a few German and English texts got grammar and consistency fixes.
  - Dutch card and item texts that apply to both spicy sums and bosses now name both, instead of a general term for hard sums.
  - The rotating border of the highest shop tier is a separate layer that turns with a composited transform, instead of a conic gradient driven by an animated registered custom property.
  - The pulsing glow around special cards in the pack collection uses a filter drop-shadow instead of an animated box-shadow, and the sheen on those cards moves with a composited transform instead of an animated background-position.
- **v77**
  - The spicy sum and boss sentence in the heatmap cell details uses the regular detail text style instead of bold coloured text.
  - The clear statistics button shows the hold instruction while it is being held and its normal label otherwise.
  - English wording: tricky sums are now called spicy sums.
- **v76**
  - The button that clears the statistics in the heatmap now has to be held down before the confirmation appears, like the prestige button. A red fill grows with transform while holding, with a soft tick and vibration per second; letting go early resets it and briefly shows a hint on the button. A quick or accidental tap no longer opens the confirmation, which is still required afterwards.
  - The heatmap cell details explain spicy sums and bosses in a short friendly sentence on the third line, which was usually empty, instead of a label in the title line.
- **v75**
  - One level pill everywhere: the round's top bar, the player selection cards and the round summary now use the same pill as the tables screen, including the prestige decoration.
  - In the round's top bar the decorations are drawn smaller so they fit the bar's height.
- **v74**
  - Spicy sums and bosses are now recognisable while the sum is on screen: the question card takes on a matching look (a warm card for spicy sums, a dark dragon card for bosses) with a label on its top edge that shows the XP multiplier. The label uses the same classification as the XP awarded for the answer. The themed card takes precedence over the streak colours; calm mode shows the label without its pop-in.
  - A short low sound effect plays when a boss appears: a drum hit, a growl and two bells a semitone apart, levelled with the other effects.
  - The heatmap marks bosses with a gold ring and a small icon inside the cell corner; spicy sums and bosses are named with their multiplier in the cell details.
  - Backup export now contains only the current profile: its own storage keys plus its entry from the profile list, in a new file format version. Restoring such a file replaces only the matching profile on the device (same id, otherwise same name) or adds it as a new profile; other profiles and device settings are left untouched. Older backups with all profiles can still be restored as before.
  - The explanatory text on the backup card is removed; the confirmation shown when restoring explains what will happen.
- **v73**
  - A running bonus round is stored in local storage while it is played (on every answer, every second, on pause and when the page is hidden). After a crash or a closed app the start screen offers to resume it with the same score and remaining time, paused until the player continues; the bonus music then starts at the matching point.
  - The rotating rays behind the bonus round are drawn once per phase on a small canvas that the compositor only scales up, instead of three full-resolution conic-gradient layers. This cuts the graphics memory of the bonus round, which may help when the phone changes its refresh rate mid-round. The rays are redrawn when the canvas context is restored.
  - The bonus pause window now shows again: the pause rule froze its entry animation on the first, invisible frame, so returning to the app mid-round only showed a darkened screen.
- **v72**
  - Prestige badges: the small star on the first two levels is gone, the ribbon sits centred under the badge, and the twinkling stars on the highest level are removed.
  - Every prestige border gets a soft light streak that slides over the ring: a layer the size of the border, masked to the ring only, moved with transform.
  - The rainbow border on the highest level now turns: a rotating conic gradient under the same mask. Calm mode and reduced motion show it standing still.
  - Balancing: pack contents for players who have reached prestige.
- **v71**
  - Longer build-up on the champion screen: a low rumble with a heartbeat in the dark, tiles that light up faster and louder one after another while a counter fills up, a charge phase with a riser, trembling tiles and growing shakes, then a short inhale where everything is pulled inward before the impact.
  - New sound effects for the rumble, riser, inhale and impact, built from swelling oscillators and looping filtered noise; the music dips during the build-up and returns at the impact. Skipping the animation stops the scheduled sounds and restores the music.
  - Charge glow on the tiles now animates opacity on a pseudo-element instead of box-shadow; the counter and glow only use transform and opacity.
  - Removed the small heading and the hint text from the champion screen.

## 2026-12-12

- **v70**
  - New end-of-round penalty type for night market items: the first mistake marks the round, and when the round ends a share of that round's total (after the time bonus) is removed. Only XP from the round itself can be lost; the level and XP from before the round are never touched, so a level gained during the round can be undone.
  - Items that used fixed or running penalties per mistake, or a fixed fee after each round, now use this end-of-round penalty. Item values are milder overall.
  - A seal badge with the active item's name on the question card (mirroring the streak badge) reminds the player that the round is at stake, without showing amounts. On the first mistake it cracks with a shake, a drawn SVG crack and its own sound effect, then stays red; the result is only revealed on the summary screen. Its glow only animates opacity on a pseudo-element; reduced-motion mode shows the static states.
  - The night penalty row moved to the bottom of the round summary, below the time bonus.
- **v69**
  - Bigger heatmap cells: the header row and the table-number column use a narrow fixed track instead of a full grid track, the nested panel chrome and double padding in the overview are removed, and cell numbers use a larger font.
  - The "more right answers needed" hint moved onto the title line of the detail box, which now reserves three lines instead of four.
  - Table stars on the start-screen tiles are twice the font size, slightly smaller on short or narrow screens.
- **v68**
  - The changelog is written as a list of changes per version and shown in the app as nested lists.
  - The "What's new" entry in the settings is now a full-width row aligned with the other settings rows.
  - Backup buttons have shorter labels and stay on one row, with tighter spacing on narrow screens.
  - Night market split into two tabs: the unchanged market and a collection of item cards that are switched on by tapping, like picking cards for a round; picking another item swaps it.
  - An info button on each card opens an enlarged view with a synthesised wind gust while the music's low-pass filter briefly closes and wavers.
  - The profile shows the night-market button and the active item (picture and name) on one tile; the switches and the on-count are gone.
  - The night-market enlarged view keeps its sound going while it is open: looping wind layers with slow filter and volume modulation, and an LFO on the music low-pass filter; closing the view fades both out and reopens the filter.
  - Start screen: stars and day streak sit under the table-picker title, the star help became a third pill next to All and None, and the "pick at least one table" message keeps its space while hidden (`visibility` instead of `display`), so the buttons no longer shift.
  - The heatmap detail box reserves room for four lines, so the overview no longer jumps when the "more right answers needed" line appears.
- **v67**
  - Smoother on slower phones, with unchanged visuals.
  - The effects canvas stops its animation-frame loop when there is nothing to draw and wakes when an effect starts.
  - The shine on progress and XP bars moves as a composited transform instead of an animated background-position.
  - The start button pulse is timed to the music's bar instead of being checked every frame.
  - Shop titles skip redraws while their shine is outside the text.
  - Music notes are scheduled further ahead on a slower timer, so short main-thread stalls no longer cause gaps; notes queued beyond the old window are cancelled when music stops.
- **v66**
  - A small help button next to the table picker opens a translated dialog explaining how table stars are earned.
  - Earned table stars are now kept per range in their own stored record, so a sum that slips back only changes its heatmap colour and never removes a star. Clearing stats or starting over still resets them.
  - The settings gain a button that shows this changelog inside the app.
  - The changelog file is precached by the service worker and rendered from Markdown without the date headings, so it also works offline.
- **v65**
  - Per-sum answer history (a short rolling window stored in the heatmap entry) now drives the "known" rule, heatmap colours and the smart round, so old mistakes stop counting once a sum is answered well again.
  - Existing entries get a history estimated from their totals.
  - Normal rounds draw sums from the selected tables with extra weight for recent mistakes and unknown sums, spread repeats apart, and bring a wrongly answered sum back a few questions later.
- **v64**
  - Backup in the settings: all profiles and their stored progress are serialised to a JSON file (download, or the Web Share API where available) and restored from a file picker after validation, so progress can move to another phone or to the store app.
- **v63**
  - Bonus round: ray, glow and card-border layers no longer inherit the animated hue transition, the ray size is computed with `hypot()` again, and the background colour change is stepped, so the compositor stops repainting full-screen layers on every frame during phase changes.
- **v62**
  - Effects canvas: the clear now runs in device pixels with the transform reset, and the scale is reapplied every frame, also after the canvas is rebuilt, so falling coins no longer leave trails.
- **v61**
  - Prestige mode: a per-profile prestige record (count, banked XP, best run), archived heatmaps and a one-step undo point.
  - The wallet is calculated from level XP plus banked XP minus spending, and prestige adds level borders and exclusive frames.
  - New champion card rendered from profile data for sharing.
- **v60**
  - Shop frames and glows: the glow moved to its own layer that only animates opacity (no more animated `box-shadow`), scales with the avatar size and stays static at full strength in calm mode.

## 2026-12-11

- **v59**
  - New "known" rule for sums (shared by the heatmap and the table stars), with a per-profile list so sums that were known under the old rule keep counting.
  - The heatmap detail shows how many more correct answers are needed.
- **v58**
  - Per-table star cap stored per profile: after each round only the table furthest behind among the practised tables can gain one star.
  - Existing profiles are initialised from their current stars.
- **v57**
  - Performance on older phones: bonus-round and pack-opening effects redrawn with fewer layers and compositor-friendly animations (`transform`/`opacity`), same visuals.
- **v56**
  - Audio settings tile condensed.
  - Profile picture opens in a full-size viewer.
  - The title is split into per-letter elements, each with its own gradient, so letters can play notes and run small animations.
- **v55**
  - Tapping the header logo plays short logo animations via the Web Animations API on a separate layer, each with a sound effect whose level is calibrated by offline rendering.
- **v54**
  - Calm mode (`body.no-motion` and `prefers-reduced-motion`) gets static versions of every moving cosmetic, keeping full colour and glow.
- **v53**
  - Champion celebration stored as seen per profile so it plays once, followed by a one-time pack tip.
  - Night-market items are mutually exclusive and endgame packs need more XP.
- **v52**
  - One-time points-shop hint stored per profile, and an XP bonus for rounds answered entirely on the number keypad.
- **v51**
  - Inline SVG flags on the language chips, and a language picker on the welcome screen before any profile exists, preselected from the device language.
- **v50**
  - Internationalisation: Dutch, English and German dictionaries with plural forms and localised number formatting, language from `navigator.languages` or the saved choice.
  - Profiles and progress are language independent.
  - Privacy page translated.
- **v49**
  - The treasure-chest bonus animation is now a gift box that wiggles and opens instead of a rotating symbol strip.
- **v48**
  - App icons regenerated as full-bleed squares (maskable), so launchers and stores show no white corners.
- **v47**
  - Privacy note in the settings and a standalone privacy policy page for the store listing.
- **v46**
  - Audio on/off toggles removed.
  - The volume sliders are the single control and zero means muted.
  - Saved "off" states are migrated to zero volume.

## 2026-12-10

- **v45**
  - Animated custom properties registered with `@property` so conic borders rotate smoothly and bonus-round hues interpolate.
  - Button shine moved from `left` to `transform` (no layout per frame).
  - Duplicate `@keyframes` removed.
  - Summary score and XP formatting fixed.
- **v44**
  - Dutch UI strings made consistent: one name per bonus, sentence-case item names, spelling fixes.
- **v43**
  - All sound settings merged into one audio tile.
  - The menu track no longer plays during rounds, the splash sound was retuned to it, one music track was removed and saved choices for removed tracks fall back to the mix.
- **v42**
  - Splash sound synthesised to follow the logo animation and hand over to the menu music.
  - Separate menu-music gain with its own persisted slider.
  - Fix: sliders now restore their saved value after a restart.
- **v41**
  - Splash screen: logo intro built from CSS/canvas effects that hands the logo over to its place on the profile screen.
  - Tap to skip, and a short fade in calm or reduced-motion mode.
- **v40**
  - Per-profile table range setting (short or full range) with all progress kept when switching, plus a per-profile ledger so star rewards, bonus rounds and packs are paid out only once, also after switching or clearing statistics.
  - Fixes: stars refresh after clearing statistics.
  - Deleting a player removes bonus-round data.

## 2026-12-09

- **v39**
  - Night market restyled (dark theme, lantern string) with new items and a new synthesised music track.
- **v38**
  - Night market gated behind a higher level.
  - Treasure chest back on the victory screen.
  - Bonus round ends with the victory music.
- **v37**
  - Victory screen count-up switched to a slower linear tween.
  - Booster-card prompt restored.
  - Overview button added.
- **v36**
  - New victory screen sequence with tension build-up, hit-stop pauses and layered sound.
- **v35**
  - XP bar spans the full width.
  - The start button pulse is synced to the menu-music tempo.
- **v34**
  - Bonus round uses the number keypad with a confirm button.
  - Pack counter pill.
  - Larger profile header.
- **v33**
  - Bonus round: a timed race unlocked per table once it has all its stars.
- **v32**
  - Points shop rebuilt with more upgrades and lower prices.
  - Start-button glow no longer clipped by its container.

## 2026-12-08

- **v31**
  - Animations rebuilt with spring easing.
  - Pack counter simplified.
  - Table glow only on fully starred tables.
- **v30**
  - Dutch text fixes and richer booster-card animations.
- **v29**
  - Profile page without the upgrades list.
  - Shop button placed between statistics and settings.
- **v28**
  - Profile page.
  - Per-card "new" flag for unseen cards.
  - Version shown in the settings.
- **v27**
  - Compliment banner removed from statistics.
  - Booster button with a badge for new cards.
  - "pakje" used consistently for packs.
- **v26**
  - Pack rewards for fast rounds rescaled.
- **v25**
  - Extra speed-bonus tier and rescaled fast-round packs.
  - Heatmap and round summary in the night theme.
  - The smart round only picks sums that were asked before.
- **v24**
  - Music track changes without overlap.
  - Sound effects no longer transposed to the music key.
  - Softer tap sound for navigation buttons.
- **v23**
  - Audio chain: master limiter against clipping and normalised effect levels.
  - Tap sound on all buttons.
  - Music matched in key and tempo, with crossfades.
- **v22**
  - Version label moved to the bottom of the profile screen.
- **v21**
  - Version label and an offline-cache check (service worker) in the settings.
- **v20**
  - Card shine layer moved above the card text again.
- **v19**
  - Booster-card readability: text panel behind the text, background pattern fades out, text shadow.
- **v18**
  - New symmetric logo as inline SVG for the header, favicon and app icon.
  - Neutral style for locked cards.
- **v17**
  - After all stars, packs keep coming from XP earned and fast rounds.
- **v16**
  - Simpler explainer when the first pack is opened.
- **v15**
  - Card collection as a compact grid with a large preview.
  - Unique card designs, more cards and combination types.
  - Higher rewards.
  - First card flips automatically.
  - Number keypad is the default input.

## 2026-12-07

- **v14**
  - Music ducking follows the volume setting.
  - Keypad input without delay.
  - Hidden bonus screen for full mastery.
- **v13**
  - Booster packs that bundle cards.
- **v12**
  - Reward formula rebalanced (smaller time bonus, bigger difficulty and speed bonus).
  - Tidier victory screen.
- **v11**
  - Booster cards.
- **v10**
  - Settings menu, menu music, calm mode and a Start button.
- **Before v10**
  - Single-file offline PWA (service worker cache, `localStorage` per profile) with rounds, XP, levels, streaks, statistics and heatmap.
  - Number keypad and smart round.
  - Synthesised music tracks.
  - Points shop for avatars, frames, name effects and button themes.

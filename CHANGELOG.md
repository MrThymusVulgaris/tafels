# Changelog

Changes to Tafels Oefenen, newest first, with a short technical note per version. The version (`v1.N`) is shown in the app, at the bottom of the profile screen and in the settings.

## 2026-12-12

- **v67** – Smoother on slower phones: the effects canvas stops its animation-frame loop when there is nothing to draw and wakes when an effect starts, the shine on progress and XP bars moves as a composited transform instead of an animated background-position, the start button pulse is timed to the music's bar instead of being checked every frame, shop titles skip redraws while their shine is outside the text, and music notes are scheduled further ahead on a slower timer so short main-thread stalls no longer cause gaps (notes queued beyond the old window are cancelled when music stops). Visuals are unchanged.
- **v66** – A small help button next to the table picker opens a translated dialog explaining how table stars are earned. Earned table stars are now kept per range in their own stored record, so a sum that slips back only changes its heatmap colour and never removes a star; clearing stats or starting over still resets them. The settings gain a button that shows this changelog inside the app; the file is precached by the service worker and rendered from Markdown as one continuous list without the date headings, so it also works offline.
- **v65** – Per-sum answer history (a short rolling window stored in the heatmap entry) now drives the "known" rule, heatmap colours and the smart round, so old mistakes stop counting once a sum is answered well again; existing entries get a history estimated from their totals. Normal rounds draw sums from the selected tables with extra weight for recent mistakes and unknown sums, spread repeats apart, and bring a wrongly answered sum back a few questions later.
- **v64** – Backup in the settings: all profiles and their stored progress are serialised to a JSON file (download, or the Web Share API where available) and restored from a file picker after validation, so progress can move to another phone or to the store app.
- **v63** – Bonus round: ray, glow and card-border layers no longer inherit the animated hue transition, the ray size is computed with `hypot()` again, and the background colour change is stepped, so the compositor stops repainting full-screen layers on every frame during phase changes.
- **v62** – Effects canvas: the clear now runs in device pixels with the transform reset, and the scale is reapplied every frame, also after the canvas is rebuilt, so falling coins no longer leave trails.
- **v61** – Prestige mode: a per-profile prestige record (count, banked XP, best run), archived heatmaps and a one-step undo point; the wallet is calculated from level XP plus banked XP minus spending, and prestige adds level borders and exclusive frames. New champion card rendered from profile data for sharing.
- **v60** – Shop frames and glows: the glow moved to its own layer that only animates opacity (no more animated `box-shadow`), scales with the avatar size and stays static at full strength in calm mode.

## 2026-12-11

- **v59** – New "known" rule for sums (shared by the heatmap and the table stars), with a per-profile list so sums that were known under the old rule keep counting; the heatmap detail shows how many more correct answers are needed.
- **v58** – Per-table star cap stored per profile: after each round only the table furthest behind among the practised tables can gain one star; existing profiles are initialised from their current stars.
- **v57** – Performance on older phones: bonus-round and pack-opening effects redrawn with fewer layers and compositor-friendly animations (`transform`/`opacity`), same visuals.
- **v56** – Audio settings tile condensed, profile picture opens in a full-size viewer, and the title is split into per-letter elements, each with its own gradient, so letters can play notes and run small animations.
- **v55** – Tapping the header logo plays short logo animations via the Web Animations API on a separate layer, each with a sound effect whose level is calibrated by offline rendering.
- **v54** – Calm mode (`body.no-motion` and `prefers-reduced-motion`) gets static versions of every moving cosmetic, keeping full colour and glow.
- **v53** – Champion celebration stored as seen per profile so it plays once, followed by a one-time pack tip; night-market items are mutually exclusive and endgame packs need more XP.
- **v52** – One-time points-shop hint stored per profile, and an XP bonus for rounds answered entirely on the number keypad.
- **v51** – Inline SVG flags on the language chips, and a language picker on the welcome screen before any profile exists, preselected from the device language.
- **v50** – Internationalisation: Dutch, English and German dictionaries with plural forms and localised number formatting, language from `navigator.languages` or the saved choice; profiles and progress are language independent. Privacy page translated.
- **v49** – The treasure-chest bonus animation is now a gift box that wiggles and opens instead of a rotating symbol strip.
- **v48** – App icons regenerated as full-bleed squares (maskable), so launchers and stores show no white corners.
- **v47** – Privacy note in the settings and a standalone privacy policy page for the store listing.
- **v46** – Audio on/off toggles removed; the volume sliders are the single control and zero means muted. Saved "off" states are migrated to zero volume.

## 2026-12-10

- **v45** – Animated custom properties registered with `@property` so conic borders rotate smoothly and bonus-round hues interpolate; button shine moved from `left` to `transform` (no layout per frame); duplicate `@keyframes` removed; summary score and XP formatting fixed.
- **v44** – Dutch UI strings made consistent: one name per bonus, sentence-case item names, spelling fixes.
- **v43** – All sound settings merged into one audio tile; the menu track no longer plays during rounds, the splash sound was retuned to it, one music track was removed and saved choices for removed tracks fall back to the mix.
- **v42** – Splash sound synthesised to follow the logo animation and hand over to the menu music; separate menu-music gain with its own persisted slider. Fix: sliders now restore their saved value after a restart.
- **v41** – Splash screen: logo intro built from CSS/canvas effects that hands the logo over to its place on the profile screen; tap to skip, and a short fade in calm or reduced-motion mode.
- **v40** – Per-profile table range setting (short or full range) with all progress kept when switching, plus a per-profile ledger so star rewards, bonus rounds and packs are paid out only once, also after switching or clearing statistics. Fixes: stars refresh after clearing statistics; deleting a player removes bonus-round data.

## 2026-12-09

- **v39** – Night market restyled (dark theme, lantern string) with new items and a new synthesised music track.
- **v38** – Night market gated behind a higher level; treasure chest back on the victory screen; bonus round ends with the victory music.
- **v37** – Victory screen count-up switched to a slower linear tween; booster-card prompt restored; Overview button added.
- **v36** – New victory screen sequence with tension build-up, hit-stop pauses and layered sound.
- **v35** – XP bar spans the full width; the start button pulse is synced to the menu-music tempo.
- **v34** – Bonus round uses the number keypad with a confirm button; pack counter pill; larger profile header.
- **v33** – Bonus round: a timed race unlocked per table once it has all its stars.
- **v32** – Points shop rebuilt with more upgrades and lower prices; start-button glow no longer clipped by its container.

## 2026-12-08

- **v31** – Animations rebuilt with spring easing; pack counter simplified; table glow only on fully starred tables.
- **v30** – Dutch text fixes and richer booster-card animations.
- **v29** – Profile page without the upgrades list; shop button placed between statistics and settings.
- **v28** – Profile page; per-card "new" flag for unseen cards; version shown in the settings.
- **v27** – Compliment banner removed from statistics; booster button with a badge for new cards; "pakje" used consistently for packs.
- **v26** – Pack rewards for fast rounds rescaled.
- **v25** – Extra speed-bonus tier and rescaled fast-round packs; heatmap and round summary in the night theme; the smart round only picks sums that were asked before.
- **v24** – Music track changes without overlap; sound effects no longer transposed to the music key; softer tap sound for navigation buttons.
- **v23** – Audio chain: master limiter against clipping, normalised effect levels, tap sound on all buttons, music matched in key and tempo with crossfades.
- **v22** – Version label moved to the bottom of the profile screen.
- **v21** – Version label and an offline-cache check (service worker) in the settings.
- **v20** – Card shine layer moved above the card text again.
- **v19** – Booster-card readability: text panel behind the text, background pattern fades out, text shadow.
- **v18** – New symmetric logo as inline SVG for the header, favicon and app icon; neutral style for locked cards.
- **v17** – After all stars, packs keep coming from XP earned and fast rounds.
- **v16** – Simpler explainer when the first pack is opened.
- **v15** – Card collection as a compact grid with a large preview; unique card designs, more cards and combination types; higher rewards; first card flips automatically; number keypad is the default input.

## 2026-12-07

- **v14** – Music ducking follows the volume setting; keypad input without delay; hidden bonus screen for full mastery.
- **v13** – Booster packs that bundle cards.
- **v12** – Reward formula rebalanced (smaller time bonus, bigger difficulty and speed bonus); tidier victory screen.
- **v11** – Booster cards.
- **v10** – Settings menu, menu music, calm mode and a Start button.
- **Before v10** – Single-file offline PWA (service worker cache, `localStorage` per profile) with rounds, XP, levels, streaks, statistics and heatmap; number keypad; smart round; synthesised music tracks; points shop for avatars, frames, name effects and button themes.

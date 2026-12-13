# Changelog

Changes to Tafels Oefenen, newest first, with a list of technical changes per version. The version (`v1.N`) is shown in the app, at the bottom of the profile screen and in the settings.

## 2026-12-13

- **v75**
  - One level pill everywhere: the round's top bar, the player selection cards and the round summary now use the same pill as the tables screen, including the prestige decoration.
  - In the round's top bar the decorations are drawn smaller so they fit the bar's height.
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

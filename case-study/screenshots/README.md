# Otium: version screenshots

Screenshots of every version of the app, for the case study. Each version was rebuilt from its saved state in Git and captured the same way:

- **3× pixel density**: 960px wide for the 320px panel. Sharp in Figma, slides or a portfolio site.
- **Light and dark** for every screen (`-light.png` / `-dark.png`).
- **Same demo data and moment** in every version: about 21 minutes into a session, with **Eye break having just gone off** (so its Snooze button shows). The demo uses two custom reminders where they exist: *Stretch* (on, 30 min) and *Take a walk* (off, 90 min).
- **The panel only.** The menu bar icon and macOS notifications aren't included; take those with Cmd + Shift + 5.

The "Next at" times shown aren't the real time of day, because the demo clock was moved forward.

This folder is part of the public GitHub repository. For the problem and reasoning behind each version, see the [feature story](../FEATURES.md).

## Versions

| # | Folder | Version | Saved | What changed |
|---|---|---|---|---|
| 1 | `01-pause-v1` | First build, called **Pause** | 21 Nov 2026, commit `97a9f6b` | Three fixed timers (Stand up 45, Water 60, Eye break 20) with start/pause/reset, live countdown, notifications, Snooze, and a Settings screen for the three intervals. |
| 2 | `02-renamed-otium` | Renamed to **Otium** | 21 Nov 2026, commit `e3b60a3` | New name (Latin for leisure) in the panel, menus and app. Otherwise the same as v1. |
| 3 | `03-custom-reminders` | **Custom reminders** | 21 Nov 2026, commit `08fd096` | On/off switch for each built-in reminder; add, rename and delete your own (up to 10); "All reminders are off" state; the list scrolls when it's long. |
| 4 | `04-reminder-sounds` | **Reminder sounds** | 21 Nov 2026, commit `2e887b4` | A sound for each reminder (Chime, Droplet, Rise, Bowl or None), previewed as you pick. |
| 5 | `05-quit-in-header` | **Quit in the header** | 21 Nov 2026, commit `3c37200` | Quit moved from a footer link to a power icon beside Settings; the footer is gone. |
| 6 | `06-icons-and-glance-view` | **Icons and Glance view** | 21 Nov 2026, commit `3c37200` | An icon for every reminder (21 to choose from), icons in List cards, and a new **Glance** view: a grid of rings that empty like a clock, with minutes only. A List/Glance switch in the header. |
| 7 | `07-compact-list-view` | **Compact List view** | 21 Nov 2026, commits `06857cb` (icon) and `87d238b` (list) | The card list became compact rows (a hybrid of explored layouts B4 and D4): ring gauge with the icon, name, countdown and pause. Hover reveals "every N min" and Snooze; the ring turns into Reset. About 55% shorter. New app icon (Orbit × Dusk). |
| 8 | `08-themes` | **Themes** | 21 Nov 2026, commit `b819434` | Appearance section in Settings: six colour themes (Sage, Dusk, Dawn, Travertine, Tide, Graphite), Follow the day and a Glass background, all with live preview. `5-theme-*` shows each theme; `6-glass-simulated` shows Glass (simulated, since macOS's real blur can't be captured). A Serif typeface was built, then removed. |
| 9 | `09-split-editing` | **Split editing** | 21 Nov 2026, commit `b819434` | Settings split in two (option 3 of the Settings exploration): ✎ Edit reminders turns the list into compact editable lines that open in place (interval −/+, sound, icon, delete; Cancel / Done), and the palette button opens a short Appearance screen that saves instantly. Replaces the single long Settings form. |
| 10 | `10-reset-button` | **Reset button** | 23 Nov 2026, commit `cf40f40` | ↺ Reset is back beside pause/play on every row (it had been hidden behind hovering the ring). Snooze moved to the row's second line ("every 20 min · Snooze 5 min") so names never get cut off; a row stays open after its reminder goes off. List-view shots only (`1-timers`, `1a-list-hover` with Water hovered). |
| 11 | `11-instant-editing` | **Instant editing** | 23 Nov 2026, commit `ca7dba0` | Edit reminders drops Cancel / Done: the switch, interval, sound, icon, name, add and delete all apply straight away (option G of the on/off exploration), with a 4-second Undo after switching off or deleting. Half-typed entries keep their last valid value. Shots: `2b-edit-reminder-open`, `2d-edit-undo`. |
| 12 | `12-start-when-opens` | **Start when Otium opens** | 24 Nov 2026, commit "Start when Otium opens" | A per-reminder checkbox, ticked by default (existing reminders too): untick it and that reminder waits with ▶ after Otium opens at login, instead of counting down by itself. Shots: `2e` (ticked), `2f` (unticked), `1-timers-test123-waiting` (Test123 waiting with its full 30:00). |
| 13 | `13-accessibility` | **Accessibility pass** | 28 Nov 2026, branch `feature/accessibility-fixes` | Fixes from an accessibility review: small grey text darkened to 4.5:1 in every theme, fields, the sound menu, the checkbox and the off switch get edges you can see (3:1), a solid accent focus ring that's never cut off, arrow keys in the List/Glance switch, themes and icons, focus that follows you between screens and after a delete, and an Undo that lasts 10 seconds, waits while you hover it, is read out by VoiceOver and works with ⌘Z. Shots show keyboard focus: `1-timers-keyboard-focus`, `2b-edit-reminder-open-focus`, `2c-appearance-theme-focus`, `2d-edit-undo-after-delete`. Timers show their full length (not the 21-minute demo moment). |
| 14 | `14-cooldown` | **Cooldown** | 5 Dec 2026, branch `feature/cooldown-period` | From usability testing: after a reminder goes off, a short break (Off, 1–5 or 10 min, set per reminder in Edit reminders; Stand up defaults to 3) before the next countdown starts. The row shows **Break** with the time left and a softer grey ring; ▶ ends the break early. Shots are 45 minutes into a session with Stand up just gone off: `1-timers-stand-up-on-break`, `1b-glance-on-break`, `2b-edit-cooldown-setting`. |
| 15 | `15-break-look` | **A break that looks like rest** | 7 Dec 2026, branch `feature/cooldown-visible` | The cooldown worked but was invisible until a reminder went off. Rows now say "+ 2 min break" ahead of time; on a break the row or card takes a soft theme-colour tint, an **On break** pill, and a dotted ring that slowly breathes (7 s). Chosen from four mockups (grey ring, tinted row, warm ring, dotted ring): tinted row plus dotted breathing ring. Shots at 2× with a 1-minute demo reminder on its break: `1-timers-on-break-dotted`, `1b-glance-on-break-dotted`. |
| 16 | `16-full-screen-break` | **Full-screen break** | 8 Dec 2026, branch `feature/fullscreen-break` | The second idea from usability testing. A per-reminder option: during the cooldown a soft grey layer covers every screen with the reminder, the breathing ring and a large countdown. Esc or Close puts it away (the break carries on), End break starts now; nothing to type, so it never traps anyone. Shot full-screen at 2× on a 1-minute demo: `1-full-screen-break`. |
| 17 | `17-break-pets` | **Break pets** | 9 Dec 2026, branch `feature/break-pet` | A gentler alternative to the full screen: pick one of eight original pets in Appearance (cat, puppy, bunny, owl, penguin, Pebble, Sprout, Puff) and it pops up in the screen's corner when a reminder goes off, staying for the break. One pet for all reminders, so custom reminders work too (matching a pet to each reminder was dropped for that reason). Each blinks and has its own trait animation. Chosen from two rounds of mockups. Shots at 2×: `1-pet-on-break` (Pebble, mid-break), `2-appearance-break-pet`. |
| 18 | `18-focus-mode` | **Focus mode** | 12 Dec 2026, branch `feature/focus-mode` | One mode that pauses every timer for a meeting or deep work, then starts them all fresh. It merges two ideas from the future list (stop/start everything, and freeze during meetings) because they were the same thing. Four versions were mocked first (header button, Focus pill with a menu, a card on top, menu bar); the pill with a 30 min / 1 hour / until-I-end-it menu won. Shots at 2×: `1-focus-menu`, `2-focus-on`, light and dark. |
| 19 | `19-quieter-header` | **A quieter header** | 15 Dec 2026 | The header held six controls of four different kinds (a status pill, a view switch, two screens and Quit). Four layouts were mocked (bottom toolbar, side rail, a … menu, labelled bottom tabs) and the A, C and D ones were turned into clickable prototypes. The … menu won: Focus and the List/Glance switch, which are used often, stay; Edit reminders, Appearance and Quit move into the menu. Shots at 2×, light and dark: `1-header`, `2-more-menu`. |
| 20 | `20-about` | **About Otium** | 25 Dec 2026 | For people the app is shared with: what it is, the version, when it was released and who made it, in a new item of the … menu. Shots at 3×, light and dark: `about-menu`, `about-screen`. |
| 21 | `21-settings-and-away` | **Settings, and pausing when you're away** | 26 Dec 2026 | Countdowns wait while you're away, with a one-time note that explains it. It's a choice for the whole app, so it got a Settings screen instead of a line in every reminder; Appearance moved in too. Shots at 3×, light and dark: `1-more-menu`, `2-settings`, `3-waiting`, `4-welcome-back`. |
| 22 | `22-first-run-tutorial` | **First-run tutorial** | 27 Dec 2026 | A new install opens by itself and teaches Otium in five hands-on steps, using a practice reminder on its own clock. Replay it from the … menu. Tried first as a clickable prototype (`onboarding-exploration`). Shots at 3×, light and dark: `1-welcome`, `2-change-a-timer`, `3-watch-it-count`, `4-it-goes-off`, `5-make-it-yours`, `6-more-menu`. |
| 23 | `23-tutorial-spotlight` | **Tutorial with Back and spotlight** | 29 Dec 2026 | Seven steps, each with Back, ending with a spotlight on Focus and the … menu, plus the Open when you log in switch. Shots at 3×, light and dark, one for each step. |
| 24 | `24-delete-any-reminder` | **Delete any reminder** | 29 Dec 2026 | Every reminder can be deleted, with Undo and a way to restore the built-in ones. Shots at 3×, light and dark: `1-delete-button`, `2-undo-and-restore`, `3-nothing-left`. |

## Screens in each folder

| File | Screen | Versions |
|---|---|---|
| `1-timers` | Main panel with live timers; Eye break showing Snooze | All |
| `1a-list-hover` / `1a-list-ring-hover` | List row expanded on hover (interval + Snooze); ring turned into Reset | 7–9 |
| `1b-glance` | Glance view: rings with icons, minutes left; Eye break showing Snooze | 6–9 |
| `2-settings` | Settings | 1–8 |
| `2-edit-reminders` / `2b-edit-reminder-open` / `2c-appearance` | Edit reminders (closed / Stretch open) and the Appearance screen | 9 |
| `2b-settings-icon-picker` | Settings with the icon picker open for Stretch | 6–9 |
| `3-settings-invalid-value` | Settings with an invalid interval (0) flagged and Save disabled | 1–2 |
| `3-settings-adding-reminder` | Settings right after "+ Add reminder": empty name field flagged | 3–8 |
| `3-edit-adding-reminder` | Edit reminders right after "+ Add reminder": new line open, name field focused | 9 |
| `4-all-reminders-off` | Main panel when every reminder is switched off | 3–9 |

## Story at a glance

- **v1 → v2:** naming. A generic word became a name with a story.
- **v2 → v3:** from a fixed tool to a personal one. People choose what they're reminded about.
- **v3 → v4:** each reminder gets its own voice, so you can tell them apart without looking.
- **v4 → v5:** a quieter layout, with app-level actions grouped together in the header.
- **v5 → v6:** from reading to glancing. Icons make each reminder recognisable at a glance, and the Glance view swaps exact seconds for a ring that shows progress like a clock.
- **v6 → v7:** less chrome, same control. Each reminder shrinks to one calm row; details and actions appear only when you reach for them (progressive disclosure).
- **v7 → v8:** the product starts to feel personal. Six palettes, a theme that follows the day (echoing the icon) and Glass, all previewed live before you commit.
- **v8 → v9:** settings that don't grow with you. Editing moves to where the reminders are, and the look gets its own small screen; one long form becomes two short, focused ones.
- **v9 → v10:** a step back toward the obvious. Hiding Reset behind a hover made the main action hard to find, so it returns as a visible button, and Snooze moves down a line to make room.
- **v10 → v11:** let the control mean what it looks like. A switch that waits for Done is a small lie; now it acts immediately, and Undo replaces Cancel as the safety net.
- **v11 → v12:** respect that not every reminder is wanted every day. Starting everything at login was a default; now each reminder can choose.
- **v12 → v13:** calm shouldn't mean faint. The quiet look stays, but every word is readable, every control has an edge, and the whole panel works from the keyboard and with VoiceOver.
- **v13 → v14:** design from research. Testers got up for a break and came back to a clock already running; now the reminder waits for you. The first feature that came straight out of usability testing.
- **v14 → v15:** a feature nobody can see isn't there yet. The break gets its own look, calm and slowly breathing, so rest reads differently from a countdown.
- **v15 → v16:** a break you can't miss, and can always leave. The screen asks you to stop, softly, and steps aside the moment you press Esc.
- **v16 → v17:** a reminder with a face. Instead of taking over the screen, a small friend comes to tell you, and leaves when you're back.
- **v17 → v18:** a way to say "not now". One pill silences every reminder for a meeting and brings them back fresh afterwards.
- **v18 → v19:** sort by how often. What you use every few minutes stays in reach; what you use rarely moves behind one calm button.

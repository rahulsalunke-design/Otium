# Otium design system

The visual rules behind Otium: colours, type, shape, spacing, motion and every component, with the exact values the app uses today. Everything here was read from the code (`src/renderer/src/styles.css` and `themes.css`), so it matches what you see on screen.

**See it, not just read it:** open [`design/design-system.html`](design/design-system.html) in a browser for colour swatches, type specimens and shapes. (On GitHub, download the file and open it; GitHub shows HTML files as code.)

## How it's organised

- **Tokens:** named values (`--accent`, `--surface`...) defined once. Every component uses a token, never a raw colour, so changing a token changes the whole app.
- **Themes:** six palettes that swap the colour tokens. Each has a light and a dark version, picked automatically from the Mac's setting. **Follow the day** switches between Dawn, Sage and Dusk by time of day.
- **Components:** the building blocks (buttons, rows, pills...) described below.
- **One accent per theme:** colour is used sparingly, so the single accent always means "this is the thing to look at or press".

**Where to change things**

| What | File |
|---|---|
| Default (Sage) colours, type, spacing, components, motion | `src/renderer/src/styles.css` |
| The other five themes | `src/renderer/src/themes.css` |
| Theme names and the swatches shown in Appearance | `src/shared/types.ts` (`THEMES`) |
| Panel width and maximum height | `src/main/tray.ts` (320 px), `src/main/ipc.ts` (640 px) |

---

## 1. Colour

### Roles

Every theme defines the same 20 colour tokens:

| Token | Used for |
|---|---|
| `--bg` | Panel background |
| `--surface` | Cards, list and rows |
| `--border` | Hairlines and card edges |
| `--text` | Main text |
| `--muted` | Secondary text and icons |
| `--faint` | Decorative and disabled |
| `--subtle` | Small text (11-12 px) |
| `--control-border` | Edges of fields, checkboxes, switch |
| `--track` | Ring track and empty states |
| `--accent` | Brand colour: primary button, ring fill, links |
| `--accent-hover` | Accent on hover |
| `--accent-text` | Text on an accent background |
| `--accent-strong` | Fill behind accent text (filled buttons and pills); equals the accent except Dusk and Dawn light |
| `--accent-strong-hover` | Hover state of that fill |
| `--accent-ink` | Small accent-coloured text (Snooze, Undo, Show me, the Focus pill, break times); equals the hover accent except in four light themes, where it is deeper |
| `--accent-soft` | Light tint of the accent (selected, tinted rows) |
| `--danger` | Errors and delete |
| `--hover` | Row and button hover |
| `--focus` | Keyboard focus ring colour |
| `--glow` | Brief glow when a reminder goes off |

### Themes

Values are exact. Light first, then dark. (`--accent-soft`, `--hover`, `--focus` and `--glow` are transparent tints, shown as written in the code.)

#### Sage (default)

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f7f7f5` | `#1c1c1e` |
| `--surface` | `#ffffff` | `#262628` |
| `--border` | `#e7e7e3` | `#333336` |
| `--text` | `#1d1d1f` | `#f2f2f2` |
| `--muted` | `#68686d` | `#9f9fa3` |
| `--faint` | `#a1a1a6` | `#6a6a6f` |
| `--subtle` | `#68686c` | `#9f9fa2` |
| `--control-border` | `#8c8c90` | `#717176` |
| `--track` | `#ecece8` | `#38383b` |
| `--accent` | `#4f7f6f` | `#7fb09f` |
| `--accent-hover` | `#44705f` | `#91bfae` |
| `--accent-text` | `#ffffff` | `#13201c` |
| `--accent-strong` | `#4f7f6f` | `#7fb09f` |
| `--accent-strong-hover` | `#44705f` | `#91bfae` |
| `--accent-ink` | `#44705f` | `#91bfae` |
| `--accent-soft` | `rgba(79, 127, 111, 0.12)` | `rgba(127, 176, 159, 0.16)` |
| `--danger` | `#b4533f` | `#e08a76` |
| `--hover` | `rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.07)` |
| `--focus` | `rgba(79, 127, 111, 0.45)` | `rgba(127, 176, 159, 0.5)` |
| `--glow` | `rgba(79, 127, 111, 0.28)` | `rgba(127, 176, 159, 0.32)` |

#### Dusk

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#faf5f0` | `#221c22` |
| `--surface` | `#fffdfb` | `#2c2530` |
| `--border` | `#efe4da` | `#3b3240` |
| `--text` | `#2a1f1a` | `#f4ece6` |
| `--muted` | `#75655d` | `#ac9ca3` |
| `--faint` | `#b3a59c` | `#75666e` |
| `--subtle` | `#72655e` | `#aa9ea0` |
| `--control-border` | `#968981` | `#7d6f76` |
| `--track` | `#f1e6dc` | `#3d3442` |
| `--accent` | `#c26a43` | `#e9a07a` |
| `--accent-hover` | `#c26a43` | `#e9a07a` |
| `--accent-text` | `#ffffff` | `#2a1810` |
| `--accent-strong` | `#b25f3a` | `#e9a07a` |
| `--accent-strong-hover` | `#a3552f` | `#e9a07a` |
| `--accent-ink` | `#995132` | `#e9a07a` |
| `--accent-soft` | `rgba(194, 106, 67, 0.12)` | `rgba(233, 160, 122, 0.16)` |
| `--danger` | `#b4533f` | `#e08a76` |
| `--hover` | `rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.07)` |
| `--focus` | `rgba(194, 106, 67, 0.45)` | `rgba(233, 160, 122, 0.45)` |
| `--glow` | `rgba(194, 106, 67, 0.28)` | `rgba(233, 160, 122, 0.32)` |

#### Dawn

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#fdf6f5` | `#1f1b1e` |
| `--surface` | `#ffffff` | `#2a2428` |
| `--border` | `#f2e3e1` | `#3a3136` |
| `--text` | `#2b2224` | `#f6eef0` |
| `--muted` | `#766568` | `#ab9ba0` |
| `--faint` | `#b8a6a9` | `#77686d` |
| `--subtle` | `#736568` | `#a89c9f` |
| `--control-border` | `#99898c` | `#7c6d72` |
| `--track` | `#f6e7e5` | `#3c3338` |
| `--accent` | `#c96a7e` | `#f0a3b1` |
| `--accent-hover` | `#c96a7e` | `#f0a3b1` |
| `--accent-text` | `#ffffff` | `#2b1419` |
| `--accent-strong` | `#c05067` | `#f0a3b1` |
| `--accent-strong-hover` | `#b0455c` | `#f0a3b1` |
| `--accent-ink` | `#ad3f56` | `#f0a3b1` |
| `--accent-soft` | `rgba(201, 106, 126, 0.12)` | `rgba(240, 163, 177, 0.16)` |
| `--danger` | `#b4533f` | `#e08a76` |
| `--hover` | `rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.07)` |
| `--focus` | `rgba(201, 106, 126, 0.45)` | `rgba(240, 163, 177, 0.45)` |
| `--glow` | `rgba(201, 106, 126, 0.28)` | `rgba(240, 163, 177, 0.32)` |

#### Travertine

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f1ece2` | `#22201b` |
| `--surface` | `#f9f6ef` | `#2c2a24` |
| `--border` | `#e2d9c8` | `#3b3830` |
| `--text` | `#2b2a24` | `#eee8dc` |
| `--muted` | `#686256` | `#aba392` |
| `--faint` | `#aaa292` | `#736c5e` |
| `--subtle` | `#676258` | `#aaa396` |
| `--control-border` | `#8c8578` | `#7c7567` |
| `--track` | `#e7dfcf` | `#3d3a31` |
| `--accent` | `#6c7745` | `#b3bd86` |
| `--accent-hover` | `#6c7745` | `#b3bd86` |
| `--accent-text` | `#ffffff` | `#1e2110` |
| `--accent-strong` | `#6c7745` | `#b3bd86` |
| `--accent-strong-hover` | `#6c7745` | `#b3bd86` |
| `--accent-ink` | `#5a643a` | `#b3bd86` |
| `--accent-soft` | `rgba(108, 119, 69, 0.12)` | `rgba(179, 189, 134, 0.16)` |
| `--danger` | `#b4533f` | `#e08a76` |
| `--hover` | `rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.07)` |
| `--focus` | `rgba(108, 119, 69, 0.45)` | `rgba(179, 189, 134, 0.45)` |
| `--glow` | `rgba(108, 119, 69, 0.28)` | `rgba(179, 189, 134, 0.32)` |

#### Tide

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f4f7f9` | `#171c20` |
| `--surface` | `#ffffff` | `#20272c` |
| `--border` | `#e1e8ee` | `#2e373e` |
| `--text` | `#1b2126` | `#eef3f6` |
| `--muted` | `#5f6a74` | `#94a2ad` |
| `--faint` | `#a0aab3` | `#64717b` |
| `--subtle` | `#616a71` | `#97a1a9` |
| `--control-border` | `#848d95` | `#66737d` |
| `--track` | `#e6edf2` | `#313b43` |
| `--accent` | `#33769f` | `#7bb6db` |
| `--accent-hover` | `#33769f` | `#7bb6db` |
| `--accent-text` | `#ffffff` | `#0f2230` |
| `--accent-strong` | `#33769f` | `#7bb6db` |
| `--accent-strong-hover` | `#33769f` | `#7bb6db` |
| `--accent-ink` | `#2e6b90` | `#7bb6db` |
| `--accent-soft` | `rgba(51, 118, 159, 0.12)` | `rgba(123, 182, 219, 0.16)` |
| `--danger` | `#b4533f` | `#e08a76` |
| `--hover` | `rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.07)` |
| `--focus` | `rgba(51, 118, 159, 0.45)` | `rgba(123, 182, 219, 0.45)` |
| `--glow` | `rgba(51, 118, 159, 0.28)` | `rgba(123, 182, 219, 0.32)` |

#### Graphite

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f5f5f5` | `#161616` |
| `--surface` | `#ffffff` | `#1f1f1f` |
| `--border` | `#e5e5e5` | `#2e2e2e` |
| `--text` | `#111111` | `#f5f5f5` |
| `--muted` | `#676767` | `#9a9a9a` |
| `--faint` | `#a3a3a3` | `#666666` |
| `--subtle` | `#676767` | `#989898` |
| `--control-border` | `#8b8b8b` | `#6c6c6c` |
| `--track` | `#ebebeb` | `#333333` |
| `--accent` | `#2b2b2b` | `#e6e6e6` |
| `--accent-hover` | `#2b2b2b` | `#e6e6e6` |
| `--accent-text` | `#ffffff` | `#111111` |
| `--accent-strong` | `#2b2b2b` | `#e6e6e6` |
| `--accent-strong-hover` | `#2b2b2b` | `#e6e6e6` |
| `--accent-ink` | `#2b2b2b` | `#e6e6e6` |
| `--accent-soft` | `rgba(43, 43, 43, 0.12)` | `rgba(230, 230, 230, 0.16)` |
| `--danger` | `#b4533f` | `#e08a76` |
| `--hover` | `rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.07)` |
| `--focus` | `rgba(43, 43, 43, 0.45)` | `rgba(230, 230, 230, 0.45)` |
| `--glow` | `rgba(43, 43, 43, 0.28)` | `rgba(230, 230, 230, 0.32)` |

### Accessibility of the colours

Contrast was calculated from the real values above, for every theme in light and dark (WCAG ratios):

| Pair | Needs | Lowest of the 12 palettes | Result |
|---|---|---|---|
| Main text on the panel (`--text` on `--bg`) | 4.5 : 1 | 12.22 : 1 (Travertine light) | passes in all 12 |
| Small text on the panel (`--subtle` on `--bg`) | 4.5 : 1 | 5.13 : 1 (Tide light) | passes in all 12 |
| Small text on cards (`--subtle` on `--surface`) | 4.5 : 1 | 5.51 : 1 (Tide light) | passes in all 12 |
| Secondary text on cards (`--muted` on `--surface`) | 4.5 : 1 | 5.48 : 1 (Dawn light) | passes in all 12 |
| Button label and pill text on the filled accent (`--accent-text` on `--accent-strong`) | 4.5 : 1 | 4.57 : 1 (Sage light) | passes in all 12 |
| Edges of fields and switch on the panel (`--control-border` on `--bg`) | 3 : 1 | 3.11 : 1 (Travertine light) | passes in all 12 |
| Edges of fields and switch on cards (`--control-border` on `--surface`) | 3 : 1 | 3.10 : 1 (Dawn dark) | passes in all 12 |
| Rings and focus on cards (`--accent` on `--surface`) | 3 : 1 | 3.59 : 1 (Dawn light) | passes in all 12 |
| Small accent text (`--accent-ink` on card, panel and soft tint) | 4.5 : 1 | 4.56 : 1 (Sage light) | passes in all 12 |

**Note on `--accent-strong`.** Filled buttons and the "On break" pill use `--accent-strong` for their fill. It equals `--accent` in every theme except **Dusk light** (`#b25f3a`) and **Dawn light** (`#c05067`), where white on the plain accent was too faint (3.86 : 1 and 3.59 : 1). Rings, links and tints keep the brighter accent.

**Small accent text.** Links and text buttons in the accent colour (Snooze, Undo, Show me), the Focus pill while on, and break times are 11-12 px text, so they use `--accent-ink` instead of the plain accent. Checked against the card colour, the panel colour and the soft accent tint behind them, all 12 palettes reach 4.5 : 1 (lowest 4.56 : 1, Sage light). In Dusk, Dawn, Travertine and Tide light, `--accent-ink` is a deeper shade of the accent (`#995132`, `#ad3f56`, `#5a643a`, `#2e6b90`); icons, rings and fills keep the brighter accent.

**If you change a colour, keep these ratios.** The easy way to break them is lightening `--subtle` or `--muted`, or choosing an accent that's too pale for white button text.

### Glass

An optional background: the panel and cards become partly see-through, using `color-mix`: panel = `--bg` at 52%, cards = `--surface` at 55%, card borders = `--border` at 55%. It works with every theme.

---

## 2. Typography

**Typeface:** the Mac's system font (`-apple-system`, SF Pro Text, then Helvetica Neue). No custom font is bundled. A serif option was tried and removed because it felt less calm. Base size **13 px**, line height **1.4**, anti-aliased.

### Type scale

| Size | Weight | Used for |
|---|---|---|
| 72 px | 200 (extra light) | Break screen countdown |
| 28 px | 600 | Break screen title |
| 17 px | 300 (light) | Countdown in a list row |
| 15 px | 600 | "Otium" wordmark; stepper − and + |
| 14 px | 400 | Break screen note |
| 13 px | 600 | Screen titles (Edit reminders, Appearance), pet speech title |
| 13 px | 400 | Body text, text in fields, buttons (500) |
| 12 px | 500-600 | Text buttons, reminder names in Glance (600), glance time, hints, units, undo toast, pet speech text |
| 11 px | 400-600 | Second line of a row, Snooze (600), field notes, theme and pet names, Focus pill (500) |
| 10 px | 600 | "On break" pill |

**Weights in use:** 200, 300, 400, 500, 600, 700. Mostly 600 for names and titles and 500 for buttons. **Letter spacing:** −0.01 em on the wordmark and −0.02 em on the large break title. Numbers use tabular figures so countdowns don't wobble as digits change.

**Rules of thumb:** one weight step up (400 → 600) marks what matters; grey (`--muted`, `--subtle`) marks what's secondary; nothing is smaller than 10 px, and text below 13 px always uses `--subtle` or darker so it stays readable.

---

## 3. Shape, space and depth

**Panel:** 320 px wide, up to 640 px tall; it grows and shrinks to fit its content, then scrolls. Side padding 12 px; the header is `12 12 8 16`.

**Radii:** 4 · 5 · 6 · 7 · 8 · 9 · 10 · 12 · 14 px, full circle (50%) and full pill (999 px).

| Radius | Used for |
|---|---|
| 12 px | List card, Glance tiles, panel groups |
| 10 px | Menus, icon and pet pickers, pet buttons |
| 8 px | Buttons, icon buttons, view switch, theme options |
| 6 px | Small buttons inside the switch, text buttons |
| 999 px | Pills (On break, Focus) |
| 50% | Rings, theme dots, switch knob |

**Spacing:** a loose 2 · 4 · 6 · 8 · 10 px rhythm. Gaps of **10 px** are the most common (between ring, name and time), then 6 px and 8 px.

**Sizes that matter:** a list row is **46 px** tall (and grows by **14 px** when its details are open); standard buttons are **28 px** high; the ring in a row is 30 px, the ring in Glance is 72 px, the full-screen break ring is 180 px.

**Elevation** is used lightly: cards are flat with a hairline border; shadows appear only on things that float.

| Shadow | Used for |
|---|---|
| `0 1px 2px rgba(0,0,0,.12–.25)` | Switch knob, small lift |
| `0 6px 16px -8px rgba(0,0,0,.28)` | Glance tile on hover |
| `0 8px 20px -8px rgba(0,0,0,.35)` | Focus menu |
| `0 0 0 2px var(--surface), 0 0 0 4px var(--accent)` | Keyboard focus ring (a solid accent ring, never clipped) |
| `inset 0 0 0 1px var(--control-border)` | Edge of fields, checkboxes, switch |

---

## 4. Components

| Component | Spec | Notes |
|---|---|---|
| **Wordmark and header** | "Otium" in 15/600, then three things: the Focus pill, the List/Glance switch and the "…" button. Padding `12 12 8 16`. Screens other than the timers use a header of Back · title (13/600) · Quit. | Kept light on purpose: frequent controls stay in the header, rare ones live in the "…" menu. |
| **Icon button** | 28 × 28, radius 8, icon 15 px (stroke 1.75), colour `--muted`; hover shows `--hover` background and `--text` colour. | Used for "…" (More), Quit and Back. |
| **View switch (List / Glance)** | A segmented control: `--hover` track, padding 2, radius 8; each segment 26 × 22, radius 6; the highlight slides between them. Arrow keys move between segments. | Remembers your last choice. |
| **"…" menu (More)** | An icon button (16 px ellipsis) that opens a menu: min 170 px wide, radius 10, `--surface`, border, soft shadow; items 12 px with a 14 px icon: **Edit reminders**, **Settings**, **About Otium**, a divider, **Quit Otium**. Arrow keys move, Esc closes and returns focus to the button, clicking outside closes; coming back from Edit, Settings or About returns focus to it. | The timers area is at least 144 px tall, so this menu and the Focus menu are never cut off when only one or two reminders are on. |
| **About screen** | Centred, under the usual Back header: name 20/600, one line of `--muted` text, a `--border` rule, then Version, Updated and Made by as label (`--muted`) and value pairs. | Version and date are filled in when the app is built. |
| **Settings screen** | Group titles 12/500 in `--muted`, then a card (`--surface`, border, radius 12) of rows at least 44 px tall, padding `8 12`: name 13 px, hint 12 px `--subtle`, and a switch, menu or chevron on the right. | Options that depend on a switch disappear when it's off. Appearance opens from here, and its Back returns here. |
| **Away strip and note** | Same strip as Focus (`--accent-soft`, radius 10). Away: one line. First time back: one line, then **Turn off** and **Keep on** (primary) on the right. | Hidden during Focus, which already explains the pause. |
| **Focus pill and menu** | Pill: 24 px high, radius 999, 11/500; shows "Focus ▾", and while on, the time left in `--accent-soft`. Menu: min 140 px, radius 10, `--surface`, border, soft shadow; items 12 px: 30 minutes, 1 hour, Until tomorrow (with the end time, 11 px `--muted`, on the right), Until I end it. | Opens with arrow keys, closes with Esc. With an hour or more left the pill shows "7h 51m"; under an hour, "23:46". |
| **Button** | 28 px high, padding 0 14, radius 8, 500 weight, `--surface` with a `--border` edge. **Primary:** `--accent` fill with `--accent-text`. | Primary is used once per screen (for example End focus). |
| **Text button** | 12/500 in `--accent`, small padding that doesn't shift the layout, radius 6. | Show me (pets), Undo. |
| **Switch** | A rounded track with a 14 px white knob and a small shadow. Off: edge in `--control-border`. On: filled with `--accent`. | Used for reminders on/off and Glass. |
| **Stepper** | − and + buttons around a number field with a unit ("min"); 13 px input. Invalid values show a `--danger` border and keep the last good value. | Interval and cooldown. |
| **Text field** | 13 px, `--surface`, edge in `--control-border`, solid accent focus ring. | Reminder name. |
| **Checkbox** | Visible edge in `--control-border`, accent fill when ticked; label 12 px with an optional 11 px hint underneath. | Start when Otium opens, Full-screen break. |
| **Sound menu** | Select-style control: current sound, chevron, preview ▶. Choosing plays it. |  |
| **Icon picker** | A grid of 21 icons, 7 per row, radius 10 panel, gap 4. | Edit reminders. |
| **Theme picker** | 4 per row: a 34 px dot (light/dark halves) with a 13 px accent dot, and the name (11 px). Selected: a surface-and-accent double ring and a bold name. | Appearance. Arrow-key navigation. |
| **Pet picker** | 3 per row: a 40 px pet and its name (11 px); "None" is a dashed circle. Selected: accent tint and an inset accent ring. | Appearance. |
| **List row** | Grid: ring · name · time · actions, second line for details. **46 px**, radius inherited from the list (12). Ring gauge with the reminder's icon (30 px); name 13/600; countdown 17/300; actions: Reset and pause/play. States below. | The main element of the app. |
| **Glance tile** | A card (radius 12, padding `12 6 10`) with a 72 px ring that empties like a clock, the icon inside, a 12/600 label and the minutes left. Lifts 2 px on hover and the icon becomes pause/start. | Grid of tiles. |
| **Break pill** | "On break" / "Break": radius 999, `--accent` fill, 10/600. | Marks the cooldown. |
| **Empty state** | A centred message and one button when every reminder is off. |  |
| **Undo toast** | 12 px message with an Undo text button; stays 10 seconds, pauses while hovered, announced by VoiceOver, ⌘Z works. |  |
| **Full-screen break** | Soft layer over every screen: 180 px dotted ring (36 dots, breathing), 28/600 reminder name, 72/200 countdown, buttons. Esc closes. |  |
| **Break pet** | A 320 × 170 transparent corner window: a pet drawn at 84 px and a speech bubble (210 px wide, radius 14, tail pointing at the pet) with a title (13/600), text (12) and the break time. |  |

### Row and tile states

| State | Look |
|---|---|
| Running | Full colour name and time; ring filled in `--accent` and shrinking |
| Paused / stopped | Name and time dimmed to `--muted`; ring grey; shows ▶; the detail line says "Paused" or "Stopped" |
| On break (cooldown) | Soft tint of the accent (12%), "On break" pill, dotted ring that "breathes" (7 s); detail says "then every N min" |
| Just went off | A brief `--glow` flash; the row opens to show Snooze |
| Hover / keyboard focus | `--hover` background; the detail line opens (every N min + break, Snooze when running) |
| Focus mode on | Every row shows its full length, paused |

---

## 5. Motion

**Principle:** movement is slow and soft, and only there to explain a change (a screen slides in from the side it came from; a view swaps with a short stagger). Nothing bounces for decoration except the pets. **Everything respects Reduce Motion** in macOS Accessibility settings: animations are switched off.

**Easing:** `cubic-bezier(0.25, 0.8, 0.25, 1)` (a soft ease-out) for entrances and hovers; plain `ease` for colour changes.

| Kind | Timing | Examples |
|---|---|---|
| Quick feedback | 120-180 ms | Hover colours, switch knob (150 ms), row expand (180 ms) |
| Entrances | 220-280 ms | Row/tile fade-and-rise, screen slide (260 ms), Focus menu (140 ms) |
| Longer settles | 360 ms | Screen header cross-fade |
| Ambient | 1-7 s, looping | Break ring "breathing" (7 s), pet blinking (4.6 s), pet habits (0.5-6 s) |

Named animations in the code: `view-in`, `item-in`, `tile-in`, `screen-in-forward`, `screen-in-back`, `header-in`, `lrow-glow`, `toast-in`, `breathe`, `break-in`, `pet-in`, `bubble-in`, `pet-out`, `focus-menu-in`, and one per pet trait (`pet-bob`, `pet-blink`, `pet-wag`, `pet-sniff`, `pet-tilt`, `pet-waddle`, `pet-flap`, `pet-squish`, `pet-sway`, `pet-drift`, `pet-z` and others).

---

## 6. Iconography and illustration

- **UI icons:** Lucide line icons, 15 px at 1.75 stroke in the header; 14 px inside list rings. Rounded caps, never filled.
- **Reminder icons:** 21 choices (walk, breathe, coffee, medicine, eye, water drop, standing person and more).
- **App icon:** Orbit × Dusk: the sun setting inside a ring, on a rounded square. The menu bar uses a one-colour version.
- **Pets:** eight original flat vector characters drawn in SVG (`PetArt.tsx`), using a few soft colours each; they are illustration, not part of the colour tokens.

---

## 7. What you can change, and what to keep

| You can change freely | Change with care | Keep as is |
|---|---|---|
| Accent colours and backgrounds inside a theme (re-check the contrast table) | Panel width (320 px): the window code, list rows and Glance grid all assume it | The system font: it keeps the app native and legible |
| Adding a new theme (copy a block in `themes.css`, add it to `THEMES`) | Row height (46 px) and ring sizes: the layout is a grid built on them | The contrast minimums (4.5 : 1 text, 3 : 1 edges) |
| Corner radii and shadows | The type scale: sizes are paired with weights and colours | The solid focus ring and visible edges on controls |
| Animation timings | What lives in the "…" menu versus the header | Respecting Reduce Motion |
| Pet drawings and habits | Adding more accent colours: the design assumes one accent per theme | Snooze only while a reminder is counting down |

*When a component or token changes, update this document in the same change.*

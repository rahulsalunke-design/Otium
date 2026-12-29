# Otium

A calm macOS menu bar app for people who do focused work at a desk. It pairs the rhythm of Pomodoro with what your body needs during the day: to stand, move, drink water and rest your eyes.

*Otium* (OH-tee-um) is Latin for leisure: time away from work, the counterpart to *negotium*, business.

## Why Otium

For most of us, the desk isn't a place we visit; it's our working life. But the human body wasn't designed to sit still for eight hours, or even two or three hours at a stretch. It's designed to move, and it regulates itself through movement: muscles, joints, circulation and eyes all work best with regular change.

Long, unbroken sitting is linked with stiff necks and backs, tired eyes, sluggish circulation and, over years, a higher risk of longer-term health problems. A workout after work helps, but it doesn't undo a day of sitting without breaks. What helps most is breaking the sitting up, little and often.

Otium is built around that idea: if desk work is our lifestyle, it should include **desk movement**. Like Pomodoro, it splits the day into stretches of focus. Unlike a plain Pomodoro timer, its breaks are about your body: stand up, drink some water, look away from the screen, stretch, take a walk. Each reminder keeps its own rhythm, so a quick eye break can come every 20 minutes while standing up comes every 45. The aim is to keep the focus that desk work needs while limiting the physical toll it takes over time.

Otium stays quiet in your menu bar, keeps everything on your Mac, and isn't medical advice: it's a gentle nudge to move, at the moments it's easiest to forget.

## What it does

It comes with three built-in reminders:

- **Stand up**: every 45 minutes
- **Water**: every 60 minutes
- **Eye break (20-20-20)**: every 20 minutes. Look at something 20 feet away for 20 seconds.

Open the **…** menu in the panel's header and choose **Edit reminders** to switch any of them off, change how often each one comes up, and **add your own** (for example "Stretch" every 30 minutes or "Take a walk" every 90), up to 10 reminders in total. Any reminder can be deleted, built-in ones too, and **Restore default reminders** brings those back. Your own reminders can also be renamed. Each reminder is one compact line; click it to open its details (name, interval with − / +, cooldown, sound, icon, delete) right there. Every change applies straight away, like macOS System Settings; switching a reminder off or deleting one shows a short **Undo**. Each reminder also has a **Start when Otium opens** checkbox (ticked by default). Untick it for a reminder you only want sometimes: it waits in your list, showing ▶ with its full time, until you press start. Reminders you add or switch on while using Otium start straight away. Everything is saved between launches.

Each reminder has an **icon** too: the built-in ones start with a standing person, a glass of water and an eye, and you can pick any of 21 icons (walk, breathe, coffee, medicine and more) for any reminder in Edit reminders.

Each reminder also has its own **sound**, picked from four calm sounds made for Otium (**Chime**, **Droplet**, **Rise** and **Bowl**) or **None** for silence. Choosing a sound plays it, and the ▶ button plays it again. By default, Stand up uses Rise, Water uses Droplet, Eye break uses Bowl, and your own reminders use Chime. For now, sounds play even when a macOS Focus mode is on.

The panel has two views, switched with the buttons at the top:

- **List**: one compact row per reminder: a small ring gauge with its icon, the name, the exact countdown and pause/play. Every row has **↺ Reset** beside pause/play. Hover a row to see how often it repeats and a **Snooze 5 min** link; after a reminder goes off, its row stays open so Snooze is right there. A row glows briefly when its reminder goes off.
- **Glance**: a compact grid of rings, one per reminder. Each ring empties like a clock as the time runs down, with its icon in the middle and the time left in minutes. Hover over a card and it lifts gently while its icon turns into pause or start.

Switching views is animated: the highlight slides across, the new view's rows or rings settle in one after another, and the window glides to its new height (skipped if Reduce Motion is on in your Mac's Accessibility settings). Otium remembers which view you used last.

Moving between the timers, Edit reminders and Appearance is animated too: the new screen drifts in a few pixels (from the right going in, from the left coming back) while the header fades across and the window glides to its new height.

**First time here?** Otium opens a short, hands-on tutorial on a new install. To see it again, choose **How to use** in the **…** menu.

**About** (in the **…** menu) shows the version, when it was released and who made it.

**Pause when I'm away.** When you haven't touched the mouse or keyboard for 3 minutes, or the screen locks or the Mac sleeps, countdowns wait at the time they showed when you left, and carry on when you're back. After 15 minutes away they start fresh, since that was a break. Videos and calls count as being here, because those apps ask macOS to keep the screen on. Otium can't see you, so long reading without scrolling, or time on your phone at the desk, looks like being away: choose a longer time, or switch it off, in **Settings** (in the **…** menu).

**Appearance** (in **Settings**) changes the look straight away:

- **Theme**: Sage (default), Dusk, Dawn, Travertine, Tide or Graphite. Each has a light and a dark version and follows your Mac's appearance.
- **Follow day**: Dawn until 11:00, Sage until 17:00, then Dusk.
- **Glass background**: a frosted, see-through panel using macOS's own blur.

Each switched-on reminder has its own timer with start, pause and reset. When a timer runs out, you get a macOS notification and the timer starts again by itself.

**Cooldown.** Each reminder can also have a **cooldown**: a short break after it goes off, before the next countdown starts, so the clock doesn't run while you're up and away. Set it in Edit reminders (Off, 1–5 or 10 minutes). Stand up has 3 minutes by default; the others start with it off. Before it goes off, the row says so ("every 25 min + 2 min break"). During the break the row or card takes a soft tint of your theme colour with an **On break** pill (**Break** in Glance view), and the ring turns into a circle of dots that slowly breathes in and out (still, if Reduce Motion is on), so resting looks different from counting down; the notification says when the next countdown starts; press ▶ to end the break early and start counting now.

**Full-screen break.** Any reminder can have one: tick **Full-screen break** in Edit reminders (off by default). It lasts as long as the cooldown, so ticking it on a reminder with no cooldown sets a 1-minute one, and setting the cooldown back to Off unticks it. When it goes off, a soft grey layer fades in over every screen, full-screen apps included, with the reminder's name, the breathing ring and a large countdown of the break. Press **Esc** or **Close** to put it away (the break carries on in the menu bar), or **End break, start now** to get straight back to work. It closes by itself when the break ends. It follows your Mac's light or dark mode.

**Break pet.** In **Appearance**, pick a small friend: Mochi the cat, Biscuit the puppy, Clover the bunny, Hoot the owl, Pip the penguin, Pebble, Sprout or Puff (or None, the default). When a reminder goes off, your pet pops up in the bottom-right corner of the screen with a speech bubble, stays for the break with the time left (or 30 seconds if there's no cooldown), then leaves. Click it or × to send it away sooner; it never takes your keyboard. Each pet blinks and has its own little habit: an ear flick, wagging tail, twitchy nose, head tilt, waddle, squish, swaying leaves or a doze. Reminders with a full-screen break use that instead. One pet for every reminder, so your own reminders get one too.

**Focus mode.** For a meeting, a presentation or deep work, click the **Focus** pill in the header and choose **30 minutes**, **1 hour**, **Until tomorrow** (8:00 in the morning; the menu shows the time) or **Until I end it**. Every timer pauses and nothing goes off; a strip under the header has an **End focus** button, and the pill shows the time left. When focus ends (on its own or from the button), each timer that was counting **starts again fresh from its full length**, since the old countdown means little after a meeting. If the time ran out by itself you get a quiet notification. Timers that were stopped stay stopped.

If now isn't a good moment, **Snooze 5 min** (in the notification, or on the timer card for 10 minutes after a reminder).

**Keyboard and VoiceOver.** Everything in the panel works without a mouse: Tab moves between controls (with a clear ring showing where you are), the arrow keys move between options in the List/Glance switch, the themes and the icons, and focus follows you when you open a screen, go back or delete a reminder. Undo stays for 10 seconds (longer while you hover or focus it), is read out by VoiceOver, and **⌘Z** works too.

Otium lives only in the menu bar: no dock icon. Click the icon to open the panel, and click anywhere else to close it. To quit, choose **Quit Otium** in the **…** menu, or right-click the menu bar icon. The tutorial asks whether Otium should start when you log in, and you can change that any time with **Open at Login** (right-click the icon). If the icon is hidden, open Otium again from Applications to show the panel.

## Install

For Macs with **Apple Silicon** (M1 or newer) running **macOS 13 or later**. The download doesn't run on Intel Macs.

1. Download the `.zip` from the [latest release](https://github.com/rahulsalunke-design/Otium/releases/latest).
2. Unzip it and drag **Otium** into your Applications folder.
3. Open it. macOS will say it can't verify the app. Close that message.
4. Go to **System Settings → Privacy & Security**, scroll down and click **Open Anyway**, then confirm.

You only do this once. The warning appears because Otium isn't signed with an Apple Developer ID yet. On a work Mac, your company's settings may block it altogether.

If macOS says Otium is **"damaged"**, and you trust where you got it, run this in Terminal and open it again:

```bash
xattr -dr com.apple.quarantine /Applications/Otium.app
```

Otium doesn't update itself yet. To update, quit it, download the new release and replace the app in Applications. Your reminders are kept.

## Versions

The current version is **v2.4.1**. See the [design system](DESIGN-SYSTEM.md) for every colour, type style and component, the [changelog](CHANGELOG.md) for what each version added, the [feature story](case-study/FEATURES.md) for the problem and thinking behind every feature, or the [Releases](https://github.com/rahulsalunke-design/Otium/releases) page on GitHub.

## Accessibility

Otium's panel is built to **WCAG 2.2 Level AA**, the standard most accessibility laws and design teams point to. The calm, low-contrast look is kept, but not at the cost of being readable or usable without a mouse. These are the success criteria it was designed and checked against:

| WCAG 2.2 criterion | Level | How Otium meets it |
| --- | --- | --- |
| [1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) | AA | All text, including small grey hints and placeholders, is at least 4.5:1 against its background, in all six themes, light and dark, and on hover. |
| [1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) | AA | Text fields, the sound menu, the interval stepper, checkboxes, the off switch and the focus ring are at least 3:1 against the panel. |
| [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard) | A | Everything in the panel works from the keyboard: Tab between controls, the arrow keys (and Home / End) inside the List/Glance switch, the themes and the icon grid. |
| [2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order) | A | Focus moves to Back when a screen opens and returns to the button that opened it; after a delete it moves to the next reminder; after Undo, to the reminder that came back. |
| [2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible) | AA | A solid 2px ring in the theme's accent colour, drawn inside rounded containers so it's never cut off. |
| [4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) | A | Every control has a spoken name; switches, radio groups and expandable rows tell VoiceOver what they are and whether they're on, chosen or open. |
| [4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages) | AA | "Stretch deleted" and similar messages are announced by VoiceOver without moving focus. |

Undo also stays for 10 seconds, waits while you hover or focus it, and works with **⌘Z**, so nobody has to race a disappearing button.

**How it was checked:** an accessibility review of all the panel's code, contrast calculated for every theme colour, and keyboard tests in the built app. It has not yet had a full pass with VoiceOver switched on or a formal third-party audit, so treat this as Otium's target and self-check, not a certification. macOS notifications and the menu bar icon are drawn by macOS itself. If something doesn't work for you, please [open an issue](https://github.com/rahulsalunke-design/Otium/issues).

## Requirements for building it yourself

- macOS (Apple Silicon or Intel)
- [Node.js](https://nodejs.org) 22.12 or newer (LTS recommended)

## Run it while developing

```bash
npm install
npm run dev
```

The Otium icon appears in your menu bar. Changes to the panel (anything in `src/renderer`) show up instantly. Changes to the engine room (`src/main`, `src/preload`) need a restart: press `Ctrl+C` in the terminal and run `npm run dev` again.

While developing, notifications show as coming from "Electron". The first time, macOS asks whether to allow them. If you miss that prompt, go to **System Settings → Notifications → Electron**.

## Build the app

```bash
npm run build
```

This creates `release/mac-arm64/Otium.app` (or `release/mac/Otium.app` on Intel Macs). Drag it into Applications to install it. Open at Login only works for the copy in Applications (the build folder is replaced on every build).

The app is **not signed with an Apple Developer ID**. It runs fine on the Mac that built it. On another Mac, macOS blocks it at first; see [Install](#install).

## Other commands

| Command | What it does |
| --- | --- |
| `npm run typecheck` | Checks the TypeScript for mistakes without building |
| `npm run icons` | Re-exports the app icon and menu bar icon from the SVGs in `design/app-icon/` |

## How it's put together

Electron apps have two halves. The **main process** is the engine room: it runs the whole time, even with the panel closed. The **renderer** is the panel you see, a small React web page. They talk only through a narrow, safe bridge (the preload script).

```
src/
├── shared/types.ts        Names and shapes used by both halves (reminders, built-in copy, limits)
├── main/                  Engine room
│   ├── index.ts           Startup: hides the dock icon, wires everything together
│   ├── timers.ts          One timer per switched-on reminder (stores the end time, so sleep doesn't throw it off)
│   ├── notifier.ts        macOS notifications and the Snooze button
│   ├── breakScreen.ts     The full-screen break: one see-through window per display, closed by Esc or when the break ends
│   ├── petWindow.ts       The break pet's small corner window (never takes the keyboard)
│   ├── away.ts            Reads idle time, screen lock, sleep and "keep the screen on" from macOS
│   ├── awayWatcher.ts     Decides whether you're here or away
│   ├── tour.ts            The first-run tutorial: its steps and the practice reminder's own clock
│   ├── sounds.ts          Plays reminder sounds with macOS's built-in afplay
│   ├── tray.ts            Menu bar icon and the panel window under it
│   ├── store.ts           Saved reminders (electron-store), checked and cleaned on every save
│   └── ipc.ts             Answers requests from the panel
├── preload/index.ts       The bridge: exposes window.otium to the panel
└── renderer/              The panel (React)
    └── src/
        ├── App.tsx        Header and the screens: timers, Edit reminders, Settings, Appearance, About, and the tutorial
        ├── components/    ListView, GlanceView, ReminderEditor, SettingsSection, AppearanceSection, ReminderIcon, Icons
        ├── lib/           time.ts: countdown formatting; radioKeys.ts: arrow keys for option groups
        ├── hooks/         useTimers: live data from the engine
        ├── styles.css     Colours (light and dark), type, layout
        └── themes.css     The other colour themes, plus the Glass background
resources/                 Menu bar icon (template images that macOS colours for you) and sounds/
design/app-icon/           Source SVGs for the app icon and the simplified menu bar icon
design/icon-concepts/      Icon exploration: round 1 (six concepts) and round 2 (Orbit and Dusk variations)
design/list-concepts/      List view exploration: layout sheets and the interactive prototype (prototype.html)
design/theme-concepts/     Theme exploration: palettes (themes.mjs), real-panel screenshots and the comparison sheet
scripts/make-sounds.py     Creates the four reminder sounds (original, MIT licensed): python3 scripts/make-sounds.py
build/icon.png             App icon used when packaging
```

Reminders and appearance are saved to `~/Library/Application Support/Otium/config.json`.

## Ideas for future versions

### Proposed from usability testing

Short usability sessions with a few people pointed to these gaps:

- ~~**Cooldown period**~~: **built** (see Cooldown above). After a reminder like Stand up goes off, the timer waits for a short break before counting down again.
- ~~**Full-screen break alarm**~~: **built** (see Full-screen break above), as a calm grey screen for the length of the cooldown rather than an alarm. Still to come: holding it back during video calls (see below). Original idea: a sound or a notification is easy to ignore. Some people would rather have the whole screen tell them to stop: a calm full-screen alarm that stays until they press a button (for example "Start break"), which then starts that reminder's break (and its cooldown). It would be a choice for each reminder, alongside the sound.
- **Rename the built-in reminders**: today you can rename your own reminders but not Stand up, Water and Eye break. People want to use their own words (for example "Walk around" instead of "Stand up"), so the built-in names should be editable too, with a way back to the original name.
- **Restart: automatic or manual**: today every reminder restarts by itself the moment it goes off. Each reminder should get a choice: **Automatic** (as now, optionally after the cooldown) or **Manual**, where the reminder waits with ▶ after it goes off and only starts counting again when you press start, for example once you're back at your desk. Manual restart pairs with the full-screen alarm and the cooldown: you decide when the break is over.

### Proposed next (December 2026)

- ~~**Stop or start everything at once**~~ and ~~**Freeze during meetings and focus time**~~: **built together as Focus mode** (see Focus mode above), shown first with four design versions. Not built yet: starting it by itself (a macOS Focus mode, a calendar event, or the mic/camera being in use). Original ideas, kept for reference:
  - **Stop or start everything at once**: with several timers running, stopping them one by one is slow. One control in the panel would **pause every running timer** in a single click, and another would **start them all again**. It could also offer "for 30 min", "for 1 hour" or "until I start them", so they come back on their own after a set time.
  - **Freeze during meetings and focus time**: a reminder in the middle of a meeting, a presentation or deep work is a distraction. Otium would **freeze** the timers (hold each countdown exactly where it is, with no reminders) while a meeting or focus session is on, then carry on from where they were afterwards. It could start with a manual **Freeze** button (for example "Freeze for this meeting"), then learn to do it by itself: when a macOS Focus mode is on, during a calendar event (with your permission to read the calendar), or while the microphone or camera is in use.

### Technical ideas

The code already has places for these:

- **Bulk stop and freeze**: `startAway()` / `endAway()` in `timers.ts` already hold every countdown and bring back only the ones they paused, so both ideas above can build on them (a timer to resume after a set time, and a source that says when a meeting or Focus starts and ends).
- **Spotify detection**: check what's playing via `osascript`, for example to hold reminders during calls or focus music. This would go in a new `src/main/integrations/` folder.
- **Not during calls**: before showing a full-screen break, check whether the microphone or camera is in use (CoreAudio's and CoreMediaIO's "is running somewhere" flags, read by a small native helper). That only says on or off, never listens, and needs no permission. During a call, fall back to the notification. It would go in `main/breakScreen.ts`.

## License

[MIT](LICENSE): you are free to use, change and share this code, as long as you keep the copyright notice.

# First-run tutorial: design and build plan

**Why.** Otium used to open silently: a small icon and nothing else, with the first nudge 20 minutes away. New people should see how it works, by doing it, before they leave it running.

**Goals.** Short, hands-on steps, can be skipped, can be replayed. Everything is inside the app.
**Not goals.** No link to the marketing page, no video, no tour of every setting.
**Must not.** Change anyone's real timers by accident, or appear for people who already use Otium.

## The flow (approved prototype: `prototype-first-run.html`)

1. **Welcome.** The panel opens by itself under the menu bar icon, which pulses.
2. **Change a timer.** A practice reminder at 5 min; Start turns on at 1.
3. **Watch it count.** A real minute, with pause and play, or "Show me now".
4. **It goes off.** Real sound and notification; the panel opens again if it was closed.
5. **Make it yours.** The real Stand up time (a short line instead if Stand up is off), and an **Open when you log in** switch, off for new installs.
6. **Focus** and 7. **the … menu.** A spotlight on the real button, one per step (mockup: `prototype-spotlight.html`). Nothing underneath can be clicked.

Every step after the welcome has a secondary **Back** button; going back from step 4 starts a fresh practice minute. Skipping or finishing counts as seen. Quitting halfway doesn't, so it starts again next time. Replay: … → How to use Otium.

## Approaches considered

- **A separate practice clock (chosen).** Uses the same timer code, on its own. Real reminders are never touched.
- **Set the real Stand up timer to 1 minute.** Less code, but replaying would reset a real countdown and could leave it at 1 minute.
- **A drawn demo.** Simplest, but nobody would see the real notification or be asked to allow it.

## Build plan

1. `src/main/tour.ts`: `Tour` holds the step and the practice clock. `store.ts`: remember whether it was seen; only a brand new install starts unseen.
2. `notifier.ts`, `tray.ts`, `ipc.ts`, `index.ts`: practice notification, pulsing icon, messages, opening on first launch.
3. `TourSection.tsx`, `TourSpotlight.tsx`, `useTour.ts`, `App.tsx`: the screens.
4. `MoreMenu.tsx`: How to use Otium.
5. Check: new install, existing user, skip, quit halfway, close during the countdown, Stand up switched off, replay.

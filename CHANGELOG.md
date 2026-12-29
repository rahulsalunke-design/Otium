# Changelog

Each version is a tag on GitHub (and a GitHub Release). The newest is first. For the problem and thinking behind each feature, see the [feature story](case-study/FEATURES.md).

## v2.4.1 (29 December 2026)

- **Delete any reminder.** Stand up, Water and Eye break can now be deleted too, with Undo, and **Restore default reminders** brings them back.
- **Open at Login is now your choice.** New installs start with it off, and the tutorial asks. If you already use Otium, your setting is unchanged.
- **Opening Otium again shows the panel**, so there is a way in if the menu bar icon is hidden.
- **No more camera, microphone or Bluetooth lines** in the app's details. Otium never used them.
- **A bigger Snooze link**, now 20 points tall.
- **Spotlight in the tutorial.** Focus and the **…** menu are now shown by dimming the panel and highlighting the real button, one step each. The tutorial has seven short steps.
- **Shorter menu names.** **How to use Otium** and **About Otium** in the **…** menu are now **How to use** and **About**.
- **Back in the tutorial.** Every step after the welcome has a **Back** button, so you can re-read a step you passed too quickly.

## v2.4 (27 December 2026)

- **First-run tutorial.** A new install opens the panel by itself and shows Otium in five short steps: find the icon, set a practice reminder to 1 minute, pause and play it, see it go off, then choose your own Stand up time. The practice reminder has its own clock, so your real ones aren't touched. Skip it any time, or replay it from **How to use Otium** in the **…** menu. People updating from an older version don't see it by themselves.
- **Pause when I'm away.** After 3 quiet minutes (or 2, 5 or 10), or as soon as the screen locks or the Mac sleeps, countdowns wait at the time they showed when you left, and carry on when you're back. After 15 minutes away they start fresh. Videos and calls count as being here. On by default; the first time it happens, Otium explains it and lets you turn it off.
- **Settings.** A new screen in the **…** menu for choices about the whole app. Appearance moved inside it.

## v2.3 (25 December 2026)

- **About Otium.** A new item in the **…** menu opens a short About screen: what Otium is, the version, when that version was released and who made it. It works with no internet.

## v2.2 (19 December 2026)

- **Focus: Until tomorrow.** A fourth Focus choice pauses every timer until 8:00 the next morning (the next 8:00 that is at least 3 hours away), and the menu shows the end time. While focus has more than an hour left, the pill reads like "7h 51m" instead of "471:00".

## v2.1.1 (18 December 2026)

- **Hardening.** Closed Electron's built-in debugging doors that an everyday user never needs. Other programs can no longer use Otium as a plain code runner or sneak in startup options, and the app refuses to start if its packaged code has been altered. Looks and behaviour are unchanged. See [SECURITY.md](SECURITY.md).

## v2.1 (16 December 2026)

A calmer header.

- **A quieter header.** The header keeps only the Focus pill, the List/Glance switch and a new **…** button. Edit reminders, Appearance and Quit moved into that menu. The window is also always tall enough for the Focus and … menus to open fully, even with a single reminder.

## v2.0.1 (14 December 2026)

Three small fixes for readability and Snooze.

- **Readable small accent text.** Snooze, Undo, Show me, the Focus pill and break times use a new `--accent-ink`, deeper than the accent in the Dusk, Dawn, Travertine and Tide light themes, so they reach the 4.5 : 1 contrast minimum. Dark themes are unchanged in look.
- **Readable button labels in Dusk and Dawn light.** Filled buttons and the "On break" pill use a slightly deeper fill (new `--accent-strong`) so the white label reaches the 4.5 : 1 contrast minimum. Other themes and the rings, links and tints are unchanged.
- **Snooze only while counting.** A paused, stopped or on-break reminder no longer shows Snooze (it used to start a paused reminder). The line now reads "Paused · every 20 min + 1 min break", and Snooze stays visible even when the schedule is long.

## v2.0 (December 2026)

Otium grows from a simple timer into something that looks after your breaks.

- **Cooldown.** After a reminder goes off, a short break counts down before the next round. Break rows have their own calm look: a tinted row, a dotted ring that breathes slowly, and an "On break" pill.
- **Full-screen break.** A calm grey screen with the reminder's name and the break countdown. Esc or a button closes it. It's off by default and can be switched on for any reminder.
- **Break pets.** Pick a small friend in Appearance (Mochi the cat, Biscuit the puppy, Clover the bunny, Hoot the owl, Pip the penguin, Pebble, Sprout or Puff). It pops up in the corner when a reminder goes off and stays for the break. Each one blinks and has its own habit.
- **Focus mode.** A **Focus** pill in the header pauses every timer for 30 minutes, 1 hour or until you end it. When it ends, every timer starts fresh.

## v1.0

The first version: reminders (Stand up, Water, Eye break, Neck Rotation and your own) in the menu bar, with List and Glance views, sounds, notifications, snooze, themes and a glass background.

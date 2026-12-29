# Otium: the story of every feature

This is the thinking behind Otium, one feature at a time, from the first build to today. For each one: **the problem** I saw, **what I considered**, **the solution**, and **why it works**. Each feature also says which version it shipped in.

Otium is a project I built from scratch, from a bare-bones MVP to a fully featured product. It went through many rounds of iteration: nearly every feature started as several design options, one was built, and it was then tested by using it, so each change below is something I tried and checked, not just drew. This document records my thinking at each step, so anyone can follow how it got here.

Short version of the whole story: Otium started as three fixed timers. Then it became personal (your reminders, sounds and look), then calm and accessible, and finally it started to look after your *breaks*, not just remind you to take them.

- Each entry's screenshots are in [`screenshots/`](screenshots/README.md), in the folder named under the heading.
- For the release notes only, see the [changelog](../CHANGELOG.md).

## Versions at a glance

| Version | Released | Features |
|---|---|---|
| **v1.0** | 24 Nov 2026 | [1 First build](#1-first-build-called-pause) · [2 A new name](#2-a-new-name-otium) · [3 Custom reminders](#3-custom-reminders) · [4 Reminder sounds](#4-reminder-sounds) · [5 Quit in the header](#5-quit-in-the-header) · [6 Icons and Glance view](#6-icons-and-glance-view) · [7 Compact list view](#7-compact-list-view) · [8 Themes](#8-themes) · [9 Split editing](#9-split-editing) · [10 Reset button](#10-reset-button) · [11 Instant editing](#11-instant-editing) · [12 Start when Otium opens](#12-start-when-otium-opens) |
| **v2.0** | 12 Dec 2026 | [13 Accessibility pass](#13-accessibility-pass) · [14 Cooldown](#14-cooldown) · [15 A break that looks like rest](#15-a-break-that-looks-like-rest) · [16 Full-screen break](#16-full-screen-break) · [17 Break pets](#17-break-pets) · [18 Focus mode](#18-focus-mode) |
| **v2.1** | 16 Dec 2026 | [19 A quieter header](#19-a-quieter-header) |
| **v2.3** | 25 Dec 2026 | [20 About Otium](#20-about-otium) |
| **v2.4** | 27 Dec 2026 | [21 Settings, and pausing when you're away](#21-settings-and-pausing-when-youre-away) · [22 First-run tutorial](#22-first-run-tutorial) |

The accessibility pass (28 Nov) came after the v1.0 tag, so it belongs to v2.0.

---

## Where it began

**The problem.** Desk work is most of our working lives, but bodies aren't made to sit still for hours. Stiff necks, tired eyes and forgotten water add up. A workout after work doesn't undo a day of sitting; what helps is breaking it up, little and often. And it's easy to forget, exactly when you're most focused.

**The idea.** A calm menu bar app that pairs the rhythm of Pomodoro with what the body needs: stand up, drink water, rest your eyes. Each reminder keeps its own rhythm, so an eye break can come every 20 minutes while standing up comes every 45. It stays quiet, keeps everything on your Mac, and isn't medical advice: just a nudge.

---

# Version 1.0

## 1. First build, called "Pause"
`v1.0` · 21 Nov 2026 · [`01-pause-v1`](screenshots/01-pause-v1)

**The problem.** There was nothing yet to test the idea with. I needed the smallest version that proves a reminder in the menu bar is something people would actually use.

**The solution.** Three fixed timers: Stand up (45 min), Water (60 min) and Eye break (20 min, the 20-20-20 rule). Each has start, pause and reset, a live countdown, a notification when it goes off, and a Snooze button. A Settings screen changes the three intervals.

**Why it works.** The smallest honest version: it does the one thing, and every later feature grew from using it.

## 2. A new name: Otium
`v1.0` · 21 Nov 2026 · [`02-renamed-otium`](screenshots/02-renamed-otium)

**The problem.** "Pause" was a generic word, and it sounds like a media button. It didn't say what the app was about.

**The solution.** Renamed to **Otium**, Latin for leisure: time away from work, the opposite of *negotium* (business). Nothing else changed.

**Why it works.** A name with a story fits the calm tone the app was aiming for, and it's one you can say out loud and remember.

## 3. Custom reminders
`v1.0` · 21 Nov 2026 · [`03-custom-reminders`](screenshots/03-custom-reminders)

**The problem.** Three fixed reminders can't fit everyone. Some people don't want a water reminder; others want to stretch or walk.

**The solution.** An on/off switch for each built-in reminder, and the ability to add, rename and delete your own (up to 10). When everything is off, the panel says so and offers a way to switch reminders on. The list scrolls when it gets long.

**Why it works.** The app moves from a fixed tool to a personal one: people choose what they're reminded about.

## 4. Reminder sounds
`v1.0` · 21 Nov 2026 · [`04-reminder-sounds`](screenshots/04-reminder-sounds)

**The problem.** Every reminder sounded the same, so you couldn't tell which one had gone off without looking.

**The solution.** Each reminder gets its own sound from four calm ones made for Otium (Chime, Droplet, Rise, Bowl), or silence. Choosing a sound plays it, so you hear it before you decide.

**Why it works.** Each reminder has its own voice, so you know it's the eye break from the sound alone, and the sounds are gentle enough not to startle.

## 5. Quit in the header
`v1.0` · 21 Nov 2026 · [`05-quit-in-header`](screenshots/05-quit-in-header)

**The problem.** Quit sat in a footer link, taking up a whole row for something used rarely.

**The solution.** Quit became a power icon in the header next to Settings, and the footer was removed.

**Why it works.** Quieter layout: app-level actions live together at the top, and the panel is shorter.

## 6. Icons and Glance view
`v1.0` · 21 Nov 2026 · [`06-icons-and-glance-view`](screenshots/06-icons-and-glance-view)

**The problem.** Reading names and exact seconds takes effort. Most of the time you only want to know "how long until the next one?"

**The solution.** Every reminder gets an icon (21 to choose from). A new **Glance** view shows a grid of rings that empty like a clock, with minutes only. A List/Glance switch in the header lets you choose.

**Why it works.** From reading to glancing: an icon is recognised faster than a word, and a ring shows progress without needing numbers.

## 7. Compact list view
`v1.0` · 21 Nov 2026 · [`07-compact-list-view`](screenshots/07-compact-list-view)

**The problem.** The card list was tall. Four reminders took most of the screen, and every card showed details you rarely need.

**What I considered.** Sixteen layouts across two rounds ([list view exploration](list-view-exploration)). I combined the best two (B4 and D4).

**The solution.** Each reminder became a single calm row: a ring gauge with its icon, the name, the countdown and pause. Details such as "every N min" and Snooze appear only when you hover. About 55% shorter. The app icon was also redrawn here ([icon exploration](icon-exploration/icon-exploration.md)): from a pause symbol to **Orbit × Dusk**: the sun setting inside a ring, which says both "time passing" and "stepping away" in one mark. It was chosen from 6 concepts over three rounds.

**Why it works.** Less chrome, same control. Details appear only when you reach for them.

## 8. Themes
`v1.0` · 21 Nov 2026 · [`08-themes`](screenshots/08-themes)

**The problem.** One look doesn't suit everyone, or every time of day. An app that lives on your screen all day should feel like yours.

**What I considered.** Several theme directions ([theme exploration](theme-exploration)). A serif typeface was built and then removed, because it didn't fit the calm feel.

**The solution.** An Appearance section with six colour themes (Sage, Dusk, Dawn, Travertine, Tide, Graphite), **Follow the day** (it changes with the time, echoing the icon) and a **Glass** background. Everything previews live before you commit.

**Why it works.** The product starts to feel personal, and it never asks you to commit before you see it.

## 9. Split editing
`v1.0` · 21 Nov 2026 · [`09-split-editing`](screenshots/09-split-editing)

**The problem.** All settings lived in one long form that grew with every feature. Editing a reminder meant leaving the list and scrolling a long page.

**What I considered.** Several ways to organise settings ([settings exploration](settings-exploration)). I chose to split it in two.

**The solution.** **Edit reminders** turns the list itself into editable lines that open in place. **Appearance** gets its own short screen.

**Why it works.** Settings that don't grow with you: editing happens where the reminders are, and one long form becomes two short, focused screens.

## 10. Reset button
`v1.0` · 23 Nov 2026 · [`10-reset-button`](screenshots/10-reset-button)

**The problem.** Reset was hidden behind hovering the ring, so a main action was hard to find.

**The solution.** ↺ Reset is back, visible beside pause/play on every row. Snooze moved to the row's second line, so names never get cut off. A row stays open after its reminder goes off.

**Why it works.** A step back toward the obvious: visible beats clever for something people use every day.

## 11. Instant editing
`v1.0` · 23 Nov 2026 · [`11-instant-editing`](screenshots/11-instant-editing)

**The problem.** Edit reminders had Cancel and Done. People changed something, left without pressing Done and lost it, or weren't sure what Cancel would undo. A switch that waits for Done is a small lie.

**What I considered.** Several ways to handle on/off and saving ([on/off exploration](toggle-exploration)). I picked option G: apply everything immediately.

**The solution.** No Cancel or Done. Every change (switch, interval, sound, icon, name, add, delete) saves the moment you make it. A 4-second **Undo** appears after switching off or deleting. A half-typed entry keeps its last valid value.

**Why it works.** The control means what it looks like. Nothing is lost by walking away, and Undo protects the one action you can't change back.

## 12. Start when Otium opens
`v1.0` · 24 Nov 2026 · [`12-start-when-opens`](screenshots/12-start-when-opens)

**The problem.** Otium starts at login and every reminder began counting at once, including ones you don't want first thing in the morning.

**The solution.** A per-reminder checkbox, ticked by default (so nothing changes for existing reminders). Untick it and that reminder waits with ▶ after Otium opens, until you press start.

**Why it works.** Not every reminder is wanted every day. Starting everything was a default, and now each reminder can choose.

---

# Version 2.0

## 13. Accessibility pass
`v2.0` · 28 Nov 2026 · [`13-accessibility`](screenshots/13-accessibility)

**The problem.** An accessibility review found the quiet look had gone too faint: small grey text was hard to read, fields and switches had no visible edge, and parts needed a mouse.

**The solution.**
- Small grey text darkened to 4.5:1 contrast in every theme.
- Fields, the sound menu, the checkbox and the off switch got edges you can see (3:1).
- A solid focus ring that is never cut off, and arrow keys in the List/Glance switch, themes and icons.
- Focus that follows you between screens and after a delete.
- An Undo that lasts 10 seconds, waits while you hover over it, is read out by VoiceOver and works with ⌘Z.

**Why it works.** Calm shouldn't mean faint. The look stays quiet, but every word is readable and the whole panel works from the keyboard and with VoiceOver.

## 14. Cooldown
`v2.0` · 5 Dec 2026 · [`14-cooldown`](screenshots/14-cooldown)

**The problem.** From usability testing: when a reminder went off, people got up for their break and came back to find the next countdown already running. The break itself was part of the timer's time.

**The solution.** After a reminder goes off, a short **cooldown** break (Off, 1–5 or 10 minutes, set per reminder; Stand up defaults to 3) happens before the next countdown starts. The row shows "Break" with the time left. ▶ ends the break early.

**Why it works.** The first feature that came straight out of user research: the reminder now waits for you.

## 15. A break that looks like rest
`v2.0` · 7 Dec 2026 · [`15-break-look`](screenshots/15-break-look)

**The problem.** The cooldown worked, but you couldn't see it until a reminder went off, and a break looked just like a countdown.

**What I considered.** Four mockups: a grey ring, a tinted row, a warm ring and a dotted ring. I combined two of them.

**The solution.** Rows say "+ 2 min break" ahead of time. During a break, the row takes a soft theme-colour tint and an **On break** pill, and the ring turns dotted and slowly "breathes" (7 seconds a breath).

**Why it works.** A feature nobody can see isn't there yet. Rest now reads differently from a countdown, calm and slow.

## 16. Full-screen break
`v2.0` · 8 Dec 2026 · [`16-full-screen-break`](screenshots/16-full-screen-break)

**The problem.** The second idea from testing: a sound or a notification is easy to ignore. Some people want the whole screen to tell them to stop.

**What I considered.** Safety first: nothing to type, so it can never trap anyone, and a way out is always one key away.

**The solution.** A per-reminder option (off by default). During the cooldown, a soft grey layer covers every screen with the reminder's name, the breathing ring and a large countdown. **Esc** or **Close** puts it away (the break carries on); **End break** starts the next countdown now. It can be switched on for any reminder.

**Why it works.** A break you can't miss, and can always leave.

**Not yet.** Holding it back during video calls (it would check whether the microphone or camera is in use).

## 17. Break pets
`v2.0` · 9 Dec 2026 · [`17-break-pets`](screenshots/17-break-pets)

**The problem.** A full-screen takeover is strong. Some people want a friendlier nudge that doesn't cover their work.

**What I considered.** Two rounds of mockups. First I wanted a pet per reminder, but custom reminders have no natural animal, so I chose **one pet for all reminders**.

**The solution.** In Appearance, pick a small friend: Mochi the cat, Biscuit the puppy, Clover the bunny, Hoot the owl, Pip the penguin, Pebble, Sprout or Puff (or none, the default). When a reminder goes off, it pops up in the corner with a speech bubble, stays for the break with the time left, then leaves. It never takes your keyboard. Each pet blinks and has its own habit (an ear flick, a wagging tail, a twitchy nose, a head tilt, a waddle, a squish, swaying leaves or a doze).

**Why it works.** A reminder with a face. It tells you gently, and leaves when you're back.

## 18. Focus mode
`v2.0` · 12 Dec 2026 · [`18-focus-mode`](screenshots/18-focus-mode)

**The problem.** Reminders don't know you're in a meeting. A Stand up popup in the middle of a presentation is a distraction, and pausing four timers one by one is too much effort in the moment.

**What I considered.** Two ideas from the future list (stop or start everything, and freeze during meetings) turned out to be the same thing, so I built them as one. Four designs were mocked: a single header button, a Focus pill with a menu, a card on top of the list, and a menu-bar option. The pill won because you choose the length up front and it ends by itself.

**The solution.** A **Focus** pill in the header: choose 30 minutes, 1 hour, until tomorrow morning (added in v2.2) or until you end it. Every timer pauses and nothing goes off. When it ends, every timer starts again **from its full length**, since a countdown from before a meeting means little afterwards. If the time ran out by itself, a quiet notification says so.

**Why it works.** A way to say "not now", with no effort in the moment.

**Not yet.** It can't notice a meeting by itself (from a Mac Focus mode, a calendar event or the mic being in use).

---

# Version 2.1

## 19. A quieter header
`v2.1` · 16 Dec 2026 · [`19-quieter-header`](screenshots/19-quieter-header)

**The problem.** The header had grown crowded: the name, the Focus pill, the List/Glance switch and three icon buttons all fought for one line. They were also different kinds of thing: a status, a view option, two screens and a system command.

**What I considered.** Four layouts: a toolbar along the bottom, a rail down the side, a "…" menu, and labelled tabs along the bottom. I turned three of them (bottom toolbar, "…" menu and bottom tabs) into clickable prototypes to try before choosing.

**The solution.** The header keeps what I use often: the Focus pill and the List/Glance switch. Edit reminders, Appearance and Quit moved into one **…** menu. It works from the keyboard, and focus returns to the button when you come back.

**Why it works.** It sorts controls by how often they're used. Rare things are one calm click away, not on show all day.

---

# Version 2.3

## 20. About Otium
`v2.3` · 25 Dec 2026 · [`20-about`](screenshots/20-about)

**The problem.** I wanted to send Otium to other people, but the app couldn't say what it was, which version they had or who made it.

**What I considered.** Putting the version straight into the … menu, or giving it a small screen of its own.

**The solution.** **About Otium** in the … menu opens a short screen: the name, one line about the app, the version, when it was released and who made it. It needs no internet.

**Why it works.** The menu stays short, and when someone reports a problem I can ask them to read me the version.

---

# Version 2.4

## 21. Settings, and pausing when you're away
`v2.4` · 27 Dec 2026 · [`21-settings-and-away`](screenshots/21-settings-and-away)

**The problem.** Countdowns kept running when nobody was at the desk. A reminder that goes off to an empty chair is only noise, and you come back to a countdown that ran without you.

**The solution.** After 3 quiet minutes, or as soon as the screen locks or the Mac sleeps, every countdown waits and carries on when you're back. After 15 minutes away they start fresh, since that was a break. Videos and calls count as being here. The first time it happens, Otium says so and lets you turn it off. It's a choice about the whole app, so it lives on a new **Settings** screen, and Appearance moved in there too.

**Why it works.** Otium follows your day without being told, and explains itself once so it never looks broken.

**Not yet.** Otium can't see you. A long read without scrolling looks like being away, so the wait can be made longer or switched off.

## 22. First-run tutorial
`v2.4` · 27 Dec 2026 · [`22-first-run-tutorial`](screenshots/22-first-run-tutorial)

**The problem.** Otium used to open in silence: one small icon in the menu bar, and the first nudge 20 minutes away. Someone new couldn't tell what it did, or even that it was running.

**What I considered.** Setting the real Stand up timer to 1 minute (but replaying would disturb a real countdown), a drawn demo (but nobody would meet the real notification), or a separate practice reminder. I also didn't want it to depend on a web page. I clicked through a [prototype](onboarding-exploration/prototype-first-run.html) of every step before building it.

**The solution.** Five short steps inside the panel: find the icon, set a practice reminder to 1 minute, pause and play it, see it go off for real, then choose your own Stand up time. You can skip it, or replay it from **How to use Otium** in the **…** menu. People who already use Otium don't see it by themselves.

**Why it works.** People learn it by doing it, on the same rows and buttons they'll use every day, and finish with Otium already set up for them.

## 23. A tutorial you can step back through
`v2.4.1` · 29 Dec 2026 · [`23-tutorial-spotlight`](screenshots/23-tutorial-spotlight)

**The problem.** The tutorial only went forward. Its last step also listed Focus and the **…** menu as two lines of text, so people had to read about a button and then go and find it.

**The solution.** A **Back** button on every step after the welcome. Focus and the menu each get their own step, where the panel dims around the real button. I clicked through a [mockup](onboarding-exploration/prototype-spotlight.html) before building it.

**Why it works.** The words sit next to the thing they describe, one idea at a time, and nothing behind can be pressed by accident.

## 24. Delete any reminder
`v2.4.1` · 29 Dec 2026 · [`24-delete-any-reminder`](screenshots/24-delete-any-reminder)

**The problem.** Stand up, Water and Eye break could only be switched off. Someone who never wanted one still had it in their list.

**The solution.** **Delete reminder** on every one, with **Undo** straight after. **Restore default reminders** appears only when a built-in one is missing.

**Why it works.** The list holds only what you care about, and nothing is lost for good.

## 25. Checked against Apple's guidelines
`v2.4.1` · 29 Dec 2026

**The problem.** I hadn't checked Otium against Apple's own rules and design advice. It started at login without asking, opening it a second time did nothing, its details claimed it needed the camera and microphone, and the Snooze link was too small.

**The solution.** New installs are asked about starting at login, opening Otium again shows the panel, the unused permission lines are gone, and Snooze is 20 points tall.

**Not yet.** Otium still isn't notarized by Apple, so macOS warns people the first time they open it.

---

# What's next

See [Ideas for future versions](../README.md#ideas-for-future-versions) in the README: renaming the built-in reminders, manual restart, starting Focus by itself, and not interrupting calls.

*When a feature is released, add it here as the next number, with its version, and add it to the changelog.*

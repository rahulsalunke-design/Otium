# Security

Otium is a small menu bar app. It is built to need as little trust as possible.

## What it does and doesn't do

- **No network.** Otium never connects to the internet. It has no accounts, no tracking and no update checker, so your reminders and settings stay on your Mac.
- **Settings are private.** They are stored in your own user folder, readable only by your account.
- **No outside code.** Everything on screen is the app's own code. Reminder names are shown as plain text and never run as code, and a content rule blocks outside scripts.
- **Locked-down windows.** Each window is sandboxed and cut off from the system. The panel can only ask the app for a short, checked list of things (start a timer, change a setting, and so on); anything else is ignored.
- **One outside program.** The only program Otium starts is macOS's own sound player, with a fixed file.

## Hardening in the build

The packaged app turns off Electron's debugging doors (see `electron-builder.yml`):

| Switch | Effect |
| --- | --- |
| `runAsNode` off | Another program can't use Otium as a plain Node.js runner. |
| `enableNodeOptionsEnvironmentVariable` off | Startup options can't be slipped in through the environment. |
| `enableNodeCliInspectArguments` off | No `--inspect` debugging flags. |
| `enableEmbeddedAsarIntegrityValidation` on | Otium won't start if its packaged code was altered. |
| `onlyLoadAppFromAsar` on | It only loads the packaged app code. |

Two switches are left at their defaults on purpose: `grantFileProtocolExtraPrivileges` (turning it off stops the packaged app from loading its own screens) and `enableCookieEncryption` (Otium stores no cookies, and turning it on can make macOS ask for Keychain access).

## Known limits

- The app is only signed locally (ad hoc), not with an Apple Developer ID, so other Macs show a warning the first time it opens.
- There is no automatic update, so a new version has to be downloaded by hand.

## Reporting a problem

Open an issue on the GitHub repository, or contact the author directly.

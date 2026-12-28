const { execFileSync } = require('node:child_process')
const { join } = require('node:path')

// Why: Electron adds lines saying the app needs the camera, microphone and Bluetooth. Otium uses
// none of them, so they are removed before the app is signed.
const UNUSED = [
  'NSCameraUsageDescription',
  'NSMicrophoneUsageDescription',
  'NSAudioCaptureUsageDescription',
  'NSBluetoothAlwaysUsageDescription',
  'NSBluetoothPeripheralUsageDescription'
]

exports.default = async function ({ appOutDir, packager, electronPlatformName }) {
  if (electronPlatformName !== 'darwin') return
  const plist = join(appOutDir, `${packager.appInfo.productFilename}.app`, 'Contents', 'Info.plist')
  for (const key of UNUSED) {
    try {
      execFileSync('plutil', ['-remove', key, plist], { stdio: 'ignore' })
    } catch {
      // Not there in this Electron version, which is fine.
    }
  }
}

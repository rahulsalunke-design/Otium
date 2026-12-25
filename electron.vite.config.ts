import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'electron-vite'
import react from '@vitejs/plugin-react'

// Why: one short name (@shared) for the types that every part of the app uses, so the engine
// and the panel can never drift apart on what a reminder looks like.
const shared = { '@shared': resolve('src/shared') }

// Why: the About screen shows the version and when it was released. Both are read from the
// files we already update for every release, so there is no third place to forget.
const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const released = readFileSync('CHANGELOG.md', 'utf8')
  .split('\n')
  .find((line) => line.startsWith(`## v${version.replace(/\.0$/, '')} (`))
  ?.match(/\((.+)\)/)?.[1]
if (!released) throw new Error(`CHANGELOG.md has no dated heading for version ${version}`)

export default defineConfig({
  main: {
    resolve: { alias: shared }
  },
  preload: {
    resolve: { alias: shared },
    build: {
      // The panel runs sandboxed, and sandboxed preload scripts must be CommonJS.
      rolldownOptions: {
        output: { format: 'cjs', entryFileNames: '[name].cjs' }
      }
    }
  },
  renderer: {
    resolve: { alias: shared },
    plugins: [react()],
    define: { __APP_VERSION__: JSON.stringify(version), __APP_RELEASED__: JSON.stringify(released) },
    build: { minify: true }
  }
})

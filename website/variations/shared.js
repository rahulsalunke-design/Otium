// Why: the header, download link and first-time help are the same everywhere. Change the
// version here once and every variation follows.
const RELEASE = { version: '2.4.1', size: '123 MB', url: 'https://github.com/rahulsalunke-design/Otium/releases/download/v2.4.1/Otium-2.4.1-mac-arm64.zip' }

document.querySelector('.page').insertAdjacentHTML('afterbegin', `
<header class="top">
  <span class="brand"><svg width="26" height="26" viewBox="222 222 580 580" aria-hidden="true">
    <circle cx="512" cy="512" r="250" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="60"/>
    <path d="M512 262A250 250 0 1 1 262 512" fill="none" stroke="currentColor" stroke-width="60" stroke-linecap="round"/>
    <path d="M392 572a120 120 0 0 1 240 0Z" fill="currentColor"/><path d="M352 572h320" stroke="currentColor" stroke-width="36" stroke-linecap="round"/></svg>Otium</span>
  <a href="https://github.com/rahulsalunke-design/Otium">GitHub</a>
</header>`)
document.body.insertAdjacentHTML('beforeend', `
<dialog aria-labelledby="help-title">
  <h2 id="help-title">Opening Otium the first time</h2>
  <p>macOS will say it can’t verify the app, because Otium isn’t signed with an Apple Developer ID yet. You only do this once.</p>
  <ol><li>Unzip the download and drag Otium into Applications.</li><li>Open it, then close the warning.</li>
  <li>Go to System Settings, then Privacy &amp; Security.</li><li>Scroll down, click Open Anyway and confirm.</li></ol>
  <form method="dialog"><button class="btn">Got it</button></form>
</dialog>`)
const help = document.querySelector('dialog')
help.addEventListener('click', (e) => { if (e.target === help) help.close() })
document.querySelector('.facts').innerHTML = `Free and open source. Version ${RELEASE.version}, ${RELEASE.size}. Needs an Apple Silicon Mac with macOS 13 or later. macOS shows a warning the first time: <button>how to open it</button>`
document.querySelector('.facts button').addEventListener('click', () => help.showModal())
const dl = document.querySelector('.download')
dl.href = RELEASE.url
dl.addEventListener('click', () => help.showModal())

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { BreakScreen } from './components/BreakScreen'
import { PetScreen } from './components/PetScreen'
import './styles.css'
import './themes.css'

// Why: the panel, the full-screen break and the pet are three windows but one page. They share
// the same themes, icons and timers, so they always look like one app.
// The full-screen break loads this same page with #break=<reminder id>.
const breakId = location.hash.startsWith('#break=') ? decodeURIComponent(location.hash.slice(7)) : null
// The break pet's corner window loads it with #pet=<reminder id or 'preview'>.
const petId = location.hash.startsWith('#pet=') ? decodeURIComponent(location.hash.slice(5)) : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>{breakId ? <BreakScreen id={breakId} /> : petId ? <PetScreen id={petId} /> : <App />}</StrictMode>
)

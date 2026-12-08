import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { BreakScreen } from './components/BreakScreen'
import './styles.css'
import './themes.css'

// The full-screen break loads this same page with #break=<reminder id>.
const breakId = location.hash.startsWith('#break=') ? decodeURIComponent(location.hash.slice(7)) : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>{breakId ? <BreakScreen id={breakId} /> : <App />}</StrictMode>
)

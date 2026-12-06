import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fonts are bundled with the site (not loaded from Google), latin subset only.
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/cinzel/latin-500.css'

import './styles/theme.css'
import './styles/global.css'
import './styles/animations.css'

import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

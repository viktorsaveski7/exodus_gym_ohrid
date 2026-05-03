// Application entry point — initialises i18n before rendering
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n'       // Must be imported before App so translations are ready
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

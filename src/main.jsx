import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from '@/i18n/LanguageProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*
      El proveedor de idioma envuelve al router porque el Navbar, el pie y las
      páginas legales necesitan el idioma, y todos cuelgan de él.
    */}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)

import '@fontsource-variable/inter/wght.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { PrivacyPolicy, TermsOfUse } from './pages/Legal.tsx'

// Two extra static pages; everything else is the one-page site.
const pages: Record<string, () => React.JSX.Element> = { '/privacy': PrivacyPolicy, '/terms': TermsOfUse }
const Page = pages[window.location.pathname.replace(/\/$/, '')] ?? App

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)

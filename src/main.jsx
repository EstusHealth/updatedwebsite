import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Analytics } from '@vercel/analytics/react'
import App from './App.jsx'
import { ToastProvider } from './components/Toast'
import { pageFor, cleanPath, NotFoundPage } from './lib/pages'
import './styles/tokens.css'

const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ToastProvider>
          <App />
          <Analytics />
        </ToastProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)

/* The build writes finished HTML for every page and stamps #root with the path
   it was made for. If it matches, React attaches to what is already on screen.
   A query string (a shared quiz result, a tracking tag) can change the page,
   so those render fresh. */
async function start() {
  const root = document.getElementById('root')
  await (pageFor(location.pathname) ?? NotFoundPage).preload()
  const ready = root.dataset.path === cleanPath(location.pathname) && !location.search
  if (ready) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
start()

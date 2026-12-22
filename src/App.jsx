import { Suspense } from 'react'
import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import MetaPixel from './components/MetaPixel'
import { PAGES, NotFoundPage } from './lib/pages'
import vercel from '../vercel.json'

/* Old URLs. Vercel sends a real 308 on a cold visit; this covers links clicked
   inside the site, where no request is made. Same list, one source. */
const REDIRECTS = vercel.redirects.filter((r) => !r.has)

function Redirect({ to }) {
  const params = useParams()
  return <Navigate to={to.replace(/:(\w+)/g, (_, k) => params[k])} replace />
}

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <MetaPixel />
      <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-busy="true" />}>
        <Routes>
          {Object.entries(PAGES).map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
          {REDIRECTS.map((r) => <Route key={r.source} path={r.source} element={<Redirect to={r.destination} />} />)}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

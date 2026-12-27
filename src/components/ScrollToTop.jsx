import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* Reset scroll on route change, but respect in-page links such as
   /contact#fees. A new page can take a moment to load, so wait for its section
   to exist before scrolling to it. `key` changes on every click, so tapping
   the same in-page link twice works too. */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined }
    const id = decodeURIComponent(hash.slice(1))
    let tries = 0
    let timer
    const look = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView()
      else if (tries++ < 60) timer = setTimeout(look, 50)
    }
    look()
    return () => clearTimeout(timer)
  }, [pathname, hash, hash && key])
  return null
}

/* ==========================================================================
   Comfort settings: light, text size, spacing, motion.

   Saved in this browser only (localStorage), never sent anywhere. The values
   live as data attributes on <html>, and src/styles/tokens.css does the rest.
   index.html runs a tiny copy of `apply` before first paint, so a returning
   visitor never sees a flash of the wrong setting. Keep KEY in sync with it.
   ========================================================================== */
import { useSyncExternalStore } from 'react'

const KEY = 'estus-comfort'
export const DEFAULTS = Object.freeze({ theme: 'light', size: '1', space: 'normal', motion: 'on' })

let state = null
const listeners = new Set()

function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    return raw && typeof raw === 'object' ? { ...DEFAULTS, ...raw } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

const snapshot = () => (state ??= read())
const serverSnapshot = () => DEFAULTS
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }

export const useComfort = () => useSyncExternalStore(subscribe, snapshot, serverSnapshot)

export const motionOk = () =>
  snapshot().motion !== 'off' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

function commit(next) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* private mode: works until reload */ }
  const el = document.documentElement
  for (const k of Object.keys(DEFAULTS)) el.dataset[k] = next[k]
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next.theme === 'dim' ? '#1A2147' : '#FFFFFF')
  listeners.forEach((fn) => fn())
}

/* `from` is the point the light changes from, for example the lamp switch.
   The new light spreads out from there where the browser can do it. */
export function setComfort(patch, from) {
  const next = { ...snapshot(), ...patch }
  const lightChanged = next.theme !== snapshot().theme
  if (!lightChanged || !from || !document.startViewTransition || !motionOk()) return commit(next)
  const r = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))
  const t = document.startViewTransition(() => commit(next))
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${from.x}px ${from.y}px)`, `circle(${r}px at ${from.x}px ${from.y}px)`] },
      { duration: 650, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
    )
  }).catch(() => {})
}

export const pointOf = (e) => {
  if (e.clientX || e.clientY) return { x: e.clientX, y: e.clientY }
  const b = e.currentTarget.getBoundingClientRect() // keyboard press
  return { x: b.left + b.width / 2, y: b.top + b.height / 2 }
}

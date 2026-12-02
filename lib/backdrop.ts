/*
 * Lets foreground motion wait for the WebGL background. Building a scene
 * blocks the main thread for a moment, so JS-driven animation starts after it.
 */
const READY_EVENT = "backdrop:ready"
const READY_ATTRIBUTE = "data-backdrop-ready"

export function markBackdropReady() {
  const root = document.documentElement
  if (root.hasAttribute(READY_ATTRIBUTE)) return

  root.setAttribute(READY_ATTRIBUTE, "")
  window.dispatchEvent(new Event(READY_EVENT))
}

/* Runs `callback` once the background is up, or after `timeoutMs` at most. */
export function whenBackdropReady(callback: () => void, timeoutMs: number) {
  if (document.documentElement.hasAttribute(READY_ATTRIBUTE)) {
    callback()
    return () => {}
  }

  let done = false
  const run = () => {
    if (done) return
    done = true
    window.clearTimeout(timer)
    window.removeEventListener(READY_EVENT, run)
    callback()
  }

  const timer = window.setTimeout(run, timeoutMs)
  window.addEventListener(READY_EVENT, run)

  return () => {
    done = true
    window.clearTimeout(timer)
    window.removeEventListener(READY_EVENT, run)
  }
}

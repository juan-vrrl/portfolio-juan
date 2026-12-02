"use client"

import { useEffect, useState } from "react"
import { whenBackdropReady } from "@/lib/backdrop"

const TYPE_MS = 58
const DELETE_MS = 26
const HOLD_MS = 1900
const GAP_MS = 320
/* Longest the loop waits for the WebGL background before starting anyway. */
const BACKDROP_WAIT_MS = 4500

/*
 * Typewriter loop. The first phrase is server-rendered, so the line is
 * complete at first paint; the loop only begins once the background scene has
 * been built, because that briefly blocks the main thread.
 */
export function TypingPhrases({ strings }: { strings: string[] }) {
  const [text, setText] = useState(strings[0] ?? "")

  useEffect(() => {
    if (strings.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timer: number | undefined
    let phrase = 0
    let length = strings[0].length
    let deleting = true

    const step = () => {
      if (deleting) {
        length -= 1
        setText(strings[phrase].slice(0, length))

        if (length > 0) {
          timer = window.setTimeout(step, DELETE_MS)
          return
        }

        deleting = false
        phrase = (phrase + 1) % strings.length
        timer = window.setTimeout(step, GAP_MS)
        return
      }

      length += 1
      setText(strings[phrase].slice(0, length))

      if (length < strings[phrase].length) {
        timer = window.setTimeout(step, TYPE_MS)
        return
      }

      deleting = true
      timer = window.setTimeout(step, HOLD_MS)
    }

    const cancelWait = whenBackdropReady(() => {
      timer = window.setTimeout(step, HOLD_MS)
    }, BACKDROP_WAIT_MS)

    return () => {
      cancelWait()
      window.clearTimeout(timer)
    }
  }, [strings])

  return (
    <>
      {text}
      <span className="typing-caret">_</span>
    </>
  )
}

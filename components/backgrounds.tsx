"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import {
  VANTA_EFFECTS,
  type RenderPolicy,
  type VantaVariant,
} from "@/components/vanta-effects"
import { markBackdropReady } from "@/lib/backdrop"

const ROUTE_VARIANTS: Record<string, VantaVariant> = {
  "/": "birds",
  "/about": "waves",
  "/projects": "fog",
}

const VARIANTS: VantaVariant[] = ["birds", "fog", "waves"]

/* Matches the `.backdrop-layer` opacity transition in globals.css. */
const FADE_MS = 1000
/* First paint: let the page entrance finish before building a scene. */
const ENTRANCE_SETTLE_MS = 1600
/* Route change: let the incoming page's reveals start first. */
const ROUTE_SETTLE_MS = 700

/* Frame governor: sustained frames slower than this lower the resolution. */
const SLOW_FRAME_MS = 19
const GOVERNOR_WINDOW_MS = 1500
const GOVERNOR_STEP = 0.75
/* A step must speed frames up by this factor, or resolution is not the cause. */
const GOVERNOR_GAIN = 0.88
/* Gaps longer than this are pauses or hidden tabs, not slow frames. */
const FRAME_GAP_MS = 250

type VantaEffectInstance = {
  destroy(): void
  resize(): void
  options: Record<string, unknown>
  renderer?: { dispose?: () => void; forceContextLoss?: () => void } | null
  isOnScreen?: () => boolean
  animationLoop: (time?: number) => void
  req?: number | null
}

type EffectRecord = {
  instance: VantaEffectInstance
  paused: boolean
  release: () => void
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms))
}

function idle(timeout = 1000) {
  return new Promise<void>((resolve) => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => resolve(), { timeout })
    } else {
      window.setTimeout(resolve, 120)
    }
  })
}

function frames(count: number) {
  return new Promise<void>((resolve) => {
    const step = () => {
      count -= 1
      if (count <= 0) resolve()
      else window.requestAnimationFrame(step)
    }
    window.requestAnimationFrame(step)
  })
}

function pageLoaded() {
  if (document.readyState === "complete") return Promise.resolve()

  return new Promise<void>((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true })
  })
}

/* Vanta hard-codes its renderer parameters; override them per effect. */
function withRendererParams(three: any, params: Record<string, unknown>) {
  const BaseRenderer = three.WebGLRenderer

  function Renderer(defaults: Record<string, unknown>) {
    return new BaseRenderer({ ...defaults, ...params })
  }

  return { ...three, WebGLRenderer: Renderer }
}

/* Vanta renders at `devicePixelRatio / scale`. */
function scaleFor(pixelRatio: number) {
  return (window.devicePixelRatio || 1) / pixelRatio
}

function startRatio(policy: RenderPolicy) {
  return Math.min(policy.pixelRatio, window.devicePixelRatio || 1)
}

/*
 * Wraps an effect's frame loop with a frame-rate ceiling and a governor that
 * lowers the render resolution when the GPU cannot keep up. Capable hardware
 * never leaves full resolution.
 */
function governEffect(instance: VantaEffectInstance, policy: RenderPolicy) {
  const renderFrame = instance.animationLoop
  const minFrameMs = policy.maxFps ? 1000 / policy.maxFps - 1 : 0

  let dpr = window.devicePixelRatio || 1
  let ratio = startRatio(policy)
  let lastTick = 0
  let lastRender = 0
  let windowStart = 0
  let samples: number[] = []
  let slowWindows = 0
  /* Set while a resolution step is being judged. */
  let probe: { ratio: number; median: number; settled: boolean } | null = null
  let governing = true

  const applyRatio = () => {
    const scale = scaleFor(ratio)
    instance.options.scale = scale
    instance.options.scaleMobile = scale
    instance.resize()
  }

  const resetWindow = (now: number) => {
    windowStart = now
    samples = []
  }

  const judgeWindow = () => {
    if (!governing || document.hidden || samples.length < 8) return

    samples.sort((a, b) => a - b)
    const median = samples[samples.length >> 1]

    if (probe) {
      /* Skip the window in which the drawing buffer was reallocated. */
      if (!probe.settled) {
        probe.settled = true
        return
      }

      if (median > probe.median * GOVERNOR_GAIN) {
        /* No real gain: frames are slow for another reason (e.g. a throttled
           tab or battery saver), so restore the sharper picture and stop. */
        ratio = probe.ratio
        governing = false
        applyRatio()
      }
      probe = null
      slowWindows = 0
      return
    }

    slowWindows = median > SLOW_FRAME_MS ? slowWindows + 1 : 0
    const floor = Math.min(policy.minPixelRatio, ratio)

    if (slowWindows >= 2 && ratio > floor) {
      probe = { ratio, median, settled: false }
      ratio = Math.max(floor, ratio * GOVERNOR_STEP)
      slowWindows = 0
      applyRatio()
    }
  }

  instance.animationLoop = (time?: number) => {
    const now = typeof time === "number" ? time : performance.now()
    const sinceTick = now - lastTick
    lastTick = now

    if (sinceTick > FRAME_GAP_MS) {
      resetWindow(now)
    } else {
      samples.push(sinceTick)
      if (now - windowStart >= GOVERNOR_WINDOW_MS) {
        judgeWindow()
        resetWindow(now)
      }
    }

    if (minFrameMs && now - lastRender < minFrameMs) {
      instance.req = window.requestAnimationFrame(instance.animationLoop)
      return
    }

    lastRender = now
    renderFrame()
  }

  /* Browser zoom or a move between monitors changes the device pixel ratio. */
  const onResize = () => {
    const next = window.devicePixelRatio || 1
    if (next === dpr) return

    dpr = next
    ratio = startRatio(policy)
    probe = null
    slowWindows = 0
    governing = true
    applyRatio()
  }

  window.addEventListener("resize", onResize)
  return () => window.removeEventListener("resize", onResize)
}

/*
 * One persistent layer per background variant. A scene is built the first
 * time its route is shown — after the page has settled, on an idle frame —
 * then kept: hidden layers pause and later visits just resume and cross-fade.
 * Only the visible scene ever costs GPU or main-thread time.
 */
export function Backgrounds() {
  const pathname = usePathname()
  const active = ROUTE_VARIANTS[pathname] ?? null

  const [ready, setReady] = useState<Partial<Record<VantaVariant, boolean>>>({})

  const activeRef = useRef<VantaVariant | null>(active)
  activeRef.current = active

  const layerRefs = useRef<Record<VantaVariant, HTMLDivElement | null>>({
    birds: null,
    fog: null,
    waves: null,
  })
  const layerSetters = useRef(
    Object.fromEntries(
      VARIANTS.map((variant) => [
        variant,
        (node: HTMLDivElement | null) => {
          layerRefs.current[variant] = node
        },
      ])
    ) as Record<VantaVariant, (node: HTMLDivElement | null) => void>
  )
  const effectsRef = useRef<Partial<Record<VantaVariant, EffectRecord>>>({})
  const pendingRef = useRef<Partial<Record<VantaVariant, Promise<void>>>>({})
  const pauseTimersRef = useRef<Partial<Record<VantaVariant, number>>>({})
  const mountedAtRef = useRef(0)
  const startedRef = useRef(false)
  const disposedRef = useRef(false)

  const pause = useCallback((variant: VantaVariant) => {
    const record = effectsRef.current[variant]
    if (!record || record.paused) return

    if (record.instance.req) window.cancelAnimationFrame(record.instance.req)
    record.instance.req = null
    record.paused = true
  }, [])

  const resume = useCallback((variant: VantaVariant) => {
    const record = effectsRef.current[variant]
    if (!record || !record.paused) return

    record.paused = false
    try {
      record.instance.animationLoop()
    } catch (error) {
      console.warn("[vanta] failed to resume background effect", error)
    }
  }, [])

  const ensureEffect = useCallback(
    async (variant: VantaVariant) => {
      if (effectsRef.current[variant]) {
        resume(variant)
        return
      }

      const pending = pendingRef.current[variant]
      if (pending) {
        await pending
        return
      }

      const isFirstScene = !startedRef.current
      startedRef.current = true

      const promise = (async () => {
        try {
          const config = VANTA_EFFECTS[variant]
          const [{ default: create }, three] = await Promise.all([
            config.load(),
            import("three"),
          ])

          /* Module evaluation and scene construction run as separate tasks. */
          await idle()

          const container = layerRefs.current[variant]
          if (!container || disposedRef.current) return
          /* Left this route while loading — build it on the next visit. */
          if (activeRef.current !== variant) return

          const scale = scaleFor(startRatio(config.render))
          const instance = create({
            ...config.options,
            el: container,
            THREE: config.render.antialias
              ? three
              : withRendererParams(three, { antialias: false }),
            scale,
            scaleMobile: scale,
          }) as VantaEffectInstance

          /*
           * The layer is fixed and always fills the viewport; Vanta's
           * per-frame `isOnScreen` check forces a layout read for nothing.
           */
          instance.isOnScreen = () => true

          effectsRef.current[variant] = {
            instance,
            paused: false,
            release: governEffect(instance, config.render),
          }

          /* Let real frames land before the layer fades in. */
          await frames(2)
          if (disposedRef.current) return

          if (activeRef.current !== variant) pause(variant)
          setReady((current) => ({ ...current, [variant]: true }))
        } catch (error) {
          console.error(`[vanta] failed to initialize ${variant} background`, error)
        } finally {
          markBackdropReady()

          /* Fetch the other effects' code so later routes only build. */
          if (isFirstScene && !disposedRef.current) {
            void idle(4000).then(() => {
              for (const other of VARIANTS) {
                if (other !== variant) VANTA_EFFECTS[other].load().catch(() => {})
              }
            })
          }
        }
      })().finally(() => {
        delete pendingRef.current[variant]
      })

      pendingRef.current[variant] = promise
      await promise
    },
    [pause, resume]
  )

  /* Bring up the active layer; fade out and pause the others. */
  useEffect(() => {
    if (prefersReducedMotion()) return

    if (!mountedAtRef.current) mountedAtRef.current = performance.now()
    let cancelled = false

    if (active) {
      const pauseTimer = pauseTimersRef.current[active]
      if (pauseTimer !== undefined) {
        window.clearTimeout(pauseTimer)
        pauseTimersRef.current[active] = undefined
      }

      if (effectsRef.current[active]) {
        resume(active)
      } else {
        void (async () => {
          if (startedRef.current) {
            await wait(ROUTE_SETTLE_MS)
          } else {
            await pageLoaded()
            const settled = performance.now() - mountedAtRef.current
            if (settled < ENTRANCE_SETTLE_MS) {
              await wait(ENTRANCE_SETTLE_MS - settled)
            }
          }
          await idle()

          if (!cancelled) await ensureEffect(active)
        })()
      }
    }

    for (const variant of VARIANTS) {
      if (variant === active) continue

      const record = effectsRef.current[variant]
      if (record && !record.paused) {
        window.clearTimeout(pauseTimersRef.current[variant])
        pauseTimersRef.current[variant] = window.setTimeout(
          () => pause(variant),
          FADE_MS
        )
      }
    }

    return () => {
      cancelled = true
    }
  }, [active, ensureEffect, pause, resume])

  /* Release every WebGL context when the layers go away (unmount, HMR). */
  useEffect(() => {
    disposedRef.current = false
    const pauseTimers = pauseTimersRef.current

    return () => {
      disposedRef.current = true

      for (const variant of VARIANTS) {
        window.clearTimeout(pauseTimers[variant])
        pauseTimers[variant] = undefined

        const record = effectsRef.current[variant]
        if (!record) continue

        const renderer = record.instance.renderer
        record.release()
        try {
          record.instance.destroy()
          renderer?.dispose?.()
          renderer?.forceContextLoss?.()
        } catch (error) {
          console.warn("[vanta] failed to dispose background effect", error)
        }
      }

      effectsRef.current = {}
      startedRef.current = false
      setReady({})
    }
  }, [])

  return (
    <>
      <div aria-hidden="true" className="backdrop-base fixed inset-0 z-0" />
      {VARIANTS.map((variant) => (
        <div
          key={variant}
          ref={layerSetters.current[variant]}
          aria-hidden="true"
          data-active={active === variant && ready[variant] === true}
          className="backdrop-layer pointer-events-none fixed inset-0 z-0 h-full w-full bg-[#04121b]"
        />
      ))}
    </>
  )
}

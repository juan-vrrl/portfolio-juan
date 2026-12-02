export type VantaVariant = "birds" | "fog" | "waves"

type VantaModule = {
  default: (...args: any[]) => unknown
}

/*
 * How much GPU an effect is allowed to spend. Ratios are rendered pixels per
 * CSS pixel; the device pixel ratio is always the upper bound.
 */
export type RenderPolicy = {
  /* Starting resolution. */
  pixelRatio: number
  /* Lowest resolution the frame governor may fall back to on slow GPUs. */
  minPixelRatio: number
  /* Frame-rate ceiling for slow ambient motion; unset follows the display. */
  maxFps?: number
  /* MSAA only helps effects that draw geometry edges. */
  antialias: boolean
}

type VantaEffectConfig = {
  load: () => Promise<VantaModule>
  options: Record<string, unknown>
  render: RenderPolicy
}

export const VANTA_EFFECTS: Record<VantaVariant, VantaEffectConfig> = {
  birds: {
    load: () => import("vanta/dist/vanta.birds.min.js"),
    options: {
      mouseControls: true,
      touchControls: true,
      minHeight: 200.0,
      minWidth: 200.0,
      backgroundColor: 0x04121b,
      backgroundAlpha: 1.0,
      color1: 0x373333,
      color2: 0x186fbe,
      birdSize: 0.8,
      quantity: 4.0,
      speedLimit: 7.0,
      separation: 50.0,
      alignment: 20.0,
      cohesion: 20.0,
    },
    render: {
      pixelRatio: 2,
      minPixelRatio: 0.75,
      antialias: true,
    },
  },
  fog: {
    load: () => import("vanta/dist/vanta.fog.min.js"),
    options: {
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      highlightColor: 0x5f5f61,
      midtoneColor: 0x3e3b3b,
      lowlightColor: 0xf0f2f,
      baseColor: 0x04121b,
      blurFactor: 0.5,
      speed: 0.8,
    },
    /*
     * Fog is a full-screen noise shader and Vanta's own default renders it at
     * half resolution (`scale: 2`). It is smooth by nature, so the upscale is
     * invisible while the fragment cost drops by 4x.
     */
    render: {
      pixelRatio: 0.5,
      minPixelRatio: 0.3,
      maxFps: 100,
      antialias: false,
    },
  },
  waves: {
    load: () => import("vanta/dist/vanta.waves.min.js"),
    options: {
      mouseControls: true,
      touchControls: true,
      minHeight: 200.0,
      minWidth: 200.0,
      color: 0x04121b,
      shininess: 50,
      waveHeight: 20,
      waveSpeed: 0.5,
      zoom: 1,
    },
    /* Every frame recomputes ~8k vertices on the main thread. */
    render: {
      pixelRatio: 2,
      minPixelRatio: 0.75,
      maxFps: 100,
      antialias: true,
    },
  },
}

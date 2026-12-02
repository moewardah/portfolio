// Falling rose-petal field, drawn on a 2D canvas.
// Petals are pre-rendered once into small sprites; each frame only places
// and tumbles those sprites, so the per-frame cost stays low.

type Tone = 'red' | 'white'
type Finish = 'sharp' | 'soft' | 'glow'

interface Petal {
  x: number
  y: number
  /** Depth, 0 = far away, 1 = right in front of the lens. */
  z: number
  size: number
  tone: Tone
  variant: number
  finish: Finish
  alpha: number
  fall: number
  /** Seconds after start when this petal joins the scene (opening build-up). */
  wakeAt: number
  /** 0 → 1 while it fades in. */
  fade: number
  swayAmp: number
  swayFreq: number
  swayPhase: number
  rot: number
  rotSpeed: number
  flipA: number
  flipASpeed: number
  flipB: number
  flipBSpeed: number
}

// [light, mid, shadow] per variant, sampled to read as real rose petals
// rather than flat confetti.
const PALETTES: Record<Tone, [string, string, string][]> = {
  red: [
    ['#d82c3e', '#9e1324', '#45040d'],
    ['#c01f31', '#7f0c1a', '#33020a'],
    ['#e3434f', '#ad1a2b', '#560713'],
    ['#b5182a', '#6e0815', '#2a0207'],
  ],
  white: [
    ['#fffdf8', '#ece5d8', '#a99f8f'],
    ['#ffffff', '#e6e2dc', '#9d978e'],
    ['#fff7f1', '#ecdcd2', '#ad9a8f'],
    ['#fbf8f1', '#ddd5c7', '#8f8677'],
  ],
}

const SHAPES_PER_VARIANT = 3
const SPRITE_INNER = 80 // px the petal occupies inside its sprite
const SPRITE_SIZE = 160 // sprite canvas edge, padded for blur and glow

function petalPath(ctx: CanvasRenderingContext2D, w: number, h: number, notch: number) {
  // Origin at the petal's centre. The narrow base points down, the broad
  // cupped top carries a shallow notch, the way a rose petal comes off the bloom.
  ctx.beginPath()
  ctx.moveTo(0, h * 0.5)
  ctx.bezierCurveTo(-w * 0.32, h * 0.34, -w * 0.56, -h * 0.02, -w * 0.43, -h * 0.3)
  ctx.bezierCurveTo(-w * 0.32, -h * 0.53, -w * 0.1, -h * 0.54, 0, -h * (0.5 - notch))
  ctx.bezierCurveTo(w * 0.1, -h * 0.54, w * 0.32, -h * 0.53, w * 0.43, -h * 0.3)
  ctx.bezierCurveTo(w * 0.56, -h * 0.02, w * 0.32, h * 0.34, 0, h * 0.5)
  ctx.closePath()
}

function makeCanvas(size: number) {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  return c
}

function drawSharpPetal(tone: Tone, colors: [string, string, string], seed: number) {
  const canvas = makeCanvas(SPRITE_SIZE)
  const ctx = canvas.getContext('2d')!
  const [light, mid, shadow] = colors
  const h = SPRITE_INNER
  const w = h * (0.72 + seed * 0.18)
  const notch = 0.06 + seed * 0.08
  const skew = (seed - 0.5) * 0.35

  ctx.translate(SPRITE_SIZE / 2, SPRITE_SIZE / 2)
  ctx.transform(1, 0, skew, 1, 0, 0)

  petalPath(ctx, w, h, notch)
  ctx.save()
  ctx.clip()

  // Body: lit from the upper left, deepening towards the base.
  const body = ctx.createRadialGradient(-w * 0.12, -h * 0.2, h * 0.04, 0, 0, h * 0.72)
  body.addColorStop(0, light)
  body.addColorStop(0.55, mid)
  body.addColorStop(1, shadow)
  ctx.fillStyle = body
  ctx.fillRect(-h, -h, h * 2, h * 2)

  // The base where the petal joined the bloom sits in its own shadow.
  const base = ctx.createLinearGradient(0, h * 0.5, 0, 0)
  base.addColorStop(0, tone === 'red' ? 'rgba(25,0,4,0.75)' : 'rgba(90,80,70,0.55)')
  base.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = base
  ctx.fillRect(-h, -h, h * 2, h * 2)

  // A faint midrib and a sheen along the cupped rim give it volume.
  ctx.strokeStyle = tone === 'red' ? 'rgba(255,160,160,0.12)' : 'rgba(120,105,90,0.16)'
  ctx.lineWidth = h * 0.018
  ctx.beginPath()
  ctx.moveTo(0, h * 0.46)
  ctx.quadraticCurveTo(w * 0.04, 0, 0, -h * 0.32)
  ctx.stroke()
  ctx.restore()

  petalPath(ctx, w, h, notch)
  ctx.strokeStyle = tone === 'red' ? 'rgba(255,140,140,0.22)' : 'rgba(255,255,255,0.5)'
  ctx.lineWidth = h * 0.015
  ctx.stroke()
  return canvas
}

function supportsCanvasFilter() {
  const ctx = makeCanvas(1).getContext('2d')
  return !!ctx && typeof ctx.filter === 'string'
}

/** Out-of-focus copy for the few petals that pass close to the lens. */
function soften(sharp: HTMLCanvasElement, canFilter: boolean) {
  const canvas = makeCanvas(SPRITE_SIZE)
  const ctx = canvas.getContext('2d')!
  if (canFilter) {
    ctx.filter = `blur(${SPRITE_INNER * 0.09}px)`
    ctx.drawImage(sharp, 0, 0)
  } else {
    // Older Safari: fake the defocus with a shadow-only pass.
    ctx.shadowColor = 'rgba(0,0,0,1)'
    ctx.shadowBlur = SPRITE_INNER * 0.18
    ctx.drawImage(sharp, 0, 0)
  }
  return canvas
}

/** White petals near the light catch it and bloom, like the title screen. */
function addGlow(sharp: HTMLCanvasElement) {
  const canvas = makeCanvas(SPRITE_SIZE)
  const ctx = canvas.getContext('2d')!
  ctx.shadowColor = 'rgba(255, 246, 228, 0.9)'
  ctx.shadowBlur = SPRITE_INNER * 0.35
  ctx.drawImage(sharp, 0, 0)
  ctx.shadowBlur = 0
  ctx.drawImage(sharp, 0, 0)
  return canvas
}

type SpriteBank = Record<Tone, Record<Finish, HTMLCanvasElement[]>>

function buildSprites(): SpriteBank {
  const canFilter = supportsCanvasFilter()
  const bank = {} as SpriteBank
  for (const tone of ['red', 'white'] as Tone[]) {
    const sharp: HTMLCanvasElement[] = []
    PALETTES[tone].forEach((colors) => {
      for (let s = 0; s < SHAPES_PER_VARIANT; s++) {
        sharp.push(drawSharpPetal(tone, colors, (s + Math.random() * 0.6) / SHAPES_PER_VARIANT))
      }
    })
    bank[tone] = {
      sharp,
      soft: sharp.map((c) => soften(c, canFilter)),
      glow: sharp.map(addGlow),
    }
  }
  return bank
}

const rand = (a: number, b: number) => a + Math.random() * (b - a)
const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Share of petals already on screen when the page opens. */
const OPENING_SHARE = 0.15
/** Seconds for the rest to join, reaching normal density. */
const RAMP_SECONDS = 9
/** Seconds a joining petal takes to fade in out of the dark. */
const FADE_SECONDS = 1.6

export interface PetalFieldOptions {
  /** Petals per million CSS pixels of viewport. */
  density?: number
  maxPetals?: number
  /** Open with a few petals and build up to full density. */
  rampIn?: boolean
}

export class PetalField {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private sprites: SpriteBank
  private petals: Petal[] = []
  private width = 0
  private height = 0
  private dpr = 1
  private time = Math.random() * 100
  private density: number
  private maxPetals: number
  private rampIn: boolean
  /** Seconds since the field started. */
  private elapsed = 0

  constructor(canvas: HTMLCanvasElement, opts: PetalFieldOptions = {}) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
    this.sprites = buildSprites()
    this.density = opts.density ?? 125
    this.maxPetals = opts.maxPetals ?? 300
    this.rampIn = opts.rampIn ?? true
  }

  resize(width: number, height: number) {
    const sx = this.width ? width / this.width : 1
    const sy = this.height ? height / this.height : 1
    this.width = width
    this.height = height
    this.dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.canvas.width = Math.round(width * this.dpr)
    this.canvas.height = Math.round(height * this.dpr)

    for (const p of this.petals) {
      p.x *= sx
      p.y *= sy
    }

    const target = Math.min(this.maxPetals, Math.round((width * height * this.density) / 1e6))
    const opening = this.petals.length === 0 && this.rampIn
    while (this.petals.length < target) {
      const p = this.spawn(true)
      // On first open most petals wait their turn, then fade in where they are.
      if (opening && Math.random() > OPENING_SHARE) {
        p.wakeAt = rand(0.5, RAMP_SECONDS)
        p.fade = 0
      }
      this.petals.push(p)
    }
    if (this.petals.length > target) this.petals.length = target
    this.petals.sort((a, b) => a.z - b.z)
  }

  /** Wind across the whole scene: a slow breath with irregular gusts. */
  private wind() {
    const t = this.time
    return 10 + 16 * Math.sin(t * 0.11) + 9 * Math.sin(t * 0.31 + 1.7) + 4 * Math.sin(t * 0.83 + 0.4)
  }

  private spawnX(anywhere: boolean) {
    // Keep the centre slightly clearer so content set there stays legible,
    // and lean upwind so gusts carry petals across the frame.
    const lead = anywhere ? 0 : Math.max(0, this.wind()) * 0.006
    for (let i = 0; i < 6; i++) {
      const u = rand(-0.08 - lead, 1.08)
      const centre = Math.exp(-((u - 0.5) ** 2) / (2 * 0.13 ** 2))
      if (Math.random() > centre * 0.5) return u * this.width
    }
    return rand(0, this.width)
  }

  private spawn(anywhere: boolean, depth?: number): Petal {
    // Most petals sit far back; a handful drift right past the lens.
    const z = depth ?? (Math.random() < 0.03 ? rand(0.93, 1) : Math.pow(Math.random(), 1.6) * 0.9)
    const near = z > 0.92

    const x = this.spawnX(anywhere)
    // Red gathers on the left, white on the right, mixing through the middle.
    const redChance = 0.92 - 0.84 * smoothstep(0.2, 0.8, x / Math.max(1, this.width))
    const tone: Tone = Math.random() < redChance ? 'red' : 'white'

    const size = near ? rand(30, 58) : 3 + z * z * 20 + rand(0, 3)
    let finish: Finish = 'sharp'
    if (near) finish = 'soft'
    else if (tone === 'white' && z > 0.45 && Math.random() < 0.18) finish = 'glow'

    return {
      x,
      y: anywhere ? rand(-size, this.height) : -size * 2 - rand(0, 40),
      z,
      size,
      tone,
      variant: Math.floor(Math.random() * this.sprites[tone].sharp.length),
      finish,
      alpha: near ? rand(0.45, 0.7) : 0.45 + z * 0.55,
      fall: near ? rand(70, 110) : 12 + z * 45 + rand(0, 10),
      wakeAt: 0,
      fade: 1,
      swayAmp: rand(6, 22) * (0.5 + z),
      swayFreq: rand(0.4, 1.1),
      swayPhase: rand(0, Math.PI * 2),
      rot: rand(0, Math.PI * 2),
      rotSpeed: rand(-0.9, 0.9),
      flipA: rand(0, Math.PI * 2),
      flipASpeed: rand(0.8, 2.6) * (Math.random() < 0.5 ? -1 : 1),
      flipB: rand(0, Math.PI * 2),
      flipBSpeed: rand(0.3, 1.4),
    }
  }

  step(dt: number) {
    this.time += dt
    this.elapsed += dt
    const wind = this.wind()
    const w = this.width
    const h = this.height

    for (let i = 0; i < this.petals.length; i++) {
      const p = this.petals[i]
      if (this.elapsed < p.wakeAt) continue
      if (p.fade < 1) p.fade = Math.min(1, p.fade + dt / FADE_SECONDS)
      p.swayPhase += p.swayFreq * dt
      p.rot += p.rotSpeed * dt
      p.flipA += p.flipASpeed * dt
      p.flipB += p.flipBSpeed * dt

      // A petal lying flat catches air and slows; edge-on it slips faster.
      const drag = 0.7 + 0.5 * Math.abs(Math.sin(p.flipA))
      p.y += p.fall * drag * dt
      p.x += (wind * (0.35 + p.z) + Math.cos(p.swayPhase) * p.swayAmp) * dt

      const m = p.size * 2
      if (p.y > h + m || p.x > w + m * 4 || p.x < -m * 4) {
        // Re-enter at the same depth so the draw order stays sorted.
        this.petals[i] = this.spawn(false, p.z)
      }
    }
  }

  draw() {
    const { ctx, dpr } = this
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    const k = 1 / SPRITE_INNER
    const half = SPRITE_SIZE / 2

    for (const p of this.petals) {
      if (p.fade <= 0) continue
      // Two flip axes fake a 3D tumble with a 2D sprite.
      const fa = Math.cos(p.flipA)
      const sx = Math.sign(fa || 1) * Math.max(0.1, Math.abs(fa)) * p.size * k
      const sy = (0.45 + 0.55 * Math.abs(Math.cos(p.flipB))) * p.size * k
      const c = Math.cos(p.rot)
      const s = Math.sin(p.rot)

      // Face-on petals catch the light; the underside reads darker.
      // Ease the fade-in so a joining petal surfaces from the dark softly.
      let alpha = p.alpha * (0.4 + 0.6 * Math.abs(fa)) * p.fade * p.fade
      if (fa < 0) alpha *= 0.8
      ctx.globalAlpha = alpha

      ctx.setTransform(c * sx * dpr, s * sx * dpr, -s * sy * dpr, c * sy * dpr, p.x * dpr, p.y * dpr)
      ctx.drawImage(this.sprites[p.tone][p.finish][p.variant], -half, -half)
    }
    ctx.globalAlpha = 1
  }
}

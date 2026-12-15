"use client"

import { useEffect, useRef } from "react"

type Ring = { R: number; sp: number; a: number; v: number; trail: number[] }

const TAU = Math.PI * 2
const TAN = Math.tan((17.5 * Math.PI) / 180)
const SEGMENTS = 240
const TRAIL = 14

/** Rota un punto (X, Y, Z) con ángulos de Euler en orden X, Y, Z. */
function rotate(X: number, Y: number, Z: number, ax: number, ay: number, az: number): [number, number, number] {
  const y1 = Y * Math.cos(ax) - Z * Math.sin(ax)
  const z1 = Y * Math.sin(ax) + Z * Math.cos(ax)
  const x2 = X * Math.cos(ay) + z1 * Math.sin(ay)
  const z2 = -X * Math.sin(ay) + z1 * Math.cos(ay)
  return [x2 * Math.cos(az) - y1 * Math.sin(az), x2 * Math.sin(az) + y1 * Math.cos(az), z2]
}

const wrapAngle = (d: number) => ((((d + Math.PI) % TAU) + TAU) % TAU) - Math.PI

/**
 * Órbitas concéntricas de línea fina en perspectiva, dibujadas en un canvas 2D.
 * Un agente recorre cada órbita; al acercar el cursor (o el dedo), cada agente acelera por su anillo
 * hasta el punto más cercano al cursor. Sin cursor, vuelven a su ritmo.
 */
export function OrbitHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !stage || !ctx) return

    const rings: Ring[] = [
      { R: 2.75, sp: 0.2, a: 0, v: 0.2, trail: [] },
      { R: 3.55, sp: -0.14, a: 1.7, v: -0.14, trail: [] },
      { R: 4.45, sp: 0.1, a: 3.4, v: 0.1, trail: [] },
      { R: 5.5, sp: -0.07, a: 5.1, v: -0.07, trail: [] },
    ]

    let W = 0, H = 0, cam = 9
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      W = stage.clientWidth
      H = stage.clientHeight
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cam = 9 * Math.min(1.9, Math.max(1, 1.45 / (W / H)))
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(stage)

    const project = (X: number, Y: number, Z: number): [number, number] => {
      const k = H / 2 / (TAN * (cam - Z))
      return [W / 2 + X * k, H / 2 - Y * k]
    }

    let px = 0, py = 0, hover = false
    const onMove = (e: PointerEvent) => {
      const b = stage.getBoundingClientRect()
      px = e.clientX - b.left
      py = e.clientY - b.top
      hover = true
    }
    const onLeave = () => {
      hover = false
    }
    stage.addEventListener("pointermove", onMove)
    stage.addEventListener("pointerdown", onMove)
    stage.addEventListener("pointerleave", onLeave)
    stage.addEventListener("pointercancel", onLeave)

    let dark = document.documentElement.dataset.theme === "dark"
    const themeObserver = new MutationObserver(() => (dark = document.documentElement.dataset.theme === "dark"))
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(stage)

    const pts: [number, number, number][] = Array.from({ length: SEGMENTS }, () => [0, 0, 0])
    let last = performance.now()
    let raf = 0

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible || !W || !H) return

      const ink = dark ? "227,232,255" : "18,20,28"
      const acc = dark ? "91,116,255" : "53,80,232"
      const lineAlpha = dark ? 0.8 : 0.6

      ctx.clearRect(0, 0, W, H)
      ctx.lineCap = "round"

      rings.forEach((g, i) => {
        // Inclinación fija: las órbitas no se balancean con el cursor.
        const ax = 1.1 + i * 0.025
        const ay = 0
        const az = -0.14 + i * 0.018

        // Órbita: más gruesa y nítida al frente, más fina y tenue al fondo.
        let best = g.a, bestD = Infinity
        for (let k = 0; k < SEGMENTS; k++) {
          const u = (k / SEGMENTS) * TAU
          const [X, Y, Z] = rotate(Math.cos(u) * g.R, Math.sin(u) * g.R, 0, ax, ay, az)
          const [sx, sy] = project(X, Y, Z)
          pts[k][0] = sx
          pts[k][1] = sy
          pts[k][2] = Z / g.R
          if (hover) {
            const d = (sx - px) ** 2 + (sy - py) ** 2
            if (d < bestD) {
              bestD = d
              best = u
            }
          }
        }
        for (let k = 0; k < SEGMENTS; k++) {
          const a = pts[k], b = pts[(k + 1) % SEGMENTS]
          const fr = 0.12 + 0.88 * Math.pow(((a[2] + b[2]) / 2 + 1) / 2, 1.4)
          ctx.strokeStyle = `rgba(${ink},${lineAlpha * fr * (i === 3 ? 0.7 : 1)})`
          ctx.lineWidth = 0.5 + 1.2 * fr
          ctx.beginPath()
          ctx.moveTo(a[0], a[1])
          ctx.lineTo(b[0], b[1])
          ctx.stroke()
        }

        // Agente: acelera por su órbita hacia el punto más cercano al cursor.
        let target = g.sp
        if (hover) {
          const diff = wrapAngle(best - g.a)
          target = Math.sign(diff) * Math.min(4.2, Math.abs(diff) * 3.2)
        }
        g.v += (target - g.v) * Math.min(1, dt * (hover ? 3.2 : 1.4))
        g.a = (g.a + g.v * dt) % TAU
        g.trail.unshift(g.a)
        if (g.trail.length > TRAIL) g.trail.pop()

        const color = i === 1 ? acc : ink
        const speed = Math.min(1, Math.abs(g.v) / 3)
        for (let j = 1; j < g.trail.length; j++) {
          const ta = g.trail[j]
          const [X, Y, Z] = rotate(Math.cos(ta) * g.R, Math.sin(ta) * g.R, 0, ax, ay, az)
          const [sx, sy] = project(X, Y, Z)
          const fr = 0.25 + 0.75 * Math.pow((Z / g.R + 1) / 2, 1.2)
          ctx.fillStyle = `rgba(${color},${fr * speed * (1 - j / TRAIL) * 0.5})`
          ctx.beginPath()
          ctx.arc(sx, sy, (i === 1 ? 4 : 2.6) * (1 - j / 18), 0, TAU)
          ctx.fill()
        }

        const [X, Y, Z] = rotate(Math.cos(g.a) * g.R, Math.sin(g.a) * g.R, 0, ax, ay, az)
        const [sx, sy] = project(X, Y, Z)
        const fr = 0.3 + 0.7 * Math.pow((Z / g.R + 1) / 2, 1.2)
        const r = (i === 1 ? 5.5 : 3.6) * (0.65 + 0.55 * fr)
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 4.5)
        glow.addColorStop(0, `rgba(${acc},${0.35 * fr})`)
        glow.addColorStop(1, `rgba(${acc},0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(sx, sy, r * 4.5, 0, TAU)
        ctx.fill()
        ctx.fillStyle = `rgba(${color},${fr})`
        ctx.beginPath()
        ctx.arc(sx, sy, r, 0, TAU)
        ctx.fill()
      })
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      themeObserver.disconnect()
      stage.removeEventListener("pointermove", onMove)
      stage.removeEventListener("pointerdown", onMove)
      stage.removeEventListener("pointerleave", onLeave)
      stage.removeEventListener("pointercancel", onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
}

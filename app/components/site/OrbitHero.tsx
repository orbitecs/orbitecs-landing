"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

type Ring = { R: number; w: number; n: number; sp: number }
type Particle = { g: number; u: number; dr: number; dz: number; s: number; x: number; y: number; z: number; ox: number; oy: number; oz: number }

const RINGS: Ring[] = [
  { R: 2.75, w: 0.05, n: 3200, sp: 0.09 },
  { R: 3.55, w: 0.07, n: 4200, sp: -0.06 },
  { R: 4.45, w: 0.06, n: 4800, sp: 0.045 },
  { R: 5.5, w: 0.09, n: 5200, sp: -0.03 },
]

function spriteTexture() {
  const c = document.createElement("canvas")
  c.width = c.height = 64
  const x = c.getContext("2d")!
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, "rgba(255,255,255,1)")
  g.addColorStop(0.3, "rgba(255,255,255,.6)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  x.fillStyle = g
  x.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

/**
 * Órbitas concéntricas de partículas detrás del título de la portada.
 * Las partículas fluyen por su órbita, se apartan al paso del puntero y vuelven a su recorrido.
 */
export function OrbitHero() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const stage = host?.parentElement
    if (!host || !stage) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    const sprite = spriteTexture()

    const small = window.innerWidth < 760
    const density = small ? 0.55 : 1
    const DUST = small ? 300 : 600

    const P: Particle[] = []
    RINGS.forEach((g, gi) => {
      const n = Math.round(g.n * density)
      for (let i = 0; i < n; i++) {
        const j = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5
        P.push({ g: gi, u: Math.random() * Math.PI * 2, dr: j * g.w, dz: (Math.random() - 0.5) * g.w * 0.6, s: 0.85 + Math.random() * 0.3, x: 0, y: 0, z: 0, ox: 0, oy: 0, oz: 0 })
      }
    })
    for (let i = 0; i < DUST; i++) {
      P.push({ g: -1, u: 0, dr: 0, dz: 0, s: Math.random(), x: (Math.random() - 0.5) * 14, y: (Math.random() - 0.5) * 8, z: (Math.random() - 0.5) * 5, ox: 0, oy: 0, oz: 0 })
    }

    const N = P.length
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const base = new Float32Array(N * 3)
    const isAccent = P.map(() => Math.random() >= 0.82)
    /** Color del que parten las partículas lejanas: negro en el tema oscuro (brillo aditivo) y el fondo en el claro. */
    const fade = new THREE.Color()
    /** En el tema claro, los agentes son más pequeños y tenues para no manchar el fondo. */
    let agentAlpha = 1

    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3))
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3))
    const mat = new THREE.PointsMaterial({ size: small ? 0.05 : 0.042, map: sprite, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    scene.add(new THREE.Points(geo, mat))

    const agents = RINGS.map((_, i) => {
      const m = new THREE.SpriteMaterial({ map: sprite, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })
      const o = new THREE.Sprite(m)
      const s = i === 1 ? 0.75 : 0.42
      o.scale.set(s, s, 1)
      scene.add(o)
      return { o, m, a: i * 1.7 }
    })

    const applyTheme = () => {
      const light = document.documentElement.dataset.theme !== "dark"
      const ring = new THREE.Color(light ? 0x1b2030 : 0xe3e8ff)
      const accent = new THREE.Color(light ? 0x3550e8 : 0x5b74ff)
      const bg = new THREE.Color(light ? 0xf5f4f0 : 0x000000)
      fade.copy(bg)
      P.forEach((p, i) => {
        let c = p.g < 0 ? bg.clone().lerp(ring, 0.25) : isAccent[i] ? accent : ring
        if (p.g === 3) c = bg.clone().lerp(c, 0.7)
        base[i * 3] = c.r
        base[i * 3 + 1] = c.g
        base[i * 3 + 2] = c.b
      })
      const blending = light ? THREE.NormalBlending : THREE.AdditiveBlending
      mat.blending = blending
      mat.needsUpdate = true
      agentAlpha = light ? 0.6 : 1
      agents.forEach((A, i) => {
        const s = (i === 1 ? 0.75 : 0.42) * (light ? 0.6 : 1)
        A.o.scale.set(s, s, 1)
        A.m.blending = blending
        A.m.color.set(i === 1 ? (light ? 0x3550e8 : 0x5b74ff) : light ? 0x7d8fe8 : 0xbfc9ff)
        A.m.needsUpdate = true
      })
    }
    applyTheme()
    const themeObserver = new MutationObserver(applyTheme)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.position.set(0, 0, 9 * Math.min(1.9, Math.max(1, 1.45 / camera.aspect)))
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let mx = 0, my = 0, tx = 0, ty = 0, act = 0, tact = 0
    const mw = new THREE.Vector3(99, 99, 0)
    const ray = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const ndc = new THREE.Vector2()
    const onMove = (e: PointerEvent) => {
      const b = stage.getBoundingClientRect()
      tx = (e.clientX - b.left) / b.width - 0.5
      ty = (e.clientY - b.top) / b.height - 0.5
      ndc.set(tx * 2, -ty * 2)
      ray.setFromCamera(ndc, camera)
      ray.ray.intersectPlane(plane, mw)
      tact = 1
    }
    const onLeave = () => {
      tx = ty = 0
      tact = 0
    }
    stage.addEventListener("pointermove", onMove)
    stage.addEventListener("pointerleave", onLeave)

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(stage)

    const v = new THREE.Vector3()
    const E = new THREE.Euler()
    const M = RINGS.map(() => new THREE.Matrix4())
    const clock = new THREE.Clock()
    let raf = 0

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      const t = clock.getElapsedTime()
      mx += (tx - mx) * 0.03
      my += (ty - my) * 0.03
      act += (tact - act) * 0.08
      RINGS.forEach((_, i) => {
        E.set(1.1 + my * 0.12 + i * 0.025, mx * 0.18, -0.14 + i * 0.018 + Math.sin(t * 0.1) * 0.02)
        M[i].makeRotationFromEuler(E)
      })
      for (let i = 0; i < N; i++) {
        const p = P[i]
        let x: number, y: number, z: number
        let fr = 1
        if (p.g >= 0) {
          const g = RINGS[p.g]
          p.u += g.sp * 0.016 * p.s
          const rad = g.R + p.dr
          v.set(rad * Math.cos(p.u), rad * Math.sin(p.u), p.dz).applyMatrix4(M[p.g])
          x = v.x; y = v.y; z = v.z
          fr = 0.18 + 0.82 * Math.pow((z / g.R + 1) / 2, 1.4)
        } else {
          x = p.x + Math.sin(t * 0.1 + p.s * 6) * 0.2
          y = p.y + Math.cos(t * 0.12 + p.s * 6) * 0.2
          z = p.z
        }
        const dx = x - mw.x, dy = y - mw.y, d = Math.hypot(dx, dy), RA = 1.2
        let px = 0, py = 0, pz = 0
        if (d < RA && act > 0.01) {
          const k = Math.pow(1 - d / RA, 2) * act, ix = dx / (d + 0.001), iy = dy / (d + 0.001)
          px = (ix - iy * 0.3) * k
          py = (iy + ix * 0.3) * k
          pz = k * 0.5
        }
        p.ox += (px - p.ox) * 0.07
        p.oy += (py - p.oy) * 0.07
        p.oz += (pz - p.oz) * 0.07
        pos[i * 3] = x + p.ox
        pos[i * 3 + 1] = y + p.oy
        pos[i * 3 + 2] = z + p.oz
        col[i * 3] = fade.r + (base[i * 3] - fade.r) * fr
        col[i * 3 + 1] = fade.g + (base[i * 3 + 1] - fade.g) * fr
        col[i * 3 + 2] = fade.b + (base[i * 3 + 2] - fade.b) * fr
      }
      geo.attributes.position.needsUpdate = true
      geo.attributes.color.needsUpdate = true
      agents.forEach((A, i) => {
        const g = RINGS[i]
        A.a += g.sp * 0.016 * 2.2
        v.set(g.R * Math.cos(A.a), g.R * Math.sin(A.a), 0).applyMatrix4(M[i])
        A.o.position.copy(v)
        A.m.opacity = (0.25 + 0.75 * Math.pow((v.z / g.R + 1) / 2, 1.2)) * agentAlpha
      })
      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      themeObserver.disconnect()
      ro.disconnect()
      io.disconnect()
      stage.removeEventListener("pointermove", onMove)
      stage.removeEventListener("pointerleave", onLeave)
      geo.dispose()
      mat.dispose()
      sprite.dispose()
      agents.forEach((A) => A.m.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} aria-hidden="true" style={{ position: "absolute", inset: 0 }} />
}

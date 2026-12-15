"use client"

import { useEffect } from "react"

/**
 * Movimiento ligado al scroll, sin animaciones continuas:
 * - [data-reveal]: el elemento entra al llegar a él (clase `is-in`).
 *   Si se vuelve a quedar por debajo de la pantalla, se reinicia para entrar otra vez.
 * - [data-parallax="0.1"]: la capa se desplaza a su propia velocidad solo mientras se hace scroll.
 */
export function ScrollEffects() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement
          if (e.isIntersecting) el.classList.add("is-in")
          else if (e.boundingClientRect.top > window.innerHeight) el.classList.remove("is-in")
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    )
    reveals.forEach((el) => io.observe(el))

    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"))
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      for (const el of layers) {
        const speed = Number(el.dataset.parallax) || 0
        const r = el.getBoundingClientRect()
        const current = Number(el.dataset.py || 0)
        const center = r.top - current + r.height / 2
        const offset = (vh / 2 - center) * speed
        el.dataset.py = String(offset)
        el.style.setProperty("--py", `${offset.toFixed(1)}px`)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return null
}

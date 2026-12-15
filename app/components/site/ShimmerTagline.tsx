import type { CSSProperties } from "react"
import s from "../../site.module.css"

/** Tonos del contorno a lo largo de la frase: azul, violeta, magenta y cian, ajustados a cada tema. */
const STOPS = {
  light: ["#3550e8", "#7a45f0", "#c23fb0", "#1f9fb8"],
  dark: ["#7b8cff", "#b48aff", "#ff8ad8", "#6fe3f0"],
}

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

function colorAt(stops: string[], t: number) {
  const rgb = stops.map(hex)
  const p = t * (rgb.length - 1)
  const k = Math.min(rgb.length - 2, Math.floor(p))
  const f = p - k
  return rgb[k].map((v, i) => Math.round(v + (rgb[k + 1][i] - v) * f)).join(",")
}

/**
 * Lema con un contorno de color que recorre las letras una a una.
 * Cada letra toma un tono del espectro de marca, así que el tramo encendido forma un degradado.
 */
export function ShimmerTagline({ text, className = "" }: { text: string; className?: string }) {
  const chars = Array.from(text)
  return (
    <p className={`${className} ${s.shimmer}`} aria-label={text}>
      {chars.map((ch, i) => {
        const t = chars.length > 1 ? i / (chars.length - 1) : 0
        const light = colorAt(STOPS.light, t)
        const dark = colorAt(STOPS.dark, t)
        const style = {
          "--i": i,
          "--cl": `rgb(${light})`,
          "--gl": `rgba(${light},0.2)`,
          "--cd": `rgb(${dark})`,
          "--gd": `rgba(${dark},0.28)`,
        } as CSSProperties
        return (
          <span key={i} aria-hidden="true" style={style}>
            {ch}
          </span>
        )
      })}
    </p>
  )
}

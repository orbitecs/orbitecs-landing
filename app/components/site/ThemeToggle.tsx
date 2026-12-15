"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import styles from "../../site.module.css"

export type Theme = "light" | "dark"
export const THEME_STORAGE_KEY = "orbitecs:theme"

/** Cambia entre el tema claro (por defecto) y el oscuro, y recuerda la elección. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light")

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light")
  }, [])

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    document.documentElement.dataset.theme = next
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {}
    setTheme(next)
  }

  const label = theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
  return (
    <button type="button" className={styles.themeToggle} onClick={toggle} aria-label={label} title={label}>
      {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  )
}

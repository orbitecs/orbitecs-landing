"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { CALENDLY_URL } from "@/lib/contact"
import { ThemeToggle } from "./ThemeToggle"
import { Logo } from "./Logo"
import styles from "../../site.module.css"

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#acerca", label: "Acerca de" },
  { href: "#servicios", label: "Servicios" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  // En la portada el logo ya está en grande: el del menú aparece al dejarla atrás.
  const [pastHero, setPastHero] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      setPastHero(window.scrollY > window.innerHeight * 0.55)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""} ${open ? styles.headerOpen : ""}`}>
      <div className={styles.headerInner}>
        <a
          href="#inicio"
          className={`${styles.brand} ${pastHero || open ? styles.brandVisible : ""}`}
          aria-label="Orbitecs, inicio"
          tabIndex={pastHero || open ? undefined : -1}
          onClick={() => setOpen(false)}
        >
          <Logo aria-hidden="true" />
        </a>
        <nav className={styles.nav} aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href={CALENDLY_URL} className={`${styles.glowButton} ${styles.navCta}`}>
            Agenda una reunión
          </a>
        </nav>
        <div className={styles.headerTools}>
          <ThemeToggle />
          <button
          type="button"
          className={styles.menuButton}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

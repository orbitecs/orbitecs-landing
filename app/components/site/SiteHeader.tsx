"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { CALENDLY_URL } from "@/lib/contact"
import { ThemeToggle } from "./ThemeToggle"
import styles from "../../site.module.css"

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#acerca", label: "Acerca de" },
  { href: "#servicios", label: "Servicios" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""} ${open ? styles.headerOpen : ""}`}>
      <div className={styles.headerInner}>
        <a href="#inicio" className={styles.brand} aria-label="Orbitecs, inicio" onClick={() => setOpen(false)}>
          <Image src="/brand/orbitecs-logo.png" alt="Orbitecs" width={1657} height={488} priority />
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

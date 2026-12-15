"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Facebook, Instagram, X } from "lucide-react"
import { featuredCampaign } from "@/lib/campaign"
import styles from "../../site.module.css"

const storageKey = (id: string) => `orbitecs:campaign-dismissed:${id}`

/** Copos de la variante festiva: [posición horizontal %, retardo s, duración s, tamaño px]. */
const SNOW: [number, number, number, number][] = [
  [8, 0, 6, 3],
  [22, 2.4, 7.5, 4],
  [37, 1.1, 5.5, 2],
  [51, 3.6, 8, 3],
  [64, 0.6, 6.5, 4],
  [78, 2.9, 7, 2],
  [90, 1.7, 5.8, 3],
]

/** Tarjeta discreta en la portada para la campaña o noticia vigente (ver lib/campaign.ts). */
export function CampaignCard() {
  const c = featuredCampaign
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!c) return
    const expired = Date.now() >= new Date(c.endsAt).getTime()
    let dismissed = false
    try {
      dismissed = window.localStorage.getItem(storageKey(c.id)) === "1"
    } catch {}
    if (expired || dismissed) setHidden(true)
  }, [c])

  if (!c || hidden) return null

  const dismiss = () => {
    setHidden(true)
    try {
      window.localStorage.setItem(storageKey(c.id), "1")
    } catch {}
  }

  return (
    <aside className={`${styles.campaign} ${c.festive ? styles.campaignFestive : ""}`} aria-label={c.label}>
      {c.festive &&
        SNOW.map(([left, delay, duration, size], i) => (
          <span
            key={i}
            className={styles.snowflake}
            aria-hidden="true"
            style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${duration}s`, width: size, height: size }}
          />
        ))}
      <span className={styles.campaignPulse} aria-hidden="true" />
      <div className={styles.campaignBody}>
        <p className={styles.campaignLabel}>{c.label}</p>
        <p className={styles.campaignTitle}>{c.title}</p>
        <p className={styles.campaignText}>{c.description}</p>
      </div>
      <div className={styles.campaignActions}>
        <a href={c.url} target="_blank" rel="noopener noreferrer" className={styles.campaignCta}>
          {c.ctaLabel} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        {c.instagramUrl && (
          <a
            href={c.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.campaignSocial}
            aria-label="Instagram de la campaña"
            title="Instagram de la campaña"
          >
            <Instagram size={16} aria-hidden="true" />
          </a>
        )}
        {c.facebookUrl && (
          <a
            href={c.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.campaignSocial}
            aria-label="Facebook de la campaña"
            title="Facebook de la campaña"
          >
            <Facebook size={16} aria-hidden="true" />
          </a>
        )}
      </div>
      <button type="button" className={styles.campaignClose} onClick={dismiss} aria-label="Cerrar aviso de campaña">
        <X size={14} aria-hidden="true" />
      </button>
    </aside>
  )
}

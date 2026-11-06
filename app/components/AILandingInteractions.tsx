"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion"
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Database, FileText, Layers3, Menu, MessagesSquare, Search, ShieldCheck, UserRound, Workflow, X } from "lucide-react"
import styles from "../landing.module.css"

const navigation = [{ name: "Soluciones", href: "#servicios" }, { name: "Cimientos", href: "#cimientos" }, { name: "Cómo trabajamos", href: "#proceso" }]

export function LandingHeader() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus() }
    }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [open])
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" aria-label="Orbitecs, inicio" className={styles.logo}>
          <Image src="/brand/orbitecs-logo.png" alt="ORBITECS" width={1657} height={488} sizes="(max-width: 600px) 180px, 228px" priority />
        </Link>
        <nav className={styles.desktopNav} aria-label="Navegación principal">{navigation.map(item => <a key={item.href} href={item.href}>{item.name}</a>)}</nav>
        <a href="#contacto" className={`${styles.button} ${styles.headerCta}`}>Hablemos <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button ref={trigger} className={styles.menuToggle} type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <nav id="mobile-navigation" className={styles.mobileNav} aria-label="Navegación móvil" hidden={!open}>
        {[...navigation, { name: "Contacto", href: "#contacto" }].map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.name}<ArrowUpRight size={18} aria-hidden="true" /></a>)}
      </nav>
    </header>
  )
}

export function MotionEnhancements() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.animate([{ transform: "translateY(34px)", clipPath: "inset(0 0 12% 0)" }, { transform: "translateY(0)", clipPath: "inset(0 0 0 0)" }], { duration: 1100, easing: "cubic-bezier(.16,1,.3,1)" })
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.2 })
    document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return <motion.div className={styles.scrollProgress} style={{ scaleX }} aria-hidden="true" />
}

export function ParallaxBlock({ children, className, distance = 55 }: { children: ReactNode; className?: string; distance?: number }) {
  const target = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: .25 })
  const y = useTransform(progress, [0, .5, 1], [distance, 0, -distance])
  return <motion.div ref={target} className={className} style={{ y }}>{children}</motion.div>
}

export function ContactOrbit() {
  const target = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [.75, 1.45])
  const y = useTransform(scrollYProgress, [0, 1], [100, -160])
  const rotate = useTransform(scrollYProgress, [0, 1], [-25, 35])
  return <div ref={target} className={styles.contactOrbit} aria-hidden="true"><motion.div style={{ scale, y, rotate }}><span /><span /><span /></motion.div></div>
}

export function HeroExperience() {
  const container = useRef<HTMLDivElement>(null)
  const inView = useInView(container, { amount: .05 })
  const [pageVisible, setPageVisible] = useState(true)
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden)
    update(); document.addEventListener("visibilitychange", update)
    return () => document.removeEventListener("visibilitychange", update)
  }, [])
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end start"] })
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, mass: .3 })
  const rotate = useTransform(progress, [0, 1], [0, 38])
  const y = useTransform(progress, [0, 1], [0, 130])
  const scale = useTransform(progress, [0, 1], [1, 1.12])
  const orbitRotate = useTransform(progress, [0, 1], [0, -55])
  const flowY = useTransform(progress, [0, 1], [0, -72])
  return (
    <div ref={container} className={styles.heroVisual}>
      <motion.div className={styles.orbitLines} style={{ rotate: orbitRotate }} aria-hidden="true"><span /><span /><span /></motion.div>
      <motion.div className={styles.ringAsset} style={{ rotate, y, scale }} aria-hidden="true"><motion.div className={styles.floatingRing} initial={false} animate={inView && pageVisible ? { y: [0, -16, 0], rotate: [0, 1.8, 0] } : { y: 0, rotate: 0 }} transition={{ duration: 7, repeat: inView && pageVisible ? Infinity : 0, ease: "easeInOut" }}><Image src="/images/ai/orbit-ring.webp" alt="" width={1122} height={1402} sizes="(max-width: 700px) 90vw, 52vw" priority /></motion.div></motion.div>
      <motion.div className={styles.heroFlow} style={{ x: "-50%", y: flowY }}>
        <p className={styles.exampleLabel}>Ejemplo ilustrativo</p>
        <div className={styles.flowNodes} aria-label="Solicitud, IA con tus datos, revisión humana">
          <div className={styles.flowNode}><FileText aria-hidden="true" /><span>Solicitud</span></div>
          <ArrowRight className={styles.flowArrow} aria-hidden="true" />
          <div className={`${styles.flowNode} ${styles.flowIntelligence}`}><Workflow aria-hidden="true" /><span>IA + tus<br />datos</span></div>
          <ArrowRight className={styles.flowArrow} aria-hidden="true" />
          <div className={styles.flowNode}><UserRound aria-hidden="true" /><span>Revisión<br />humana</span></div>
        </div>
      </motion.div>
    </div>
  )
}

const cases = [
  { name: "Operaciones", icon: FileText, title: "Menos copiar y pegar. Más trabajo resuelto.", description: "Conecta correos, documentos y planillas para que la información llegue ordenada a quien la necesita.", before: "Una solicitud llega por correo", action: "La IA extrae y organiza los datos", after: "Tu equipo revisa el registro", detail: "Solicitud de compra", fields: ["Proveedor identificado", "Detalle organizado", "Pendiente de revisión"], offer: "Automatización de tareas y documentos" },
  { name: "Atención", icon: MessagesSquare, title: "Cada consulta encuentra un buen siguiente paso.", description: "Organiza las solicitudes de tus clientes y prepara respuestas con información de tu negocio, listas para que tu equipo las revise.", before: "Un cliente envía una consulta", action: "La IA clasifica y prepara una respuesta", after: "Tu equipo valida y responde", detail: "Consulta de un cliente", fields: ["Motivo identificado", "Respuesta preparada", "Pendiente de aprobación"], offer: "Asistentes para equipos de atención" },
  { name: "Conocimiento", icon: Search, title: "La información que buscas, al alcance de tu equipo.", description: "Un asistente conectado a tus documentos ayuda a encontrar respuestas con referencias y permisos acordes a cada persona.", before: "Tu equipo hace una pregunta", action: "La IA consulta las fuentes disponibles", after: "Recibe una respuesta con referencias", detail: "Consulta interna", fields: ["Documentos consultados", "Fuentes identificadas", "Respuesta para revisar"], offer: "Asistentes y soluciones a medida" },
]

export function SolutionExplorer() {
  const [selected, setSelected] = useState(0)
  const [enhanced, setEnhanced] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  useEffect(() => setEnhanced(true), [])
  function keyboard(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === "ArrowRight") next = (index + 1) % cases.length
    else if (event.key === "ArrowLeft") next = (index + cases.length - 1) % cases.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = cases.length - 1
    else return
    event.preventDefault(); setSelected(next); tabs.current[next]?.focus()
  }
  return (
    <div className={styles.explorer}>
      {enhanced && <div role="tablist" aria-label="Explorar ejemplos por área" className={styles.caseTabs}>{cases.map((item, i) => {
        const Icon = item.icon
        return <button ref={el => { tabs.current[i] = el }} key={item.name} id={`case-tab-${i}`} role="tab" aria-selected={selected === i} aria-controls={`case-panel-${i}`} tabIndex={selected === i ? 0 : -1} type="button" onClick={() => setSelected(i)} onKeyDown={event => keyboard(event, i)}><Icon size={18} aria-hidden="true" />{item.name}<ArrowUpRight size={16} aria-hidden="true" /></button>
      })}</div>}
      {cases.map((item, i) => (
        <div key={item.name} id={`case-panel-${i}`} role={enhanced ? "tabpanel" : undefined} aria-labelledby={enhanced ? `case-tab-${i}` : undefined} tabIndex={enhanced ? 0 : undefined} hidden={enhanced && selected !== i} className={styles.casePanel}>
          <ParallaxBlock className={styles.caseCopy} distance={32}>
            <h3>{item.title}</h3><p>{item.description}</p><span className={styles.caseOffer}>{item.offer}</span>
            <a className={styles.textLink} href={`mailto:contacto@orbitecs.com?subject=${encodeURIComponent(`IA para ${item.name.toLowerCase()} — Orbitecs`)}`}>Exploremos este caso <ArrowUpRight size={19} aria-hidden="true" /></a>
          </ParallaxBlock>
          <ParallaxBlock className={styles.caseDemo} distance={-45}>
            <div className={styles.demoTop}><span>Así podría funcionar</span><span>Ejemplo ilustrativo</span></div>
            <ol className={styles.demoSteps}>
              <li><span className={styles.demoDot}><FileText size={17} aria-hidden="true" /></span><span>{item.before}</span></li>
              <li className={styles.demoAIStep}><span className={styles.demoDot}><Workflow size={18} aria-hidden="true" /></span><span>{item.action}</span></li>
              <li><span className={styles.demoDot}><UserRound size={17} aria-hidden="true" /></span><span>{item.after}</span></li>
            </ol>
            <div className={styles.demoDocument}><div><FileText size={19} aria-hidden="true" /><strong>{item.detail}</strong><span>Vista de ejemplo</span></div><ul>{item.fields.map((field, n) => <li key={field}>{n === 2 ? <UserRound size={14} aria-hidden="true" /> : <Check size={14} aria-hidden="true" />}{field}</li>)}</ul></div>
          </ParallaxBlock>
        </div>
      ))}
    </div>
  )
}

const foundations = [
  { title: "Datos útiles", icon: Database, description: "Ordenamos las fuentes y la calidad de la información para que la solución trabaje con el contexto correcto.", chips: ["Documentos", "Información del negocio"] },
  { title: "Herramientas conectadas", icon: Layers3, description: "Diseñamos integraciones entre tus sistemas para que la información circule sin depender de tareas manuales.", chips: ["Integraciones", "Flujos de trabajo"] },
  { title: "Reglas y control", icon: ShieldCheck, description: "Definimos permisos, trazabilidad y criterios de evaluación, con revisión humana donde el proceso lo requiere.", chips: ["Accesos", "Evaluación y seguimiento"] },
]

export function FoundationExplorer() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] })
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28 })
  const topY = useTransform(progress, [0, 1], [0, -65])
  const layersY = useTransform(progress, [0, 1], [35, -18])
  const rotate = useTransform(progress, [0, .55, 1], [3, 0, -2])
  return (
    <div ref={container} className={styles.foundationDiagram}>
      <motion.div className={styles.foundationOutcome} style={{ y: topY, rotate }}><Workflow size={23} aria-hidden="true" /><span>IA en tu operación</span><ArrowUpRight size={23} aria-hidden="true" /></motion.div>
      <div className={styles.foundationConnector} aria-hidden="true" />
      <motion.div className={styles.foundationLayers} style={{ y: layersY }}>{foundations.map((layer, i) => {
        const Icon = layer.icon
        return <details key={layer.title} open={i === 0} className={styles.foundationLayer}><summary><Icon size={21} aria-hidden="true" /><span>{layer.title}</span><ChevronDown size={18} aria-hidden="true" /></summary><div><p>{layer.description}</p><ul>{layer.chips.map(chip => <li key={chip}>{chip}</li>)}</ul></div></details>
      })}</motion.div>
      <p className={styles.layerHint}>Explora las piezas de una base preparada para IA.</p>
    </div>
  )
}

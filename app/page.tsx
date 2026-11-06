import Image from "next/image"
import Link from "next/link"
import { Sora } from "next/font/google"
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react"
import { LandingHeader, HeroExperience, SolutionExplorer, FoundationExplorer, MotionEnhancements, ParallaxBlock, ContactOrbit } from "./components/AILandingInteractions"
import styles from "./landing.module.css"

const sora = Sora({ subsets: ["latin"], display: "swap", variable: "--font-orbitecs" })
const contact = "mailto:contacto@orbitecs.com?subject=Quiero%20automatizar%20un%20proceso%20con%20IA"

const process = [
  { title: "Encontramos el punto de partida.", text: "Escuchamos a tu equipo, revisamos las tareas que se repiten y elegimos una oportunidad con un objetivo claro.", result: "Un caso de uso y un alcance definido." },
  { title: "Probamos en pequeño.", text: "Construimos una primera versión con tus procesos y validamos su utilidad antes de ampliar la solución.", result: "Un piloto que tu equipo puede evaluar." },
  { title: "Lo conectamos a tu operación.", text: "Integramos las herramientas, definimos los controles y acompañamos a las personas que van a usar la solución.", result: "Una solución integrada y documentada." },
  { title: "Medimos y evolucionamos.", text: "Revisamos resultados, ajustamos lo necesario y priorizamos las siguientes mejoras junto a tu equipo.", result: "Una base para seguir avanzando." },
]
const faqs = [
  { q: "¿Mi pyme necesita tener todo digitalizado?", a: "No necesariamente. Primero revisamos cómo trabajas hoy y dónde está la información. Podemos comenzar ordenando un proceso o conectando las herramientas que ya usas; esa preparación forma parte de los cimientos para adoptar IA." },
  { q: "¿Qué procesos se pueden automatizar?", a: "Podemos explorar tareas como clasificar solicitudes, extraer información de documentos, preparar respuestas, buscar conocimiento interno o conectar registros entre sistemas. Evaluamos cada caso para decidir qué conviene automatizar y dónde mantener revisión humana." },
  { q: "¿Tengo que cambiar mis herramientas actuales?", a: "Partimos de tus herramientas y plataformas. Revisamos sus posibilidades de integración y proponemos los cambios necesarios según el caso. No todas las herramientas permiten las mismas conexiones; lo aclaramos durante el diagnóstico." },
  { q: "¿Cómo se cuida la información de mi empresa?", a: "Definimos qué información necesita la solución, quién puede acceder a ella y cómo se registra su uso. La elección de modelos, proveedores y controles se acuerda según la sensibilidad de los datos y los requisitos de tu organización." },
  { q: "¿Cuánto cuesta y cuánto demora un proyecto?", a: "Depende del proceso, las integraciones y el estado de tus datos. Después de revisar el caso, proponemos un alcance, etapas y presupuesto. Podemos comenzar con un piloto acotado antes de abordar una implementación más amplia." },
]

export default function OrbitecsLandingPage() {
  return (
    <div className={`${styles.site} ${sora.variable}`}>
      <MotionEnhancements />
      <a href="#contenido" className={styles.skipLink}>Saltar al contenido</a>
      <LandingHeader />
      <main id="contenido">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="hero-title">Menos tareas.<br />Más<br className={styles.desktopBreak} /> posibilidades.</h1>
              <p className={styles.heroLead}>Desarrollamos soluciones con IA y conectamos tus herramientas para que tu pyme avance.</p>
              <a href="#contacto" className={`${styles.button} ${styles.buttonDark}`}>Conversemos sobre tu proyecto <ArrowUpRight aria-hidden="true" size={19} /></a>
              <a href="#servicios" className={styles.heroExplore}>Descubre lo que podemos construir <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <HeroExperience />
          </div>
          <div className={styles.heroFoot}>
            <p>Automatización <span aria-hidden="true">/</span> Desarrollo con IA <span aria-hidden="true">/</span> Datos e integraciones</p>
            <a href="#servicios" aria-label="Bajar a soluciones"><ArrowDown size={19} aria-hidden="true" /></a>
          </div>
        </section>
        <section id="servicios" className={`${styles.section} ${styles.solutions}`} aria-labelledby="services-title">
          <ParallaxBlock className={styles.sectionHeading} distance={42}>
            <h2 id="services-title" data-reveal>La IA empieza donde tu equipo pierde tiempo.</h2>
            <p>Cada empresa tiene una forma de trabajar. Diseñamos tecnología alrededor de la tuya, desde una tarea repetitiva hasta una solución a medida.</p>
          </ParallaxBlock>
          <SolutionExplorer />
          <div className={styles.serviceSummary}>
            <div><h3>Automatización de procesos</h3><p>Flujos que conectan tareas y herramientas, con revisión humana donde hace falta.</p></div>
            <div><h3>Desarrollo de soluciones con IA</h3><p>Asistentes y aplicaciones a medida para resolver necesidades de tu negocio.</p></div>
            <a href="#cimientos"><span>Cimientos para adoptar IA</span><p>Datos, integraciones y controles que hacen posible el siguiente paso.</p><ArrowUpRight size={22} aria-hidden="true" /></a>
          </div>
        </section>
        <section id="cimientos" className={styles.foundation} aria-labelledby="foundation-title">
          <div className={styles.foundationInner}>
            <ParallaxBlock className={styles.foundationCopy} distance={65}>
              <h2 id="foundation-title" data-reveal>Las buenas ideas<br />necesitan una<br /><span>buena base.</span></h2>
              <p>La IA necesita información útil, herramientas conectadas y reglas claras. Preparamos esos cimientos para que puedas incorporarla a tus plataformas y seguir creciendo.</p>
              <a href={contact} className={styles.textLink}>Preparemos tu empresa <ArrowUpRight size={20} aria-hidden="true" /></a>
            </ParallaxBlock>
            <FoundationExplorer />
          </div>
          <div className={styles.foundationNote}><Check size={16} aria-hidden="true" /><p>Tu equipo mantiene el control. La tecnología amplía lo que puede hacer.</p></div>
        </section>
        <section id="proceso" className={`${styles.section} ${styles.process}`} aria-labelledby="process-title">
          <div className={styles.processIntro}>
            <h2 id="process-title" data-reveal>Del “esto nos quita tiempo”<br />al “ya está resuelto”.</h2>
            <p>Empezamos por una oportunidad concreta. Construimos contigo, paso a paso.</p>
            <a href="#contacto" className={styles.textLink}>Cuéntanos tu idea <ArrowUpRight size={19} aria-hidden="true" /></a>
          </div>
          <ol className={styles.processList}>{process.map((step, i) => (
            <li key={step.title}><span className={styles.stepNumber}>{String(i + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p><span className={styles.stepResult}><ArrowRight size={15} aria-hidden="true" />{step.result}</span></div></li>
          ))}</ol>
        </section>
        <section id="faq" className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title">
          <ParallaxBlock distance={45}><h2 id="faq-title" data-reveal>Antes de dar<br />el primer paso.</h2><p>Preguntas que vale la pena hacer.</p></ParallaxBlock>
          <div className={styles.faqList}>{faqs.map(({ q, a }) => (
            <details key={q}><summary><span>{q}</span><Plus size={19} aria-hidden="true" /></summary><p>{a}</p></details>
          ))}</div>
        </section>
        <section id="contacto" className={styles.contact} aria-labelledby="contact-title">
          <ContactOrbit />
          <ParallaxBlock className={styles.contactInner} distance={36}>
            <h2 id="contact-title" data-reveal>Tu próxima gran mejora<br />empieza con una conversación.</h2>
            <p>Cuéntanos qué tarea se repite, qué herramienta no conecta o qué idea quieres desarrollar. Busquemos un buen punto de partida.</p>
            <a href={contact} className={`${styles.button} ${styles.buttonDark}`}>Hablemos de tu proyecto <ArrowUpRight size={20} aria-hidden="true" /></a>
            <a href="mailto:contacto@orbitecs.com" className={styles.contactEmail}>contacto@orbitecs.com <ArrowUpRight size={14} aria-hidden="true" /></a>
          </ParallaxBlock>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <Link href="/" aria-label="Orbitecs, inicio" className={styles.footerLogo}><Image src="/brand/orbitecs-logo.png" alt="ORBITECS" width={1657} height={488} sizes="240px" /></Link>
          <p>Soluciones con IA.<br />Cimientos para lo que viene.</p>
          <a href="#servicios">Explorar soluciones <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} Orbitecs</p>
          <nav aria-label="Enlaces del pie de página"><a href="https://www.instagram.com/orbitecs" target="_blank" rel="noopener noreferrer">Instagram</a><Link href="/terminos">Términos</Link><Link href="/privacidad">Privacidad</Link><a href="#contenido">Volver arriba <ArrowUpRight size={14} aria-hidden="true" /></a></nav>
        </div>
      </footer>
    </div>
  )
}

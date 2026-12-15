import Link from "next/link"
import { HeroBackground } from "./components/site/HeroBackground"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  CalendarCheck,
  FileCheck2,
  History,
  Layers3,
  LockKeyhole,
  Mail,
  MessageCircle,
  Orbit,
  Phone,
  Puzzle,
  Repeat2,
  Route,
  ShieldCheck,
  Smartphone,
} from "lucide-react"
import { CALENDLY_URL } from "@/lib/contact"
import { SiteHeader } from "./components/site/SiteHeader"
import { Logo } from "./components/site/Logo"
import { ShimmerTagline } from "./components/site/ShimmerTagline"
import { ScrollEffects } from "./components/site/ScrollEffects"
import { CampaignCard } from "./components/site/CampaignCard"
import s from "./site.module.css"


const ATALAYA_URL = "https://atalaya.orbitecs.com/"

const atalayaBenefits = [
  { icon: Layers3, title: "Una sola base", text: "Riesgos, cumplimiento, gobernanza y auditoría conectados. Cada hecho se registra una vez." },
  { icon: BookOpenCheck, title: "Normativa local incorporada", text: "Plantillas para Ley Karin, prevención de delitos y protección de datos personales." },
  { icon: LockKeyhole, title: "Canal de denuncias cifrado", text: "Solo las personas autorizadas del canal pueden leer cada denuncia." },
  { icon: FileCheck2, title: "Listo para rendir cuentas", text: "Informes al directorio y expedientes para auditores, a partir de lo que ya está registrado." },
]

const fluviaBenefits = [
  { icon: Route, title: "Campañas por etapas", text: "Defines qué conseguir en cada etapa y un agente se hace responsable de lograrlo." },
  { icon: MessageCircle, title: "Todos los canales", text: "Voz, WhatsApp, SMS y correo, combinados según lo que funcione con cada persona." },
  { icon: Repeat2, title: "Seguimiento autónomo", text: "Espera respuestas, insiste cuando corresponde y cierra la gestión con un resumen." },
  { icon: History, title: "Historia de cada contacto", text: "Conversaciones, datos obtenidos e informes reunidos en una sola carpeta." },
]

const customSteps = [
  { n: "01", title: "Diagnóstico", text: "Entendemos tu operación y dónde está la oportunidad." },
  { n: "02", title: "Diseño y construcción", text: "Creamos la solución agéntica junto a tu equipo, por etapas." },
  { n: "03", title: "Integración", text: "La conectamos con tus sistemas y datos." },
  { n: "04", title: "Control humano", text: "Tu equipo decide dónde revisar y aprobar." },
]

function Arc({ variant, from, to }: { variant: "crest" | "wave" | "dip"; from: string; to: string }) {
  const d = {
    crest: "M0,80 Q720,-40 1440,80",
    wave: "M0,90 C360,10 760,10 1040,48 S1320,90 1440,20",
    dip: "M0,20 Q720,130 1440,20",
  }[variant]
  return (
    <div className={s.arc} style={{ background: from }} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" data-reveal="draw">
        <path d={`${d} L1440,120 L0,120 Z`} fill={to} />
        <path d={d} className={s.arcStroke} pathLength={1} />
      </svg>
    </div>
  )
}

export default function Home() {
  return (
    <div className={s.root}>
      <ScrollEffects />
      <a href="#contenido" className={s.skipLink}>
        Saltar al contenido
      </a>
      <SiteHeader />

      <main id="contenido">
        {/* Inicio */}
        <section id="inicio" className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroGlow} aria-hidden="true" />
          <HeroBackground />
          <div className={s.heroVeil} aria-hidden="true" />
          <div className={s.heroCopy}>
            <h1 id="hero-title" className={s.heroTitle}>
              <span className={s.srOnly}>Orbitecs</span>
              <Logo className={s.heroLogo} aria-hidden="true" />
            </h1>
            <ShimmerTagline className={s.heroTagline} text="The Agentic Solutions Company" />
            <a href={CALENDLY_URL} className={s.glowButton}>
              Agenda una reunión <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <CampaignCard />
          <a href="#acerca" className={s.scrollCue} aria-label="Bajar a Acerca de">
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </section>

        <Arc variant="crest" from="transparent" to="var(--c-surface)" />

        {/* Acerca de */}
        <section id="acerca" className={`${s.section} ${s.about}`} aria-labelledby="about-title">
          <svg className={s.aboutOrbits} viewBox="0 0 600 600" data-parallax="0.18" aria-hidden="true">
            <ellipse cx="300" cy="300" rx="280" ry="110" />
            <ellipse cx="300" cy="300" rx="210" ry="80" />
            <ellipse cx="300" cy="300" rx="140" ry="52" />
            <circle cx="580" cy="300" r="4" />
          </svg>
          <div className={s.container}>
            <p className={s.eyebrow} data-reveal="up">
              Acerca de
            </p>
            <p className={s.hook} data-reveal="lines">
              <span className={s.line}>
                <span>Un agente resuelve una tarea.</span>
              </span>
              <span className={s.line}>
                <span className={s.muted} style={{ transitionDelay: ".12s" }}>
                  Una solución agéntica transforma
                </span>
              </span>
              <span className={s.line}>
                <span className={s.muted} style={{ transitionDelay: ".24s" }}>
                  la forma en que trabaja tu empresa.
                </span>
              </span>
            </p>

            <div className={s.manifesto}>
              <h2 id="about-title" data-reveal="up">
                Construimos la próxima generación de software.
              </h2>
              <div className={s.manifestoText} data-reveal="up" style={{ transitionDelay: ".1s" }}>
                <p>
                  Durante décadas, el software esperó instrucciones: registrar, ordenar, mostrar. Esa era termina. Hoy los sistemas pueden
                  entender un objetivo, decidir el camino y actuar hasta lograrlo.
                </p>
                <p>
                  En Orbitecs diseñamos soluciones agénticas: equipos de agentes de IA que se coordinan, toman decisiones y ejecutan procesos
                  completos, conectados a tus sistemas y bajo las reglas que tú defines. Tu equipo deja de perseguir tareas y vuelve a lo que
                  solo las personas pueden hacer: pensar, decidir y crecer.
                </p>
                <p className={s.manifestoClose}>No construimos herramientas. Construimos capacidad.</p>
              </div>
            </div>

            <div className={s.pillars}>
              <article className={`${s.pillar} ${s.pillarA}`} data-reveal="left">
                <Orbit className={s.pillarIcon} aria-hidden="true" />
                <h3>Productos agénticos</h3>
                <p className={s.pillarLead}>Plataformas listas para operar desde el primer día.</p>
                <p>
                  Tomamos procesos críticos que toda empresa enfrenta y los convertimos en productos donde los agentes absorben el trabajo
                  tedioso que hoy consume a tu equipo. Cada plataforma resuelve un problema completo, no una parte. Llega con el conocimiento
                  del dominio ya incorporado y mejora con cada versión.
                </p>
                <ul className={s.pillarLinks}>
                  <li>
                    <a href="#atalaya">
                      <span>
                        <strong>Atalaya</strong> Gobierno, riesgo y cumplimiento en una sola plataforma.
                      </span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href="#fluvia">
                      <span>
                        <strong>Fluvia</strong> Contact center agéntico que contacta, conversa y hace seguimiento.
                      </span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </article>
              <article className={`${s.pillar} ${s.pillarB}`} data-reveal="right" style={{ transitionDelay: ".15s" }}>
                <Puzzle className={s.pillarIcon} aria-hidden="true" />
                <h3>Soluciones a medida</h3>
                <p className={s.pillarLead}>Tu proceso, tu operación, tu solución agéntica.</p>
                <p>
                  No hay dos empresas iguales. Por eso partimos desde tu operación: entendemos dónde se pierde tiempo, qué decisiones se
                  repiten y qué sistemas no conversan entre sí. Sobre eso diseñamos una solución con los agentes, las integraciones y los
                  controles que tu proceso necesita. La construimos contigo, por etapas, y dejamos todo listo y funcionando para ti.
                </p>
                <ul className={s.pillarList}>
                  <li>Diagnóstico del proceso y de la oportunidad.</li>
                  <li>Diseño y construcción de la solución agéntica.</li>
                  <li>Integración con tus sistemas y datos.</li>
                  <li>Control humano donde importa.</li>
                </ul>
                <a href="#a-medida" className={s.pillarMore}>
                  Cómo trabajamos <ArrowRight size={16} aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        <Arc variant="wave" from="var(--c-surface)" to="var(--c-bg)" />

        {/* Servicios */}
        <section id="servicios" className={s.section} aria-labelledby="services-title">
          <div className={`${s.container} ${s.servicesIntro}`}>
            <p className={s.eyebrow} data-reveal="up">
              Servicios
            </p>
            <h2 id="services-title" data-reveal="lines">
              <span className={s.line}>
                <span>Soluciones agénticas</span>
              </span>
              <span className={s.line}>
                <span className={s.muted} style={{ transitionDelay: ".12s" }}>
                  listas para operar.
                </span>
              </span>
            </h2>
            <p className={s.intro} data-reveal="up" style={{ transitionDelay: ".2s" }}>
              Dos plataformas para procesos que toda empresa enfrenta. Y la misma tecnología, disponible para los tuyos.
            </p>
            <nav className={s.jump} aria-label="Ir a un servicio" data-reveal="up" style={{ transitionDelay: ".3s" }}>
              <a href="#atalaya">
                Atalaya <ArrowDown size={14} aria-hidden="true" />
              </a>
              <a href="#fluvia">
                Fluvia <ArrowDown size={14} aria-hidden="true" />
              </a>
              <a href="#a-medida">
                A medida <ArrowDown size={14} aria-hidden="true" />
              </a>
            </nav>
          </div>

          {/* Atalaya */}
          <article id="atalaya" className={`${s.container} ${s.product}`} aria-labelledby="atalaya-title">
            <div className={s.productCopy}>
              <p className={s.eyebrow} data-reveal="up">
                01 · Gobierno, riesgo y cumplimiento
              </p>
              <h3 id="atalaya-title" className={s.productName} data-reveal="lines">
                <span className={s.line}>
                  <span>Atalaya</span>
                </span>
              </h3>
              <p className={s.productLead} data-reveal="up" style={{ transitionDelay: ".1s" }}>
                Tu cumplimiento en una sola plataforma, con tu normativa local incorporada.
              </p>
              <p className={s.productText} data-reveal="up" style={{ transitionDelay: ".18s" }}>
                Atalaya reúne riesgos, cumplimiento, gobernanza, ética y denuncias, privacidad y auditoría en una base común. Tu equipo deja de
                perseguir planillas y llega preparado al directorio, a la auditoría y al regulador.
              </p>
              <ul className={s.benefits}>
                {atalayaBenefits.map((b, i) => (
                  <li key={b.title} data-reveal="up" style={{ transitionDelay: `${0.1 + i * 0.08}s` }}>
                    <b.icon aria-hidden="true" />
                    <div>
                      <strong>{b.title}</strong>
                      <span>{b.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className={s.audience} data-reveal="up">
                Pensado para áreas legales, de cumplimiento, de riesgos y de prevención de delitos.
              </p>
              <div className={s.actions} data-reveal="up">
                <a href={ATALAYA_URL} target="_blank" rel="noopener noreferrer" className={s.glowButton}>
                  Ir al portal Atalaya <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={s.stage} data-parallax="0.06">
              <div className={`${s.stageGlow} ${s.glowBlue}`} data-reveal="scale" aria-hidden="true" />
              <div className={s.panelBack} data-reveal="up" style={{ transitionDelay: ".1s" }} aria-hidden="true" />
              <div className={s.panel} data-reveal="up" style={{ transitionDelay: ".28s" }} aria-hidden="true">
                <div className={s.panelHead}>
                  <span>Estado de cumplimiento</span>
                  <ShieldCheck size={16} />
                </div>
                <div className={s.bar}>
                  <i style={{ flex: 3 }} />
                  <i style={{ flex: 1 }} />
                </div>
                <ul className={s.statusList}>
                  <li>
                    <span>Ley Karin</span>
                    <em className={s.ok}>Al día</em>
                  </li>
                  <li>
                    <span>Prevención de delitos</span>
                    <em className={s.ok}>Al día</em>
                  </li>
                  <li>
                    <span>Datos personales</span>
                    <em className={s.warn}>Por revisar</em>
                  </li>
                  <li>
                    <span>Continuidad del negocio</span>
                    <em className={s.ok}>Al día</em>
                  </li>
                </ul>
              </div>
              <div className={`${s.chip} ${s.chipA}`} data-reveal="out" style={{ transitionDelay: ".6s" }} aria-hidden="true">
                <FileCheck2 size={16} /> Informe al directorio listo
              </div>
              <div className={`${s.chip} ${s.chipDark} ${s.chipB}`} data-reveal="out-left" style={{ transitionDelay: ".8s" }} aria-hidden="true">
                <LockKeyhole size={15} /> Canal de denuncias cifrado
              </div>
              <p className={s.illustrative}>Imagen ilustrativa</p>
            </div>
          </article>

          {/* Fluvia */}
          <article id="fluvia" className={`${s.container} ${s.product} ${s.productReverse}`} aria-labelledby="fluvia-title">
            <div className={s.productCopy}>
              <p className={s.eyebrow} data-reveal="up">
                02 · Contact center agéntico
              </p>
              <h3 id="fluvia-title" className={s.productName} data-reveal="lines">
                <span className={s.line}>
                  <span>Fluvia</span>
                </span>
              </h3>
              <p className={s.productLead} data-reveal="up" style={{ transitionDelay: ".1s" }}>
                Agentes de IA que contactan, conversan y hacen seguimiento hasta conseguir el resultado.
              </p>
              <p className={s.productText} data-reveal="up" style={{ transitionDelay: ".18s" }}>
                Define a quién contactar y qué necesitas lograr. Fluvia organiza la campaña por etapas y, en cada una, un agente llama,
                escribe, espera respuestas y cierra con un resumen. Tu equipo define horarios, canales y presupuesto; los agentes hacen el
                resto.
              </p>
              <ul className={s.benefits}>
                {fluviaBenefits.map((b, i) => (
                  <li key={b.title} data-reveal="up" style={{ transitionDelay: `${0.1 + i * 0.08}s` }}>
                    <b.icon aria-hidden="true" />
                    <div>
                      <strong>{b.title}</strong>
                      <span>{b.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <ul className={s.tags} data-reveal="up" aria-label="Casos de uso">
                <li>Cobranza</li>
                <li>Agendamiento de visitas</li>
                <li>Reclutamiento</li>
                <li>Actualización de datos</li>
              </ul>
              <div className={s.actions} data-reveal="up">
                <a href={CALENDLY_URL} className={s.glowButton}>
                  Agenda una reunión <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={s.stage} data-parallax="0.06">
              <div className={`${s.stageGlow} ${s.glowViolet}`} data-reveal="scale" aria-hidden="true" />
              <div className={s.channels} data-reveal="up" style={{ transitionDelay: ".1s" }} aria-hidden="true">
                <Phone size={16} />
                <MessageCircle size={16} />
                <Smartphone size={16} />
                <Mail size={16} />
              </div>
              <div className={`${s.bubble} ${s.bubbleIn}`} data-reveal="out-left" style={{ transitionDelay: ".2s" }} aria-hidden="true">
                <MessageCircle size={14} className={s.wa} /> Hola Ana, te escribo para coordinar tu visita técnica. ¿Qué día te acomoda?
              </div>
              <div className={`${s.bubble} ${s.bubbleOut}`} data-reveal="out" style={{ transitionDelay: ".5s" }} aria-hidden="true">
                ¿Puede ser el jueves en la mañana?
              </div>
              <div className={`${s.bubble} ${s.bubbleIn} ${s.bubbleIn2}`} data-reveal="out-left" style={{ transitionDelay: ".8s" }} aria-hidden="true">
                Listo: jueves a las 10:00. Te llamaré el día antes para confirmar.
              </div>
              <div className={`${s.chip} ${s.chipC}`} data-reveal="out" style={{ transitionDelay: "1.1s" }} aria-hidden="true">
                <CalendarCheck size={16} /> Visita agendada · jueves 10:00
              </div>
              <p className={s.illustrative}>Imagen ilustrativa</p>
            </div>
          </article>

          {/* A medida */}
          <div className={s.container}>
            <div id="a-medida" className={s.custom} data-reveal="scale">
              <svg className={s.customOrbit} viewBox="0 0 400 400" aria-hidden="true">
                <circle cx="200" cy="200" r="190" />
                <circle cx="200" cy="200" r="130" />
                <circle cx="200" cy="200" r="70" />
              </svg>
              <div className={s.customCopy}>
                <p className={s.eyebrow}>A medida</p>
                <h3>¿Tu proceso no se parece a ningún otro?</h3>
                <p>Diseñamos la solución agéntica que tu operación necesita, con la misma tecnología que impulsa nuestras plataformas.</p>
                <a href={CALENDLY_URL} className={s.glowButton}>
                  Conversemos <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <ol className={s.steps}>
                {customSteps.map((st) => (
                  <li key={st.n}>
                    <span>{st.n}</span>
                    <div>
                      <strong>{st.title}</strong>
                      <p>{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <Arc variant="dip" from="var(--c-bg)" to="var(--c-surface)" />

        {/* Cierre */}
        <section className={`${s.section} ${s.closing}`} aria-labelledby="closing-title">
          <svg className={s.closingOrbits} viewBox="0 0 1000 500" data-parallax="0.12" aria-hidden="true">
            <ellipse cx="500" cy="250" rx="480" ry="150" />
            <ellipse cx="500" cy="250" rx="360" ry="112" />
            <ellipse cx="500" cy="250" rx="240" ry="75" />
          </svg>
          <div className={s.container}>
            <h2 id="closing-title" data-reveal="lines">
              <span className={s.line}>
                <span>Hablemos de tu proceso.</span>
              </span>
            </h2>
            <p data-reveal="up" style={{ transitionDelay: ".12s" }}>
              Cuéntanos qué tarea se repite, qué sistemas no conversan entre sí o qué idea quieres llevar a la realidad. En 30 minutos vemos
              por dónde empezar.
            </p>
            <div data-reveal="up" style={{ transitionDelay: ".24s" }}>
              <a href={CALENDLY_URL} className={`${s.glowButton} ${s.glowButtonLarge}`}>
                Agenda una reunión <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.container} ${s.footerInner}`}>
          <div className={s.footerBrand}>
            <Logo className={s.footerLogo} />
            <p>The Agentic Solutions Company</p>
          </div>
          <nav aria-label="Pie de página" className={s.footerNav}>
            <a href="#inicio">Inicio</a>
            <a href="#acerca">Acerca de</a>
            <a href="#servicios">Servicios</a>
            <a href={ATALAYA_URL} target="_blank" rel="noopener noreferrer">
              Portal Atalaya
            </a>
          </nav>
          <nav aria-label="Legal y redes" className={s.footerNav}>
            <a href="https://www.instagram.com/orbitecs" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <Link href="/terminos">Términos</Link>
            <Link href="/privacidad">Privacidad</Link>
          </nav>
        </div>
        <p className={`${s.container} ${s.copyright}`}>© {new Date().getFullYear()} Orbitecs. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

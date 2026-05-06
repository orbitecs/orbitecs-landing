import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Shield,
  CheckCircle,
  FileText,
  Mail,
  Globe,
  Linkedin,
  Instagram,
  ArrowUpRight,
  ArrowRight,
  Lock,
  Building2,
  ScrollText,
  Sparkles,
  Activity,
  Users,
  Plus,
} from "lucide-react"
import Link from "next/link"
import CountdownTimer from "./components/CountdownTimer"

const STORE_URL = "https://store.orbitecs.com"
const STORE_LEY_21719_URL =
  "https://store.orbitecs.com/products/toolkit-ley-de-proteccion-de-datos-personales-chile"
const CONTACT_EMAIL = "contacto@orbitecs.com"
const INSTAGRAM_URL = "https://www.instagram.com/orbitecs"
const mailto = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`

const NORMATIVAS_MARQUEE = [
  "LEY 21.719 · DATOS PERSONALES",
  "CIRCULAR N°1 · CMF",
  "EMISORAS DE TARJETAS",
  "OPERADORAS DE TARJETAS",
  "RAN 20-7 · TERCEROS",
  "RAN 20-8 · INCIDENTES",
  "RAN 20-9 · CONTINUIDAD",
  "RAN 20-10 · CIBERSEGURIDAD",
]

const DOSSIER_NORMATIVAS = [
  { num: "01", name: "Ley 21.719", note: "Protección de datos personales" },
  { num: "02", name: "Circular N°1 CMF", note: "Emisoras de tarjetas" },
  { num: "03", name: "Circular N°1 CMF", note: "Operadoras de tarjetas" },
  { num: "04", name: "RAN 20-7", note: "Gestión de terceros" },
  { num: "05", name: "RAN 20-8", note: "Gestión de incidentes" },
  { num: "06", name: "RAN 20-9", note: "Continuidad operacional" },
  { num: "07", name: "RAN 20-10", note: "Gestión de ciberseguridad" },
]

const STORE_PRODUCTS = [
  {
    name: "Toolkit Ley 21.719 — Datos Personales",
    price: "$400.000",
    tag: "Datos",
  },
  {
    name: "Toolkit Emisoras de Tarjetas — Circular N°1 CMF",
    price: "$500.000",
    tag: "CMF",
  },
  {
    name: "Toolkit RAN 20-10 — Ciberseguridad",
    price: "$200.000",
    tag: "RAN",
  },
  {
    name: "Toolkit RAN 20-7 — Gestión de Terceros",
    price: "$200.000",
    tag: "RAN",
  },
]

const BENTO_PRODUCTS = [
  "Toolkit Ley 21.719 — Datos Personales",
  "Toolkit Emisoras de Tarjetas — CMF",
  "Toolkit RAN 20-10 — Ciberseguridad",
  "Toolkit RAN 20-7 — Terceros",
]

export default function OrbitecLandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-ink antialiased selection:bg-ink selection:text-white">
      {/* Announcement Bar */}
      <a
        href={STORE_LEY_21719_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group block w-full bg-brand text-white"
      >
        <div className="container flex h-10 items-center justify-center gap-2 px-4 text-xs sm:text-sm md:px-6">
          <span className="hidden h-1.5 w-1.5 animate-pulse rounded-full bg-white sm:inline-block" />
          <span className="font-medium tracking-tight">
            Ley 21.719 entra en vigencia el 1 dic 2026 — Documenta tu cumplimiento hoy
          </span>
          <span className="hidden items-center gap-1 text-white/80 underline-offset-4 group-hover:text-white group-hover:underline sm:inline-flex">
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-ink">
              <Shield className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-semibold tracking-tight">Orbitecs</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#servicios" className="text-sm font-medium text-ink/70 hover:text-ink transition-colors">
              Servicios
            </Link>
            <Link href="#proceso" className="text-sm font-medium text-ink/70 hover:text-ink transition-colors">
              Proceso
            </Link>
            <Link href="#ley-datos" className="text-sm font-medium text-ink/70 hover:text-ink transition-colors">
              Ley de Datos
            </Link>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-ink/70 hover:text-ink transition-colors"
            >
              Tienda
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link href="#faq" className="text-sm font-medium text-ink/70 hover:text-ink transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <Button size="sm" className="bg-brand text-white hover:bg-brand-600" asChild>
              <a href={STORE_URL} target="_blank" rel="noopener noreferrer">
                Ir a la tienda
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO */}
        <section className="relative w-full overflow-hidden border-b border-ink/10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,#1A1A2E_1px,transparent_1px),linear-gradient(to_bottom,#1A1A2E_1px,transparent_1px)] [background-size:56px_56px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent"
          />

          <div className="container relative px-4 py-20 md:px-6 md:py-28 lg:py-36">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
              {/* Left */}
              <div className="space-y-8">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand/40" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>
                  Servicios de cumplimiento · Chile
                </div>

                <h1 className="text-balance text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl xl:text-[5.5rem]">
                  Compliance{" "}
                  <span className="italic font-light">bien acompañado</span>{" "}
                  para empresas que avanzan.
                </h1>

                <p className="max-w-xl text-lg leading-relaxed text-ink/65">
                  Te ayudamos a cumplir con las normativas clave del ecosistema
                  chileno. Toolkits documentales listos para implementar,
                  asesoría especializada y acompañamiento cuando lo necesitas.
                </p>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button size="lg" className="group bg-brand text-white hover:bg-brand-600" asChild>
                    <a href={STORE_URL} target="_blank" rel="noopener noreferrer">
                      Ver toolkits documentales
                      <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="group border-ink bg-transparent text-ink transition-colors hover:bg-ink hover:text-white"
                    asChild
                  >
                    <a href={mailto("Consulta general — Orbitecs")}>
                      Escríbenos
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-[11px] uppercase tracking-wider text-ink/50">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-3 w-3" />
                    Descarga inmediata
                  </div>
                  <span className="h-3 w-px bg-ink/15" />
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-3 w-3" />
                    100% remoto
                  </div>
                  <span className="h-3 w-px bg-ink/15" />
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-3 w-3" />
                    Respuesta &lt; 24h
                  </div>
                </div>
              </div>

              {/* Right — Dossier card */}
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-6 rounded-[2rem] border border-ink/10"
                />
                <div className="relative overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]">
                  {/* Toolbar */}
                  <div className="flex items-center justify-between border-b border-ink/10 bg-ink/[0.02] px-5 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                      File · Orbitecs / Dossier 2026
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full border border-ink/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/70">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                      CL
                    </div>
                  </div>

                  {/* Body */}
                  <div className="space-y-5 p-6">
                    <div className="flex items-baseline justify-between">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
                        Normativas que trabajamos
                      </p>
                      <p className="font-mono text-[10px] tabular-nums text-ink/40">
                        {DOSSIER_NORMATIVAS.length.toString().padStart(2, "0")} / {DOSSIER_NORMATIVAS.length.toString().padStart(2, "0")}
                      </p>
                    </div>

                    <ul className="divide-y divide-ink/10 border-y border-ink/10">
                      {DOSSIER_NORMATIVAS.map((n) => (
                        <li
                          key={n.num}
                          className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-3 py-2.5"
                        >
                          <span className="font-mono text-[11px] tabular-nums text-ink/40">
                            {n.num}
                          </span>
                          <span className="text-sm font-medium text-ink">
                            {n.name}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-ink/55 text-right">
                            {n.note}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                      <span>{DOSSIER_NORMATIVAS.length} marcos · servicio remoto</span>
                      <span>v · 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE — normativas */}
        <section className="w-full border-b border-ink/10 bg-white py-6">
          <div className="relative flex overflow-hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent"
            />
            <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12 font-mono text-sm uppercase tracking-[0.2em] text-ink/60">
              {[...NORMATIVAS_MARQUEE, ...NORMATIVAS_MARQUEE].map((item, i) => (
                <div key={i} className="flex shrink-0 items-center gap-12">
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-ink/30" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIADORES */}
        <section className="w-full border-b border-ink/10 bg-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="grid items-end gap-8 md:grid-cols-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
                  <span className="h-px w-8 bg-ink/30" />
                  Por qué Orbitecs
                </div>
                <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                  Diseñado para empresas que tratan el compliance como una
                  ventaja, no como un trámite.
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-ink/65 md:pb-2">
                Tres cosas nos importan: que el plan sea claro, que tu equipo
                pueda ejecutarlo, y que dejes la asesoría siendo más autónomo —
                no más dependiente.
              </p>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-3">
              {[
                {
                  num: "01",
                  title: "Pragmáticos",
                  desc: "Sin jerga legal innecesaria. Recomendaciones claras desde el primer día, con responsables y plazos.",
                },
                {
                  num: "02",
                  title: "Modulares",
                  desc: "Toolkits documentales, asesoría especializada o acompañamiento. Tomas solo lo que necesitas — o lo combinas.",
                },
                {
                  num: "03",
                  title: "Acompañamiento real",
                  desc: "Equipo dedicado por proyecto. Respuesta en menos de 24 horas. Tu compliance, no nuestro guion.",
                },
              ].map((item) => (
                <div key={item.num} className="bg-white p-8">
                  <div className="font-mono text-xs tracking-wider text-ink/40">
                    — {item.num}
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICIOS — BENTO */}
        <section id="servicios" className="w-full border-b border-ink/10 bg-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
                <span className="h-px w-8 bg-ink/30" />
                Servicios
                <span className="h-px w-8 bg-ink/30" />
              </div>
              <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Tres formas concretas de avanzar tu cumplimiento.
              </h2>
              <p className="text-lg leading-relaxed text-ink/65">
                Combínalas según el tamaño y madurez de tu empresa, o tómalas
                por separado.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
              {/* A — Toolkits documentales (3 cols × 2 rows, featured) */}
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white p-8 transition-colors hover:bg-brand hover:text-white lg:col-span-3 lg:row-span-2 lg:min-h-[640px]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55 group-hover:text-white/60">
                    <ScrollText className="h-3.5 w-3.5" />
                    Tienda · 01
                  </div>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Toolkits documentales
                </h3>
                <p className="mt-3 max-w-md text-ink/60 group-hover:text-white/70">
                  Plantillas, políticas y procedimientos editables — listos
                  para implementar y respaldados por nuestro equipo. Comprables
                  al instante en{" "}
                  <span className="text-ink group-hover:text-white">
                    store.orbitecs.com
                  </span>
                  .
                </p>

                {/* mock product list */}
                <div className="mt-auto space-y-2 pt-8">
                  {BENTO_PRODUCTS.map((p, i) => (
                    <div
                      key={p}
                      className="flex items-center justify-between rounded-lg border border-ink/10 bg-white/60 px-3 py-2.5 text-sm transition-colors group-hover:border-white/15 group-hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-ink/40 group-hover:text-white/40">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-medium">{p}</span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-ink/30 group-hover:text-white/40" />
                    </div>
                  ))}
                </div>
                <div className="mt-6 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em]">
                  Ir a la tienda
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              {/* B — Asesoría (3 cols, top right) */}
              <ServiceCard
                num="02"
                kicker="Asesoría"
                icon={Users}
                title="Asesoría especializada"
                desc="Sesiones con expertos para resolver una normativa puntual: dudas, revisión documental, segunda opinión o diagnóstico inicial."
                bullets={[
                  "Diagnóstico de cumplimiento",
                  "Revisión de documentación existente",
                  "Resolución de dudas específicas",
                ]}
              />

              {/* C — Acompañamiento (3 cols, bottom right) */}
              <ServiceCard
                num="03"
                kicker="Acompañamiento"
                icon={Activity}
                title="Acompañamiento de implementación"
                desc="Trabajamos contigo paso a paso para cerrar brechas y dejar tu empresa preparada — desde el plan hasta la documentación final."
                bullets={[
                  "Plan de acción con plazos",
                  "Implementación y revisión de evidencia",
                  "Soporte ante cambios normativos",
                ]}
              />
            </div>
          </div>
        </section>

        {/* PROCESO */}
        <section id="proceso" className="w-full border-b border-ink/10 bg-noir text-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                <span className="h-px w-8 bg-white/30" />
                Proceso
                <span className="h-px w-8 bg-white/30" />
              </div>
              <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Cómo trabajamos.
              </h2>
              <p className="text-lg leading-relaxed text-white/65">
                Cada proyecto sigue una secuencia clara, transparente y
                documentada. Sabes exactamente dónde estás en todo momento.
              </p>
            </div>

            <div className="relative mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  num: "01",
                  title: "Conversamos",
                  desc: "Llamada inicial gratuita para entender tu contexto, normativa de interés y nivel actual.",
                },
                {
                  num: "02",
                  title: "Diagnóstico",
                  desc: "Revisamos documentación y procesos. Identificamos brechas, riesgos y prioridades.",
                },
                {
                  num: "03",
                  title: "Plan + ejecución",
                  desc: "Hoja de ruta con tareas y plazos. Acompañamos la implementación cuando lo necesitas.",
                },
                {
                  num: "04",
                  title: "Revisión continua",
                  desc: "Revisión periódica de evidencia y soporte ante cambios normativos.",
                },
              ].map((step) => (
                <div key={step.num} className="relative flex flex-col bg-noir p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Paso {step.num}
                  </div>
                  <div className="mt-6 text-6xl font-semibold tracking-tighter tabular-nums text-white">
                    {step.num}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TIENDA SPOTLIGHT */}
        <section className="w-full border-b border-ink/10 bg-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                  <Sparkles className="h-3 w-3" />
                  store.orbitecs.com
                </div>
                <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                  Toolkits documentales,{" "}
                  <span className="italic font-light">al instante.</span>
                </h2>
                <p className="text-lg leading-relaxed text-ink/65">
                  Si necesitas avanzar sin esperar una asesoría, los toolkits
                  documentales te entregan plantillas listas para tu normativa.
                  Editables, actualizables y respaldadas por nuestro equipo.
                </p>
                <ul className="space-y-2 pt-2">
                  {[
                    "Plantillas Word / PDF totalmente editables",
                    "Versionado y actualizaciones incluidas",
                    "Documentación lista para auditoría",
                    "Soporte por correo durante 90 días",
                  ].map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-ink/75">
                      <CheckCircle className="h-4 w-4 text-ink" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button size="lg" className="group bg-brand text-white hover:bg-brand-600" asChild>
                    <a href={STORE_URL} target="_blank" rel="noopener noreferrer">
                      Ir a la tienda
                      <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-ink bg-transparent text-ink hover:bg-ink hover:text-white"
                    asChild
                  >
                    <a href={mailto("Consulta toolkits — ¿cuál me sirve?")}>
                      Escríbenos
                    </a>
                  </Button>
                </div>
              </div>

              {/* Mock store card */}
              <div className="relative">
                <div aria-hidden className="absolute -inset-6 rounded-[2rem] border border-ink/10" />
                <div className="relative space-y-3 rounded-2xl border border-ink/15 bg-white p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]">
                  <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
                      store / toolkits destacados
                    </div>
                    <div className="font-mono text-[10px] tabular-nums text-ink/50">
                      {STORE_PRODUCTS.length.toString().padStart(2, "0")}
                    </div>
                  </div>
                  {STORE_PRODUCTS.map((p) => (
                    <div
                      key={p.name}
                      className="group flex items-center justify-between rounded-lg border border-ink/10 px-4 py-3 transition-all hover:border-ink"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-ink/15 bg-white">
                          <FileText className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <div>
                          <div className="text-sm font-medium">{p.name}</div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-ink/50">
                            CLP · descarga inmediata
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {p.tag && (
                          <span className="rounded-full border border-ink/15 bg-ink/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ink/70">
                            {p.tag}
                          </span>
                        )}
                        <span className="font-mono text-sm tabular-nums">{p.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPOTLIGHT — LEY 21.719 */}
        <section id="ley-datos" className="w-full border-b border-ink/10 bg-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_500px]">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand/40" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>
                  Caso urgente
                </div>
                <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                  Ley 21.719 entra en vigencia el 1 de diciembre de 2026.
                </h2>
                <p className="max-w-xl text-lg leading-relaxed text-ink/65">
                  La nueva Ley de Protección de Datos Personales obliga a las
                  empresas chilenas a adoptar medidas concretas para proteger
                  la información de sus usuarios. Las multas pueden llegar a
                  las 20.000 UTM.
                </p>
                <CountdownTimer />
                <p className="max-w-xl text-base leading-relaxed text-ink/65">
                  Tenemos dos formas de apoyarte:
                </p>
                <ul className="space-y-2 text-ink/75">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <span>
                      <span className="font-medium">Toolkit Ley 21.719</span> — descarga
                      inmediata, listo para implementar internamente.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <span>
                      <span className="font-medium">Asesoría y acompañamiento</span> — te
                      guiamos en la implementación hasta dejar la documentación al día.
                    </span>
                  </li>
                </ul>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button size="lg" className="bg-brand text-white hover:bg-brand-600" asChild>
                    <a href={STORE_LEY_21719_URL} target="_blank" rel="noopener noreferrer">
                      Ver toolkit Ley 21.719
                      <ArrowUpRight className="ml-1.5 h-4 w-4" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-ink bg-transparent text-ink hover:bg-ink hover:text-white"
                    asChild
                  >
                    <a href={mailto("Asesoría Ley 21.719 — Datos Personales")}>
                      Escríbenos
                    </a>
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-ink/15 bg-white p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
                    Otras normativas que cubrimos
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[
                      { icon: Building2, name: "Circular N°1 CMF", note: "Tarjetas" },
                      { icon: Lock, name: "RAN 20-10", note: "Ciberseguridad" },
                      { icon: FileText, name: "RAN 20-7", note: "Terceros" },
                      { icon: Shield, name: "RAN 20-8 / 9", note: "Incidentes / Continuidad" },
                    ].map((n) => {
                      const Icon = n.icon
                      return (
                        <div
                          key={n.name}
                          className="flex items-center gap-3 rounded-lg border border-ink/10 px-3 py-3"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-ink/15">
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </div>
                          <div>
                            <div className="text-sm font-medium">{n.name}</div>
                            <div className="font-mono text-[10px] uppercase tracking-wider text-ink/50">
                              {n.note}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
                <div className="rounded-2xl border border-ink/15 bg-ink p-6 text-white">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                    ¿No estás seguro por dónde empezar?
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-white/85">
                    Escríbenos a {CONTACT_EMAIL} con tu contexto y te
                    respondemos en menos de 24 horas con una recomendación
                    inicial.
                  </p>
                  <Button
                    size="sm"
                    className="mt-5 bg-white text-ink hover:bg-white/90"
                    asChild
                  >
                    <a href={mailto("Recomendación inicial — Orbitecs")}>
                      Escríbenos
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="w-full border-b border-ink/10 bg-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
                  <span className="h-px w-8 bg-ink/30" />
                  FAQ
                </div>
                <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                  Preguntas frecuentes.
                </h2>
                <p className="text-ink/65">
                  Si no ves tu pregunta acá,{" "}
                  <a
                    href={mailto("Consulta general — Orbitecs")}
                    className="underline underline-offset-4 hover:text-ink"
                  >
                    escríbenos a {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>

              <Accordion type="single" collapsible className="w-full">
                {[
                  {
                    q: "¿Para qué tamaño de empresa están pensados los servicios?",
                    a: "Trabajamos con startups, pymes y empresas medianas chilenas. Los toolkits documentales sirven para cualquier tamaño; las asesorías y el acompañamiento se adaptan según madurez y complejidad.",
                  },
                  {
                    q: "¿Qué incluye un toolkit documental de la tienda?",
                    a: "Cada toolkit incluye plantillas editables (Word/PDF), guía de implementación, mapa de obligaciones de la normativa y soporte por correo durante 90 días. Las actualizaciones del toolkit se incluyen sin costo.",
                  },
                  {
                    q: "¿Cuál es la diferencia entre un toolkit y una asesoría?",
                    a: "El toolkit documental es la materia prima — plantillas y procedimientos listos para que tu equipo implemente. La asesoría es el apoyo experto: te ayudamos a interpretarlas, adaptarlas y resolver dudas. Muchas empresas combinan ambos.",
                  },
                  {
                    q: "¿Cuánto demora un acompañamiento de Ley 21.719?",
                    a: "Depende del tamaño y madurez. Una pyme con buena base puede estar lista en 6 a 8 semanas. Empresas más complejas, entre 3 y 5 meses. Te damos un plan con plazos realistas tras el diagnóstico.",
                  },
                  {
                    q: "¿Trabajan presencial o remoto?",
                    a: "Por defecto trabajamos 100% remoto, lo que nos permite ser eficientes y atender empresas en todo Chile. Si tu caso lo requiere, también hacemos sesiones presenciales en Santiago.",
                  },
                  {
                    q: "¿Y si necesito ayuda con una normativa que no veo listada?",
                    a: "Cuéntanos tu caso. Si está dentro del ámbito de cumplimiento normativo chileno y nos sentimos cómodos asesorándote, lo abordamos. Si no es nuestra especialidad, te lo decimos antes de comprometernos.",
                  },
                  {
                    q: "¿Cómo cobran sus servicios?",
                    a: "Los toolkits documentales tienen precio fijo en la tienda. Las asesorías y acompañamientos se cotizan según el alcance — preferimos honorarios cerrados por proyecto antes que hora-consultor abierta.",
                  },
                ].map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="border-b border-ink/10"
                  >
                    <AccordionTrigger className="group py-6 text-left text-base font-medium tracking-tight hover:no-underline [&>svg:last-of-type]:hidden">
                      <span className="flex items-center gap-4">
                        <span className="font-mono text-xs tabular-nums text-ink/40">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {item.q}
                      </span>
                      <Plus className="h-4 w-4 shrink-0 text-ink/60 transition-transform duration-200 group-data-[state=open]:rotate-45" />
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 pl-10 pr-4 text-sm leading-relaxed text-ink/65">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA FINAL / CONTACTO */}
        <section id="contacto" className="relative w-full overflow-hidden bg-noir text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px]"
          />
          <div className="container relative px-4 py-24 md:px-6 md:py-32">
            <div className="mx-auto max-w-4xl space-y-8 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
                Empieza hoy
              </div>
              <h2 className="text-balance text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
                Tu compliance,{" "}
                <span className="italic font-light">resuelto</span>.
              </h2>
              <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/70">
                Explora los toolkits documentales o escríbenos. En menos de 24
                horas tienes una respuesta.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                <Button size="lg" className="group bg-white text-ink hover:bg-white/90" asChild>
                  <a href={STORE_URL} target="_blank" rel="noopener noreferrer">
                    Explorar la tienda
                    <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-transparent text-white hover:bg-white hover:text-ink"
                  asChild
                >
                  <a href={mailto("Consulta general — Orbitecs")}>
                    Escríbenos
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </Button>
              </div>

              <div className="flex flex-col items-center gap-3 pt-12 text-sm text-white/65 sm:flex-row sm:justify-center sm:gap-8">
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-white">
                  <Mail className="h-4 w-4" />
                  {CONTACT_EMAIL}
                </a>
                <span className="hidden h-3 w-px bg-white/20 sm:block" />
                <a href="https://orbitecs.com" className="flex items-center gap-2 hover:text-white">
                  <Globe className="h-4 w-4" />
                  orbitecs.com
                </a>
                <span className="hidden h-3 w-px bg-white/20 sm:block" />
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-white/65 transition-colors hover:border-white hover:text-white"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-white/65 transition-colors hover:border-white hover:text-white"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center gap-4 border-t border-ink/10 py-8 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-ink">
                <Shield className="h-3 w-3 text-white" strokeWidth={2.5} />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink/55">
                © 2025 Orbitecs · Todos los derechos reservados
              </p>
            </div>
            <nav className="flex gap-5 sm:ml-auto">
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-wider text-ink/55 hover:text-ink"
              >
                Tienda
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono text-[11px] uppercase tracking-wider text-ink/55 hover:text-ink"
              >
                Contacto
              </a>
              <Link
                href="/terminos"
                className="font-mono text-[11px] uppercase tracking-wider text-ink/55 hover:text-ink"
              >
                Términos
              </Link>
              <Link
                href="/privacidad"
                className="font-mono text-[11px] uppercase tracking-wider text-ink/55 hover:text-ink"
              >
                Privacidad
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({
  num,
  kicker,
  icon: Icon,
  title,
  desc,
  bullets,
}: {
  num: string
  kicker: string
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  title: string
  desc: string
  bullets: string[]
}) {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 bg-white p-8 transition-colors hover:bg-ink hover:text-white lg:col-span-3 lg:min-h-[310px]">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55 group-hover:text-white/60">
            <Icon className="h-3.5 w-3.5" />
            {kicker} · {num}
          </div>
          <ArrowUpRight className="h-4 w-4 opacity-0 transition-all group-hover:opacity-100" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/60 group-hover:text-white/70">
          {desc}
        </p>
      </div>
      <ul className="mt-6 space-y-1.5 border-t border-ink/10 pt-4 group-hover:border-white/15">
        {bullets.map((b) => (
          <li
            key={b}
            className="flex items-center gap-2 text-xs text-ink/65 group-hover:text-white/70"
          >
            <span className="h-1 w-1 rounded-full bg-ink/40 group-hover:bg-white/50" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}

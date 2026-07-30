import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  ArrowRight,
  Check,
  ChevronRight,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Instagram,
  LockKeyhole,
  Plus,
  Users,
} from "lucide-react"
import Link from "next/link"
import CountdownTimer from "./components/CountdownTimer"
import { BrandLogo } from "./components/BrandLogo"
import { formatCLP, storeProducts } from "@/lib/store-products"

const CONTACT_EMAIL = "contacto@orbitecs.com"
const INSTAGRAM_URL = "https://www.instagram.com/orbitecs"
const mailto = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`

const NORMATIVAS = [
  ["Ley 21.719", "Datos personales"],
  ["Circular N°1 CMF", "Emisoras de tarjetas"],
  ["RAN 20-7", "Gestión de terceros"],
  ["RAN 20-8", "Gestión de incidentes"],
  ["RAN 20-9", "Continuidad operacional"],
  ["RAN 20-10", "Ciberseguridad"],
]

const FAQ = [
  {
    q: "¿Para qué tamaño de empresa están pensados los servicios?",
    a: "Trabajamos con startups, pymes y empresas medianas chilenas. Los toolkits sirven para cualquier tamaño; las asesorías y el acompañamiento se adaptan a la madurez y complejidad de cada organización.",
  },
  {
    q: "¿Qué incluye un toolkit documental?",
    a: "Cada toolkit incluye plantillas editables, una guía de implementación, un mapa de obligaciones de la normativa y soporte por correo durante 90 días. La ficha de cada producto detalla sus documentos.",
  },
  {
    q: "¿Cuál es la diferencia entre un toolkit y una asesoría?",
    a: "El toolkit entrega la base documental para implementar internamente. La asesoría incorpora apoyo experto para interpretar, adaptar y resolver dudas. Puedes tomar cada modalidad por separado o combinarlas.",
  },
  {
    q: "¿Cuánto demora un acompañamiento de Ley 21.719?",
    a: "Una pyme con una buena base puede avanzar en 6 a 8 semanas. Organizaciones más complejas suelen requerir entre 3 y 5 meses. El plazo definitivo se establece después del diagnóstico.",
  },
  {
    q: "¿Trabajan presencial o remoto?",
    a: "Trabajamos principalmente de forma remota para atender empresas en todo Chile. Cuando el proyecto lo requiere, también realizamos sesiones presenciales en Santiago.",
  },
  {
    q: "¿Qué ocurre si necesito una normativa que no aparece?",
    a: "Cuéntanos tu caso. Si está dentro del ámbito de cumplimiento normativo chileno y podemos abordarlo con responsabilidad, definiremos una alternativa. Si no es nuestra especialidad, te lo diremos antes de comprometernos.",
  },
]

export default function OrbitecLandingPage() {
  return (
    <div className="min-h-screen bg-white text-ink antialiased selection:bg-ink selection:text-white">
      <Link href="/tienda/toolkit-ley-21719" className="block bg-brand text-white">
        <div className="container flex min-h-10 items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm md:px-6">
          <span>Ley 21.719 entra en vigencia el 1 de diciembre de 2026</span>
          <ChevronRight className="h-4 w-4 shrink-0" />
        </div>
      </Link>

      <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link
            href="/"
            aria-label="Orbitecs — Inicio"
            className="flex min-h-11 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <BrandLogo priority />
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
            <Link href="#servicios" className="text-sm font-medium text-ink/65 hover:text-ink">Servicios</Link>
            <Link href="#proceso" className="text-sm font-medium text-ink/65 hover:text-ink">Proceso</Link>
            <Link href="#ley-datos" className="text-sm font-medium text-ink/65 hover:text-ink">Ley 21.719</Link>
            <Link href="#faq" className="text-sm font-medium text-ink/65 hover:text-ink">Preguntas</Link>
          </nav>
          <Button size="sm" className="bg-brand text-white hover:bg-brand-600" asChild>
            <Link href="/tienda">
              Ver toolkits
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="overflow-hidden border-b border-ink/10">
          <div className="container grid items-center gap-14 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1.05fr_.95fr] lg:py-32">
            <div>
              <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[.98] tracking-[-0.04em] sm:text-6xl lg:text-[5rem]">
                Cumplimiento que tu equipo puede entender, implementar y demostrar.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/70">
                Transformamos normativas chilenas en documentación editable, planes claros
                y acompañamiento experto. Sin jerga innecesaria ni dependencia permanente.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="bg-brand text-white hover:bg-brand-600" asChild>
                  <Link href="/tienda">
                    Explorar toolkits
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-ink bg-white text-ink hover:bg-ink hover:text-white" asChild>
                  <a href={mailto("Orientación inicial — Orbitecs")}>Necesito orientación</a>
                </Button>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink/10 pt-5 text-sm text-ink/65">
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Servicio remoto en Chile</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Respuesta en menos de 24 horas</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Documentación editable</span>
              </div>
            </div>
            <DossierPreview />
          </div>
        </section>

        <section className="border-b border-ink/10 bg-[#f7f7f5]" aria-label="Normativas cubiertas">
          <div className="container grid px-4 md:grid-cols-3 md:px-6">
            {NORMATIVAS.map(([name, detail]) => (
              <div key={name} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-4 md:border-r md:px-5 md:last:border-r-0">
                <span className="text-sm font-semibold">{name}</span>
                <span className="text-right text-xs text-ink/55">{detail}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="servicios" className="border-b border-ink/10 bg-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <h2 className="max-w-lg text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
                  Empieza con el nivel de apoyo que necesitas.
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/65">
                  Compra documentación, resuelve una duda específica o delega el proceso completo.
                </p>
              </div>
              <div className="border-y border-ink/15">
                <ServiceRow icon={FileText} title="Toolkits documentales" description="Plantillas, matrices y procedimientos editables para implementar internamente." action="Ver tienda y precios" href="/tienda" tone="brand" />
                <ServiceRow icon={FileCheck2} title="Asesoría especializada" description="Sesiones enfocadas para interpretar exigencias, revisar brechas y adaptar documentos." action="Consultar una asesoría" href={mailto("Asesoría especializada — Orbitecs")} />
                <ServiceRow icon={Users} title="Acompañamiento de implementación" description="Diagnóstico, plan de trabajo y seguimiento hasta dejar responsabilidades y evidencia en marcha." action="Conversar sobre un proyecto" href={mailto("Acompañamiento de implementación — Orbitecs")} />
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-[#f7f7f5]">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div className="relative min-h-[430px] overflow-hidden bg-ink p-8 text-white sm:p-10">
                <div aria-hidden className="absolute inset-0 opacity-10 [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:32px_32px]" />
                <div className="relative mx-auto max-w-sm rotate-[-1.5deg] bg-white p-6 text-ink shadow-[0_24px_65px_-25px_rgba(0,0,0,.8)]">
                  <div className="flex items-center justify-between border-b border-ink/15 pb-4">
                    <BrandLogo variant="isotipo" decorative className="w-5" />
                    <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-ink/45">Evidencia de cumplimiento</span>
                  </div>
                  <h3 className="mt-7 text-2xl font-semibold tracking-[-.025em]">Del requisito a la acción</h3>
                  <div className="mt-6 space-y-4">
                    {["Obligación identificada", "Responsable asignado", "Control documentado", "Evidencia disponible"].map((item, index) => (
                      <div key={item} className="grid grid-cols-[28px_1fr_auto] items-center gap-3 border-b border-ink/10 pb-3 text-sm">
                        <span className="font-mono text-xs text-ink/35">{String(index + 1).padStart(2, "0")}</span>
                        <span>{item}</span>
                        <Check className="h-4 w-4 text-brand" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
                  No entregamos documentos para archivar. Entregamos una forma de avanzar.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">
                  Cada recomendación conecta una obligación con responsables, plazos, controles
                  y evidencia. Tu equipo entiende qué debe hacer y conserva autonomía para mantenerlo.
                </p>
                <dl className="mt-9 divide-y divide-ink/10 border-y border-ink/15">
                  <Outcome term="Claridad" detail="Lenguaje directo, decisiones visibles y alcance definido." />
                  <Outcome term="Aplicación" detail="Material editable para ajustar a la realidad de tu empresa." />
                  <Outcome term="Continuidad" detail="Soporte y acompañamiento sin convertirnos en una dependencia." />
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="proceso" className="border-b border-ink/10 bg-ink text-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Un proceso que deja decisiones, no misterio.</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/65">El alcance cambia según el servicio; la lógica se mantiene simple.</p>
              </div>
              <ol className="divide-y divide-white/15 border-y border-white/20">
                <ProcessStep number="01" title="Entendemos el contexto" text="Normativa, nivel de avance, equipo, plazos y riesgos reales." />
                <ProcessStep number="02" title="Definimos el camino" text="Toolkit, asesoría o acompañamiento con alcance y entregables claros." />
                <ProcessStep number="03" title="Implementamos y transferimos" text="Trabajamos con tu equipo y dejamos criterios para sostener lo construido." />
              </ol>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-white">
          <div className="container px-4 py-20 md:px-6 md:py-28">
            <div className="flex flex-col gap-6 border-b border-ink/15 pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Documentación lista para adaptar.</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/65">Precios transparentes, contenido detallado y pago seguro en pesos chilenos.</p>
              </div>
              <Link href="/tienda" className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">
                Ver todos los toolkits<ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="divide-y divide-ink/10">
              {storeProducts.map((product) => (
                <Link key={product.id} href={`/tienda/${product.id}`} className="group grid gap-4 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.1em] text-brand">{product.category}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-.02em] group-hover:text-brand">{product.name}</h3>
                    <p className="mt-1 text-sm text-ink/60">{product.decisionLabel}</p>
                  </div>
                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="text-right">
                      <p className="font-semibold">{formatCLP(product.price)}</p>
                      <p className="text-xs text-ink/50">CLP · pago único</p>
                    </div>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="ley-datos" className="border-b border-ink/10 bg-brand-50">
          <div className="container grid gap-12 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Ley 21.719: el plazo ya está corriendo.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
                La nueva Ley de Protección de Datos Personales entra en vigencia el 1 de diciembre de 2026.
                Puedes preparar la documentación internamente o trabajar la implementación con nuestro equipo.
              </p>
              <CountdownTimer />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="bg-brand text-white hover:bg-brand-600" asChild>
                  <Link href="/tienda/toolkit-ley-21719">Revisar toolkit Ley 21.719<ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-ink bg-transparent text-ink hover:bg-ink hover:text-white" asChild>
                  <a href={mailto("Asesoría Ley 21.719 — Orbitecs")}>Consultar acompañamiento</a>
                </Button>
              </div>
            </div>
            <div className="bg-white p-7 shadow-[0_22px_55px_-30px_rgba(26,26,46,.35)]">
              <h3 className="text-2xl font-semibold tracking-[-.025em]">Dos caminos posibles</h3>
              <div className="mt-6 divide-y divide-ink/10 border-y border-ink/15">
                <PathOption title="Implementación interna" text="Recibes plantillas, matrices y guía para que tu equipo adapte y ejecute." action="Ver contenido y precio" href="/tienda/toolkit-ley-21719" />
                <PathOption title="Implementación acompañada" text="Diagnosticamos brechas, priorizamos y trabajamos contigo hasta dejar el programa en marcha." action="Solicitar orientación" href={mailto("Implementación acompañada Ley 21.719")} />
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="border-b border-ink/10 bg-white">
          <div className="container grid gap-12 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[.65fr_1.35fr]">
            <div>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Preguntas antes de avanzar.</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-ink/65">
                Si tu caso no aparece aquí,{" "}
                <a href={mailto("Consulta general — Orbitecs")} className="font-medium text-brand underline-offset-4 hover:underline">escríbenos</a>.
              </p>
            </div>
            <Accordion type="single" collapsible>
              {FAQ.map((item, index) => (
                <AccordionItem key={item.q} value={`faq-${index}`} className="border-ink/10">
                  <AccordionTrigger className="group min-h-16 text-left text-base font-semibold hover:no-underline [&>svg:last-of-type]:hidden">
                    <span>{item.q}</span>
                    <Plus className="h-4 w-4 shrink-0 transition-transform group-data-[state=open]:rotate-45" />
                  </AccordionTrigger>
                  <AccordionContent className="max-w-3xl pb-6 pr-8 text-sm leading-relaxed text-ink/70">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="contacto" className="bg-ink text-white">
          <div className="container grid gap-10 px-4 py-20 md:px-6 md:py-28 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-4xl text-balance text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
                El siguiente paso puede ser un documento o una conversación.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">Explora los toolkits o cuéntanos tu contexto. Te responderemos en menos de 24 horas.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button size="lg" className="bg-white text-ink hover:bg-white/90" asChild><Link href="/tienda">Explorar la tienda</Link></Button>
              <Button variant="outline" size="lg" className="border-white/30 bg-transparent text-white hover:bg-white hover:text-ink" asChild>
                <a href={mailto("Consulta general — Orbitecs")}>Escribir a Orbitecs</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 bg-white">
        <div className="container flex flex-col gap-6 px-4 py-8 md:flex-row md:items-center md:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo className="w-[120px]" />
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-ink/60 md:ml-auto">
            <Link href="/tienda" className="hover:text-ink">Tienda</Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-ink">Contacto</a>
            <Link href="/terminos" className="hover:text-ink">Términos</Link>
            <Link href="/privacidad" className="hover:text-ink">Privacidad</Link>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Orbitecs" className="hover:text-ink">
              <Instagram className="h-4 w-4" />
            </a>
          </nav>
          <p className="text-xs text-ink/45">© 2026 Orbitecs</p>
        </div>
      </footer>
    </div>
  )
}

function DossierPreview() {
  return (
    <div className="relative min-h-[500px] overflow-hidden bg-ink p-6 sm:p-9">
      <div aria-hidden className="absolute inset-0 opacity-10 [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="relative ml-auto max-w-md rotate-[1.2deg] bg-white p-6 shadow-[0_28px_75px_-28px_rgba(0,0,0,.85)] sm:p-8">
        <div className="flex items-center justify-between border-b border-ink/15 pb-4">
          <BrandLogo className="w-[104px]" />
          <span className="font-mono text-[10px] text-ink/40">DOSSIER / CL</span>
        </div>
        <h2 className="mt-8 text-3xl font-semibold leading-tight tracking-[-.03em]">Mapa de cumplimiento normativo</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/60">Obligaciones conectadas con responsables, controles y evidencia.</p>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/15">
          {NORMATIVAS.slice(0, 4).map(([name, detail], index) => (
            <div key={name} className="grid grid-cols-[28px_1fr_auto] items-center gap-3 py-3">
              <span className="font-mono text-[10px] text-ink/35">{String(index + 1).padStart(2, "0")}</span>
              <div><p className="text-sm font-semibold">{name}</p><p className="mt-0.5 text-[11px] text-ink/50">{detail}</p></div>
              <FileSpreadsheet className="h-4 w-4 text-brand" />
            </div>
          ))}
        </div>
        <div className="mt-7 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[.1em] text-ink/40">
          <span>Editable</span><span>Implementable</span><span>Verificable</span>
        </div>
      </div>
    </div>
  )
}

function ServiceRow({ icon: Icon, title, description, action, href, tone }: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  action: string
  href: string
  tone?: "brand"
}) {
  const actionContent = <>{action}<ArrowRight className="h-4 w-4" /></>
  return (
    <div className={`grid gap-5 py-7 sm:grid-cols-[44px_1fr_auto] sm:items-center ${tone === "brand" ? "text-brand" : ""}`}>
      <Icon className="h-6 w-6" />
      <div>
        <h3 className="text-xl font-semibold tracking-[-.02em]">{title}</h3>
        <p className={`mt-2 max-w-xl text-sm leading-relaxed ${tone === "brand" ? "text-brand-700" : "text-ink/65"}`}>{description}</p>
      </div>
      {href.startsWith("/") ? (
        <Link href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">{actionContent}</Link>
      ) : (
        <a href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">{actionContent}</a>
      )}
    </div>
  )
}

function Outcome({ term, detail }: { term: string; detail: string }) {
  return <div className="grid gap-2 py-5 sm:grid-cols-[130px_1fr]"><dt className="font-semibold">{term}</dt><dd className="text-sm leading-relaxed text-ink/65">{detail}</dd></div>
}

function ProcessStep({ number, title, text }: { number: string; title: string; text: string }) {
  return <li className="grid gap-4 py-7 sm:grid-cols-[48px_1fr]"><span className="font-mono text-sm text-white/40">{number}</span><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">{text}</p></div></li>
}

function PathOption({ title, text, action, href }: { title: string; text: string; action: string; href: string }) {
  const content = <><div><h4 className="font-semibold">{title}</h4><p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p></div><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">{action}<ArrowRight className="h-4 w-4" /></span></>
  return href.startsWith("/") ? <Link href={href} className="block py-6">{content}</Link> : <a href={href} className="block py-6">{content}</a>
}

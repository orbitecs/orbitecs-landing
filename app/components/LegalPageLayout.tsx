import { ArrowLeft, ArrowUpRight, Instagram, Mail } from "lucide-react"
import Link from "next/link"
import { BrandLogo } from "./BrandLogo"

const CONTACT_EMAIL = "contacto@orbitecs.com"
const INSTAGRAM_URL = "https://www.instagram.com/orbitecs"

type LegalNavigationItem = {
  href: string
  label: string
}

export function LegalPageLayout({
  eyebrow,
  title,
  lastUpdated,
  navigation,
  contactTitle = "¿Necesitas aclarar una condición?",
  contactText = "Escríbenos antes de comprar. Te ayudamos a entender el alcance de la licencia, el soporte y las condiciones de descarga.",
  contactSubject = "Consulta sobre términos y condiciones",
  children,
}: {
  eyebrow: string
  title: string
  lastUpdated: string
  navigation?: LegalNavigationItem[]
  contactTitle?: string
  contactText?: string
  contactSubject?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f7f5] text-ink antialiased selection:bg-ink selection:text-white">
      <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-white">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link
            href="/"
            aria-label="Orbitecs — Inicio"
            className="flex min-h-11 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <BrandLogo priority />
          </Link>

          <Link
            href="/tienda"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-ink/70 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a la tienda
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <article className="container px-4 py-14 md:px-6 md:py-20">
          <header className="max-w-4xl border-b border-ink/15 pb-10">
            <p className="text-sm font-medium text-brand">{eyebrow}</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
              {title}
            </h1>
            <p className="mt-5 text-sm text-ink/60">
              Última actualización: <time>{lastUpdated}</time>
            </p>
          </header>

          <div
            className={
              navigation
                ? "grid gap-12 pt-10 lg:grid-cols-[240px_minmax(0,720px)] lg:gap-16"
                : "max-w-3xl pt-10"
            }
          >
            {navigation && (
              <aside className="lg:sticky lg:top-24 lg:h-fit">
                <p className="text-sm font-semibold">En esta página</p>
                <nav className="mt-4 border-y border-ink/15" aria-label="Índice de la página">
                  {navigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="flex min-h-11 items-center border-b border-ink/10 py-2 text-sm leading-tight text-ink/65 transition-colors last:border-b-0 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </aside>
            )}

            <div className="legal-content min-w-0 space-y-12">{children}</div>
          </div>

          <footer className="mt-16 max-w-[976px] border-t border-ink/15 pt-8">
            <div className="flex flex-col gap-5 bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 className="text-xl font-semibold">{contactTitle}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
                  {contactText}
                </p>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(contactSubject)}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-4 w-4" />
                Contactar
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </footer>
        </article>
      </main>

      <footer className="w-full border-t border-ink/10 bg-white">
        <div className="container flex flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center md:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo variant="isotipo" decorative className="w-7" />
            <p className="text-xs text-ink/60">© 2026 Orbitecs</p>
          </div>
          <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-ink/60 sm:ml-auto">
            <Link href="/tienda" className="hover:text-ink">Tienda</Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-ink">Contacto</a>
            <Link href="/terminos" className="hover:text-ink">Términos</Link>
            <Link href="/privacidad" className="hover:text-ink">Privacidad</Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Orbitecs"
              className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-ink"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string
  num?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-ink/15 pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-balance text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-7 text-ink/75">{children}</div>
    </section>
  )
}

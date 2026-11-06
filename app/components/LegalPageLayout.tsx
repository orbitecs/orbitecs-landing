import { ArrowLeft, Instagram } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const CONTACT_EMAIL = "contacto@orbitecs.com"
const INSTAGRAM_URL = "https://www.instagram.com/orbitecs"

export function LegalPageLayout({
  eyebrow,
  title,
  lastUpdated,
  children,
}: {
  eyebrow: string
  title: string
  lastUpdated: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-ink antialiased selection:bg-ink selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 md:px-6">
          <Link href="/" aria-label="Orbitecs, inicio" className="flex items-center">
            <Image
              src="/brand/orbitecs-logo.png"
              alt="Orbitecs"
              width={1657}
              height={488}
              style={{ width: 200, height: "auto" }}
              priority
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al inicio
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <article className="container max-w-3xl px-4 py-16 md:px-6 md:py-24">
          {/* Page header */}
          <header className="space-y-4 border-b border-ink/10 pb-10">
            <div className="inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
              <span className="h-px w-8 bg-ink/30" />
              {eyebrow}
            </div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink/55">
              Última actualización · {lastUpdated}
            </p>
          </header>

          {/* Content */}
          <div className="legal-content space-y-10 pt-10">
            {children}
          </div>

          {/* Footer note */}
          <footer className="mt-16 rounded-2xl border border-ink/15 bg-ink/[0.02] p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
              ¿Tienes dudas?
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Escríbenos a{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-ink underline underline-offset-4 hover:text-brand"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              para conversar sobre tu consulta.
            </p>
          </footer>
        </article>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-ink/10 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center gap-6 py-8 lg:flex-row">
            <div className="flex flex-col items-center gap-3 lg:items-start">
              <Link href="/" aria-label="Orbitecs, inicio">
                <Image
                  src="/brand/orbitecs-logo.png"
                  alt="Orbitecs"
                  width={1657}
                  height={488}
                  style={{ width: 200, height: "auto" }}
                />
              </Link>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink/55">
                © 2026 Orbitecs · Todos los derechos reservados
              </p>
            </div>
            <nav className="flex flex-wrap justify-center gap-5 lg:ml-auto">
              <Link
                href="/#servicios"
                className="font-mono text-[11px] uppercase tracking-wider text-ink/55 hover:text-ink"
              >
                Soluciones
              </Link>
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
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-ink/55 hover:text-ink"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}

export function LegalSection({
  num,
  title,
  children,
}: {
  num?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4">
      <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
        {num && (
          <span className="font-mono text-sm tabular-nums text-ink/40">
            {num}
          </span>
        )}
        {title}
      </h2>
      <div className="space-y-3 text-base leading-relaxed text-ink/75">
        {children}
      </div>
    </section>
  )
}

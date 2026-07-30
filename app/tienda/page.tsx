import Link from "next/link"
import {
  ArrowRight,
  ChevronLeft,
  FileCheck2,
  FileText,
  Headphones,
  LockKeyhole,
} from "lucide-react"
import { BrandLogo } from "@/app/components/BrandLogo"
import { formatCLP, storeProducts } from "@/lib/store-products"
import { ProductSystemPreview } from "./ProductSystemPreview"
import AddToCartButton from "./AddToCartButton"
import CartLink from "./CartLink"

export const metadata = {
  title: "Tienda de toolkits | Orbitecs",
  description: "Toolkits documentales para cumplimiento normativo en Chile.",
}

const CONTACT_EMAIL = "contacto@orbitecs.com"

export default function StorePage() {
  return (
    <main className="min-h-screen bg-[#f7f7f5] text-ink">
      <header className="border-b border-ink/10 bg-white">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link
            href="/"
            aria-label="Orbitecs — Inicio"
            className="flex min-h-11 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <BrandLogo priority />
          </Link>
          <div className="flex items-center gap-1 sm:gap-3">
            <Link href="/" className="flex min-h-11 items-center gap-1 text-sm text-ink/70 hover:text-ink">
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Volver al sitio</span>
            </Link>
            <CartLink />
          </div>
        </div>
      </header>

      <section className="border-b border-ink/10 bg-white">
        <div className="container grid gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
              Elige la documentación que tu cumplimiento necesita ahora.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              Toolkits editables para convertir una exigencia normativa en políticas,
              responsables, controles y evidencia que tu equipo puede implementar.
            </p>
          </div>
          <div className="border-t border-ink/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-sm font-semibold">¿No sabes cuál corresponde?</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Cuéntanos qué normativa debes abordar y te orientamos antes de comprar.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Ayuda para elegir un toolkit")}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              Hablar con un especialista
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-ink text-white" aria-label="Condiciones de compra">
        <div className="container grid gap-px bg-white/15 md:grid-cols-4">
          <TrustItem icon={FileText} title="Archivos editables" text="Listos para adaptar internamente" />
          <TrustItem icon={FileCheck2} title="Licencia interna" text="Para la organización compradora" />
          <TrustItem icon={Headphones} title="Soporte incluido" text="Aclaraciones durante 90 días" />
          <TrustItem icon={LockKeyhole} title="Pago en CLP" text="Procesado por Mercado Pago" />
        </div>
      </section>

      <section className="container px-4 py-14 md:px-6 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <div className="lg:sticky lg:top-6 lg:h-fit">
            <h2 className="text-2xl font-semibold tracking-tight">Empieza por tu necesidad</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              No necesitas conocer el código normativo para encontrar el punto de partida.
            </p>
            <nav className="mt-6 border-y border-ink/15" aria-label="Elegir toolkit por necesidad">
              {storeProducts.map((product) => (
                <a
                  key={product.id}
                  href={`#${product.id}`}
                  className="group flex min-h-14 items-center justify-between gap-3 border-b border-ink/10 py-3 text-sm last:border-b-0 hover:text-brand"
                >
                  <span>{product.decisionLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            {storeProducts.map((product) => (
              <article
                id={product.id}
                key={product.id}
                className="scroll-mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-white"
              >
                <div className="grid lg:grid-cols-[.78fr_1.22fr]">
                  <ProductSystemPreview product={product} compact />
                  <div className="flex flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                        {product.category}
                      </span>
                      <p className="text-right">
                        <span className="block text-2xl font-semibold">{formatCLP(product.price)}</span>
                        <span className="text-xs text-ink/55">CLP · pago único</span>
                      </p>
                    </div>
                    <h3 className="mt-6 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.025em] sm:text-3xl">
                      {product.name}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                      {product.description}
                    </p>

                    <div className="mt-6 border-y border-ink/10 py-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink/50">
                        Ideal para
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/75">{product.idealFor}</p>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-ink/60">
                        {product.documentCount} · {product.formats}
                      </p>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Link
                          href={`/tienda/${product.id}`}
                          className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-ink/15 px-4 py-3 text-sm font-semibold hover:border-ink/35"
                        >
                          Ver detalle
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <AddToCartButton productId={product.id} compact />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white">
        <div className="container grid gap-10 px-4 py-14 md:grid-cols-[1fr_1.3fr] md:px-6 md:py-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">
              Antes de comprar, todo claro.
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-ink/65">
              La compra entrega una licencia de uso interno. Revisa las condiciones completas
              antes de iniciar el pago.
            </p>
            <Link href="/terminos" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">
              Ver términos y condiciones
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <CommercialTerm term="Uso" detail="Adaptación y personalización para uso interno de la organización compradora." />
            <CommercialTerm term="Actualizaciones" detail="Gratuitas durante 12 meses, salvo que la ficha indique una condición diferente." />
            <CommercialTerm term="Soporte" detail="Asistencia técnica y aclaraciones de uso; no incluye consultoría ni personalización." />
            <CommercialTerm term="Reembolsos" detail="No aplican después de ejecutar la descarga, salvo casos evaluados individualmente." />
          </dl>
        </div>
      </section>
    </main>
  )
}

function TrustItem({ icon: Icon, title, text }: { icon: React.ComponentType<{ className?: string }>; title: string; text: string }) {
  return (
    <div className="flex gap-3 bg-ink px-5 py-5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-white/70" />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-0.5 text-xs text-white/60">{text}</p>
      </div>
    </div>
  )
}

function CommercialTerm({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="border-t border-ink/15 pt-4">
      <dt className="font-semibold">{term}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-ink/65">{detail}</dd>
    </div>
  )
}

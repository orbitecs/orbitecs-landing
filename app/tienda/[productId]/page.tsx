import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Clock3,
  Download,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Headphones,
  LockKeyhole,
  ZoomIn,
} from "lucide-react"
import { BrandLogo } from "@/app/components/BrandLogo"
import AddToCartButton from "../AddToCartButton"
import CartLink from "../CartLink"
import { ProductSystemPreview } from "../ProductSystemPreview"
import { formatCLP, getStoreProduct, storeProducts } from "@/lib/store-products"

type ProductPageProps = { params: { productId: string } }

export function generateStaticParams() {
  return storeProducts.map((product) => ({ productId: product.id }))
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getStoreProduct(params.productId)
  if (!product) return {}

  return {
    title: `${product.shortName} | Tienda Orbitecs`,
    description: product.description,
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getStoreProduct(params.productId)
  if (!product) notFound()
  const relatedProducts = storeProducts.filter((item) => item.id !== product.id)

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
            <Link href="/tienda" className="flex min-h-11 items-center gap-1 text-sm text-ink/70 hover:text-ink">
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Todos los toolkits</span>
            </Link>
            <CartLink />
          </div>
        </div>
      </header>

      <section className="border-b border-ink/10 bg-white">
        <div className="container grid items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="font-semibold text-brand">{product.category}</span>
              <span className="h-1 w-1 rounded-full bg-ink/25" />
              <span className="text-ink/55">Toolkit documental</span>
            </div>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              {product.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              {product.description}
            </p>
            <div className="mt-8 border-y border-ink/15 py-5">
              <p className="text-sm font-semibold">Resultado esperado</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/65">{product.outcome}</p>
            </div>
          </div>
          <ProductSystemPreview product={product} />
        </div>
      </section>

      <section className="border-b border-ink/10 bg-ink text-white" aria-label="Características del toolkit">
        <div className="container grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          <TrustItem icon={FileText} title={product.documentCount} text={product.formats} />
          <TrustItem icon={Download} title="Acceso digital" text="Después de confirmar el pago" />
          <TrustItem icon={Headphones} title="Soporte incluido" text="Aclaraciones durante 90 días" />
          <TrustItem icon={FileCheck2} title="Licencia interna" text="Para la organización compradora" />
        </div>
      </section>

      <section className="container grid gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div>
          <div className="grid gap-8 border-b border-ink/15 pb-12 md:grid-cols-2">
            <InfoBlock title="¿Para quién es?" text={product.idealFor} />
            <InfoBlock
              title="¿Cómo se utiliza?"
              text="Descarga los archivos, adapta responsables, plazos y criterios a tu realidad, y utiliza la guía como secuencia de implementación."
            />
          </div>

          <div className="pt-14">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Lo que encontrarás dentro
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink/65">
              La documentación está agrupada por etapa para que el equipo pueda trabajar
              en una secuencia clara, sin mezclar diagnóstico, implementación y seguimiento.
            </p>

            <div className="mt-9 divide-y divide-ink/10 border-y border-ink/15">
              {product.documentGroups.map((group) => (
                <article key={group.title} className="grid gap-5 py-7 md:grid-cols-[220px_1fr]">
                  <div className="flex items-start gap-3">
                    <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                  </div>
                  <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink/70">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <section className="pt-14" aria-labelledby="muestra-documental">
            <div className="border-b border-ink/15 pb-6">
              <h2 id="muestra-documental" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Revisa documentos reales
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/65">
                Estas capturas pertenecen al toolkit. Ábrelas para revisar el formato
                y nivel de detalle antes de comprar.
              </p>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {product.previewImages.map((preview) => (
                <a
                  key={preview.src}
                  href={preview.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <div className="relative aspect-[.71] overflow-hidden border border-ink/10 bg-ink/5">
                    <Image
                      src={preview.src}
                      alt={preview.alt}
                      fill
                      sizes="(max-width: 639px) calc(100vw - 56px), (max-width: 1023px) 30vw, 210px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex min-h-16 items-start justify-between gap-3 pt-3">
                    <p className="text-xs leading-5 text-ink/70">{preview.alt}</p>
                    <ZoomIn className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </section>

          <div className="mt-14 bg-white p-7 sm:p-9">
            <h2 className="text-2xl font-semibold tracking-[-0.025em]">Qué ocurre después de comprar</h2>
            <ol className="mt-7 divide-y divide-ink/10 border-y border-ink/15">
              <DeliveryStep number="01" title="Mercado Pago procesa la operación" text="La descarga se habilita únicamente cuando el pago aparece como aprobado." />
              <DeliveryStep number="02" title="Accedes al material digital" text="La página de confirmación presenta el enlace correspondiente al toolkit adquirido." />
              <DeliveryStep number="03" title="Tu equipo adapta e implementa" text="Cuentas con 90 días de soporte para aclaraciones técnicas y de uso." />
            </ol>
          </div>
        </div>

        <aside id="comprar" className="order-first h-fit scroll-mt-6 bg-white p-6 shadow-[0_22px_55px_-30px_rgba(26,26,46,.35)] lg:order-none lg:sticky lg:top-6">
          <p className="text-sm text-ink/55">Pago único</p>
          <p className="mt-1 text-4xl font-semibold tracking-[-0.03em]">{formatCLP(product.price)}</p>
          <p className="mt-1 text-xs text-ink/50">CLP · sin suscripción</p>
          <p className="mt-4 border-y border-ink/10 py-3 text-sm leading-6 text-ink/70">
            Producto 100% digital. Descarga de archivos editables; no incluye envío físico.
          </p>

          <ul className="mb-6 space-y-3 border-b border-ink/10 py-5">
            {product.contents.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>

          <AddToCartButton productId={product.id} />

          <div className="mt-5 space-y-3 text-xs leading-relaxed text-ink/55">
            <p className="flex items-start gap-2">
              <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Pago seguro procesado por Mercado Pago.
            </p>
            <p>
              Licencia de uso interno. Actualizaciones gratuitas durante 12 meses,
              salvo que la ficha indique una condición diferente.
            </p>
            <p>
              No se admiten reembolsos después de ejecutar la descarga, salvo casos
              evaluados individualmente.
            </p>
          </div>
          <Link href="/terminos" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:underline">
            Revisar términos completos
          </Link>
        </aside>
      </section>

      <section className="border-y border-ink/10 bg-white">
        <div className="container grid gap-8 px-4 py-14 md:grid-cols-[.8fr_1.2fr] md:px-6 md:py-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">¿Necesitas ayuda para implementarlo?</h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink/65">
              El toolkit está diseñado para trabajo interno. Si necesitas diagnóstico,
              adaptación o acompañamiento, podemos cotizarlo como servicio separado.
            </p>
          </div>
          <div className="flex items-end md:justify-end">
            <a
              href={`mailto:contacto@orbitecs.com?subject=${encodeURIComponent(`Acompañamiento para ${product.shortName}`)}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-ink px-5 py-3 text-sm font-semibold hover:bg-ink hover:text-white"
            >
              Consultar acompañamiento
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="container px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-col gap-4 border-b border-ink/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">Otros toolkits</h2>
          <Link href="/tienda" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">
            Comparar todos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="divide-y divide-ink/10">
          {relatedProducts.map((item) => (
            <Link
              key={item.id}
              href={`/tienda/${item.id}`}
              className="group grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div>
                <p className="font-semibold group-hover:text-brand">{item.name}</p>
                <p className="mt-1 text-sm text-ink/55">{item.decisionLabel}</p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="text-sm font-semibold">{formatCLP(item.price)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function TrustItem({ icon: Icon, title, text }: { icon: React.ComponentType<{ className?: string }>; title: string; text: string }) {
  return (
    <div className="flex gap-3 bg-ink px-5 py-5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-white/70" />
      <div><p className="text-sm font-semibold">{title}</p><p className="mt-0.5 text-xs text-white/60">{text}</p></div>
    </div>
  )
}

function InfoBlock({ title, text }: { title: string; text: string }) {
  return (
    <article className="border-t border-ink/15 pt-5">
      <h2 className="text-2xl font-semibold tracking-[-0.025em]">{title}</h2>
      <p className="mt-3 leading-relaxed text-ink/70">{text}</p>
    </article>
  )
}

function DeliveryStep({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <li className="grid gap-3 py-5 sm:grid-cols-[42px_1fr]">
      <span className="font-mono text-xs text-ink/35">{number}</span>
      <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-ink/65">{text}</p></div>
    </li>
  )
}

import type { Metadata } from "next"
import { Check, Download, FilePenLine, Headphones, ShieldCheck } from "lucide-react"
import { LegalPageLayout, LegalSection } from "../components/LegalPageLayout"

export const metadata: Metadata = {
  title: "Términos y Condiciones · Orbitecs",
  description:
    "Términos y condiciones de compra, descarga y uso de los toolkits documentales y servicios de asesoría de Orbitecs.",
}

const sections = [
  { href: "#alcance", label: "Resumen de la compra" },
  { href: "#licencia", label: "Licencia y uso" },
  { href: "#soporte", label: "Soporte y actualizaciones" },
  { href: "#asesorias", label: "Asesorías" },
  { href: "#pagos", label: "Pagos y reembolsos" },
  { href: "#propiedad", label: "Propiedad intelectual" },
  { href: "#responsabilidad", label: "Responsabilidad" },
  { href: "#jurisdiccion", label: "Ley aplicable" },
]

export default function TerminosPage() {
  return (
    <LegalPageLayout
      eyebrow="Condiciones de compra y uso"
      title="Términos y Condiciones"
      lastUpdated="6 de mayo de 2026"
      navigation={sections}
    >
      <section id="alcance" className="scroll-mt-28">
        <p className="text-lg leading-8 text-ink/75">
          Este sitio es operado por <strong className="text-ink">Orbitecs</strong>.
          Al comprar o descargar un toolkit, o contratar un servicio de asesoría,
          aceptas estas condiciones.
        </p>

        <div className="mt-8 grid border-y border-ink/15 sm:grid-cols-2">
          <SummaryItem
            icon={FilePenLine}
            title="Uso interno"
            text="Puedes adaptar los documentos para tu organización."
          />
          <SummaryItem
            icon={ShieldCheck}
            title="Licencia intransferible"
            text="No permite reventa, redistribución ni publicación."
          />
          <SummaryItem
            icon={Headphones}
            title="Soporte acotado"
            text="Incluye asistencia técnica y aclaraciones de uso."
          />
          <SummaryItem
            icon={Download}
            title="Producto digital"
            text="La descarga ejecutada limita el derecho a reembolso."
          />
        </div>
      </section>

      <LegalSection id="licencia" title="Licencia y uso de los toolkits documentales">
        <ul className="space-y-3">
          <LegalItem>
            Quien adquiera un toolkit podrá utilizarlo dentro de su propia empresa
            o proyectos, incluyendo adaptarlo y personalizarlo para uso interno.
          </LegalItem>
          <LegalItem>
            Los toolkits no podrán ser revendidos, redistribuidos ni compartidos
            con terceros, tanto en su forma original como modificada.
          </LegalItem>
          <LegalItem>
            No podrán empaquetarse en otro producto comercial, publicarse de forma
            pública ni entregarse como descarga gratuita.
          </LegalItem>
          <LegalItem>
            La licencia es intransferible y se otorga exclusivamente al individuo
            u organización que realiza la compra.
          </LegalItem>
          <LegalItem>
            Orbitecs podrá retirar el soporte en casos de comportamiento
            inapropiado o abusivo.
          </LegalItem>
        </ul>
      </LegalSection>

      <LegalSection id="soporte" title="Soporte y actualizaciones">
        <ul className="space-y-3">
          <LegalItem>
            El soporte se limita a asistencia técnica y aclaraciones sobre el uso
            del toolkit.
          </LegalItem>
          <LegalItem>
            No incluye personalización, consultoría ni garantía de resultados en
            auditorías, salvo que la ficha del producto lo indique expresamente.
          </LegalItem>
          <LegalItem>
            Salvo que se indique lo contrario al comprar, las actualizaciones son
            gratuitas durante 12 meses desde la fecha de compra.
          </LegalItem>
        </ul>
      </LegalSection>

      <LegalSection id="asesorias" title="Asesorías y acompañamiento">
        <ul className="space-y-3">
          <LegalItem>
            Los servicios especializados se cotizan por proyecto y se rigen por
            la propuesta comercial aceptada al inicio del servicio.
          </LegalItem>
          <LegalItem>
            Las recomendaciones se basan en la información proporcionada por el
            cliente y en la normativa vigente al momento del servicio.
          </LegalItem>
          <LegalItem>
            Orbitecs no garantiza resultados específicos en auditorías o
            fiscalizaciones. El cumplimiento final depende de la implementación
            efectiva realizada por el cliente.
          </LegalItem>
        </ul>
      </LegalSection>

      <LegalSection id="pagos" title="Pagos y reembolsos">
        <ul className="space-y-3">
          <LegalItem>
            Los pagos se procesan en pesos chilenos (CLP) mediante plataformas de
            pago seguras.
          </LegalItem>
          <LegalItem>
            Por la naturaleza digital de los toolkits, no se admiten reembolsos
            una vez ejecutada la descarga, salvo casos puntuales evaluados
            individualmente.
          </LegalItem>
          <LegalItem>
            En servicios de asesoría, las condiciones de cancelación y reembolso
            se especifican en la propuesta comercial correspondiente.
          </LegalItem>
        </ul>
      </LegalSection>

      <LegalSection id="propiedad" title="Propiedad intelectual">
        <ul className="space-y-3">
          <LegalItem>
            Los toolkits, plantillas, marcos metodológicos y contenidos publicados
            por Orbitecs son propiedad intelectual de Orbitecs.
          </LegalItem>
          <LegalItem>
            La compra concede una licencia de uso interno y no implica la cesión
            de derechos de propiedad intelectual.
          </LegalItem>
        </ul>
      </LegalSection>

      <LegalSection id="responsabilidad" title="Limitación de responsabilidad">
        <ul className="space-y-3">
          <LegalItem>
            Orbitecs no será responsable por daños indirectos, lucro cesante,
            pérdida de datos o sanciones derivadas de una implementación
            inadecuada de los toolkits o las asesorías.
          </LegalItem>
          <LegalItem>
            La responsabilidad máxima de Orbitecs frente a cualquier reclamo se
            limita al monto efectivamente pagado por el producto o servicio en
            cuestión.
          </LegalItem>
        </ul>
      </LegalSection>

      <LegalSection id="jurisdiccion" title="Ley aplicable y jurisdicción">
        <ul className="space-y-3">
          <LegalItem>
            Estos términos se rigen por las leyes de la República de Chile.
          </LegalItem>
          <LegalItem>
            Cualquier controversia derivada del uso de los productos o servicios
            de Orbitecs se someterá a los tribunales ordinarios de Santiago de
            Chile.
          </LegalItem>
        </ul>
      </LegalSection>

      <p className="border-y border-ink/15 py-6 text-sm leading-6 text-ink/65">
        Al adquirir o descargar cualquiera de nuestros productos, reconoces haber
        leído, comprendido y aceptado estos términos.
      </p>
    </LegalPageLayout>
  )
}

function SummaryItem({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  text: string
}) {
  return (
    <div className="flex gap-3 border-b border-ink/10 py-5 last:border-b-0 sm:px-5 sm:first:border-r sm:[&:nth-child(3)]:border-r sm:[&:nth-child(n+3)]:border-b-0">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
      <div>
        <h2 className="text-sm font-semibold">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-ink/65">{text}</p>
      </div>
    </div>
  )
}

function LegalItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[20px_1fr] gap-2">
      <Check className="mt-1.5 h-4 w-4 text-brand" aria-hidden="true" />
      <span>{children}</span>
    </li>
  )
}

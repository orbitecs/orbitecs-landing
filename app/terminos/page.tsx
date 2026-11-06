import type { Metadata } from "next"
import { LegalPageLayout, LegalSection } from "../components/LegalPageLayout"

export const metadata: Metadata = {
  title: "Términos y Condiciones · Orbitecs",
  description:
    "Términos y condiciones de los servicios de desarrollo de soluciones con IA, automatización y acompañamiento de Orbitecs.",
  alternates: {
    canonical: "https://orbitecs.com/terminos",
  },
}

export default function TerminosPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Términos y Condiciones."
      lastUpdated="6 de noviembre de 2026"
    >
      <p>
        Este sitio es operado por <strong>Orbitecs</strong> ("Orbitecs", "nosotros",
        "nos"). Al contratar nuestros servicios de desarrollo de soluciones
        con IA, automatización y acompañamiento, aceptas los
        siguientes términos y condiciones.
      </p>

      <LegalSection num="01" title="Servicios y acompañamiento">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Los servicios de desarrollo de soluciones con IA, automatización
            y acompañamiento de implementación se cotizan por proyecto y se
            rigen por la propuesta comercial firmada al inicio de cada proyecto.
          </li>
          <li>
            Las recomendaciones entregadas se basan en la información
            proporcionada por el cliente y la normativa vigente al momento del
            servicio.
          </li>
          <li>
            Orbitecs no garantiza resultados específicos en procesos de
            auditoría o fiscalización. El cumplimiento final depende de la
            implementación efectiva por parte del cliente.
          </li>
          <li>
            Orbitecs se reserva el derecho de retirar el soporte en casos de
            comportamiento inapropiado o abusivo.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="02" title="Pagos y reembolsos">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Los pagos se procesan en pesos chilenos (CLP) a través de
            plataformas de pago seguras.
          </li>
          <li>
            Para los servicios de Orbitecs, los términos de
            cancelación y reembolso se especifican en la propuesta comercial.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="03" title="Propiedad intelectual">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Los marcos metodológicos y contenidos
            publicados en orbitecs.com son propiedad
            intelectual de Orbitecs.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="04" title="Limitación de responsabilidad">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Orbitecs no será responsable por daños indirectos, lucro cesante,
            pérdida de datos o sanciones derivadas de la implementación
            inadecuada de las soluciones o recomendaciones entregadas.
          </li>
          <li>
            La responsabilidad máxima de Orbitecs frente a cualquier reclamo
            se limita al monto efectivamente pagado por el cliente por el
            servicio en cuestión.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="05" title="Ley aplicable y jurisdicción">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Estos términos se rigen por las leyes de la República de Chile.
          </li>
          <li>
            Cualquier controversia derivada del uso de los
            servicios de Orbitecs se someterá a la jurisdicción exclusiva de
            los tribunales ordinarios de Santiago de Chile.
          </li>
        </ul>
      </LegalSection>

      <p className="rounded-lg border border-ink/10 bg-ink/[0.02] p-5 text-sm leading-relaxed text-ink/65">
        Al contratar nuestros servicios, reconoces
        haber leído, comprendido y aceptado estos términos.
      </p>
    </LegalPageLayout>
  )
}

import type { Metadata } from "next"
import { LegalPageLayout, LegalSection } from "../components/LegalPageLayout"

export const metadata: Metadata = {
  title: "Términos y Condiciones · Orbitecs",
  description:
    "Términos y condiciones de uso de los toolkits documentales y servicios de asesoría de Orbitecs.",
}

export default function TerminosPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Términos y Condiciones."
      lastUpdated="6 de mayo de 2026"
    >
      <p>
        Este sitio es operado por <strong>Orbitecs</strong> ("Orbitecs", "nosotros",
        "nos"). Al adquirir o descargar nuestros toolkits documentales, o al
        contratar nuestros servicios de asesoría y acompañamiento, aceptas los
        siguientes términos y condiciones.
      </p>

      <LegalSection num="01" title="Licencia y uso de los toolkits documentales">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Quien adquiera un toolkit documental podrá utilizarlo dentro de su
            propia empresa o proyectos, incluyendo adaptarlo y personalizarlo
            para uso interno sin restricciones.
          </li>
          <li>
            Los toolkits no podrán ser revendidos, redistribuidos ni
            compartidos en su forma original o modificada con terceros.
          </li>
          <li>
            Los toolkits no podrán empaquetarse en otro producto comercial,
            publicarse de forma pública, ni entregarse como descarga gratuita.
          </li>
          <li>
            Las descargas no podrán compartirse, republicarse ni distribuirse
            sin autorización previa por escrito de Orbitecs.
          </li>
          <li>
            Toda redistribución, reventa o explotación comercial de los
            toolkits está estrictamente prohibida.
          </li>
          <li>
            La licencia es intransferible y se otorga exclusivamente al
            individuo u organización que realice la compra.
          </li>
          <li>
            Orbitecs se reserva el derecho de retirar el soporte en casos de
            comportamiento inapropiado o abusivo.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="02" title="Soporte y actualizaciones">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            El soporte está limitado a asistencia técnica y aclaraciones sobre
            el uso del toolkit.
          </li>
          <li>
            El soporte no incluye personalización, consultoría ni garantía de
            auditoría, salvo que se indique explícitamente al momento de la
            compra.
          </li>
          <li>
            Las actualizaciones, cuando aplican, se especificarán al momento
            de la compra. Salvo que se indique lo contrario, las
            actualizaciones son gratuitas durante 12 meses desde la fecha de
            compra.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="03" title="Asesorías y acompañamiento">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Los servicios de asesoría especializada y acompañamiento de
            implementación se cotizan por proyecto y se rigen por la propuesta
            comercial firmada al inicio de cada engagement.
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
        </ul>
      </LegalSection>

      <LegalSection num="04" title="Pagos y reembolsos">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Los pagos se procesan en pesos chilenos (CLP) a través de
            plataformas de pago seguras.
          </li>
          <li>
            Por la naturaleza digital de los toolkits, no se admiten
            reembolsos una vez ejecutada la descarga, salvo casos puntuales
            evaluados de manera particular.
          </li>
          <li>
            Para los servicios de asesoría y acompañamiento, los términos de
            cancelación y reembolso se especifican en la propuesta comercial.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="05" title="Propiedad intelectual">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Los toolkits, plantillas, marcos metodológicos y contenidos
            publicados en orbitecs.com y store.orbitecs.com son propiedad
            intelectual de Orbitecs.
          </li>
          <li>
            El cliente recibe una licencia de uso interno conforme a la
            sección 01, sin que ello implique cesión de derechos de propiedad
            intelectual.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="06" title="Limitación de responsabilidad">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Orbitecs no será responsable por daños indirectos, lucro cesante,
            pérdida de datos o sanciones derivadas de la implementación
            inadecuada de los toolkits o las asesorías.
          </li>
          <li>
            La responsabilidad máxima de Orbitecs frente a cualquier reclamo
            se limita al monto efectivamente pagado por el cliente por el
            producto o servicio en cuestión.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="07" title="Ley aplicable y jurisdicción">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Estos términos se rigen por las leyes de la República de Chile.
          </li>
          <li>
            Cualquier controversia derivada del uso de los productos o
            servicios de Orbitecs se someterá a la jurisdicción exclusiva de
            los tribunales ordinarios de Santiago de Chile.
          </li>
        </ul>
      </LegalSection>

      <p className="rounded-lg border border-ink/10 bg-ink/[0.02] p-5 text-sm leading-relaxed text-ink/65">
        Al adquirir o descargar cualquiera de nuestros productos, reconoces
        haber leído, comprendido y aceptado estos términos.
      </p>
    </LegalPageLayout>
  )
}

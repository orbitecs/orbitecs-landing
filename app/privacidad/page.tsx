import type { Metadata } from "next"
import { LegalPageLayout, LegalSection } from "../components/LegalPageLayout"

export const metadata: Metadata = {
  title: "Política de Privacidad · Orbitecs",
  description:
    "Cómo Orbitecs recopila, utiliza y protege tus datos personales conforme a la Ley N° 19.628 y la Ley N° 21.719.",
}

export default function PrivacidadPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Política de Privacidad."
      lastUpdated="6 de mayo de 2026"
    >
      <p>
        Esta política aplica a <strong>orbitecs.com</strong> y{" "}
        <strong>store.orbitecs.com</strong>, ambos operados por Orbitecs
        ("nosotros", "nos"). Al visitar nuestros sitios o adquirir nuestros
        productos y servicios, aceptas el tratamiento de datos descrito a
        continuación.
      </p>

      <LegalSection num="01" title="Información que recopilamos">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Datos personales que nos entregas voluntariamente: nombre, correo
            electrónico, teléfono, datos de facturación y dirección de envío.
          </li>
          <li>
            Información de pago procesada por nuestros proveedores de pago
            seguros (no almacenamos datos completos de tarjetas).
          </li>
          <li>Historial de compras y descargas.</li>
          <li>
            Información técnica capturada automáticamente: dirección IP,
            navegador, dispositivo, páginas visitadas, cookies y ubicación
            aproximada.
          </li>
          <li>
            Datos provenientes de integraciones con terceros: analítica,
            herramientas de comunicación y publicidad.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="02" title="Cómo usamos tu información">
        <p>Utilizamos tus datos para:</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Prestar nuestros servicios: procesar pagos, entregar descargas y
            atender tus solicitudes de asesoría.
          </li>
          <li>
            Comunicarnos contigo: actualizaciones, respuestas a consultas y
            soporte post-venta.
          </li>
          <li>
            Enviarte información sobre toolkits, novedades normativas y
            servicios relacionados de Orbitecs.
          </li>
          <li>
            Analizar el uso de los sitios para mejorar la experiencia.
          </li>
          <li>
            Cumplir con obligaciones legales y prevenir fraude.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="03" title="Marketing y comunicaciones">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Si nos entregas tus datos durante una compra o consulta, podremos
            enviarte información sobre servicios y productos similares de
            Orbitecs.
          </li>
          <li>
            Siempre podrás darte de baja desde el enlace incluido en cada
            correo o escribiéndonos a contacto@orbitecs.com.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="04" title="Compartir información con terceros">
        <p>
          Compartimos datos sólo con quienes nos permiten operar y entregarte
          el servicio:
        </p>
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>Procesadores de pago.</li>
          <li>
            Proveedores de hosting, correo y herramientas de productividad.
          </li>
          <li>Plataformas de analítica y publicidad.</li>
          <li>Autoridades, cuando exista una obligación legal de hacerlo.</li>
          <li>
            En caso de transferencia del negocio (fusiones, adquisiciones),
            previa notificación.
          </li>
        </ul>
        <p className="font-medium text-ink/85">
          No vendemos tus datos personales a terceros.
        </p>
      </LegalSection>

      <LegalSection num="05" title="Tus derechos">
        <p>
          En tu calidad de titular de datos personales, tienes derecho a:
        </p>
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>Acceder a los datos que tenemos sobre ti.</li>
          <li>Solicitar rectificación si son incorrectos o incompletos.</li>
          <li>
            Solicitar eliminación cuando ya no sean necesarios para los fines
            que motivaron su recolección.
          </li>
          <li>
            Oponerte al tratamiento o solicitar limitación en casos
            específicos.
          </li>
          <li>Solicitar la portabilidad de tus datos.</li>
          <li>Retirar tu consentimiento en cualquier momento.</li>
        </ul>
        <p>
          Estos derechos están reconocidos por la{" "}
          <strong>Ley N° 19.628</strong> sobre Protección de la Vida Privada
          y, una vez en vigencia, por la <strong>Ley N° 21.719</strong> sobre
          Protección de Datos Personales (1 de diciembre de 2026).
        </p>
        <p>
          Para ejercer tus derechos, escríbenos a{" "}
          <a
            href="mailto:contacto@orbitecs.com"
            className="text-ink underline underline-offset-4 hover:text-brand"
          >
            contacto@orbitecs.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection num="06" title="Cookies y tecnologías similares">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Usamos cookies propias y de terceros para recordar preferencias,
            analizar el uso de los sitios y entregar comunicaciones
            relevantes.
          </li>
          <li>
            Puedes configurar tu navegador para rechazar cookies, aunque esto
            puede afectar el funcionamiento normal del sitio.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="07" title="Conservación y seguridad de los datos">
        <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">
          <li>
            Conservamos tus datos solo durante el tiempo necesario para los
            fines descritos en esta política y para cumplir con obligaciones
            legales.
          </li>
          <li>
            Aplicamos medidas técnicas y organizativas razonables para
            proteger tus datos contra accesos no autorizados, pérdida o
            alteración.
          </li>
        </ul>
      </LegalSection>

      <LegalSection num="08" title="Transferencias internacionales">
        <p>
          Algunos de nuestros proveedores (hosting, analítica, correo) están
          ubicados fuera de Chile. En esos casos, nos aseguramos de que
          existan resguardos contractuales adecuados para proteger tus datos.
        </p>
      </LegalSection>

      <LegalSection num="09" title="Menores de edad">
        <p>
          Nuestros sitios y productos están dirigidos a empresas y
          profesionales mayores de edad. No recolectamos conscientemente
          datos de menores de 13 años.
        </p>
      </LegalSection>

      <LegalSection num="10" title="Cambios a esta política">
        <p>
          Podemos actualizar esta política periódicamente. Las versiones
          nuevas se publicarán en esta misma página, indicando la fecha de la
          última actualización.
        </p>
      </LegalSection>

      <p className="rounded-lg border border-ink/10 bg-ink/[0.02] p-5 text-sm leading-relaxed text-ink/65">
        Al utilizar nuestros sitios o adquirir nuestros productos y
        servicios, reconoces haber leído y comprendido esta Política de
        Privacidad.
      </p>
    </LegalPageLayout>
  )
}

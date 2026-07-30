import type { Metadata } from "next"
import { Check, CreditCard, Database, Scale, ShieldCheck } from "lucide-react"
import { LegalPageLayout, LegalSection } from "../components/LegalPageLayout"

export const metadata: Metadata = {
  title: "Política de Privacidad · Orbitecs",
  description:
    "Cómo Orbitecs recopila, utiliza y protege tus datos personales conforme a la Ley N° 19.628 y la Ley N° 21.719.",
}

const sections = [
  { href: "#resumen", label: "Resumen del tratamiento" },
  { href: "#informacion", label: "Información recopilada" },
  { href: "#uso", label: "Cómo usamos tus datos" },
  { href: "#comunicaciones", label: "Comunicaciones" },
  { href: "#terceros", label: "Terceros" },
  { href: "#derechos", label: "Tus derechos" },
  { href: "#cookies", label: "Cookies" },
  { href: "#seguridad", label: "Conservación y seguridad" },
  { href: "#transferencias", label: "Transferencias" },
  { href: "#cambios", label: "Cambios a la política" },
]

export default function PrivacidadPage() {
  return (
    <LegalPageLayout
      eyebrow="Tratamiento y protección de datos"
      title="Política de Privacidad"
      lastUpdated="6 de mayo de 2026"
      navigation={sections}
      contactTitle="¿Quieres ejercer tus derechos?"
      contactText="Puedes solicitar acceso, rectificación, eliminación u otra gestión sobre tus datos escribiéndonos directamente."
      contactSubject="Ejercicio de derechos sobre datos personales"
    >
      <section id="resumen" className="scroll-mt-28">
        <p className="text-lg leading-8 text-ink/75">
          Esta política aplica a <strong className="text-ink">orbitecs.com</strong> y
          a la tienda de Orbitecs. Explica qué datos utilizamos para procesar compras,
          entregar productos digitales, responder consultas y mejorar el servicio.
        </p>

        <div className="mt-8 grid border-y border-ink/15 sm:grid-cols-2">
          <SummaryItem
            icon={Database}
            title="Datos necesarios"
            text="Recopilamos información de contacto, compra y uso del sitio."
          />
          <SummaryItem
            icon={CreditCard}
            title="Pago protegido"
            text="Los datos completos de tarjetas son procesados por el proveedor de pago."
          />
          <SummaryItem
            icon={ShieldCheck}
            title="No vendemos datos"
            text="Compartimos información únicamente con proveedores necesarios para operar."
          />
          <SummaryItem
            icon={Scale}
            title="Tú mantienes el control"
            text="Puedes ejercer tus derechos escribiendo a contacto@orbitecs.com."
          />
        </div>
      </section>

      <LegalSection id="informacion" title="Información que recopilamos">
        <LegalList
          items={[
            "Datos que nos entregas voluntariamente: nombre, correo electrónico, teléfono y datos de facturación.",
            "Información de pago procesada por proveedores seguros. Orbitecs no almacena los datos completos de tarjetas.",
            "Historial de compras, descargas y solicitudes de soporte.",
            "Información técnica: dirección IP, navegador, dispositivo, páginas visitadas, cookies y ubicación aproximada.",
            "Datos provenientes de integraciones necesarias para analítica, comunicación y publicidad.",
          ]}
        />
      </LegalSection>

      <LegalSection id="uso" title="Cómo usamos tu información">
        <p>Utilizamos tus datos para:</p>
        <LegalList
          items={[
            "Procesar pagos, habilitar descargas y atender solicitudes de asesoría.",
            "Enviar actualizaciones, responder consultas y prestar soporte postventa.",
            "Comunicar novedades normativas, toolkits y servicios relacionados de Orbitecs.",
            "Analizar el uso del sitio para mejorar la experiencia.",
            "Cumplir obligaciones legales y prevenir fraude.",
          ]}
        />
      </LegalSection>

      <LegalSection id="comunicaciones" title="Marketing y comunicaciones">
        <LegalList
          items={[
            "Si nos entregas tus datos durante una compra o consulta, podremos enviarte información sobre productos y servicios similares.",
            "Puedes darte de baja desde el enlace incluido en cada correo o escribiendo a contacto@orbitecs.com.",
          ]}
        />
      </LegalSection>

      <LegalSection id="terceros" title="Con quién compartimos información">
        <p>Compartimos datos solo con quienes nos permiten operar y entregarte el servicio:</p>
        <LegalList
          items={[
            "Procesadores de pago.",
            "Proveedores de hosting, correo y herramientas de productividad.",
            "Plataformas de analítica y publicidad.",
            "Autoridades, cuando exista una obligación legal.",
            "Participantes de una transferencia del negocio, previa notificación cuando corresponda.",
          ]}
        />
        <p className="border-y border-ink/15 py-4 font-semibold text-ink">
          Orbitecs no vende tus datos personales a terceros.
        </p>
      </LegalSection>

      <LegalSection id="derechos" title="Tus derechos">
        <p>Como titular de datos personales, puedes:</p>
        <LegalList
          items={[
            "Acceder a los datos que mantenemos sobre ti.",
            "Solicitar rectificación cuando sean incorrectos o incompletos.",
            "Solicitar eliminación cuando ya no sean necesarios para su finalidad.",
            "Oponerte al tratamiento o solicitar su limitación en casos específicos.",
            "Solicitar portabilidad y retirar tu consentimiento.",
          ]}
        />
        <p>
          Estos derechos están reconocidos por la <strong>Ley N° 19.628</strong> sobre
          Protección de la Vida Privada y, desde su entrada en vigencia, por la{" "}
          <strong>Ley N° 21.719</strong> sobre Protección de Datos Personales.
        </p>
        <a
          href="mailto:contacto@orbitecs.com?subject=Ejercicio%20de%20derechos%20sobre%20datos%20personales"
          className="inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Ejercer mis derechos por correo
        </a>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies y tecnologías similares">
        <LegalList
          items={[
            "Usamos cookies propias y de terceros para recordar preferencias, analizar el uso del sitio y entregar comunicaciones relevantes.",
            "Puedes configurar tu navegador para rechazar cookies, aunque esto puede afectar algunas funciones del sitio.",
          ]}
        />
      </LegalSection>

      <LegalSection id="seguridad" title="Conservación y seguridad">
        <LegalList
          items={[
            "Conservamos los datos durante el tiempo necesario para las finalidades descritas y para cumplir obligaciones legales.",
            "Aplicamos medidas técnicas y organizativas razonables para protegerlos contra acceso no autorizado, pérdida o alteración.",
          ]}
        />
      </LegalSection>

      <LegalSection id="transferencias" title="Transferencias internacionales">
        <p>
          Algunos proveedores de hosting, analítica o correo pueden estar ubicados
          fuera de Chile. En esos casos, procuramos que existan resguardos contractuales
          adecuados para proteger tus datos.
        </p>
      </LegalSection>

      <LegalSection id="menores" title="Menores de edad">
        <p>
          Nuestros sitios y productos están dirigidos a empresas y profesionales
          mayores de edad. No recolectamos conscientemente datos de menores de 13 años.
        </p>
      </LegalSection>

      <LegalSection id="cambios" title="Cambios a esta política">
        <p>
          Podemos actualizar esta política periódicamente. Las nuevas versiones se
          publicarán en esta página e indicarán la fecha de su última actualización.
        </p>
      </LegalSection>

      <p className="border-y border-ink/15 py-6 text-sm leading-6 text-ink/70">
        Al utilizar nuestros sitios o adquirir productos y servicios, reconoces haber
        leído y comprendido esta Política de Privacidad.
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
        <p className="mt-1 text-sm leading-6 text-ink/70">{text}</p>
      </div>
    </div>
  )
}

function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[20px_1fr] gap-2">
          <Check className="mt-1.5 h-4 w-4 text-brand" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

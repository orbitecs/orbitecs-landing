import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import GoogleAnalytics from './components/GoogleAnalytics'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://orbitecs.com'),
  title: 'Orbitecs — IA y automatización para pymes',
  description:
    'Desarrollamos soluciones con inteligencia artificial, automatizamos procesos y preparamos los datos e integraciones que tu pyme necesita para incorporar IA.',
  alternates: {
    canonical: 'https://orbitecs.com',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://orbitecs.com',
    siteName: 'Orbitecs',
    title: 'Orbitecs — IA y automatización para pymes',
    description:
      'Soluciones con IA, automatización de procesos y cimientos de datos e integraciones para que tu pyme dé el siguiente paso.',
    images: [
      {
        url: '/brand/orbitecs-logo.png',
        width: 1657,
        height: 488,
        alt: 'Orbitecs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orbitecs — IA y automatización para pymes',
    description:
      'Soluciones con IA, automatización de procesos y cimientos de datos e integraciones para tu pyme.',
    images: ['/brand/orbitecs-logo.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <template dangerouslySetInnerHTML={{ __html: `<!--
THESIS: IA para pymes explicada mediante procesos conectados. El primer plano une una promesa concreta y una pieza en movimiento.
OWN-WORLD: Taller digital, blanco mineral, grafito, plata cepillada y acento cobalto. Logo PNG original con centro negro; Sora geométrica para titulares.
STORY: Reconocer una tarea repetitiva, explorar soluciones y cimientos, entender el proceso y agendar una reunión con Orbitecs.
FIRST VIEWPORT: Titular grande a izquierda, aro metálico a derecha con flujo ilustrativo encima, CTA negro bajo el texto y navegación blanca superior.
FORM: Dirección 3, seed ad753b61. Composición A aprobada por el usuario. Anillo raster, líneas SVG/CSS, controles semánticos; adaptación móvil en una columna.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->` }} />
        {children}
        <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''} />
      </body>
    </html>
  )
}

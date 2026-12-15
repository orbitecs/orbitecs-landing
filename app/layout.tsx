import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import './globals.css'
import GoogleAnalytics from './components/GoogleAnalytics'

const inter = Inter({ subsets: ['latin'] })

const title = 'Orbitecs — The Agentic Solutions Company'
const description =
  'Diseñamos soluciones agénticas: equipos de agentes de IA que ejecutan procesos completos. Conoce Atalaya y Fluvia, o crea la solución a medida de tu empresa.'

export const metadata: Metadata = {
  metadataBase: new URL('https://orbitecs.com'),
  title,
  description,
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
    title,
    description,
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
    title,
    description,
    images: ['/brand/orbitecs-logo.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#f5f4f0',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={GeistSans.variable} data-theme="light" suppressHydrationWarning>
      <head>
        {/* Aplica el tema guardado antes de pintar, para evitar un parpadeo. Por defecto, claro. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('orbitecs:theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''} />
      </body>
    </html>
  )
}

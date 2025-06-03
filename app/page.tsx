import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, CheckCircle, FileText, ClipboardCheck, Phone, Mail, Globe, Linkedin, Instagram } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import CountdownTimer from './components/CountdownTimer'

export default function OrbitecLandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-black rounded-lg">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Orbitecs</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#servicios" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Servicios
            </Link>
            <Link href="#normativas" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Normativas
            </Link>
            <Link href="#caso" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Ley de Datos
            </Link>
            <Link href="#contacto" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Contacto
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="hidden md:inline-flex border-black text-black hover:bg-gray-100"
            >
              Iniciar Sesión
            </Button>
            <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
              Contactar
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 border-b border-gray-100">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-black">
                    Asesorías prácticas en cumplimiento normativo para empresas chilenas
                  </h1>
                  <p className="max-w-[600px] text-gray-600 md:text-xl">
                    Evaluamos, acompañamos y ayudamos a implementar normativas clave como la nueva Ley de Datos
                    Personales, de forma clara y sin enredos.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white" asChild>
                    <a href="https://drive.google.com/file/d/1AlMYIf46g59tHa6VDqhpTSxZH9_Q-Trt/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                      📥 Quiero mi guía gratuita
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="border-black text-black hover:bg-gray-100" asChild>
                    <a href="https://tally.so/r/3l11dN" target="_blank" rel="noopener noreferrer">
                      🧪 Hacer autoevaluación
                    </a>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 rounded-3xl blur-3xl opacity-20"></div>
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    width="600"
                    height="400"
                    alt="Cumplimiento Normativo"
                    className="relative rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Servicios Section */}
        <section id="servicios" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="outline" className="border-black text-black">
                  Servicios
                </Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-black">¿En qué te ayudamos?</h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Ofrecemos soluciones concretas para que tu empresa cumpla con normativas sin complicaciones ni gastos
                  innecesarios:
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                      <ClipboardCheck className="h-5 w-5 text-black" />
                    </div>
                    <CardTitle className="text-black">Autoevaluaciones</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    Autoevaluaciones normativas simples y rápidas
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                      <FileText className="h-5 w-5 text-black" />
                    </div>
                    <CardTitle className="text-black">Planes de acción</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    Implementación de planes de acción claros y consensuados
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                      <Phone className="h-5 w-5 text-black" />
                    </div>
                    <CardTitle className="text-black">Asesorías 1 a 1</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">Asesorías personalizadas 1 a 1</CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white border-gray-200 md:col-span-2 lg:col-span-3">
                <CardContent className="pt-6">
                  <ul className="grid gap-3 md:grid-cols-2">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-black" />
                      <span className="text-gray-600">Automatización de tareas de cumplimiento</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-black" />
                      <span className="text-gray-600">Capacitación para tu equipo interno</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Normativas Section */}
        <section id="normativas" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="outline" className="border-black text-black">
                  Normativas
                </Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-black">Normativas que abordamos</h2>
                <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Nuestro enfoque es flexible y modular. Actualmente apoyamos a empresas en la implementación de:
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 md:grid-cols-2">
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                      <Shield className="h-5 w-5 text-black" />
                    </div>
                    <CardTitle className="text-black">Ley de Protección de Datos</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    Ley N° 21.575 de Protección de Datos Personales
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-black"
                      >
                        <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="12 8 8 12 12 16"></polyline>
                        <line x1="16" y1="12" x2="8" y2="12"></line>
                      </svg>
                    </div>
                    <CardTitle className="text-black">Fintech</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    Requisitos de cumplimiento para empresas Fintech
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-black"
                      >
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                    </div>
                    <CardTitle className="text-black">Seguridad de la Información</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    Controles de Seguridad de la Información (ISO 27001, etc.)
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                      <FileText className="h-5 w-5 text-black" />
                    </div>
                    <CardTitle className="text-black">Normativas internas</CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    Normativas internas y políticas corporativas de cumplimiento
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Caso Actual Section */}
        <section id="caso" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_500px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <Badge variant="outline" className="border-black text-black">
                    Caso actual
                  </Badge>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-black">
                    Nueva Ley de Protección de Datos
                  </h2>
                  <p className="max-w-[600px] text-gray-600 md:text-xl">
                    En diciembre de 2026 entra en vigencia la nueva Ley de Protección de Datos Personales en Chile. Esta
                    normativa exigirá a las empresas adoptar medidas concretas para proteger la información de sus
                    usuarios y evitar sanciones.
                  </p>
                  <div className="my-8">
                    <CountdownTimer />
                  </div>
                  <p className="max-w-[600px] text-gray-600 md:text-xl">Para ayudarte, creamos:</p>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-black" />
                    <span>📄 Una guía gratuita con buenas prácticas</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-black" />
                    <span>🧪 Una autoevaluación online para saber tu nivel de preparación</span>
                  </li>
                </ul>
                <div className="flex flex-col gap-2 pt-4 sm:flex-row">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white" asChild>
                    <a href="https://drive.google.com/file/d/1AlMYIf46g59tHa6VDqhpTSxZH9_Q-Trt/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                      📥 Descargar guía gratuita
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="border-black text-black hover:bg-gray-100" asChild>
                    <a href="https://tally.so/r/3l11dN" target="_blank" rel="noopener noreferrer">
                      🧪 Hacer autoevaluación
                    </a>
                  </Button>
                </div>
                <Button variant="outline" size="lg" className="border-black text-black hover:bg-gray-100 sm:w-fit" asChild>
                  <a href="https://tally.so/r/w4yyvk" target="_blank" rel="noopener noreferrer">
                    📞 Solicitar asesoría personalizada
                  </a>
                </Button>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  width="500"
                  height="400"
                  alt="Ley de Protección de Datos"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="w-full py-12 md:py-24 lg:py-32 bg-black text-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Contáctanos</h2>
                <p className="max-w-[600px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  ¿Tienes dudas o necesitas ayuda?
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <div className="flex items-center justify-center space-x-2 pt-4">
                  <Mail className="h-5 w-5" />
                  <a href="mailto:contacto@orbitecs.com" className="text-gray-300 hover:text-white">
                    contacto@orbitecs.com
                  </a>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <a href="https://orbitecs.com" className="text-gray-300 hover:text-white">
                    orbitecs.com
                  </a>
                </div>
              </div>
              <div className="flex space-x-4 pt-4">
                <a href="#" className="text-gray-300 hover:text-white">
                  <Linkedin className="h-6 w-6" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a href="#" className="text-gray-300 hover:text-white">
                  <Instagram className="h-6 w-6" />
                  <span className="sr-only">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 bg-gray-100">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center border-t border-gray-200">
            <p className="text-xs text-gray-600">© 2025 Orbitecs. Todos los derechos reservados.</p>
            <nav className="sm:ml-auto flex gap-4 sm:gap-6">
              <Link href="#" className="text-xs text-gray-600 hover:text-black">
                Términos de Servicio
              </Link>
              <Link href="#" className="text-xs text-gray-600 hover:text-black">
                Política de Privacidad
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}

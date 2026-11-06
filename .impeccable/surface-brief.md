# Landing pública — /

Mode: Persuade. Pymes que quieren automatizar procesos. Acción: agendar una reunión sobre un proceso concreto mediante https://calendly.com/contacto-orbitecs/30min. Por solicitud del usuario, la landing no muestra correo ni enlaces mailto.

Usuario aprobó `.impeccable/mocks/option-a.png` y reiteró: «Este es el logo original, toma la primera y construye considerando el logo original». El logo debe servirse desde public/brand/orbitecs-logo.png sin redibujar. El color azul no es obligatorio; se usa como acento puntual, no como identidad dominante.

Dirección: taller digital de precisión. Fondo claro por lectura en oficina, grafito, metal cepillado como pieza focal; círculo como conexión entre herramientas, IA y revisión humana. Seed ad753b61, dirección 3. Mundo propio; ningún challenger de catálogo seleccionado.

## Compromisos y medios

| Ingrediente | Medio | Compromiso |
| --- | --- | --- |
| Logo negro con centro negro en la O | PNG original | Sin reinterpretación ni deformación |
| Hero asimétrico | HTML/CSS | Titular grande a izquierda, aro a derecha, CTA negro bajo texto |
| Tipografía contundente geométrica | Sora autoalojada por next/font | Peso 650–700, lectura clara |
| Aro metálico | Raster generado con transparencia, WebP | Gran escala, material cepillado real, parallax al scroll |
| Órbitas finas | Geometría CSS | Trazos concéntricos detrás del aro |
| Flujo solicitud → IA + datos → revisión humana | HTML + Lucide | Rotulado ejemplo ilustrativo, movimiento parallax; sin botón de reproducción |
| Servicios | HTML y explorador interactivo | Automatización, desarrollo a medida, cimientos de IA |
| Cimientos | Diagrama HTML/CSS interactivo | Datos, conexiones, control; detalles legibles incluso sin JS |
| Proceso | Lista ordenada | Diagnóstico, piloto, integración, evolución |
| FAQ y contacto | HTML details + enlaces a Calendly | Reserva en la URL proporcionada por el usuario; sin backend inventado |

No testimonios, métricas ni clientes ficticios. Navegación móvil con disclosure y Escape, foco visible. Mantener rutas legales, Instagram y analytics. El usuario retiró explícitamente los toolkits: quitar oferta, enlaces y referencias legales de ese producto.

## Movimiento confirmado

El usuario pidió parallax más notorio y una experiencia siempre animada. Aro con rotación de 38 grados y desplazamiento 130px en scroll; órbitas giran en sentido opuesto, flujo se desplaza a otra velocidad. Flotación ambiental mientras el hero está visible y la pestaña activa. Texto y demo de servicios se desplazan en direcciones opuestas; cimientos se ensamblan por capas; círculos del contacto se expanden y desplazan. Scroll nativo suave, sin secuestro del desplazamiento. Navegación y controles permanecen disponibles durante los efectos. Presupuesto: transforms, springs de Framer Motion ya instalado y raster WebP142KB; sin motor3D ni nueva dependencia.

## Assets

El usuario retiró el control «Ver cómo se conecta», en particular su apariencia de video/play. El diagrama sigue visible con parallax; no hay reproductor ni simulación a demanda. En móvil, título e introducción de servicios se desplazan juntos y se reserva espacio entre capas animadas para conservar la separación del texto.

Hero producido mediante image_gen, prompt guardado en .impeccable/assets/orbit-ring.prompt.json. La imagen ilustra el concepto; no representa un producto físico a la venta.

# Design System: Orbitecs (landing v2)

## Idea central: geometría orbital

Todo sale de los círculos concéntricos del logo. La portada es un sistema de órbitas con el nombre en el núcleo; las divisiones entre secciones son arcos; las formas usan esquinas asimétricas y recortes curvos en lugar de rectángulos. Nada debe sentirse como una grilla de cajas.

## Temas

- **Claro (por defecto)** y **oscuro**. El tema vive en `data-theme` de `<html>`: el servidor entrega `light` y un script en `app/layout.tsx` aplica la elección guardada (`localStorage`, clave `orbitecs:theme`) antes de pintar.
- El selector es `ThemeToggle.tsx` (sol y luna en el encabezado, también en móvil).
- Los colores son tokens: `.root` define el oscuro y `html[data-theme="light"] .root` el claro. No escribir colores fijos en los estilos; si hace falta uno nuevo, se agrega como token en ambos temas.
- El tema oscuro es el diseño original aprobado y no se modifica.
- Las órbitas de la portada observan `data-theme`: en el oscuro brillan (mezcla aditiva sobre negro); en el claro son partículas grafito y azules sobre el fondo, con agentes más pequeños y tenues.

## Color

Tokens del tema oscuro en `app/site.module.css` (`.root`); el claro los redefine con fondo `#f5f4f0`, texto `#12141c` y acento `#3550e8`:

| Token | Valor | Uso |
| --- | --- | --- |
| `--c-bg` | `#05060a` | Fondo principal (casi negro) |
| `--c-surface` | `#0b0d15` | Secciones alternas, pie |
| `--c-panel` | `#141a2b` | Paneles de maquetas |
| `--c-text` | `#eef0f6` | Texto principal |
| `--c-muted` | `#a2a8bb` | Texto de apoyo |
| `--c-dim` | `#6c7287` | Metadatos |
| `--c-accent` | `#5b74ff` | Acento de marca (agentes, foco, estados activos) |
| `--c-accent-soft` | `#8fa0ff` | Íconos, etiquetas |

El azul es la única señal de color. Verde y ámbar solo aparecen como estados dentro de las maquetas.

## Tipografía

- **Geist** (paquete `geist`) para todo el sitio: títulos en peso 500–600 con tracking negativo fuerte; textos en 400 y 300.
- Títulos grandes y fluidos (`clamp`). El nombre de la portada es el elemento más grande del sitio.

## Movimiento

- **Única animación continua:** las órbitas de partículas de la portada (`app/components/site/OrbitHero.tsx`, three.js). Las partículas fluyen por su órbita, se apartan al paso del puntero y vuelven a su recorrido. Un agente luminoso recorre cada anillo.
- **Todo lo demás se mueve con el scroll** (`ScrollEffects.tsx`), y una vez que entra queda quieto:
  - `data-reveal="up|left|right|out|out-left|scale"`: entradas desde abajo, desde los lados o desde fuera del marco.
  - `data-reveal="lines"` con `.line > span`: títulos que entran línea por línea.
  - `data-reveal="draw"`: la línea del arco se dibuja de un extremo a otro.
  - `data-parallax="0.1"`: la capa se desplaza a su velocidad solo mientras se hace scroll.
- El escalonamiento se controla con `transition-delay` en línea.

## Componentes

- **Botón con borde de luz** (`.glowButton`): fondo oscuro, borde con un destello que recorre el contorno, flecha que avanza al pasar el mouse.
- **Tarjeta de campaña** (`CampaignCard.tsx`): vidrio esmerilado, esquina inferior izquierda recta, punto azul pulsante. Se configura en `lib/campaign.ts`.
- **Pilares y bloque «A medida»:** esquinas asimétricas (radio grande en una o dos esquinas opuestas) y degradado azul tenue.
- **Escenarios de producto** (`.stage`): capas superpuestas (halo, plano trasero girado, panel principal, piezas flotantes que llegan desde fuera del marco). Siempre con la nota «Imagen ilustrativa».
- **Divisiones** (`Arc` en `app/page.tsx`): variantes `crest`, `wave` y `dip`.

## Reglas

- No agregar animaciones continuas fuera de la portada.
- Público de negocio: nada de terminales, tipografía monoespaciada ni estética de código.
- Las maquetas muestran lo que ve un gerente (estados, conversaciones, resultados), no paneles técnicos.

/**
 * Campaña o noticia destacada en la portada.
 *
 * Para destacar otra campaña, reemplaza los textos y el enlace.
 * Para no mostrar ninguna, deja `featuredCampaign` en `null`.
 * La tarjeta se oculta sola después de `endsAt` y quien la cierra no la vuelve a ver.
 */
export type FeaturedCampaign = {
  /** Identificador único: al cambiarlo, la tarjeta vuelve a mostrarse a quien cerró la anterior. */
  id: string
  label: string
  title: string
  description: string
  ctaLabel: string
  url: string
  /** Fecha y hora (ISO 8601) desde la que la tarjeta deja de mostrarse. */
  endsAt: string
  /** Estilo navideño: tonos rojos y nieve cayendo dentro de la tarjeta. */
  festive?: boolean
  /** Perfil de Instagram de la campaña; si existe, se muestra su ícono junto al botón. */
  instagramUrl?: string
  /** Página de Facebook de la campaña; si existe, se muestra su ícono junto al botón. */
  facebookUrl?: string
}

export const featuredCampaign: FeaturedCampaign | null = {
  id: "viejito-pascuero-2026",
  label: "Campaña navideña 🎄",
  title: "¡El Viejito Pascuero te va a llamar! 🎅",
  description:
    "Regala un saludo por teléfono directo desde el Polo Norte: para tus hijos, un amigo o quien tú quieras. El 24 y 25 de diciembre, gratis.",
  ctaLabel: "Participar",
  url: "https://llamameviejitopascuero.cl/",
  endsAt: "2026-12-26T00:00:00-03:00",
  festive: true,
  instagramUrl: "https://www.instagram.com/llamameviejitopascuero/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61597372151509",
}

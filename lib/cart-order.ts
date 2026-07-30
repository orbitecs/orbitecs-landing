import { getStoreProduct } from "./store-products"

export function normalizeProductIds(value: unknown) {
  if (!Array.isArray(value)) return []
  return Array.from(
    new Set(
      value.filter(
        (productId): productId is string =>
          typeof productId === "string" && Boolean(getStoreProduct(productId)),
      ),
    ),
  )
}

export function createOrderReference(productIds: string[]) {
  return `cart|${productIds.join(",")}|${crypto.randomUUID()}`
}

export function productIdsFromReference(reference?: string) {
  if (!reference) return []

  if (reference.startsWith("cart|")) {
    const [, encodedIds] = reference.split("|")
    return normalizeProductIds(encodedIds?.split(",") || [])
  }

  // Compatibilidad con compras individuales creadas antes del carrito.
  const legacyProductId = reference.split(":")[0]
  return getStoreProduct(legacyProductId) ? [legacyProductId] : []
}

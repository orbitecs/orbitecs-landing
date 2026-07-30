import type { Metadata } from "next"
import CartContents from "./CartContents"

export const metadata: Metadata = {
  title: "Carrito | Tienda Orbitecs",
  description: "Revisa tus toolkits y continúa a Mercado Pago.",
}

export default function CartPage() {
  return <CartContents />
}

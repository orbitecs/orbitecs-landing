import "server-only"
import type { MercadoPagoPayment } from "./mercadopago"
import {
  orderRepository,
  type DeliveryRecord,
  type OrderRecord,
  type OrderRepository,
} from "./order-repository"
import { sendDeliveryEmail } from "./delivery-email"
import { fulfillWithDependencies } from "./fulfillment-core"

type FulfillmentDependencies = {
  repository: OrderRepository
  sendEmail: (order: OrderRecord, deliveries: DeliveryRecord[]) => Promise<{ id: string | null; dryRun: boolean }>
}

const productionDependencies: FulfillmentDependencies = {
  repository: orderRepository,
  sendEmail: sendDeliveryEmail,
}

export async function fulfillApprovedPayment(
  payment: MercadoPagoPayment,
  options: {
    throwOnEmailFailure?: boolean
    dependencies?: FulfillmentDependencies
  } = {},
) {
  const dependencies = options.dependencies || productionDependencies
  return fulfillWithDependencies(payment, dependencies, {
    throwOnEmailFailure: options.throwOnEmailFailure,
  })
}

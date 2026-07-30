import type { MercadoPagoPayment } from "./mercadopago"
import { validateApprovedPayment } from "./payment-validation"

export type FulfillmentOrder = {
  id: string
  payment_id: string
  email_status: string | null
}

export type FulfillmentDelivery = {
  id: string
  order_id: string
  product_id: string
  expires_at: string
}

export type FulfillmentRepository<
  TOrder extends FulfillmentOrder,
  TDelivery extends FulfillmentDelivery,
> = {
  recordOrder(payment: ReturnType<typeof validateApprovedPayment>): Promise<TOrder>
  ensureDeliveries(order: TOrder): Promise<TDelivery[]>
  claimEmail(paymentId: string): Promise<boolean>
  markEmailSent(paymentId: string, resendId: string): Promise<void>
  markEmailDryRun(paymentId: string): Promise<void>
  markEmailFailed(paymentId: string, message: string): Promise<void>
}

export async function fulfillWithDependencies<
  TOrder extends FulfillmentOrder,
  TDelivery extends FulfillmentDelivery,
>(
  payment: MercadoPagoPayment,
  dependencies: {
    repository: FulfillmentRepository<TOrder, TDelivery>
    sendEmail: (order: TOrder, deliveries: TDelivery[]) => Promise<{ id: string | null; dryRun: boolean }>
  },
  options: { throwOnEmailFailure?: boolean } = {},
) {
  const validated = validateApprovedPayment(payment)
  const order = await dependencies.repository.recordOrder(validated)
  const deliveries = await dependencies.repository.ensureDeliveries(order)
  const claimed = await dependencies.repository.claimEmail(validated.paymentId)

  if (claimed) {
    try {
      const sent = await dependencies.sendEmail(order, deliveries)
      if (sent.dryRun) {
        await dependencies.repository.markEmailDryRun(validated.paymentId)
      } else if (sent.id) {
        await dependencies.repository.markEmailSent(validated.paymentId, sent.id)
      } else {
        throw new Error("El proveedor no confirmó el envío")
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error de envío"
      await dependencies.repository.markEmailFailed(validated.paymentId, message)
      if (options.throwOnEmailFailure) throw error
    }
  }

  return { order, deliveries, emailClaimed: claimed }
}

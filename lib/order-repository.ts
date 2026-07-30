import "server-only"
import { randomUUID } from "crypto"
import { supabaseAdmin } from "./supabase-admin"
import type { ValidatedPayment } from "./payment-validation"
import { downloadTokenTtlHours } from "./download-token"
import type { FulfillmentRepository } from "./fulfillment-core"

export type OrderRecord = {
  id: string
  payment_id: string
  external_reference: string | null
  payer_email: string
  product_ids: string[]
  amount: number
  currency: string
  payment_status: string
  email_status: string | null
  email_sent_at: string | null
}

export type DeliveryRecord = {
  id: string
  order_id: string
  product_id: string
  expires_at: string
  revoked_at: string | null
}

export interface OrderRepository
  extends FulfillmentRepository<OrderRecord, DeliveryRecord> {
  recordOrder(payment: ValidatedPayment): Promise<OrderRecord>
}

async function findOrderByPaymentId(paymentId: string) {
  const { data, error } = await supabaseAdmin()
    .from("orders")
    .select("*")
    .eq("payment_id", paymentId)
    .maybeSingle()
  if (error) throwRepositoryError("read order", error.code)
  return data as OrderRecord | null
}

function throwRepositoryError(operation: string, code?: string) {
  console.error("Supabase operation failed", operation, code || "unknown")
  throw new Error("No se pudo persistir la entrega")
}

export const orderRepository: OrderRepository = {
  async recordOrder(payment) {
    const { error } = await supabaseAdmin()
      .from("orders")
      .upsert(
        {
        payment_id: payment.paymentId,
        external_reference: payment.externalReference,
        payer_email: payment.payerEmail,
        product_ids: payment.productIds,
        amount: payment.amount,
        currency: payment.currency,
        payment_status: "approved",
        },
        { onConflict: "payment_id", ignoreDuplicates: true },
      )
    if (error) throwRepositoryError("record order", error.code)

    const order = await findOrderByPaymentId(payment.paymentId)
    if (
      !order ||
      order.amount !== payment.amount ||
      order.currency !== payment.currency ||
      order.payer_email !== payment.payerEmail ||
      JSON.stringify(order.product_ids) !== JSON.stringify(payment.productIds)
    ) {
      throw new Error("La orden persistida no coincide con el pago")
    }
    return order
  },

  async ensureDeliveries(order) {
    const expiresAt = new Date(
      Math.floor((Date.now() + downloadTokenTtlHours() * 60 * 60 * 1000) / 1000) * 1000,
    )
    const { error: upsertError } = await supabaseAdmin()
      .from("order_deliveries")
      .upsert(
        order.product_ids.map((productId) => ({
          id: randomUUID(),
          order_id: order.id,
          product_id: productId,
          expires_at: expiresAt.toISOString(),
        })),
        { onConflict: "order_id,product_id", ignoreDuplicates: true },
      )
    if (upsertError) throwRepositoryError("ensure deliveries", upsertError.code)

    const { data, error } = await supabaseAdmin()
      .from("order_deliveries")
      .select("*")
      .eq("order_id", order.id)
      .is("revoked_at", null)
      .order("created_at", { ascending: true })
    if (error) throwRepositoryError("read deliveries", error.code)
    return (data || []) as DeliveryRecord[]
  },

  async claimEmail(paymentId) {
    const { data, error } = await supabaseAdmin().rpc("claim_order_email", {
      p_payment_id: paymentId,
    })
    if (error) throwRepositoryError("claim email", error.code)
    return data === true
  },

  async markEmailSent(paymentId, resendId) {
    const { error } = await supabaseAdmin()
      .from("orders")
      .update({
        email_status: "sent",
        email_sent_at: new Date().toISOString(),
        resend_email_id: resendId,
        email_error: null,
      })
      .eq("payment_id", paymentId)
    if (error) throwRepositoryError("mark email sent", error.code)
  },

  async markEmailDryRun(paymentId) {
    const { error } = await supabaseAdmin()
      .from("orders")
      .update({
        email_status: "dry_run",
        email_claimed_at: null,
        email_error: null,
      })
      .eq("payment_id", paymentId)
    if (error) throwRepositoryError("mark email dry run", error.code)
  },

  async markEmailFailed(paymentId, message) {
    const { error } = await supabaseAdmin()
      .from("orders")
      .update({
        email_status: "failed",
        email_error: message.slice(0, 500),
      })
      .eq("payment_id", paymentId)
    if (error) throwRepositoryError("mark email failed", error.code)
  },
}

export async function getAuthorizedDelivery(nonce: string) {
  const { data: deliveryData, error: deliveryError } = await supabaseAdmin()
    .from("order_deliveries")
    .select("*")
    .eq("id", nonce)
    .is("revoked_at", null)
    .maybeSingle()
  if (deliveryError) throwRepositoryError("authorize delivery", deliveryError.code)
  const delivery = deliveryData as DeliveryRecord | null
  if (!delivery) return null
  const { data: orderData, error: orderError } = await supabaseAdmin()
    .from("orders")
    .select("*")
    .eq("id", delivery.order_id)
    .maybeSingle()
  if (orderError) throwRepositoryError("authorize order", orderError.code)
  return orderData ? { delivery, order: orderData as OrderRecord } : null
}

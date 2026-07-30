import PaymentResult from "./PaymentResult"

export const metadata = { title: "Estado del pago | Orbitecs" }

export default function ResultPage({
  searchParams,
}: {
  searchParams: { payment_id?: string; collection_id?: string; checkout_token?: string }
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f5] px-4 py-16">
      <PaymentResult
        paymentId={searchParams.payment_id || searchParams.collection_id}
        checkoutToken={searchParams.checkout_token}
      />
    </main>
  )
}

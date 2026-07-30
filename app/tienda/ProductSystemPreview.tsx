import { FileSpreadsheet, FileText, FolderOpen } from "lucide-react"
import Image from "next/image"
import { BrandLogo } from "@/app/components/BrandLogo"
import type { StoreProduct } from "@/lib/store-products"

export function ProductSystemPreview({
  product,
  compact = false,
}: {
  product: StoreProduct
  compact?: boolean
}) {
  return (
    <div className={`bg-ink text-white ${compact ? "min-h-72 p-5" : "min-h-[500px] p-6 sm:p-9"}`}>
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <BrandLogo tone="light" decorative className="w-[104px]" />
        <span className="text-xs text-white/70">{product.formats}</span>
      </div>

      <div className={`grid items-center ${compact ? "gap-5 pt-5" : "gap-8 pt-7 sm:grid-cols-[.82fr_1.18fr]"}`}>
        <figure className="mx-auto w-full max-w-[300px] bg-white p-3">
          <Image
            src={product.coverImage}
            alt={`Portada del ${product.name}`}
            width={600}
            height={600}
            priority={!compact}
            sizes={compact ? "(max-width: 1023px) 260px, 220px" : "(max-width: 639px) 75vw, 300px"}
            className="aspect-square w-full object-contain"
          />
          <figcaption className="border-t border-ink/10 px-1 pt-3 text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-ink/60">
            Toolkit digital · descarga inmediata
          </figcaption>
        </figure>

        {!compact && (
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
              {product.shortName}
            </h2>
            <p className="mt-2 text-sm text-white/70">
              {product.documentCount} organizados por función
            </p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
              Producto 100% digital. Recibirás archivos Word y Excel editables;
              no se envía un producto físico.
            </p>
            <div className="mt-6 border-y border-white/15">
              {product.documentGroups.map((group, groupIndex) => (
                <div key={group.title} className="grid grid-cols-[36px_1fr] border-b border-white/10 py-3 last:border-b-0">
                  <span className="text-xs tabular-nums text-white/60">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="flex min-w-0 items-center gap-2">
                    <FolderOpen className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                    <span className="text-sm font-semibold">{group.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/70">
        <span className="inline-flex items-center gap-1.5">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          Word editable
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
          Excel editable
        </span>
      </div>
    </div>
  )
}

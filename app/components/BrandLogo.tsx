import Image from "next/image"
import { cn } from "@/lib/utils"

type BrandLogoProps = {
  variant?: "wordmark" | "isotipo"
  tone?: "dark" | "light"
  className?: string
  priority?: boolean
  decorative?: boolean
}

export function BrandLogo({
  variant = "wordmark",
  tone = "dark",
  className,
  priority = false,
  decorative = false,
}: BrandLogoProps) {
  const isWordmark = variant === "wordmark"

  return (
    <Image
      src={isWordmark ? "/brand/orbitecs-wordmark.png" : "/brand/orbitecs-isotipo.png"}
      alt={decorative ? "" : "Orbitecs"}
      width={isWordmark ? 1602 : 512}
      height={isWordmark ? 262 : 512}
      priority={priority}
      sizes={isWordmark ? "160px" : "48px"}
      className={cn(
        "h-auto shrink-0 object-contain",
        isWordmark ? "w-[132px] sm:w-[148px]" : "w-8",
        tone === "light" && "invert",
        className,
      )}
    />
  )
}

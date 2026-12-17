import Image from "next/image"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/config/site"
import logoImg from "../../public/logo.png"

interface BrandLogoMarkProps {
  size?: number
  className?: string
}

export function BrandLogoMark({ size = 32, className }: BrandLogoMarkProps) {
  return (
    <Image
      src={logoImg}
      alt={`${siteConfig.name} logo`}
      width={size}
      height={size}
      priority
      className={cn("shrink-0 rounded-lg object-cover shadow-xs", className)}
    />
  )
}

export function BrandSidebarIcon({ className }: { className?: string }) {
  return (
    <Image
      src={logoImg}
      alt={siteConfig.name}
      width={32}
      height={32}
      className={cn("size-full rounded-lg object-cover", className)}
    />
  )
}

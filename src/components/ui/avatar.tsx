import { cn } from "@/lib/utils"
import Image from "next/image"

interface AvatarProps {
  className?: string
  children: React.ReactNode
}

export function Avatar({ className, children }: AvatarProps) {
  return (
    <div className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      className
    )}>
      {children}
    </div>
  )
}

export function AvatarImage({ 
  className, 
  src, 
  alt 
}: { 
  className?: string
  src: string
  alt: string 
}) {
  return (
    <Image
      src={src}
      alt={alt}
      className={cn("aspect-square h-full w-full", className)}
    />
  )
}

export function AvatarFallback({ 
  className, 
  children 
}: { 
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-muted",
      className
    )}>
      {children}
    </div>
  )
}
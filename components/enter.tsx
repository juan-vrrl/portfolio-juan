import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

type EnterProps = {
  children: ReactNode
  className?: string
  /* Stagger offset in milliseconds. */
  delay?: number
}

/*
 * First-paint entrance for above-the-fold content. It is a CSS animation, so
 * it starts with the first frame instead of after hydration; use `Reveal` for
 * content that should animate when scrolled into view.
 */
export function Enter({ children, className, delay = 0 }: EnterProps) {
  return (
    <div
      className={cn("enter", className)}
      style={{ "--enter-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

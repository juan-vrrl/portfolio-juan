import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow?: string
  /* Two-digit section number shown before the eyebrow, e.g. "02". */
  index?: string
  title: string
  /* Closing words of the title, set in the italic serif accent. */
  accent?: string
  description?: string
  className?: string
  align?: "left" | "center"
  /* Page titles are `h1`; sections within a page stay `h2`. */
  as?: "h1" | "h2"
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  accent,
  description,
  className,
  align = "left",
  as: Heading = "h2",
}: SectionHeadingProps) {
  const isPageTitle = Heading === "h1"

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]",
            align === "center" && "justify-center"
          )}
        >
          {index ? (
            <span className="tabular-nums text-muted-foreground/70">{index}</span>
          ) : null}
          <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
          <span className="text-primary">{eyebrow}</span>
        </div>
      ) : null}

      <Heading
        className={cn(
          "mt-4 font-display font-semibold tracking-[-0.03em] text-balance",
          isPageTitle
            ? "text-[clamp(2.1rem,6.2vw,3.6rem)] leading-[1.02]"
            : "text-3xl leading-[1.08] sm:text-4xl"
        )}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className="accent-serif text-gradient pr-[0.08em] text-[1.1em]">
              {accent}
            </span>
          </>
        ) : null}
      </Heading>

      {description ? (
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  )
}

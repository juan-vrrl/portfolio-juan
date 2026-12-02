import type { CSSProperties } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Download } from "lucide-react"
import { Enter } from "@/components/enter"
import { SocialLinks } from "@/components/social-links"
import { TechIcon } from "@/components/tech-icons"
import { TypingPhrases } from "@/components/typing-phrases"
import { PageShell } from "@/components/page-shell"

const typedPhrases = [
  "web products.",
  "scalable APIs.",
  "clean interfaces.",
  "end-to-end systems.",
]

const coreStack = [
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
]

export default function HomePage() {
  return (
    <PageShell>
      <main
        id="main"
        className="relative z-10 flex min-h-dvh flex-col overflow-hidden px-5 pb-28 pt-8 sm:px-8 lg:pb-9 lg:pl-32 lg:pr-12 lg:pt-9"
      >
        {/* Scrim: text side stays legible, the open side is left to the birds */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/45 to-background/90 lg:bg-gradient-to-r lg:from-background/85 lg:via-background/45 lg:to-background/5" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-background/85 to-transparent" />
          <div className="absolute inset-0 bg-grid-fade opacity-50" />
        </div>

        <Enter className="relative flex items-center justify-between gap-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/80">
            Portfolio
            <span className="mx-2 text-primary/60">/</span>
            Index
          </p>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/80 sm:block">
            Institut Teknologi Sumatera
            <span className="mx-2 text-primary/60">/</span>
            Class of 2025
          </p>
        </Enter>

        <div className="relative flex flex-1 items-center py-12 lg:py-10">
          <div className="w-full max-w-3xl">
            <Enter delay={60}>
              <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-primary" />
                Full-stack developer
              </p>
            </Enter>

            <Enter delay={130}>
              <h1 className="mt-5 font-display text-[clamp(2.5rem,12vw,6.75rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
                Juan Verrel
                <span className="accent-serif text-gradient block pb-[0.08em] pr-[0.12em] text-[1.1em] leading-[0.98]">
                  Tanuwijaya
                </span>
              </h1>
            </Enter>

            <Enter delay={210}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:mt-7 sm:text-xl">
                <span className="text-foreground">I build</span>{" "}
                <span className="font-mono text-primary" aria-hidden="true">
                  <TypingPhrases strings={typedPhrases} />
                </span>
                <span className="sr-only">
                  web products, scalable APIs, clean interfaces, and end-to-end
                  systems.
                </span>
              </p>
            </Enter>

            <Enter delay={270}>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground text-pretty">
                Full-stack developer with a Bachelor&apos;s in Informatics
                Engineering, focused on connecting thoughtful interfaces with
                reliable back-end systems.
              </p>
            </Enter>

            <Enter delay={340}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-primary pl-6 pr-2 text-sm font-semibold text-primary-foreground shadow-[0_14px_40px_-16px_oklch(0.82_0.14_218/0.9)] transition-colors hover:bg-primary/90"
                >
                  View projects
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
                <a
                  href="/cv.pdf"
                  download="Juan_Verrel_Tanuwijaya_CV.pdf"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border/80 bg-background/55 px-6 text-sm font-medium text-foreground transition-colors hover:border-primary/45 hover:bg-card/80"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </Enter>

            <Enter delay={410}>
              <div className="mt-7 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="hidden h-px w-10 bg-border sm:block"
                />
                <SocialLinks />
              </div>
            </Enter>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="enter-rule h-px bg-gradient-to-r from-primary/55 via-border to-transparent"
            style={{ "--enter-delay": "480ms" } as CSSProperties}
          />
          <Enter
            delay={540}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-5"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/80">
              Core stack
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {coreStack.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <TechIcon name={tech} className="h-4 w-4" />
                  {tech}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary sm:ml-auto sm:min-h-0"
            >
              All skills
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Enter>
        </div>
      </main>
    </PageShell>
  )
}

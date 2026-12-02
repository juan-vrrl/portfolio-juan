import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Download } from "lucide-react"
import { EducationTimeline } from "@/components/education-timeline"
import { Enter } from "@/components/enter"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SkillsSection } from "@/components/skills-section"
import { PageShell } from "@/components/page-shell"

const quickFacts = [
  { label: "Degree", value: "S1 Informatics Engineering" },
  { label: "University", value: "Institut Teknologi Sumatera" },
  { label: "Focus", value: "Full-stack web & APIs" },
  { label: "Class of", value: "2025" },
]

const focusAreas = [
  "Full-Stack Development",
  "API Systems",
  "Database Design",
  "Interface Engineering",
]

export default function AboutPage() {
  return (
    <PageShell>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-background/65 via-background/40 to-background/85"
      />
      <main
        id="main"
        className="relative z-10 px-5 pb-32 pt-24 lg:px-8 lg:pb-20 lg:pl-28 lg:pt-28"
      >
        <div className="mx-auto max-w-6xl">
          <Enter>
            <SectionHeading
              as="h1"
              index="01"
              eyebrow="About"
              title="Engineering thoughtful interfaces and"
              accent="reliable systems."
              description="A full-stack developer's toolkit is only useful when the whole stack works together — from the first pixel to the last query."
            />
          </Enter>

          <div className="mt-12 grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Enter delay={120}>
                <div className="relative mx-auto w-full max-w-[200px] sm:max-w-[220px] lg:mx-0 lg:max-w-[240px]">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-[1.75rem] border border-primary/15"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/70 bg-card/40 shadow-2xl">
                    <Image
                      src="/profile.jpeg"
                      alt="Portrait of Juan Verrel Tanuwijaya"
                      fill
                      priority
                      quality={90}
                      /*
                       * The source is square but the frame is 4:5, so `cover`
                       * draws it at the frame's height: 1.25x the frame width.
                       * Sizes must describe that drawn width, or the browser
                       * picks a smaller file and upscales it.
                       */
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 275px, 250px"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background/90 to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-3 rounded-xl border border-border/60 bg-background/85 px-3.5 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                        Software engineer
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        ITERA · 2021 — 2025
                      </p>
                    </div>
                  </div>
                </div>
              </Enter>

              <Enter delay={200}>
                <dl className="surface mt-6 overflow-hidden rounded-2xl">
                  {quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-start justify-between gap-4 border-b border-border/40 px-4 py-3 last:border-b-0"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/80">
                        {fact.label}
                      </dt>
                      <dd className="text-right text-[13px] font-medium text-foreground">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Enter>

              <Enter delay={260}>
                <a
                  href="/cv.pdf"
                  download="Juan_Verrel_Tanuwijaya_CV.pdf"
                  className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border/80 bg-background/55 px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/45 hover:bg-card/80"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV
                </a>
              </Enter>
            </aside>

            <div className="space-y-16">
              <Enter delay={180}>
                <div className="space-y-4">
                  <p className="max-w-2xl text-xl leading-relaxed text-foreground text-pretty sm:text-[1.35rem] sm:leading-[1.55]">
                    Hello — I&apos;m{" "}
                    <span className="font-semibold text-primary">
                      Juan Verrel Tanuwijaya
                    </span>
                    , a software engineer with a Bachelor&apos;s degree in
                    Informatics Engineering from Institut Teknologi Sumatera.
                  </p>
                  <p className="max-w-2xl text-[15px] leading-7 text-muted-foreground text-pretty">
                    I specialize in full-stack web development, designing,
                    building, and maintaining scalable web applications and
                    robust API systems. My work is about making the whole stack
                    cooperate — front-end interfaces, back-end logic, and
                    database layers — to deliver efficient, high-performance
                    solutions.
                  </p>

                  <ul className="flex flex-wrap gap-2 pt-1">
                    {focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-full border border-border/60 bg-background/55 px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </Enter>

              <section aria-label="Education">
                <Reveal>
                  <SectionHeading
                    index="02"
                    eyebrow="Background"
                    title="Education"
                    description="Formal study and focused programs that shaped how I build software."
                  />
                </Reveal>
                <div className="mt-6">
                  <EducationTimeline />
                </div>
              </section>

              <section aria-label="Skills">
                <Reveal>
                  <SectionHeading
                    index="03"
                    eyebrow="Toolkit"
                    title="Technologies I"
                    accent="work with"
                    description="The languages, frameworks, and tools I reach for when shipping a product."
                  />
                </Reveal>
                <div className="mt-6">
                  <SkillsSection />
                </div>
              </section>

              <Reveal>
                <div className="surface flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                      Selected work
                    </p>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      See how these tools come together in production.
                    </p>
                  </div>
                  <Link
                    href="/projects"
                    className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    View projects
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  )
}

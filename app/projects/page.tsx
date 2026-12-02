import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"
import { Enter } from "@/components/enter"
import { PageShell } from "@/components/page-shell"
import { ProjectExplorer } from "@/components/project-explorer"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { projects } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack products, front-end interfaces, and back-end systems built by Juan Verrel Tanuwijaya.",
}

export default function ProjectsPage() {
  return (
    <PageShell>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-background/55 via-background/30 to-background/75"
      />
      <main
        id="main"
        className="relative z-10 px-5 pb-32 pt-24 lg:px-8 lg:pb-20 lg:pl-28 lg:pt-28"
      >
        <div className="mx-auto max-w-6xl">
          <ProjectExplorer
            projects={projects}
            heading={
              <Enter>
                <SectionHeading
                  as="h1"
                  index="01"
                  eyebrow="Projects"
                  title="Selected"
                  accent="work."
                  description="A collection of full-stack products, front-end interfaces, and back-end systems built for real users."
                />
              </Enter>
            }
          />

          <Reveal delay={120}>
            <div className="surface mt-10 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                  More on GitHub
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Experiments, side projects, and open-source contributions.
                </p>
              </div>
              <Link
                href="https://github.com/juan-vrrl"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-border/80 bg-background/55 px-5 text-sm font-medium transition-colors hover:border-primary/45 hover:bg-card"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub profile
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </PageShell>
  )
}

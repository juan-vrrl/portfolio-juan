"use client"

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink, Lock } from "lucide-react"
import { siGithub } from "simple-icons"
import { TechIcon } from "@/components/tech-icons"
import type { Project, ProjectCategory } from "@/lib/projects"
import { cn } from "@/lib/utils"

type Filter = "All" | ProjectCategory

const filters: Filter[] = ["All", "Full-Stack", "Frontend", "Backend"]

/* Same `sizes` for the stage and the accordion, so a preview downloads once. */
const PREVIEW_SIZES = "(min-width: 1024px) 660px, 100vw"
/* Matches the `.collapse-panel` transition in globals.css. */
const COLLAPSE_MS = 340

function pad(value: number) {
  return String(value).padStart(2, "0")
}

function githubUrls(project: Project) {
  if (!project.githubUrl) return []
  return Array.isArray(project.githubUrl) ? project.githubUrl : [project.githubUrl]
}

function liveHost(project: Project) {
  if (!project.liveUrl) return null

  try {
    return new URL(project.liveUrl).host
  } catch {
    return null
  }
}

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={siGithub.path} />
    </svg>
  )
}

/* Window chrome: the address bar carries the project's real URL. */
function BrowserBar({ project, position }: { project: Project; position: string }) {
  const host = liveHost(project)
  const pill =
    "inline-flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-full border border-border/60 bg-background/70 px-3 font-mono text-[10px]"

  return (
    <div className="flex h-11 items-center gap-3 border-b border-border/60 bg-background/55 px-3.5">
      <span aria-hidden="true" className="flex shrink-0 gap-1.5">
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
      </span>

      {host ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            pill,
            "text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          )}
        >
          <span className="truncate">{host}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="sr-only">— open the live site</span>
        </a>
      ) : (
        <span className={cn(pill, "text-muted-foreground/75")}>
          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="truncate">No public demo</span>
        </span>
      )}

      <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground/70">
        {position}
      </span>
    </div>
  )
}

function Description({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isClamped, setIsClamped] = useState(true)

  /* Only offer "read more" when the clamp actually hides something. */
  useEffect(() => {
    const element = ref.current
    if (!element || isOpen) return

    const measure = () => setIsClamped(element.scrollHeight > element.clientHeight + 1)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [isOpen])

  return (
    <div>
      <p
        ref={ref}
        className={cn(
          "text-sm leading-7 text-muted-foreground",
          !isOpen && "line-clamp-4"
        )}
      >
        {text}
      </p>
      {isClamped || isOpen ? (
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
          className="mt-1 inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-primary/80 lg:min-h-8"
        >
          {isOpen ? "Show less" : "Read the full write-up"}
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-300",
              isOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </div>
  )
}

function ProjectBody({ project, showTitle }: { project: Project; showTitle: boolean }) {
  const sources = githubUrls(project)
  const secondary =
    "inline-flex h-11 items-center gap-2 rounded-full border border-border/70 bg-background/55 px-5 text-sm font-medium transition-colors hover:border-primary/45 hover:bg-background"

  return (
    <div className="p-5 sm:p-6">
      {showTitle ? (
        <>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
            {project.category}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-balance">
            {project.title}
          </h2>
          <div className="mt-3">
            <Description text={project.description} />
          </div>
        </>
      ) : (
        <Description text={project.description} />
      )}

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.techStack.map((tech) => (
          <li
            key={tech}
            className="inline-flex items-center gap-1.5 rounded-md border border-border/50 bg-background/45 px-2.5 py-1.5 text-xs text-muted-foreground"
          >
            <TechIcon name={tech} className="h-3.5 w-3.5" />
            {tech}
          </li>
        ))}
      </ul>

      {project.liveUrl || sources.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2 border-t border-border/50 pt-5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live demo
            </a>
          ) : null}
          {sources.slice(0, 2).map((url, index) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={secondary}
            >
              <GithubMark className="h-4 w-4" />
              {sources.length === 1 ? "Source" : index === 0 ? "Frontend" : "Backend"}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  )
}

type ProjectExplorerProps = {
  projects: Project[]
  /* Page heading, rendered on the server and placed beside the filter. */
  heading: ReactNode
}

/*
 * Master–detail project browser. A numbered index lists every project; the
 * selected one is shown in a sticky "browser window" stage on desktop and
 * expands in place, accordion-style, on smaller screens.
 */
export function ProjectExplorer({ projects, heading }: ProjectExplorerProps) {
  const [filter, setFilter] = useState<Filter>("All")
  const [selectedTitle, setSelectedTitle] = useState(projects[0]?.title ?? "")
  /* Accordion state; the desktop stage always shows the selection. */
  const [isExpanded, setIsExpanded] = useState(true)
  /* Previews are only requested once a project has been opened or hovered. */
  const [warmed, setWarmed] = useState<ReadonlySet<string>>(
    () => new Set(projects[0] ? [projects[0].title] : [])
  )

  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const scrollTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(scrollTimer.current), [])

  const counts = useMemo(() => {
    const result: Record<Filter, number> = {
      All: projects.length,
      "Full-Stack": 0,
      Frontend: 0,
      Backend: 0,
    }
    for (const project of projects) result[project.category] += 1
    return result
  }, [projects])

  const numbers = useMemo(
    () => new Map(projects.map((project, index) => [project.title, index + 1])),
    [projects]
  )

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter, projects]
  )

  const selected =
    visible.find((project) => project.title === selectedTitle) ?? visible[0]

  const warm = (title: string) => {
    setWarmed((current) => {
      if (current.has(title)) return current
      return new Set(current).add(title)
    })
  }

  const select = (title: string) => {
    warm(title)
    setSelectedTitle(title)
    setIsExpanded(true)
  }

  /* Accordion only: once the panels have resized, keep the opened row in view. */
  const keepRowInView = (title: string) => {
    window.clearTimeout(scrollTimer.current)
    if (!window.matchMedia("(max-width: 1023.98px)").matches) return

    scrollTimer.current = window.setTimeout(() => {
      const row = rowRefs.current[title]
      if (!row) return

      const { top } = row.getBoundingClientRect()
      if (top >= 72 && top <= window.innerHeight * 0.55) return

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      window.scrollTo({
        top: window.scrollY + top - 84,
        behavior: reduceMotion ? "auto" : "smooth",
      })
    }, COLLAPSE_MS + 20)
  }

  const onRowClick = (title: string) => {
    if (selected && title === selected.title) {
      setIsExpanded((value) => !value)
      return
    }

    select(title)
    keepRowInView(title)
  }

  const onFilterClick = (next: Filter) => {
    setFilter(next)

    const nextVisible =
      next === "All" ? projects : projects.filter((project) => project.category === next)
    if (nextVisible.length > 0 && !nextVisible.some((p) => p.title === selectedTitle)) {
      select(nextVisible[0].title)
    }
  }

  /* Arrow keys browse the index like a listbox. */
  const onIndexKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return

    const current = (event.target as HTMLElement).dataset.projectRow
    if (current === undefined) return

    const index = visible.findIndex((project) => project.title === current)
    if (index < 0) return

    event.preventDefault()

    const last = visible.length - 1
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? last
          : event.key === "ArrowDown"
            ? index === last ? 0 : index + 1
            : index === 0 ? last : index - 1

    const title = visible[nextIndex].title
    select(title)
    rowRefs.current[title]?.focus()
  }

  if (!selected) return null

  const position = (project: Project) =>
    `${pad(numbers.get(project.title) ?? 0)} / ${pad(projects.length)}`

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        {heading}

        <div
          className="enter surface grid grid-cols-2 gap-1 rounded-2xl p-1 sm:inline-flex sm:self-start sm:rounded-full lg:self-auto"
          style={{ "--enter-delay": "120ms" } as CSSProperties}
          role="group"
          aria-label="Filter projects by type"
        >
          {filters.map((option) => {
            const isActive = filter === option

            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterClick(option)}
                className={cn(
                  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 text-xs font-medium transition-colors duration-200 sm:h-9 sm:rounded-full",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                {option}
                <span className="font-mono text-[10px] tabular-nums opacity-70">
                  {counts[option]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {visible.length} projects shown
      </p>

      <div
        className="enter mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        style={{ "--enter-delay": "200ms" } as CSSProperties}
      >
        {/* Index */}
        <div>
          <ol
            key={filter}
            onKeyDown={onIndexKeyDown}
            aria-label="Projects"
            className="surface overflow-hidden rounded-2xl"
          >
            {visible.map((project, index) => {
              const isSelected = project.title === selected.title
              const isOpen = isSelected && isExpanded
              const panelId = `project-panel-${numbers.get(project.title)}`

              return (
                <li
                  key={project.title}
                  className="stagger-item border-b border-border/50 last:border-b-0"
                  style={{ "--stagger": index } as CSSProperties}
                >
                  <button
                    ref={(node) => {
                      rowRefs.current[project.title] = node
                    }}
                    type="button"
                    data-project-row={project.title}
                    aria-current={isSelected ? "true" : undefined}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => onRowClick(project.title)}
                    onPointerEnter={() => warm(project.title)}
                    onFocus={() => warm(project.title)}
                    className={cn(
                      "group relative grid w-full cursor-pointer grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-4 text-left transition-colors duration-200 focus-visible:-outline-offset-2 sm:px-5",
                      isSelected ? "bg-primary/[0.07]" : "hover:bg-white/[0.03]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-3 left-0 w-0.5 rounded-full bg-primary transition-transform duration-300",
                        isSelected ? "scale-y-100" : "scale-y-0"
                      )}
                    />

                    <span
                      className={cn(
                        "font-mono text-[11px] tabular-nums transition-colors",
                        isSelected ? "text-primary" : "text-muted-foreground/70"
                      )}
                    >
                      {pad(numbers.get(project.title) ?? 0)}
                    </span>

                    <span className="min-w-0">
                      <span
                        className={cn(
                          "line-clamp-2 font-display text-[17px] font-semibold leading-snug transition-colors",
                          isSelected
                            ? "text-foreground"
                            : "text-foreground/80 group-hover:text-foreground"
                        )}
                      >
                        {project.title}
                      </span>
                      <span className="mt-1.5 flex items-center gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/80">
                          {project.category}
                        </span>
                        <span aria-hidden="true" className="flex items-center gap-1.5">
                          {project.techStack.slice(0, 5).map((tech) => (
                            <TechIcon
                              key={tech}
                              name={tech}
                              className={cn(
                                "h-3.5 w-3.5 transition-opacity duration-200",
                                isSelected
                                  ? "opacity-100"
                                  : "opacity-55 group-hover:opacity-100"
                              )}
                            />
                          ))}
                        </span>
                      </span>
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 text-muted-foreground transition-transform duration-300 lg:hidden",
                        isOpen && "rotate-180 text-primary"
                      )}
                    />
                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        "hidden h-4 w-4 transition-[opacity,transform] duration-300 lg:block",
                        isSelected
                          ? "translate-x-0 text-primary opacity-100"
                          : "-translate-x-1.5 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                      )}
                    />
                  </button>

                  {/* Accordion panel — small screens only */}
                  <div id={panelId} className="lg:hidden">
                    <div className="collapse-panel" data-open={isOpen}>
                      <div>
                        {warmed.has(project.title) ? (
                          <div className="border-t border-border/50 bg-background/35">
                            <BrowserBar project={project} position={position(project)} />
                            <div className="relative aspect-[16/10] bg-secondary/40">
                              <Image
                                src={project.image}
                                alt={`${project.title} preview`}
                                fill
                                sizes={PREVIEW_SIZES}
                                priority={project.title === projects[0]?.title}
                                className="object-cover object-top"
                              />
                            </div>
                            <ProjectBody project={project} showTitle={false} />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          <p
            aria-hidden="true"
            className="mt-3 hidden items-center gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/60 lg:flex"
          >
            <kbd className="rounded border border-border/60 bg-background/50 px-1.5 py-0.5 font-mono text-[10px]">
              ↑
            </kbd>
            <kbd className="rounded border border-border/60 bg-background/50 px-1.5 py-0.5 font-mono text-[10px]">
              ↓
            </kbd>
            to browse
          </p>
        </div>

        {/* Stage — large screens only */}
        <section
          aria-label={`${selected.title} — project details`}
          className="surface hidden overflow-hidden rounded-2xl lg:sticky lg:top-24 lg:block"
        >
          <BrowserBar project={selected} position={position(selected)} />

          <div className="relative aspect-[2/1] bg-secondary/40">
            {visible
              .filter((project) => warmed.has(project.title))
              .map((project) => {
                const isShown = project.title === selected.title

                return (
                  <Image
                    key={project.title}
                    src={project.image}
                    alt={isShown ? `${project.title} preview` : ""}
                    aria-hidden={isShown ? undefined : true}
                    fill
                    sizes={PREVIEW_SIZES}
                    priority={project.title === projects[0]?.title}
                    className={cn(
                      "object-cover object-top transition-opacity duration-500 ease-out",
                      isShown ? "opacity-100" : "opacity-0"
                    )}
                  />
                )
              })}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card/80 to-transparent"
            />
          </div>

          <div key={selected.title} className="swap-in">
            <ProjectBody project={selected} showTitle />
          </div>
        </section>
      </div>
    </>
  )
}

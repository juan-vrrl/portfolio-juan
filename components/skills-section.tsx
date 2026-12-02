import { Code2, Layers3, ServerCog, Wrench, type LucideIcon } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { TechIcon } from "@/components/tech-icons"

type SkillCategory = {
  title: string
  icon: LucideIcon
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "PHP", "Python", "C++"],
  },
  {
    title: "Frontend",
    icon: Layers3,
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind"],
  },
  {
    title: "Backend & Data",
    icon: ServerCog,
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Prisma",
      "TypeORM",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "Figma", "Docker", "AWS", "Deployment"],
  },
]

export function SkillsSection() {
  return (
    <div className="grid items-start gap-3 sm:grid-cols-2">
      {skillCategories.map((category, index) => {
        const Icon = category.icon

        return (
          <Reveal key={category.title} delay={index * 70} className="h-full">
            <div className="surface surface-interactive h-full rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-background/60 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[15px] font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>
                <span className="font-mono text-[10px] tabular-nums text-muted-foreground/70">
                  {String(category.skills.length).padStart(2, "0")}
                </span>
              </div>

              <ul className="mt-4 grid grid-cols-2 gap-1.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-w-0 items-center gap-2.5 rounded-lg border border-border/40 bg-background/45 px-2.5 py-2 text-[13px] text-muted-foreground transition-colors duration-200 hover:border-border hover:bg-background/70 hover:text-foreground"
                  >
                    <TechIcon name={skill} className="h-4 w-4" />
                    <span className="truncate">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

import { Linkedin } from "lucide-react"
import {
  siFacebook,
  siGithub,
  siInstagram,
  siWhatsapp,
  type SimpleIcon,
} from "simple-icons"
import { cn } from "@/lib/utils"

type SocialLink = {
  name: string
  href: string
  hover: string
  /* Brand mark; LinkedIn is not distributed by Simple Icons. */
  brand?: SimpleIcon
}

const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    brand: siGithub,
    href: "https://github.com/juan-vrrl",
    hover: "hover:border-slate-300/50 hover:text-foreground",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/juan-verrel-tanuwijaya-389293291/",
    hover: "hover:border-sky-400/50 hover:text-sky-300",
  },
  {
    name: "WhatsApp",
    brand: siWhatsapp,
    href: "https://wa.link/vm689t",
    hover: "hover:border-emerald-400/50 hover:text-emerald-300",
  },
  {
    name: "Instagram",
    brand: siInstagram,
    href: "https://www.instagram.com/juan_vrrl/",
    hover: "hover:border-pink-400/50 hover:text-pink-300",
  },
  {
    name: "Facebook",
    brand: siFacebook,
    href: "https://www.facebook.com/juan.tanuwijaya",
    hover: "hover:border-blue-400/50 hover:text-blue-300",
  },
]

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul
      className={cn("flex flex-wrap items-center gap-2", className)}
      aria-label="Social links"
    >
      {socialLinks.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/55 text-muted-foreground transition-[transform,color,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:bg-card/80",
              social.hover
            )}
          >
            {social.brand ? (
              <svg
                viewBox="0 0 24 24"
                className="h-[17px] w-[17px]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={social.brand.path} />
              </svg>
            ) : (
              <Linkedin className="h-[17px] w-[17px]" aria-hidden="true" />
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}

import { Github, Linkedin, Mail, FileText } from "lucide-react"

const links = [
  { href: "mailto:dhiasrenaldy@gmail.com", label: "Email", icon: Mail },
  { href: "https://github.com/dhiasrenaldy", label: "GitHub", icon: Github },
  { href: "https://linkedin.com/in/dhiasrenaldy", label: "LinkedIn", icon: Linkedin },
]

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Get in Touch</h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          Open to data analyst and data scientist roles. If you have interesting problems to solve with data,
          I would enjoy hearing about them.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                aria-label={link.label}
              >
                <Icon className="h-4 w-4 text-muted-foreground" />
                {link.label}
              </a>
            )
          })}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            aria-label="Download Resume"
          >
            <FileText className="h-4 w-4 text-muted-foreground" />
            Resume
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <p className="text-xs text-muted-foreground">
            {"Dhias Renaldy"}
          </p>
          <p className="text-xs text-muted-foreground">
            {"Built with Next.js & Tailwind CSS"}
          </p>
        </div>
      </div>
    </footer>
  )
}

import { ArrowDown, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-start px-6 pb-20 pt-16 md:pt-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
        Data Analyst &amp; Data Scientist
      </p>
      <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
        Dhias Renaldy Hendrawan
      </h1>
      <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
        Data-driven analysis focused on business impact
      </p>
      <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
        I turn messy data into clear insights that help teams make better decisions.
        My work emphasizes rigorous methodology, honest analysis, and actionable
        recommendations grounded in real business context.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button asChild size="lg">
          <a href="#projects">
            <ArrowDown className="mr-2 h-4 w-4" />
            View Projects
          </a>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <a href="https://github.com/dhiasrenaldy" target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </a>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <a href="https://linkedin.com/in/dhiasrenaldy" target="_blank" rel="noopener noreferrer">
            <Linkedin className="mr-2 h-4 w-4" />
            LinkedIn
          </a>
        </Button>
      </div>
    </section>
  )
}

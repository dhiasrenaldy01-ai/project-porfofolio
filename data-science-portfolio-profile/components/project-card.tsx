import Link from "next/link"
import { ArrowRight, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Project } from "@/lib/projects"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent/40">
      <div className="mb-4 flex items-center gap-2">
        <Badge variant="secondary" className="text-xs font-medium">
          {project.category}
        </Badge>
      </div>

      <h3 className="text-lg font-semibold leading-snug tracking-tight text-card-foreground">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.problemStatement}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-border pt-5">
        <Button variant="outline" size="sm" asChild>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github className="mr-1.5 h-3.5 w-3.5" />
            Code
          </a>
        </Button>
        <Button size="sm" asChild>
          <Link href={`/projects/${project.slug}`}>
            Read Case Study
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </article>
  )
}

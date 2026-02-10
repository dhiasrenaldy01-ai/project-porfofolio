"use client"

import { useState } from "react"
import { projects } from "@/lib/projects"
import { ProjectCard } from "@/components/project-card"
import { cn } from "@/lib/utils"

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))]

export function ProjectsSection() {
  const [active, setActive] = useState("All")

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="border-t border-border bg-muted/30 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Projects</h2>
        <p className="mt-2 text-muted-foreground">
          End-to-end analytics projects with structured data storytelling and business context.
        </p>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

import React from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Github, Database } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getProjectBySlug, getAllSlugs, type Project } from "@/lib/projects"

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: "Project Not Found" }
  return {
    title: `${project.title} | Case Study`,
    description: project.problemStatement,
  }
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
        {number}
      </span>
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
    </div>
  )
}

function DetailBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">{label}</h3>
      <p className="mt-1.5 leading-relaxed text-muted-foreground">{children}</p>
    </div>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function CaseStudyContent({ project }: { project: Project }) {
  const cs = project.caseStudy

  return (
    <div className="space-y-12">
      {/* Section 1: Problem Context */}
      <section className="space-y-5">
        <SectionHeading number="1" title="Problem Context" />
        <div className="space-y-4 rounded-lg border border-border bg-card p-6">
          <DetailBlock label="Business Problem">{cs.problemContext.problem}</DetailBlock>
          <DetailBlock label="Why This Analysis Was Needed">{cs.problemContext.whyNeeded}</DetailBlock>
          <DetailBlock label="Constraints & Assumptions">{cs.problemContext.constraints}</DetailBlock>
        </div>
      </section>

      {/* Section 2: Approach */}
      <section className="space-y-5">
        <SectionHeading number="2" title="Approach & Methodology" />
        <div className="space-y-4 rounded-lg border border-border bg-card p-6">
          <DetailBlock label="Data Sources">{cs.approach.dataSources}</DetailBlock>
          <DetailBlock label="Data Cleaning">{cs.approach.dataCleaning}</DetailBlock>
          <DetailBlock label="EDA Techniques">{cs.approach.edaTechniques}</DetailBlock>
          <DetailBlock label="Statistical Methods">{cs.approach.statisticalMethods}</DetailBlock>
          <DetailBlock label="Tools Used & Rationale">{cs.approach.toolsUsed}</DetailBlock>
        </div>
      </section>

      {/* Section 3: Key Findings */}
      <section className="space-y-5">
        <SectionHeading number="3" title="Key Findings & Insights" />
        <div className="rounded-lg border border-border bg-card p-6">
          <BulletList items={cs.keyFindings} />
        </div>
      </section>

      {/* Section 4: Deliverables */}
      <section className="space-y-5">
        <SectionHeading number="4" title="Output & Deliverables" />
        <div className="rounded-lg border border-border bg-card p-6">
          <BulletList items={cs.outputDeliverables} />
        </div>
      </section>

      {/* Section 5: Business Implications */}
      <section className="space-y-5">
        <SectionHeading number="5" title="Business Implications & Recommendations" />
        <div className="space-y-6 rounded-lg border border-border bg-card p-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Recommendations
            </h3>
            <div className="mt-2">
              <BulletList items={cs.businessImplications.recommendations} />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Limitations
            </h3>
            <div className="mt-2">
              <BulletList items={cs.businessImplications.limitations} />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              What Would Improve With Better Data
            </h3>
            <div className="mt-2">
              <BulletList items={cs.businessImplications.improvements} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  return (
    <>
      {/* Minimal header for detail page */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-3xl items-center px-6 py-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-20 pt-12">
        {/* Title block */}
        <div className="mb-10">
          <Badge variant="secondary" className="mb-3 text-xs font-medium">
            {project.category}
          </Badge>
          <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            {project.problemStatement}
          </p>

          {/* Tech stack */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* External links */}
          <div className="mt-6 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1.5 h-3.5 w-3.5" />
                Repository
              </a>
            </Button>
            {project.dashboardUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.dashboardUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                  Dashboard
                </a>
              </Button>
            )}
            {project.datasetUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.datasetUrl} target="_blank" rel="noopener noreferrer">
                  <Database className="mr-1.5 h-3.5 w-3.5" />
                  Dataset
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Case study content */}
        <CaseStudyContent project={project} />

        {/* Back link */}
        <div className="mt-16 border-t border-border pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>
        </div>
      </main>
    </>
  )
}

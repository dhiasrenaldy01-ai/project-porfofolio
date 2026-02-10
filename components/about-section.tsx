const tools = [
  { group: "Languages & Libraries", items: ["Python", "SQL", "Pandas", "NumPy", "Scikit-learn"] },
  { group: "Visualization & BI", items: ["Tableau", "Plotly", "Matplotlib", "Seaborn"] },
  { group: "Data Engineering", items: ["dbt", "Airflow", "PostgreSQL", "BigQuery"] },
  { group: "Statistics & ML", items: ["Hypothesis Testing", "Regression", "Time Series", "Classification"] },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">About Dhias Renaldy</h2>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <p className="leading-relaxed text-muted-foreground">
              I am a data analyst with a focus on turning complex datasets into clear, actionable insights.
              My approach centers on understanding the business problem first, then selecting the right
              analytical methods to address it -- not the other way around.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              I care deeply about data quality, logical rigor, and transparent communication of findings
              including limitations. Every analysis I produce includes context on assumptions, constraints,
              and what the data can and cannot tell us.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              My goal is to help teams move from gut-feel decisions to evidence-based strategies,
              while being honest about the uncertainty that comes with any analysis.
            </p>
          </div>

          <div className="space-y-6">
            {tools.map((section) => (
              <div key={section.group}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  {section.group}
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex rounded-md border border-border bg-card px-2.5 py-1 text-sm text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

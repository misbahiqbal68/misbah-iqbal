import { ArrowUpRight } from 'lucide-react'

const stack = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Supabase',
]

export function CardAbout() {
  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="recent-work" className="flex flex-col gap-2">
        <h2
          id="recent-work"
          className="font-mono text-xs uppercase tracking-widest text-primary"
        >
          Recent work
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          AI-powered career tools, QA workflows and personal productivity
          systems.
        </p>
      </section>

      <section aria-labelledby="now-building" className="flex flex-col gap-3">
        <h2
          id="now-building"
          className="font-mono text-xs uppercase tracking-widest text-primary"
        >
          Currently building
        </h2>
        <a
          href="https://aceva.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-2 rounded-xl border border-border bg-secondary p-5 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span className="flex items-center justify-between text-xl font-semibold text-secondary-foreground">
            Aceva
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
          <span className="text-pretty text-sm leading-relaxed text-muted-foreground">
            An AI interview coach that reads a resume and job description, maps
            the likely interview rounds and skill gaps, and runs voice or text
            practice with actionable feedback.
          </span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </section>

      <section aria-labelledby="stack" className="flex flex-col gap-3">
        <h2
          id="stack"
          className="font-mono text-xs uppercase tracking-widest text-primary"
        >
          Works with
        </h2>
        <ul className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border px-3 py-1 text-sm text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

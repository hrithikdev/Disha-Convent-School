import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { stages } from '@/lib/academics'

export function Stages() {
  return (
    <section className="bg-secondary px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Academics"
            title="One journey, from first words to board exams"
            description="Our curriculum moves with each child, building strong foundations early and focused preparation in senior years."
          />
          <Link href="/academics" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            View curriculum
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-5">
          {stages.map((s) => (
            <li key={s.name} className="flex flex-col gap-3 bg-background p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{s.classes}</p>
              <h3 className="font-serif text-xl font-semibold text-primary">{s.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

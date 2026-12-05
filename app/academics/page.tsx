import type { Metadata } from 'next'
import { CalendarCheck, ClipboardList, GraduationCap, MonitorSmartphone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBand } from '@/components/cta-band'
import { stages, streams } from '@/lib/academics'

export const metadata: Metadata = {
  title: 'Academics',
  description: 'CBSE curriculum at Disha Convent School, Varanasi, from pre-primary to senior secondary with Science, Commerce and Humanities streams.',
}

const approach = [
  { icon: MonitorSmartphone, title: 'Smart teaching', text: 'Digital boards and audio-visual lessons make concepts clear and memorable.' },
  { icon: ClipboardList, title: 'Continuous assessment', text: 'Periodic tests, assignments and feedback track every learner’s progress.' },
  { icon: CalendarCheck, title: 'Parent-teacher meetings', text: 'Regular PTMs keep families informed and involved in academic growth.' },
  { icon: GraduationCap, title: 'Career guidance', text: 'Senior students receive guidance for board exams, college and competitive tests.' },
]

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="A structured CBSE curriculum for every stage"
        description="Emphasising intellectual growth, critical thinking and ethical values from pre-primary to Class XII."
        image="/images/school/science-exhibition.webp"
      />

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <SectionHeading eyebrow="Learning stages" title="Curriculum overview" />
          <ul className="flex flex-col divide-y rounded-2xl border">
            {stages.map((s) => (
              <li key={s.name} className="grid gap-4 p-6 md:grid-cols-12 md:items-start md:gap-8 md:p-8">
                <div className="flex flex-col gap-1 md:col-span-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{s.classes}</p>
                  <h2 className="font-serif text-2xl font-semibold text-primary">{s.name}</h2>
                </div>
                <p className="leading-relaxed text-muted-foreground md:col-span-4">{s.summary}</p>
                <ul className="flex flex-wrap gap-2 md:col-span-5">
                  {s.subjects.map((sub) => (
                    <li key={sub} className="rounded-md bg-secondary px-3 py-1.5 text-sm text-primary">
                      {sub}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-deep px-4 py-20 text-primary-foreground md:px-6 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Classes XI – XII</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl">Senior secondary streams</h2>
            <p className="leading-relaxed text-primary-foreground/75">
              Offered at our Marhauli campus, with comprehensive preparation for higher education.
            </p>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {streams.map((s) => (
              <li key={s.name} className="flex flex-col gap-5 rounded-2xl bg-primary-foreground p-8 text-foreground">
                <h3 className="font-serif text-2xl font-semibold text-primary">{s.name}</h3>
                <ul className="flex flex-col gap-2 text-sm">
                  {s.subjects.map((sub) => (
                    <li key={sub} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                      {sub}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto border-t pt-4 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Leads to: </span>
                  {s.path}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <SectionHeading eyebrow="Our approach" title="How we teach" />
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => (
              <li key={a.title} className="flex flex-col gap-3">
                <a.icon className="size-7 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-semibold">{a.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

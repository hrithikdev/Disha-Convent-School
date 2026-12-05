import type { Metadata } from 'next'
import { Clock, IdCard, NotebookPen } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { rules } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Rules & Regulations',
  description: 'Rules and regulations for students and parents at Disha Convent School, Varanasi.',
}

const essentials = [
  { icon: IdCard, title: 'Uniform & ID', text: 'Neat, clean uniform with identity card every day.' },
  { icon: Clock, title: 'Punctuality', text: 'Arrive at least ten minutes before morning assembly.' },
  { icon: NotebookPen, title: 'School diary', text: 'Bring the school diary on every class day.' },
]

export default function RulesPage() {
  return (
    <>
      <PageHero
        eyebrow="Rules"
        title="Rules and regulations"
        description="Discipline and decent behaviour are given the highest importance. We ask students and parents to read and follow these guidelines."
        image="/images/school/assembly-ground.webp"
      />

      <section className="px-4 pt-20 md:px-6">
        <ul className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {essentials.map((e) => (
            <li key={e.title} className="flex items-start gap-4 rounded-2xl bg-secondary p-6">
              <e.icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                <span className="font-semibold text-primary">{e.title}</span>
                <span className="text-sm text-muted-foreground">{e.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-16 md:px-6 md:py-24">
        <ol className="mx-auto flex max-w-4xl flex-col divide-y">
          {rules.map((rule, i) => (
            <li key={rule.slice(0, 40)} className="flex gap-6 py-5">
              <span className="w-8 shrink-0 font-serif text-xl font-semibold text-gold tabular-nums">{i + 1}.</span>
              <p className="leading-relaxed text-foreground/85">{rule}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
